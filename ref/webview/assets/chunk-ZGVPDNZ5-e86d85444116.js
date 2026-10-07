import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { a, d as o, r as s, u as c } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as l, r as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  A as d,
  B as f,
  N as p,
  T as m,
  V as h,
  b as g,
  g as _,
  j as v,
  x as y,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as b, t as x } from "./chunk-HOUHSVGY-299a8dc88297.js";
import { n as S, r as C } from "./chunk-Q4XR5HBZ-83f39cb6da41.js";
import { n as w, r as T, t as E } from "./chunk-OGEWGWER-f5d2871a29ec.js";
import {
  a as D,
  i as O,
  n as k,
  o as A,
  t as j,
} from "./chunk-C7G6YPKG-7a25e25c572e.js";
import { n as M, t as N } from "./rough.esm-dc8b11ccd8a8.js";
function P(e) {
  let t = e.map((e, t) => `${t === 0 ? `M` : `L`}${e.x},${e.y}`);
  return (t.push(`Z`), t.join(` `));
}
function F(e, t, n, r, i, a) {
  let o = [],
    s = n - e,
    c = r - t,
    l = s / a,
    u = (2 * Math.PI) / l,
    d = t + c / 2;
  for (let t = 0; t <= 50; t++) {
    let n = e + (t / 50) * s,
      r = d + i * Math.sin(u * (n - e));
    o.push({ x: n, y: r });
  }
  return o;
}
function I(e, t, n, r, i, a) {
  let o = [],
    s = (i * Math.PI) / 180,
    c = ((a * Math.PI) / 180 - s) / (r - 1);
  for (let i = 0; i < r; i++) {
    let r = s + i * c,
      a = e + n * Math.cos(r),
      l = t + n * Math.sin(r);
    o.push({ x: -a, y: -l });
  }
  return o;
}
function L(e) {
  let t = Array.from(e.childNodes).filter((e) => e.tagName === `path`),
    n = document.createElementNS(`http://www.w3.org/2000/svg`, `path`),
    r = t
      .map((e) => e.getAttribute(`d`))
      .filter((e) => e !== null)
      .join(` `);
  n.setAttribute(`d`, r);
  let i = t.find((e) => e.getAttribute(`fill`) !== `none`),
    a = t.find((e) => e.getAttribute(`stroke`) !== `none`),
    o = l((e, t) => e?.getAttribute(t) ?? void 0, `getAttr`);
  if (i) {
    let e = { fill: o(i, `fill`), "fill-opacity": o(i, `fill-opacity`) ?? `1` };
    Object.entries(e).forEach(([e, t]) => {
      t && n.setAttribute(e, t);
    });
  }
  if (a) {
    let e = {
      stroke: o(a, `stroke`),
      "stroke-width": o(a, `stroke-width`) ?? `1`,
      "stroke-opacity": o(a, `stroke-opacity`) ?? `1`,
    };
    Object.entries(e).forEach(([e, t]) => {
      t && n.setAttribute(e, t);
    });
  }
  let s = document.createElementNS(`http://www.w3.org/2000/svg`, `g`);
  return (s.appendChild(n), s);
}
function R(e, t) {
  return e.intersect(t);
}
function ee(e, t, n, r) {
  var i = e.x,
    a = e.y,
    o = i - r.x,
    s = a - r.y,
    c = Math.sqrt(t * t * s * s + n * n * o * o),
    l = Math.abs((t * n * o) / c);
  r.x < i && (l = -l);
  var u = Math.abs((t * n * s) / c);
  return (r.y < a && (u = -u), { x: i + l, y: a + u });
}
function te(e, t, n) {
  return Mt(e, t, t, n);
}
function ne(e, t, n, r) {
  {
    let i = t.y - e.y,
      a = e.x - t.x,
      o = t.x * e.y - e.x * t.y,
      s = i * n.x + a * n.y + o,
      c = i * r.x + a * r.y + o,
      l = 1e-6;
    if (s !== 0 && c !== 0 && z(s, c)) return;
    let u = r.y - n.y,
      d = n.x - r.x,
      f = r.x * n.y - n.x * r.y,
      p = u * e.x + d * e.y + f,
      m = u * t.x + d * t.y + f;
    if (Math.abs(p) < l && Math.abs(m) < l && z(p, m)) return;
    let h = i * d - u * a;
    if (h === 0) return;
    let g = Math.abs(h / 2),
      _ = a * f - d * o,
      v = _ < 0 ? (_ - g) / h : (_ + g) / h;
    return (
      (_ = u * o - i * f),
      { x: v, y: _ < 0 ? (_ - g) / h : (_ + g) / h }
    );
  }
}
function z(e, t) {
  return e * t > 0;
}
function B(e, t, n) {
  let r = e.x,
    i = e.y,
    a = [],
    o = 1 / 0,
    s = 1 / 0;
  typeof t.forEach == `function`
    ? t.forEach(function (e) {
        ((o = Math.min(o, e.x)), (s = Math.min(s, e.y)));
      })
    : ((o = Math.min(o, t.x)), (s = Math.min(s, t.y)));
  let c = r - e.width / 2 - o,
    l = i - e.height / 2 - s;
  for (let r = 0; r < t.length; r++) {
    let i = t[r],
      o = t[r < t.length - 1 ? r + 1 : 0],
      s = Pt(e, n, { x: c + i.x, y: l + i.y }, { x: c + o.x, y: l + o.y });
    s && a.push(s);
  }
  return a.length
    ? (a.length > 1 &&
        a.sort(function (e, t) {
          let r = e.x - n.x,
            i = e.y - n.y,
            a = Math.sqrt(r * r + i * i),
            o = t.x - n.x,
            s = t.y - n.y,
            c = Math.sqrt(o * o + s * s);
          return a < c ? -1 : a === c ? 0 : 1;
        }),
      a[0])
    : e;
}
function re(e, t) {
  let { labelStyles: r } = D(t);
  t.labelStyle = r;
  let i = Y(t),
    a = i;
  i || (a = `anchor`);
  let o = e
      .insert(`g`)
      .attr(`class`, a)
      .attr(`id`, t.domId || t.id),
    { cssStyles: s } = t,
    l = N.svg(o),
    u = A(t, { fill: `black`, stroke: `none`, fillStyle: `solid` });
  t.look !== `handDrawn` && (u.roughness = 0);
  let d = l.circle(0, 0, 2, u),
    f = o.insert(() => d, `:first-child`);
  return (
    f.attr(`class`, `anchor`).attr(`style`, c(s)),
    J(t, f),
    (t.intersect = function (e) {
      return (n.info(`Circle intersect`, t, 1, e), Q.circle(t, 1, e));
    }),
    o
  );
}
function ie(e, t, n, r, i, a, o) {
  let s = (e + n) / 2,
    c = (t + r) / 2,
    l = Math.atan2(r - t, n - e),
    u = (n - e) / 2,
    d = (r - t) / 2,
    f = u / i,
    p = d / a,
    m = Math.sqrt(f ** 2 + p ** 2);
  if (m > 1)
    throw Error(
      `The given radii are too small to create an arc between the points.`,
    );
  let h = Math.sqrt(1 - m ** 2),
    g = s + h * a * Math.sin(l) * (o ? -1 : 1),
    _ = c - h * i * Math.cos(l) * (o ? -1 : 1),
    v = Math.atan2((t - _) / a, (e - g) / i),
    y = Math.atan2((r - _) / a, (n - g) / i) - v;
  (o && y < 0 && (y += 2 * Math.PI), !o && y > 0 && (y -= 2 * Math.PI));
  let b = [];
  for (let e = 0; e < 20; e++) {
    let t = v + (e / 19) * y,
      n = g + i * Math.cos(t),
      r = _ + a * Math.sin(t);
    b.push({ x: n, y: r });
  }
  return b;
}
function ae(e, t, n) {
  let [r, i] = [t, n].sort((e, t) => t - e);
  return i * (1 - Math.sqrt(1 - (e / r / 2) ** 2));
}
async function V(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i,
    s = l((e) => e + o, `calcTotalHeight`),
    c = l((e) => {
      let t = e / 2;
      return [t / (2.5 + e / 50), t];
    }, `calcEllipseRadius`),
    { shapeSvg: u, bbox: d } = await q(e, t, Y(t)),
    f = s(t?.height ? t?.height : d.height),
    [p, m] = c(f),
    h = ae(f, p, m),
    g = (t?.width ? t?.width : d.width) + a * 2 + h - h,
    _ = f,
    { cssStyles: v } = t,
    y = [
      { x: g / 2, y: -_ / 2 },
      { x: -g / 2, y: -_ / 2 },
      ...ie(-g / 2, -_ / 2, -g / 2, _ / 2, p, m, !1),
      { x: g / 2, y: _ / 2 },
      ...ie(g / 2, _ / 2, g / 2, -_ / 2, p, m, !0),
    ],
    b = N.svg(u),
    x = A(t, {});
  t.look !== `handDrawn` && ((x.roughness = 0), (x.fillStyle = `solid`));
  let S = P(y),
    C = b.path(S, x),
    w = u.insert(() => C, `:first-child`);
  return (
    w.attr(`class`, `basic label-container outer-path`),
    v && t.look !== `handDrawn` && w.selectAll(`path`).attr(`style`, v),
    r && t.look !== `handDrawn` && w.selectAll(`path`).attr(`style`, r),
    w.attr(`transform`, `translate(${p / 2}, 0)`),
    J(t, w),
    (t.intersect = function (e) {
      return Q.polygon(t, y, e);
    }),
    u
  );
}
function H(e, t, n, r) {
  return e
    .insert(`polygon`, `:first-child`)
    .attr(
      `points`,
      r
        .map(function (e) {
          return e.x + `,` + e.y;
        })
        .join(` `),
    )
    .attr(`class`, `label-container`)
    .attr(`transform`, `translate(` + -t / 2 + `,` + n / 2 + `)`);
}
async function oe(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 28 : i,
    o = t.look === `neo` ? 24 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.width ?? c.width) + (t.look === `neo` ? a * 2 : a + Ft),
    u = (t?.height ?? c.height) + (t.look === `neo` ? o * 2 : o),
    d = l,
    f = -u,
    p = [
      { x: 0 + Ft, y: f },
      { x: d, y: f },
      { x: d, y: 0 },
      { x: 0, y: 0 },
      { x: 0, y: f + Ft },
      { x: 0 + Ft, y: f },
    ],
    m,
    { cssStyles: h } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = A(t, {}),
      r = P(p),
      i = e.path(r, n);
    ((m = s
      .insert(() => i, `:first-child`)
      .attr(`transform`, `translate(${-l / 2}, ${u / 2})`)),
      h && m.attr(`style`, h));
  } else m = H(s, l, u, p);
  return (
    r && m.attr(`style`, r),
    J(t, m),
    (t.intersect = function (e) {
      return Q.polygon(t, p, e);
    }),
    s
  );
}
function se(e, t) {
  let { nodeStyles: n } = D(t);
  t.label = ``;
  let r = e
      .insert(`g`)
      .attr(`class`, Y(t))
      .attr(`id`, t.domId ?? t.id),
    { cssStyles: i } = t,
    a = Math.max(28, t.width ?? 0),
    o = [
      { x: 0, y: a / 2 },
      { x: a / 2, y: 0 },
      { x: 0, y: -a / 2 },
      { x: -a / 2, y: 0 },
    ],
    s = N.svg(r),
    c = A(t, {});
  t.look !== `handDrawn` && ((c.roughness = 0), (c.fillStyle = `solid`));
  let l = P(o),
    u = s.path(l, c),
    d = r.insert(() => u, `:first-child`);
  return (
    i && t.look !== `handDrawn` && d.selectAll(`path`).attr(`style`, i),
    n && t.look !== `handDrawn` && d.selectAll(`path`).attr(`style`, n),
    (t.width = 28),
    (t.height = 28),
    (t.intersect = function (e) {
      return Q.polygon(t, o, e);
    }),
    r
  );
}
async function ce(e, t, r) {
  let { labelStyles: i, nodeStyles: a } = D(t);
  t.labelStyle = i;
  let { shapeSvg: o, bbox: s, halfPadding: l } = await q(e, t, Y(t)),
    u = r?.padding ?? l,
    d = t.look === `neo` ? s.width / 2 + 32 : s.width / 2 + u,
    f,
    { cssStyles: p } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(o),
      n = A(t, {}),
      r = e.circle(0, 0, d * 2, n);
    ((f = o.insert(() => r, `:first-child`)),
      f.attr(`class`, `basic label-container`).attr(`style`, c(p)));
  } else
    f = o
      .insert(`circle`, `:first-child`)
      .attr(`class`, `basic label-container`)
      .attr(`style`, a)
      .attr(`r`, d)
      .attr(`cx`, 0)
      .attr(`cy`, 0);
  return (
    J(t, f),
    (t.calcIntersect = function (e, t) {
      let n = e.width / 2;
      return Q.circle(e, n, t);
    }),
    (t.intersect = function (e) {
      return (n.info(`Circle intersect`, t, d, e), Q.circle(t, d, e));
    }),
    o
  );
}
function le(e) {
  let t = Math.cos(Math.PI / 4),
    n = Math.sin(Math.PI / 4),
    r = e * 2,
    i = { x: (r / 2) * t, y: (r / 2) * n },
    a = { x: -(r / 2) * t, y: (r / 2) * n },
    o = { x: -(r / 2) * t, y: -(r / 2) * n },
    s = { x: (r / 2) * t, y: -(r / 2) * n };
  return `M ${a.x},${a.y} L ${s.x},${s.y}
                   M ${i.x},${i.y} L ${o.x},${o.y}`;
}
function ue(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  ((t.labelStyle = r), (t.label = ``));
  let a = e
      .insert(`g`)
      .attr(`class`, Y(t))
      .attr(`id`, t.domId ?? t.id),
    o = Math.max(30, t?.width ?? 0),
    { cssStyles: s } = t,
    c = N.svg(a),
    l = A(t, {});
  t.look !== `handDrawn` && ((l.roughness = 0), (l.fillStyle = `solid`));
  let u = c.circle(0, 0, o * 2, l),
    d = le(o),
    f = c.path(d, l),
    p = a.insert(() => u, `:first-child`);
  return (
    p.insert(() => f),
    p.attr(`class`, `outer-path`),
    s && t.look !== `handDrawn` && p.selectAll(`path`).attr(`style`, s),
    i && t.look !== `handDrawn` && p.selectAll(`path`).attr(`style`, i),
    J(t, p),
    (t.intersect = function (e) {
      return (
        n.info(`crossedCircle intersect`, t, { radius: o, point: e }),
        Q.circle(t, o, e)
      );
    }),
    a
  );
}
function U(e, t, n, r = 100, i = 0, a = 180) {
  let o = [],
    s = (i * Math.PI) / 180,
    c = ((a * Math.PI) / 180 - s) / (r - 1);
  for (let i = 0; i < r; i++) {
    let r = s + i * c,
      a = e + n * Math.cos(r),
      l = t + n * Math.sin(r);
    o.push({ x: -a, y: -l });
  }
  return o;
}
async function de(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)),
    s = t.look === `neo` ? 18 : (t.padding ?? 0),
    c = t.look === `neo` ? 12 : (t.padding ?? 0),
    l = a.width + s,
    u = a.height + c,
    d = Math.max(5, u * 0.1),
    { cssStyles: f } = t,
    p = [
      ...U(l / 2, -u / 2, d, 30, -90, 0),
      { x: -l / 2 - d, y: d },
      ...U(l / 2 + d * 2, -d, d, 20, -180, -270),
      ...U(l / 2 + d * 2, d, d, 20, -90, -180),
      { x: -l / 2 - d, y: -u / 2 },
      ...U(l / 2, u / 2, d, 20, 0, 90),
    ],
    m = [
      { x: l / 2, y: -u / 2 - d },
      { x: -l / 2, y: -u / 2 - d },
      ...U(l / 2, -u / 2, d, 20, -90, 0),
      { x: -l / 2 - d, y: -d },
      ...U(l / 2 + l * 0.1, -d, d, 20, -180, -270),
      ...U(l / 2 + l * 0.1, d, d, 20, -90, -180),
      { x: -l / 2 - d, y: u / 2 },
      ...U(l / 2, u / 2, d, 20, 0, 90),
      { x: -l / 2, y: u / 2 + d },
      { x: l / 2, y: u / 2 + d },
    ],
    h = N.svg(i),
    g = A(t, { fill: `none` });
  t.look !== `handDrawn` && ((g.roughness = 0), (g.fillStyle = `solid`));
  let _ = P(p).replace(`Z`, ``),
    v = h.path(_, g),
    y = P(m),
    b = h.path(y, { ...g }),
    x = i.insert(`g`, `:first-child`);
  return (
    x.insert(() => b, `:first-child`).attr(`stroke-opacity`, 0),
    x.insert(() => v, `:first-child`),
    x.attr(`class`, `text`),
    f && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, f),
    r && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, r),
    x.attr(`transform`, `translate(${d}, 0)`),
    o.attr(
      `transform`,
      `translate(${-l / 2 + d - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`,
    ),
    J(t, x),
    (t.intersect = function (e) {
      return Q.polygon(t, m, e);
    }),
    i
  );
}
function W(e, t, n, r = 100, i = 0, a = 180) {
  let o = [],
    s = (i * Math.PI) / 180,
    c = ((a * Math.PI) / 180 - s) / (r - 1);
  for (let i = 0; i < r; i++) {
    let r = s + i * c,
      a = e + n * Math.cos(r),
      l = t + n * Math.sin(r);
    o.push({ x: a, y: l });
  }
  return o;
}
async function fe(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)),
    s = t.look === `neo` ? 18 : (t.padding ?? 0),
    c = t.look === `neo` ? 12 : (t.padding ?? 0),
    l = a.width + (t.look === `neo` ? s * 2 : s),
    u = a.height + (t.look === `neo` ? c * 2 : c),
    d = Math.max(5, u * 0.1),
    { cssStyles: f } = t,
    p = [
      ...W(l / 2, -u / 2, d, 20, -90, 0),
      { x: l / 2 + d, y: -d },
      ...W(l / 2 + d * 2, -d, d, 20, -180, -270),
      ...W(l / 2 + d * 2, d, d, 20, -90, -180),
      { x: l / 2 + d, y: u / 2 },
      ...W(l / 2, u / 2, d, 20, 0, 90),
    ],
    m = [
      { x: -l / 2, y: -u / 2 - d },
      { x: l / 2, y: -u / 2 - d },
      ...W(l / 2, -u / 2, d, 20, -90, 0),
      { x: l / 2 + d, y: -d },
      ...W(l / 2 + d * 2, -d, d, 20, -180, -270),
      ...W(l / 2 + d * 2, d, d, 20, -90, -180),
      { x: l / 2 + d, y: u / 2 },
      ...W(l / 2, u / 2, d, 20, 0, 90),
      { x: l / 2, y: u / 2 + d },
      { x: -l / 2, y: u / 2 + d },
    ],
    h = N.svg(i),
    g = A(t, { fill: `none` });
  t.look !== `handDrawn` && ((g.roughness = 0), (g.fillStyle = `solid`));
  let _ = P(p).replace(`Z`, ``),
    v = h.path(_, g),
    y = P(m),
    b = h.path(y, { ...g }),
    x = i.insert(`g`, `:first-child`);
  return (
    x.insert(() => b, `:first-child`).attr(`stroke-opacity`, 0),
    x.insert(() => v, `:first-child`),
    x.attr(`class`, `text`),
    f && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, f),
    r && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, r),
    x.attr(`transform`, `translate(${-d}, 0)`),
    o.attr(
      `transform`,
      `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`,
    ),
    J(t, x),
    (t.intersect = function (e) {
      return Q.polygon(t, m, e);
    }),
    i
  );
}
function G(e, t, n, r = 100, i = 0, a = 180) {
  let o = [],
    s = (i * Math.PI) / 180,
    c = ((a * Math.PI) / 180 - s) / (r - 1);
  for (let i = 0; i < r; i++) {
    let r = s + i * c,
      a = e + n * Math.cos(r),
      l = t + n * Math.sin(r);
    o.push({ x: -a, y: -l });
  }
  return o;
}
async function pe(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)),
    s = t.look === `neo` ? 18 : (t.padding ?? 0),
    c = t.look === `neo` ? 12 : (t.padding ?? 0),
    l = a.width + (t.look === `neo` ? s * 2 : s),
    u = a.height + (t.look === `neo` ? c * 2 : c),
    d = Math.max(5, u * 0.1),
    { cssStyles: f } = t,
    p = [
      ...G(l / 2, -u / 2, d, 30, -90, 0),
      { x: -l / 2 - d, y: d },
      ...G(l / 2 + d * 2, -d, d, 20, -180, -270),
      ...G(l / 2 + d * 2, d, d, 20, -90, -180),
      { x: -l / 2 - d, y: -u / 2 },
      ...G(l / 2, u / 2, d, 20, 0, 90),
    ],
    m = [
      ...G(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
      { x: l / 2 - d / 2, y: d },
      ...G(-l / 2 - d / 2, -d, d, 20, 0, 90),
      ...G(-l / 2 - d / 2, d, d, 20, -90, 0),
      { x: l / 2 - d / 2, y: -d },
      ...G(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270),
    ],
    h = [
      { x: l / 2, y: -u / 2 - d },
      { x: -l / 2, y: -u / 2 - d },
      ...G(l / 2, -u / 2, d, 20, -90, 0),
      { x: -l / 2 - d, y: -d },
      ...G(l / 2 + d * 2, -d, d, 20, -180, -270),
      ...G(l / 2 + d * 2, d, d, 20, -90, -180),
      { x: -l / 2 - d, y: u / 2 },
      ...G(l / 2, u / 2, d, 20, 0, 90),
      { x: -l / 2, y: u / 2 + d },
      { x: l / 2 - d - d / 2, y: u / 2 + d },
      ...G(-l / 2 + d + d / 2, -u / 2, d, 20, -90, -180),
      { x: l / 2 - d / 2, y: d },
      ...G(-l / 2 - d / 2, -d, d, 20, 0, 90),
      ...G(-l / 2 - d / 2, d, d, 20, -90, 0),
      { x: l / 2 - d / 2, y: -d },
      ...G(-l / 2 + d + d / 2, u / 2, d, 30, -180, -270),
    ],
    g = N.svg(i),
    _ = A(t, { fill: `none` });
  t.look !== `handDrawn` && ((_.roughness = 0), (_.fillStyle = `solid`));
  let v = P(p).replace(`Z`, ``),
    y = g.path(v, _),
    b = P(m).replace(`Z`, ``),
    x = g.path(b, _),
    S = P(h),
    C = g.path(S, { ..._ }),
    w = i.insert(`g`, `:first-child`);
  return (
    w.insert(() => C, `:first-child`).attr(`stroke-opacity`, 0),
    w.insert(() => y, `:first-child`),
    w.insert(() => x, `:first-child`),
    w.attr(`class`, `text`),
    f && t.look !== `handDrawn` && w.selectAll(`path`).attr(`style`, f),
    r && t.look !== `handDrawn` && w.selectAll(`path`).attr(`style`, r),
    w.attr(`transform`, `translate(${d - d / 4}, 0)`),
    o.attr(
      `transform`,
      `translate(${-l / 2 + (t.padding ?? 0) / 2 - (a.x - (a.left ?? 0))},${-u / 2 + (t.padding ?? 0) / 2 - (a.y - (a.top ?? 0))})`,
    ),
    J(t, w),
    (t.intersect = function (e) {
      return Q.polygon(t, h, e);
    }),
    i
  );
}
async function me(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = Math.max(20, (c.width + a * 2) * 1.25, t?.width ?? 0),
    u = Math.max(5, c.height + o * 2, t?.height ?? 0),
    d = u / 2,
    { cssStyles: f } = t,
    p = N.svg(s),
    m = A(t, {});
  t.look !== `handDrawn` && ((m.roughness = 0), (m.fillStyle = `solid`));
  let h = l,
    g = u,
    _ = h - d,
    v = g / 4,
    y = [
      { x: _, y: 0 },
      { x: v, y: 0 },
      { x: 0, y: g / 2 },
      { x: v, y: g },
      { x: _, y: g },
      ...I(-_, -g / 2, d, 50, 270, 90),
    ],
    b = P(y),
    x = p.path(b, m),
    S = s.insert(() => x, `:first-child`);
  return (
    S.attr(`class`, `basic label-container outer-path`),
    f && t.look !== `handDrawn` && S.selectChildren(`path`).attr(`style`, f),
    r && t.look !== `handDrawn` && S.selectChildren(`path`).attr(`style`, r),
    S.attr(`transform`, `translate(${-l / 2}, ${-u / 2})`),
    J(t, S),
    (t.intersect = function (e) {
      return Q.polygon(t, y, e);
    }),
    s
  );
}
async function he(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 24 : i,
    o = t.look === `neo` ? 24 : i;
  if (t.width || t.height) {
    let e = t.width ?? 0;
    ((t.width = (t.width ?? 0) - o), t.width < Bt && (t.width = Bt));
    let n = e / 2 / (2.5 + e / 50);
    ((t.height = (t.height ?? 0) - a - n * 3),
      t.height < zt && (t.height = zt));
  }
  let { shapeSvg: s, bbox: l, label: u } = await q(e, t, Y(t)),
    d = (t.width ? t.width : l.width) + o,
    f = d / 2,
    p = f / (2.5 + d / 50),
    m = (t.height ? t.height : l.height) + a + p,
    h,
    { cssStyles: g } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = Lt(0, 0, d, m, f, p),
      r = Rt(0, p, d, m, f, p),
      i = A(t, {}),
      a = e.path(n, i),
      o = e.path(r, A(t, { fill: `none` }));
    ((h = s.insert(() => o, `:first-child`)),
      (h = s.insert(() => a, `:first-child`)),
      h.attr(`class`, `basic label-container`),
      g && h.attr(`style`, g));
  } else {
    let e = It(0, 0, d, m, f, p);
    h = s
      .insert(`path`, `:first-child`)
      .attr(`d`, e)
      .attr(`class`, `basic label-container outer-path`)
      .attr(`style`, c(g))
      .attr(`style`, r);
  }
  return (
    h.attr(`label-offset-y`, p),
    h.attr(`transform`, `translate(${-d / 2}, ${-(m / 2 + p)})`),
    J(t, h),
    u.attr(
      `transform`,
      `translate(${-(l.width / 2) - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + (t.padding ?? 0) / 1.5 - (l.y - (l.top ?? 0))})`,
    ),
    (t.intersect = function (e) {
      let n = Q.rect(t, e),
        r = n.x - (t.x ?? 0);
      if (
        f != 0 &&
        (Math.abs(r) < (t.width ?? 0) / 2 ||
          (Math.abs(r) == (t.width ?? 0) / 2 &&
            Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - p))
      ) {
        let i = p * p * (1 - (r * r) / (f * f));
        (i > 0 && (i = Math.sqrt(i)),
          (i = p - i),
          e.y - (t.y ?? 0) > 0 && (i = -i),
          (n.y += i));
      }
      return n;
    }),
    s
  );
}
async function ge(e, t, n) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let { shapeSvg: a, bbox: o } = await q(e, t, Y(t)),
    s = Math.max(o.width + n.labelPaddingX * 2, t?.width || 0),
    l = Math.max(o.height + n.labelPaddingY * 2, t?.height || 0),
    u = -s / 2,
    d = -l / 2,
    f,
    { rx: p, ry: m } = t,
    { cssStyles: h } = t;
  if ((n?.rx && n.ry && ((p = n.rx), (m = n.ry)), t.look === `handDrawn`)) {
    let e = N.svg(a),
      n = A(t, {}),
      r =
        p || m ? e.path(Z(u, d, s, l, p || 0), n) : e.rectangle(u, d, s, l, n);
    ((f = a.insert(() => r, `:first-child`)),
      f.attr(`class`, `basic label-container`).attr(`style`, c(h)));
  } else
    ((f = a.insert(`rect`, `:first-child`)),
      f
        .attr(`class`, `basic label-container`)
        .attr(`style`, i)
        .attr(`rx`, c(p))
        .attr(`ry`, c(m))
        .attr(`x`, u)
        .attr(`y`, d)
        .attr(`width`, s)
        .attr(`height`, l));
  return (
    J(t, f),
    (t.calcIntersect = function (e, t) {
      return Q.rect(e, t);
    }),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    a
  );
}
async function _e(e, t) {
  let {
      cssClasses: n,
      labelPaddingX: r,
      labelPaddingY: i,
      padding: a,
      width: o,
      height: s,
    } = t,
    c = await ge(e, t, {
      rx: 0,
      ry: 0,
      classes: n ?? ``,
      labelPaddingX: r ?? (a ?? 0) * 2,
      labelPaddingY: i ?? a ?? 0,
    });
  if (t.look === `handDrawn`) {
    let e = N.svg(c),
      n = A(t, {}),
      r = c.select(`.basic.label-container > path:nth-child(2)`),
      i = r.node();
    if (!i) return c;
    let a = null;
    if (i instanceof SVGGraphicsElement) a = i.getBBox();
    else return c;
    return (
      c.insert(
        () => e.line(a.x, a.y, a.x + a.width, a.y, n),
        `.basic.label-container g.label`,
      ),
      c.insert(
        () => e.line(a.x, a.y + a.height, a.x + a.width, a.y + a.height, n),
        `.basic.label-container g.label`,
      ),
      r.remove(),
      c
    );
  }
  let l = c.select(`.basic.label-container`),
    u = (Number(l.attr(`width`)) || o) ?? 0,
    d = (Number(l.attr(`height`)) || s) ?? 0;
  return (u > 0 && d > 0 && l.attr(`stroke-dasharray`, `${u} ${d}`), c);
}
async function ve(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.look === `neo` ? 16 : (t.padding ?? 0),
    a = t.look === `neo` ? 16 : (t.padding ?? 0),
    { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)),
    l = s.width + i,
    u = s.height + a,
    d = u * 0.2,
    f = -l / 2,
    p = -u / 2 - d / 2,
    { cssStyles: m } = t,
    h = N.svg(o),
    g = A(t, {});
  t.look !== `handDrawn` && ((g.roughness = 0), (g.fillStyle = `solid`));
  let _ = [
      { x: f, y: p + d },
      { x: -f, y: p + d },
      { x: -f, y: -p },
      { x: f, y: -p },
      { x: f, y: p },
      { x: -f, y: p },
      { x: -f, y: p + d },
    ],
    v = h.polygon(
      _.map((e) => [e.x, e.y]),
      g,
    ),
    y = o.insert(() => v, `:first-child`);
  return (
    y.attr(`class`, `basic label-container outer-path`),
    m && t.look !== `handDrawn` && y.selectAll(`path`).attr(`style`, m),
    r && t.look !== `handDrawn` && y.selectAll(`path`).attr(`style`, r),
    c.attr(
      `transform`,
      `translate(${f + (t.padding ?? 0) / 2 - (s.x - (s.left ?? 0))}, ${p + d + (t.padding ?? 0) / 2 - (s.y - (s.top ?? 0))})`,
    ),
    J(t, y),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    o
  );
}
async function ye(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t),
    a = t.look === `neo` ? 12 : 5;
  t.labelStyle = r;
  let o = t.padding ?? 0,
    s = t.look === `neo` ? 16 : o,
    { shapeSvg: l, bbox: u } = await q(e, t, Y(t)),
    d = (t?.width ? t?.width / 2 : u.width / 2) + (s ?? 0),
    f = d - a,
    p,
    { cssStyles: m } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(l),
      n = A(t, { roughness: 0.2, strokeWidth: 2.5 }),
      r = A(t, { roughness: 0.2, strokeWidth: 1.5 }),
      i = e.circle(0, 0, d * 2, n),
      a = e.circle(0, 0, f * 2, r);
    ((p = l.insert(`g`, `:first-child`)),
      p.attr(`class`, c(t.cssClasses)).attr(`style`, c(m)),
      p.node()?.appendChild(i),
      p.node()?.appendChild(a));
  } else {
    p = l.insert(`g`, `:first-child`);
    let e = p.insert(`circle`, `:first-child`),
      t = p.insert(`circle`);
    (p.attr(`class`, `basic label-container`).attr(`style`, i),
      e
        .attr(`class`, `outer-circle`)
        .attr(`style`, i)
        .attr(`r`, d)
        .attr(`cx`, 0)
        .attr(`cy`, 0),
      t
        .attr(`class`, `inner-circle`)
        .attr(`style`, i)
        .attr(`r`, f)
        .attr(`cx`, 0)
        .attr(`cy`, 0));
  }
  return (
    J(t, p),
    (t.intersect = function (e) {
      return (n.info(`DoubleCircle intersect`, t, d, e), Q.circle(t, d, e));
    }),
    l
  );
}
function be(e, t, { config: { themeVariables: r } }) {
  let { labelStyles: i, nodeStyles: a } = D(t);
  ((t.label = ``), (t.labelStyle = i));
  let o = e
      .insert(`g`)
      .attr(`class`, Y(t))
      .attr(`id`, t.domId ?? t.id),
    { cssStyles: s } = t,
    c = N.svg(o),
    { nodeBorder: l } = r,
    u = A(t, { fillStyle: `solid` });
  t.look !== `handDrawn` && (u.roughness = 0);
  let d = c.circle(0, 0, 14, u),
    f = o.insert(() => d, `:first-child`);
  return (
    f.selectAll(`path`).attr(`style`, `fill: ${l} !important;`),
    s &&
      s.length > 0 &&
      t.look !== `handDrawn` &&
      f.selectAll(`path`).attr(`style`, s),
    a && t.look !== `handDrawn` && f.selectAll(`path`).attr(`style`, a),
    J(t, f),
    (t.intersect = function (e) {
      return (
        n.info(`filledCircle intersect`, t, { radius: 7, point: e }),
        Q.circle(t, 7, e)
      );
    }),
    o
  );
}
async function xe(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let a = t.padding ?? 0,
    o = t.look === `neo` ? a * 2 : a;
  (t.width || t.height) &&
    ((t.height = t?.height ?? 0),
    t.height < Vt && (t.height = Vt),
    (t.width = (t?.width ?? 0) - o - o / 2),
    t.width < Ht && (t.width = Ht));
  let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)),
    u = (t?.width ? t?.width : c.width) + (o ?? 0),
    d = t?.height ? t?.height : u + c.height,
    f = d,
    p = [
      { x: 0, y: -d },
      { x: f, y: -d },
      { x: f / 2, y: 0 },
    ],
    { cssStyles: m } = t,
    h = N.svg(s),
    g = A(t, {});
  t.look !== `handDrawn` && ((g.roughness = 0), (g.fillStyle = `solid`));
  let _ = P(p),
    v = h.path(_, g),
    y = s
      .insert(() => v, `:first-child`)
      .attr(`transform`, `translate(${-d / 2}, ${d / 2})`)
      .attr(`class`, `outer-path`);
  return (
    m && t.look !== `handDrawn` && y.selectChildren(`path`).attr(`style`, m),
    i && t.look !== `handDrawn` && y.selectChildren(`path`).attr(`style`, i),
    (t.width = u),
    (t.height = d),
    J(t, y),
    l.attr(
      `transform`,
      `translate(${-c.width / 2 - (c.x - (c.left ?? 0))}, ${-d / 2 + (t.padding ?? 0) / 2 + (c.y - (c.top ?? 0))})`,
    ),
    (t.intersect = function (e) {
      return (n.info(`Triangle intersect`, t, p, e), Q.polygon(t, p, e));
    }),
    s
  );
}
function Se(e, t, { dir: n, config: { state: r, themeVariables: i } }) {
  let { nodeStyles: a } = D(t);
  t.label = ``;
  let o = e
      .insert(`g`)
      .attr(`class`, Y(t))
      .attr(`id`, t.domId ?? t.id),
    { cssStyles: s } = t,
    c = Math.max(70, t?.width ?? 0),
    l = Math.max(10, t?.height ?? 0);
  n === `LR` &&
    ((c = Math.max(10, t?.width ?? 0)), (l = Math.max(70, t?.height ?? 0)));
  let u = (-1 * c) / 2,
    d = (-1 * l) / 2,
    f = N.svg(o),
    p = A(t, { stroke: i.lineColor, fill: i.lineColor });
  t.look !== `handDrawn` && ((p.roughness = 0), (p.fillStyle = `solid`));
  let m = f.rectangle(u, d, c, l, p),
    h = o.insert(() => m, `:first-child`);
  (s && t.look !== `handDrawn` && h.selectAll(`path`).attr(`style`, s),
    a && t.look !== `handDrawn` && h.selectAll(`path`).attr(`style`, a),
    J(t, h));
  let g = r?.padding ?? 0;
  return (
    t.width && t.height && ((t.width += g / 2 || 0), (t.height += g / 2 || 0)),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    o
  );
}
async function Ce(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let a = t.look === `neo` ? 16 : (t.padding ?? 0),
    o = t.look === `neo` ? 12 : (t.padding ?? 0);
  (t.width || t.height) &&
    ((t.height = (t?.height ?? 0) - o * 2),
    t.height < 10 && (t.height = 10),
    (t.width = (t?.width ?? 0) - a * 2),
    t.width < 15 && (t.width = 15));
  let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.width ? t?.width : Math.max(15, c.width)) + a * 2,
    u = (t?.height ? t?.height : Math.max(10, c.height)) + o * 2,
    d = u / 2,
    { cssStyles: f } = t,
    p = N.svg(s),
    m = A(t, {});
  t.look !== `handDrawn` && ((m.roughness = 0), (m.fillStyle = `solid`));
  let h = [
      { x: -l / 2, y: -u / 2 },
      { x: l / 2 - d, y: -u / 2 },
      ...I(-l / 2 + d, 0, d, 50, 90, 270),
      { x: l / 2 - d, y: u / 2 },
      { x: -l / 2, y: u / 2 },
    ],
    g = P(h),
    _ = p.path(g, m),
    v = s.insert(() => _, `:first-child`);
  return (
    v.attr(`class`, `basic label-container outer-path`),
    f && t.look !== `handDrawn` && v.selectChildren(`path`).attr(`style`, f),
    i && t.look !== `handDrawn` && v.selectChildren(`path`).attr(`style`, i),
    J(t, v),
    (t.intersect = function (e) {
      return (
        n.info(`Pill intersect`, t, { radius: d, point: e }),
        Q.polygon(t, h, e)
      );
    }),
    s
  );
}
async function we(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t),
    i = t.look === `neo` ? 3.5 : 4;
  t.labelStyle = n;
  let a = t.padding ?? 0,
    o = t.look === `neo` ? 70 : a,
    s = t.look === `neo` ? 32 : a;
  if (t.width || t.height) {
    let e = (t.height ?? 0) / i;
    ((t.width = (t?.width ?? 0) - 2 * e - s), (t.height = (t.height ?? 0) - o));
  }
  let { shapeSvg: c, bbox: l } = await q(e, t, Y(t)),
    u = (t?.height ? t?.height : l.height) + o,
    d = u / i,
    f = (t?.width ? t?.width : l.width) + 2 * d + s,
    p = [
      { x: d, y: 0 },
      { x: f - d, y: 0 },
      { x: f, y: -u / 2 },
      { x: f - d, y: -u },
      { x: d, y: -u },
      { x: 0, y: -u / 2 },
    ],
    m,
    { cssStyles: h } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(c),
      n = A(t, {}),
      r = Ut(0, 0, f, u, d),
      i = e.path(r, n);
    ((m = c
      .insert(() => i, `:first-child`)
      .attr(`transform`, `translate(${-f / 2}, ${u / 2})`)),
      h && m.attr(`style`, h));
  } else m = H(c, f, u, p);
  return (
    r && m.attr(`style`, r),
    (t.width = f),
    (t.height = u),
    J(t, m),
    (t.intersect = function (e) {
      return Q.polygon(t, p, e);
    }),
    c
  );
}
async function Te(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  ((t.label = ``), (t.labelStyle = r));
  let { shapeSvg: a } = await q(e, t, Y(t)),
    o = Math.max(30, t?.width ?? 0),
    s = Math.max(30, t?.height ?? 0),
    { cssStyles: c } = t,
    l = N.svg(a),
    u = A(t, {});
  t.look !== `handDrawn` && ((u.roughness = 0), (u.fillStyle = `solid`));
  let d = [
      { x: 0, y: 0 },
      { x: o, y: 0 },
      { x: 0, y: s },
      { x: o, y: s },
    ],
    f = P(d),
    p = l.path(f, u),
    m = a.insert(() => p, `:first-child`);
  return (
    m.attr(`class`, `basic label-container outer-path`),
    c && t.look !== `handDrawn` && m.selectChildren(`path`).attr(`style`, c),
    i && t.look !== `handDrawn` && m.selectChildren(`path`).attr(`style`, i),
    m.attr(`transform`, `translate(${-o / 2}, ${-s / 2})`),
    J(t, m),
    (t.intersect = function (e) {
      return (n.info(`Pill intersect`, t, { points: d }), Q.polygon(t, d, e));
    }),
    a
  );
}
async function Ee(e, t, { config: { themeVariables: r, flowchart: i } }) {
  let { labelStyles: a } = D(t);
  t.labelStyle = a;
  let o = t.assetHeight ?? 48,
    s = t.assetWidth ?? 48,
    c = Math.max(o, s),
    l = i?.wrappingWidth;
  t.width = Math.max(c, l ?? 0);
  let { shapeSvg: u, bbox: d, label: f } = await q(e, t, `icon-shape default`),
    p = t.pos === `t`,
    m = c,
    h = c,
    { nodeBorder: g } = r,
    { stylesMap: _ } = j(t),
    v = -h / 2,
    y = -m / 2,
    b = t.label ? 8 : 0,
    S = N.svg(u),
    C = A(t, { stroke: `none`, fill: `none` });
  t.look !== `handDrawn` && ((C.roughness = 0), (C.fillStyle = `solid`));
  let w = S.rectangle(v, y, h, m, C),
    T = Math.max(h, d.width),
    E = m + d.height + b,
    O = S.rectangle(-T / 2, -E / 2, T, E, {
      ...C,
      fill: `transparent`,
      stroke: `none`,
    }),
    k = u.insert(() => w, `:first-child`),
    M = u.insert(() => O);
  if (t.icon) {
    let e = u.append(`g`);
    e.html(
      `<g>${await x(t.icon, { height: c, width: c, fallbackPrefix: `` })}</g>`,
    );
    let n = e.node().getBBox(),
      r = n.width,
      i = n.height,
      a = n.x,
      o = n.y;
    (e.attr(
      `transform`,
      `translate(${-r / 2 - a},${p ? d.height / 2 + b / 2 - i / 2 - o : -d.height / 2 - b / 2 - i / 2 - o})`,
    ),
      e.attr(`style`, `color: ${_.get(`stroke`) ?? g};`));
  }
  return (
    f.attr(
      `transform`,
      `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${p ? -E / 2 : E / 2 - d.height})`,
    ),
    k.attr(
      `transform`,
      `translate(0,${p ? d.height / 2 + b / 2 : -d.height / 2 - b / 2})`,
    ),
    J(t, M),
    (t.intersect = function (e) {
      if ((n.info(`iconSquare intersect`, t, e), !t.label)) return Q.rect(t, e);
      let r = t.x ?? 0,
        i = t.y ?? 0,
        a = t.height ?? 0,
        o = [];
      return (
        (o = p
          ? [
              { x: r - d.width / 2, y: i - a / 2 },
              { x: r + d.width / 2, y: i - a / 2 },
              { x: r + d.width / 2, y: i - a / 2 + d.height + b },
              { x: r + h / 2, y: i - a / 2 + d.height + b },
              { x: r + h / 2, y: i + a / 2 },
              { x: r - h / 2, y: i + a / 2 },
              { x: r - h / 2, y: i - a / 2 + d.height + b },
              { x: r - d.width / 2, y: i - a / 2 + d.height + b },
            ]
          : [
              { x: r - h / 2, y: i - a / 2 },
              { x: r + h / 2, y: i - a / 2 },
              { x: r + h / 2, y: i - a / 2 + m },
              { x: r + d.width / 2, y: i - a / 2 + m },
              { x: r + d.width / 2 / 2, y: i + a / 2 },
              { x: r - d.width / 2, y: i + a / 2 },
              { x: r - d.width / 2, y: i - a / 2 + m },
              { x: r - h / 2, y: i - a / 2 + m },
            ]),
        Q.polygon(t, o, e)
      );
    }),
    u
  );
}
async function De(e, t, { config: { themeVariables: r, flowchart: i } }) {
  let { labelStyles: a } = D(t);
  t.labelStyle = a;
  let o = t.assetHeight ?? 48,
    s = t.assetWidth ?? 48,
    c = Math.max(o, s),
    l = i?.wrappingWidth;
  t.width = Math.max(c, l ?? 0);
  let { shapeSvg: u, bbox: d, label: f } = await q(e, t, `icon-shape default`),
    p = t.label ? 8 : 0,
    m = t.pos === `t`,
    { nodeBorder: h, mainBkg: g } = r,
    { stylesMap: _ } = j(t),
    v = N.svg(u),
    y = A(t, {});
  (t.look !== `handDrawn` && ((y.roughness = 0), (y.fillStyle = `solid`)),
    (y.stroke = _.get(`fill`) ?? g));
  let b = u.append(`g`);
  t.icon &&
    b.html(
      `<g>${await x(t.icon, { height: c, width: c, fallbackPrefix: `` })}</g>`,
    );
  let S = b.node().getBBox(),
    C = S.width,
    w = S.height,
    T = S.x,
    E = S.y,
    O = Math.max(C, w) * Math.SQRT2 + 40,
    k = v.circle(0, 0, O, y),
    M = Math.max(O, d.width),
    P = O + d.height + p,
    F = v.rectangle(-M / 2, -P / 2, M, P, {
      ...y,
      fill: `transparent`,
      stroke: `none`,
    }),
    I = u.insert(() => k, `:first-child`),
    L = u.insert(() => F);
  return (
    b.attr(
      `transform`,
      `translate(${-C / 2 - T},${m ? d.height / 2 + p / 2 - w / 2 - E : -d.height / 2 - p / 2 - w / 2 - E})`,
    ),
    b.attr(`style`, `color: ${_.get(`stroke`) ?? h};`),
    f.attr(
      `transform`,
      `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -P / 2 : P / 2 - d.height})`,
    ),
    I.attr(
      `transform`,
      `translate(0,${m ? d.height / 2 + p / 2 : -d.height / 2 - p / 2})`,
    ),
    J(t, L),
    (t.intersect = function (e) {
      return (n.info(`iconSquare intersect`, t, e), Q.rect(t, e));
    }),
    u
  );
}
async function Oe(e, t, { config: { themeVariables: r, flowchart: i } }) {
  let { labelStyles: a } = D(t);
  t.labelStyle = a;
  let o = t.assetHeight ?? 48,
    s = t.assetWidth ?? 48,
    c = Math.max(o, s),
    l = i?.wrappingWidth;
  t.width = Math.max(c, l ?? 0);
  let {
      shapeSvg: u,
      bbox: d,
      halfPadding: f,
      label: p,
    } = await q(e, t, `icon-shape default`),
    m = t.pos === `t`,
    h = c + f * 2,
    g = c + f * 2,
    { nodeBorder: _, mainBkg: v } = r,
    { stylesMap: y } = j(t),
    b = -g / 2,
    S = -h / 2,
    C = t.label ? 8 : 0,
    w = N.svg(u),
    T = A(t, {});
  (t.look !== `handDrawn` && ((T.roughness = 0), (T.fillStyle = `solid`)),
    (T.stroke = y.get(`fill`) ?? v));
  let E = w.path(Z(b, S, g, h, 5), T),
    O = Math.max(g, d.width),
    k = h + d.height + C,
    M = w.rectangle(-O / 2, -k / 2, O, k, {
      ...T,
      fill: `transparent`,
      stroke: `none`,
    }),
    P = u.insert(() => E, `:first-child`).attr(`class`, `icon-shape2`),
    F = u.insert(() => M);
  if (t.icon) {
    let e = u.append(`g`);
    e.html(
      `<g>${await x(t.icon, { height: c, width: c, fallbackPrefix: `` })}</g>`,
    );
    let n = e.node().getBBox(),
      r = n.width,
      i = n.height,
      a = n.x,
      o = n.y;
    (e.attr(
      `transform`,
      `translate(${-r / 2 - a},${m ? d.height / 2 + C / 2 - i / 2 - o : -d.height / 2 - C / 2 - i / 2 - o})`,
    ),
      e.attr(`style`, `color: ${y.get(`stroke`) ?? _};`));
  }
  return (
    p.attr(
      `transform`,
      `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -k / 2 : k / 2 - d.height})`,
    ),
    P.attr(
      `transform`,
      `translate(0,${m ? d.height / 2 + C / 2 : -d.height / 2 - C / 2})`,
    ),
    J(t, F),
    (t.intersect = function (e) {
      if ((n.info(`iconSquare intersect`, t, e), !t.label)) return Q.rect(t, e);
      let r = t.x ?? 0,
        i = t.y ?? 0,
        a = t.height ?? 0,
        o = [];
      return (
        (o = m
          ? [
              { x: r - d.width / 2, y: i - a / 2 },
              { x: r + d.width / 2, y: i - a / 2 },
              { x: r + d.width / 2, y: i - a / 2 + d.height + C },
              { x: r + g / 2, y: i - a / 2 + d.height + C },
              { x: r + g / 2, y: i + a / 2 },
              { x: r - g / 2, y: i + a / 2 },
              { x: r - g / 2, y: i - a / 2 + d.height + C },
              { x: r - d.width / 2, y: i - a / 2 + d.height + C },
            ]
          : [
              { x: r - g / 2, y: i - a / 2 },
              { x: r + g / 2, y: i - a / 2 },
              { x: r + g / 2, y: i - a / 2 + h },
              { x: r + d.width / 2, y: i - a / 2 + h },
              { x: r + d.width / 2 / 2, y: i + a / 2 },
              { x: r - d.width / 2, y: i + a / 2 },
              { x: r - d.width / 2, y: i - a / 2 + h },
              { x: r - g / 2, y: i - a / 2 + h },
            ]),
        Q.polygon(t, o, e)
      );
    }),
    u
  );
}
async function ke(e, t, { config: { themeVariables: r, flowchart: i } }) {
  let { labelStyles: a } = D(t);
  t.labelStyle = a;
  let o = t.assetHeight ?? 48,
    s = t.assetWidth ?? 48,
    c = Math.max(o, s),
    l = i?.wrappingWidth;
  t.width = Math.max(c, l ?? 0);
  let {
      shapeSvg: u,
      bbox: d,
      halfPadding: f,
      label: p,
    } = await q(e, t, `icon-shape default`),
    m = t.pos === `t`,
    h = c + f * 2,
    g = c + f * 2,
    { nodeBorder: _, mainBkg: v } = r,
    { stylesMap: y } = j(t),
    b = -g / 2,
    S = -h / 2,
    C = t.label ? 8 : 0,
    w = N.svg(u),
    T = A(t, {});
  (t.look !== `handDrawn` && ((T.roughness = 0), (T.fillStyle = `solid`)),
    (T.stroke = y.get(`fill`) ?? v));
  let E = w.path(Z(b, S, g, h, 0.1), T),
    O = Math.max(g, d.width),
    k = h + d.height + C,
    M = w.rectangle(-O / 2, -k / 2, O, k, {
      ...T,
      fill: `transparent`,
      stroke: `none`,
    }),
    P = u.insert(() => E, `:first-child`),
    F = u.insert(() => M);
  if (t.icon) {
    let e = u.append(`g`);
    e.html(
      `<g>${await x(t.icon, { height: c, width: c, fallbackPrefix: `` })}</g>`,
    );
    let n = e.node().getBBox(),
      r = n.width,
      i = n.height,
      a = n.x,
      o = n.y;
    (e.attr(
      `transform`,
      `translate(${-r / 2 - a},${m ? d.height / 2 + C / 2 - i / 2 - o : -d.height / 2 - C / 2 - i / 2 - o})`,
    ),
      e.attr(`style`, `color: ${y.get(`stroke`) ?? _};`));
  }
  return (
    p.attr(
      `transform`,
      `translate(${-d.width / 2 - (d.x - (d.left ?? 0))},${m ? -k / 2 : k / 2 - d.height})`,
    ),
    P.attr(
      `transform`,
      `translate(0,${m ? d.height / 2 + C / 2 : -d.height / 2 - C / 2})`,
    ),
    J(t, F),
    (t.intersect = function (e) {
      if ((n.info(`iconSquare intersect`, t, e), !t.label)) return Q.rect(t, e);
      let r = t.x ?? 0,
        i = t.y ?? 0,
        a = t.height ?? 0,
        o = [];
      return (
        (o = m
          ? [
              { x: r - d.width / 2, y: i - a / 2 },
              { x: r + d.width / 2, y: i - a / 2 },
              { x: r + d.width / 2, y: i - a / 2 + d.height + C },
              { x: r + g / 2, y: i - a / 2 + d.height + C },
              { x: r + g / 2, y: i + a / 2 },
              { x: r - g / 2, y: i + a / 2 },
              { x: r - g / 2, y: i - a / 2 + d.height + C },
              { x: r - d.width / 2, y: i - a / 2 + d.height + C },
            ]
          : [
              { x: r - g / 2, y: i - a / 2 },
              { x: r + g / 2, y: i - a / 2 },
              { x: r + g / 2, y: i - a / 2 + h },
              { x: r + d.width / 2, y: i - a / 2 + h },
              { x: r + d.width / 2 / 2, y: i + a / 2 },
              { x: r - d.width / 2, y: i + a / 2 },
              { x: r - d.width / 2, y: i - a / 2 + h },
              { x: r - g / 2, y: i - a / 2 + h },
            ]),
        Q.polygon(t, o, e)
      );
    }),
    u
  );
}
async function Ae(e, t, { config: { flowchart: r } }) {
  let i = new Image();
  ((i.src = t?.img ?? ``), await i.decode());
  let a = Number(i.naturalWidth.toString().replace(`px`, ``)),
    o = Number(i.naturalHeight.toString().replace(`px`, ``));
  t.imageAspectRatio = a / o;
  let { labelStyles: s } = D(t);
  t.labelStyle = s;
  let c = r?.wrappingWidth;
  t.defaultWidth = r?.wrappingWidth;
  let l = Math.max(t.label ? (c ?? 0) : 0, t?.assetWidth ?? a),
    u =
      t.constraint === `on` && t?.assetHeight
        ? t.assetHeight * t.imageAspectRatio
        : l,
    d = t.constraint === `on` ? u / t.imageAspectRatio : (t?.assetHeight ?? o);
  t.width = Math.max(u, c ?? 0);
  let { shapeSvg: f, bbox: p, label: m } = await q(e, t, `image-shape default`),
    h = t.pos === `t`,
    g = -u / 2,
    _ = -d / 2,
    v = t.label ? 8 : 0,
    y = N.svg(f),
    b = A(t, {});
  t.look !== `handDrawn` && ((b.roughness = 0), (b.fillStyle = `solid`));
  let x = y.rectangle(g, _, u, d, b),
    S = Math.max(u, p.width),
    C = d + p.height + v,
    w = y.rectangle(-S / 2, -C / 2, S, C, {
      ...b,
      fill: `none`,
      stroke: `none`,
    }),
    T = f.insert(() => x, `:first-child`),
    E = f.insert(() => w);
  if (t.img) {
    let e = f.append(`image`);
    (e.attr(`href`, t.img),
      e.attr(`width`, u),
      e.attr(`height`, d),
      e.attr(`preserveAspectRatio`, `none`),
      e.attr(`transform`, `translate(${-u / 2},${h ? C / 2 - d : -C / 2})`));
  }
  return (
    m.attr(
      `transform`,
      `translate(${-p.width / 2 - (p.x - (p.left ?? 0))},${h ? -d / 2 - p.height / 2 - v / 2 : d / 2 - p.height / 2 + v / 2})`,
    ),
    T.attr(
      `transform`,
      `translate(0,${h ? p.height / 2 + v / 2 : -p.height / 2 - v / 2})`,
    ),
    J(t, E),
    (t.intersect = function (e) {
      if ((n.info(`iconSquare intersect`, t, e), !t.label)) return Q.rect(t, e);
      let r = t.x ?? 0,
        i = t.y ?? 0,
        a = t.height ?? 0,
        o = [];
      return (
        (o = h
          ? [
              { x: r - p.width / 2, y: i - a / 2 },
              { x: r + p.width / 2, y: i - a / 2 },
              { x: r + p.width / 2, y: i - a / 2 + p.height + v },
              { x: r + u / 2, y: i - a / 2 + p.height + v },
              { x: r + u / 2, y: i + a / 2 },
              { x: r - u / 2, y: i + a / 2 },
              { x: r - u / 2, y: i - a / 2 + p.height + v },
              { x: r - p.width / 2, y: i - a / 2 + p.height + v },
            ]
          : [
              { x: r - u / 2, y: i - a / 2 },
              { x: r + u / 2, y: i - a / 2 },
              { x: r + u / 2, y: i - a / 2 + d },
              { x: r + p.width / 2, y: i - a / 2 + d },
              { x: r + p.width / 2 / 2, y: i + a / 2 },
              { x: r - p.width / 2, y: i + a / 2 },
              { x: r - p.width / 2, y: i - a / 2 + d },
              { x: r - u / 2, y: i - a / 2 + d },
            ]),
        Q.polygon(t, o, e)
      );
    }),
    f
  );
}
async function je(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = i,
    o = t.look === `neo` ? i * 2 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = Math.max(c.width + (o ?? 0) * 2, t?.width ?? 0),
    u = Math.max(c.height + (a ?? 0) * 2, t?.height ?? 0),
    d = [
      { x: 0, y: 0 },
      { x: l, y: 0 },
      { x: l + (3 * u) / 6, y: -u },
      { x: (-3 * u) / 6, y: -u },
    ],
    f,
    { cssStyles: p } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = A(t, {}),
      r = P(d),
      i = e.path(r, n);
    ((f = s
      .insert(() => i, `:first-child`)
      .attr(`transform`, `translate(${-l / 2}, ${u / 2})`)),
      p && f.attr(`style`, p));
  } else f = H(s, l, u, d);
  return (
    r && f.attr(`style`, r),
    (t.width = l),
    (t.height = u),
    J(t, f),
    (t.intersect = function (e) {
      return Q.polygon(t, d, e);
    }),
    s
  );
}
async function Me(e, t) {
  let { shapeSvg: n, bbox: r, label: i } = await q(e, t, `label`),
    a = n.insert(`rect`, `:first-child`);
  return (
    a.attr(`width`, 0.1).attr(`height`, 0.1),
    n.attr(`class`, `label edgeLabel`),
    i.attr(
      `transform`,
      `translate(${-(r.width / 2) - (r.x - (r.left ?? 0))}, ${-(r.height / 2) - (r.y - (r.top ?? 0))})`,
    ),
    J(t, a),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    n
  );
}
async function Ne(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = i,
    o = t.look === `neo` ? i * 2 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.height ?? c.height) + a,
    u = (t?.width ?? c.width) + o,
    d = [
      { x: 0, y: 0 },
      { x: u + (3 * l) / 6, y: 0 },
      { x: u, y: -l },
      { x: -(3 * l) / 6, y: -l },
    ],
    f,
    { cssStyles: p } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = A(t, {}),
      r = P(d),
      i = e.path(r, n);
    ((f = s
      .insert(() => i, `:first-child`)
      .attr(`transform`, `translate(${-u / 2}, ${l / 2})`)),
      p && f.attr(`style`, p));
  } else f = H(s, u, l, d);
  return (
    r && f.attr(`style`, r),
    (t.width = u),
    (t.height = l),
    J(t, f),
    (t.intersect = function (e) {
      return Q.polygon(t, d, e);
    }),
    s
  );
}
async function Pe(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = i,
    o = t.look === `neo` ? i * 2 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.height ?? c.height) + a,
    u = (t?.width ?? c.width) + o,
    d = [
      { x: (-3 * l) / 6, y: 0 },
      { x: u, y: 0 },
      { x: u + (3 * l) / 6, y: -l },
      { x: 0, y: -l },
    ],
    f,
    { cssStyles: p } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = A(t, {}),
      r = P(d),
      i = e.path(r, n);
    ((f = s
      .insert(() => i, `:first-child`)
      .attr(`transform`, `translate(${-u / 2}, ${l / 2})`)),
      p && f.attr(`style`, p));
  } else f = H(s, u, l, d);
  return (
    r && f.attr(`style`, r),
    (t.width = u),
    (t.height = l),
    J(t, f),
    (t.intersect = function (e) {
      return Q.polygon(t, d, e);
    }),
    s
  );
}
function Fe(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  ((t.label = ``), (t.labelStyle = r));
  let a = e
      .insert(`g`)
      .attr(`class`, Y(t))
      .attr(`id`, t.domId ?? t.id),
    { cssStyles: o } = t,
    s = Math.max(35, t?.width ?? 0),
    c = Math.max(35, t?.height ?? 0),
    l = [
      { x: s, y: 0 },
      { x: 0, y: c + 7 / 2 },
      { x: s - 14, y: c + 7 / 2 },
      { x: 0, y: 2 * c },
      { x: s, y: c - 7 / 2 },
      { x: 14, y: c - 7 / 2 },
    ],
    u = N.svg(a),
    d = A(t, {});
  t.look !== `handDrawn` && ((d.roughness = 0), (d.fillStyle = `solid`));
  let f = P(l),
    p = u.path(f, d),
    m = a.insert(() => p, `:first-child`);
  return (
    m.attr(`class`, `outer-path`),
    o && t.look !== `handDrawn` && m.selectAll(`path`).attr(`style`, o),
    i && t.look !== `handDrawn` && m.selectAll(`path`).attr(`style`, i),
    m.attr(`transform`, `translate(-${s / 2},${-c})`),
    J(t, m),
    (t.intersect = function (e) {
      return (n.info(`lightningBolt intersect`, t, e), Q.polygon(t, l, e));
    }),
    a
  );
}
async function Ie(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 24 : i;
  if (t.width || t.height) {
    let e = t.width ?? 0;
    ((t.width = (t.width ?? 0) - a), t.width < Jt && (t.width = Jt));
    let n = e / 2 / (2.5 + e / 50);
    ((t.height = (t.height ?? 0) - o - n * 3),
      t.height < qt && (t.height = qt));
  }
  let { shapeSvg: s, bbox: l, label: u } = await q(e, t, Y(t)),
    d = (t?.width ? t?.width : l.width) + a * 2,
    f = d / 2,
    p = f / (2.5 + d / 50),
    m = (t?.height ? t?.height : l.height) + p + o * 2,
    h = m * 0.1,
    g,
    { cssStyles: _ } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = Gt(0, 0, d, m, f, p, h),
      r = Kt(0, p, d, m, f, p),
      i = A(t, {}),
      a = e.path(n, i),
      o = e.path(r, i);
    (s.insert(() => o, `:first-child`).attr(`class`, `line`),
      (g = s.insert(() => a, `:first-child`)),
      g.attr(`class`, `basic label-container`),
      _ && g.attr(`style`, _));
  } else {
    let e = Wt(0, 0, d, m, f, p, h);
    g = s
      .insert(`path`, `:first-child`)
      .attr(`d`, e)
      .attr(`class`, `basic label-container outer-path`)
      .attr(`style`, c(_))
      .attr(`style`, r);
  }
  return (
    g.attr(`label-offset-y`, p),
    g.attr(`transform`, `translate(${-d / 2}, ${-(m / 2 + p)})`),
    J(t, g),
    u.attr(
      `transform`,
      `translate(${-(l.width / 2) - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + p - (l.y - (l.top ?? 0))})`,
    ),
    (t.intersect = function (e) {
      let n = Q.rect(t, e),
        r = n.x - (t.x ?? 0);
      if (
        f != 0 &&
        (Math.abs(r) < (t.width ?? 0) / 2 ||
          (Math.abs(r) == (t.width ?? 0) / 2 &&
            Math.abs(n.y - (t.y ?? 0)) > (t.height ?? 0) / 2 - p))
      ) {
        let i = p * p * (1 - (r * r) / (f * f));
        (i > 0 && (i = Math.sqrt(i)),
          (i = p - i),
          e.y - (t.y ?? 0) > 0 && (i = -i),
          (n.y += i));
      }
      return n;
    }),
    s
  );
}
async function Le(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i;
  (t.width || t.height) &&
    ((t.width = ((t.width ?? 0) * 10) / 11 - a * 2),
    t.width < 10 && (t.width = 10),
    (t.height = (t?.height ?? 0) - o * 2),
    t.height < 10 && (t.height = 10));
  let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)),
    u = (t?.width ? t?.width : c.width) + (a ?? 0) * 2,
    d = (t?.height ? t?.height : c.height) + (o ?? 0) * 2,
    f = t.look === `neo` ? d / 4 : d / 8,
    p = d + f,
    { cssStyles: m } = t,
    h = N.svg(s),
    g = A(t, {});
  t.look !== `handDrawn` && ((g.roughness = 0), (g.fillStyle = `solid`));
  let _ = [
      { x: -u / 2 - (u / 2) * 0.1, y: -p / 2 },
      { x: -u / 2 - (u / 2) * 0.1, y: p / 2 },
      ...F(-u / 2 - (u / 2) * 0.1, p / 2, u / 2 + (u / 2) * 0.1, p / 2, f, 0.8),
      { x: u / 2 + (u / 2) * 0.1, y: -p / 2 },
      { x: -u / 2 - (u / 2) * 0.1, y: -p / 2 },
      { x: -u / 2, y: -p / 2 },
      { x: -u / 2, y: (p / 2) * 1.1 },
      { x: -u / 2, y: -p / 2 },
    ],
    v = h.polygon(
      _.map((e) => [e.x, e.y]),
      g,
    ),
    y = s.insert(() => v, `:first-child`);
  return (
    y.attr(`class`, `basic label-container outer-path`),
    m && t.look !== `handDrawn` && y.selectAll(`path`).attr(`style`, m),
    r && t.look !== `handDrawn` && y.selectAll(`path`).attr(`style`, r),
    y.attr(`transform`, `translate(0,${-f / 2})`),
    l.attr(
      `transform`,
      `translate(${-u / 2 + (t.padding ?? 0) + ((u / 2) * 0.1) / 2 - (c.x - (c.left ?? 0))},${-d / 2 + (t.padding ?? 0) - f / 2 - (c.y - (c.top ?? 0))})`,
    ),
    J(t, y),
    (t.intersect = function (e) {
      return Q.polygon(t, _, e);
    }),
    s
  );
}
async function Re(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i,
    s = t.look === `neo` ? 10 : 5;
  (t.width || t.height) &&
    ((t.width = Math.max((t?.width ?? 0) - a * 2 - 2 * s, 10)),
    (t.height = Math.max((t?.height ?? 0) - o * 2 - 2 * s, 10)));
  let { shapeSvg: c, bbox: l, label: u } = await q(e, t, Y(t)),
    d = (t?.width ? t?.width : l.width) + a * 2 + 2 * s,
    f = (t?.height ? t?.height : l.height) + o * 2 + 2 * s,
    p = d - 2 * s,
    m = f - 2 * s,
    h = -p / 2,
    g = -m / 2,
    { cssStyles: _ } = t,
    v = N.svg(c),
    y = A(t, {}),
    b = [
      { x: h - s, y: g + s },
      { x: h - s, y: g + m + s },
      { x: h + p - s, y: g + m + s },
      { x: h + p - s, y: g + m },
      { x: h + p, y: g + m },
      { x: h + p, y: g + m - s },
      { x: h + p + s, y: g + m - s },
      { x: h + p + s, y: g - s },
      { x: h + s, y: g - s },
      { x: h + s, y: g },
      { x: h, y: g },
      { x: h, y: g + s },
    ],
    x = [
      { x: h, y: g + s },
      { x: h + p - s, y: g + s },
      { x: h + p - s, y: g + m },
      { x: h + p, y: g + m },
      { x: h + p, y: g },
      { x: h, y: g },
    ];
  t.look !== `handDrawn` && ((y.roughness = 0), (y.fillStyle = `solid`));
  let S = P(b),
    C = v.path(S, y),
    w = P(x),
    T = v.path(w, y);
  t.look !== `handDrawn` && ((C = L(C)), (T = L(T)));
  let E = c.insert(`g`, `:first-child`);
  return (
    E.insert(() => C),
    E.insert(() => T),
    E.attr(`class`, `basic label-container outer-path`),
    _ && t.look !== `handDrawn` && E.selectAll(`path`).attr(`style`, _),
    r && t.look !== `handDrawn` && E.selectAll(`path`).attr(`style`, r),
    u.attr(
      `transform`,
      `translate(${-(l.width / 2) - s - (l.x - (l.left ?? 0))}, ${-(l.height / 2) + s - (l.y - (l.top ?? 0))})`,
    ),
    J(t, E),
    (t.intersect = function (e) {
      return Q.polygon(t, b, e);
    }),
    c
  );
}
async function ze(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)),
    s = t.padding ?? 0,
    c = t.look === `neo` ? 16 : s,
    l = t.look === `neo` ? 12 : s,
    u = !0;
  (t.width || t.height) &&
    ((u = !1),
    (t.width = (t?.width ?? 0) - c * 2),
    (t.height = (t?.height ?? 0) - l * 3));
  let d = Math.max(a.width, t?.width ?? 0) + c * 2,
    f = Math.max(a.height, t?.height ?? 0) + l * 3,
    p = t.look === `neo` ? f / 4 : f / 8,
    m = f + (u ? p / 2 : -p / 2),
    h = -d / 2,
    g = -m / 2,
    { cssStyles: _ } = t,
    v = F(h - 10, g + m + 10, h + d - 10, g + m + 10, p, 0.8),
    y = v?.[v.length - 1],
    b = [
      { x: h - 10, y: g + 10 },
      { x: h - 10, y: g + m + 10 },
      ...v,
      { x: h + d - 10, y: y.y - 10 },
      { x: h + d, y: y.y - 10 },
      { x: h + d, y: y.y - 20 },
      { x: h + d + 10, y: y.y - 20 },
      { x: h + d + 10, y: g - 10 },
      { x: h + 10, y: g - 10 },
      { x: h + 10, y: g },
      { x: h, y: g },
      { x: h, y: g + 10 },
    ],
    x = [
      { x: h, y: g + 10 },
      { x: h + d - 10, y: g + 10 },
      { x: h + d - 10, y: y.y - 10 },
      { x: h + d, y: y.y - 10 },
      { x: h + d, y: g },
      { x: h, y: g },
    ],
    S = N.svg(i),
    C = A(t, {});
  t.look !== `handDrawn` && ((C.roughness = 0), (C.fillStyle = `solid`));
  let w = P(b),
    T = S.path(w, C),
    E = P(x),
    O = S.path(E, C),
    k = i.insert(() => T, `:first-child`);
  return (
    k.insert(() => O),
    k.attr(`class`, `basic label-container outer-path`),
    _ && t.look !== `handDrawn` && k.selectAll(`path`).attr(`style`, _),
    r && t.look !== `handDrawn` && k.selectAll(`path`).attr(`style`, r),
    k.attr(`transform`, `translate(0,${-p / 2})`),
    o.attr(
      `transform`,
      `translate(${-(a.width / 2) - 10 - (a.x - (a.left ?? 0))}, ${-(a.height / 2) + 10 - p / 2 - (a.y - (a.top ?? 0))})`,
    ),
    J(t, k),
    (t.intersect = function (e) {
      return Q.polygon(t, b, e);
    }),
    i
  );
}
async function Be(e, t, { config: { themeVariables: n } }) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  ((t.labelStyle = r), t.useHtmlLabels || m(g()) || (t.centerLabel = !0));
  let { shapeSvg: a, bbox: o, label: s } = await q(e, t, Y(t)),
    c = Math.max(o.width + (t.padding ?? 0) * 2, t?.width ?? 0),
    l = Math.max(o.height + (t.padding ?? 0) * 2, t?.height ?? 0),
    u = -c / 2,
    d = -l / 2,
    { cssStyles: f } = t,
    p = N.svg(a),
    h = A(t, { fill: n.noteBkgColor, stroke: n.noteBorderColor });
  t.look !== `handDrawn` && ((h.roughness = 0), (h.fillStyle = `solid`));
  let _ = p.rectangle(u, d, c, l, h),
    v = a.insert(() => _, `:first-child`);
  return (
    v.attr(`class`, `basic label-container outer-path`),
    s.attr(`class`, `label noteLabel`),
    f && t.look !== `handDrawn` && v.selectAll(`path`).attr(`style`, f),
    i && t.look !== `handDrawn` && v.selectAll(`path`).attr(`style`, i),
    s.attr(
      `transform`,
      `translate(${-o.width / 2 - (o.x - (o.left ?? 0))}, ${-(o.height / 2) - (o.y - (o.top ?? 0))})`,
    ),
    J(t, v),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    a
  );
}
async function Ve(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a } = await q(e, t, Y(t)),
    o = a.width + (t.padding ?? 0) + (a.height + (t.padding ?? 0)),
    s = 0.5,
    c = [
      { x: o / 2, y: 0 },
      { x: o, y: -o / 2 },
      { x: o / 2, y: -o },
      { x: 0, y: -o / 2 },
    ],
    l,
    { cssStyles: u } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(i),
      n = A(t, {}),
      r = Yt(0, 0, o),
      a = e.path(r, n);
    ((l = i
      .insert(() => a, `:first-child`)
      .attr(`transform`, `translate(${-o / 2 + s}, ${o / 2})`)),
      u && l.attr(`style`, u));
  } else
    ((l = H(i, o, o, c)),
      l.attr(`transform`, `translate(${-o / 2 + s}, ${o / 2})`));
  return (
    r && l.attr(`style`, r),
    J(t, l),
    (t.calcIntersect = function (e, t) {
      let n = e.width,
        r = [
          { x: n / 2, y: 0 },
          { x: n, y: -n / 2 },
          { x: n / 2, y: -n },
          { x: 0, y: -n / 2 },
        ],
        i = Q.polygon(e, r, t);
      return { x: i.x - 0.5, y: i.y - 0.5 };
    }),
    (t.intersect = function (e) {
      return this.calcIntersect(t, e);
    }),
    i
  );
}
async function He(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 21 : (i ?? 0),
    o = t.look === `neo` ? 12 : (i ?? 0),
    { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)),
    u = (t?.width ?? c.width) + (t.look === `neo` ? a * 2 : a),
    d = (t?.height ?? c.height) + (t.look === `neo` ? o * 2 : o),
    f = -u / 2,
    p = -d / 2,
    m = p / 2,
    h = [
      { x: f + m, y: p },
      { x: f, y: 0 },
      { x: f + m, y: -p },
      { x: -f, y: -p },
      { x: -f, y: p },
    ],
    { cssStyles: g } = t,
    _ = N.svg(s),
    v = A(t, {});
  t.look !== `handDrawn` && ((v.roughness = 0), (v.fillStyle = `solid`));
  let y = P(h),
    b = _.path(y, v),
    x = s.insert(() => b, `:first-child`);
  return (
    x.attr(`class`, `basic label-container outer-path`),
    g && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, g),
    r && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, r),
    x.attr(`transform`, `translate(${-m / 2},0)`),
    l.attr(
      `transform`,
      `translate(${-m / 2 - c.width / 2 - (c.x - (c.left ?? 0))}, ${-(c.height / 2) - (c.y - (c.top ?? 0))})`,
    ),
    J(t, x),
    (t.intersect = function (e) {
      return Q.polygon(t, h, e);
    }),
    s
  );
}
async function Ue(e, t) {
  let { labelStyles: i, nodeStyles: a } = D(t);
  t.labelStyle = i;
  let o;
  o = t.cssClasses ? `node ` + t.cssClasses : `node default`;
  let s = e
      .insert(`g`)
      .attr(`class`, o)
      .attr(`id`, t.domId || t.id),
    c = s.insert(`g`),
    l = s.insert(`g`).attr(`class`, `label`).attr(`style`, a),
    u = t.description,
    d = t.label,
    f = await wt(l, d, t.labelStyle, !0, !0),
    p = { width: 0, height: 0 };
  if (m(y())) {
    let e = f.children[0],
      t = r(f);
    ((p = e.getBoundingClientRect()),
      t.attr(`width`, p.width),
      t.attr(`height`, p.height));
  }
  n.info(`Text 2`, u);
  let h = u || [],
    g = f.getBBox(),
    _ = await wt(
      l,
      Array.isArray(h) ? h.join(`<br/>`) : h,
      t.labelStyle,
      !0,
      !0,
    ),
    v = _.children[0],
    b = r(_);
  ((p = v.getBoundingClientRect()),
    b.attr(`width`, p.width),
    b.attr(`height`, p.height));
  let x = (t.padding || 0) / 2;
  (r(_).attr(
    `transform`,
    `translate( ` +
      (p.width > g.width ? 0 : (g.width - p.width) / 2) +
      `, ` +
      (g.height + x + 5) +
      `)`,
  ),
    r(f).attr(
      `transform`,
      `translate( ` +
        (p.width < g.width ? 0 : -(g.width - p.width) / 2) +
        `, 0)`,
    ),
    (p = l.node().getBBox()),
    l.attr(
      `transform`,
      `translate(` + -p.width / 2 + `, ` + (-p.height / 2 - x + 3) + `)`,
    ));
  let S = p.width + (t.padding || 0),
    C = p.height + (t.padding || 0),
    w = -p.width / 2 - x,
    T = -p.height / 2 - x,
    E,
    O;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      r = A(t, {}),
      i = e.path(Z(w, T, S, C, t.rx || 0), r),
      a = e.line(
        -p.width / 2 - x,
        -p.height / 2 - x + g.height + x,
        p.width / 2 + x,
        -p.height / 2 - x + g.height + x,
        r,
      );
    ((O = s.insert(
      () => (n.debug(`Rough node insert CXC`, i), a),
      `:first-child`,
    )),
      (E = s.insert(
        () => (n.debug(`Rough node insert CXC`, i), i),
        `:first-child`,
      )));
  } else
    ((E = c.insert(`rect`, `:first-child`)),
      (O = c.insert(`line`)),
      E.attr(`class`, `outer title-state`)
        .attr(`style`, a)
        .attr(`x`, -p.width / 2 - x)
        .attr(`y`, -p.height / 2 - x)
        .attr(`width`, p.width + (t.padding || 0))
        .attr(`height`, p.height + (t.padding || 0)),
      O.attr(`class`, `divider`)
        .attr(`x1`, -p.width / 2 - x)
        .attr(`x2`, p.width / 2 + x)
        .attr(`y1`, -p.height / 2 - x + g.height + x)
        .attr(`y2`, -p.height / 2 - x + g.height + x));
  return (
    J(t, E),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    s
  );
}
async function We(e, t, { config: { themeVariables: n } }) {
  let r = n?.radius ?? 5;
  return ge(e, t, {
    rx: r,
    ry: r,
    classes: ``,
    labelPaddingX: (t?.padding ?? 0) * 1,
    labelPaddingY: (t?.padding ?? 0) * 1,
  });
}
async function Ge(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.look === `neo` ? 16 : (t.padding ?? 0),
    a = t.look === `neo` ? 12 : (t.padding ?? 0),
    { shapeSvg: o, bbox: s, label: l } = await q(e, t, Y(t)),
    u = (t?.width ?? s.width) + i * 2 + (t.look === `neo` ? Xt : Xt * 2),
    d = (t?.height ?? s.height) + a * 2,
    f = u - Xt,
    p = d,
    m = Xt - u / 2,
    h = -d / 2,
    { cssStyles: g } = t,
    _ = N.svg(o),
    v = A(t, {});
  t.look !== `handDrawn` && ((v.roughness = 0), (v.fillStyle = `solid`));
  let y = [
      { x: m, y: h },
      { x: m + f, y: h },
      { x: m + f, y: h + p },
      { x: m - Xt, y: h + p },
      { x: m - Xt, y: h },
      { x: m, y: h },
      { x: m, y: h + p },
    ],
    b = _.polygon(
      y.map((e) => [e.x, e.y]),
      v,
    ),
    x = o.insert(() => b, `:first-child`);
  return (
    x.attr(`class`, `basic label-container outer-path`).attr(`style`, c(g)),
    r && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, r),
    g && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, r),
    l.attr(
      `transform`,
      `translate(${Xt / 2 - s.width / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`,
    ),
    J(t, x),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    o
  );
}
async function Ke(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i;
  (t.width || t.height) &&
    ((t.width = Math.max((t?.width ?? 0) - a * 2, 10)),
    (t.height = Math.max((t?.height ?? 0) / 1.5 - o * 2, 10)));
  let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)),
    u = (t?.width ? t?.width : c.width) + a * 2,
    d = ((t?.height ? t?.height : c.height) + o * 2) * 1.5,
    f = u,
    p = d / 1.5,
    m = -f / 2,
    h = -p / 2,
    { cssStyles: g } = t,
    _ = N.svg(s),
    v = A(t, {});
  t.look !== `handDrawn` && ((v.roughness = 0), (v.fillStyle = `solid`));
  let y = [
      { x: m, y: h },
      { x: m, y: h + p },
      { x: m + f, y: h + p },
      { x: m + f, y: h - p / 2 },
    ],
    b = P(y),
    x = _.path(b, v),
    S = s.insert(() => x, `:first-child`);
  return (
    S.attr(`class`, `basic label-container  outer-path`),
    g && t.look !== `handDrawn` && S.selectChildren(`path`).attr(`style`, g),
    r && t.look !== `handDrawn` && S.selectChildren(`path`).attr(`style`, r),
    S.attr(`transform`, `translate(0, ${p / 4})`),
    l.attr(
      `transform`,
      `translate(${-f / 2 + (t.padding ?? 0) - (c.x - (c.left ?? 0))}, ${-p / 4 + (t.padding ?? 0) - (c.y - (c.top ?? 0))})`,
    ),
    J(t, S),
    (t.intersect = function (e) {
      return Q.polygon(t, y, e);
    }),
    s
  );
}
async function qe(e, t) {
  let n = t.padding ?? 0,
    r = t.look === `neo` ? 16 : n * 2,
    i = t.look === `neo` ? 12 : n;
  return ge(e, t, {
    rx: 0,
    ry: 0,
    classes: ``,
    labelPaddingX: t.labelPaddingX ?? r,
    labelPaddingY: i,
  });
}
async function Je(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 20 : i,
    o = t.look === `neo` ? 12 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = c.height + (t.look === `neo` ? o * 2 : o),
    u = c.width + l / 4 + (t.look === `neo` ? a * 2 : a),
    d = l / 2,
    { cssStyles: f } = t,
    p = N.svg(s),
    m = A(t, {});
  t.look !== `handDrawn` && ((m.roughness = 0), (m.fillStyle = `solid`));
  let h = [
      { x: -u / 2 + d, y: -l / 2 },
      { x: u / 2 - d, y: -l / 2 },
      ...I(-u / 2 + d, 0, d, 50, 90, 270),
      { x: u / 2 - d, y: l / 2 },
      ...I(u / 2 - d, 0, d, 50, 270, 450),
    ],
    g = P(h),
    _ = p.path(g, m),
    v = s.insert(() => _, `:first-child`);
  return (
    v.attr(`class`, `basic label-container outer-path`),
    f && t.look !== `handDrawn` && v.selectChildren(`path`).attr(`style`, f),
    r && t.look !== `handDrawn` && v.selectChildren(`path`).attr(`style`, r),
    J(t, v),
    (t.intersect = function (e) {
      return Q.polygon(t, h, e);
    }),
    s
  );
}
async function Ye(e, t) {
  return ge(e, t, {
    rx: t.look === `neo` ? 3 : 5,
    ry: t.look === `neo` ? 3 : 5,
    classes: `flowchart-node`,
  });
}
function Xe(e, t, { config: { themeVariables: n } }) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let { cssStyles: a } = t,
    { lineColor: o, stateBorder: s, nodeBorder: c, nodeShadow: l } = n;
  ((t.width || t.height) &&
    ((t.width ?? 0) < 14 && (t.width = 14),
    (t.height ?? 0) < 14 && (t.height = 14)),
    (t.width ||= 14),
    (t.height ||= 14));
  let u = e
      .insert(`g`)
      .attr(`class`, `node default`)
      .attr(`id`, t.domId ?? t.id),
    d = N.svg(u),
    f = A(t, {});
  t.look !== `handDrawn` && ((f.roughness = 0), (f.fillStyle = `solid`));
  let p = d.circle(0, 0, t.width, { ...f, stroke: o, strokeWidth: 2 }),
    m = s ?? c,
    h = ((t.width ?? 0) * 5) / 14,
    g = d.circle(0, 0, h, {
      ...f,
      fill: m,
      stroke: m,
      strokeWidth: 2,
      fillStyle: `solid`,
    }),
    _ = u.insert(() => p, `:first-child`);
  if (
    (_.insert(() => g),
    t.look !== `handDrawn` && _.attr(`class`, `outer-path`),
    a && _.selectAll(`path`).attr(`style`, a),
    i && _.selectAll(`path`).attr(`style`, i),
    t.width < 25 && l && t.look !== `handDrawn`)
  ) {
    let t = e.node()?.ownerSVGElement?.id ?? ``,
      n = t ? `${t}-drop-shadow-small` : `drop-shadow-small`;
    _.attr(`style`, `filter:url(#${n})`);
  }
  return (
    J(t, _),
    (t.intersect = function (e) {
      return Q.circle(t, (t.width ?? 0) / 2, e);
    }),
    u
  );
}
function Ze(e, t, { config: { themeVariables: n } }) {
  let { lineColor: r, nodeShadow: i } = n;
  ((t.width || t.height) &&
    ((t.width ?? 0) < 14 && (t.width = 14),
    (t.height ?? 0) < 14 && (t.height = 14)),
    (t.width ||= 14),
    (t.height ||= 14));
  let a = e
      .insert(`g`)
      .attr(`class`, `node default`)
      .attr(`id`, t.domId || t.id),
    o;
  if (t.look === `handDrawn`) {
    let e = N.svg(a).circle(0, 0, t.width, O(r));
    ((o = a.insert(() => e)),
      o
        .attr(`class`, `state-start`)
        .attr(`r`, (t.width ?? 7) / 2)
        .attr(`width`, t.width ?? 14)
        .attr(`height`, t.height ?? 14));
  } else
    ((o = a.insert(`circle`, `:first-child`)),
      o
        .attr(`class`, `state-start`)
        .attr(`r`, (t.width ?? 7) / 2)
        .attr(`width`, t.width ?? 14)
        .attr(`height`, t.height ?? 14));
  if (t.width < 25 && i && t.look !== `handDrawn`) {
    let t = e.node()?.ownerSVGElement?.id ?? ``,
      n = t ? `${t}-drop-shadow-small` : `drop-shadow-small`;
    o.attr(`style`, `filter:url(#${n})`);
  }
  return (
    J(t, o),
    (t.intersect = function (e) {
      return Q.circle(t, (t.width ?? 7) / 2, e);
    }),
    a
  );
}
async function Qe(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t?.padding ?? 8,
    a = t.look === `neo` ? 28 : i,
    o = t.look === `neo` ? 12 : i,
    { shapeSvg: s, bbox: l } = await q(e, t, Y(t)),
    u = (t?.width ?? l.width) + 2 * Zt + a,
    d = (t?.height ?? l.height) + o,
    f = u - 2 * Zt,
    p = d,
    m = -u / 2,
    h = -d / 2,
    g = [
      { x: 0, y: 0 },
      { x: f, y: 0 },
      { x: f, y: -p },
      { x: 0, y: -p },
      { x: 0, y: 0 },
      { x: -8, y: 0 },
      { x: f + 8, y: 0 },
      { x: f + 8, y: -p },
      { x: -8, y: -p },
      { x: -8, y: 0 },
    ];
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = A(t, {}),
      r = e.rectangle(m, h, f + 16, p, n),
      i = e.line(m + Zt, h, m + Zt, h + p, n),
      a = e.line(m + Zt + f, h, m + Zt + f, h + p, n);
    (s.insert(() => i, `:first-child`), s.insert(() => a, `:first-child`));
    let o = s.insert(() => r, `:first-child`),
      { cssStyles: l } = t;
    (o.attr(`class`, `basic label-container`).attr(`style`, c(l)), J(t, o));
  } else {
    let e = H(s, f, p, g);
    (r && e.attr(`style`, r), J(t, e));
  }
  return (
    (t.intersect = function (e) {
      return Q.polygon(t, g, e);
    }),
    s
  );
}
async function $e(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i;
  (t.width || t.height) &&
    ((t.height = Math.max((t?.height ?? 0) - o * 2, 10)),
    (t.width = Math.max(
      (t?.width ?? 0) - a * 2 - Qt * (t.height + o * 2),
      10,
    )));
  let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.height ? t?.height : c.height) + o * 2,
    u = Qt * l,
    d = Qt * l,
    f = (t?.width ? t?.width : c.width) + a * 2 + u - u,
    p = l,
    m = -f / 2,
    h = -p / 2,
    { cssStyles: g } = t,
    _ = N.svg(s),
    v = A(t, {}),
    y = [
      { x: m - u / 2, y: h },
      { x: m + f + u / 2, y: h },
      { x: m + f + u / 2, y: h + p },
      { x: m - u / 2, y: h + p },
    ],
    b = [
      { x: m + f - u / 2, y: h + p },
      { x: m + f + u / 2, y: h + p },
      { x: m + f + u / 2, y: h + p - d },
    ];
  t.look !== `handDrawn` && ((v.roughness = 0), (v.fillStyle = `solid`));
  let x = P(y),
    S = _.path(x, v),
    C = P(b),
    w = _.path(C, { ...v, fillStyle: `solid` }),
    T = s.insert(() => w, `:first-child`);
  return (
    T.insert(() => S, `:first-child`),
    T.attr(`class`, `basic label-container outer-path`),
    g && t.look !== `handDrawn` && T.selectAll(`path`).attr(`style`, g),
    r && t.look !== `handDrawn` && T.selectAll(`path`).attr(`style`, r),
    J(t, T),
    (t.intersect = function (e) {
      return Q.polygon(t, y, e);
    }),
    s
  );
}
async function et(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a, label: o } = await q(e, t, Y(t)),
    s = Math.max(a.width + (t.padding ?? 0) * 2, t?.width ?? 0),
    c = Math.max(a.height + (t.padding ?? 0) * 2, t?.height ?? 0),
    l = c / 8,
    u = 0.2 * s,
    d = 0.2 * c,
    f = c + l,
    { cssStyles: p } = t,
    m = N.svg(i),
    h = A(t, {});
  t.look !== `handDrawn` && ((h.roughness = 0), (h.fillStyle = `solid`));
  let g = [
      { x: -s / 2 - (s / 2) * 0.1, y: f / 2 },
      ...F(-s / 2 - (s / 2) * 0.1, f / 2, s / 2 + (s / 2) * 0.1, f / 2, l, 0.8),
      { x: s / 2 + (s / 2) * 0.1, y: -f / 2 },
      { x: -s / 2 - (s / 2) * 0.1, y: -f / 2 },
    ],
    _ = -s / 2 + (s / 2) * 0.1,
    v = -f / 2 - d * 0.4,
    y = [
      { x: _ + s - u, y: (v + c) * 1.3 },
      { x: _ + s, y: v + c - d },
      { x: _ + s, y: (v + c) * 0.9 },
      ...F(_ + s, (v + c) * 1.25, _ + s - u, (v + c) * 1.3, -c * 0.02, 0.5),
    ],
    b = P(g),
    x = m.path(b, h),
    S = P(y),
    C = m.path(S, { ...h, fillStyle: `solid` }),
    w = i.insert(() => C, `:first-child`);
  return (
    w.insert(() => x, `:first-child`),
    w.attr(`class`, `basic label-container outer-path`),
    p && t.look !== `handDrawn` && w.selectAll(`path`).attr(`style`, p),
    r && t.look !== `handDrawn` && w.selectAll(`path`).attr(`style`, r),
    w.attr(`transform`, `translate(0,${-l / 2})`),
    o.attr(
      `transform`,
      `translate(${-s / 2 + (t.padding ?? 0) - (a.x - (a.left ?? 0))},${-c / 2 + (t.padding ?? 0) - l / 2 - (a.y - (a.top ?? 0))})`,
    ),
    J(t, w),
    (t.intersect = function (e) {
      return Q.polygon(t, g, e);
    }),
    i
  );
}
async function tt(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a } = await q(e, t, Y(t)),
    o = Math.max(a.width + (t.padding ?? 0), t?.width || 0),
    s = Math.max(a.height + (t.padding ?? 0), t?.height || 0),
    c = -o / 2,
    l = -s / 2,
    u = i.insert(`rect`, `:first-child`);
  return (
    u
      .attr(`class`, `text`)
      .attr(`style`, r)
      .attr(`rx`, 0)
      .attr(`ry`, 0)
      .attr(`x`, c)
      .attr(`y`, l)
      .attr(`width`, o)
      .attr(`height`, s),
    J(t, u),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    i
  );
}
async function nt(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 12 : i / 2;
  if (t.width || t.height) {
    let e = t.height ?? 0;
    ((t.height = (t.height ?? 0) - a), t.height < nn && (t.height = nn));
    let n = e / 2 / (2.5 + e / 50);
    ((t.width = (t.width ?? 0) - a - n * 3), t.width < rn && (t.width = rn));
  }
  let { shapeSvg: o, bbox: s, label: l } = await q(e, t, Y(t)),
    u = (t.height ? t.height : s.height) + a,
    d = u / 2,
    f = d / (2.5 + u / 50),
    p = (t.width ? t.width : s.width) + f + a,
    { cssStyles: m } = t,
    h;
  if (t.look === `handDrawn`) {
    let e = N.svg(o),
      n = en(0, 0, p, u, f, d),
      r = tn(0, 0, p, u, f, d),
      i = e.path(n, A(t, {})),
      a = e.path(r, A(t, { fill: `none` }));
    ((h = o.insert(() => a, `:first-child`)),
      (h = o.insert(() => i, `:first-child`)),
      h.attr(`class`, `basic label-container`),
      m && h.attr(`style`, m));
  } else {
    let e = $t(0, 0, p, u, f, d);
    ((h = o
      .insert(`path`, `:first-child`)
      .attr(`d`, e)
      .attr(`class`, `basic label-container`)
      .attr(`style`, c(m))
      .attr(`style`, r)),
      h.attr(`class`, `basic label-container outer-path`),
      m && h.selectAll(`path`).attr(`style`, m),
      r && h.selectAll(`path`).attr(`style`, r));
  }
  return (
    h.attr(`label-offset-x`, f),
    h.attr(`transform`, `translate(${-p / 2}, ${u / 2} )`),
    l.attr(
      `transform`,
      `translate(${-(s.width / 2) - f - (s.x - (s.left ?? 0))}, ${-(s.height / 2) - (s.y - (s.top ?? 0))})`,
    ),
    J(t, h),
    (t.intersect = function (e) {
      let n = Q.rect(t, e),
        r = n.y - (t.y ?? 0);
      if (
        d != 0 &&
        (Math.abs(r) < (t.height ?? 0) / 2 ||
          (Math.abs(r) == (t.height ?? 0) / 2 &&
            Math.abs(n.x - (t.x ?? 0)) > (t.width ?? 0) / 2 - f))
      ) {
        let i = f * f * (1 - (r * r) / (d * d));
        (i != 0 && (i = Math.sqrt(Math.abs(i))),
          (i = f - i),
          e.x - (t.x ?? 0) > 0 && (i = -i),
          (n.x += i));
      }
      return n;
    }),
    o
  );
}
async function rt(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = (t.look, i),
    o = t.look === `neo` ? i * 2 : i,
    { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.height ?? c.height) + a,
    u = (t?.width ?? c.width) + o,
    d = [
      { x: (-3 * l) / 6, y: 0 },
      { x: u + (3 * l) / 6, y: 0 },
      { x: u, y: -l },
      { x: 0, y: -l },
    ],
    f,
    { cssStyles: p } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(s),
      n = A(t, {}),
      r = P(d),
      i = e.path(r, n);
    ((f = s
      .insert(() => i, `:first-child`)
      .attr(`transform`, `translate(${-u / 2}, ${l / 2})`)),
      p && f.attr(`style`, p));
  } else f = H(s, u, l, d);
  return (
    r && f.attr(`style`, r),
    (t.width = u),
    (t.height = l),
    J(t, f),
    (t.intersect = function (e) {
      return Q.polygon(t, d, e);
    }),
    s
  );
}
async function it(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i;
  (t.width || t.height) &&
    ((t.height = (t.height ?? 0) - o * 2),
    t.height < 5 && (t.height = 5),
    (t.width = (t.width ?? 0) - a * 2),
    t.width < 15 && (t.width = 15));
  let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.width ? t?.width : c.width) + a * 2,
    u = (t?.height ? t?.height : c.height) + o * 2,
    { cssStyles: d } = t,
    f = N.svg(s),
    p = A(t, {});
  t.look !== `handDrawn` && ((p.roughness = 0), (p.fillStyle = `solid`));
  let m = [
      { x: (-l / 2) * 0.8, y: -u / 2 },
      { x: (l / 2) * 0.8, y: -u / 2 },
      { x: l / 2, y: (-u / 2) * 0.6 },
      { x: l / 2, y: u / 2 },
      { x: -l / 2, y: u / 2 },
      { x: -l / 2, y: (-u / 2) * 0.6 },
    ],
    h = P(m),
    g = f.path(h, p),
    _ = s.insert(() => g, `:first-child`);
  return (
    _.attr(`class`, `basic label-container outer-path`),
    d && t.look !== `handDrawn` && _.selectChildren(`path`).attr(`style`, d),
    r && t.look !== `handDrawn` && _.selectChildren(`path`).attr(`style`, r),
    J(t, _),
    (t.intersect = function (e) {
      return Q.polygon(t, m, e);
    }),
    s
  );
}
async function at(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let a = t.padding ?? 0,
    o = t.look === `neo` ? a * 2 : a;
  (t.width || t.height) &&
    ((t.width = ((t?.width ?? 0) - o) / 2),
    t.width < on && (t.width = on),
    (t.height = t?.height ?? 0),
    t.height < an && (t.height = an));
  let { shapeSvg: s, bbox: c, label: l } = await q(e, t, Y(t)),
    u = _(y().flowchart?.htmlLabels),
    d = (t?.width ? t?.width : c.width) + o,
    f = t?.height ? t?.height : d + c.height,
    p = f,
    m = [
      { x: 0, y: 0 },
      { x: p, y: 0 },
      { x: p / 2, y: -f },
    ],
    { cssStyles: h } = t,
    g = N.svg(s),
    v = A(t, {});
  t.look !== `handDrawn` && ((v.roughness = 0), (v.fillStyle = `solid`));
  let b = P(m),
    x = g.path(b, v),
    S = s
      .insert(() => x, `:first-child`)
      .attr(`transform`, `translate(${-f / 2}, ${f / 2})`)
      .attr(`class`, `outer-path`);
  return (
    h && t.look !== `handDrawn` && S.selectChildren(`path`).attr(`style`, h),
    i && t.look !== `handDrawn` && S.selectChildren(`path`).attr(`style`, i),
    (t.width = d),
    (t.height = f),
    J(t, S),
    l.attr(
      `transform`,
      `translate(${-c.width / 2 - (c.x - (c.left ?? 0))}, ${f / 2 - (c.height + (t.padding ?? 0) / (u ? 2 : 1) - (c.y - (c.top ?? 0)))})`,
    ),
    (t.intersect = function (e) {
      return (n.info(`Triangle intersect`, t, m, e), Q.polygon(t, m, e));
    }),
    s
  );
}
async function ot(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 12 : i,
    s = !0;
  (t.width || t.height) &&
    ((s = !1),
    (t.width = (t?.width ?? 0) - a * 2),
    t.width < 10 && (t.width = 10),
    (t.height = (t?.height ?? 0) - o * 2),
    t.height < 10 && (t.height = 10));
  let { shapeSvg: c, bbox: l, label: u } = await q(e, t, Y(t)),
    d = (t?.width ? t?.width : l.width) + (a ?? 0) * 2,
    f = (t?.height ? t?.height : l.height) + (o ?? 0) * 2,
    p = t.look === `neo` ? f / 4 : f / 8,
    m = f + (s ? p : -p),
    { cssStyles: h } = t,
    g = 14 - d,
    _ = g > 0 ? g / 2 : 0,
    v = N.svg(c),
    y = A(t, {});
  t.look !== `handDrawn` && ((y.roughness = 0), (y.fillStyle = `solid`));
  let b = [
      { x: -d / 2 - _, y: m / 2 },
      ...F(-d / 2 - _, m / 2, d / 2 + _, m / 2, p, 0.8),
      { x: d / 2 + _, y: -m / 2 },
      { x: -d / 2 - _, y: -m / 2 },
    ],
    x = P(b),
    S = v.path(x, y),
    C = c.insert(() => S, `:first-child`);
  return (
    C.attr(`class`, `basic label-container outer-path`),
    h && t.look !== `handDrawn` && C.selectAll(`path`).attr(`style`, h),
    r && t.look !== `handDrawn` && C.selectAll(`path`).attr(`style`, r),
    C.attr(`transform`, `translate(0,${-p / 2})`),
    u.attr(
      `transform`,
      `translate(${-d / 2 + (t.padding ?? 0) - (l.x - (l.left ?? 0))},${-f / 2 + (t.padding ?? 0) - p - (l.y - (l.top ?? 0))})`,
    ),
    J(t, C),
    (t.intersect = function (e) {
      return Q.polygon(t, b, e);
    }),
    c
  );
}
async function st(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.padding ?? 0,
    a = t.look === `neo` ? 16 : i,
    o = t.look === `neo` ? 20 : i;
  if (t.width || t.height) {
    ((t.width = t?.width ?? 0),
      t.width < 20 && (t.width = 20),
      (t.height = t?.height ?? 0),
      t.height < 10 && (t.height = 10));
    let e = Math.min(t.height * 0.2, t.height / 4);
    ((t.height = Math.ceil(t.height - o - (20 / 9) * e)), (t.width -= a * 2));
  }
  let { shapeSvg: s, bbox: c } = await q(e, t, Y(t)),
    l = (t?.width ? t?.width : c.width) + a * 2,
    u = (t?.height ? t?.height : c.height) + o,
    d = u / 8,
    f = u + d * 2,
    { cssStyles: p } = t,
    m = N.svg(s),
    h = A(t, {});
  t.look !== `handDrawn` && ((h.roughness = 0), (h.fillStyle = `solid`));
  let g = [
      { x: -l / 2, y: f / 2 },
      ...F(-l / 2, f / 2, l / 2, f / 2, d, 1),
      { x: l / 2, y: -f / 2 },
      ...F(l / 2, -f / 2, -l / 2, -f / 2, d, -1),
    ],
    _ = P(g),
    v = m.path(_, h),
    y = s.insert(() => v, `:first-child`);
  return (
    y.attr(`class`, `basic label-container`),
    p && t.look !== `handDrawn` && y.selectAll(`path`).attr(`style`, p),
    r && t.look !== `handDrawn` && y.selectAll(`path`).attr(`style`, r),
    J(t, y),
    (t.intersect = function (e) {
      return Q.polygon(t, g, e);
    }),
    s
  );
}
async function ct(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let i = t.look === `neo` ? 16 : (t.padding ?? 0),
    a = t.look === `neo` ? 12 : (t.padding ?? 0);
  (t.width || t.height) &&
    ((t.width = Math.max((t?.width ?? 0) - i * 2 - $, 10)),
    (t.height = Math.max((t?.height ?? 0) - a * 2 - $, 10)));
  let { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)),
    l = (t?.width ? t?.width : s.width) + i * 2 + $,
    u = (t?.height ? t?.height : s.height) + a * 2 + $,
    d = l - $,
    f = u - $,
    p = -d / 2,
    m = -f / 2,
    { cssStyles: h } = t,
    g = N.svg(o),
    _ = A(t, {}),
    v = [
      { x: p - $, y: m - $ },
      { x: p - $, y: m + f },
      { x: p + d, y: m + f },
      { x: p + d, y: m - $ },
    ],
    y = `M${p - $},${m - $} L${p + d},${m - $} L${p + d},${m + f} L${p - $},${m + f} L${p - $},${m - $}
                M${p - $},${m} L${p + d},${m}
                M${p},${m - $} L${p},${m + f}`;
  t.look !== `handDrawn` && ((_.roughness = 0), (_.fillStyle = `solid`));
  let b = g.path(y, _),
    x = o.insert(() => b, `:first-child`);
  return (
    x.attr(`transform`, `translate(${$ / 2}, ${$ / 2})`),
    x.attr(`class`, `basic label-container outer-path`),
    h && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, h),
    r && t.look !== `handDrawn` && x.selectAll(`path`).attr(`style`, r),
    c.attr(
      `transform`,
      `translate(${-(s.width / 2) + $ / 2 - (s.x - (s.left ?? 0))}, ${-(s.height / 2) + $ / 2 - (s.y - (s.top ?? 0))})`,
    ),
    J(t, x),
    (t.intersect = function (e) {
      return Q.polygon(t, v, e);
    }),
    o
  );
}
async function lt(e, t) {
  let n = t;
  n.alias && (t.label = n.alias);
  let { theme: i, themeVariables: a } = g(),
    { rowEven: o, rowOdd: c, nodeBorder: l, borderColorArray: u } = a;
  if (t.look === `handDrawn`) {
    let { themeVariables: n } = g(),
      { background: r } = n;
    await lt(e, {
      ...t,
      id: t.id + `-background`,
      domId: (t.domId || t.id) + `-background`,
      look: `default`,
      cssStyles: [`stroke: none`, `fill: ${r}`],
    });
  }
  let d = g();
  t.useHtmlLabels = d.htmlLabels;
  let f = d.er?.diagramPadding ?? 10,
    p = d.er?.entityPadding ?? 6,
    { cssStyles: m } = t,
    { labelStyles: h, nodeStyles: v } = D(t);
  if (n.attributes.length === 0 && t.label) {
    let r = {
      rx: 0,
      ry: 0,
      labelPaddingX: f,
      labelPaddingY: f * 1.5,
      classes: ``,
    };
    s(t.label, d) + r.labelPaddingX * 2 < d.er.minEntityWidth &&
      (t.width = d.er.minEntityWidth);
    let a = await ge(e, t, r);
    if (i != null && sn.has(i)) {
      let e = n.colorIndex ?? 0;
      a.attr(`data-color-id`, `color-${e % u.length}`);
    }
    if (!_(d.htmlLabels)) {
      let e = a.select(`text`),
        t = e.node()?.getBBox();
      e.attr(`transform`, `translate(${-t.width / 2}, 0)`);
    }
    return a;
  }
  d.htmlLabels || ((f *= 1.25), (p *= 1.25));
  let y = Y(t);
  y ||= `node default`;
  let b = e
      .insert(`g`)
      .attr(`class`, y)
      .attr(`id`, t.domId || t.id),
    x = await ut(b, t.label ?? ``, d, 0, 0, [`name`], h);
  x.height += p;
  let S = 0,
    C = [],
    w = [],
    T = 0,
    E = 0,
    O = 0,
    k = 0,
    j = !0,
    M = !0;
  for (let e of n.attributes) {
    let t = await ut(b, e.type, d, 0, S, [`attribute-type`], h);
    T = Math.max(T, t.width + f);
    let n = await ut(b, e.name, d, 0, S, [`attribute-name`], h);
    E = Math.max(E, n.width + f);
    let r = await ut(b, e.keys.join(), d, 0, S, [`attribute-keys`], h);
    O = Math.max(O, r.width + f);
    let i = await ut(b, e.comment, d, 0, S, [`attribute-comment`], h);
    k = Math.max(k, i.width + f);
    let a = Math.max(t.height, n.height, r.height, i.height) + p;
    (w.push({ yOffset: S, rowHeight: a }), (S += a));
  }
  let P = 4;
  (O <= f && ((j = !1), (O = 0), P--), k <= f && ((M = !1), (k = 0), P--));
  let F = b.node().getBBox();
  if (x.width + f * 2 - (T + E + O + k) > 0) {
    let e = x.width + f * 2 - (T + E + O + k);
    ((T += e / P), (E += e / P), O > 0 && (O += e / P), k > 0 && (k += e / P));
  }
  let I = T + E + O + k,
    L = N.svg(b),
    R = A(t, {});
  t.look !== `handDrawn` && ((R.roughness = 0), (R.fillStyle = `solid`));
  let ee = 0;
  w.length > 0 && (ee = w.reduce((e, t) => e + (t?.rowHeight ?? 0), 0));
  let te = Math.max(F.width + f * 2, t?.width || 0, I),
    ne = Math.max((ee ?? 0) + x.height, t?.height || 0),
    z = -te / 2,
    B = -ne / 2;
  if (
    (b.selectAll(`g:not(:first-child)`).each((e, t, n) => {
      let i = r(n[t]),
        a = i.attr(`transform`),
        o = 0,
        s = 0;
      if (a) {
        let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(a);
        e &&
          ((o = parseFloat(e[1])),
          (s = parseFloat(e[2])),
          i.attr(`class`).includes(`attribute-name`)
            ? (o += T)
            : i.attr(`class`).includes(`attribute-keys`)
              ? (o += T + E)
              : i.attr(`class`).includes(`attribute-comment`) &&
                (o += T + E + O));
      }
      i.attr(
        `transform`,
        `translate(${z + f / 2 + o}, ${s + B + x.height + p / 2})`,
      );
    }),
    b
      .select(`.name`)
      .attr(
        `transform`,
        `translate(` + -x.width / 2 + `, ` + (B + p / 2) + `)`,
      ),
    i != null && sn.has(i))
  ) {
    let e = n.colorIndex ?? 0;
    b.attr(`data-color-id`, `color-${e % u.length}`);
  }
  let re = L.rectangle(z, B, te, ne, R),
    ie = b
      .insert(() => re, `:first-child`)
      .attr(`class`, `outer-path`)
      .attr(`style`, m.join(``));
  C.push(0);
  for (let [e, t] of w.entries()) {
    let n = (e + 1) % 2 == 0 && t.yOffset !== 0,
      r = L.rectangle(z, x.height + B + t?.yOffset, te, t?.rowHeight, {
        ...R,
        fill: n ? o : c,
        stroke: l,
      });
    b.insert(() => r, `g.label`)
      .attr(`style`, m.join(``))
      .attr(`class`, `row-rect-${n ? `even` : `odd`}`);
  }
  let ae = 1e-4,
    V = dt(z, x.height + B, te + z, x.height + B, ae),
    H = L.polygon(
      V.map((e) => [e.x, e.y]),
      R,
    );
  if (
    (b.insert(() => H).attr(`class`, `divider`),
    (V = dt(T + z, x.height + B, T + z, ne + B, ae)),
    (H = L.polygon(
      V.map((e) => [e.x, e.y]),
      R,
    )),
    b.insert(() => H).attr(`class`, `divider`),
    j)
  ) {
    let e = T + E + z;
    ((V = dt(e, x.height + B, e, ne + B, ae)),
      (H = L.polygon(
        V.map((e) => [e.x, e.y]),
        R,
      )),
      b.insert(() => H).attr(`class`, `divider`));
  }
  if (M) {
    let e = T + E + O + z;
    ((V = dt(e, x.height + B, e, ne + B, ae)),
      (H = L.polygon(
        V.map((e) => [e.x, e.y]),
        R,
      )),
      b.insert(() => H).attr(`class`, `divider`));
  }
  for (let e of C) {
    let t = x.height + B + e;
    ((V = dt(z, t, te + z, t, ae)),
      (H = L.polygon(
        V.map((e) => [e.x, e.y]),
        R,
      )),
      b.insert(() => H).attr(`class`, `divider`));
  }
  if ((J(t, ie), v && t.look !== `handDrawn`)) {
    if (i != null && cn.has(i)) b.selectAll(`path`).attr(`style`, v);
    else {
      let e = v
        .split(`;`)
        ?.filter((e) => e.includes(`stroke`))
        ?.map((e) => `${e}`)
        .join(`; `);
      (b.selectAll(`path`).attr(`style`, e ?? ``),
        b.selectAll(`.row-rect-even path`).attr(`style`, v));
    }
  }
  return (
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    b
  );
}
async function ut(e, t, n, i = 0, a = 0, o = [], c = ``) {
  let l = e
    .insert(`g`)
    .attr(`class`, `label ${o.join(` `)}`)
    .attr(`transform`, `translate(${i}, ${a})`)
    .attr(`style`, c);
  t !== p(t) &&
    ((t = p(t)), (t = t.replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`)));
  let u = l
    .node()
    .appendChild(
      await S(
        l,
        t,
        { width: s(t, n) + 100, style: c, useHtmlLabels: n.htmlLabels },
        n,
      ),
    );
  if (t.includes(`&lt;`) || t.includes(`&gt;`)) {
    let e = u.children[0];
    for (
      e.textContent = e.textContent
        .replaceAll(`&lt;`, `<`)
        .replaceAll(`&gt;`, `>`);
      e.childNodes[0];

    )
      ((e = e.childNodes[0]),
        (e.textContent = e.textContent
          .replaceAll(`&lt;`, `<`)
          .replaceAll(`&gt;`, `>`)));
  }
  let d = u.getBBox();
  if (_(n.htmlLabels)) {
    let e = u.children[0];
    e.style.textAlign = `start`;
    let t = r(u);
    ((d = e.getBoundingClientRect()),
      t.attr(`width`, d.width),
      t.attr(`height`, d.height));
  }
  return d;
}
function dt(e, t, n, r, i) {
  return e === n
    ? [
        { x: e - i / 2, y: t },
        { x: e + i / 2, y: t },
        { x: n + i / 2, y: r },
        { x: n - i / 2, y: r },
      ]
    : [
        { x: e, y: t - i / 2 },
        { x: e, y: t + i / 2 },
        { x: n, y: r + i / 2 },
        { x: n, y: r - i / 2 },
      ];
}
async function ft(e, t, n, r, i = n.class.padding ?? 12) {
  let a = r ? 0 : 3,
    o = e
      .insert(`g`)
      .attr(`class`, Y(t))
      .attr(`id`, t.domId || t.id),
    s = null,
    c = null,
    l = null,
    u = null,
    d = 0,
    f = 0,
    p = 0;
  if (
    ((s = o.insert(`g`).attr(`class`, `annotation-group text`)),
    t.annotations.length > 0)
  ) {
    let e = t.annotations[0];
    (await pt(s, { text: `\xAB${e}\xBB` }, 0), (d = s.node().getBBox().height));
  }
  ((c = o.insert(`g`).attr(`class`, `label-group text`)),
    await pt(c, t, 0, [`font-weight: bolder`]));
  let m = c.node().getBBox();
  ((f = m.height), (l = o.insert(`g`).attr(`class`, `members-group text`)));
  let h = 0;
  for (let e of t.members) {
    let t = await pt(l, e, h, [e.parseClassifier()]);
    h += t + a;
  }
  ((p = l.node().getBBox().height),
    p <= 0 && (p = i / 2),
    (u = o.insert(`g`).attr(`class`, `methods-group text`)));
  let g = 0;
  for (let e of t.methods) {
    let t = await pt(u, e, g, [e.parseClassifier()]);
    g += t + a;
  }
  let _ = o.node().getBBox();
  if (s !== null) {
    let e = s.node().getBBox();
    s.attr(`transform`, `translate(${-e.width / 2})`);
  }
  return (
    c.attr(`transform`, `translate(${-m.width / 2}, ${d})`),
    (_ = o.node().getBBox()),
    l.attr(`transform`, `translate(0, ${d + f + i * 2})`),
    (_ = o.node().getBBox()),
    u.attr(`transform`, `translate(0, ${d + f + (p ? p + i * 4 : i * 2)})`),
    (_ = o.node().getBBox()),
    { shapeSvg: o, bbox: _ }
  );
}
async function pt(e, t, n, i = []) {
  let o = e.insert(`g`).attr(`class`, `label`).attr(`style`, i.join(`; `)),
    c = g(),
    u = `useHtmlLabels` in t ? t.useHtmlLabels : (_(c.htmlLabels) ?? !0),
    f = ``;
  ((f = `text` in t ? t.text : t.label),
    !u && f.startsWith(`\\`) && (f = f.substring(1)),
    d(f) && (u = !0));
  let p = await S(
      o,
      h(a(f)),
      { width: s(f, c) + 50, classes: `markdown-node-label`, useHtmlLabels: u },
      c,
    ),
    m,
    v = 1;
  if (u) {
    let e = p.children[0],
      t = r(p);
    ((v = e.innerHTML.split(`<br>`).length),
      e.innerHTML.includes(`</math>`) &&
        (v += e.innerHTML.split(`<mrow>`).length - 1));
    let n = e.getElementsByTagName(`img`);
    if (n) {
      let e = f.replace(/<img[^>]*>/g, ``).trim() === ``;
      await Promise.all(
        [...n].map(
          (t) =>
            new Promise((n) => {
              function r() {
                if (
                  ((t.style.display = `flex`),
                  (t.style.flexDirection = `column`),
                  e)
                ) {
                  let e =
                      c.fontSize?.toString() ??
                      window.getComputedStyle(document.body).fontSize,
                    n = parseInt(e, 10) * 5 + `px`;
                  ((t.style.minWidth = n), (t.style.maxWidth = n));
                } else t.style.width = `100%`;
                n(t);
              }
              (l(r, `setupImage`),
                setTimeout(() => {
                  t.complete && r();
                }),
                t.addEventListener(`error`, r),
                t.addEventListener(`load`, r));
            }),
        ),
      );
    }
    ((m = e.getBoundingClientRect()),
      t.attr(`width`, m.width),
      t.attr(`height`, m.height));
  } else {
    (i.includes(`font-weight: bolder`) &&
      r(p).selectAll(`tspan`).attr(`font-weight`, ``),
      (v = p.children.length));
    let e = p.children[0];
    ((p.textContent === `` || p.textContent.includes(`&gt`)) &&
      ((e.textContent =
        f[0] +
        f.substring(1).replaceAll(`&gt;`, `>`).replaceAll(`&lt;`, `<`).trim()),
      f[1] === ` ` &&
        (e.textContent = e.textContent[0] + ` ` + e.textContent.substring(1))),
      e.textContent === `undefined` && (e.textContent = ``),
      (m = p.getBBox()));
  }
  return (
    o.attr(`transform`, `translate(0,` + (-m.height / (2 * v) + n) + `)`),
    m.height
  );
}
async function mt(e, t) {
  let n = y(),
    { themeVariables: i } = n,
    { useGradient: a } = i,
    o = n.class.padding ?? 12,
    s = o,
    c = t.useHtmlLabels ?? _(n.htmlLabels) ?? !0,
    l = t;
  ((l.annotations = l.annotations ?? []),
    (l.members = l.members ?? []),
    (l.methods = l.methods ?? []));
  let { shapeSvg: u, bbox: d } = await ft(e, t, n, c, s),
    { labelStyles: f, nodeStyles: p } = D(t);
  ((t.labelStyle = f), (t.cssStyles = l.styles || ``));
  let m = l.styles?.join(`;`) || p || ``;
  t.cssStyles ||= m.replaceAll(`!important`, ``).split(`;`);
  let h =
      l.members.length === 0 &&
      l.methods.length === 0 &&
      !n.class?.hideEmptyMembersBox,
    g = N.svg(u),
    v = A(t, {});
  t.look !== `handDrawn` && ((v.roughness = 0), (v.fillStyle = `solid`));
  let b = Math.max(t.width ?? 0, d.width),
    x = Math.max(t.height ?? 0, d.height),
    S = (t.height ?? 0) > d.height;
  l.members.length === 0 && l.methods.length === 0
    ? (x += s)
    : l.members.length > 0 && l.methods.length === 0 && (x += s * 2);
  let C = -b / 2,
    w = -x / 2,
    T = h ? o * 2 : l.members.length === 0 && l.methods.length === 0 ? -o : 0;
  S && (T = o * 2);
  let E = g.rectangle(
      C - o,
      w -
        o -
        (h ? o : l.members.length === 0 && l.methods.length === 0 ? -o / 2 : 0),
      b + 2 * o,
      x + 2 * o + T,
      v,
    ),
    O = u.insert(() => E, `:first-child`);
  O.attr(`class`, `basic label-container outer-path`);
  let k = O.node().getBBox(),
    j =
      u.select(`.annotation-group`).node().getBBox().height - (h ? o / 2 : 0) ||
      0,
    M = u.select(`.label-group`).node().getBBox().height - (h ? o / 2 : 0) || 0,
    P =
      u.select(`.members-group`).node().getBBox().height - (h ? o / 2 : 0) || 0,
    F =
      (j +
        M +
        w +
        o -
        (w -
          o -
          (h
            ? o
            : l.members.length === 0 && l.methods.length === 0
              ? -o / 2
              : 0))) /
      2;
  if (
    (u.selectAll(`.text`).each((e, t, i) => {
      let a = r(i[t]),
        d = a.attr(`transform`),
        f = 0;
      if (d) {
        let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(d);
        e && (f = parseFloat(e[2]));
      }
      let p =
        f +
        w +
        o -
        (h ? o : l.members.length === 0 && l.methods.length === 0 ? -o / 2 : 0);
      if (a.attr(`class`).includes(`methods-group`)) {
        let e = Math.max(P, s / 2);
        p = S
          ? Math.max(F, j + M + e + w + s * 2 + o) + s * 2
          : j + M + e + w + s * 4 + o;
      }
      (l.members.length === 0 &&
        l.methods.length === 0 &&
        n.class?.hideEmptyMembersBox &&
        (p = l.annotations.length > 0 ? f - s : f),
        c || (p -= 4));
      let m = C;
      ((a.attr(`class`).includes(`label-group`) ||
        a.attr(`class`).includes(`annotation-group`)) &&
        ((m = -a.node()?.getBBox().width / 2 || 0),
        u.selectAll(`text`).each(function (e, t, n) {
          window.getComputedStyle(n[t]).textAnchor === `middle` && (m = 0);
        })),
        a.attr(`transform`, `translate(${m}, ${p})`));
    }),
    l.members.length > 0 || l.methods.length > 0 || h)
  ) {
    let e = j + M + w + o,
      n = g.line(k.x, e, k.x + k.width, e + 0.001, v);
    u.insert(() => n)
      .attr(`class`, `divider${t.look === `neo` && !a ? ` neo-line` : ``}`)
      .attr(`style`, m);
  }
  if (h || l.members.length > 0 || l.methods.length > 0) {
    let e = j + M + P + w + s * 2 + o,
      n = g.line(
        k.x,
        S ? Math.max(F, e) : e,
        k.x + k.width,
        (S ? Math.max(F, e) : e) + 0.001,
        v,
      );
    u.insert(() => n)
      .attr(`class`, `divider${t.look === `neo` && !a ? ` neo-line` : ``}`)
      .attr(`style`, m);
  }
  if (
    (l.look !== `handDrawn` && u.selectAll(`path`).attr(`style`, m),
    O.select(`:nth-child(2)`).attr(`style`, m),
    u.selectAll(`.divider`).select(`path`).attr(`style`, m),
    t.labelStyle
      ? u.selectAll(`span`).attr(`style`, t.labelStyle)
      : u.selectAll(`span`).attr(`style`, m),
    !c)
  ) {
    let e = RegExp(/color\s*:\s*([^;]*)/),
      t = e.exec(m);
    if (t) {
      let e = t[0].replace(`color`, `fill`);
      u.selectAll(`tspan`).attr(`style`, e);
    } else if (f) {
      let t = e.exec(f);
      if (t) {
        let e = t[0].replace(`color`, `fill`);
        u.selectAll(`tspan`).attr(`style`, e);
      }
    }
  }
  return (
    J(t, O),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    u
  );
}
async function ht(e, t) {
  let { labelStyles: n, nodeStyles: i } = D(t);
  t.labelStyle = n;
  let a = t,
    o = t,
    s = `verifyMethod` in t,
    c = Y(t),
    { themeVariables: l } = y(),
    { borderColorArray: u, requirementEdgeLabelBackground: d } = l,
    f = e
      .insert(`g`)
      .attr(`class`, c)
      .attr(`id`, t.domId ?? t.id),
    p;
  p = s
    ? await K(f, `&lt;&lt;${a.type}&gt;&gt;`, 0, t.labelStyle)
    : await K(f, `&lt;&lt;Element&gt;&gt;`, 0, t.labelStyle);
  let m = p,
    h = await K(f, a.name, m, t.labelStyle + `; font-weight: bold;`);
  if (((m += h + 20), s)) {
    let e = await K(
      f,
      `${a.requirementId ? `ID: ${a.requirementId}` : ``}`,
      m,
      t.labelStyle,
    );
    m += e;
    let n = await K(f, `${a.text ? `Text: ${a.text}` : ``}`, m, t.labelStyle);
    m += n;
    let r = await K(f, `${a.risk ? `Risk: ${a.risk}` : ``}`, m, t.labelStyle);
    ((m += r),
      await K(
        f,
        `${a.verifyMethod ? `Verification: ${a.verifyMethod}` : ``}`,
        m,
        t.labelStyle,
      ));
  } else {
    let e = await K(f, `${o.type ? `Type: ${o.type}` : ``}`, m, t.labelStyle);
    ((m += e),
      await K(f, `${o.docRef ? `Doc Ref: ${o.docRef}` : ``}`, m, t.labelStyle));
  }
  let g = (f.node()?.getBBox().width ?? 200) + 20,
    _ = (f.node()?.getBBox().height ?? 200) + 20,
    v = -g / 2,
    b = -_ / 2,
    x = N.svg(f),
    S = A(t, {});
  t.look !== `handDrawn` && ((S.roughness = 0), (S.fillStyle = `solid`));
  let C = x.rectangle(v, b, g, _, S),
    w = f.insert(() => C, `:first-child`);
  if (
    (w.attr(`class`, `basic label-container outer-path`).attr(`style`, i),
    u?.length)
  ) {
    let e = t.colorIndex ?? 0;
    f.attr(`data-color-id`, `color-${e % u.length}`);
  }
  if (
    (f.selectAll(`.label`).each((e, t, n) => {
      let i = r(n[t]),
        a = i.attr(`transform`),
        o = 0,
        s = 0;
      if (a) {
        let e = RegExp(/translate\(([^,]+),([^)]+)\)/).exec(a);
        e && ((o = parseFloat(e[1])), (s = parseFloat(e[2])));
      }
      let c = s - _ / 2,
        l = v + 10;
      ((t === 0 || t === 1) && (l = o),
        i.attr(`transform`, `translate(${l}, ${c + 20})`));
    }),
    m > p + h + 20)
  ) {
    let e = b + p + h + 20,
      n;
    if (t.look === `neo`) {
      let t = 0.001,
        r = [
          [v, e],
          [v + g, e],
          [v + g, e + t],
          [v, e + t],
        ];
      n = x.polygon(r, S);
    } else n = x.line(v, e, v + g, e, S);
    f.insert(() => n).attr(`class`, `divider`);
  }
  return (
    J(t, w),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    i &&
      t.look !== `handDrawn` &&
      (d || u?.length) &&
      f.selectAll(`path`).attr(`style`, i),
    f
  );
}
async function K(e, t, n, i = ``) {
  if (t === ``) return 0;
  let o = e.insert(`g`).attr(`class`, `label`).attr(`style`, i),
    c = y(),
    l = c.htmlLabels ?? !0,
    u = await S(
      o,
      h(a(t)),
      {
        width: s(t, c) + 50,
        classes: `markdown-node-label`,
        useHtmlLabels: l,
        style: i,
      },
      c,
    ),
    d;
  if (l) {
    let e = u.children[0],
      t = r(u);
    ((d = e.getBoundingClientRect()),
      t.attr(`width`, d.width),
      t.attr(`height`, d.height));
  } else {
    let e = u.children[0];
    for (let t of e.children) i && t.setAttribute(`style`, i);
    ((d = u.getBBox()), (d.height += 6));
  }
  return (
    o.attr(`transform`, `translate(${-d.width / 2},${-d.height / 2 + n})`),
    d.height
  );
}
async function gt(e, t, { config: n }) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r || ``;
  let a = t.width;
  t.width = (t.width ?? 200) - 10;
  let { shapeSvg: o, bbox: s, label: c } = await q(e, t, Y(t)),
    l = t.padding || 10,
    u = ``,
    d;
  `ticket` in t &&
    t.ticket &&
    n?.kanban?.ticketBaseUrl &&
    ((u = n?.kanban?.ticketBaseUrl.replace(`#TICKET#`, t.ticket)),
    (d = o
      .insert(`svg:a`, `:first-child`)
      .attr(`class`, `kanban-ticket-link`)
      .attr(`xlink:href`, u)
      .attr(`target`, `_blank`)));
  let f = {
      useHtmlLabels: t.useHtmlLabels,
      labelStyle: t.labelStyle || ``,
      width: t.width,
      img: t.img,
      padding: t.padding || 8,
      centerLabel: !1,
    },
    p,
    m;
  d
    ? ({ label: p, bbox: m } = await Ct(
        d,
        (`ticket` in t && t.ticket) || ``,
        f,
      ))
    : ({ label: p, bbox: m } = await Ct(
        o,
        (`ticket` in t && t.ticket) || ``,
        f,
      ));
  let { label: h, bbox: g } = await Ct(
    o,
    (`assigned` in t && t.assigned) || ``,
    f,
  );
  t.width = a;
  let _ = t?.width || 0,
    v = Math.max(m.height, g.height) / 2,
    y = Math.max(s.height + 20, t?.height || 0) + v,
    b = -_ / 2,
    x = -y / 2;
  (c.attr(
    `transform`,
    `translate(` + (l - _ / 2) + `, ` + (-v - s.height / 2) + `)`,
  ),
    p.attr(
      `transform`,
      `translate(` + (l - _ / 2) + `, ` + (-v + s.height / 2) + `)`,
    ),
    h.attr(
      `transform`,
      `translate(` +
        (l + _ / 2 - g.width - 20) +
        `, ` +
        (-v + s.height / 2) +
        `)`,
    ));
  let S,
    { rx: C, ry: w } = t,
    { cssStyles: T } = t;
  if (t.look === `handDrawn`) {
    let e = N.svg(o),
      n = A(t, {}),
      r =
        C || w ? e.path(Z(b, x, _, y, C || 0), n) : e.rectangle(b, x, _, y, n);
    ((S = o.insert(() => r, `:first-child`)),
      S.attr(`class`, `basic label-container`).attr(`style`, T || null));
  } else {
    ((S = o.insert(`rect`, `:first-child`)),
      S.attr(`class`, `basic label-container __APA__`)
        .attr(`style`, i)
        .attr(`rx`, C ?? 5)
        .attr(`ry`, w ?? 5)
        .attr(`x`, b)
        .attr(`y`, x)
        .attr(`width`, _)
        .attr(`height`, y));
    let e = `priority` in t && t.priority;
    if (e) {
      let t = o.append(`line`),
        n = b + 2,
        r = x + Math.floor((C ?? 0) / 2),
        i = x + y - Math.floor((C ?? 0) / 2);
      t.attr(`x1`, n)
        .attr(`y1`, r)
        .attr(`x2`, n)
        .attr(`y2`, i)
        .attr(`stroke-width`, `4`)
        .attr(`stroke`, ln(e));
    }
  }
  return (
    J(t, S),
    (t.height = y),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    o
  );
}
async function _t(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let { shapeSvg: a, bbox: o, halfPadding: s, label: l } = await q(e, t, Y(t)),
    u = o.width + 10 * s,
    d = o.height + 8 * s,
    f = 0.15 * u,
    { cssStyles: p } = t,
    m = o.width + 20,
    h = o.height + 20,
    g = Math.max(u, m),
    _ = Math.max(d, h);
  l.attr(`transform`, `translate(${-o.width / 2}, ${-o.height / 2})`);
  let v,
    y = `M0 0 
    a${f},${f} 1 0,0 ${g * 0.25},${-1 * _ * 0.1}
    a${f},${f} 1 0,0 ${g * 0.25},0
    a${f},${f} 1 0,0 ${g * 0.25},0
    a${f},${f} 1 0,0 ${g * 0.25},${_ * 0.1}

    a${f},${f} 1 0,0 ${g * 0.15},${_ * 0.33}
    a${f * 0.8},${f * 0.8} 1 0,0 0,${_ * 0.34}
    a${f},${f} 1 0,0 ${-1 * g * 0.15},${_ * 0.33}

    a${f},${f} 1 0,0 ${-1 * g * 0.25},${_ * 0.15}
    a${f},${f} 1 0,0 ${-1 * g * 0.25},0
    a${f},${f} 1 0,0 ${-1 * g * 0.25},0
    a${f},${f} 1 0,0 ${-1 * g * 0.25},${-1 * _ * 0.15}

    a${f},${f} 1 0,0 ${-1 * g * 0.1},${-1 * _ * 0.33}
    a${f * 0.8},${f * 0.8} 1 0,0 0,${-1 * _ * 0.34}
    a${f},${f} 1 0,0 ${g * 0.1},${-1 * _ * 0.33}
  H0 V0 Z`;
  if (t.look === `handDrawn`) {
    let e = N.svg(a),
      n = A(t, {}),
      r = e.path(y, n);
    ((v = a.insert(() => r, `:first-child`)),
      v.attr(`class`, `basic label-container`).attr(`style`, c(p)));
  } else
    v = a
      .insert(`path`, `:first-child`)
      .attr(`class`, `basic label-container`)
      .attr(`style`, i)
      .attr(`d`, y);
  return (
    v.attr(`transform`, `translate(${-g / 2}, ${-_ / 2})`),
    J(t, v),
    (t.calcIntersect = function (e, t) {
      return Q.rect(e, t);
    }),
    (t.intersect = function (e) {
      return (n.info(`Bang intersect`, t, e), Q.rect(t, e));
    }),
    a
  );
}
async function vt(e, t) {
  let { labelStyles: r, nodeStyles: i } = D(t);
  t.labelStyle = r;
  let { shapeSvg: a, bbox: o, halfPadding: s, label: l } = await q(e, t, Y(t)),
    u = o.width + 2 * s,
    d = o.height + 2 * s,
    f = 0.15 * u,
    p = 0.25 * u,
    m = 0.35 * u,
    h = 0.2 * u,
    { cssStyles: g } = t,
    _,
    v = `M0 0 
    a${f},${f} 0 0,1 ${u * 0.25},${-1 * u * 0.1}
    a${m},${m} 1 0,1 ${u * 0.4},${-1 * u * 0.1}
    a${p},${p} 1 0,1 ${u * 0.35},${u * 0.2}

    a${f},${f} 1 0,1 ${u * 0.15},${d * 0.35}
    a${h},${h} 1 0,1 ${-1 * u * 0.15},${d * 0.65}

    a${p},${f} 1 0,1 ${-1 * u * 0.25},${u * 0.15}
    a${m},${m} 1 0,1 ${-1 * u * 0.5},0
    a${f},${f} 1 0,1 ${-1 * u * 0.25},${-1 * u * 0.15}

    a${f},${f} 1 0,1 ${-1 * u * 0.1},${-1 * d * 0.35}
    a${h},${h} 1 0,1 ${u * 0.1},${-1 * d * 0.65}
  H0 V0 Z`;
  if (t.look === `handDrawn`) {
    let e = N.svg(a),
      n = A(t, {}),
      r = e.path(v, n);
    ((_ = a.insert(() => r, `:first-child`)),
      _.attr(`class`, `basic label-container`).attr(`style`, c(g)));
  } else
    _ = a
      .insert(`path`, `:first-child`)
      .attr(`class`, `basic label-container`)
      .attr(`style`, i)
      .attr(`d`, v);
  return (
    l.attr(`transform`, `translate(${-o.width / 2}, ${-o.height / 2})`),
    _.attr(`transform`, `translate(${-u / 2}, ${-d / 2})`),
    J(t, _),
    (t.calcIntersect = function (e, t) {
      return Q.rect(e, t);
    }),
    (t.intersect = function (e) {
      return (n.info(`Cloud intersect`, t, e), Q.rect(t, e));
    }),
    a
  );
}
async function yt(e, t) {
  let { labelStyles: n, nodeStyles: r } = D(t);
  t.labelStyle = n;
  let { shapeSvg: i, bbox: a, halfPadding: o, label: s } = await q(e, t, Y(t)),
    c = a.width + 8 * o,
    l = a.height + 2 * o,
    u =
      t.look === `neo`
        ? `
    M${-c / 2} ${l / 2 - 5}
    v${-l + 10}
    q0,-5 5,-5
    h${c - 10}
    q5,0 5,5
    v${l - 5}
    H${-c / 2}
    Z
  `
        : `
    M${-c / 2} ${l / 2 - 5}
    v${-l + 10}
    q0,-5 5,-5
    h${c - 10}
    q5,0 5,5
    v${l - 10}
    q0,5 -5,5
    h${-(c - 10)}
    q-5,0 -5,-5
    Z
  `;
  if (!t.domId)
    throw Error(
      `defaultMindmapNode: node "${t.id}" is missing a domId \u2014 was render.ts domId prefixing skipped?`,
    );
  let d = i
    .append(`path`)
    .attr(`id`, t.domId)
    .attr(`class`, `node-bkg node-` + t.type)
    .attr(`style`, r)
    .attr(`d`, u);
  return (
    i
      .append(`line`)
      .attr(`class`, `node-line-`)
      .attr(`x1`, -c / 2)
      .attr(`y1`, l / 2)
      .attr(`x2`, c / 2)
      .attr(`y2`, l / 2),
    s.attr(`transform`, `translate(${-a.width / 2}, ${-a.height / 2})`),
    i.append(() => s.node()),
    J(t, d),
    (t.calcIntersect = function (e, t) {
      return Q.rect(e, t);
    }),
    (t.intersect = function (e) {
      return Q.rect(t, e);
    }),
    i
  );
}
async function bt(e, t) {
  return ce(e, t, { padding: t.padding ?? 0 });
}
function xt(e) {
  return e in dn;
}
async function St(e, t, n) {
  let r, i;
  t.shape === `rect` && (t.shape = t.rx && t.ry ? `roundedRect` : `squareRect`);
  let a = t.shape ? dn[t.shape] : void 0;
  if (!a) throw Error(`No such shape: ${t.shape}. Please check your syntax.`);
  if (t.link) {
    let o;
    (n.config.securityLevel === `sandbox`
      ? (o = `_top`)
      : t.linkTarget && (o = t.linkTarget || `_blank`),
      (r = e
        .insert(`svg:a`)
        .attr(`xlink:href`, t.link)
        .attr(`target`, o ?? null)),
      (i = await a(r, t, n)));
  } else ((i = await a(e, t, n)), (r = i));
  return (
    r.attr(`data-look`, c(t.look)),
    t.tooltip && i.attr(`title`, t.tooltip),
    fn.set(t.id, r),
    t.haveCallback && r.attr(`class`, r.attr(`class`) + ` clickable`),
    r
  );
}
var q,
  Ct,
  J,
  Y,
  X,
  wt,
  Z,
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
  Q,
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
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  $,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn;
function gn() {
  return (gn = e(() => {
    (k(),
      T(),
      C(),
      b(),
      o(),
      v(),
      i(),
      u(),
      t(),
      M(),
      (q = l(async (e, t, n) => {
        let i,
          o = t.useHtmlLabels || _(y()?.htmlLabels);
        i = n || `node default`;
        let s = e
            .insert(`g`)
            .attr(`class`, i)
            .attr(`id`, t.domId || t.id),
          l = s
            .insert(`g`)
            .attr(`class`, `label`)
            .attr(`style`, c(t.labelStyle)),
          u;
        u =
          t.label === void 0
            ? ``
            : typeof t.label == `string`
              ? t.label
              : t.label[0];
        let d = !!t.icon || !!t.img,
          p = t.labelType === `markdown`,
          m = await S(
            l,
            f(a(u), y()),
            {
              useHtmlLabels: o,
              width: t.width || y().flowchart?.wrappingWidth,
              classes: p ? `markdown-node-label` : ``,
              style: t.labelStyle,
              addSvgBackground: d,
              markdown: p,
            },
            y(),
          ),
          h = m.getBBox(),
          g = (t?.padding ?? 0) / 2;
        if (o) {
          let e = m.children[0],
            t = r(m);
          (await E(e, u),
            (h = e.getBoundingClientRect()),
            t.attr(`width`, h.width),
            t.attr(`height`, h.height));
        }
        return (
          o
            ? l.attr(
                `transform`,
                `translate(` + -h.width / 2 + `, ` + -h.height / 2 + `)`,
              )
            : l.attr(`transform`, `translate(0, ` + -h.height / 2 + `)`),
          t.centerLabel &&
            l.attr(
              `transform`,
              `translate(` + -h.width / 2 + `, ` + -h.height / 2 + `)`,
            ),
          l.insert(`rect`, `:first-child`),
          { shapeSvg: s, bbox: h, halfPadding: g, label: l }
        );
      }, `labelHelper`)),
      (Ct = l(async (e, t, n) => {
        let i = n.useHtmlLabels ?? m(y()),
          o = e
            .insert(`g`)
            .attr(`class`, `label`)
            .attr(`style`, n.labelStyle || ``),
          s = await S(o, f(a(t), y()), {
            useHtmlLabels: i,
            width: n.width || y()?.flowchart?.wrappingWidth,
            style: n.labelStyle,
            addSvgBackground: !!n.icon || !!n.img,
          }),
          c = s.getBBox(),
          l = n.padding / 2;
        if (m(y())) {
          let e = s.children[0],
            t = r(s);
          ((c = e.getBoundingClientRect()),
            t.attr(`width`, c.width),
            t.attr(`height`, c.height));
        }
        return (
          i
            ? o.attr(
                `transform`,
                `translate(` + -c.width / 2 + `, ` + -c.height / 2 + `)`,
              )
            : o.attr(`transform`, `translate(0, ` + -c.height / 2 + `)`),
          n.centerLabel &&
            o.attr(
              `transform`,
              `translate(` + -c.width / 2 + `, ` + -c.height / 2 + `)`,
            ),
          o.insert(`rect`, `:first-child`),
          { shapeSvg: e, bbox: c, halfPadding: l, label: o }
        );
      }, `insertLabel`)),
      (J = l((e, t) => {
        let n = t.node().getBBox();
        ((e.width = n.width), (e.height = n.height));
      }, `updateNodeBounds`)),
      (Y = l(
        (e, t) =>
          (e.look === `handDrawn` ? `rough-node` : `node`) +
          ` ` +
          e.cssClasses +
          ` ` +
          (t || ``),
        `getNodeClasses`,
      )),
      l(P, `createPathFromPoints`),
      l(F, `generateFullSineWavePoints`),
      l(I, `generateCirclePoints`),
      l(L, `mergePaths`),
      (X = l((e, t) => {
        var n = e.x,
          r = e.y,
          i = t.x - n,
          a = t.y - r,
          o = e.width / 2,
          s = e.height / 2,
          c,
          l;
        return (
          Math.abs(a) * o > Math.abs(i) * s
            ? (a < 0 && (s = -s), (c = a === 0 ? 0 : (s * i) / a), (l = s))
            : (i < 0 && (o = -o), (c = o), (l = i === 0 ? 0 : (o * a) / i)),
          { x: n + c, y: r + l }
        );
      }, `intersectRect`)),
      (wt = l(async (e, t, n, r = !1, i = !1) => {
        let a = t || ``;
        typeof a == `object` && (a = a[0]);
        let o = y(),
          s = m(o);
        return await S(
          e,
          a,
          {
            style: n,
            isTitle: r,
            useHtmlLabels: s,
            markdown: !1,
            isNode: i,
            width: 1 / 0,
          },
          o,
        );
      }, `createLabel`)),
      (Z = l(
        (e, t, n, r, i) =>
          [
            `M`,
            e + i,
            t,
            `H`,
            e + n - i,
            `A`,
            i,
            i,
            0,
            0,
            1,
            e + n,
            t + i,
            `V`,
            t + r - i,
            `A`,
            i,
            i,
            0,
            0,
            1,
            e + n - i,
            t + r,
            `H`,
            e + i,
            `A`,
            i,
            i,
            0,
            0,
            1,
            e,
            t + r - i,
            `V`,
            t + i,
            `A`,
            i,
            i,
            0,
            0,
            1,
            e + i,
            t,
            `Z`,
          ].join(` `),
        `createRoundedRectPathD`,
      )),
      (Tt = l(async (e, t) => {
        let i = y(),
          { themeVariables: a, handDrawnSeed: o } = i,
          { clusterBkg: s, clusterBorder: c } = a,
          l = c,
          {
            labelStyles: u,
            nodeStyles: d,
            borderStyles: f,
            backgroundStyles: p,
          } = D(t),
          m = e
            .insert(`g`)
            .attr(`class`, `cluster swimlane ` + (t.cssClasses || ``))
            .attr(`id`, t.id)
            .attr(`data-id`, t.id)
            .attr(`data-et`, `cluster`)
            .attr(`data-look`, t.look),
          h = _(i.flowchart.htmlLabels),
          g = t.direction === `LR`,
          v = m.insert(`g`).attr(`class`, `cluster-label swimlane-label`),
          b = await S(v, t.label, {
            style: t.labelStyle,
            useHtmlLabels: h,
            isNode: !0,
            width: t.width,
          }),
          x = b.getBBox();
        if (h) {
          let e = b.children[0],
            t = r(b);
          ((x = e.getBoundingClientRect()),
            t.attr(`width`, x.width),
            t.attr(`height`, x.height));
        }
        let C = t.padding ?? 0,
          w = t.width <= x.width + C ? x.width + C : t.width;
        t.diff = t.width <= x.width + C ? (w - t.width) / 2 - C : -C;
        let T = t.height,
          E = t.y - T / 2,
          O = t.y + T / 2,
          k = t.x - w / 2,
          j =
            t.swimlaneContentTop === void 0 ? E + T / 3 : t.swimlaneContentTop,
          M = g ? 4 : 0,
          P = x.height + 2 * M,
          F,
          I;
        if (g) {
          let e = Math.max(P, x.height + 2 * M),
            n = k + e,
            r = Math.max(0, w - e);
          if (t.look === `handDrawn`) {
            let i = N.svg(m),
              a = A(t, {
                roughness: 0.7,
                fill: s,
                stroke: l,
                fillWeight: 3,
                seed: o,
              }),
              c = A(t, { roughness: 0.7, fill: `none`, stroke: l, seed: o }),
              u = i.rectangle(k, E, e, T, a);
            F = m.insert(() => u, `:first-child`);
            let d = i.rectangle(n, E, r, T, c);
            ((I = m.insert(() => d, `:first-child`)),
              F.select(`path:nth-child(2)`).attr(`style`, f.join(`;`)),
              F.select(`path`).attr(
                `style`,
                p.join(`;`).replace(`fill`, `stroke`),
              ));
          } else
            ((F = m.insert(`rect`, `:first-child`)),
              (I = m.insert(`rect`, `:first-child`)),
              F.attr(`class`, `swimlane-title`)
                .attr(`style`, d)
                .attr(`x`, k)
                .attr(`y`, E)
                .attr(`width`, e)
                .attr(`height`, T)
                .attr(`fill`, s)
                .attr(`stroke`, l),
              I.attr(`class`, `swimlane-body`)
                .attr(`style`, d)
                .attr(`x`, n)
                .attr(`y`, E)
                .attr(`width`, r)
                .attr(`height`, T)
                .attr(`fill`, `none`)
                .attr(`stroke`, l));
          let i = k + e / 2,
            a = t.y;
          v.attr(
            `transform`,
            `translate(${i}, ${a}) rotate(-90) translate(${-x.width / 2}, ${-x.height / 2})`,
          );
        } else {
          let e = Math.max(0, j - E),
            n = Math.min(P, e),
            r = E + n,
            i = Math.max(0, O - r),
            a = t.x - w / 2;
          if (t.look === `handDrawn`) {
            let e = N.svg(m),
              c = A(t, {
                roughness: 0.7,
                fill: s,
                stroke: l,
                fillWeight: 3,
                seed: o,
              }),
              u = A(t, { roughness: 0.7, fill: `none`, stroke: l, seed: o }),
              d = e.rectangle(a, E, w, n, c);
            F = m.insert(() => d, `:first-child`);
            let h = e.rectangle(a, r, w, i, u);
            ((I = m.insert(() => h, `:first-child`)),
              F.select(`path:nth-child(2)`).attr(`style`, f.join(`;`)),
              F.select(`path`).attr(
                `style`,
                p.join(`;`).replace(`fill`, `stroke`),
              ));
          } else
            ((F = m.insert(`rect`, `:first-child`)),
              (I = m.insert(`rect`, `:first-child`)),
              F.attr(`class`, `swimlane-title`)
                .attr(`style`, d)
                .attr(`x`, a)
                .attr(`y`, E)
                .attr(`width`, w)
                .attr(`height`, n)
                .attr(`fill`, s)
                .attr(`stroke`, l),
              I.attr(`class`, `swimlane-body`)
                .attr(`style`, d)
                .attr(`x`, a)
                .attr(`y`, r)
                .attr(`width`, w)
                .attr(`height`, i)
                .attr(`fill`, `none`)
                .attr(`stroke`, l));
          let c = t.x - x.width / 2,
            u = E + (n - x.height) / 2;
          v.attr(`transform`, `translate(${c}, ${u})`);
        }
        if ((n.trace(`Swimlane data `, t, JSON.stringify(t)), u)) {
          let e = v.select(`span`);
          e && e.attr(`style`, u);
        }
        return (
          (t.offsetX = 0),
          (t.width = w),
          (t.height = T),
          (t.offsetY = x.height - C / 2),
          (t.intersect = function (e) {
            return X(t, e);
          }),
          { cluster: m, labelBBox: x }
        );
      }, `swimlane`)),
      (Et = l(async (e, t) => {
        n.info(`Creating subgraph rect for `, t.id, t);
        let i = y(),
          { themeVariables: a, handDrawnSeed: o } = i,
          { clusterBkg: s, clusterBorder: c } = a,
          {
            labelStyles: l,
            nodeStyles: u,
            borderStyles: d,
            backgroundStyles: f,
          } = D(t),
          p = e
            .insert(`g`)
            .attr(`class`, `cluster ` + t.cssClasses)
            .attr(`id`, t.domId)
            .attr(`data-look`, t.look),
          h = m(i),
          g = p.insert(`g`).attr(`class`, `cluster-label `),
          _;
        _ =
          t.labelType === `markdown`
            ? await S(g, t.label, {
                style: t.labelStyle,
                useHtmlLabels: h,
                isNode: !0,
                width: t.width,
              })
            : await wt(g, t.label, t.labelStyle || ``, !1, !0);
        let v = _.getBBox();
        if (m(i)) {
          let e = _.children[0],
            t = r(_);
          ((v = e.getBoundingClientRect()),
            t.attr(`width`, v.width),
            t.attr(`height`, v.height));
        }
        let b = t.width <= v.width + t.padding ? v.width + t.padding : t.width;
        t.diff =
          t.width <= v.width + t.padding
            ? (b - t.width) / 2 - t.padding
            : -t.padding;
        let x = t.height,
          C = t.x - b / 2,
          T = t.y - x / 2;
        n.trace(`Data `, t, JSON.stringify(t));
        let E;
        if (t.look === `handDrawn`) {
          let e = N.svg(p),
            r = A(t, {
              roughness: 0.7,
              fill: s,
              stroke: c,
              fillWeight: 3,
              seed: o,
            }),
            i = e.path(Z(C, T, b, x, 0), r);
          ((E = p.insert(
            () => (n.debug(`Rough node insert CXC`, i), i),
            `:first-child`,
          )),
            E.select(`path:nth-child(2)`).attr(`style`, d.join(`;`)),
            E.select(`path`).attr(
              `style`,
              f.join(`;`).replace(`fill`, `stroke`),
            ));
        } else
          ((E = p.insert(`rect`, `:first-child`)),
            E.attr(`style`, u)
              .attr(`rx`, t.rx)
              .attr(`ry`, t.ry)
              .attr(`x`, C)
              .attr(`y`, T)
              .attr(`width`, b)
              .attr(`height`, x));
        let { subGraphTitleTopMargin: O } = w(i);
        if (
          (g.attr(
            `transform`,
            `translate(${t.x - v.width / 2}, ${t.y - t.height / 2 + O})`,
          ),
          l)
        ) {
          let e = g.select(`span`);
          e && e.attr(`style`, l);
        }
        let k = E.node().getBBox();
        return (
          (t.offsetX = 0),
          (t.width = k.width),
          (t.height = k.height),
          (t.offsetY = v.height - t.padding / 2),
          (t.intersect = function (e) {
            return X(t, e);
          }),
          { cluster: p, labelBBox: v }
        );
      }, `rect`)),
      (Dt = {
        rect: Et,
        squareRect: Et,
        roundedWithTitle: l(async (e, t) => {
          let n = y(),
            { themeVariables: i, handDrawnSeed: a } = n,
            {
              altBackground: o,
              compositeBackground: s,
              compositeTitleBackground: c,
              nodeBorder: l,
            } = i,
            u = e
              .insert(`g`)
              .attr(`class`, t.cssClasses)
              .attr(`id`, t.domId)
              .attr(`data-id`, t.id)
              .attr(`data-look`, t.look),
            d = u.insert(`g`, `:first-child`),
            f = u.insert(`g`).attr(`class`, `cluster-label`),
            p = u.append(`rect`),
            h = await wt(f, t.label, t.labelStyle, void 0, !0),
            g = h.getBBox();
          if (m(n)) {
            let e = h.children[0],
              t = r(h);
            ((g = e.getBoundingClientRect()),
              t.attr(`width`, g.width),
              t.attr(`height`, g.height));
          }
          let _ = 0 * t.padding,
            v = _ / 2,
            b =
              (t.width <= g.width + t.padding ? g.width + t.padding : t.width) +
              _;
          t.diff =
            t.width <= g.width + t.padding
              ? (b - t.width) / 2 - t.padding
              : -t.padding;
          let x = t.height + _,
            S = t.height + _ - g.height - 6,
            C = t.x - b / 2,
            w = t.y - x / 2;
          t.width = b;
          let T = t.y - t.height / 2 - v + g.height + 2,
            E;
          if (t.look === `handDrawn`) {
            let e = t.cssClasses.includes(`statediagram-cluster-alt`),
              n = N.svg(u),
              r =
                t.rx || t.ry
                  ? n.path(Z(C, w, b, x, 10), {
                      roughness: 0.7,
                      fill: c,
                      fillStyle: `solid`,
                      stroke: l,
                      seed: a,
                    })
                  : n.rectangle(C, w, b, x, { seed: a });
            E = u.insert(() => r, `:first-child`);
            let i = n.rectangle(C, T, b, S, {
              fill: e ? o : s,
              fillStyle: e ? `hachure` : `solid`,
              stroke: l,
              seed: a,
            });
            ((E = u.insert(() => r, `:first-child`)), (p = u.insert(() => i)));
          } else
            ((E = d.insert(`rect`, `:first-child`)),
              E.attr(`class`, `outer`)
                .attr(`x`, C)
                .attr(`y`, w)
                .attr(`width`, b)
                .attr(`height`, x)
                .attr(`data-look`, t.look),
              p
                .attr(`class`, `inner`)
                .attr(`x`, C)
                .attr(`y`, T)
                .attr(`width`, b)
                .attr(`height`, S));
          return (
            f.attr(
              `transform`,
              `translate(${t.x - g.width / 2}, ${w + 1 - (m(n) ? 0 : 3)})`,
            ),
            (t.height = E.node().getBBox().height),
            (t.offsetX = 0),
            (t.offsetY = g.height - t.padding / 2),
            (t.labelBBox = g),
            (t.intersect = function (e) {
              return X(t, e);
            }),
            { cluster: u, labelBBox: g }
          );
        }, `roundedWithTitle`),
        noteGroup: l((e, t) => {
          let n = e
              .insert(`g`)
              .attr(`class`, `note-cluster`)
              .attr(`id`, t.domId),
            r = n.insert(`rect`, `:first-child`),
            i = 0 * t.padding,
            a = i / 2;
          r.attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`x`, t.x - t.width / 2 - a)
            .attr(`y`, t.y - t.height / 2 - a)
            .attr(`width`, t.width + i)
            .attr(`height`, t.height + i)
            .attr(`fill`, `none`);
          let o = r.node().getBBox();
          return (
            (t.width = o.width),
            (t.height = o.height),
            (t.intersect = function (e) {
              return X(t, e);
            }),
            { cluster: n, labelBBox: { width: 0, height: 0 } }
          );
        }, `noteGroup`),
        divider: l((e, t) => {
          let { themeVariables: n, handDrawnSeed: r } = y(),
            { nodeBorder: i } = n,
            a = e
              .insert(`g`)
              .attr(`class`, t.cssClasses)
              .attr(`id`, t.domId)
              .attr(`data-look`, t.look),
            o = a.insert(`g`, `:first-child`),
            s = 0 * t.padding,
            c = t.width + s;
          t.diff = -t.padding;
          let l = t.height + s,
            u = t.x - c / 2,
            d = t.y - l / 2;
          t.width = c;
          let f;
          if (t.look === `handDrawn`) {
            let e = N.svg(a).rectangle(u, d, c, l, {
              fill: `lightgrey`,
              roughness: 0.5,
              strokeLineDash: [5],
              stroke: i,
              seed: r,
            });
            f = a.insert(() => e, `:first-child`);
          } else {
            f = o.insert(`rect`, `:first-child`);
            let e = `outer`;
            ((e = (t.look, `divider`)),
              f
                .attr(`class`, e)
                .attr(`x`, u)
                .attr(`y`, d)
                .attr(`width`, c)
                .attr(`height`, l)
                .attr(`data-look`, t.look));
          }
          return (
            (t.height = f.node().getBBox().height),
            (t.offsetX = 0),
            (t.offsetY = 0),
            (t.intersect = function (e) {
              return X(t, e);
            }),
            { cluster: a, labelBBox: {} }
          );
        }, `divider`),
        kanbanSection: l(async (e, t) => {
          n.info(`Creating subgraph rect for `, t.id, t);
          let i = y(),
            { themeVariables: a, handDrawnSeed: o } = i,
            { clusterBkg: s, clusterBorder: c } = a,
            {
              labelStyles: l,
              nodeStyles: u,
              borderStyles: d,
              backgroundStyles: f,
            } = D(t),
            p = e
              .insert(`g`)
              .attr(`class`, `cluster ` + t.cssClasses)
              .attr(`id`, t.domId)
              .attr(`data-look`, t.look),
            h = m(i),
            g = p.insert(`g`).attr(`class`, `cluster-label `),
            _ = await S(g, t.label, {
              style: t.labelStyle,
              useHtmlLabels: h,
              isNode: !0,
              width: t.width,
            }),
            v = _.getBBox();
          if (m(i)) {
            let e = _.children[0],
              t = r(_);
            ((v = e.getBoundingClientRect()),
              t.attr(`width`, v.width),
              t.attr(`height`, v.height));
          }
          let b =
            t.width <= v.width + t.padding ? v.width + t.padding : t.width;
          t.diff =
            t.width <= v.width + t.padding
              ? (b - t.width) / 2 - t.padding
              : -t.padding;
          let x = t.height,
            C = t.x - b / 2,
            T = t.y - x / 2;
          n.trace(`Data `, t, JSON.stringify(t));
          let E;
          if (t.look === `handDrawn`) {
            let e = N.svg(p),
              r = A(t, {
                roughness: 0.7,
                fill: s,
                stroke: c,
                fillWeight: 4,
                seed: o,
              }),
              i = e.path(Z(C, T, b, x, t.rx), r);
            ((E = p.insert(
              () => (n.debug(`Rough node insert CXC`, i), i),
              `:first-child`,
            )),
              E.select(`path:nth-child(2)`).attr(`style`, d.join(`;`)),
              E.select(`path`).attr(
                `style`,
                f.join(`;`).replace(`fill`, `stroke`),
              ));
          } else
            ((E = p.insert(`rect`, `:first-child`)),
              E.attr(`style`, u)
                .attr(`rx`, t.rx)
                .attr(`ry`, t.ry)
                .attr(`x`, C)
                .attr(`y`, T)
                .attr(`width`, b)
                .attr(`height`, x));
          let { subGraphTitleTopMargin: O } = w(i);
          if (
            (g.attr(
              `transform`,
              `translate(${t.x - v.width / 2}, ${t.y - t.height / 2 + O})`,
            ),
            l)
          ) {
            let e = g.select(`span`);
            e && e.attr(`style`, l);
          }
          let k = E.node().getBBox();
          return (
            (t.offsetX = 0),
            (t.width = k.width),
            (t.height = k.height),
            (t.offsetY = v.height - t.padding / 2),
            (t.intersect = function (e) {
              return X(t, e);
            }),
            { cluster: p, labelBBox: v }
          );
        }, `kanbanSection`),
        swimlane: Tt,
      }),
      (Ot = new Map()),
      (kt = l(async (e, t) => {
        let n = await Dt[t.shape || `rect`](e, t);
        return (Ot.set(t.id, n), n);
      }, `insertCluster`)),
      (At = l(() => {
        Ot = new Map();
      }, `clear`)),
      l(R, `intersectNode`),
      (jt = R),
      l(ee, `intersectEllipse`),
      (Mt = ee),
      l(te, `intersectCircle`),
      (Nt = te),
      l(ne, `intersectLine`),
      l(z, `sameSign`),
      (Pt = ne),
      l(B, `intersectPolygon`),
      (Q = { node: jt, circle: Nt, ellipse: Mt, polygon: B, rect: X }),
      l(re, `anchor`),
      l(ie, `generateArcPoints`),
      l(ae, `calculateArcSagitta`),
      l(V, `bowTieRect`),
      l(H, `insertPolygonShape`),
      (Ft = 12),
      l(oe, `card`),
      l(se, `choice`),
      l(ce, `circle`),
      l(le, `createLine`),
      l(ue, `crossedCircle`),
      l(U, `generateCirclePoints`),
      l(de, `curlyBraceLeft`),
      l(W, `generateCirclePoints`),
      l(fe, `curlyBraceRight`),
      l(G, `generateCirclePoints`),
      l(pe, `curlyBraces`),
      l(me, `curvedTrapezoid`),
      (It = l(
        (e, t, n, r, i, a) =>
          [
            `M${e},${t + a}`,
            `a${i},${a} 0,0,0 ${n},0`,
            `a${i},${a} 0,0,0 ${-n},0`,
            `l0,${r}`,
            `a${i},${a} 0,0,0 ${n},0`,
            `l0,${-r}`,
          ].join(` `),
        `createCylinderPathD`,
      )),
      (Lt = l(
        (e, t, n, r, i, a) =>
          [
            `M${e},${t + a}`,
            `M${e + n},${t + a}`,
            `a${i},${a} 0,0,0 ${-n},0`,
            `l0,${r}`,
            `a${i},${a} 0,0,0 ${n},0`,
            `l0,${-r}`,
          ].join(` `),
        `createOuterCylinderPathD`,
      )),
      (Rt = l(
        (e, t, n, r, i, a) =>
          [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(` `),
        `createInnerCylinderPathD`,
      )),
      (zt = 8),
      (Bt = 8),
      l(he, `cylinder`),
      l(ge, `drawRect`),
      l(_e, `datastore`),
      l(ve, `dividedRectangle`),
      l(ye, `doublecircle`),
      l(be, `filledCircle`),
      (Vt = 10),
      (Ht = 10),
      l(xe, `flippedTriangle`),
      l(Se, `forkJoin`),
      l(Ce, `halfRoundedRectangle`),
      (Ut = l(
        (e, t, n, r, i) =>
          [
            `M${e + i},${t}`,
            `L${e + n - i},${t}`,
            `L${e + n},${t - r / 2}`,
            `L${e + n - i},${t - r}`,
            `L${e + i},${t - r}`,
            `L${e},${t - r / 2}`,
            `Z`,
          ].join(` `),
        `createHexagonPathD`,
      )),
      l(we, `hexagon`),
      l(Te, `hourglass`),
      l(Ee, `icon`),
      l(De, `iconCircle`),
      l(Oe, `iconRounded`),
      l(ke, `iconSquare`),
      l(Ae, `imageSquare`),
      l(je, `inv_trapezoid`),
      l(Me, `labelRect`),
      l(Ne, `lean_left`),
      l(Pe, `lean_right`),
      l(Fe, `lightningBolt`),
      (Wt = l(
        (e, t, n, r, i, a, o) =>
          [
            `M${e},${t + a}`,
            `a${i},${a} 0,0,0 ${n},0`,
            `a${i},${a} 0,0,0 ${-n},0`,
            `l0,${r}`,
            `a${i},${a} 0,0,0 ${n},0`,
            `l0,${-r}`,
            `M${e},${t + a + o}`,
            `a${i},${a} 0,0,0 ${n},0`,
          ].join(` `),
        `createCylinderPathD`,
      )),
      (Gt = l(
        (e, t, n, r, i, a, o) =>
          [
            `M${e},${t + a}`,
            `M${e + n},${t + a}`,
            `a${i},${a} 0,0,0 ${-n},0`,
            `l0,${r}`,
            `a${i},${a} 0,0,0 ${n},0`,
            `l0,${-r}`,
            `M${e},${t + a + o}`,
            `a${i},${a} 0,0,0 ${n},0`,
          ].join(` `),
        `createOuterCylinderPathD`,
      )),
      (Kt = l(
        (e, t, n, r, i, a) =>
          [`M${e - n / 2},${-r / 2}`, `a${i},${a} 0,0,0 ${n},0`].join(` `),
        `createInnerCylinderPathD`,
      )),
      (qt = 10),
      (Jt = 10),
      l(Ie, `linedCylinder`),
      l(Le, `linedWaveEdgedRect`),
      l(Re, `multiRect`),
      l(ze, `multiWaveEdgedRectangle`),
      l(Be, `note`),
      (Yt = l(
        (e, t, n) =>
          [
            `M${e + n / 2},${t}`,
            `L${e + n},${t - n / 2}`,
            `L${e + n / 2},${t - n}`,
            `L${e},${t - n / 2}`,
            `Z`,
          ].join(` `),
        `createDecisionBoxPathD`,
      )),
      l(Ve, `question`),
      l(He, `rect_left_inv_arrow`),
      l(Ue, `rectWithTitle`),
      l(We, `roundedRect`),
      (Xt = 8),
      l(Ge, `shadedProcess`),
      l(Ke, `slopedRect`),
      l(qe, `squareRect`),
      l(Je, `stadium`),
      l(Ye, `state`),
      l(Xe, `stateEnd`),
      l(Ze, `stateStart`),
      (Zt = 8),
      l(Qe, `subroutine`),
      (Qt = 0.2),
      l($e, `taggedRect`),
      l(et, `taggedWaveEdgedRectangle`),
      l(tt, `text`),
      ($t = l(
        (e, t, n, r, i, a) => `M${e},${t}
    a${i},${a} 0,0,1 0,${-r}
    l${n},0
    a${i},${a} 0,0,1 0,${r}
    M${n},${-r}
    a${i},${a} 0,0,0 0,${r}
    l${-n},0`,
        `createCylinderPathD`,
      )),
      (en = l(
        (e, t, n, r, i, a) =>
          [
            `M${e},${t}`,
            `M${e + n},${t}`,
            `a${i},${a} 0,0,0 0,${-r}`,
            `l${-n},0`,
            `a${i},${a} 0,0,0 0,${r}`,
            `l${n},0`,
          ].join(` `),
        `createOuterCylinderPathD`,
      )),
      (tn = l(
        (e, t, n, r, i, a) =>
          [`M${e + n / 2},${-r / 2}`, `a${i},${a} 0,0,0 0,${r}`].join(` `),
        `createInnerCylinderPathD`,
      )),
      (nn = 5),
      (rn = 10),
      l(nt, `tiltedCylinder`),
      l(rt, `trapezoid`),
      l(it, `trapezoidalPentagon`),
      (an = 10),
      (on = 10),
      l(at, `triangle`),
      l(ot, `waveEdgedRectangle`),
      l(st, `waveRectangle`),
      ($ = 10),
      l(ct, `windowPane`),
      (sn = new Set([`redux-color`, `redux-dark-color`])),
      (cn = new Set([
        `redux`,
        `redux-dark`,
        `redux-color`,
        `redux-dark-color`,
      ])),
      l(lt, `erBox`),
      l(ut, `addText`),
      l(dt, `lineToPolygon`),
      l(ft, `textHelper`),
      l(pt, `addText`),
      l(mt, `classBox`),
      l(ht, `requirementBox`),
      l(K, `addText`),
      (ln = l((e) => {
        switch (e) {
          case `Very High`:
            return `red`;
          case `High`:
            return `orange`;
          case `Medium`:
            return null;
          case `Low`:
            return `blue`;
          case `Very Low`:
            return `lightblue`;
        }
      }, `colorFromPriority`)),
      l(gt, `kanbanItem`),
      l(_t, `bang`),
      l(vt, `cloud`),
      l(yt, `defaultMindmapNode`),
      l(bt, `mindmapCircle`),
      (un = [
        {
          semanticName: `Process`,
          name: `Rectangle`,
          shortName: `rect`,
          description: `Standard process shape`,
          aliases: [`proc`, `process`, `rectangle`],
          internalAliases: [`squareRect`],
          handler: qe,
        },
        {
          semanticName: `Event`,
          name: `Rounded Rectangle`,
          shortName: `rounded`,
          description: `Represents an event`,
          aliases: [`event`],
          internalAliases: [`roundedRect`],
          handler: We,
        },
        {
          semanticName: `Terminal Point`,
          name: `Stadium`,
          shortName: `stadium`,
          description: `Terminal point`,
          aliases: [`terminal`, `pill`],
          handler: Je,
        },
        {
          semanticName: `Subprocess`,
          name: `Framed Rectangle`,
          shortName: `fr-rect`,
          description: `Subprocess`,
          aliases: [`subprocess`, `subproc`, `framed-rectangle`, `subroutine`],
          handler: Qe,
        },
        {
          semanticName: `Database`,
          name: `Cylinder`,
          shortName: `cyl`,
          description: `Database storage`,
          aliases: [`db`, `database`, `cylinder`],
          handler: he,
        },
        {
          semanticName: `Data Store`,
          name: `Data Store`,
          shortName: `datastore`,
          description: `Data flow diagram data store`,
          aliases: [`data-store`],
          handler: _e,
        },
        {
          semanticName: `Start`,
          name: `Circle`,
          shortName: `circle`,
          description: `Starting point`,
          aliases: [`circ`],
          handler: ce,
        },
        {
          semanticName: `Bang`,
          name: `Bang`,
          shortName: `bang`,
          description: `Bang`,
          aliases: [`bang`],
          handler: _t,
        },
        {
          semanticName: `Cloud`,
          name: `Cloud`,
          shortName: `cloud`,
          description: `cloud`,
          aliases: [`cloud`],
          handler: vt,
        },
        {
          semanticName: `Decision`,
          name: `Diamond`,
          shortName: `diam`,
          description: `Decision-making step`,
          aliases: [`decision`, `diamond`, `question`],
          handler: Ve,
        },
        {
          semanticName: `Prepare Conditional`,
          name: `Hexagon`,
          shortName: `hex`,
          description: `Preparation or condition step`,
          aliases: [`hexagon`, `prepare`],
          handler: we,
        },
        {
          semanticName: `Data Input/Output`,
          name: `Lean Right`,
          shortName: `lean-r`,
          description: `Represents input or output`,
          aliases: [`lean-right`, `in-out`],
          internalAliases: [`lean_right`],
          handler: Pe,
        },
        {
          semanticName: `Data Input/Output`,
          name: `Lean Left`,
          shortName: `lean-l`,
          description: `Represents output or input`,
          aliases: [`lean-left`, `out-in`],
          internalAliases: [`lean_left`],
          handler: Ne,
        },
        {
          semanticName: `Priority Action`,
          name: `Trapezoid Base Bottom`,
          shortName: `trap-b`,
          description: `Priority action`,
          aliases: [`priority`, `trapezoid-bottom`, `trapezoid`],
          handler: rt,
        },
        {
          semanticName: `Manual Operation`,
          name: `Trapezoid Base Top`,
          shortName: `trap-t`,
          description: `Represents a manual task`,
          aliases: [`manual`, `trapezoid-top`, `inv-trapezoid`],
          internalAliases: [`inv_trapezoid`],
          handler: je,
        },
        {
          semanticName: `Stop`,
          name: `Double Circle`,
          shortName: `dbl-circ`,
          description: `Represents a stop point`,
          aliases: [`double-circle`],
          internalAliases: [`doublecircle`],
          handler: ye,
        },
        {
          semanticName: `Text Block`,
          name: `Text Block`,
          shortName: `text`,
          description: `Text block`,
          handler: tt,
        },
        {
          semanticName: `Card`,
          name: `Notched Rectangle`,
          shortName: `notch-rect`,
          description: `Represents a card`,
          aliases: [`card`, `notched-rectangle`],
          handler: oe,
        },
        {
          semanticName: `Lined/Shaded Process`,
          name: `Lined Rectangle`,
          shortName: `lin-rect`,
          description: `Lined process shape`,
          aliases: [
            `lined-rectangle`,
            `lined-process`,
            `lin-proc`,
            `shaded-process`,
          ],
          handler: Ge,
        },
        {
          semanticName: `Start`,
          name: `Small Circle`,
          shortName: `sm-circ`,
          description: `Small starting point`,
          aliases: [`start`, `small-circle`],
          internalAliases: [`stateStart`],
          handler: Ze,
        },
        {
          semanticName: `Stop`,
          name: `Framed Circle`,
          shortName: `fr-circ`,
          description: `Stop point`,
          aliases: [`stop`, `framed-circle`],
          internalAliases: [`stateEnd`],
          handler: Xe,
        },
        {
          semanticName: `Fork/Join`,
          name: `Filled Rectangle`,
          shortName: `fork`,
          description: `Fork or join in process flow`,
          aliases: [`join`],
          internalAliases: [`forkJoin`],
          handler: Se,
        },
        {
          semanticName: `Collate`,
          name: `Hourglass`,
          shortName: `hourglass`,
          description: `Represents a collate operation`,
          aliases: [`hourglass`, `collate`],
          handler: Te,
        },
        {
          semanticName: `Comment`,
          name: `Curly Brace`,
          shortName: `brace`,
          description: `Adds a comment`,
          aliases: [`comment`, `brace-l`],
          handler: de,
        },
        {
          semanticName: `Comment Right`,
          name: `Curly Brace`,
          shortName: `brace-r`,
          description: `Adds a comment`,
          handler: fe,
        },
        {
          semanticName: `Comment with braces on both sides`,
          name: `Curly Braces`,
          shortName: `braces`,
          description: `Adds a comment`,
          handler: pe,
        },
        {
          semanticName: `Com Link`,
          name: `Lightning Bolt`,
          shortName: `bolt`,
          description: `Communication link`,
          aliases: [`com-link`, `lightning-bolt`],
          handler: Fe,
        },
        {
          semanticName: `Document`,
          name: `Document`,
          shortName: `doc`,
          description: `Represents a document`,
          aliases: [`doc`, `document`],
          handler: ot,
        },
        {
          semanticName: `Delay`,
          name: `Half-Rounded Rectangle`,
          shortName: `delay`,
          description: `Represents a delay`,
          aliases: [`half-rounded-rectangle`],
          handler: Ce,
        },
        {
          semanticName: `Direct Access Storage`,
          name: `Horizontal Cylinder`,
          shortName: `h-cyl`,
          description: `Direct access storage`,
          aliases: [`das`, `horizontal-cylinder`],
          handler: nt,
        },
        {
          semanticName: `Disk Storage`,
          name: `Lined Cylinder`,
          shortName: `lin-cyl`,
          description: `Disk storage`,
          aliases: [`disk`, `lined-cylinder`],
          handler: Ie,
        },
        {
          semanticName: `Display`,
          name: `Curved Trapezoid`,
          shortName: `curv-trap`,
          description: `Represents a display`,
          aliases: [`curved-trapezoid`, `display`],
          handler: me,
        },
        {
          semanticName: `Divided Process`,
          name: `Divided Rectangle`,
          shortName: `div-rect`,
          description: `Divided process shape`,
          aliases: [`div-proc`, `divided-rectangle`, `divided-process`],
          handler: ve,
        },
        {
          semanticName: `Extract`,
          name: `Triangle`,
          shortName: `tri`,
          description: `Extraction process`,
          aliases: [`extract`, `triangle`],
          handler: at,
        },
        {
          semanticName: `Internal Storage`,
          name: `Window Pane`,
          shortName: `win-pane`,
          description: `Internal storage`,
          aliases: [`internal-storage`, `window-pane`],
          handler: ct,
        },
        {
          semanticName: `Junction`,
          name: `Filled Circle`,
          shortName: `f-circ`,
          description: `Junction point`,
          aliases: [`junction`, `filled-circle`],
          handler: be,
        },
        {
          semanticName: `Loop Limit`,
          name: `Trapezoidal Pentagon`,
          shortName: `notch-pent`,
          description: `Loop limit step`,
          aliases: [`loop-limit`, `notched-pentagon`],
          handler: it,
        },
        {
          semanticName: `Manual File`,
          name: `Flipped Triangle`,
          shortName: `flip-tri`,
          description: `Manual file operation`,
          aliases: [`manual-file`, `flipped-triangle`],
          handler: xe,
        },
        {
          semanticName: `Manual Input`,
          name: `Sloped Rectangle`,
          shortName: `sl-rect`,
          description: `Manual input step`,
          aliases: [`manual-input`, `sloped-rectangle`],
          handler: Ke,
        },
        {
          semanticName: `Multi-Document`,
          name: `Stacked Document`,
          shortName: `docs`,
          description: `Multiple documents`,
          aliases: [`documents`, `st-doc`, `stacked-document`],
          handler: ze,
        },
        {
          semanticName: `Multi-Process`,
          name: `Stacked Rectangle`,
          shortName: `st-rect`,
          description: `Multiple processes`,
          aliases: [`procs`, `processes`, `stacked-rectangle`],
          handler: Re,
        },
        {
          semanticName: `Stored Data`,
          name: `Bow Tie Rectangle`,
          shortName: `bow-rect`,
          description: `Stored data`,
          aliases: [`stored-data`, `bow-tie-rectangle`],
          handler: V,
        },
        {
          semanticName: `Summary`,
          name: `Crossed Circle`,
          shortName: `cross-circ`,
          description: `Summary`,
          aliases: [`summary`, `crossed-circle`],
          handler: ue,
        },
        {
          semanticName: `Tagged Document`,
          name: `Tagged Document`,
          shortName: `tag-doc`,
          description: `Tagged document`,
          aliases: [`tag-doc`, `tagged-document`],
          handler: et,
        },
        {
          semanticName: `Tagged Process`,
          name: `Tagged Rectangle`,
          shortName: `tag-rect`,
          description: `Tagged process`,
          aliases: [`tagged-rectangle`, `tag-proc`, `tagged-process`],
          handler: $e,
        },
        {
          semanticName: `Paper Tape`,
          name: `Flag`,
          shortName: `flag`,
          description: `Paper tape`,
          aliases: [`paper-tape`],
          handler: st,
        },
        {
          semanticName: `Odd`,
          name: `Odd`,
          shortName: `odd`,
          description: `Odd shape`,
          internalAliases: [`rect_left_inv_arrow`],
          handler: He,
        },
        {
          semanticName: `Lined Document`,
          name: `Lined Document`,
          shortName: `lin-doc`,
          description: `Lined document`,
          aliases: [`lined-document`],
          handler: Le,
        },
      ]),
      (dn = l(() => {
        let e = [
          ...Object.entries({
            state: Ye,
            choice: se,
            note: Be,
            rectWithTitle: Ue,
            labelRect: Me,
            iconSquare: ke,
            iconCircle: De,
            icon: Ee,
            iconRounded: Oe,
            imageSquare: Ae,
            anchor: re,
            kanbanItem: gt,
            mindmapCircle: bt,
            defaultMindmapNode: yt,
            classBox: mt,
            erBox: lt,
            requirementBox: ht,
          }),
          ...un.flatMap((e) =>
            [
              e.shortName,
              ...(`aliases` in e ? e.aliases : []),
              ...(`internalAliases` in e ? e.internalAliases : []),
            ].map((t) => [t, e.handler]),
          ),
        ];
        return Object.fromEntries(e);
      }, `generateShapeMap`)()),
      l(xt, `isValidShape`),
      (fn = new Map()),
      l(St, `insertNode`),
      (pn = l((e, t) => {
        fn.set(t.id, e);
      }, `setNodeElem`)),
      (mn = l(() => {
        fn.clear();
      }, `clear`)),
      (hn = l((e) => {
        let t = fn.get(e.id);
        n.trace(
          `Transforming node`,
          e.diff,
          e,
          `translate(` + (e.x - e.width / 2 - 5) + `, ` + e.width / 2 + `)`,
        );
        let r = e.diff || 0;
        return (
          e.clusterNode
            ? t.attr(
                `transform`,
                `translate(` +
                  (e.x + r - e.width / 2) +
                  `, ` +
                  (e.y - e.height / 2 - 8) +
                  `)`,
              )
            : t.attr(`transform`, `translate(` + e.x + `, ` + e.y + `)`),
          r
        );
      }, `positionNode`)));
  }))();
}
export {
  kt as a,
  q as c,
  J as d,
  gn as i,
  hn as l,
  mn as n,
  St as o,
  wt as r,
  xt as s,
  At as t,
  pn as u,
};
//# sourceMappingURL=chunk-ZGVPDNZ5-e86d85444116.js.map
