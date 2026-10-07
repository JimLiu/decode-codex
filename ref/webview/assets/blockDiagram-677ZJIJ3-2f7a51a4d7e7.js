import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { t } from "./src-f675cd36b3cb.js";
import { n, o as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { n as a } from "./line-5171f1d885cc.js";
import { m as o } from "./step-cc59eba019a7.js";
import {
  A as s,
  B as c,
  F as l,
  G as u,
  H as d,
  I as f,
  J as p,
  K as m,
  L as h,
  M as g,
  N as _,
  P as v,
  Q as y,
  R as b,
  U as x,
  V as S,
  W as C,
  X as w,
  Y as ee,
  Z as T,
  _ as E,
  a as D,
  b as te,
  d as O,
  j as ne,
  k as re,
  l as ie,
  q as ae,
  w as oe,
  y as se,
  z as ce,
} from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { n as k, r as le } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import {
  B as ue,
  O as de,
  T as A,
  a as fe,
  b as j,
  c as pe,
  dt as me,
  j as he,
  s as ge,
  ut as _e,
  x as M,
} from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as ve, t as ye } from "./channel-f53e6a89cc37.js";
import { n as be } from "./chunk-HOUHSVGY-299a8dc88297.js";
import { n as xe, r as Se } from "./chunk-Q4XR5HBZ-83f39cb6da41.js";
import { n as Ce, t as we } from "./chunk-5VM5RSS4-218cac29a96e.js";
import { n as Te, r as Ee, t as N } from "./chunk-7BUUIJ7U-e96b99f62157.js";
import { n as De, r as Oe, t as ke } from "./chunk-OGEWGWER-f5d2871a29ec.js";
import { n as Ae, t as je } from "./graphlib-29dd066428e4.js";
function Me(e) {
  return Array.isArray(e);
}
function Ne(e) {
  if (oe(e)) return e;
  let t = y(e);
  if (!Pe(e)) return {};
  if (Me(e)) {
    let t = Array.from(e);
    return (
      e.length > 0 &&
        typeof e[0] == `string` &&
        Object.hasOwn(e, `index`) &&
        ((t.index = e.index), (t.input = e.input)),
      t
    );
  }
  if (te(e)) {
    let t = e,
      n = t.constructor;
    return new n(t.buffer, t.byteOffset, t.length);
  }
  if (t === `[object ArrayBuffer]`) return new ArrayBuffer(e.byteLength);
  if (t === `[object DataView]`) {
    let t = e,
      n = t.buffer,
      r = t.byteOffset,
      i = t.byteLength,
      a = new ArrayBuffer(i),
      o = new Uint8Array(n, r, i);
    return (new Uint8Array(a).set(o), new DataView(a));
  }
  if (
    t === `[object Boolean]` ||
    t === `[object Number]` ||
    t === `[object String]`
  ) {
    let n = e.constructor,
      r = new n(e.valueOf());
    return (t === `[object String]` ? Le(r, e) : Fe(r, e), r);
  }
  if (t === `[object Date]`) return new Date(Number(e));
  if (t === `[object RegExp]`) {
    let t = e,
      n = new RegExp(t.source, t.flags);
    return ((n.lastIndex = t.lastIndex), n);
  }
  if (t === `[object Symbol]`) return Object(Symbol.prototype.valueOf.call(e));
  if (t === `[object Map]`) {
    let t = e,
      n = new Map();
    return (
      t.forEach((e, t) => {
        n.set(t, e);
      }),
      n
    );
  }
  if (t === `[object Set]`) {
    let t = e,
      n = new Set();
    return (
      t.forEach((e) => {
        n.add(e);
      }),
      n
    );
  }
  if (t === `[object Arguments]`) {
    let t = e,
      n = {};
    return (
      Fe(n, t),
      (n.length = t.length),
      (n[Symbol.iterator] = t[Symbol.iterator]),
      n
    );
  }
  let n = {};
  return (Re(n, e), Fe(n, e), Ie(n, e), n);
}
function Pe(e) {
  switch (y(e)) {
    case re:
    case ne:
    case s:
    case _:
    case g:
    case v:
    case l:
    case f:
    case c:
    case b:
    case ce:
    case S:
    case d:
    case x:
    case C:
    case u:
    case m:
    case ae:
    case w:
    case T:
    case p:
    case ee:
      return !0;
    default:
      return !1;
  }
}
function Fe(e, t) {
  for (let n in t) Object.hasOwn(t, n) && (e[n] = t[n]);
}
function Ie(e, t) {
  let n = Object.getOwnPropertySymbols(t);
  for (let r = 0; r < n.length; r++) {
    let i = n[r];
    Object.prototype.propertyIsEnumerable.call(t, i) && (e[i] = t[i]);
  }
}
function Le(e, t) {
  let n = t.valueOf().length;
  for (let r in t)
    Object.hasOwn(t, r) &&
      (Number.isNaN(Number(r)) || Number(r) >= n) &&
      (e[r] = t[r]);
}
function Re(e, t) {
  let n = Object.getPrototypeOf(t);
  n !== null &&
    typeof t.constructor == `function` &&
    Object.setPrototypeOf(e, n);
}
function ze() {
  return (ze = e(() => {
    (h(), se());
  }))();
}
function Be(e) {
  switch ((n.debug(`typeStr2Type`, e), e)) {
    case `[]`:
      return `square`;
    case `()`:
      return (n.debug(`we have a round`), `round`);
    case `(())`:
      return `circle`;
    case `>]`:
      return `rect_left_inv_arrow`;
    case `{}`:
      return `diamond`;
    case `{{}}`:
      return `hexagon`;
    case `([])`:
      return `stadium`;
    case `[[]]`:
      return `subroutine`;
    case `[()]`:
      return `cylinder`;
    case `((()))`:
      return `doublecircle`;
    case `[//]`:
      return `lean_right`;
    case `[\\\\]`:
      return `lean_left`;
    case `[/\\]`:
      return `trapezoid`;
    case `[\\/]`:
      return `inv_trapezoid`;
    case `<[]>`:
      return `block_arrow`;
    default:
      return `na`;
  }
}
function Ve(e) {
  switch ((n.debug(`typeStr2Type`, e), e)) {
    case `==`:
      return `thick`;
    default:
      return `normal`;
  }
}
function He(e) {
  switch (e.trim().slice(-1)) {
    case `x`:
      return `arrow_cross`;
    case `o`:
      return `arrow_circle`;
    case `>`:
      return `arrow_point`;
    default:
      return ``;
  }
}
function Ue(e) {
  switch (e.trim().charAt(0)) {
    case `x`:
      return `arrow_cross`;
    case `o`:
      return `arrow_circle`;
    case `<`:
      return `arrow_point`;
    default:
      return `arrow_open`;
  }
}
function We(e) {
  return e.includes(`==`) ? `thick` : `normal`;
}
function Ge(e) {
  return e.includes(`.-`) ? `dotted` : `solid`;
}
function Ke(e, t) {
  if (e === 0 || !Number.isInteger(e))
    throw Error(`Columns must be an integer !== 0.`);
  if (t < 0 || !Number.isInteger(t))
    throw Error(`Position must be a non-negative integer.` + t);
  return e < 0
    ? { px: t, py: 0 }
    : e === 1
      ? { px: 0, py: t }
      : { px: t % e, py: Math.floor(t / e) };
}
function P(e, t, r = 0, i = 0, a = 8) {
  (n.debug(
    `setBlockSizes abc95 (start)`,
    e.id,
    e?.size?.x,
    `block width =`,
    e?.size,
    `siblingWidth`,
    r,
  ),
    e?.size?.width || (e.size = { width: r, height: i, x: 0, y: 0 }));
  let o = 0,
    s = 0;
  if (e.children?.length > 0) {
    for (let n of e.children) P(n, t, 0, 0, a);
    let c = Et(e);
    ((o = c.width),
      (s = c.height),
      n.debug(
        `setBlockSizes abc95 maxWidth of`,
        e.id,
        `:s children is `,
        o,
        s,
      ));
    for (let t of e.children)
      t.size &&
        (n.debug(
          `abc95 Setting size of children of ${e.id} id=${t.id} ${o} ${s} ${JSON.stringify(t.size)}`,
        ),
        (t.size.width =
          o * (t.widthInColumns ?? 1) + a * ((t.widthInColumns ?? 1) - 1)),
        (t.size.height = s),
        (t.size.x = 0),
        (t.size.y = 0),
        n.debug(
          `abc95 updating size of ${e.id} children child:${t.id} maxWidth:${o} maxHeight:${s}`,
        ));
    for (let n of e.children) P(n, t, o, s, a);
    let l = e.columns ?? -1,
      u = 0;
    for (let t of e.children) u += t.widthInColumns ?? 1;
    let d = e.children.length;
    l > 0 && l < u && (d = l);
    let f = Math.ceil(u / d),
      p = d * (o + a) + a,
      m = f * (s + a) + a;
    if (p < r) {
      (n.debug(
        `Detected to small sibling: abc95 ${e.id} siblingWidth ${r} siblingHeight ${i} width ${p}`,
      ),
        (p = r),
        (m = i));
      let t = (r - d * a - a) / d,
        c = (i - f * a - a) / f;
      (n.debug(`Size indata abc88`, e.id, `childWidth`, t, `maxWidth`, o),
        n.debug(`Size indata abc88`, e.id, `childHeight`, c, `maxHeight`, s),
        n.debug(`Size indata abc88 xSize`, d, `padding`, a));
      for (let n of e.children)
        n.size &&
          ((n.size.width = t),
          (n.size.height = c),
          (n.size.x = 0),
          (n.size.y = 0));
    }
    if (
      (n.debug(
        `abc95 (finale calc) ${e.id} xSize ${d} ySize ${f} columns ${l}${e.children.length} width=${Math.max(p, e.size?.width || 0)}`,
      ),
      p < (e?.size?.width || 0))
    ) {
      p = e?.size?.width || 0;
      let t = l > 0 ? Math.min(e.children.length, l) : e.children.length;
      if (t > 0) {
        let r = (p - t * a - a) / t;
        n.debug(`abc95 (growing to fit) width`, e.id, p, e.size?.width, r);
        for (let t of e.children) t.size && (t.size.width = r);
      }
    }
    e.size = { width: p, height: m, x: 0, y: 0 };
  }
  n.debug(
    `setBlockSizes abc94 (done)`,
    e.id,
    e?.size?.x,
    e?.size?.width,
    e?.size?.y,
    e?.size?.height,
  );
}
function qe(e, t, r = 8) {
  n.debug(
    `abc85 layout blocks (=>layoutBlocks) ${e.id} x: ${e?.size?.x} y: ${e?.size?.y} width: ${e?.size?.width}`,
  );
  let i = e.columns ?? -1;
  if (
    (n.debug(`layoutBlocks columns abc95`, e.id, `=>`, i, e),
    e.children && e.children.length > 0)
  ) {
    let a = e?.children[0]?.size?.width ?? 0,
      o = e.children.length * a + (e.children.length - 1) * r;
    n.debug(`widthOfChildren 88`, o, `posX`);
    let s = new Map();
    {
      let t = 0;
      for (let n of e.children) {
        if (!n.size) continue;
        let { py: e } = Ke(i, t),
          r = s.get(e) ?? 0;
        n.size.height > r && s.set(e, n.size.height);
        let a = n?.widthInColumns ?? 1;
        (i > 0 && (a = Math.min(a, i - (t % i))), (t += a));
      }
    }
    let c = new Map();
    {
      let e = 0,
        t = [...s.keys()].sort((e, t) => e - t);
      for (let n of t) (c.set(n, e), (e += (s.get(n) ?? 0) + r));
    }
    let l = 0;
    n.debug(`abc91 block?.size?.x`, e.id, e?.size?.x);
    let u = e?.size?.x ? e?.size?.x + (-e?.size?.width / 2 || 0) : -r,
      d = 0;
    for (let a of e.children) {
      let o = e;
      if (!a.size) continue;
      let { width: f, height: p } = a.size,
        { px: m, py: h } = Ke(i, l);
      if (
        (h != d &&
          ((d = h),
          (u = e?.size?.x ? e?.size?.x + (-e?.size?.width / 2 || 0) : -r),
          n.debug(`New row in layout for block`, e.id, ` and child `, a.id, d)),
        n.debug(
          `abc89 layout blocks (child) id: ${a.id} Pos: ${l} (px, py) ${m},${h} (${o?.size?.x},${o?.size?.y}) parent: ${o.id} width: ${f}${r}`,
        ),
        o.size)
      ) {
        let e = f / 2;
        ((a.size.x = u + r + e),
          n.debug(
            `abc91 layout blocks (calc) px, pyid:${a.id} startingPos=X${u} new startingPosX${a.size.x} ${e} padding=${r} width=${f} halfWidth=${e} => x:${a.size.x} y:${a.size.y} ${a.widthInColumns} (width * (child?.w || 1)) / 2 ${(f * (a?.widthInColumns ?? 1)) / 2}`,
          ),
          (u = a.size.x + e));
        let t = c.get(h) ?? 0,
          i = s.get(h) ?? p;
        ((a.size.y = o.size.y - o.size.height / 2 + t + i / 2 + r),
          n.debug(
            `abc88 layout blocks (calc) px, pyid:${a.id}startingPosX${u}${r}${e}=>x:${a.size.x}y:${a.size.y}${a.widthInColumns}(width * (child?.w || 1)) / 2${(f * (a?.widthInColumns ?? 1)) / 2}`,
          ));
      }
      a.children && qe(a, t, r);
      let g = a?.widthInColumns ?? 1;
      (i > 0 && (g = Math.min(g, i - (l % i))),
        (l += g),
        n.debug(`abc88 columnsPos`, a, l));
    }
  }
  n.debug(
    `layout blocks (<==layoutBlocks) ${e.id} x: ${e?.size?.x} y: ${e?.size?.y} width: ${e?.size?.width}`,
  );
}
function Je(
  e,
  { minX: t, minY: n, maxX: r, maxY: i } = {
    minX: 0,
    minY: 0,
    maxX: 0,
    maxY: 0,
  },
) {
  if (e.size && e.id !== `root`) {
    let { x: a, y: o, width: s, height: c } = e.size;
    (a - s / 2 < t && (t = a - s / 2),
      o - c / 2 < n && (n = o - c / 2),
      a + s / 2 > r && (r = a + s / 2),
      o + c / 2 > i && (i = o + c / 2));
  }
  if (e.children)
    for (let a of e.children)
      ({
        minX: t,
        minY: n,
        maxX: r,
        maxY: i,
      } = Je(a, { minX: t, minY: n, maxX: r, maxY: i }));
  return { minX: t, minY: n, maxX: r, maxY: i };
}
function Ye(e) {
  let t = e.getBlock(`root`);
  if (!t) return;
  let r = M()?.block?.padding ?? 8;
  (P(t, e, 0, 0, r),
    qe(t, e, r),
    n.debug(`getBlocks`, JSON.stringify(t, null, 2)));
  let { minX: i, minY: a, maxX: o, maxY: s } = Je(t),
    c = s - a;
  return { x: i, y: a, width: o - i, height: c };
}
function F(e, t) {
  A(M()) &&
    e &&
    ((e.style.width = t.length * 9 + `px`), (e.style.height = `12px`));
}
function Xe(e, t) {
  return e.intersect(t);
}
function Ze(e, t, n, r) {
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
function Qe(e, t, n) {
  return Bt(e, t, t, n);
}
function $e(e, t, n, r) {
  var i = t.y - e.y,
    a,
    o = e.x - t.x,
    s,
    c = t.x * e.y - e.x * t.y,
    l,
    u,
    d,
    f = i * n.x + o * n.y + c,
    p = i * r.x + o * r.y + c,
    m,
    h,
    g,
    _,
    v;
  if (
    !(f !== 0 && p !== 0 && et(f, p)) &&
    ((a = r.y - n.y),
    (s = n.x - r.x),
    (l = r.x * n.y - n.x * r.y),
    (u = a * e.x + s * e.y + l),
    (d = a * t.x + s * t.y + l),
    !(u !== 0 && d !== 0 && et(u, d)) && ((m = i * s - a * o), m !== 0))
  )
    return (
      (h = Math.abs(m / 2)),
      (g = o * l - s * c),
      (_ = g < 0 ? (g - h) / m : (g + h) / m),
      (g = a * c - i * l),
      (v = g < 0 ? (g - h) / m : (g + h) / m),
      { x: _, y: v }
    );
}
function et(e, t) {
  return e * t > 0;
}
function tt(e, t, n) {
  var r = e.x,
    i = e.y,
    a = [],
    o = 1 / 0,
    s = 1 / 0;
  typeof t.forEach == `function`
    ? t.forEach(function (e) {
        ((o = Math.min(o, e.x)), (s = Math.min(s, e.y)));
      })
    : ((o = Math.min(o, t.x)), (s = Math.min(s, t.y)));
  for (
    var c = r - e.width / 2 - o, l = i - e.height / 2 - s, u = 0;
    u < t.length;
    u++
  ) {
    var d = t[u],
      f = t[u < t.length - 1 ? u + 1 : 0],
      p = Ht(e, n, { x: c + d.x, y: l + d.y }, { x: c + f.x, y: l + f.y });
    p && a.push(p);
  }
  return a.length
    ? (a.length > 1 &&
        a.sort(function (e, t) {
          var r = e.x - n.x,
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
function I(e, t, n, r) {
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
function L(e, t, r, i) {
  let a = [],
    o = k((e) => {
      a.push(e, 0);
    }, `addBorder`),
    s = k((e) => {
      a.push(0, e);
    }, `skipBorder`);
  (t.includes(`t`) ? (n.debug(`add top border`), o(r)) : s(r),
    t.includes(`r`) ? (n.debug(`add right border`), o(i)) : s(i),
    t.includes(`b`) ? (n.debug(`add bottom border`), o(r)) : s(r),
    t.includes(`l`) ? (n.debug(`add left border`), o(i)) : s(i),
    e.attr(`stroke-dasharray`, a.join(` `)));
}
function nt(e, t, n = !1) {
  let r = e,
    i = `default`;
  ((r?.classes?.length || 0) > 0 && (i = (r?.classes ?? []).join(` `)),
    (i += ` flowchart-label`));
  let a = 0,
    o = ``,
    s;
  switch (r.type) {
    case `round`:
      ((a = 5), (o = `rect`));
      break;
    case `composite`:
      ((a = 0), (o = `composite`), (s = 0));
      break;
    case `square`:
      o = `rect`;
      break;
    case `diamond`:
      o = `question`;
      break;
    case `hexagon`:
      o = `hexagon`;
      break;
    case `block_arrow`:
      o = `block_arrow`;
      break;
    case `odd`:
      o = `rect_left_inv_arrow`;
      break;
    case `lean_right`:
      o = `lean_right`;
      break;
    case `lean_left`:
      o = `lean_left`;
      break;
    case `trapezoid`:
      o = `trapezoid`;
      break;
    case `inv_trapezoid`:
      o = `inv_trapezoid`;
      break;
    case `rect_left_inv_arrow`:
      o = `rect_left_inv_arrow`;
      break;
    case `circle`:
      o = `circle`;
      break;
    case `ellipse`:
      o = `ellipse`;
      break;
    case `stadium`:
      o = `stadium`;
      break;
    case `subroutine`:
      o = `subroutine`;
      break;
    case `cylinder`:
      o = `cylinder`;
      break;
    case `group`:
      o = `rect`;
      break;
    case `doublecircle`:
      o = `doublecircle`;
      break;
    default:
      o = `rect`;
  }
  let c = ie(r?.styles ?? []),
    l = r.label,
    u = r.size ?? { width: 0, height: 0, x: 0, y: 0 },
    d = t.getDiagramId();
  return {
    labelStyle: c.labelStyle,
    shape: o,
    labelText: l,
    rx: a,
    ry: a,
    class: i,
    style: c.style,
    id: r.id,
    domId: d ? `${d}-${r.id}` : r.id,
    directions: r.directions,
    width: u.width,
    height: u.height,
    x: u.x,
    y: u.y,
    positioned: n,
    intersect: void 0,
    type: r.type,
    padding: s ?? j()?.block?.padding ?? 0,
    widthInColumns: r.widthInColumns ?? 1,
  };
}
async function rt(e, t, n) {
  let r = nt(t, n, !1);
  if (r.type === `group`) return;
  let i = await hn(e, r, { config: j() }),
    a = i.node().getBBox(),
    o = n.getBlock(r.id);
  ((o.size = { width: a.width, height: a.height, x: 0, y: 0, node: i }),
    n.setBlock(o),
    i.remove());
}
async function it(e, t, n) {
  let r = nt(t, n, !0);
  n.getBlock(r.id).type !== `space` &&
    (await hn(e, r, { config: j() }), (t.intersect = r?.intersect), gn(r));
}
async function R(e, t, n, r) {
  for (let i of t)
    (await r(e, i, n), i.children && (await R(e, i.children, n, r)));
}
async function at(e, t, n) {
  await R(e, t, n, rt);
}
async function ot(e, t, n) {
  await R(e, t, n, it);
}
async function st(e, t, n, r, i) {
  let a = new Ae({ multigraph: !0, compound: !0 });
  a.setGraph({
    rankdir: `TB`,
    nodesep: 10,
    ranksep: 10,
    marginx: 8,
    marginy: 8,
  });
  for (let e of n)
    e.size &&
      a.setNode(e.id, {
        width: e.size.width,
        height: e.size.height,
        intersect: e.intersect,
      });
  for (let n of t)
    if (n.start && n.end) {
      let t = r.getBlock(n.start),
        o = r.getBlock(n.end);
      if (t?.size && o?.size) {
        let r = t.size,
          s = o.size,
          c = [
            { x: r.x, y: r.y },
            { x: r.x + (s.x - r.x) / 2, y: r.y + (s.y - r.y) / 2 },
            { x: s.x, y: s.y },
          ],
          l = i ? `${i}-${n.id}` : n.id,
          u = `${n.thickness === `thick` ? `edge-thickness-thick` : `edge-thickness-normal`} ${n.pattern === `dotted` ? `edge-pattern-dotted` : `edge-pattern-solid`} flowchart-link LS-a1 LE-b1`;
        (It(
          e,
          { v: n.start, w: n.end, name: l },
          {
            ...n,
            id: l,
            arrowTypeEnd: n.arrowTypeEnd,
            arrowTypeStart: n.arrowTypeStart,
            points: c,
            classes: u,
          },
          void 0,
          `block`,
          a,
          i,
        ),
          n.label &&
            (await jt(e, {
              ...n,
              label: n.label,
              labelStyle: `stroke: #333; stroke-width: 1.5px;fill:none;`,
              arrowTypeEnd: n.arrowTypeEnd,
              arrowTypeStart: n.arrowTypeStart,
              points: c,
              classes: u,
            }),
            Mt({ ...n, x: c[1].x, y: c[1].y }, { originalPath: c })));
      }
    }
}
var z,
  ct,
  B,
  V,
  H,
  lt,
  ut,
  dt,
  ft,
  U,
  W,
  pt,
  mt,
  ht,
  gt,
  _t,
  G,
  K,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  q,
  Dt,
  Ot,
  kt,
  At,
  J,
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
  Y,
  X,
  Z,
  Wt,
  Gt,
  Q,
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
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  $,
  hn,
  gn,
  _n;
function vn() {
  return (vn = e(() => {
    (Ce(),
      Ee(),
      Oe(),
      Se(),
      be(),
      O(),
      he(),
      i(),
      le(),
      ze(),
      ve(),
      _e(),
      t(),
      je(),
      (z = (function () {
        var e = k(function (e, t, n, r) {
            for (n ||= {}, r = e.length; r--; n[e[r]] = t);
            return n;
          }, `o`),
          t = [1, 15],
          n = [1, 7],
          r = [1, 13],
          i = [1, 14],
          a = [1, 19],
          o = [1, 16],
          s = [1, 17],
          c = [1, 18],
          l = [8, 30],
          u = [8, 10, 21, 28, 29, 30, 31, 39, 43, 46],
          d = [1, 23],
          f = [1, 24],
          p = [8, 10, 15, 16, 21, 28, 29, 30, 31, 39, 43, 46],
          m = [8, 10, 15, 16, 21, 27, 28, 29, 30, 31, 39, 43, 46],
          h = [1, 49],
          g = {
            trace: k(function () {}, `trace`),
            yy: {},
            symbols_: {
              error: 2,
              spaceLines: 3,
              SPACELINE: 4,
              NL: 5,
              separator: 6,
              SPACE: 7,
              EOF: 8,
              start: 9,
              BLOCK_DIAGRAM_KEY: 10,
              document: 11,
              stop: 12,
              statement: 13,
              link: 14,
              LINK: 15,
              START_LINK: 16,
              LINK_LABEL: 17,
              STR: 18,
              nodeStatement: 19,
              columnsStatement: 20,
              SPACE_BLOCK: 21,
              blockStatement: 22,
              classDefStatement: 23,
              cssClassStatement: 24,
              styleStatement: 25,
              node: 26,
              SIZE: 27,
              COLUMNS: 28,
              "id-block": 29,
              end: 30,
              NODE_ID: 31,
              nodeShapeNLabel: 32,
              dirList: 33,
              DIR: 34,
              NODE_DSTART: 35,
              NODE_DEND: 36,
              BLOCK_ARROW_START: 37,
              BLOCK_ARROW_END: 38,
              classDef: 39,
              CLASSDEF_ID: 40,
              CLASSDEF_STYLEOPTS: 41,
              DEFAULT: 42,
              class: 43,
              CLASSENTITY_IDS: 44,
              STYLECLASS: 45,
              style: 46,
              STYLE_ENTITY_IDS: 47,
              STYLE_DEFINITION_DATA: 48,
              $accept: 0,
              $end: 1,
            },
            terminals_: {
              2: `error`,
              4: `SPACELINE`,
              5: `NL`,
              7: `SPACE`,
              8: `EOF`,
              10: `BLOCK_DIAGRAM_KEY`,
              15: `LINK`,
              16: `START_LINK`,
              17: `LINK_LABEL`,
              18: `STR`,
              21: `SPACE_BLOCK`,
              27: `SIZE`,
              28: `COLUMNS`,
              29: `id-block`,
              30: `end`,
              31: `NODE_ID`,
              34: `DIR`,
              35: `NODE_DSTART`,
              36: `NODE_DEND`,
              37: `BLOCK_ARROW_START`,
              38: `BLOCK_ARROW_END`,
              39: `classDef`,
              40: `CLASSDEF_ID`,
              41: `CLASSDEF_STYLEOPTS`,
              42: `DEFAULT`,
              43: `class`,
              44: `CLASSENTITY_IDS`,
              45: `STYLECLASS`,
              46: `style`,
              47: `STYLE_ENTITY_IDS`,
              48: `STYLE_DEFINITION_DATA`,
            },
            productions_: [
              0,
              [3, 1],
              [3, 2],
              [3, 2],
              [6, 1],
              [6, 1],
              [6, 1],
              [9, 3],
              [12, 1],
              [12, 1],
              [12, 2],
              [12, 2],
              [11, 1],
              [11, 2],
              [14, 1],
              [14, 4],
              [13, 1],
              [13, 1],
              [13, 1],
              [13, 1],
              [13, 1],
              [13, 1],
              [13, 1],
              [19, 3],
              [19, 2],
              [19, 1],
              [20, 1],
              [22, 4],
              [22, 3],
              [26, 1],
              [26, 2],
              [33, 1],
              [33, 2],
              [32, 3],
              [32, 4],
              [23, 3],
              [23, 3],
              [24, 3],
              [25, 3],
            ],
            performAction: k(function (e, t, n, r, i, a, o) {
              var s = a.length - 1;
              switch (i) {
                case 4:
                  r.getLogger().debug(`Rule: separator (NL) `);
                  break;
                case 5:
                  r.getLogger().debug(`Rule: separator (Space) `);
                  break;
                case 6:
                  r.getLogger().debug(`Rule: separator (EOF) `);
                  break;
                case 7:
                  (r.getLogger().debug(`Rule: hierarchy: `, a[s - 1]),
                    r.setHierarchy(a[s - 1]));
                  break;
                case 8:
                  r.getLogger().debug(`Stop NL `);
                  break;
                case 9:
                  r.getLogger().debug(`Stop EOF `);
                  break;
                case 10:
                  r.getLogger().debug(`Stop NL2 `);
                  break;
                case 11:
                  r.getLogger().debug(`Stop EOF2 `);
                  break;
                case 12:
                  (r.getLogger().debug(`Rule: statement: `, a[s]),
                    (this.$ = typeof a[s].length == `number` ? a[s] : [a[s]]));
                  break;
                case 13:
                  (r.getLogger().debug(`Rule: statement #2: `, a[s - 1]),
                    (this.$ = [a[s - 1]].concat(a[s])));
                  break;
                case 14:
                  (r.getLogger().debug(`Rule: link: `, a[s], e),
                    (this.$ = { edgeTypeStr: a[s], label: `` }));
                  break;
                case 15:
                  (r
                    .getLogger()
                    .debug(`Rule: LABEL link: `, a[s - 3], a[s - 1], a[s]),
                    (this.$ = { edgeTypeStr: a[s], label: a[s - 1] }));
                  break;
                case 18:
                  let t = parseInt(a[s]),
                    n = r.generateId();
                  this.$ = {
                    id: n,
                    type: `space`,
                    label: ``,
                    width: t,
                    children: [],
                  };
                  break;
                case 23:
                  r.getLogger().debug(
                    `Rule: (nodeStatement link node) `,
                    a[s - 2],
                    a[s - 1],
                    a[s],
                    ` typestr: `,
                    a[s - 1].edgeTypeStr,
                  );
                  let i = r.edgeStrToEdgeData(a[s - 1].edgeTypeStr),
                    o = r.edgeStrToEdgeStartData(a[s - 1].edgeTypeStr),
                    c = r.edgeStrToThickness(a[s - 1].edgeTypeStr),
                    l = r.edgeStrToPattern(a[s - 1].edgeTypeStr);
                  this.$ = [
                    {
                      id: a[s - 2].id,
                      label: a[s - 2].label,
                      type: a[s - 2].type,
                      directions: a[s - 2].directions,
                    },
                    {
                      id: a[s - 2].id + `-` + a[s].id,
                      start: a[s - 2].id,
                      end: a[s].id,
                      label: a[s - 1].label,
                      type: `edge`,
                      thickness: c,
                      pattern: l,
                      directions: a[s].directions,
                      arrowTypeEnd: i,
                      arrowTypeStart: o,
                    },
                    {
                      id: a[s].id,
                      label: a[s].label,
                      type: r.typeStr2Type(a[s].typeStr),
                      directions: a[s].directions,
                    },
                  ];
                  break;
                case 24:
                  (r
                    .getLogger()
                    .debug(
                      `Rule: nodeStatement (abc88 node size) `,
                      a[s - 1],
                      a[s],
                    ),
                    (this.$ = {
                      id: a[s - 1].id,
                      label: a[s - 1].label,
                      type: r.typeStr2Type(a[s - 1].typeStr),
                      directions: a[s - 1].directions,
                      widthInColumns: parseInt(a[s], 10),
                    }));
                  break;
                case 25:
                  (r.getLogger().debug(`Rule: nodeStatement (node) `, a[s]),
                    (this.$ = {
                      id: a[s].id,
                      label: a[s].label,
                      type: r.typeStr2Type(a[s].typeStr),
                      directions: a[s].directions,
                      widthInColumns: 1,
                    }));
                  break;
                case 26:
                  (r.getLogger().debug(`APA123`, this ? this : `na`),
                    r.getLogger().debug(`COLUMNS: `, a[s]),
                    (this.$ = {
                      type: `column-setting`,
                      columns: a[s] === `auto` ? -1 : parseInt(a[s]),
                    }));
                  break;
                case 27:
                  (r
                    .getLogger()
                    .debug(`Rule: id-block statement : `, a[s - 2], a[s - 1]),
                    r.generateId(),
                    (this.$ = {
                      ...a[s - 2],
                      type: `composite`,
                      children: a[s - 1],
                    }));
                  break;
                case 28:
                  r.getLogger().debug(
                    `Rule: blockStatement : `,
                    a[s - 2],
                    a[s - 1],
                    a[s],
                  );
                  let u = r.generateId();
                  this.$ = {
                    id: u,
                    type: `composite`,
                    label: ``,
                    children: a[s - 1],
                  };
                  break;
                case 29:
                  (r
                    .getLogger()
                    .debug(`Rule: node (NODE_ID separator): `, a[s]),
                    (this.$ = { id: a[s] }));
                  break;
                case 30:
                  (r
                    .getLogger()
                    .debug(
                      `Rule: node (NODE_ID nodeShapeNLabel separator): `,
                      a[s - 1],
                      a[s],
                    ),
                    (this.$ = {
                      id: a[s - 1],
                      label: a[s].label,
                      typeStr: a[s].typeStr,
                      directions: a[s].directions,
                    }));
                  break;
                case 31:
                  (r.getLogger().debug(`Rule: dirList: `, a[s]),
                    (this.$ = [a[s]]));
                  break;
                case 32:
                  (r.getLogger().debug(`Rule: dirList: `, a[s - 1], a[s]),
                    (this.$ = [a[s - 1]].concat(a[s])));
                  break;
                case 33:
                  (r
                    .getLogger()
                    .debug(`Rule: nodeShapeNLabel: `, a[s - 2], a[s - 1], a[s]),
                    (this.$ = { typeStr: a[s - 2] + a[s], label: a[s - 1] }));
                  break;
                case 34:
                  (r
                    .getLogger()
                    .debug(
                      `Rule: BLOCK_ARROW nodeShapeNLabel: `,
                      a[s - 3],
                      a[s - 2],
                      ` #3:`,
                      a[s - 1],
                      a[s],
                    ),
                    (this.$ = {
                      typeStr: a[s - 3] + a[s],
                      label: a[s - 2],
                      directions: a[s - 1],
                    }));
                  break;
                case 35:
                case 36:
                  this.$ = {
                    type: `classDef`,
                    id: a[s - 1].trim(),
                    css: a[s].trim(),
                  };
                  break;
                case 37:
                  this.$ = {
                    type: `applyClass`,
                    id: a[s - 1].trim(),
                    styleClass: a[s].trim(),
                  };
                  break;
                case 38:
                  this.$ = {
                    type: `applyStyles`,
                    id: a[s - 1].trim(),
                    stylesStr: a[s].trim(),
                  };
              }
            }, `anonymous`),
            table: [
              { 9: 1, 10: [1, 2] },
              { 1: [3] },
              {
                10: t,
                11: 3,
                13: 4,
                19: 5,
                20: 6,
                21: n,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                28: r,
                29: i,
                31: a,
                39: o,
                43: s,
                46: c,
              },
              { 8: [1, 20] },
              e(l, [2, 12], {
                13: 4,
                19: 5,
                20: 6,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                11: 21,
                10: t,
                21: n,
                28: r,
                29: i,
                31: a,
                39: o,
                43: s,
                46: c,
              }),
              e(u, [2, 16], { 14: 22, 15: d, 16: f }),
              e(u, [2, 17]),
              e(u, [2, 18]),
              e(u, [2, 19]),
              e(u, [2, 20]),
              e(u, [2, 21]),
              e(u, [2, 22]),
              e(p, [2, 25], { 27: [1, 25] }),
              e(u, [2, 26]),
              { 19: 26, 26: 12, 31: a },
              {
                10: t,
                11: 27,
                13: 4,
                19: 5,
                20: 6,
                21: n,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                28: r,
                29: i,
                31: a,
                39: o,
                43: s,
                46: c,
              },
              { 40: [1, 28], 42: [1, 29] },
              { 44: [1, 30] },
              { 47: [1, 31] },
              e(m, [2, 29], { 32: 32, 35: [1, 33], 37: [1, 34] }),
              { 1: [2, 7] },
              e(l, [2, 13]),
              { 26: 35, 31: a },
              { 31: [2, 14] },
              { 17: [1, 36] },
              e(p, [2, 24]),
              {
                10: t,
                11: 37,
                13: 4,
                14: 22,
                15: d,
                16: f,
                19: 5,
                20: 6,
                21: n,
                22: 8,
                23: 9,
                24: 10,
                25: 11,
                26: 12,
                28: r,
                29: i,
                31: a,
                39: o,
                43: s,
                46: c,
              },
              { 30: [1, 38] },
              { 41: [1, 39] },
              { 41: [1, 40] },
              { 45: [1, 41] },
              { 48: [1, 42] },
              e(m, [2, 30]),
              { 18: [1, 43] },
              { 18: [1, 44] },
              e(p, [2, 23]),
              { 18: [1, 45] },
              { 30: [1, 46] },
              e(u, [2, 28]),
              e(u, [2, 35]),
              e(u, [2, 36]),
              e(u, [2, 37]),
              e(u, [2, 38]),
              { 36: [1, 47] },
              { 33: 48, 34: h },
              { 15: [1, 50] },
              e(u, [2, 27]),
              e(m, [2, 33]),
              { 38: [1, 51] },
              { 33: 52, 34: h, 38: [2, 31] },
              { 31: [2, 15] },
              e(m, [2, 34]),
              { 38: [2, 32] },
            ],
            defaultActions: {
              20: [2, 7],
              23: [2, 14],
              50: [2, 15],
              52: [2, 32],
            },
            parseError: k(function (e, t) {
              if (t.recoverable) this.trace(e);
              else {
                var n = Error(e);
                throw ((n.hash = t), n);
              }
            }, `parseError`),
            parse: k(function (e) {
              var t = this,
                n = [0],
                r = [],
                i = [null],
                a = [],
                o = this.table,
                s = ``,
                c = 0,
                l = 0,
                u = 0,
                d = 2,
                f = 1,
                p = a.slice.call(arguments, 1),
                m = Object.create(this.lexer),
                h = { yy: {} };
              for (var g in this.yy)
                Object.prototype.hasOwnProperty.call(this.yy, g) &&
                  (h.yy[g] = this.yy[g]);
              (m.setInput(e, h.yy),
                (h.yy.lexer = m),
                (h.yy.parser = this),
                m.yylloc === void 0 && (m.yylloc = {}));
              var _ = m.yylloc;
              a.push(_);
              var v = m.options && m.options.ranges;
              this.parseError =
                typeof h.yy.parseError == `function`
                  ? h.yy.parseError
                  : Object.getPrototypeOf(this).parseError;
              function y(e) {
                ((n.length -= 2 * e), (i.length -= e), (a.length -= e));
              }
              k(y, `popStack`);
              function b() {
                var e = r.pop() || m.lex() || f;
                return (
                  typeof e != `number` &&
                    (e instanceof Array && ((r = e), (e = r.pop())),
                    (e = t.symbols_[e] || e)),
                  e
                );
              }
              k(b, `lex`);
              for (var x, S, C, w, ee, T = {}, E, D, te, O; ; ) {
                if (
                  ((C = n[n.length - 1]),
                  this.defaultActions[C]
                    ? (w = this.defaultActions[C])
                    : ((x ??= b()), (w = o[C] && o[C][x])),
                  w === void 0 || !w.length || !w[0])
                ) {
                  var ne = ``;
                  for (E in ((O = []), o[C]))
                    this.terminals_[E] &&
                      E > d &&
                      O.push(`'` + this.terminals_[E] + `'`);
                  ((ne = m.showPosition
                    ? `Parse error on line ` +
                      (c + 1) +
                      `:
` +
                      m.showPosition() +
                      `
Expecting ` +
                      O.join(`, `) +
                      `, got '` +
                      (this.terminals_[x] || x) +
                      `'`
                    : `Parse error on line ` +
                      (c + 1) +
                      `: Unexpected ` +
                      (x == f
                        ? `end of input`
                        : `'` + (this.terminals_[x] || x) + `'`)),
                    this.parseError(ne, {
                      text: m.match,
                      token: this.terminals_[x] || x,
                      line: m.yylineno,
                      loc: _,
                      expected: O,
                    }));
                }
                if (w[0] instanceof Array && w.length > 1)
                  throw Error(
                    `Parse Error: multiple actions possible at state: ` +
                      C +
                      `, token: ` +
                      x,
                  );
                switch (w[0]) {
                  case 1:
                    (n.push(x),
                      i.push(m.yytext),
                      a.push(m.yylloc),
                      n.push(w[1]),
                      (x = null),
                      S
                        ? ((x = S), (S = null))
                        : ((l = m.yyleng),
                          (s = m.yytext),
                          (c = m.yylineno),
                          (_ = m.yylloc),
                          u > 0 && u--));
                    break;
                  case 2:
                    if (
                      ((D = this.productions_[w[1]][1]),
                      (T.$ = i[i.length - D]),
                      (T._$ = {
                        first_line: a[a.length - (D || 1)].first_line,
                        last_line: a[a.length - 1].last_line,
                        first_column: a[a.length - (D || 1)].first_column,
                        last_column: a[a.length - 1].last_column,
                      }),
                      v &&
                        (T._$.range = [
                          a[a.length - (D || 1)].range[0],
                          a[a.length - 1].range[1],
                        ]),
                      (ee = this.performAction.apply(
                        T,
                        [s, l, c, h.yy, w[1], i, a].concat(p),
                      )),
                      ee !== void 0)
                    )
                      return ee;
                    (D &&
                      ((n = n.slice(0, -1 * D * 2)),
                      (i = i.slice(0, -1 * D)),
                      (a = a.slice(0, -1 * D))),
                      n.push(this.productions_[w[1]][0]),
                      i.push(T.$),
                      a.push(T._$),
                      (te = o[n[n.length - 2]][n[n.length - 1]]),
                      n.push(te));
                    break;
                  case 3:
                    return !0;
                }
              }
              return !0;
            }, `parse`),
          };
        g.lexer = (function () {
          return {
            EOF: 1,
            parseError: k(function (e, t) {
              if (this.yy.parser) this.yy.parser.parseError(e, t);
              else throw Error(e);
            }, `parseError`),
            setInput: k(function (e, t) {
              return (
                (this.yy = t || this.yy || {}),
                (this._input = e),
                (this._more = this._backtrack = this.done = !1),
                (this.yylineno = this.yyleng = 0),
                (this.yytext = this.matched = this.match = ``),
                (this.conditionStack = [`INITIAL`]),
                (this.yylloc = {
                  first_line: 1,
                  first_column: 0,
                  last_line: 1,
                  last_column: 0,
                }),
                this.options.ranges && (this.yylloc.range = [0, 0]),
                (this.offset = 0),
                this
              );
            }, `setInput`),
            input: k(function () {
              var e = this._input[0];
              return (
                (this.yytext += e),
                this.yyleng++,
                this.offset++,
                (this.match += e),
                (this.matched += e),
                e.match(/(?:\r\n?|\n).*/g)
                  ? (this.yylineno++, this.yylloc.last_line++)
                  : this.yylloc.last_column++,
                this.options.ranges && this.yylloc.range[1]++,
                (this._input = this._input.slice(1)),
                e
              );
            }, `input`),
            unput: k(function (e) {
              var t = e.length,
                n = e.split(/(?:\r\n?|\n)/g);
              ((this._input = e + this._input),
                (this.yytext = this.yytext.substr(0, this.yytext.length - t)),
                (this.offset -= t));
              var r = this.match.split(/(?:\r\n?|\n)/g);
              ((this.match = this.match.substr(0, this.match.length - 1)),
                (this.matched = this.matched.substr(
                  0,
                  this.matched.length - 1,
                )),
                n.length - 1 && (this.yylineno -= n.length - 1));
              var i = this.yylloc.range;
              return (
                (this.yylloc = {
                  first_line: this.yylloc.first_line,
                  last_line: this.yylineno + 1,
                  first_column: this.yylloc.first_column,
                  last_column: n
                    ? (n.length === r.length ? this.yylloc.first_column : 0) +
                      r[r.length - n.length].length -
                      n[0].length
                    : this.yylloc.first_column - t,
                }),
                this.options.ranges &&
                  (this.yylloc.range = [i[0], i[0] + this.yyleng - t]),
                (this.yyleng = this.yytext.length),
                this
              );
            }, `unput`),
            more: k(function () {
              return ((this._more = !0), this);
            }, `more`),
            reject: k(function () {
              if (this.options.backtrack_lexer) this._backtrack = !0;
              else
                return this.parseError(
                  `Lexical error on line ` +
                    (this.yylineno + 1) +
                    `. You can only invoke reject() in the lexer when the lexer is of the backtracking persuasion (options.backtrack_lexer = true).
` +
                    this.showPosition(),
                  { text: ``, token: null, line: this.yylineno },
                );
              return this;
            }, `reject`),
            less: k(function (e) {
              this.unput(this.match.slice(e));
            }, `less`),
            pastInput: k(function () {
              var e = this.matched.substr(
                0,
                this.matched.length - this.match.length,
              );
              return (
                (e.length > 20 ? `...` : ``) + e.substr(-20).replace(/\n/g, ``)
              );
            }, `pastInput`),
            upcomingInput: k(function () {
              var e = this.match;
              return (
                e.length < 20 && (e += this._input.substr(0, 20 - e.length)),
                (e.substr(0, 20) + (e.length > 20 ? `...` : ``)).replace(
                  /\n/g,
                  ``,
                )
              );
            }, `upcomingInput`),
            showPosition: k(function () {
              var e = this.pastInput(),
                t = Array(e.length + 1).join(`-`);
              return (
                e +
                this.upcomingInput() +
                `
` +
                t +
                `^`
              );
            }, `showPosition`),
            test_match: k(function (e, t) {
              var n, r, i;
              if (
                (this.options.backtrack_lexer &&
                  ((i = {
                    yylineno: this.yylineno,
                    yylloc: {
                      first_line: this.yylloc.first_line,
                      last_line: this.last_line,
                      first_column: this.yylloc.first_column,
                      last_column: this.yylloc.last_column,
                    },
                    yytext: this.yytext,
                    match: this.match,
                    matches: this.matches,
                    matched: this.matched,
                    yyleng: this.yyleng,
                    offset: this.offset,
                    _more: this._more,
                    _input: this._input,
                    yy: this.yy,
                    conditionStack: this.conditionStack.slice(0),
                    done: this.done,
                  }),
                  this.options.ranges &&
                    (i.yylloc.range = this.yylloc.range.slice(0))),
                (r = e[0].match(/(?:\r\n?|\n).*/g)),
                r && (this.yylineno += r.length),
                (this.yylloc = {
                  first_line: this.yylloc.last_line,
                  last_line: this.yylineno + 1,
                  first_column: this.yylloc.last_column,
                  last_column: r
                    ? r[r.length - 1].length -
                      r[r.length - 1].match(/\r?\n?/)[0].length
                    : this.yylloc.last_column + e[0].length,
                }),
                (this.yytext += e[0]),
                (this.match += e[0]),
                (this.matches = e),
                (this.yyleng = this.yytext.length),
                this.options.ranges &&
                  (this.yylloc.range = [
                    this.offset,
                    (this.offset += this.yyleng),
                  ]),
                (this._more = !1),
                (this._backtrack = !1),
                (this._input = this._input.slice(e[0].length)),
                (this.matched += e[0]),
                (n = this.performAction.call(
                  this,
                  this.yy,
                  this,
                  t,
                  this.conditionStack[this.conditionStack.length - 1],
                )),
                this.done && this._input && (this.done = !1),
                n)
              )
                return n;
              if (this._backtrack) {
                for (var a in i) this[a] = i[a];
                return !1;
              }
              return !1;
            }, `test_match`),
            next: k(function () {
              if (this.done) return this.EOF;
              this._input || (this.done = !0);
              var e, t, n, r;
              this._more || ((this.yytext = ``), (this.match = ``));
              for (var i = this._currentRules(), a = 0; a < i.length; a++)
                if (
                  ((n = this._input.match(this.rules[i[a]])),
                  n && (!t || n[0].length > t[0].length))
                ) {
                  if (((t = n), (r = a), this.options.backtrack_lexer)) {
                    if (((e = this.test_match(n, i[a])), e !== !1)) return e;
                    if (this._backtrack) {
                      t = !1;
                      continue;
                    }
                    return !1;
                  }
                  if (!this.options.flex) break;
                }
              return t
                ? ((e = this.test_match(t, i[r])), e !== !1 && e)
                : this._input === ``
                  ? this.EOF
                  : this.parseError(
                      `Lexical error on line ` +
                        (this.yylineno + 1) +
                        `. Unrecognized text.
` +
                        this.showPosition(),
                      { text: ``, token: null, line: this.yylineno },
                    );
            }, `next`),
            lex: k(function () {
              return this.next() || this.lex();
            }, `lex`),
            begin: k(function (e) {
              this.conditionStack.push(e);
            }, `begin`),
            popState: k(function () {
              return this.conditionStack.length - 1 > 0
                ? this.conditionStack.pop()
                : this.conditionStack[0];
            }, `popState`),
            _currentRules: k(function () {
              return this.conditionStack.length &&
                this.conditionStack[this.conditionStack.length - 1]
                ? this.conditions[
                    this.conditionStack[this.conditionStack.length - 1]
                  ].rules
                : this.conditions.INITIAL.rules;
            }, `_currentRules`),
            topState: k(function (e) {
              return (
                (e = this.conditionStack.length - 1 - Math.abs(e || 0)),
                e >= 0 ? this.conditionStack[e] : `INITIAL`
              );
            }, `topState`),
            pushState: k(function (e) {
              this.begin(e);
            }, `pushState`),
            stateStackSize: k(function () {
              return this.conditionStack.length;
            }, `stateStackSize`),
            options: {},
            performAction: k(function (e, t, n, r) {
              switch (n) {
                case 0:
                  return (e.getLogger().debug(`Found block-beta`), 10);
                case 1:
                  return (e.getLogger().debug(`Found id-block`), 29);
                case 2:
                  return (e.getLogger().debug(`Found block`), 10);
                case 3:
                  e.getLogger().debug(`.`, t.yytext);
                  break;
                case 4:
                  e.getLogger().debug(`_`, t.yytext);
                  break;
                case 5:
                  return 5;
                case 6:
                  return ((t.yytext = -1), 28);
                case 7:
                  return (
                    (t.yytext = t.yytext.replace(/columns\s+/, ``)),
                    e.getLogger().debug(`COLUMNS (LEX)`, t.yytext),
                    28
                  );
                case 8:
                  this.pushState(`md_string`);
                  break;
                case 9:
                  return `MD_STR`;
                case 10:
                  this.popState();
                  break;
                case 11:
                  this.pushState(`string`);
                  break;
                case 12:
                  (e.getLogger().debug(`LEX: POPPING STR:`, t.yytext),
                    this.popState());
                  break;
                case 13:
                  return (
                    e.getLogger().debug(`LEX: STR end:`, t.yytext),
                    `STR`
                  );
                case 14:
                  return (
                    (t.yytext = t.yytext.replace(/space\:/, ``)),
                    e.getLogger().debug(`SPACE NUM (LEX)`, t.yytext),
                    21
                  );
                case 15:
                  return (
                    (t.yytext = `1`),
                    e.getLogger().debug(`COLUMNS (LEX)`, t.yytext),
                    21
                  );
                case 16:
                  return 42;
                case 17:
                  return `LINKSTYLE`;
                case 18:
                  return `INTERPOLATE`;
                case 19:
                  return (this.pushState(`CLASSDEF`), 39);
                case 20:
                  return (
                    this.popState(),
                    this.pushState(`CLASSDEFID`),
                    `DEFAULT_CLASSDEF_ID`
                  );
                case 21:
                  return (this.popState(), this.pushState(`CLASSDEFID`), 40);
                case 22:
                  return (this.popState(), 41);
                case 23:
                  return (this.pushState(`CLASS`), 43);
                case 24:
                  return (this.popState(), this.pushState(`CLASS_STYLE`), 44);
                case 25:
                  return (this.popState(), 45);
                case 26:
                  return (this.pushState(`STYLE_STMNT`), 46);
                case 27:
                  return (
                    this.popState(),
                    this.pushState(`STYLE_DEFINITION`),
                    47
                  );
                case 28:
                  return (this.popState(), 48);
                case 29:
                  return (this.pushState(`acc_title`), `acc_title`);
                case 30:
                  return (this.popState(), `acc_title_value`);
                case 31:
                  return (this.pushState(`acc_descr`), `acc_descr`);
                case 32:
                  return (this.popState(), `acc_descr_value`);
                case 33:
                  this.pushState(`acc_descr_multiline`);
                  break;
                case 34:
                  this.popState();
                  break;
                case 35:
                  return `acc_descr_multiline_value`;
                case 36:
                  return 30;
                case 37:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ((`),
                    `NODE_DEND`
                  );
                case 38:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ((`),
                    `NODE_DEND`
                  );
                case 39:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ))`),
                    `NODE_DEND`
                  );
                case 40:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ((`),
                    `NODE_DEND`
                  );
                case 41:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ((`),
                    `NODE_DEND`
                  );
                case 42:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: (-`),
                    `NODE_DEND`
                  );
                case 43:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: -)`),
                    `NODE_DEND`
                  );
                case 44:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ((`),
                    `NODE_DEND`
                  );
                case 45:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ]]`),
                    `NODE_DEND`
                  );
                case 46:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: (`),
                    `NODE_DEND`
                  );
                case 47:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ])`),
                    `NODE_DEND`
                  );
                case 48:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: /]`),
                    `NODE_DEND`
                  );
                case 49:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: /]`),
                    `NODE_DEND`
                  );
                case 50:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: )]`),
                    `NODE_DEND`
                  );
                case 51:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: )`),
                    `NODE_DEND`
                  );
                case 52:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ]>`),
                    `NODE_DEND`
                  );
                case 53:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: ]`),
                    `NODE_DEND`
                  );
                case 54:
                  return (
                    e.getLogger().debug(`Lexa: -)`),
                    this.pushState(`NODE`),
                    35
                  );
                case 55:
                  return (
                    e.getLogger().debug(`Lexa: (-`),
                    this.pushState(`NODE`),
                    35
                  );
                case 56:
                  return (
                    e.getLogger().debug(`Lexa: ))`),
                    this.pushState(`NODE`),
                    35
                  );
                case 57:
                  return (
                    e.getLogger().debug(`Lexa: )`),
                    this.pushState(`NODE`),
                    35
                  );
                case 58:
                  return (
                    e.getLogger().debug(`Lex: (((`),
                    this.pushState(`NODE`),
                    35
                  );
                case 59:
                  return (
                    e.getLogger().debug(`Lexa: )`),
                    this.pushState(`NODE`),
                    35
                  );
                case 60:
                  return (
                    e.getLogger().debug(`Lexa: )`),
                    this.pushState(`NODE`),
                    35
                  );
                case 61:
                  return (
                    e.getLogger().debug(`Lexa: )`),
                    this.pushState(`NODE`),
                    35
                  );
                case 62:
                  return (
                    e.getLogger().debug(`Lexc: >`),
                    this.pushState(`NODE`),
                    35
                  );
                case 63:
                  return (
                    e.getLogger().debug(`Lexa: ([`),
                    this.pushState(`NODE`),
                    35
                  );
                case 64:
                  return (
                    e.getLogger().debug(`Lexa: )`),
                    this.pushState(`NODE`),
                    35
                  );
                case 65:
                  return (this.pushState(`NODE`), 35);
                case 66:
                  return (this.pushState(`NODE`), 35);
                case 67:
                  return (this.pushState(`NODE`), 35);
                case 68:
                  return (this.pushState(`NODE`), 35);
                case 69:
                  return (this.pushState(`NODE`), 35);
                case 70:
                  return (this.pushState(`NODE`), 35);
                case 71:
                  return (this.pushState(`NODE`), 35);
                case 72:
                  return (
                    e.getLogger().debug(`Lexa: [`),
                    this.pushState(`NODE`),
                    35
                  );
                case 73:
                  return (
                    this.pushState(`BLOCK_ARROW`),
                    e.getLogger().debug(`LEX ARR START`),
                    37
                  );
                case 74:
                  return (e.getLogger().debug(`Lex: NODE_ID`, t.yytext), 31);
                case 75:
                  return (e.getLogger().debug(`Lex: EOF`, t.yytext), 8);
                case 76:
                  this.pushState(`md_string`);
                  break;
                case 77:
                  this.pushState(`md_string`);
                  break;
                case 78:
                  return `NODE_DESCR`;
                case 79:
                  this.popState();
                  break;
                case 80:
                  (e.getLogger().debug(`Lex: Starting string`),
                    this.pushState(`string`));
                  break;
                case 81:
                  (e.getLogger().debug(`LEX ARR: Starting string`),
                    this.pushState(`string`));
                  break;
                case 82:
                  return (
                    e.getLogger().debug(`LEX: NODE_DESCR:`, t.yytext),
                    `NODE_DESCR`
                  );
                case 83:
                  (e.getLogger().debug(`LEX POPPING`), this.popState());
                  break;
                case 84:
                  (e.getLogger().debug(`Lex: =>BAE`),
                    this.pushState(`ARROW_DIR`));
                  break;
                case 85:
                  return (
                    (t.yytext = t.yytext.replace(/^,\s*/, ``)),
                    e.getLogger().debug(`Lex (right): dir:`, t.yytext),
                    `DIR`
                  );
                case 86:
                  return (
                    (t.yytext = t.yytext.replace(/^,\s*/, ``)),
                    e.getLogger().debug(`Lex (left):`, t.yytext),
                    `DIR`
                  );
                case 87:
                  return (
                    (t.yytext = t.yytext.replace(/^,\s*/, ``)),
                    e.getLogger().debug(`Lex (x):`, t.yytext),
                    `DIR`
                  );
                case 88:
                  return (
                    (t.yytext = t.yytext.replace(/^,\s*/, ``)),
                    e.getLogger().debug(`Lex (y):`, t.yytext),
                    `DIR`
                  );
                case 89:
                  return (
                    (t.yytext = t.yytext.replace(/^,\s*/, ``)),
                    e.getLogger().debug(`Lex (up):`, t.yytext),
                    `DIR`
                  );
                case 90:
                  return (
                    (t.yytext = t.yytext.replace(/^,\s*/, ``)),
                    e.getLogger().debug(`Lex (down):`, t.yytext),
                    `DIR`
                  );
                case 91:
                  return (
                    (t.yytext = `]>`),
                    e.getLogger().debug(`Lex (ARROW_DIR end):`, t.yytext),
                    this.popState(),
                    this.popState(),
                    `BLOCK_ARROW_END`
                  );
                case 92:
                  return (
                    e.getLogger().debug(`Lex: LINK`, `#` + t.yytext + `#`),
                    15
                  );
                case 93:
                  return (e.getLogger().debug(`Lex: LINK`, t.yytext), 15);
                case 94:
                  return (e.getLogger().debug(`Lex: LINK`, t.yytext), 15);
                case 95:
                  return (e.getLogger().debug(`Lex: LINK`, t.yytext), 15);
                case 96:
                  return (
                    e.getLogger().debug(`Lex: START_LINK`, t.yytext),
                    this.pushState(`LLABEL`),
                    16
                  );
                case 97:
                  return (
                    e.getLogger().debug(`Lex: START_LINK`, t.yytext),
                    this.pushState(`LLABEL`),
                    16
                  );
                case 98:
                  return (
                    e.getLogger().debug(`Lex: START_LINK`, t.yytext),
                    this.pushState(`LLABEL`),
                    16
                  );
                case 99:
                  this.pushState(`md_string`);
                  break;
                case 100:
                  return (
                    e.getLogger().debug(`Lex: Starting string`),
                    this.pushState(`string`),
                    `LINK_LABEL`
                  );
                case 101:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: LINK`, `#` + t.yytext + `#`),
                    15
                  );
                case 102:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: LINK`, t.yytext),
                    15
                  );
                case 103:
                  return (
                    this.popState(),
                    e.getLogger().debug(`Lex: LINK`, t.yytext),
                    15
                  );
                case 104:
                  return (
                    e.getLogger().debug(`Lex: COLON`, t.yytext),
                    (t.yytext = t.yytext.slice(1)),
                    27
                  );
              }
            }, `anonymous`),
            rules: [
              /^(?:block-beta\b)/,
              /^(?:block:)/,
              /^(?:block\b)/,
              /^(?:[\s]+)/,
              /^(?:[\n]+)/,
              /^(?:((\u000D\u000A)|(\u000A)))/,
              /^(?:columns\s+auto\b)/,
              /^(?:columns\s+[\d]+)/,
              /^(?:["][`])/,
              /^(?:[^`"]+)/,
              /^(?:[`]["])/,
              /^(?:["])/,
              /^(?:["])/,
              /^(?:[^"]*)/,
              /^(?:space[:]\d+)/,
              /^(?:space\b)/,
              /^(?:default\b)/,
              /^(?:linkStyle\b)/,
              /^(?:interpolate\b)/,
              /^(?:classDef\s+)/,
              /^(?:DEFAULT\s+)/,
              /^(?:\w+\s+)/,
              /^(?:[^\n]*)/,
              /^(?:class\s+)/,
              /^(?:(\w+)+((,\s*\w+)*))/,
              /^(?:[^\n]*)/,
              /^(?:style\s+)/,
              /^(?:(\w+)+((,\s*\w+)*))/,
              /^(?:[^\n]*)/,
              /^(?:accTitle\s*:\s*)/,
              /^(?:(?!\n||)*[^\n]*)/,
              /^(?:accDescr\s*:\s*)/,
              /^(?:(?!\n||)*[^\n]*)/,
              /^(?:accDescr\s*\{\s*)/,
              /^(?:[\}])/,
              /^(?:[^\}]*)/,
              /^(?:end\b\s*)/,
              /^(?:\(\(\()/,
              /^(?:\)\)\))/,
              /^(?:[\)]\))/,
              /^(?:\}\})/,
              /^(?:\})/,
              /^(?:\(-)/,
              /^(?:-\))/,
              /^(?:\(\()/,
              /^(?:\]\])/,
              /^(?:\()/,
              /^(?:\]\))/,
              /^(?:\\\])/,
              /^(?:\/\])/,
              /^(?:\)\])/,
              /^(?:[\)])/,
              /^(?:\]>)/,
              /^(?:[\]])/,
              /^(?:-\))/,
              /^(?:\(-)/,
              /^(?:\)\))/,
              /^(?:\))/,
              /^(?:\(\(\()/,
              /^(?:\(\()/,
              /^(?:\{\{)/,
              /^(?:\{)/,
              /^(?:>)/,
              /^(?:\(\[)/,
              /^(?:\()/,
              /^(?:\[\[)/,
              /^(?:\[\|)/,
              /^(?:\[\()/,
              /^(?:\)\)\))/,
              /^(?:\[\\)/,
              /^(?:\[\/)/,
              /^(?:\[\\)/,
              /^(?:\[)/,
              /^(?:<\[)/,
              /^(?:[^\(\[\n\-\)\{\}\s\<\>:=]+)/,
              /^(?:$)/,
              /^(?:["][`])/,
              /^(?:["][`])/,
              /^(?:[^`"]+)/,
              /^(?:[`]["])/,
              /^(?:["])/,
              /^(?:["])/,
              /^(?:[^"]+)/,
              /^(?:["])/,
              /^(?:\]>\s*\()/,
              /^(?:,?\s*right\s*)/,
              /^(?:,?\s*left\s*)/,
              /^(?:,?\s*x\s*)/,
              /^(?:,?\s*y\s*)/,
              /^(?:,?\s*up\s*)/,
              /^(?:,?\s*down\s*)/,
              /^(?:\)\s*)/,
              /^(?:\s*[xo<]?--+[-xo>]\s*)/,
              /^(?:\s*[xo<]?==+[=xo>]\s*)/,
              /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
              /^(?:\s*~~[\~]+\s*)/,
              /^(?:\s*[xo<]?--\s*)/,
              /^(?:\s*[xo<]?==\s*)/,
              /^(?:\s*[xo<]?-\.\s*)/,
              /^(?:["][`])/,
              /^(?:["])/,
              /^(?:\s*[xo<]?--+[-xo>]\s*)/,
              /^(?:\s*[xo<]?==+[=xo>]\s*)/,
              /^(?:\s*[xo<]?-?\.+-[xo>]?\s*)/,
              /^(?::\d+)/,
            ],
            conditions: {
              STYLE_DEFINITION: { rules: [28], inclusive: !1 },
              STYLE_STMNT: { rules: [27], inclusive: !1 },
              CLASSDEFID: { rules: [22], inclusive: !1 },
              CLASSDEF: { rules: [20, 21], inclusive: !1 },
              CLASS_STYLE: { rules: [25], inclusive: !1 },
              CLASS: { rules: [24], inclusive: !1 },
              LLABEL: { rules: [99, 100, 101, 102, 103], inclusive: !1 },
              ARROW_DIR: { rules: [85, 86, 87, 88, 89, 90, 91], inclusive: !1 },
              BLOCK_ARROW: { rules: [76, 81, 84], inclusive: !1 },
              NODE: {
                rules: [
                  37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51,
                  52, 53, 77, 80,
                ],
                inclusive: !1,
              },
              md_string: { rules: [9, 10, 78, 79], inclusive: !1 },
              space: { rules: [], inclusive: !1 },
              string: { rules: [12, 13, 82, 83], inclusive: !1 },
              acc_descr_multiline: { rules: [34, 35], inclusive: !1 },
              acc_descr: { rules: [32], inclusive: !1 },
              acc_title: { rules: [30], inclusive: !1 },
              INITIAL: {
                rules: [
                  0, 1, 2, 3, 4, 5, 6, 7, 8, 11, 14, 15, 16, 17, 18, 19, 23, 26,
                  29, 31, 33, 36, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64,
                  65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 92, 93, 94, 95,
                  96, 97, 98, 104,
                ],
                inclusive: !0,
              },
            },
          };
        })();
        function _() {
          this.yy = {};
        }
        return (k(_, `Parser`), (_.prototype = g), (g.Parser = _), new _());
      })()),
      (z.parser = z),
      (ct = z),
      (B = new Map()),
      (V = []),
      (H = new Map()),
      (lt = `color`),
      (ut = `fill`),
      (dt = `bgFill`),
      (ft = `,`),
      (U = new Map()),
      (W = ``),
      (pt = k((e) => ge.sanitizeText(e, M()), `sanitizeText`)),
      (mt = k(function (e, t = ``) {
        let n = U.get(e);
        (n || ((n = { id: e, styles: [], textStyles: [] }), U.set(e, n)),
          t?.split(ft).forEach((e) => {
            let t = e.replace(/([^;]*);/, `$1`).trim();
            if (RegExp(lt).exec(e)) {
              let e = t.replace(ut, dt).replace(lt, ut);
              n.textStyles.push(e);
            }
            n.styles.push(t);
          }));
      }, `addStyleClass`)),
      (ht = k(function (e, t = ``) {
        let n = B.get(e);
        t != null && (n.styles = t.split(ft));
      }, `addStyle2Node`)),
      (gt = k(function (e, t) {
        e.split(`,`).forEach(function (e) {
          let n = B.get(e);
          if (n === void 0) {
            let t = e.trim();
            ((n = { id: t, type: `na`, children: [] }), B.set(t, n));
          }
          (n.classes || (n.classes = []), n.classes.push(t));
        });
      }, `setCssClass`)),
      (_t = k((e, t) => {
        let r = e.flat(),
          i = [],
          a = r.find((e) => e?.type === `column-setting`)?.columns ?? -1;
        for (let e of r) {
          if (
            (typeof a == `number` &&
              a > 0 &&
              e.type !== `column-setting` &&
              typeof e.widthInColumns == `number` &&
              e.widthInColumns > a &&
              n.warn(
                `Block ${e.id} width ${e.widthInColumns} exceeds configured column width ${a}`,
              ),
            (e.label &&= pt(e.label)),
            e.type === `classDef`)
          ) {
            mt(e.id, e.css);
            continue;
          }
          if (e.type === `applyClass`) {
            gt(e.id, e?.styleClass ?? ``);
            continue;
          }
          if (e.type === `applyStyles`) {
            e?.stylesStr && ht(e.id, e?.stylesStr);
            continue;
          }
          if (e.type === `column-setting`) t.columns = e.columns ?? -1;
          else if (e.type === `edge`) {
            let t = (H.get(e.id) ?? 0) + 1;
            (H.set(e.id, t), (e.id = t + `-` + e.id), V.push(e));
          } else {
            e.label ||= e.type === `composite` ? `` : e.id;
            let t = B.get(e.id);
            if (
              (t === void 0
                ? B.set(e.id, e)
                : (e.type !== `na` && (t.type = e.type),
                  e.label !== e.id && (t.label = e.label)),
              e.children && _t(e.children, e),
              e.type === `space`)
            ) {
              let t = e.width ?? 1;
              for (let n = 0; n < t; n++) {
                let t = Ne(e);
                ((t.id = t.id + `-` + n), B.set(t.id, t), i.push(t));
              }
            } else t === void 0 && i.push(e);
          }
        }
        t.children = i;
      }, `populateBlockDatabase`)),
      (G = []),
      (K = { id: `root`, type: `composite`, children: [], columns: -1 }),
      (vt = k(() => {
        (n.debug(`Clear called`),
          fe(),
          (K = { id: `root`, type: `composite`, children: [], columns: -1 }),
          (B = new Map([[`root`, K]])),
          (G = []),
          (U = new Map()),
          (V = []),
          (H = new Map()),
          (W = ``));
      }, `clear`)),
      k(Be, `typeStr2Type`),
      k(Ve, `edgeTypeStr2Type`),
      k(He, `edgeStrToEdgeData`),
      k(Ue, `edgeStrToEdgeStartData`),
      k(We, `edgeStrToThickness`),
      k(Ge, `edgeStrToPattern`),
      (yt = 0),
      (bt = {
        getConfig: k(() => j().block, `getConfig`),
        typeStr2Type: Be,
        edgeTypeStr2Type: Ve,
        edgeStrToEdgeData: He,
        edgeStrToEdgeStartData: Ue,
        edgeStrToThickness: We,
        edgeStrToPattern: Ge,
        getLogger: k(() => n, `getLogger`),
        getBlocksFlat: k(() => [...B.values()], `getBlocksFlat`),
        getBlocks: k(() => G || [], `getBlocks`),
        getEdges: k(() => V, `getEdges`),
        setHierarchy: k((e) => {
          ((K.children = e), _t(e, K), (G = K.children));
        }, `setHierarchy`),
        getBlock: k((e) => B.get(e), `getBlock`),
        setBlock: k((e) => {
          B.set(e.id, e);
        }, `setBlock`),
        getColumns: k((e) => {
          let t = B.get(e);
          return t
            ? t.columns
              ? t.columns
              : t.children
                ? t.children.length
                : -1
            : -1;
        }, `getColumns`),
        getClasses: k(function () {
          return U;
        }, `getClasses`),
        clear: vt,
        generateId: k(
          () => (
            yt++,
            `id-` + Math.random().toString(36).substr(2, 12) + `-` + yt
          ),
          `generateId`,
        ),
        setDiagramId: k((e) => {
          W = e;
        }, `setDiagramId`),
        getDiagramId: k(() => W, `getDiagramId`),
      }),
      (xt = k((e, t) => {
        let n = ye,
          r = n(e, `r`),
          i = n(e, `g`),
          a = n(e, `b`);
        return me(r, i, a, t);
      }, `fade`)),
      (St = k(
        (e) => `.label {
    font-family: ${e.fontFamily};
    color: ${e.nodeTextColor || e.textColor};
  }
  .cluster-label text {
    fill: ${e.titleColor};
  }
  .cluster-label span,p {
    color: ${e.titleColor};
  }



  .label text,span,p {
    fill: ${e.nodeTextColor || e.textColor};
    color: ${e.nodeTextColor || e.textColor};
  }

  .node rect,
  .node circle,
  .node ellipse,
  .node polygon,
  .node path {
    fill: ${e.mainBkg};
    stroke: ${e.nodeBorder};
    stroke-width: 1px;
  }
  .flowchart-label text {
    text-anchor: middle;
  }
  // .flowchart-label .text-outer-tspan {
  //   text-anchor: middle;
  // }
  // .flowchart-label .text-inner-tspan {
  //   text-anchor: start;
  // }

  .node .label {
    text-align: center;
  }
  .node.clickable {
    cursor: pointer;
  }

  .arrowheadPath {
    fill: ${e.arrowheadColor};
  }

  .edgePath .path {
    stroke: ${e.lineColor};
    stroke-width: 2.0px;
  }

  .flowchart-link {
    stroke: ${e.lineColor};
    fill: none;
  }

  .edgeLabel {
    background-color: ${e.edgeLabelBackground};
    /*
     * This is for backward compatibility with existing code that didn't
     * add a \`<p>\` around edge labels.
     *
     * TODO: We should probably remove this in a future release.
     */
    p {
      margin: 0;
      padding: 0;
      display: inline;
    }
    rect {
      opacity: 0.5;
      background-color: ${e.edgeLabelBackground};
      fill: ${e.edgeLabelBackground};
    }
    text-align: center;
  }

  /* For html labels only */
  .labelBkg {
    background-color: ${e.edgeLabelBackground};
  }

  .node .cluster {
    // fill: ${xt(e.mainBkg, 0.5)};
    fill: ${xt(e.clusterBkg, 0.5)};
    stroke: ${xt(e.clusterBorder, 0.2)};
    box-shadow: rgba(50, 50, 93, 0.25) 0px 13px 27px -5px, rgba(0, 0, 0, 0.3) 0px 8px 16px -8px;
    stroke-width: 1px;
  }

  .cluster text {
    fill: ${e.titleColor};
  }

  .cluster span,p {
    color: ${e.titleColor};
  }
  /* .cluster div {
    color: ${e.titleColor};
  } */

  div.mermaidTooltip {
    position: absolute;
    text-align: center;
    max-width: 200px;
    padding: 2px;
    font-family: ${e.fontFamily};
    font-size: 12px;
    background: ${e.tertiaryColor};
    border: 1px solid ${e.border2};
    border-radius: 2px;
    pointer-events: none;
    z-index: 100;
  }

  .flowchartTitleText {
    text-anchor: middle;
    font-size: 18px;
    fill: ${e.textColor};
  }
  ${we()}
`,
        `getStyles`,
      )),
      (Ct = k((e, t, n, r) => {
        t.forEach((t) => {
          wt[t](e, n, r);
        });
      }, `insertMarkers`)),
      (wt = {
        extension: k((e, t, r) => {
          (n.trace(`Making markers for `, r),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, r + `_` + t + `-extensionStart`)
              .attr(`class`, `marker extension ` + t)
              .attr(`refX`, 18)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,7 L18,13 V 1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, r + `_` + t + `-extensionEnd`)
              .attr(`class`, `marker extension ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,1 V 13 L18,7 Z`));
        }, `extension`),
        composition: k((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-compositionStart`)
            .attr(`class`, `marker composition ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-compositionEnd`)
              .attr(`class`, `marker composition ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`));
        }, `composition`),
        aggregation: k((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-aggregationStart`)
            .attr(`class`, `marker aggregation ` + t)
            .attr(`refX`, 18)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-aggregationEnd`)
              .attr(`class`, `marker aggregation ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 18,7 L9,13 L1,7 L9,1 Z`));
        }, `aggregation`),
        dependency: k((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-dependencyStart`)
            .attr(`class`, `marker dependency ` + t)
            .attr(`refX`, 6)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 5,7 L9,13 L1,7 L9,1 Z`),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-dependencyEnd`)
              .attr(`class`, `marker dependency ` + t)
              .attr(`refX`, 13)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 20)
              .attr(`markerHeight`, 28)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 18,7 L9,13 L14,7 L9,1 Z`));
        }, `dependency`),
        lollipop: k((e, t, n) => {
          (e
            .append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-lollipopStart`)
            .attr(`class`, `marker lollipop ` + t)
            .attr(`refX`, 13)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 190)
            .attr(`markerHeight`, 240)
            .attr(`orient`, `auto`)
            .append(`circle`)
            .attr(`stroke`, `black`)
            .attr(`fill`, `transparent`)
            .attr(`cx`, 7)
            .attr(`cy`, 7)
            .attr(`r`, 6),
            e
              .append(`defs`)
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-lollipopEnd`)
              .attr(`class`, `marker lollipop ` + t)
              .attr(`refX`, 1)
              .attr(`refY`, 7)
              .attr(`markerWidth`, 190)
              .attr(`markerHeight`, 240)
              .attr(`orient`, `auto`)
              .append(`circle`)
              .attr(`stroke`, `black`)
              .attr(`fill`, `transparent`)
              .attr(`cx`, 7)
              .attr(`cy`, 7)
              .attr(`r`, 6));
        }, `lollipop`),
        point: k((e, t, n) => {
          (e
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-pointEnd`)
            .attr(`class`, `marker ` + t)
            .attr(`viewBox`, `0 0 10 10`)
            .attr(`refX`, 6)
            .attr(`refY`, 5)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`markerWidth`, 12)
            .attr(`markerHeight`, 12)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 0 0 L 10 5 L 0 10 z`)
            .attr(`class`, `arrowMarkerPath`)
            .style(`stroke-width`, 1)
            .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-pointStart`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 10 10`)
              .attr(`refX`, 4.5)
              .attr(`refY`, 5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 12)
              .attr(`markerHeight`, 12)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 0 5 L 10 10 L 10 0 z`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 1)
              .style(`stroke-dasharray`, `1,0`));
        }, `point`),
        circle: k((e, t, n) => {
          (e
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-circleEnd`)
            .attr(`class`, `marker ` + t)
            .attr(`viewBox`, `0 0 10 10`)
            .attr(`refX`, 11)
            .attr(`refY`, 5)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`markerWidth`, 11)
            .attr(`markerHeight`, 11)
            .attr(`orient`, `auto`)
            .append(`circle`)
            .attr(`cx`, `5`)
            .attr(`cy`, `5`)
            .attr(`r`, `5`)
            .attr(`class`, `arrowMarkerPath`)
            .style(`stroke-width`, 1)
            .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-circleStart`)
              .attr(`class`, `marker ` + t)
              .attr(`viewBox`, `0 0 10 10`)
              .attr(`refX`, -1)
              .attr(`refY`, 5)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 11)
              .attr(`markerHeight`, 11)
              .attr(`orient`, `auto`)
              .append(`circle`)
              .attr(`cx`, `5`)
              .attr(`cy`, `5`)
              .attr(`r`, `5`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 1)
              .style(`stroke-dasharray`, `1,0`));
        }, `circle`),
        cross: k((e, t, n) => {
          (e
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-crossEnd`)
            .attr(`class`, `marker cross ` + t)
            .attr(`viewBox`, `0 0 11 11`)
            .attr(`refX`, 12)
            .attr(`refY`, 5.2)
            .attr(`markerUnits`, `userSpaceOnUse`)
            .attr(`markerWidth`, 11)
            .attr(`markerHeight`, 11)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 1,1 l 9,9 M 10,1 l -9,9`)
            .attr(`class`, `arrowMarkerPath`)
            .style(`stroke-width`, 2)
            .style(`stroke-dasharray`, `1,0`),
            e
              .append(`marker`)
              .attr(`id`, n + `_` + t + `-crossStart`)
              .attr(`class`, `marker cross ` + t)
              .attr(`viewBox`, `0 0 11 11`)
              .attr(`refX`, -1)
              .attr(`refY`, 5.2)
              .attr(`markerUnits`, `userSpaceOnUse`)
              .attr(`markerWidth`, 11)
              .attr(`markerHeight`, 11)
              .attr(`orient`, `auto`)
              .append(`path`)
              .attr(`d`, `M 1,1 l 9,9 M 10,1 l -9,9`)
              .attr(`class`, `arrowMarkerPath`)
              .style(`stroke-width`, 2)
              .style(`stroke-dasharray`, `1,0`));
        }, `cross`),
        barb: k((e, t, n) => {
          e.append(`defs`)
            .append(`marker`)
            .attr(`id`, n + `_` + t + `-barbEnd`)
            .attr(`refX`, 19)
            .attr(`refY`, 7)
            .attr(`markerWidth`, 20)
            .attr(`markerHeight`, 14)
            .attr(`markerUnits`, `strokeWidth`)
            .attr(`orient`, `auto`)
            .append(`path`)
            .attr(`d`, `M 19,7 L9,13 L14,7 L9,1 Z`);
        }, `barb`),
      }),
      (Tt = Ct),
      k(Ke, `calculateBlockPosition`),
      (Et = k((e) => {
        let t = 0,
          r = 0;
        for (let i of e.children) {
          let {
            width: e,
            height: a,
            x: o,
            y: s,
          } = i.size ?? { width: 0, height: 0, x: 0, y: 0 };
          if (
            (n.debug(
              `getMaxChildSize abc95 child:`,
              i.id,
              `width:`,
              e,
              `height:`,
              a,
              `x:`,
              o,
              `y:`,
              s,
              i.type,
            ),
            i.type === `space`)
          )
            continue;
          let c = e / (i.widthInColumns ?? 1);
          (c > t && (t = c), a > r && (r = a));
        }
        return { width: t, height: r };
      }, `getMaxChildSize`)),
      k(P, `setBlockSizes`),
      k(qe, `layoutBlocks`),
      k(Je, `findBounds`),
      k(Ye, `layout`),
      (q = k(async (e, t, n, r = !1, i = !1) => {
        let a = t || ``;
        typeof a == `object` && (a = a[0]);
        let o = M(),
          s = A(o);
        return await xe(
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
      (Dt = k((e, t, n, r, i) => {
        (t.arrowTypeStart && kt(e, `start`, t.arrowTypeStart, n, r, i),
          t.arrowTypeEnd && kt(e, `end`, t.arrowTypeEnd, n, r, i));
      }, `addEdgeMarkers`)),
      (Ot = {
        arrow_cross: `cross`,
        arrow_point: `point`,
        arrow_barb: `barb`,
        arrow_circle: `circle`,
        aggregation: `aggregation`,
        extension: `extension`,
        composition: `composition`,
        dependency: `dependency`,
        lollipop: `lollipop`,
      }),
      (kt = k((e, t, r, i, a, o) => {
        let s = Ot[r];
        if (!s) {
          n.warn(`Unknown arrow type: ${r}`);
          return;
        }
        let c = t === `start` ? `Start` : `End`;
        e.attr(`marker-${t}`, `url(${i}#${a}_${o}-${s}${c})`);
      }, `addEdgeMarker`)),
      (At = {}),
      (J = {}),
      (jt = k(async (e, t) => {
        let n = M(),
          i = A(n),
          a = e.insert(`g`).attr(`class`, `edgeLabel`),
          o = a.insert(`g`).attr(`class`, `label`),
          s = t.labelType === `markdown`,
          c = await xe(
            e,
            t.label,
            {
              style: t.labelStyle,
              useHtmlLabels: i,
              addSvgBackground: s,
              isNode: !1,
              markdown: s,
              width: s ? void 0 : 1 / 0,
            },
            n,
          );
        o.node().appendChild(c);
        let l = c.getBBox(),
          u = l;
        if (i) {
          let e = c.children[0],
            t = r(c);
          ((l = e.getBoundingClientRect()),
            (u = l),
            t.attr(`width`, l.width),
            t.attr(`height`, l.height));
        } else {
          let e = r(c).select(`text`).node();
          e && typeof e.getBBox == `function` && (u = e.getBBox());
        }
        (o.attr(`transform`, N(u, i)),
          (At[t.id] = a),
          (t.width = l.width),
          (t.height = l.height));
        let d;
        if (t.startLabelLeft) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            a = n.insert(`g`).attr(`class`, `inner`),
            o = await q(a, t.startLabelLeft, t.labelStyle);
          d = o;
          let s = o.getBBox();
          if (i) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (a.attr(`transform`, N(s, i)),
            J[t.id] || (J[t.id] = {}),
            (J[t.id].startLeft = n),
            F(d, t.startLabelLeft));
        }
        if (t.startLabelRight) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            a = n.insert(`g`).attr(`class`, `inner`),
            o = await q(a, t.startLabelRight, t.labelStyle);
          d = o;
          let s = o.getBBox();
          if (i) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (a.attr(`transform`, N(s, i)),
            J[t.id] || (J[t.id] = {}),
            (J[t.id].startRight = n),
            F(d, t.startLabelRight));
        }
        if (t.endLabelLeft) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            a = n.insert(`g`).attr(`class`, `inner`),
            o = await q(n, t.endLabelLeft, t.labelStyle);
          d = o;
          let s = o.getBBox();
          if (i) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (a.attr(`transform`, N(s, i)),
            J[t.id] || (J[t.id] = {}),
            (J[t.id].endLeft = n),
            F(d, t.endLabelLeft));
        }
        if (t.endLabelRight) {
          let n = e.insert(`g`).attr(`class`, `edgeTerminals`),
            a = n.insert(`g`).attr(`class`, `inner`),
            o = await q(n, t.endLabelRight, t.labelStyle);
          d = o;
          let s = o.getBBox();
          if (i) {
            let e = o.children[0],
              t = r(o);
            ((s = e.getBoundingClientRect()),
              t.attr(`width`, s.width),
              t.attr(`height`, s.height));
          }
          (a.attr(`transform`, N(s, i)),
            J[t.id] || (J[t.id] = {}),
            (J[t.id].endRight = n),
            F(d, t.endLabelRight));
        }
        return c;
      }, `insertEdgeLabel`)),
      k(F, `setTerminalWidth`),
      (Mt = k((e, t) => {
        n.debug(`Moving label abc88 `, e.id, e.label, At[e.id], t);
        let r = t.updatedPath ? t.updatedPath : t.originalPath,
          i = M(),
          { subGraphTitleTotalMargin: a } = De(i);
        if (e.label) {
          let i = At[e.id],
            o = e.x,
            s = e.y;
          if (r) {
            let i = E.calcLabelPosition(r);
            (n.debug(
              `Moving label ` + e.label + ` from (`,
              o,
              `,`,
              s,
              `) to (`,
              i.x,
              `,`,
              i.y,
              `) abc88`,
            ),
              t.updatedPath && ((o = i.x), (s = i.y)));
          }
          i.attr(`transform`, `translate(${o}, ${s + a / 2})`);
        }
        if (e.startLabelLeft) {
          let t = J[e.id].startLeft,
            n = e.x,
            i = e.y;
          if (r) {
            let t = E.calcTerminalLabelPosition(
              e.arrowTypeStart ? 10 : 0,
              `start_left`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
        if (e.startLabelRight) {
          let t = J[e.id].startRight,
            n = e.x,
            i = e.y;
          if (r) {
            let t = E.calcTerminalLabelPosition(
              e.arrowTypeStart ? 10 : 0,
              `start_right`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
        if (e.endLabelLeft) {
          let t = J[e.id].endLeft,
            n = e.x,
            i = e.y;
          if (r) {
            let t = E.calcTerminalLabelPosition(
              e.arrowTypeEnd ? 10 : 0,
              `end_left`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
        if (e.endLabelRight) {
          let t = J[e.id].endRight,
            n = e.x,
            i = e.y;
          if (r) {
            let t = E.calcTerminalLabelPosition(
              e.arrowTypeEnd ? 10 : 0,
              `end_right`,
              r,
            );
            ((n = t.x), (i = t.y));
          }
          t.attr(`transform`, `translate(${n}, ${i})`);
        }
      }, `positionEdgeLabel`)),
      (Nt = k((e, t) => {
        let n = e.x,
          r = e.y,
          i = Math.abs(t.x - n),
          a = Math.abs(t.y - r),
          o = e.width / 2,
          s = e.height / 2;
        return i >= o || a >= s;
      }, `outsideNode`)),
      (Pt = k((e, t, r) => {
        n.debug(`intersection calc abc89:
  outsidePoint: ${JSON.stringify(t)}
  insidePoint : ${JSON.stringify(r)}
  node        : x:${e.x} y:${e.y} w:${e.width} h:${e.height}`);
        let i = e.x,
          a = e.y,
          o = Math.abs(i - r.x),
          s = e.width / 2,
          c = r.x < t.x ? s - o : s + o,
          l = e.height / 2,
          u = Math.abs(t.y - r.y),
          d = Math.abs(t.x - r.x);
        if (Math.abs(a - t.y) * s > Math.abs(i - t.x) * l) {
          let e = r.y < t.y ? t.y - l - a : a - l - t.y;
          c = (d * e) / u;
          let i = {
            x: r.x < t.x ? r.x + c : r.x - d + c,
            y: r.y < t.y ? r.y + u - e : r.y - u + e,
          };
          return (
            c === 0 && ((i.x = t.x), (i.y = t.y)),
            d === 0 && (i.x = t.x),
            u === 0 && (i.y = t.y),
            n.debug(`abc89 topp/bott calc, Q ${u}, q ${e}, R ${d}, r ${c}`, i),
            i
          );
        }
        {
          c = r.x < t.x ? t.x - s - i : i - s - t.x;
          let e = (u * c) / d,
            a = r.x < t.x ? r.x + d - c : r.x - d + c,
            o = r.y < t.y ? r.y + e : r.y - e;
          return (
            n.debug(`sides calc abc89, Q ${u}, q ${e}, R ${d}, r ${c}`, {
              _x: a,
              _y: o,
            }),
            c === 0 && ((a = t.x), (o = t.y)),
            d === 0 && (a = t.x),
            u === 0 && (o = t.y),
            { x: a, y: o }
          );
        }
      }, `intersection`)),
      (Ft = k((e, t) => {
        n.debug(`abc88 cutPathAtIntersect`, e, t);
        let r = [],
          i = e[0],
          a = !1;
        return (
          e.forEach((e) => {
            if (!Nt(t, e) && !a) {
              let n = Pt(t, i, e),
                o = !1;
              (r.forEach((e) => {
                o ||= e.x === n.x && e.y === n.y;
              }),
                r.some((e) => e.x === n.x && e.y === n.y) || r.push(n),
                (a = !0));
            } else ((i = e), a || r.push(e));
          }),
          r
        );
      }, `cutPathAtIntersect`)),
      (It = k(function (e, t, r, i, s, c, l) {
        let u = r.points;
        n.debug(`abc88 InsertEdge: edge=`, r, `e=`, t);
        let d = !1,
          f = c.node(t.v);
        var p = c.node(t.w);
        (p?.intersect &&
          f?.intersect &&
          ((u = u.slice(1, r.points.length - 1)),
          u.unshift(f.intersect(u[0])),
          u.push(p.intersect(u[u.length - 1]))),
          r.toCluster &&
            (n.debug(`to cluster abc88`, i[r.toCluster]),
            (u = Ft(r.points, i[r.toCluster].node)),
            (d = !0)),
          r.fromCluster &&
            (n.debug(`from cluster abc88`, i[r.fromCluster]),
            (u = Ft(u.reverse(), i[r.fromCluster].node).reverse()),
            (d = !0)));
        let m = u.filter((e) => !Number.isNaN(e.y)),
          h = o;
        r.curve && (s === `graph` || s === `flowchart`) && (h = r.curve);
        let { x: g, y: _ } = Te(r),
          v = a().x(g).y(_).curve(h),
          y;
        switch (r.thickness) {
          case `normal`:
            y = `edge-thickness-normal`;
            break;
          case `thick`:
            y = `edge-thickness-thick`;
            break;
          case `invisible`:
            y = `edge-thickness-thick`;
            break;
          default:
            y = ``;
        }
        switch (r.pattern) {
          case `solid`:
            y += ` edge-pattern-solid`;
            break;
          case `dotted`:
            y += ` edge-pattern-dotted`;
            break;
          case `dashed`:
            y += ` edge-pattern-dashed`;
        }
        let b = e
            .append(`path`)
            .attr(`d`, v(m))
            .attr(`id`, r.id)
            .attr(`class`, ` ` + y + (r.classes ? ` ` + r.classes : ``))
            .attr(`style`, r.style),
          x = ``;
        ((M().flowchart.arrowMarkerAbsolute || M().state.arrowMarkerAbsolute) &&
          (x = de(!0)),
          Dt(b, r, x, l, s));
        let S = {};
        return (d && (S.updatedPath = u), (S.originalPath = r.points), S);
      }, `insertEdge`)),
      (Lt = k((e) => {
        let t = new Set();
        for (let n of e)
          switch (n) {
            case `x`:
              (t.add(`right`), t.add(`left`));
              break;
            case `y`:
              (t.add(`up`), t.add(`down`));
              break;
            default:
              t.add(n);
          }
        return t;
      }, `expandAndDeduplicateDirections`)),
      (Rt = k((e, t, n, r) => {
        let i = Lt(e),
          a = t.height + 2 * n.padding,
          o = a / 2,
          s = r ?? t.width + 2 * o + n.padding,
          c = n.padding / 2;
        return i.has(`right`) && i.has(`left`) && i.has(`up`) && i.has(`down`)
          ? [
              { x: 0, y: 0 },
              { x: o, y: 0 },
              { x: s / 2, y: 2 * c },
              { x: s - o, y: 0 },
              { x: s, y: 0 },
              { x: s, y: -a / 3 },
              { x: s + 2 * c, y: -a / 2 },
              { x: s, y: (-2 * a) / 3 },
              { x: s, y: -a },
              { x: s - o, y: -a },
              { x: s / 2, y: -a - 2 * c },
              { x: o, y: -a },
              { x: 0, y: -a },
              { x: 0, y: (-2 * a) / 3 },
              { x: -2 * c, y: -a / 2 },
              { x: 0, y: -a / 3 },
            ]
          : i.has(`right`) && i.has(`left`) && i.has(`up`)
            ? [
                { x: o, y: 0 },
                { x: s - o, y: 0 },
                { x: s, y: -a / 2 },
                { x: s - o, y: -a },
                { x: o, y: -a },
                { x: 0, y: -a / 2 },
              ]
            : i.has(`right`) && i.has(`left`) && i.has(`down`)
              ? [
                  { x: 0, y: 0 },
                  { x: o, y: -a },
                  { x: s - o, y: -a },
                  { x: s, y: 0 },
                ]
              : i.has(`right`) && i.has(`up`) && i.has(`down`)
                ? [
                    { x: 0, y: 0 },
                    { x: s, y: -o },
                    { x: s, y: -a + o },
                    { x: 0, y: -a },
                  ]
                : i.has(`left`) && i.has(`up`) && i.has(`down`)
                  ? [
                      { x: s, y: 0 },
                      { x: 0, y: -o },
                      { x: 0, y: -a + o },
                      { x: s, y: -a },
                    ]
                  : i.has(`right`) && i.has(`left`)
                    ? [
                        { x: o, y: 0 },
                        { x: o, y: -c },
                        { x: s - o, y: -c },
                        { x: s - o, y: 0 },
                        { x: s, y: -a / 2 },
                        { x: s - o, y: -a },
                        { x: s - o, y: -a + c },
                        { x: o, y: -a + c },
                        { x: o, y: -a },
                        { x: 0, y: -a / 2 },
                      ]
                    : i.has(`up`) && i.has(`down`)
                      ? [
                          { x: s / 2, y: 0 },
                          { x: 0, y: -c },
                          { x: o, y: -c },
                          { x: o, y: -a + c },
                          { x: 0, y: -a + c },
                          { x: s / 2, y: -a },
                          { x: s, y: -a + c },
                          { x: s - o, y: -a + c },
                          { x: s - o, y: -c },
                          { x: s, y: -c },
                        ]
                      : i.has(`right`) && i.has(`up`)
                        ? [
                            { x: 0, y: 0 },
                            { x: s, y: -o },
                            { x: 0, y: -a },
                          ]
                        : i.has(`right`) && i.has(`down`)
                          ? [
                              { x: 0, y: 0 },
                              { x: s, y: 0 },
                              { x: 0, y: -a },
                            ]
                          : i.has(`left`) && i.has(`up`)
                            ? [
                                { x: s, y: 0 },
                                { x: 0, y: -o },
                                { x: s, y: -a },
                              ]
                            : i.has(`left`) && i.has(`down`)
                              ? [
                                  { x: s, y: 0 },
                                  { x: 0, y: 0 },
                                  { x: s, y: -a },
                                ]
                              : i.has(`right`)
                                ? [
                                    { x: o, y: -c },
                                    { x: o, y: -c },
                                    { x: s - o, y: -c },
                                    { x: s - o, y: 0 },
                                    { x: s, y: -a / 2 },
                                    { x: s - o, y: -a },
                                    { x: s - o, y: -a + c },
                                    { x: o, y: -a + c },
                                    { x: o, y: -a + c },
                                  ]
                                : i.has(`left`)
                                  ? [
                                      { x: o, y: 0 },
                                      { x: o, y: -c },
                                      { x: s - o, y: -c },
                                      { x: s - o, y: -a + c },
                                      { x: o, y: -a + c },
                                      { x: o, y: -a },
                                      { x: 0, y: -a / 2 },
                                    ]
                                  : i.has(`up`)
                                    ? [
                                        { x: o, y: -c },
                                        { x: o, y: -a + c },
                                        { x: 0, y: -a + c },
                                        { x: s / 2, y: -a },
                                        { x: s, y: -a + c },
                                        { x: s - o, y: -a + c },
                                        { x: s - o, y: -c },
                                      ]
                                    : i.has(`down`)
                                      ? [
                                          { x: s / 2, y: 0 },
                                          { x: 0, y: -c },
                                          { x: o, y: -c },
                                          { x: o, y: -a + c },
                                          { x: s - o, y: -a + c },
                                          { x: s - o, y: -c },
                                          { x: s, y: -c },
                                        ]
                                      : [{ x: 0, y: 0 }];
      }, `getArrowPoints`)),
      k(Xe, `intersectNode`),
      (zt = Xe),
      k(Ze, `intersectEllipse`),
      (Bt = Ze),
      k(Qe, `intersectCircle`),
      (Vt = Qe),
      k($e, `intersectLine`),
      k(et, `sameSign`),
      (Ht = $e),
      (Ut = tt),
      k(tt, `intersectPolygon`),
      (Y = {
        node: zt,
        circle: Vt,
        ellipse: Bt,
        polygon: Ut,
        rect: k((e, t) => {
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
        }, `intersectRect`),
      }),
      (X = k(async (e, t, n, i) => {
        let a = M(),
          o,
          s = t.useHtmlLabels || A(a);
        o = n || `node default`;
        let c = e
            .insert(`g`)
            .attr(`class`, o)
            .attr(`id`, t.domId || t.id),
          l = c.insert(`g`).attr(`class`, `label`).attr(`style`, t.labelStyle),
          u;
        u =
          t.labelText === void 0
            ? ``
            : typeof t.labelText == `string`
              ? t.labelText
              : t.labelText[0];
        let d;
        d =
          t.labelType === `markdown`
            ? xe(
                l,
                ue(D(u), a),
                {
                  useHtmlLabels: s,
                  width: t.width || a.flowchart.wrappingWidth,
                  classes: `markdown-node-label`,
                },
                a,
              )
            : await q(l, ue(D(u), a), t.labelStyle, !1, i);
        let f = d.getBBox(),
          p = t.padding / 2;
        if (A(a)) {
          let e = d.children[0],
            t = r(d);
          (await ke(e, u),
            (f = e.getBoundingClientRect()),
            t.attr(`width`, f.width),
            t.attr(`height`, f.height));
        }
        return (
          s
            ? l.attr(
                `transform`,
                `translate(` + -f.width / 2 + `, ` + -f.height / 2 + `)`,
              )
            : l.attr(`transform`, `translate(0, ` + -f.height / 2 + `)`),
          t.centerLabel &&
            l.attr(
              `transform`,
              `translate(` + -f.width / 2 + `, ` + -f.height / 2 + `)`,
            ),
          l.insert(`rect`, `:first-child`),
          { shapeSvg: c, bbox: f, halfPadding: p, label: l }
        );
      }, `labelHelper`)),
      (Z = k((e, t) => {
        let n = t.node().getBBox();
        ((e.width = n.width), (e.height = n.height));
      }, `updateNodeBounds`)),
      k(I, `insertPolygonShape`),
      (Wt = k(async (e, t) => {
        t.useHtmlLabels || A(M()) || (t.centerLabel = !0);
        let {
          shapeSvg: r,
          bbox: i,
          halfPadding: a,
        } = await X(e, t, `node ` + t.classes, !0);
        n.info(`Classes = `, t.classes);
        let o = r.insert(`rect`, `:first-child`);
        return (
          o
            .attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`x`, -i.width / 2 - a)
            .attr(`y`, -i.height / 2 - a)
            .attr(`width`, i.width + t.padding)
            .attr(`height`, i.height + t.padding),
          Z(t, o),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          r
        );
      }, `note`)),
      (Gt = k((e) => (e ? ` ` + e : ``), `formatClass`)),
      (Q = k(
        (e, t) => `${t || `node default`}${Gt(e.classes)} ${Gt(e.class)}`,
        `getClassesFromNode`,
      )),
      (Kt = k(async (e, t) => {
        let { shapeSvg: r, bbox: i } = await X(e, t, Q(t, void 0), !0),
          a = i.width + t.padding + (i.height + t.padding),
          o = [
            { x: a / 2, y: 0 },
            { x: a, y: -a / 2 },
            { x: a / 2, y: -a },
            { x: 0, y: -a / 2 },
          ];
        n.info(`Question main (Circle)`);
        let s = I(r, a, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return (n.warn(`Intersect called`), Y.polygon(t, o, e));
          }),
          r
        );
      }, `question`)),
      (qt = k((e, t) => {
        let n = e
          .insert(`g`)
          .attr(`class`, `node default`)
          .attr(`id`, t.domId || t.id);
        return (
          n
            .insert(`polygon`, `:first-child`)
            .attr(
              `points`,
              [
                { x: 0, y: 14 },
                { x: 14, y: 0 },
                { x: 0, y: -14 },
                { x: -14, y: 0 },
              ]
                .map(function (e) {
                  return e.x + `,` + e.y;
                })
                .join(` `),
            )
            .attr(`class`, `state-start`)
            .attr(`r`, 7)
            .attr(`width`, 28)
            .attr(`height`, 28),
          (t.width = 28),
          (t.height = 28),
          (t.intersect = function (e) {
            return Y.circle(t, 14, e);
          }),
          n
        );
      }, `choice`)),
      (Jt = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = t.positioned ? t.height : r.height + t.padding,
          a = i / 4,
          o = t.positioned ? t.width : r.width + 2 * a + t.padding,
          s = [
            { x: a, y: 0 },
            { x: o - a, y: 0 },
            { x: o, y: -i / 2 },
            { x: o - a, y: -i },
            { x: a, y: -i },
            { x: 0, y: -i / 2 },
          ],
          c = I(n, o, i, s);
        return (
          c.attr(`style`, t.style),
          Z(t, c),
          (t.intersect = function (e) {
            return Y.polygon(t, s, e);
          }),
          n
        );
      }, `hexagon`)),
      (Yt = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, void 0, !0),
          i = r.height + 2 * t.padding,
          a = i / 2,
          o = r.width + 2 * a + t.padding,
          s =
            t.positioned && (t.widthInColumns ?? 1) > 1 && t.width > o
              ? t.width
              : o,
          c = Rt(t.directions, r, t, s),
          l = I(n, s, i, c);
        return (
          l.attr(`style`, t.style),
          Z(t, l),
          (t.intersect = function (e) {
            return Y.polygon(t, c, e);
          }),
          n
        );
      }, `block_arrow`)),
      (Xt = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: -a / 2, y: 0 },
            { x: i, y: 0 },
            { x: i, y: -a },
            { x: -a / 2, y: -a },
            { x: 0, y: -a / 2 },
          ];
        return (
          I(n, i, a, o).attr(`style`, t.style),
          (t.width = i + a),
          (t.height = a),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `rect_left_inv_arrow`)),
      (Zt = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: (-2 * a) / 6, y: 0 },
            { x: i - a / 6, y: 0 },
            { x: i + (2 * a) / 6, y: -a },
            { x: a / 6, y: -a },
          ],
          s = I(n, i, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `lean_right`)),
      (Qt = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: (2 * a) / 6, y: 0 },
            { x: i + a / 6, y: 0 },
            { x: i - (2 * a) / 6, y: -a },
            { x: -a / 6, y: -a },
          ],
          s = I(n, i, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `lean_left`)),
      ($t = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: (-2 * a) / 6, y: 0 },
            { x: i + (2 * a) / 6, y: 0 },
            { x: i - a / 6, y: -a },
            { x: a / 6, y: -a },
          ],
          s = I(n, i, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `trapezoid`)),
      (en = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: a / 6, y: 0 },
            { x: i - a / 6, y: 0 },
            { x: i + (2 * a) / 6, y: -a },
            { x: (-2 * a) / 6, y: -a },
          ],
          s = I(n, i, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `inv_trapezoid`)),
      (tn = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: 0, y: 0 },
            { x: i + a / 2, y: 0 },
            { x: i, y: -a / 2 },
            { x: i + a / 2, y: -a },
            { x: 0, y: -a },
          ],
          s = I(n, i, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `rect_right_inv_arrow`)),
      (nn = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = i / 2,
          o = a / (2.5 + i / 50),
          s = r.height + o + t.padding,
          c =
            `M 0,` +
            o +
            ` a ` +
            a +
            `,` +
            o +
            ` 0,0,0 ` +
            i +
            ` 0 a ` +
            a +
            `,` +
            o +
            ` 0,0,0 ` +
            -i +
            ` 0 l 0,` +
            s +
            ` a ` +
            a +
            `,` +
            o +
            ` 0,0,0 ` +
            i +
            ` 0 l 0,` +
            -s;
        return (
          Z(
            t,
            n
              .attr(`label-offset-y`, o)
              .insert(`path`, `:first-child`)
              .attr(`style`, t.style)
              .attr(`d`, c)
              .attr(
                `transform`,
                `translate(` + -i / 2 + `,` + -(s / 2 + o) + `)`,
              ),
          ),
          (t.intersect = function (e) {
            let n = Y.rect(t, e),
              r = n.x - t.x;
            if (
              a != 0 &&
              (Math.abs(r) < t.width / 2 ||
                (Math.abs(r) == t.width / 2 &&
                  Math.abs(n.y - t.y) > t.height / 2 - o))
            ) {
              let i = o * o * (1 - (r * r) / (a * a));
              (i != 0 && (i = Math.sqrt(i)),
                (i = o - i),
                e.y - t.y > 0 && (i = -i),
                (n.y += i));
            }
            return n;
          }),
          n
        );
      }, `cylinder`)),
      (rn = k(async (e, t) => {
        let {
            shapeSvg: r,
            bbox: i,
            halfPadding: a,
          } = await X(e, t, `node ` + t.classes + ` ` + t.class, !0),
          o = r.insert(`rect`, `:first-child`),
          s = t.positioned ? t.width : i.width + t.padding,
          c = t.positioned ? t.height : i.height + t.padding,
          l = t.positioned ? -s / 2 : -i.width / 2 - a,
          u = t.positioned ? -c / 2 : -i.height / 2 - a;
        if (
          (o
            .attr(`class`, `basic label-container`)
            .attr(`style`, t.style)
            .attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`x`, l)
            .attr(`y`, u)
            .attr(`width`, s)
            .attr(`height`, c),
          t.props)
        ) {
          let e = new Set(Object.keys(t.props));
          (t.props.borders &&
            (L(o, t.props.borders, s, c), e.delete(`borders`)),
            e.forEach((e) => {
              n.warn(`Unknown node property ${e}`);
            }));
        }
        return (
          Z(t, o),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          r
        );
      }, `rect`)),
      (an = k(async (e, t) => {
        let {
            shapeSvg: r,
            bbox: i,
            halfPadding: a,
          } = await X(e, t, `node ` + t.classes, !0),
          o = r.insert(`rect`, `:first-child`),
          s = t.positioned ? t.width : i.width + t.padding,
          c = t.positioned ? t.height : i.height + t.padding,
          l = t.positioned ? -s / 2 : -i.width / 2 - a,
          u = t.positioned ? -c / 2 : -i.height / 2 - a;
        if (
          (o
            .attr(`class`, `basic cluster composite label-container`)
            .attr(`style`, t.style)
            .attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`x`, l)
            .attr(`y`, u)
            .attr(`width`, s)
            .attr(`height`, c),
          t.props)
        ) {
          let e = new Set(Object.keys(t.props));
          (t.props.borders &&
            (L(o, t.props.borders, s, c), e.delete(`borders`)),
            e.forEach((e) => {
              n.warn(`Unknown node property ${e}`);
            }));
        }
        return (
          Z(t, o),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          r
        );
      }, `composite`)),
      (on = k(async (e, t) => {
        let { shapeSvg: r } = await X(e, t, `label`, !0);
        n.trace(`Classes = `, t.class);
        let i = r.insert(`rect`, `:first-child`);
        if (
          (i.attr(`width`, 0).attr(`height`, 0),
          r.attr(`class`, `label edgeLabel`),
          t.props)
        ) {
          let e = new Set(Object.keys(t.props));
          (t.props.borders &&
            (L(i, t.props.borders, 0, 0), e.delete(`borders`)),
            e.forEach((e) => {
              n.warn(`Unknown node property ${e}`);
            }));
        }
        return (
          Z(t, i),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          r
        );
      }, `labelRect`)),
      k(L, `applyNodePropertyBorders`),
      (sn = k(async (e, t) => {
        let i;
        i = t.classes ? `node ` + t.classes : `node default`;
        let a = e
            .insert(`g`)
            .attr(`class`, i)
            .attr(`id`, t.domId || t.id),
          o = a.insert(`rect`, `:first-child`),
          s = a.insert(`line`),
          c = a.insert(`g`).attr(`class`, `label`),
          l = t.labelText.flat ? t.labelText.flat() : t.labelText,
          u = ``;
        ((u = typeof l == `object` ? l[0] : l),
          n.info(`Label text abc79`, u, l, typeof l == `object`));
        let d = await q(c, u, t.labelStyle, !0, !0),
          f = { width: 0, height: 0 };
        if (A(M())) {
          let e = d.children[0],
            t = r(d);
          ((f = e.getBoundingClientRect()),
            t.attr(`width`, f.width),
            t.attr(`height`, f.height));
        }
        n.info(`Text 2`, l);
        let p = l.slice(1, l.length),
          m = d.getBBox(),
          h = await q(c, p.join ? p.join(`<br/>`) : p, t.labelStyle, !0, !0);
        if (A(M())) {
          let e = h.children[0],
            t = r(h);
          ((f = e.getBoundingClientRect()),
            t.attr(`width`, f.width),
            t.attr(`height`, f.height));
        }
        let g = t.padding / 2;
        return (
          r(h).attr(
            `transform`,
            `translate( ` +
              (f.width > m.width ? 0 : (m.width - f.width) / 2) +
              `, ` +
              (m.height + g + 5) +
              `)`,
          ),
          r(d).attr(
            `transform`,
            `translate( ` +
              (f.width < m.width ? 0 : -(m.width - f.width) / 2) +
              `, 0)`,
          ),
          (f = c.node().getBBox()),
          c.attr(
            `transform`,
            `translate(` + -f.width / 2 + `, ` + (-f.height / 2 - g + 3) + `)`,
          ),
          o
            .attr(`class`, `outer title-state`)
            .attr(`x`, -f.width / 2 - g)
            .attr(`y`, -f.height / 2 - g)
            .attr(`width`, f.width + t.padding)
            .attr(`height`, f.height + t.padding),
          s
            .attr(`class`, `divider`)
            .attr(`x1`, -f.width / 2 - g)
            .attr(`x2`, f.width / 2 + g)
            .attr(`y1`, -f.height / 2 - g + m.height + g)
            .attr(`y2`, -f.height / 2 - g + m.height + g),
          Z(t, o),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          a
        );
      }, `rectWithTitle`)),
      (cn = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.height + t.padding,
          a = r.width + i / 4 + t.padding;
        return (
          Z(
            t,
            n
              .insert(`rect`, `:first-child`)
              .attr(`style`, t.style)
              .attr(`rx`, i / 2)
              .attr(`ry`, i / 2)
              .attr(`x`, -a / 2)
              .attr(`y`, -i / 2)
              .attr(`width`, a)
              .attr(`height`, i),
          ),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          n
        );
      }, `stadium`)),
      (ln = k(async (e, t) => {
        let {
            shapeSvg: r,
            bbox: i,
            halfPadding: a,
          } = await X(e, t, Q(t, void 0), !0),
          o = r.insert(`circle`, `:first-child`);
        return (
          o
            .attr(`style`, t.style)
            .attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`r`, i.width / 2 + a)
            .attr(`width`, i.width + t.padding)
            .attr(`height`, i.height + t.padding),
          n.info(`Circle main`),
          Z(t, o),
          (t.intersect = function (e) {
            return (
              n.info(`Circle intersect`, t, i.width / 2 + a, e),
              Y.circle(t, i.width / 2 + a, e)
            );
          }),
          r
        );
      }, `circle`)),
      (un = k(async (e, t) => {
        let {
            shapeSvg: r,
            bbox: i,
            halfPadding: a,
          } = await X(e, t, Q(t, void 0), !0),
          o = r.insert(`g`, `:first-child`),
          s = o.insert(`circle`),
          c = o.insert(`circle`);
        return (
          o.attr(`class`, t.class),
          s
            .attr(`style`, t.style)
            .attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`r`, i.width / 2 + a + 5)
            .attr(`width`, i.width + t.padding + 10)
            .attr(`height`, i.height + t.padding + 10),
          c
            .attr(`style`, t.style)
            .attr(`rx`, t.rx)
            .attr(`ry`, t.ry)
            .attr(`r`, i.width / 2 + a)
            .attr(`width`, i.width + t.padding)
            .attr(`height`, i.height + t.padding),
          n.info(`DoubleCircle main`),
          Z(t, s),
          (t.intersect = function (e) {
            return (
              n.info(`DoubleCircle intersect`, t, i.width / 2 + a + 5, e),
              Y.circle(t, i.width / 2 + a + 5, e)
            );
          }),
          r
        );
      }, `doublecircle`)),
      (dn = k(async (e, t) => {
        let { shapeSvg: n, bbox: r } = await X(e, t, Q(t, void 0), !0),
          i = r.width + t.padding,
          a = r.height + t.padding,
          o = [
            { x: 0, y: 0 },
            { x: i, y: 0 },
            { x: i, y: -a },
            { x: 0, y: -a },
            { x: 0, y: 0 },
            { x: -8, y: 0 },
            { x: i + 8, y: 0 },
            { x: i + 8, y: -a },
            { x: -8, y: -a },
            { x: -8, y: 0 },
          ],
          s = I(n, i, a, o);
        return (
          s.attr(`style`, t.style),
          Z(t, s),
          (t.intersect = function (e) {
            return Y.polygon(t, o, e);
          }),
          n
        );
      }, `subroutine`)),
      (fn = k((e, t) => {
        let n = e
            .insert(`g`)
            .attr(`class`, `node default`)
            .attr(`id`, t.domId || t.id),
          r = n.insert(`circle`, `:first-child`);
        return (
          r
            .attr(`class`, `state-start`)
            .attr(`r`, 7)
            .attr(`width`, 14)
            .attr(`height`, 14),
          Z(t, r),
          (t.intersect = function (e) {
            return Y.circle(t, 7, e);
          }),
          n
        );
      }, `start`)),
      (pn = k((e, t, n) => {
        let r = e
            .insert(`g`)
            .attr(`class`, `node default`)
            .attr(`id`, t.domId || t.id),
          i = 70,
          a = 10;
        return (
          n === `LR` && ((i = 10), (a = 70)),
          Z(
            t,
            r
              .append(`rect`)
              .attr(`x`, (-1 * i) / 2)
              .attr(`y`, (-1 * a) / 2)
              .attr(`width`, i)
              .attr(`height`, a)
              .attr(`class`, `fork-join`),
          ),
          (t.height += t.padding / 2),
          (t.width += t.padding / 2),
          (t.intersect = function (e) {
            return Y.rect(t, e);
          }),
          r
        );
      }, `forkJoin`)),
      (mn = {
        rhombus: Kt,
        composite: an,
        question: Kt,
        rect: rn,
        labelRect: on,
        rectWithTitle: sn,
        choice: qt,
        circle: ln,
        doublecircle: un,
        stadium: cn,
        hexagon: Jt,
        block_arrow: Yt,
        rect_left_inv_arrow: Xt,
        lean_right: Zt,
        lean_left: Qt,
        trapezoid: $t,
        inv_trapezoid: en,
        rect_right_inv_arrow: tn,
        cylinder: nn,
        start: fn,
        end: k((e, t) => {
          let n = e
              .insert(`g`)
              .attr(`class`, `node default`)
              .attr(`id`, t.domId || t.id),
            r = n.insert(`circle`, `:first-child`),
            i = n.insert(`circle`, `:first-child`);
          return (
            i
              .attr(`class`, `state-start`)
              .attr(`r`, 7)
              .attr(`width`, 14)
              .attr(`height`, 14),
            r
              .attr(`class`, `state-end`)
              .attr(`r`, 5)
              .attr(`width`, 10)
              .attr(`height`, 10),
            Z(t, i),
            (t.intersect = function (e) {
              return Y.circle(t, 7, e);
            }),
            n
          );
        }, `end`),
        note: Wt,
        subroutine: dn,
        fork: pn,
        join: pn,
        class_box: k(async (e, t) => {
          let n = t.padding / 2,
            i;
          i = t.classes ? `node ` + t.classes : `node default`;
          let a = e
              .insert(`g`)
              .attr(`class`, i)
              .attr(`id`, t.domId || t.id),
            o = a.insert(`rect`, `:first-child`),
            s = a.insert(`line`),
            c = a.insert(`line`),
            l = 0,
            u = 4,
            d = a.insert(`g`).attr(`class`, `label`),
            f = 0,
            p = t.classData.annotations?.[0],
            m = await q(
              d,
              t.classData.annotations[0]
                ? `«` + t.classData.annotations[0] + `»`
                : ``,
              t.labelStyle,
              !0,
              !0,
            ),
            h = m.getBBox();
          if (A(M())) {
            let e = m.children[0],
              t = r(m);
            ((h = e.getBoundingClientRect()),
              t.attr(`width`, h.width),
              t.attr(`height`, h.height));
          }
          t.classData.annotations[0] && ((u += h.height + 4), (l += h.width));
          let g = t.classData.label;
          t.classData.type !== void 0 &&
            t.classData.type !== `` &&
            (A(M())
              ? (g += `&lt;` + t.classData.type + `&gt;`)
              : (g += `<` + t.classData.type + `>`));
          let _ = await q(d, g, t.labelStyle, !0, !0);
          r(_).attr(`class`, `classTitle`);
          let v = _.getBBox();
          if (A(M())) {
            let e = _.children[0],
              t = r(_);
            ((v = e.getBoundingClientRect()),
              t.attr(`width`, v.width),
              t.attr(`height`, v.height));
          }
          ((u += v.height + 4), v.width > l && (l = v.width));
          let y = [];
          (t.classData.members.forEach(async (e) => {
            let n = e.getDisplayDetails(),
              i = n.displayText;
            A(M()) && (i = i.replace(/</g, `&lt;`).replace(/>/g, `&gt;`));
            let a = await q(
                d,
                i,
                n.cssStyle ? n.cssStyle : t.labelStyle,
                !0,
                !0,
              ),
              o = a.getBBox();
            if (A(M())) {
              let e = a.children[0],
                t = r(a);
              ((o = e.getBoundingClientRect()),
                t.attr(`width`, o.width),
                t.attr(`height`, o.height));
            }
            (o.width > l && (l = o.width), (u += o.height + 4), y.push(a));
          }),
            (u += 8));
          let b = [];
          if (
            (t.classData.methods.forEach(async (e) => {
              let n = e.getDisplayDetails(),
                i = n.displayText;
              A(M()) && (i = i.replace(/</g, `&lt;`).replace(/>/g, `&gt;`));
              let a = await q(
                  d,
                  i,
                  n.cssStyle ? n.cssStyle : t.labelStyle,
                  !0,
                  !0,
                ),
                o = a.getBBox();
              if (A(M())) {
                let e = a.children[0],
                  t = r(a);
                ((o = e.getBoundingClientRect()),
                  t.attr(`width`, o.width),
                  t.attr(`height`, o.height));
              }
              (o.width > l && (l = o.width), (u += o.height + 4), b.push(a));
            }),
            (u += 8),
            p)
          ) {
            let e = (l - h.width) / 2;
            (r(m).attr(
              `transform`,
              `translate( ` + ((-1 * l) / 2 + e) + `, ` + (-1 * u) / 2 + `)`,
            ),
              (f = h.height + 4));
          }
          let x = (l - v.width) / 2;
          return (
            r(_).attr(
              `transform`,
              `translate( ` +
                ((-1 * l) / 2 + x) +
                `, ` +
                ((-1 * u) / 2 + f) +
                `)`,
            ),
            (f += v.height + 4),
            s
              .attr(`class`, `divider`)
              .attr(`x1`, -l / 2 - n)
              .attr(`x2`, l / 2 + n)
              .attr(`y1`, -u / 2 - n + 8 + f)
              .attr(`y2`, -u / 2 - n + 8 + f),
            (f += 8),
            y.forEach((e) => {
              r(e).attr(
                `transform`,
                `translate( ` + -l / 2 + `, ` + ((-1 * u) / 2 + f + 4) + `)`,
              );
              let t = e?.getBBox();
              f += (t?.height ?? 0) + 4;
            }),
            (f += 8),
            c
              .attr(`class`, `divider`)
              .attr(`x1`, -l / 2 - n)
              .attr(`x2`, l / 2 + n)
              .attr(`y1`, -u / 2 - n + 8 + f)
              .attr(`y2`, -u / 2 - n + 8 + f),
            (f += 8),
            b.forEach((e) => {
              r(e).attr(
                `transform`,
                `translate( ` + -l / 2 + `, ` + ((-1 * u) / 2 + f) + `)`,
              );
              let t = e?.getBBox();
              f += (t?.height ?? 0) + 4;
            }),
            o
              .attr(`style`, t.style)
              .attr(`class`, `outer title-state`)
              .attr(`x`, -l / 2 - n)
              .attr(`y`, -(u / 2) - n)
              .attr(`width`, l + t.padding)
              .attr(`height`, u + t.padding),
            Z(t, o),
            (t.intersect = function (e) {
              return Y.rect(t, e);
            }),
            a
          );
        }, `class_box`),
      }),
      ($ = {}),
      (hn = k(async (e, t, n) => {
        let r, i;
        if (t.link) {
          let a;
          (M().securityLevel === `sandbox`
            ? (a = `_top`)
            : t.linkTarget && (a = t.linkTarget || `_blank`),
            (r = e
              .insert(`svg:a`)
              .attr(`xlink:href`, t.link)
              .attr(`target`, a)),
            (i = await mn[t.shape](r, t, n)));
        } else ((i = await mn[t.shape](e, t, n)), (r = i));
        return (
          t.tooltip && i.attr(`title`, t.tooltip),
          t.class && i.attr(`class`, `node default ` + t.class),
          ($[t.id] = r),
          t.haveCallback &&
            $[t.id].attr(`class`, $[t.id].attr(`class`) + ` clickable`),
          r
        );
      }, `insertNode`)),
      (gn = k((e) => {
        let t = $[e.id];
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
      }, `positionNode`)),
      k(nt, `getNodeFromBlock`),
      k(rt, `calculateBlockSize`),
      k(it, `insertBlockPositioned`),
      k(R, `performOperations`),
      k(at, `calculateBlockSizes`),
      k(ot, `insertBlocks`),
      k(st, `insertEdges`),
      (_n = {
        parser: ct,
        db: bt,
        renderer: {
          draw: k(async function (e, t, i, a) {
            let { securityLevel: o, block: s } = j(),
              c = a.db;
            c.setDiagramId(t);
            let l;
            o === `sandbox` && (l = r(`#i` + t));
            let u = r(
                o === `sandbox` ? l.nodes()[0].contentDocument.body : `body`,
              ),
              d = o === `sandbox` ? u.select(`[id="${t}"]`) : r(`[id="${t}"]`);
            Tt(d, [`point`, `circle`, `cross`], a.type, t);
            let f = c.getBlocks(),
              p = c.getBlocksFlat(),
              m = c.getEdges(),
              h = d.insert(`g`).attr(`class`, `block`);
            await at(h, f, c);
            let g = Ye(c);
            if ((await ot(h, f, c), await st(h, m, p, c, t), g)) {
              let e = g,
                t = Math.max(1, Math.round(0.125 * (e.width / e.height))),
                r = e.height + t + 10,
                i = e.width + 10,
                { useMaxWidth: a } = s;
              (pe(d, r, i, !!a),
                n.debug(`Here Bounds`, g, e),
                d.attr(
                  `viewBox`,
                  `${e.x - 5} ${e.y - 5} ${e.width + 10} ${e.height + 10}`,
                ));
            }
          }, `draw`),
          getClasses: k(function (e, t) {
            return t.db.getClasses();
          }, `getClasses`),
        },
        styles: St,
      }));
  }))();
}
vn();
export { _n as diagram };
//# sourceMappingURL=blockDiagram-677ZJIJ3-2f7a51a4d7e7.js.map
