const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./sizeCapture-X5ZJPWSS-e07f13f62d02.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./chunk-Y2CYZVJY-24cce454fd91.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./chunk-X3CZISLH-b6bb06b2b957.js";
import { _ as a, d as o } from "./chunk-ICXQ74PX-2ec87746cbe8.js";
import { a as s, n as c } from "./chunk-RYQCIY6F-291a8f0cf0de.js";
import { n as l, r as u } from "./chunk-Y2CYZVJY-24cce454fd91.js";
import { b as d, j as f, x as p } from "./chunk-WYO6CB5R-403bc397be3c.js";
import { n as m } from "./chunk-HOUHSVGY-299a8dc88297.js";
import { r as h } from "./chunk-Q4XR5HBZ-83f39cb6da41.js";
import { i as g, r as _ } from "./chunk-7BUUIJ7U-e96b99f62157.js";
import { n as v, r as y } from "./chunk-OGEWGWER-f5d2871a29ec.js";
import { n as b, t as x } from "./graphlib-29dd066428e4.js";
import { n as S } from "./chunk-C7G6YPKG-7a25e25c572e.js";
import {
  a as C,
  i as w,
  l as T,
  n as E,
  o as D,
  t as O,
} from "./chunk-ZGVPDNZ5-e86d85444116.js";
import {
  a as k,
  c as A,
  i as j,
  n as ee,
  o as te,
  r as M,
  t as ne,
} from "./chunk-52WLFC77-7a6e21d81a94.js";
async function re(e, t) {
  let r = new b({ multigraph: !0, compound: !0 }),
    i = [...t.edges],
    a = p(),
    o = e.insert(`g`).attr(`class`, `root`),
    s = o.insert(`g`).attr(`class`, `clusters`),
    c = o.insert(`g`).attr(`class`, `edges edgePath`),
    l = o.insert(`g`).attr(`class`, `edgeLabels`),
    u = o.insert(`g`).attr(`class`, `nodes`),
    d = new Map(),
    f = e.node() != null;
  await Promise.all(
    t.nodes.map(async (e) => {
      if (e.isGroup) r.setNode(e.id, { ...e });
      else {
        if (f) {
          let t = await D(u, e, { config: a, dir: e.dir }),
            n = t.node()?.getBBox() ?? { width: 0, height: 0 };
          (d.set(e.id, t), (e.width = n.width), (e.height = n.height));
        }
        r.setNode(e.id, { ...e });
      }
    }),
  );
  for (let e of i)
    (r.setEdge(e.start, e.end, { ...e }, e.id),
      t.edges.some((t) => t.id === e.id) || t.edges.push(e));
  if (globalThis.mermaidCaptureSizes) {
    let { captureNodeSizes: r } = await n(
      async () => {
        let { captureNodeSizes: e } = await import(
          `./sizeCapture-X5ZJPWSS-e07f13f62d02.js`
        );
        return { captureNodeSizes: e };
      },
      __vite__mapDeps([0, 1, 2]),
      import.meta.url,
    );
    r(e, t);
  }
  return {
    graph: r,
    groups: {
      clusters: s,
      edgePaths: c,
      edgeLabels: l,
      nodes: u,
      rootGroups: o,
    },
    nodeElements: d,
  };
}
function ie(e) {
  let t = [];
  for (let n = 0; n < e.length - 1; n++) t.push({ a: e[n], b: e[n + 1] });
  return t;
}
function N(e, t, n, r) {
  let i = t.x - e.x,
    a = t.y - e.y,
    o = r.x - n.x,
    s = r.y - n.y,
    c = i * s - a * o;
  if (c === 0) return null;
  let l = n.x - e.x,
    u = n.y - e.y,
    d = (l * s - u * o) / c,
    f = (l * a - u * i) / c;
  return d <= dr || d >= 1 - dr || f <= dr || f >= 1 - dr
    ? null
    : { point: { x: e.x + d * i, y: e.y + d * a }, tA: d, tB: f };
}
function ae(e) {
  return Math.abs(e.b.x - e.a.x) >= Math.abs(e.b.y - e.a.y);
}
function oe(e) {
  let t = [];
  for (let n = 0; n < e.length; n++) {
    let r = e[n],
      i = ie(r.points);
    for (let a = n + 1; a < e.length; a++) {
      let n = e[a],
        o = ie(n.points);
      for (let [e, a] of i.entries())
        for (let [i, s] of o.entries()) {
          let o = N(a.a, a.b, s.a, s.b);
          if (!o) continue;
          let c = ae(a);
          c !== ae(s) && c
            ? t.push({
                jumpEdgeId: r.id,
                otherEdgeId: n.id,
                segIndex: e,
                t: o.tA,
                point: o.point,
              })
            : t.push({
                jumpEdgeId: n.id,
                otherEdgeId: r.id,
                segIndex: i,
                t: o.tB,
                point: o.point,
              });
        }
    }
  }
  return t;
}
function P(e) {
  return `${Math.round(e * 1e3) / 1e3}`;
}
function se(e) {
  return `${P(e.x)},${P(e.y)}`;
}
function ce(e) {
  let t = e.b.x - e.a.x,
    n = e.b.y - e.a.y;
  return Math.abs(t) >= Math.abs(n) ? +(t >= 0) : +(n >= 0);
}
function le(e, t) {
  if (e.length < 2) return e.map((e) => ({ ...e }));
  let n = e.map((e) => ({ ...e })),
    r = t.arrowTypeStart && g[t.arrowTypeStart];
  if (r) {
    let t = e[0],
      i = e[1],
      a = Math.atan2(i.y - t.y, i.x - t.x);
    ((n[0].x = t.x + r * Math.cos(a)), (n[0].y = t.y + r * Math.sin(a)));
  }
  let i = t.arrowTypeEnd && g[t.arrowTypeEnd];
  if (i) {
    let t = e.length,
      r = e[t - 2],
      a = e[t - 1],
      o = Math.atan2(a.y - r.y, a.x - r.x);
    ((n[t - 1].x = a.x - i * Math.cos(o)),
      (n[t - 1].y = a.y - i * Math.sin(o)));
  }
  return n;
}
function ue(e, t, n, r, i) {
  let a = e.point.x,
    o = e.point.y,
    s = { x: a - t * e.r, y: o - n * e.r },
    c = { x: a + t * e.r, y: o + n * e.r },
    l = [`L${se(s)}`];
  return (
    i === `arc`
      ? l.push(`A${P(e.r)},${P(e.r)} 0 0 ${r} ${se(c)}`)
      : l.push(`M${se(c)}`),
    l
  );
}
function de(e, t, n, r) {
  let i = t.x - e.x,
    a = t.y - e.y,
    o = n.x - t.x,
    s = n.y - t.y,
    c = Math.hypot(i, a),
    l = Math.hypot(o, s);
  if (c < ur || l < ur) return null;
  let u = i / c,
    d = a / c,
    f = o / l,
    p = s / l,
    m = u * f + d * p,
    h = Math.acos(Math.max(-1, Math.min(1, m)));
  if (h < ur || Math.abs(Math.PI - h) < ur) return null;
  let g = Math.min(r / Math.sin(h / 2), c / 2, l / 2);
  return {
    startX: t.x - u * g,
    startY: t.y - d * g,
    endX: t.x + f * g,
    endY: t.y + p * g,
    ctrlX: t.x,
    ctrlY: t.y,
    cutLen: g,
  };
}
function fe(e, t, n) {
  let r = e.points;
  if (r.length < 2) return ``;
  let i = le(r, e),
    a = e.curve === `rounded`,
    o = ie(i),
    s = new Map();
  for (let e of t) {
    let t = o[e.segIndex];
    if (!t) continue;
    let r = Math.hypot(t.b.x - t.a.x, t.b.y - t.a.y),
      i = s.get(e.segIndex) ?? [];
    (i.push({ t: e.t, point: e.point, d: e.t * r, r: n.jumpRadius }),
      s.set(e.segIndex, i));
  }
  let c = [`M${se(i[0])}`];
  for (let e = 0; e < o.length; e++) {
    let t = o[e],
      r = Math.hypot(t.b.x - t.a.x, t.b.y - t.a.y),
      l = r === 0 ? 0 : (t.b.x - t.a.x) / r,
      u = r === 0 ? 0 : (t.b.y - t.a.y) / r,
      d = ce(t),
      f = 0;
    if (a && e > 0) {
      let t = de(i[e - 1], i[e], i[e + 1] ?? i[e], lr);
      t && (f = t.cutLen);
    }
    let p = r,
      m = null;
    a &&
      e < o.length - 1 &&
      ((m = de(i[e], i[e + 1], i[e + 2] ?? i[e + 1], lr)),
      m && (p = r - m.cutLen));
    let h = [...(s.get(e) ?? [])].sort((e, t) => e.t - t.t);
    for (let e of h) e.r = Math.min(e.r, e.d - f, p - e.d);
    for (let e = 0; e < h.length - 1; e++) {
      let t = h[e + 1].d - h[e].d;
      if (h[e].r + h[e + 1].r > t) {
        let n = t / 2;
        ((h[e].r = Math.min(h[e].r, n)),
          (h[e + 1].r = Math.min(h[e + 1].r, n)));
      }
    }
    for (let e of h) e.r < fr || c.push(...ue(e, l, u, d, n.jumpStyle));
    a && m
      ? (c.push(`L${P(m.startX)},${P(m.startY)}`),
        c.push(`Q${P(m.ctrlX)},${P(m.ctrlY)} ${P(m.endX)},${P(m.endY)}`))
      : c.push(`L${se(t.b)}`);
  }
  return c.join(` `);
}
function pe(e) {
  return /^[\d\s+,.LMelm-]*$/.test(e);
}
function F(e) {
  return (
    !e ||
    e === `linear` ||
    e === `rounded` ||
    e === `step` ||
    e === `stepBefore` ||
    e === `stepAfter`
  );
}
function I(e) {
  if (!e) return null;
  try {
    let t =
        typeof atob == `function`
          ? atob(e)
          : Buffer.from(e, `base64`).toString(),
      n = JSON.parse(t);
    if (!Array.isArray(n)) return null;
    let r = [];
    for (let e of n)
      e &&
        typeof e.x == `number` &&
        typeof e.y == `number` &&
        r.push({ x: e.x, y: e.y });
    return r.length >= 2 ? r : null;
  } catch {
    return null;
  }
}
function me(e, t, n) {
  if (!n.enabled) return;
  let r = e.node();
  if (!r) return;
  let i = new Map();
  for (let e of t) i.set(e.id, e);
  let a = [],
    o = new Map();
  for (let e of t) {
    let t = typeof CSS < `u` && CSS.escape ? CSS.escape(e.id) : e.id,
      n = r.querySelector(`path[data-id="${t}"]`);
    if (!n) continue;
    o.set(e.id, n);
    let i = I(n.getAttribute(`data-points`)) ?? e.points;
    a.push({ ...e, points: i });
  }
  let s = oe(a);
  if (s.length === 0) return;
  let c = new Map();
  for (let e of s) {
    let t = c.get(e.jumpEdgeId) ?? [];
    (t.push(e), c.set(e.jumpEdgeId, t));
  }
  for (let e of a) {
    let t = c.get(e.id);
    if (!t || t.length === 0) continue;
    let r = i.get(e.id)?.curve;
    if (r !== void 0 && !F(r)) continue;
    let a = o.get(e.id);
    if (!a || (r === void 0 && !pe(a.getAttribute(`d`) ?? ``))) continue;
    let s = a.getAttribute(`style`) ?? ``,
      l = /stroke-dasharray\s*:\s*0\s+([\d.]+)\s+[\d.]+\s+([\d.]+)/.exec(s),
      u = l ? Number.parseFloat(l[1]) : null,
      d = l ? Number.parseFloat(l[2]) : null,
      f = fe(e, t, n);
    if (
      (a.setAttribute(`d`, f),
      u !== null && d !== null && typeof a.getTotalLength == `function`)
    ) {
      let e = a.getTotalLength(),
        t = `0 ${u} ${Math.max(0, e - u - d)} ${d}`,
        n = s
          .replace(/stroke-dasharray\s*:[^;]*;?/g, `stroke-dasharray: ${t};`)
          .replace(/;\s*;+/g, `;`);
      a.setAttribute(`style`, n);
    }
  }
}
async function he(e, t) {
  for (let n of e.nodes) n.isGroup ? await C(t.clusters, n) : T(n);
  let n = new Map();
  for (let t of e.nodes) t?.id && n.set(t.id, t);
  for (let r of e.edges) {
    let i = r.start ? (n.get(r.start) ?? {}) : {},
      a = r.end ? (n.get(r.end) ?? {}) : {},
      o = j(t.edgePaths, { ...r }, {}, e.type, i, a, e.diagramId);
    (r.label && (await k(t.rootGroups, r)), r.label && ge(r, o));
  }
  let r = e.config?.swimlane?.lineHops;
  if (r !== !1) {
    let n = r === `gap` ? `gap` : `arc`,
      i = e.edges
        .filter((e) => Array.isArray(e.points) && e.points.length >= 2)
        .map((e) => ({
          id: e.id,
          points: e.points,
          curve: e.curve,
          arrowTypeStart: e.arrowTypeStart,
          arrowTypeEnd: e.arrowTypeEnd,
        }));
    me(t.edgePaths, i, { enabled: !0, jumpRadius: 6, jumpStyle: n });
  }
}
function ge(e, t) {
  let n = t?.updatedPath ?? t?.originalPath,
    i = d(),
    { subGraphTitleTotalMargin: o } = v({ flowchart: i.flowchart ?? {} });
  if (e.label) {
    let i = ee.get(e.id),
      s = e.x,
      c = e.y;
    if (n) {
      let i = a.calcLabelPosition(n);
      (r.debug(
        `Moving label ` + e.label + ` from (`,
        s,
        `,`,
        c,
        `) to (`,
        i.x,
        `,`,
        i.y,
        `) abc88`,
      ),
        t && ((s = i.x), (c = i.y)));
    }
    i.attr(`transform`, `translate(${s}, ${c + o / 2})`);
  }
  if (e?.startLabelLeft) {
    let t = A.get(e.id).startLeft,
      r = e?.x,
      i = e?.y;
    if (n) {
      let t = a.calcTerminalLabelPosition(
        e.arrowTypeStart ? 10 : 0,
        `start_left`,
        n,
      );
      ((r = t.x), (i = t.y));
    }
    t.attr(`transform`, `translate(${r}, ${i})`);
  }
  if (e.startLabelRight) {
    let t = A.get(e.id).startRight,
      r = e.x,
      i = e.y;
    if (n) {
      let t = a.calcTerminalLabelPosition(
        e.arrowTypeStart ? 10 : 0,
        `start_right`,
        n,
      );
      ((r = t.x), (i = t.y));
    }
    t.attr(`transform`, `translate(${r}, ${i})`);
  }
  if (e.endLabelLeft) {
    let t = A.get(e.id).endLeft,
      r = e.x,
      i = e.y;
    if (n) {
      let t = a.calcTerminalLabelPosition(
        e.arrowTypeEnd ? 10 : 0,
        `end_left`,
        n,
      );
      ((r = t.x), (i = t.y));
    }
    t.attr(`transform`, `translate(${r}, ${i})`);
  }
  if (e.endLabelRight) {
    let t = A.get(e.id).endRight,
      r = e.x,
      i = e.y;
    if (n) {
      let t = a.calcTerminalLabelPosition(
        e.arrowTypeEnd ? 10 : 0,
        `end_right`,
        n,
      );
      ((r = t.x), (i = t.y));
    }
    t.attr(`transform`, `translate(${r}, ${i})`);
  }
}
function _e(e) {
  return Math.max(e.padding ?? hr, hr);
}
function ve(e) {
  let { x: t, y: n, width: r, height: i } = e,
    a = e.swimlaneContentTop;
  if (
    typeof t != `number` ||
    typeof n != `number` ||
    typeof r != `number` ||
    typeof i != `number` ||
    typeof a != `number` ||
    !Number.isFinite(t) ||
    !Number.isFinite(n) ||
    !Number.isFinite(r) ||
    !Number.isFinite(i) ||
    !Number.isFinite(a) ||
    r <= 0 ||
    i <= 0
  ) {
    delete e.groupTitleRect;
    return;
  }
  let o = n - i / 2,
    s = Math.min(a, n + i / 2),
    c = o + Math.min(mr, Math.max(0, s - o));
  if (c <= o) {
    delete e.groupTitleRect;
    return;
  }
  e.groupTitleRect = { left: t - r / 2, right: t + r / 2, top: o, bottom: c };
}
function ye(e) {
  let t = e.direction,
    n = (e.nodes ??= []);
  for (let n of e.nodes ?? [])
    n.isGroup &&
      !n.parentId &&
      ((n.shape = `swimlane`), t && (n.direction = t));
  let r = n.filter((e) => !e.isGroup && !e.parentId);
  if (r.length === 0) return;
  let i = n.find((e) => e.id === pr);
  i
    ? i.isGroup && ((i.shape = `swimlane`), t && (i.direction = t))
    : ((i = {
        id: pr,
        label: ``,
        isGroup: !0,
        shape: `swimlane`,
        padding: 20,
        ...(t ? { direction: t } : {}),
      }),
      n.push(i));
  for (let e of r) e.parentId = pr;
}
function be(e) {
  let t = new Map();
  for (let n of e.nodes ?? []) t.set(n.id, n);
  let n = [];
  for (let t of e.edges ?? []) {
    let e = typeof t.start == `string` ? t.start : void 0,
      r = typeof t.end == `string` ? t.end : void 0;
    e && r && (t.labelNodeId || n.push({ id: t.id, src: e, dst: r, ref: t }));
  }
  let r = e.nodes ?? [],
    i = r.filter((e) => e.isGroup),
    a = r.filter((e) => !e.isGroup);
  return {
    nodes: [...[...i].reverse(), ...a].map((e) => e.id),
    edges: n,
    layout: e,
    nodeById: t,
  };
}
function xe(e, t, n, r) {
  let { layout: i } = e,
    a = e.nodeById,
    o = r?.layerGap ?? 100,
    s = r?.nodeGap ?? 40,
    c = 0;
  for (let e of t.layers) {
    let t = 0;
    for (let r of e) {
      let e = a.get(r);
      if (!e) {
        t++;
        continue;
      }
      ((e.layer = c), (e.order = t));
      let i = n.x[r] ?? t * s,
        l = n.y[r] ?? c * o;
      ((e.x = i), (e.y = l), t++);
    }
    c++;
  }
  let l = i.nodes ?? [],
    u = new Map(),
    d = [];
  for (let e of l) {
    if (!e?.isGroup) continue;
    e.parentId || d.push(e);
    let t = l.filter((t) => t.parentId === e.id),
      r = 1 / 0,
      i = -1 / 0,
      a = 1 / 0,
      o = -1 / 0;
    for (let e of t) {
      let t = e.x ?? n.x[e.id],
        s = e.y ?? n.y[e.id],
        c = e.width ?? 0,
        l = e.height ?? 0;
      t != null &&
        s != null &&
        ((r = Math.min(r, t - c / 2)),
        (i = Math.max(i, t + c / 2)),
        (a = Math.min(a, s - l / 2)),
        (o = Math.max(o, s + l / 2)));
    }
    if (r === 1 / 0 || a === 1 / 0)
      ((e.x = e.x ?? 0),
        (e.y = e.y ?? 0),
        (e.width = e.width ?? 0),
        (e.height = e.height ?? 0));
    else {
      let t = e.padding ?? 20,
        n = e.parentId ? t : 2 * _e(e),
        s = t,
        c = Math.max(0, i - r) + n,
        l = Math.max(0, o - a) + s,
        d = (r + i) / 2,
        f = (a + o) / 2;
      ((e.x = d),
        (e.y = f),
        (e.width = c),
        (e.height = l),
        u.set(e.id, { minX: r, maxX: i, minY: a, maxY: o }));
    }
  }
  if (d.length > 0 && u.size > 0) {
    let e = 1 / 0,
      t = -1 / 0,
      n = 0;
    for (let r of d) {
      let i = r.padding ?? 20;
      i > n && (n = i);
      let a = u.get(r.id);
      a && ((e = Math.min(e, a.minY)), (t = Math.max(t, a.maxY)));
    }
    if (e !== 1 / 0 && t !== -1 / 0) {
      let r = Math.max(0, t - e) + 2 * Math.max(n, 36),
        i = (e + t) / 2;
      for (let t of d) ((t.y = i), (t.height = r), (t.swimlaneContentTop = e));
      let a = [...d].sort((e, t) => (e.x ?? 0) - (t.x ?? 0)),
        o = [],
        s = [],
        c = [];
      for (let e of a) {
        let t = u.get(e.id);
        if (!t) continue;
        let n = Math.max(0, t.maxX - t.minX) + 2 * _e(e),
          r = (t.minX + t.maxX) / 2;
        (o.push(e.id), s.push(r), c.push(n));
      }
      let l = o.length;
      if (l > 0) {
        let e = new Map();
        if (l === 1) e.set(o[0], c[0]);
        else {
          let t = [];
          for (let e = 0; e < l - 1; e++) t.push(s[e + 1] - s[e]);
          let n = Array(l);
          n[0] = 0;
          for (let e = 0; e < l - 1; e++) n[e + 1] = 2 * t[e] - n[e];
          let r = 0,
            i = 1 / 0;
          for (let e = 0; e < l; e++) {
            let t = c[e];
            e % 2 == 0
              ? (r = Math.max(r, t - n[e]))
              : (i = Math.min(i, n[e] - t));
          }
          let a = r;
          a = r <= i ? (r + i) / 2 : r;
          for (let t = 0; t < l; t++) {
            let r = n[t] + (t % 2 == 0 ? a : -a),
              i = Math.max(c[t], r);
            e.set(o[t], i);
          }
        }
        for (let t of d) {
          let n = e.get(t.id);
          (n != null && (t.width = n), ve(t));
        }
      }
    }
  }
}
function L(e) {
  let t = [],
    n = [],
    i = new Map();
  for (let t of e.nodes) i.set(t.id, t);
  for (let a of e.edges) {
    if (!a.label || a.label.length === 0 || a.isLayoutOnly || a.labelNodeId)
      continue;
    let e = a.start ? i.get(a.start) : void 0,
      o = a.end ? i.get(a.end) : void 0;
    if (!e || !o) {
      r.warn(gr, `Edge ${a.id} has missing source or target node`);
      continue;
    }
    let s = `edge-label-${a.start}-${a.end}-${a.id}`,
      c = e.parentId === o.parentId ? e.parentId : o.parentId,
      l = {
        id: s,
        label: a.label,
        edgeStart: a.start ?? ``,
        edgeEnd: a.end ?? ``,
        shape: `labelRect`,
        width: 0,
        height: 0,
        isEdgeLabel: !0,
        isDummy: !0,
        parentId: c,
        isGroup: !1,
        labelStyle: Array.isArray(a.labelStyle)
          ? a.labelStyle[0]
          : (a.labelStyle ?? ``),
        ...(e.dir ? { dir: e.dir } : {}),
      };
    (t.push(l), (a.labelNodeId = s), (a.label = void 0), (a.text = void 0));
    let u = {
        id: `${a.id}-to-label`,
        start: a.start,
        end: s,
        type: `normal`,
        isLayoutOnly: !0,
      },
      d = {
        id: `${a.id}-from-label`,
        start: s,
        end: a.end,
        type: `normal`,
        isLayoutOnly: !0,
      };
    n.push(u, d);
  }
  let a = [...e.nodes, ...t],
    o = [...e.edges, ...n];
  return { ...e, nodes: a, edges: o };
}
function R(e) {
  let t = e.x ?? 0,
    n = e.y ?? 0,
    r = e.width ?? 0,
    i = e.height ?? 0;
  return r > 0 && i > 0 ? { cx: t, cy: n, rect: Ne(t, n, r, i) } : void 0;
}
function Se(e) {
  if (e.isGroup) return;
  let t = R(e);
  if (t) return { id: String(e.id ?? ``), cx: t.cx, cy: t.cy, rect: t.rect };
}
function Ce(e, t, n = q) {
  return Math.abs(e.x - t.x) < n && Math.abs(e.y - t.y) < n;
}
function z(e, t, n = q) {
  return Math.abs(e.x - t.x) < n;
}
function B(e, t, n = q) {
  return Math.abs(e.y - t.y) < n;
}
function V(e, t, n = q) {
  return B(e, t, n) && Math.abs(e.x - t.x) > n;
}
function H(e, t, n = q) {
  return z(e, t, n) && Math.abs(e.y - t.y) > n;
}
function U(e, t, n, r) {
  return Math.max(
    0,
    Math.min(Math.max(e, t), Math.max(n, r)) -
      Math.max(Math.min(e, t), Math.min(n, r)),
  );
}
function we(e, t, n = q) {
  return e.horizontal && t.horizontal && B(e.a, t.a, n)
    ? U(e.a.x, e.b.x, t.a.x, t.b.x)
    : e.vertical && t.vertical && z(e.a, t.a, n)
      ? U(e.a.y, e.b.y, t.a.y, t.b.y)
      : 0;
}
function Te(e, t = q) {
  let n = [];
  for (let r = 0; r < e.length - 1; r++) {
    let i = e[r],
      a = e[r + 1],
      o = V(i, a, t),
      s = H(i, a, t);
    (o || s) && n.push({ index: r, a: i, b: a, horizontal: o, vertical: s });
  }
  return n;
}
function Ee(e, t = q) {
  let n = Te(e, t),
    r = 0;
  for (let e = 1; e < n.length; e++)
    n[e - 1].horizontal !== n[e].horizontal && r++;
  return r;
}
function W(e, t = q) {
  let n = [];
  for (let r of e) {
    let e = n.length > 0 ? n[n.length - 1] : void 0;
    (!e || !Ce(e, r, t)) && n.push({ x: r.x, y: r.y });
  }
  return n;
}
function De(e, t = q) {
  if (!e || e.length !== 4) return;
  let [n, r, i, a] = e;
  return V(n, r, t) && H(r, i, t) && V(i, a, t)
    ? { kind: `HVH`, p0: n, p1: r, p2: i, p3: a }
    : H(n, r, t) && V(r, i, t) && H(i, a, t)
      ? { kind: `VHV`, p0: n, p1: r, p2: i, p3: a }
      : void 0;
}
function Oe(e, t, n, r = 0) {
  let i = Math.min(e.x, t.x),
    a = Math.max(e.x, t.x),
    o = Math.min(e.y, t.y),
    s = Math.max(e.y, t.y);
  return a > n.left - r && i < n.right + r && s > n.top - r && o < n.bottom + r;
}
function ke(e, t, n = 0) {
  return (
    e.x > t.left + n &&
    e.x < t.right - n &&
    e.y > t.top + n &&
    e.y < t.bottom - n
  );
}
function Ae(e, t) {
  return (
    e.left <= t.left &&
    e.right >= t.right &&
    e.top <= t.top &&
    e.bottom >= t.bottom
  );
}
function je(e, t) {
  return (
    e.left < t.right && e.right > t.left && e.top < t.bottom && e.bottom > t.top
  );
}
function Me(e, t) {
  return {
    left: e.left - t,
    right: e.right + t,
    top: e.top - t,
    bottom: e.bottom + t,
  };
}
function Ne(e, t, n, r) {
  return {
    left: e - n / 2,
    right: e + n / 2,
    top: t - r / 2,
    bottom: t + r / 2,
  };
}
function G(e) {
  return R(e)?.rect;
}
function Pe(e, t) {
  switch (t) {
    case `top`:
      return { x: e.cx, y: e.rect.top };
    case `bottom`:
      return { x: e.cx, y: e.rect.bottom };
    case `left`:
      return { x: e.rect.left, y: e.cy };
    case `right`:
      return { x: e.rect.right, y: e.cy };
  }
}
function Fe(e, t, n, r, i, a = q) {
  let o = t === `left` || t === `right`,
    s = r === `left` || r === `right`;
  if (o && s) {
    if (
      (t === `right` && r === `left` && e.x < n.x) ||
      (t === `left` && r === `right` && e.x > n.x)
    ) {
      if (B(e, n, a)) return [e, n];
      let t = (e.x + n.x) / 2;
      return [e, { x: t, y: e.y }, { x: t, y: n.y }, n];
    }
    if (t === r) {
      if (B(e, n, a)) return;
      let r = t === `left` ? Math.min(e.x, n.x) - i : Math.max(e.x, n.x) + i;
      return [e, { x: r, y: e.y }, { x: r, y: n.y }, n];
    }
    return;
  }
  if (!o && !s) {
    if (t === r) {
      if (z(e, n, a)) return;
      let r = t === `top` ? Math.min(e.y, n.y) - i : Math.max(e.y, n.y) + i;
      return [e, { x: e.x, y: r }, { x: n.x, y: r }, n];
    }
    if (
      !(
        (t === `bottom` && r === `top` && e.y < n.y) ||
        (t === `top` && r === `bottom` && e.y > n.y)
      )
    )
      return;
    if (z(e, n, a)) return [e, n];
    let o = (e.y + n.y) / 2;
    return [e, { x: e.x, y: o }, { x: n.x, y: o }, n];
  }
  if (o && !s) {
    let i = (t === `right` && n.x > e.x) || (t === `left` && n.x < e.x),
      a = (r === `top` && e.y < n.y) || (r === `bottom` && e.y > n.y);
    return i && a ? [e, { x: n.x, y: e.y }, n] : void 0;
  }
  let c = (t === `bottom` && n.y > e.y) || (t === `top` && n.y < e.y),
    l = (r === `left` && e.x < n.x) || (r === `right` && e.x > n.x);
  return c && l ? [e, { x: e.x, y: n.y }, n] : void 0;
}
function Ie(e, t, n, r) {
  return t === `left` || t === `right`
    ? [e, { x: r, y: e.y }, { x: r, y: n.y }, n]
    : [e, { x: e.x, y: r }, { x: n.x, y: r }, n];
}
function Le(e) {
  let t = new Map(),
    n = [];
  for (let r of e) {
    if (r.isEdgeLabel) continue;
    let e = Se(r);
    e && (t.set(e.id, e), n.push({ id: e.id, rect: e.rect }));
  }
  return { nodeInfoById: t, realNodeRects: n };
}
function Re(e) {
  let t = [],
    n = [];
  for (let r of e) {
    let e = Se(r);
    if (!e) continue;
    let i = { id: e.id, rect: e.rect };
    r.isEdgeLabel ? n.push(i) : t.push(i);
  }
  return { realNodeRects: t, labelNodeRects: n };
}
function ze(e, { includeEdgeLabels: t = !0 } = {}) {
  let n = [];
  for (let r of e) {
    if (r.isGroup || (!t && r.isEdgeLabel)) continue;
    let e = r.x ?? 0,
      i = r.y ?? 0,
      a = r.width ?? 0,
      o = r.height ?? 0;
    n.push({ nodeId: r.id, ...Ne(e, i, a, o) });
  }
  return n;
}
function Be(e, t, n = q) {
  let r = e.start,
    i = e.end;
  if (!r || !i) return;
  let a = t.get(r),
    o = t.get(i);
  if (a && o)
    return {
      srcId: r,
      dstId: i,
      srcInfo: a,
      dstInfo: o,
      collinearX: Math.abs(a.cx - o.cx) < n,
      collinearY: Math.abs(a.cy - o.cy) < n,
    };
}
function K(e, t, n, r = [], i = 0) {
  for (let a of n) if (!r.includes(a.id) && Oe(e, t, a.rect, -i)) return !0;
  return !1;
}
function Ve(e, t, n, r, i = q, a = 1e-6) {
  let o = B(e, t, i),
    s = z(e, t, i),
    c = B(n, r, i),
    l = z(n, r, i);
  if ((o && c) || (s && l) || !(o || s) || !(c || l)) return !1;
  let u = o ? { a: e, b: t } : { a: n, b: r },
    d = s ? { a: e, b: t } : { a: n, b: r },
    f = u.a.y,
    p = Math.min(u.a.x, u.b.x),
    m = Math.max(u.a.x, u.b.x),
    h = d.a.x,
    g = Math.min(d.a.y, d.b.y),
    _ = Math.max(d.a.y, d.b.y);
  if (h < p || h > m || f < g || f > _) return !1;
  let v =
      (Math.abs(h - u.a.x) < a && Math.abs(f - u.a.y) < a) ||
      (Math.abs(h - u.b.x) < a && Math.abs(f - u.b.y) < a),
    y =
      (Math.abs(h - d.a.x) < a && Math.abs(f - d.a.y) < a) ||
      (Math.abs(h - d.b.x) < a && Math.abs(f - d.b.y) < a);
  return !(v && y);
}
function He(e, t, n, r, i = q) {
  let a = B(e, t, i),
    o = z(e, t, i),
    s = B(n, r, i),
    c = z(n, r, i);
  return o && c && z(e, n, i)
    ? U(e.y, t.y, n.y, r.y) > i
    : a && s && B(e, n, i)
      ? U(e.x, t.x, n.x, r.x) > i
      : !1;
}
function Ue(e, t, n, r, { epsilon: i = q, skipDegenerateOther: a = !1 } = {}) {
  for (let o of n) {
    if (o === r || o.isLayoutOnly) continue;
    let n = o.points;
    if (!(!n || n.length < 2))
      for (let r = 0; r < n.length - 1; r++) {
        let o = n[r],
          s = n[r + 1];
        if (!(a && Ce(o, s, i)) && (Ve(e, t, o, s, i) || He(e, t, o, s, i)))
          return !0;
      }
  }
  return !1;
}
function We(e, t, n, r, i = q) {
  let a = B(e, t, i),
    o = z(e, t, i),
    s = B(n, r, i),
    c = z(n, r, i);
  if (!((a && c) || (o && s))) return !1;
  let l = a ? { a: e, b: t } : { a: n, b: r },
    u = a ? { a: n, b: r } : { a: e, b: t },
    d = l.a.y,
    f = Math.min(l.a.x, l.b.x),
    p = Math.max(l.a.x, l.b.x),
    m = u.a.x,
    h = Math.min(u.a.y, u.b.y),
    g = Math.max(u.a.y, u.b.y);
  return m > f + i && m < p - i && d > h + i && d < g - i;
}
function Ge(e, t, n) {
  let r = Math.min(t, n),
    i = Math.max(t, n);
  return e > r + q && e < i - q;
}
function Ke(e, t, n) {
  return z(e, t) && z(t, n)
    ? Ge(t.y, e.y, n.y)
    : B(e, t) && B(t, n)
      ? Ge(t.x, e.x, n.x)
      : !1;
}
function qe(e) {
  let t = !1,
    n = [];
  for (let r = 0; r < e.length; r++) {
    let i = n[n.length - 1],
      a = e[r],
      o = r + 1 < e.length ? e[r + 1] : void 0;
    if (i && o) {
      if (Ce(i, o)) {
        (r++, (t = !0));
        continue;
      }
      if (Ke(i, a, o)) {
        t = !0;
        continue;
      }
    }
    n.push(a);
  }
  return { points: n, changed: t };
}
function Je(e) {
  let t = [e[0]];
  for (let n = 1; n < e.length; n++) {
    let r = t[t.length - 1],
      i = e[n];
    if (!z(r, i) && !B(r, i)) {
      let e = t.length >= 2 ? t[t.length - 2] : void 0,
        n = e && z(e, r) ? { x: r.x, y: i.y } : { x: i.x, y: r.y };
      t.push(n);
    }
    t.push(i);
  }
  let n = [];
  for (let e of t) {
    let t = n[n.length - 1];
    (!t || !Ce(t, e)) && n.push(e);
  }
  return n;
}
function Ye(e) {
  if (e.length < 3) return e;
  let t = [...e];
  for (let e = 0; e < 32; e++) {
    let e = qe(t);
    if (((t = e.points), !e.changed)) break;
  }
  return t;
}
function Xe(e, t, n) {
  let r = e;
  if (r.isLayoutOnly || !r.points || r.points.length < n) return;
  let i = r.start ? t.get(r.start) : void 0,
    a = r.end ? t.get(r.end) : void 0;
  return {
    edge: r,
    points: r.points,
    srcRect: i ? G(i) : void 0,
    dstRect: a ? G(a) : void 0,
  };
}
function Ze(e, t, n) {
  if (B(e, t, J)) return { x: e.x < n.left ? n.left : n.right, y: e.y };
  if (z(e, t, J)) {
    let t = e.y < n.top ? n.top : n.bottom;
    return { x: e.x, y: t };
  }
  return {
    x: Math.min(n.right, Math.max(n.left, e.x)),
    y: Math.min(n.bottom, Math.max(n.top, e.y)),
  };
}
function Qe(e, t, n) {
  let r = n ? 1 : -1,
    i = n ? 0 : e.length - 1;
  for (; i >= 0 && i < e.length && ke(e[i], t, _r); ) i += r;
  if (i < 0 || i >= e.length) return e;
  let a = i - r;
  if (a < 0 || a >= e.length) return e;
  let o = Ze(e[i], e[a], t);
  return n ? [o, ...e.slice(i)] : [...e.slice(0, i + 1), o];
}
function $e(e, t) {
  for (let n of e) {
    let e = Xe(n, t, 2);
    if (!e) continue;
    let r = [...e.points];
    (e.srcRect && (r = Qe(r, e.srcRect, !0)),
      e.dstRect && (r = Qe(r, e.dstRect, !1)),
      (r = Ye(Je(r))),
      (r = ut(r, e.srcRect, e.dstRect)),
      (e.edge.points = Ye(Je(r))));
  }
}
function et(e, t, n, r = !1) {
  if (B(e, t, J)) {
    if (t.y < n.top - J || t.y > n.bottom + J) return t;
    if (r) {
      if (e.x < n.left - J) return { x: n.left, y: e.y };
      if (e.x > n.right + J) return { x: n.right, y: e.y };
    }
    return {
      x: Math.abs(t.x - n.left) <= Math.abs(t.x - n.right) ? n.left : n.right,
      y: e.y,
    };
  }
  if (z(e, t, J)) {
    if (t.x < n.left - J || t.x > n.right + J) return t;
    if (r) {
      if (e.y < n.top - J) return { x: e.x, y: n.top };
      if (e.y > n.bottom + J) return { x: e.x, y: n.bottom };
    }
    let i = Math.abs(t.y - n.top) <= Math.abs(t.y - n.bottom);
    return { x: e.x, y: i ? n.top : n.bottom };
  }
  return t;
}
function tt(e, t, n) {
  let r = e[t];
  for (let i = t + n; i >= 0 && i < e.length; i += n) {
    let t = e[i];
    if (!Ce(t, r, J)) return t;
  }
  return e[t + n];
}
function nt(e, t) {
  let n = e + vr,
    r = t - vr;
  return n <= r ? { lo: n, hi: r } : { lo: (e + t) / 2, hi: (e + t) / 2 };
}
function rt(e, t, n) {
  let { lo: r, hi: i } = nt(t, n);
  return Math.min(i, Math.max(r, e));
}
function it(e) {
  let t = Math.max(...e.map((e) => e.lo)),
    n = Math.min(...e.map((e) => e.hi));
  if (!(t > n)) return { lo: t, hi: n };
}
function at(e, t) {
  return t === `left` || t === `right`
    ? nt(e.top, e.bottom)
    : nt(e.left, e.right);
}
function ot(e, t, n) {
  let r = e.y >= n.top - J && e.y <= n.bottom + J,
    i = e.x >= n.left - J && e.x <= n.right + J;
  if (B(e, t, J) && r) {
    if (Math.abs(e.x - n.left) < J) return `left`;
    if (Math.abs(e.x - n.right) < J) return `right`;
  }
  if (z(e, t, J) && i) {
    if (Math.abs(e.y - n.top) < J) return `top`;
    if (Math.abs(e.y - n.bottom) < J) return `bottom`;
  }
}
function st(e) {
  return e === `left` || e === `right`;
}
function ct(e, t, n, r, i) {
  let a = [],
    o = n ? ot(e, t, n) : void 0,
    s = r ? ot(t, e, r) : void 0;
  return (
    n && o && st(o) === i && a.push(at(n, o)),
    r && s && st(s) === i && a.push(at(r, s)),
    a.length > 0 ? it(a) : void 0
  );
}
function lt(e, t, n, r, i) {
  let a = ct(e, t, n, r, i);
  if (!a) return;
  let o = i ? e.y : e.x,
    s = Math.min(a.hi, Math.max(a.lo, o));
  if (!(Math.abs(s - o) < J))
    return i
      ? [
          { x: e.x, y: s },
          { x: t.x, y: s },
        ]
      : [
          { x: s, y: e.y },
          { x: s, y: t.y },
        ];
}
function ut(e, t, n) {
  if (e.length !== 2) return e;
  let [r, i] = e;
  return B(r, i, J)
    ? (lt(r, i, t, n, !0) ?? e)
    : z(r, i, J)
      ? (lt(r, i, t, n, !1) ?? e)
      : e;
}
function dt(e, t, n) {
  return st(n)
    ? { x: e.x, y: rt(e.y, t.top, t.bottom) }
    : { x: rt(e.x, t.left, t.right), y: e.y };
}
function ft(e, t, n, r, i, a) {
  let o = e.map((e) => ({ ...e }));
  for (let s = t; s >= 0 && s < e.length; s += n) {
    let t = e[s];
    if ((a && !B(t, r, J)) || (!a && !z(t, r, J))) break;
    a ? (o[s].y = i.y) : (o[s].x = i.x);
  }
  return o;
}
function pt(e, t, n) {
  if (e.length < 2) return e;
  let r = n ? 0 : e.length - 1,
    i = n ? 1 : -1,
    a = e[r],
    o = tt(e, r, i);
  if (!o) return e;
  let s = ot(a, o, t);
  if (!s) return e;
  let c = st(s),
    l = dt(a, t, s);
  return Ce(a, l, J) ? e : ft(e, r, i, a, l, c);
}
function mt(e, t, n) {
  let r = Math.min(e.x, t.x) >= n.left - J && Math.max(e.x, t.x) <= n.right + J,
    i = Math.min(e.y, t.y) >= n.top - J && Math.max(e.y, t.y) <= n.bottom + J;
  if (Math.abs(e.y - n.top) < J && Math.abs(t.y - n.top) < J && r) return `top`;
  if (Math.abs(e.y - n.bottom) < J && Math.abs(t.y - n.bottom) < J && r)
    return `bottom`;
  if (Math.abs(e.x - n.left) < J && Math.abs(t.x - n.left) < J && i)
    return `left`;
  if (Math.abs(e.x - n.right) < J && Math.abs(t.x - n.right) < J && i)
    return `right`;
}
function ht(e, t, n, r) {
  switch (e) {
    case `top`:
      return z(t, n, J) && n.y < r.top - J;
    case `bottom`:
      return z(t, n, J) && n.y > r.bottom + J;
    case `left`:
      return B(t, n, J) && n.x < r.left - J;
    case `right`:
      return B(t, n, J) && n.x > r.right + J;
  }
}
function gt(e, t, n) {
  if (e.length < 3) return e;
  if (n) {
    let n = mt(e[0], e[1], t);
    return n && ht(n, e[1], e[2], t) ? e.slice(1) : e;
  }
  let r = e.length - 1,
    i = mt(e[r - 1], e[r], t);
  return i && ht(i, e[r - 1], e[r - 2], t) ? e.slice(0, r) : e;
}
function _t(e, t, n) {
  let r = e;
  if (t) {
    let e = tt(r, 0, 1);
    if (e) {
      let n = et(e, r[0], t);
      n !== r[0] && (r = [n, ...r.slice(1)]);
    }
    r = gt(r, t, !0);
  }
  if (n) {
    let e = r.length - 1,
      t = tt(r, e, -1);
    if (t) {
      let i = et(t, r[e], n, !0);
      i !== r[e] && (r = [...r.slice(0, e), i]);
    }
    r = gt(r, n, !1);
  }
  let i = ut(r, t, n);
  return i !== r || r.length === 2
    ? i
    : (t && (r = pt(r, t, !0)), n && (r = pt(r, n, !1)), r);
}
function vt(e, t) {
  for (let n of e) {
    let e = Xe(n, t, 2);
    if (!e) continue;
    let r = _t(W(e.points, J), e.srcRect, e.dstRect);
    if (r.length < 3) {
      e.edge.points = r;
      continue;
    }
    let i = [
      r[0],
      { ...r[0] },
      ...r.slice(1, -1),
      r[r.length - 1],
      { ...r[r.length - 1] },
    ];
    e.edge.points = i;
  }
}
function yt(e) {
  return new Map(e.map((e) => [e.id, e]));
}
function bt(e, t) {
  let n = e.parentId,
    r = null;
  for (; n; ) {
    let e = t.get(n);
    if (!e?.isGroup) break;
    ((r = e.id), (n = e.parentId));
  }
  return r;
}
function xt(e, t) {
  let n = 0,
    r = e.parentId;
  for (; r; ) {
    let e = t.get(r);
    if (!e?.isGroup) break;
    (n++, (r = e.parentId));
  }
  return n;
}
function St(e) {
  let t = 1 / 0,
    n = -1 / 0,
    r = 1 / 0,
    i = -1 / 0;
  for (let a of e) {
    let e = a.x,
      o = a.y;
    if (typeof e != `number` || typeof o != `number`) continue;
    let s = a.width ?? 0,
      c = a.height ?? 0;
    ((t = Math.min(t, e - s / 2)),
      (n = Math.max(n, e + s / 2)),
      (r = Math.min(r, o - c / 2)),
      (i = Math.max(i, o + c / 2)));
  }
  return t === 1 / 0 || r === 1 / 0
    ? null
    : { minX: t, maxX: n, minY: r, maxY: i };
}
function Ct(e, t) {
  let n = e.padding ?? 20;
  ((e.x = (t.minX + t.maxX) / 2),
    (e.y = (t.minY + t.maxY) / 2),
    (e.width = Math.max(0, t.maxX - t.minX) + n),
    (e.height = Math.max(0, t.maxY - t.minY) + n));
}
function wt(e) {
  let t = yt(e),
    n = e
      .filter((e) => e.isGroup && e.parentId)
      .sort((e, n) => xt(n, t) - xt(e, t));
  for (let t of n) {
    let n = St(e.filter((e) => e.parentId === t.id));
    n && Ct(t, n);
  }
}
function Tt(e, t) {
  let n = e.nodes ?? [],
    r = e.edges ?? [],
    i = n.filter((e) => !e.isGroup),
    a = 1 / 0,
    o = -1 / 0;
  for (let e of i) {
    let n = e[t];
    typeof n == `number` && ((a = Math.min(a, n)), (o = Math.max(o, n)));
  }
  if (!Number.isFinite(a) || !Number.isFinite(o)) return !1;
  let s = l((e) => a + o - e, `mirror`);
  for (let e of n) {
    let n = e[t];
    typeof n == `number` && (e[t] = s(n));
    let r = e.groupTitleRect;
    r &&
      (e.groupTitleRect =
        t === `x`
          ? { ...r, left: s(r.right), right: s(r.left) }
          : { ...r, top: s(r.bottom), bottom: s(r.top) });
  }
  for (let e of r) for (let n of e.points ?? []) n[t] = s(n[t]);
  return !0;
}
function Et(e) {
  return !(e.nodes ?? []).some((e) => !e.isGroup) || Tt(e, `y`);
}
function Dt(e, t = `LR`) {
  let n = e.nodes ?? [],
    r = e.edges ?? [],
    i = n.filter((e) => !e.isGroup),
    a = 1 / 0,
    o = 1 / 0;
  for (let e of i) {
    let t = e.x ?? 0,
      n = e.y ?? 0;
    (t < a && (a = t), n < o && (o = n));
  }
  if (!Number.isFinite(a) || !Number.isFinite(o)) return !1;
  let s = 0,
    c = 0;
  for (let e of i) ((s += e.width ?? 0), (c += e.height ?? 0));
  let l = s / i.length,
    u = c / i.length,
    d = u > 0 ? Math.max(1, l / u) : 1;
  for (let e of i) {
    let t = e.x ?? 0,
      n = ((e.y ?? 0) - o) * d + 36,
      r = t - a;
    ((e.x = n), (e.y = r));
  }
  for (let e of r)
    if (e.points)
      for (let t of e.points) {
        let e = t.x,
          n = (t.y - o) * d + 36,
          r = e - a;
        ((t.x = n), (t.y = r));
      }
  wt(n);
  let f = n.filter((e) => e.isGroup && !e.parentId);
  if (f.length === 0) return (t === `RL` && Tt(e, `x`), !0);
  let p = yt(n),
    m = new Map();
  for (let e of n) {
    if (e.isGroup) continue;
    let t = bt(e, p);
    if (!t) continue;
    let n = m.get(t) ?? [];
    (n.push(e), m.set(t, n));
  }
  let h = 0;
  for (let e of f) {
    let t = e.padding ?? 0;
    t > h && (h = t);
  }
  let g = [],
    _ = 1 / 0,
    v = -1 / 0;
  for (let e of f) {
    let t = St(m.get(e.id) ?? []);
    t &&
      ((_ = Math.min(_, t.minX)),
      (v = Math.max(v, t.maxX)),
      g.push({
        lane: e,
        contentTop: t.minY,
        contentBottom: t.maxY,
        centerY: (t.minY + t.maxY) / 2,
      }));
  }
  if (_ === 1 / 0 || v === -1 / 0) return !0;
  let y = Math.max(0, v - _) + 2 * Math.max(h, 10),
    b = 36 + y,
    x = (_ + v) / 2 - y / 2 - 36,
    S = x + b / 2,
    C = Math.max(h, 36);
  g.sort((e, t) => e.centerY - t.centerY);
  for (let e = 0; e < g.length; e++) {
    let t = g[e],
      n,
      r;
    if (
      ((n =
        e === 0
          ? t.contentTop - C
          : (g[e - 1].contentBottom + t.contentTop) / 2),
      e === g.length - 1)
    )
      r = t.contentBottom + C;
    else {
      let n = g[e + 1];
      r = (t.contentBottom + n.contentTop) / 2;
    }
    let i = Math.max(0, r - n),
      a = (n + r) / 2;
    ((t.lane.x = S),
      (t.lane.y = a),
      (t.lane.width = b),
      (t.lane.height = i),
      (t.lane.swimlaneContentTop = t.contentTop),
      (t.lane.groupTitleRect = { left: x, right: x + 36, top: n, bottom: r }));
  }
  return (t === `RL` && Tt(e, `x`), !0);
}
function Ot(e, t) {
  let { nodeInfoById: n, realNodeRects: r } = Le(t);
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let i = t.points;
    if (!i || i.length < 4) continue;
    let a = De(W(i, yr), yr);
    if (!a) continue;
    let { p3: o } = a,
      s = a.kind === `HVH`,
      c = Be(t, n, yr);
    if (!c) continue;
    let {
      srcId: l,
      dstId: u,
      srcInfo: d,
      dstInfo: f,
      collinearX: p,
      collinearY: m,
    } = c;
    if (p || m) continue;
    let h,
      g = d.rect;
    for (let n of xr) {
      let i, a, c;
      if (s) {
        let e = f.cy > d.cy ? g.bottom : g.top,
          t = d.cx + n;
        if (t <= g.left + yr || t >= g.right - yr) continue;
        ((i = { x: t, y: e }),
          (a = { x: t, y: o.y }),
          (c = { x: o.x, y: o.y }));
      } else {
        let e = f.cx > d.cx ? g.right : g.left,
          t = d.cy + n;
        if (t <= g.top + yr || t >= g.bottom - yr) continue;
        ((i = { x: e, y: t }),
          (a = { x: o.x, y: t }),
          (c = { x: o.x, y: o.y }));
      }
      let p = Ce(i, a, yr),
        m = Ce(a, c, yr);
      if ((p && m) || (!p && K(i, a, r, [l], 1)) || (!m && K(a, c, r, [u], 1)))
        continue;
      let _ = !p && Ue(i, a, e, t, { epsilon: yr, skipDegenerateOther: !0 }),
        v = !m && Ue(a, c, e, t, { epsilon: yr, skipDegenerateOther: !0 });
      if (!(_ || v)) {
        h = p ? [a, c] : m ? [i, a] : [i, a, c];
        break;
      }
    }
    h && (t.points = h);
  }
}
function kt(e, t) {
  let n = 0.001,
    { realNodeRects: r, labelNodeRects: i } = Re(t.values());
  for (let a of e) {
    if (a.isLayoutOnly) continue;
    let o = a.points;
    if (!o || o.length < 4) continue;
    let s = W(o, n);
    if (s.length < 4) continue;
    let c = s.length - 1,
      u = s[c],
      d = s[c - 1],
      f = s[c - 2],
      p = u.x - d.x,
      m = u.y - d.y,
      h = Math.hypot(p, m);
    if (h >= 10 || h < n) continue;
    let g = d.x - f.x,
      _ = d.y - f.y;
    if (Math.hypot(g, _) < n) continue;
    let v = V(d, u, n),
      y = H(d, u, n),
      b = V(f, d, n),
      x = H(f, d, n);
    if (!((v && x) || (y && b))) continue;
    let S = a.end,
      C = a.start,
      w = S ? t.get(S) : void 0;
    if (!w) continue;
    let T = w.x ?? 0,
      E = w.y ?? 0,
      D = G(w);
    if (!D) continue;
    let O, k;
    if (x) {
      let e = _ < 0;
      ((O = { x: T, y: f.y }), (k = { x: T, y: e ? D.bottom : D.top }));
    } else {
      let e = g > 0;
      ((O = { x: f.x, y: E }), (k = { x: e ? D.right : D.left, y: E }));
    }
    if (K(O, k, r, S ? [S] : [], -2) || K(O, k, i, [], -2)) continue;
    if (C) {
      let e = t.get(C),
        n = e ? G(e) : void 0;
      if (n && ke(O, n, 2)) continue;
    }
    let A = l(
        (e, t) =>
          `${e.x.toFixed(3)},${e.y.toFixed(3)}|${t.x.toFixed(3)},${t.y.toFixed(3)}`,
        `ownSegmentKey`,
      ),
      j = new Set();
    for (let e = 0; e < s.length - 1; e++) j.add(A(s[e], s[e + 1]));
    let ee = l((t, r) => {
      for (let i of e) {
        if (i === a || i.isLayoutOnly) continue;
        let e = i.points;
        if (!(!e || e.length < 2))
          for (let i = 0; i < e.length - 1; i++) {
            let a = e[i],
              o = e[i + 1];
            if (!j.has(A(a, o)) && We(t, r, a, o, n)) return !0;
          }
      }
      return !1;
    }, `segmentCrossesOtherEdge`);
    if (ee(O, k)) continue;
    if (c - 3 >= 0) {
      let e = s[c - 3],
        t = [C, S].filter((e) => !!e);
      if (K(e, O, r, t, -2) || ee(e, O)) continue;
    }
    let te = [...s.slice(0, c - 2), O, k];
    a.points = te;
    let M = a.labelNodeId;
    if (M) {
      let e = t.get(M);
      if (e) {
        let t = e.width ?? 0,
          r = e.height ?? 0;
        if (t > 0 && r > 0) {
          let i,
            a,
            o = -1;
          for (let e = 0; e < te.length - 1; e++) {
            let s = te[e],
              c = te[e + 1],
              l = Math.hypot(c.x - s.x, c.y - s.y),
              u = B(s, c, n),
              d = z(s, c, n);
            ((u && l >= t + 2) || (d && l >= r + 2)) &&
              l > o &&
              ((o = l), (i = (s.x + c.x) / 2), (a = (s.y + c.y) / 2));
          }
          i !== void 0 && a !== void 0 && ((e.x = i), (e.y = a));
        }
      }
    }
  }
}
function At(e, t) {
  let n = l((e, t) => {
      let n = e.x ?? 0,
        r = e.y ?? 0,
        i = t.x - n,
        a = t.y - r,
        o = (e.width ?? 0) / 2,
        s = (e.height ?? 0) / 2;
      return Math.abs(a) * o > Math.abs(i) * s
        ? (a < 0 && (s = -s), { x: n + (a === 0 ? 0 : (s * i) / a), y: r + s })
        : (i < 0 && (o = -o), { x: n + o, y: r + (i === 0 ? 0 : (o * a) / i) });
    }, `rectIntersect`),
    r = l((e, r) => {
      let i = W(e.points ?? []);
      if (i.length < 2) return;
      let a = r ? e.start : e.end,
        o = a ? t.get(a) : void 0,
        s = o ? G(o) : void 0;
      if (!o || !a || !s) return;
      let c = r ? i[0] : i[i.length - 1],
        l = r ? i[1] : i[i.length - 2],
        u = n(o, c),
        d = c;
      if ((Sr(l, u) && (d = l), z(u, d, Y)))
        return {
          edge: e,
          edgeId: String(e.id ?? ``),
          nodeId: a,
          atStart: r,
          orientation: `V`,
          coord: u.x,
          min: Math.min(u.y, d.y),
          max: Math.max(u.y, d.y),
          boundary: u,
          railEnd: d,
          rect: s,
        };
      if (B(u, d, Y))
        return {
          edge: e,
          edgeId: String(e.id ?? ``),
          nodeId: a,
          atStart: r,
          orientation: `H`,
          coord: u.y,
          min: Math.min(u.x, d.x),
          max: Math.max(u.x, d.x),
          boundary: u,
          railEnd: d,
          rect: s,
        };
    }, `terminalLaneFor`),
    i = l(
      (e, t) => Math.max(0, Math.min(e.max, t.max) - Math.max(e.min, t.min)),
      `projectedOverlapLength`,
    ),
    a = l(
      (e, t) =>
        e.nodeId !== t.nodeId || e.orientation !== t.orientation
          ? !1
          : e.orientation === `H`
            ? (Math.abs(e.boundary.x - e.rect.left) < 1 ||
                Math.abs(e.boundary.x - e.rect.right) < 1) &&
              z(e.boundary, t.boundary, 1)
            : (Math.abs(e.boundary.y - e.rect.top) < 1 ||
                Math.abs(e.boundary.y - e.rect.bottom) < 1) &&
              B(e.boundary, t.boundary, 1),
      `sameTerminalFace`,
    ),
    o = l(
      (e, t) =>
        e.nodeId !== t.nodeId || e.orientation !== t.orientation
          ? !1
          : i(e, t) >= X && Math.abs(e.coord - t.coord) < 0.5,
      `exactTerminalLaneConflict`,
    ),
    s = l((e, t) => {
      if (
        e.nodeId !== t.nodeId ||
        e.orientation !== t.orientation ||
        e.orientation !== `H` ||
        e.atStart === t.atStart
      )
        return !1;
      let n = i(e, t);
      if (n < X) return !1;
      let r = e.rect.bottom - e.rect.top;
      return n < r || n > 2 * r
        ? !1
        : a(e, t) && Math.abs(e.coord - t.coord) < 16;
    }, `nearTerminalLaneConflict`),
    c = l((e, t) => {
      let n = W(e.edge.points ?? []);
      if (n.length < 2) return;
      let r =
          e.orientation === `V`
            ? { x: e.boundary.x + t, y: e.boundary.y }
            : { x: e.boundary.x, y: e.boundary.y + t },
        i =
          e.orientation === `V`
            ? { x: e.railEnd.x + t, y: e.railEnd.y }
            : { x: e.railEnd.x, y: e.railEnd.y + t };
      if (
        !l(
          () =>
            Math.abs(e.boundary.y - e.rect.top) < 1 ||
            Math.abs(e.boundary.y - e.rect.bottom) < 1
              ? B(r, e.boundary, Y) &&
                r.x >= e.rect.left + 1 &&
                r.x <= e.rect.right - 1
              : Math.abs(e.boundary.x - e.rect.left) < 1 ||
                  Math.abs(e.boundary.x - e.rect.right) < 1
                ? z(r, e.boundary, Y) &&
                  r.y >= e.rect.top + 1 &&
                  r.y <= e.rect.bottom - 1
                : !1,
          `boundaryStaysOnSameFace`,
        )()
      )
        return;
      if (e.atStart) {
        let t = n.length > 1 && Ce(n[1], e.railEnd, Y),
          a = n.slice(t ? 2 : 1),
          o = a[0];
        return o && !Sr(o, i) ? void 0 : [r, i, ...a];
      }
      let a = n.length > 1 && Ce(n[n.length - 2], e.railEnd, Y),
        o = n.slice(0, a ? -2 : -1),
        s = o[o.length - 1];
      if (!s || Sr(s, i)) return [...o, i, r];
    }, `shiftedCandidate`),
    u = l((e) => {
      let n = e.edge,
        r = W(n.points ?? []);
      if (r.length !== 2) return !1;
      let i = n.start,
        a = n.end,
        o = i ? t.get(i) : void 0,
        s = a ? t.get(a) : void 0;
      if (!o || !s) return !1;
      let c = o.x ?? 0,
        l = o.y ?? 0,
        u = s.x ?? 0,
        d = s.y ?? 0,
        [f, p] = r;
      return (
        (B(f, p, Y) && Math.abs(l - d) < 1 && Math.abs(c - u) > 1) ||
        (z(f, p, Y) && Math.abs(c - u) < 1 && Math.abs(l - d) > 1)
      );
    }, `laneIsStraightCollinearConnector`),
    d = [-7, 7, -14, 14, -21, 21];
  for (let t = 0; t < 8; t++) {
    let t = e
        .filter((e) => !e.isLayoutOnly)
        .flatMap((e) => [r(e, !0), r(e, !1)])
        .filter((e) => !!e),
      n = !1;
    for (let e = 0; e < t.length && !n; e++)
      for (let i = e + 1; i < t.length && !n; i++) {
        let a = t[e],
          l = t[i];
        if (a.edge === l.edge || !(o(a, l) || s(a, l))) continue;
        let f = !o(a, l),
          p = [a, l].sort((e, t) => {
            let n = u(e),
              r = u(t);
            return n === r
              ? Number(!t.atStart) - Number(!e.atStart)
              : Number(n) - Number(r);
          });
        for (let e of p) {
          for (let i of d) {
            let a = c(e, i);
            if (!a) continue;
            let l = r({ ...e.edge, points: a }, e.atStart);
            if (
              l &&
              !t.some((t) => t.edge !== e.edge && (o(l, t) || (f && s(l, t))))
            ) {
              ((e.edge.points = a), (n = !0));
              break;
            }
          }
          if (n) break;
        }
      }
    if (!n) return;
  }
}
function jt(e, t) {
  let { realNodeRects: n, labelNodeRects: r } = Re(t.values()),
    i = l((t, i) => {
      let a = t.start,
        o = t.end,
        s = Z(i);
      if (s.length !== i.length - 1) return !1;
      let c = [a, o].filter((e) => !!e);
      for (let e of s)
        if (K(e.a, e.b, n, c, -2) || K(e.a, e.b, r, [], -2)) return !1;
      for (let n of e) {
        if (n === t || n.isLayoutOnly) continue;
        let e = n.points;
        if (!(!e || e.length < 2)) {
          for (let t of s)
            for (let n of Z(W(e)))
              if (we(t, n, 0.5) >= X || We(t.a, t.b, n.a, n.b, Y)) return !1;
        }
      }
      return !0;
    }, `candidateIsSafe`),
    a = l((e, t) => {
      if (t + 4 >= e.length) return;
      let n = e[t],
        r = e[t + 1],
        i = e[t + 2],
        a = e[t + 3],
        o = e[t + 4],
        s =
          V(n, r) &&
          H(r, i) &&
          V(i, a) &&
          H(a, o) &&
          z(n, a, Y) &&
          z(n, o, Y) &&
          z(r, i, Y) &&
          (r.x - n.x) * (a.x - i.x) < 0,
        c =
          H(n, r) &&
          V(r, i) &&
          H(i, a) &&
          V(a, o) &&
          B(n, a, Y) &&
          B(n, o, Y) &&
          B(r, i, Y) &&
          (r.y - n.y) * (a.y - i.y) < 0;
      if (s || c) return W([...e.slice(0, t + 1), o, ...e.slice(t + 5)]);
      if (t + 5 >= e.length) return;
      let l = e[t + 5],
        u =
          H(n, r) &&
          V(r, i) &&
          H(i, a) &&
          V(a, o) &&
          H(o, l) &&
          z(n, o, Y) &&
          z(n, l, Y) &&
          z(i, a, Y) &&
          (i.x - r.x) * (o.x - a.x) < 0,
        d =
          V(n, r) &&
          H(r, i) &&
          V(i, a) &&
          H(a, o) &&
          V(o, l) &&
          B(n, o, Y) &&
          B(n, l, Y) &&
          B(i, a, Y) &&
          (i.y - r.y) * (o.y - a.y) < 0;
      if (u || d) return W([...e.slice(0, t + 1), l, ...e.slice(t + 6)]);
    }, `withoutDogleg`);
  for (let t = 0; t < 8; t++) {
    let t = !1;
    for (let n of e) {
      if (n.isLayoutOnly) continue;
      let e = W(n.points ?? []);
      for (let r = 0; r <= e.length - 5; r++) {
        let o = a(e, r);
        if (o && i(n, o)) {
          ((n.points = o), (t = !0));
          break;
        }
      }
      if (t) break;
    }
    if (!t) return;
  }
}
function Mt(e, t) {
  let { realNodeRects: n, labelNodeRects: r } = Re(t.values()),
    i = e.filter((e) => !e.isLayoutOnly),
    a = l((e, t, n) => W(e === t ? (n ?? []) : (e.points ?? [])), `pointsFor`),
    o = l((e, t) => {
      let n = 0;
      for (let r = 0; r < i.length; r++) {
        let o = Z(a(i[r], e, t));
        for (let s = r + 1; s < i.length; s++) {
          let r = Z(a(i[s], e, t));
          for (let e of o) for (let t of r) We(e.a, e.b, t.a, t.b, Y) && n++;
        }
      }
      return n;
    }, `strictCrossingCount`),
    s = l((e) => {
      let t = Z(e);
      if (t.length !== 3) return;
      let n = t[1];
      if (t[0].horizontal !== n.horizontal && t[2].horizontal !== n.horizontal)
        return {
          index: n.index,
          horizontal: n.horizontal,
          vertical: n.vertical,
          segment: n,
        };
    }, `middleRail`),
    c = l((e, t) => {
      let r = [e.start, e.end].filter((e) => !!e);
      return n.filter((e) => {
        if (r.includes(e.id)) return !1;
        let n = e.rect;
        return t.horizontal
          ? U(t.a.x, t.b.x, n.left, n.right) >= X &&
              t.a.y >= n.top - 2 &&
              t.a.y <= n.bottom + 2
          : U(t.a.y, t.b.y, n.top, n.bottom) >= X &&
              t.a.x >= n.left - 2 &&
              t.a.x <= n.right + 2;
      });
    }, `blockingRectsFor`),
    u = l((e, t, n) => {
      let r = e.map((e) => ({ ...e }));
      if (t.horizontal) ((r[t.index].y = n), (r[t.index + 1].y = n));
      else if (t.vertical) ((r[t.index].x = n), (r[t.index + 1].x = n));
      else return;
      let i = Ye(W(r));
      return Z(i).length === i.length - 1 ? i : void 0;
    }, `candidateByMovingRail`),
    d = l((e, t, s) => {
      let c = [e.start, e.end].filter((e) => !!e),
        l = Z(t);
      if (l.length !== t.length - 1) return !1;
      for (let e of l)
        if (K(e.a, e.b, n, c, -2) || K(e.a, e.b, r, [], -2)) return !1;
      for (let t of i)
        if (t !== e) {
          for (let e of l)
            for (let n of Z(a(t))) if (we(e, n, 0.5) >= X) return !1;
        }
      return o(e, t) <= s;
    }, `candidateIsSafe`);
  for (let e = 0; e < 8; e++) {
    let e = o(),
      t = !1;
    for (let n of i) {
      let r = a(n),
        i = s(r);
      if (!i) continue;
      let o = c(n, i.segment);
      if (o.length === 0) continue;
      let l = i.horizontal
        ? [
            Math.min(...o.map((e) => e.rect.top)) - 20,
            Math.max(...o.map((e) => e.rect.bottom)) + 20,
          ]
        : [
            Math.min(...o.map((e) => e.rect.left)) - 20,
            Math.max(...o.map((e) => e.rect.right)) + 20,
          ];
      for (let a of l) {
        let o = u(r, i.segment, a);
        if (o && d(n, o, e)) {
          ((n.points = o), (t = !0));
          break;
        }
      }
      if (t) break;
    }
    if (!t) return;
  }
}
function Nt(e, t) {
  let n = l((e) => {
      let t = e.groupTitleRect;
      if (
        !(
          !t ||
          typeof t.left != `number` ||
          typeof t.right != `number` ||
          typeof t.top != `number` ||
          typeof t.bottom != `number` ||
          !Number.isFinite(t.left) ||
          !Number.isFinite(t.right) ||
          !Number.isFinite(t.top) ||
          !Number.isFinite(t.bottom) ||
          t.right <= t.left ||
          t.bottom <= t.top
        )
      )
        return { left: t.left, right: t.right, top: t.top, bottom: t.bottom };
    }, `validTitleRect`),
    r = l((e) => {
      if (!e.isGroup || e.parentId) return;
      let t = e.direction,
        r = typeof t == `string` ? t.toUpperCase() : ``;
      if (r === `LR` || r === `RL` || r === `BT`) return;
      let i = n(e),
        a = e.y,
        o = e.height;
      if (
        !i ||
        typeof a != `number` ||
        typeof o != `number` ||
        !Number.isFinite(a) ||
        !Number.isFinite(o) ||
        o <= 0
      )
        return;
      let s = i.right - i.left,
        c = i.bottom - i.top;
      if (!(c <= 0 || s < c)) return { node: e, rect: i };
    }, `topLaneTitleFor`),
    i = l((e, t) => {
      if (!e.horizontal) return !1;
      let n = e.a.y;
      return n <= t.top + Y || n >= t.bottom - Y
        ? !1
        : U(e.a.x, e.b.x, t.left, t.right) >= X;
    }, `horizontalSegmentIntersectsTitle`),
    a = [...t.values()].map(r).filter((e) => !!e);
  if (a.length === 0) return;
  let o = 0;
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let e = W(t.points ?? []);
    for (let t of Z(e))
      for (let e of a)
        i(t, e.rect) && (o = Math.max(o, e.rect.bottom - t.a.y + 4));
  }
  if (!(o <= Y))
    for (let e of a) {
      let t = e.node.y,
        n = e.node.height;
      typeof t != `number` ||
        typeof n != `number` ||
        !Number.isFinite(t) ||
        !Number.isFinite(n) ||
        n <= 0 ||
        ((e.node.y = t - o / 2),
        (e.node.height = n + o),
        (e.node.groupTitleRect = {
          ...e.rect,
          top: e.rect.top - o,
          bottom: e.rect.bottom - o,
        }));
    }
}
function Pt(e, t) {
  let n = l((e) => {
      let t = e.groupTitleRect;
      if (
        !(
          !t ||
          typeof t.left != `number` ||
          typeof t.right != `number` ||
          typeof t.top != `number` ||
          typeof t.bottom != `number` ||
          !Number.isFinite(t.left) ||
          !Number.isFinite(t.right) ||
          !Number.isFinite(t.top) ||
          !Number.isFinite(t.bottom) ||
          t.right <= t.left ||
          t.bottom <= t.top
        )
      )
        return { left: t.left, right: t.right, top: t.top, bottom: t.bottom };
    }, `validTitleRect`),
    r = l((e) => {
      if (!e.isGroup || e.parentId || e.direction !== `LR`) return;
      let t = n(e),
        r = e.x,
        i = e.width;
      if (
        !t ||
        typeof r != `number` ||
        typeof i != `number` ||
        !Number.isFinite(r) ||
        !Number.isFinite(i) ||
        i <= 0
      )
        return;
      let a = t.right - t.left,
        o = t.bottom - t.top;
      if (!(a <= 0 || o < a)) return { node: e, rect: t };
    }, `leftLaneTitleFor`),
    i = l((e, t) => {
      if (!e.vertical) return !1;
      let n = e.a.x;
      return n <= t.left + Y || n >= t.right - Y
        ? !1
        : U(e.a.y, e.b.y, t.top, t.bottom) >= X;
    }, `verticalSegmentIntersectsTitle`),
    a = l((e, t) => {
      if (!e.horizontal) return !1;
      let n = e.a.y;
      return n <= t.top + Y || n >= t.bottom - Y
        ? !1
        : U(e.a.x, e.b.x, t.left, t.right) >= X;
    }, `horizontalSegmentIntersectsTitle`),
    o = [...t.values()].map(r).filter((e) => !!e);
  if (o.length === 0) return;
  let s = 0;
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let e = W(t.points ?? []);
    for (let t of Z(e))
      for (let e of o)
        if (i(t, e.rect)) s = Math.max(s, e.rect.right - t.a.x + 4);
        else if (a(t, e.rect)) {
          let n = Math.min(t.a.x, t.b.x);
          s = Math.max(s, e.rect.right - n + 4);
        }
  }
  if (!(s <= Y))
    for (let e of o) {
      let t = e.node.x,
        n = e.node.width;
      typeof t != `number` ||
        typeof n != `number` ||
        !Number.isFinite(t) ||
        !Number.isFinite(n) ||
        n <= 0 ||
        ((e.node.x = t - s / 2),
        (e.node.width = n + s),
        (e.node.groupTitleRect = {
          ...e.rect,
          left: e.rect.left - s,
          right: e.rect.right - s,
        }));
    }
}
function Ft(e, t) {
  let { realNodeRects: n } = Re(t.values()),
    r = e.filter((e) => !e.isLayoutOnly),
    i = l(
      (e, t = new Map()) => W(t.get(e) ?? e.points ?? []),
      `replacementPointsFor`,
    ),
    a = l((e = new Map()) => {
      let t = 0;
      for (let n = 0; n < r.length; n++) {
        let a = Z(i(r[n], e));
        for (let o = n + 1; o < r.length; o++) {
          let n = Z(i(r[o], e));
          for (let e of a) for (let r of n) We(e.a, e.b, r.a, r.b, Y) && t++;
        }
      }
      return t;
    }, `crossingCount`),
    o = l(
      (e = new Map()) => r.reduce((t, n) => t + Ee(i(n, e)), 0),
      `totalBends`,
    ),
    s = l((e) => {
      let t = i(e);
      if (t.length < 4) return;
      let n = t[t.length - 2],
        r = t[t.length - 1];
      if (V(n, r, Y) || H(n, r, Y)) return { tailStart: n, terminal: r };
    }, `terminalTailFor`),
    c = l((e, t) => {
      let n = i(e);
      if (n.length < 3) return;
      let r = n[0],
        a = n[1],
        o;
      if (V(r, a, Y)) o = { x: a.x, y: t.tailStart.y };
      else if (H(r, a, Y)) o = { x: t.tailStart.x, y: a.y };
      else return;
      let s = Ye(W([r, a, o, t.tailStart, t.terminal]));
      return Z(s).length === s.length - 1 ? s : void 0;
    }, `candidateWithDestinationTail`),
    u = l((e, t) => {
      let r = [e.start, e.end].filter((e) => !!e);
      for (let e of Z(t)) if (K(e.a, e.b, n, r, -2)) return !0;
      return !1;
    }, `pathHasNodeHit`),
    d = l((e, t, n) => {
      for (let a of r)
        if (a !== e) {
          for (let e of Z(t))
            for (let t of Z(i(a, n))) if (we(e, t, 0.5) >= X) return !0;
        }
      return !1;
    }, `pathHasSharedTrack`),
    f = l((e, t, n) => !u(e, t) && !d(e, t, n), `candidateIsSafe`),
    p = l(() => {
      let e = new Map();
      for (let n of r) {
        let r = n.end;
        if (!r || !t.has(r) || i(n).length < 4) continue;
        let a = e.get(r) ?? [];
        (a.push(n), e.set(r, a));
      }
      return e;
    }, `edgesByDestination`);
  for (let e = 0; e < 4; e++) {
    let e = a();
    if (e === 0) return;
    let t = o(),
      n,
      r = e,
      i = t;
    for (let t of p().values())
      for (let l = 0; l < t.length; l++)
        for (let u = l + 1; u < t.length; u++) {
          let d = t[l],
            p = t[u],
            m = s(d),
            h = s(p);
          if (!m || !h) continue;
          let g = c(d, h),
            _ = c(p, m);
          if (!g || !_) continue;
          let v = new Map([
            [d, g],
            [p, _],
          ]);
          if (!f(d, g, v) || !f(p, _, v)) continue;
          let y = a(v),
            b = o(v);
          y >= e || y > r || (y === r && b >= i) || ((n = v), (r = y), (i = b));
        }
    if (!n) return;
    for (let [e, t] of n) e.points = t;
  }
}
function It(e, t) {
  let { realNodeRects: n, labelNodeRects: r } = Re(t.values()),
    i = e.filter((e) => !e.isLayoutOnly),
    a = l(
      (e, t = new Map()) => W(t.get(e) ?? e.points ?? []),
      `replacementPointsFor`,
    ),
    o = l((e = new Map()) => {
      let t = 0;
      for (let n = 0; n < i.length; n++) {
        let r = Z(a(i[n], e));
        for (let o = n + 1; o < i.length; o++) {
          let n = Z(a(i[o], e));
          for (let e of r) for (let r of n) We(e.a, e.b, r.a, r.b, Y) && t++;
        }
      }
      return t;
    }, `strictCrossingCount`),
    s = l(
      (e = new Map()) => i.reduce((t, n) => t + Ee(a(n, e)), 0),
      `totalBends`,
    ),
    c = l((e) => {
      let n = e.start,
        r = e.end,
        i = n ? t.get(n) : void 0,
        a = r ? t.get(r) : void 0,
        o = i ? G(i) : void 0,
        s = a ? G(a) : void 0;
      return o && s ? { src: o, dst: s } : void 0;
    }, `endpointRectsFor`),
    u = l((e, t, n) => {
      if (n.index <= 0 || n.index + 1 >= t.length - 1) return;
      let r = c(e);
      if (r) {
        if (n.vertical) {
          let i = n.a.x,
            a = Math.min(r.src.left, r.dst.left),
            o = Math.max(r.src.right, r.dst.right),
            s = i < a - Y ? `left` : i > o + Y ? `right` : void 0;
          return s
            ? {
                edge: e,
                points: t,
                segmentIndex: n.index,
                axis: `vertical`,
                side: s,
                coord: i,
                min: Math.min(n.a.y, n.b.y),
                max: Math.max(n.a.y, n.b.y),
              }
            : void 0;
        }
        if (n.horizontal) {
          let i = n.a.y,
            a = Math.min(r.src.top, r.dst.top),
            o = Math.max(r.src.bottom, r.dst.bottom),
            s = i < a - Y ? `top` : i > o + Y ? `bottom` : void 0;
          return s
            ? {
                edge: e,
                points: t,
                segmentIndex: n.index,
                axis: `horizontal`,
                side: s,
                coord: i,
                min: Math.min(n.a.x, n.b.x),
                max: Math.max(n.a.x, n.b.x),
              }
            : void 0;
        }
      }
    }, `externalRailForSegment`),
    d = l(() => {
      let e = [];
      for (let t of i) {
        let n = a(t);
        for (let r of Z(n)) {
          let i = u(t, n, r);
          i && e.push(i);
        }
      }
      return e;
    }, `collectExternalRails`),
    f = l(
      (e, t) =>
        e.edge !== t.edge &&
        e.axis === t.axis &&
        e.side === t.side &&
        U(e.min, e.max, t.min, t.max) >= X,
      `railsInteract`,
    ),
    p = l((e) => {
      let t = [],
        n = new Set();
      for (let r of e) {
        if (n.has(r)) continue;
        let i = [r],
          a = [];
        for (n.add(r); i.length > 0; ) {
          let t = i.pop();
          a.push(t);
          for (let r of e) !n.has(r) && f(t, r) && (n.add(r), i.push(r));
        }
        a.length > 1 && t.push(a);
      }
      return t;
    }, `connectedComponents`),
    m = l((e) => {
      let t = [];
      for (let n of e)
        t.some((e) => Math.abs(e - n.coord) < Y) || t.push(n.coord);
      for (; t.length < e.length; ) {
        let n = Math.min(...t),
          r = Math.max(...t),
          i = e[0].side;
        t.push(
          i === `left` || i === `top`
            ? n - 12 * (e.length - t.length)
            : r + 12 * (e.length - t.length),
        );
      }
      return t;
    }, `uniqueCoordsFor`),
    h = l((e) => {
      let t = e.map((e) => e.coord),
        n = m(e),
        r = [];
      if (e.length <= 6) {
        let i = Array(n.length).fill(!1),
          a = [],
          o = l(() => {
            if (a.length === e.length) {
              a.some((e, n) => Math.abs(e - t[n]) >= Y) && r.push([...a]);
              return;
            }
            for (let [e, t] of n.entries())
              i[e] || ((i[e] = !0), a.push(t), o(), a.pop(), (i[e] = !1));
          }, `visit`);
        return (o(), r);
      }
      for (let e = 0; e < t.length; e++)
        for (let n = e + 1; n < t.length; n++) {
          let i = [...t];
          (([i[e], i[n]] = [i[n], i[e]]), r.push(i));
        }
      return r;
    }, `coordinateAssignmentsFor`),
    g = l((e, t) => {
      let n = new Map();
      for (let [r, i] of e.entries()) {
        let e = t[r],
          a = n.get(i.edge) ?? i.points.map((e) => ({ x: e.x, y: e.y }));
        (i.axis === `vertical`
          ? ((a[i.segmentIndex].x = e), (a[i.segmentIndex + 1].x = e))
          : ((a[i.segmentIndex].y = e), (a[i.segmentIndex + 1].y = e)),
          n.set(i.edge, a));
      }
      let r = new Map();
      for (let [e, t] of n) {
        let n = Ye(W(t));
        if (Z(n).length !== n.length - 1) return;
        r.set(e, n);
      }
      return r;
    }, `replacementsForAssignment`),
    _ = l((e) => {
      for (let [t, i] of e) {
        let e = [t.start, t.end].filter((e) => !!e);
        for (let t of Z(i))
          if (K(t.a, t.b, n, e, -2) || K(t.a, t.b, r, [], -2)) return !1;
      }
      for (let t = 0; t < i.length; t++) {
        let n = i[t],
          r = e.has(n),
          o = Z(a(n, e));
        for (let n = t + 1; n < i.length; n++) {
          let t = i[n];
          if (!r && !e.has(t)) continue;
          let s = Z(a(t, e));
          for (let e of o) for (let t of s) if (we(e, t, 0.5) >= X) return !1;
        }
      }
      return !0;
    }, `candidateIsSafe`);
  for (let e = 0; e < 4; e++) {
    let e = o();
    if (e === 0) return;
    let t,
      n = e,
      r = s(),
      i = 1 / 0;
    for (let a of p(d()))
      for (let c of h(a)) {
        let l = g(a, c);
        if (!l || !_(l)) continue;
        let u = o(l);
        if (u >= e) continue;
        let d = s(l),
          f = a.reduce((e, t, n) => e + Math.abs(c[n] - t.coord), 0);
        u > n ||
          (u === n && (d > r || (d === r && f >= i))) ||
          ((t = l), (n = u), (r = d), (i = f));
      }
    if (!t) return;
    for (let [e, n] of t) e.points = n;
  }
}
function Lt(e, t) {
  let { realNodeRects: n, labelNodeRects: r } = Re(t.values()),
    i = e.filter((e) => !e.isLayoutOnly),
    a = l((e, t, n) => W(e === t ? (n ?? []) : (e.points ?? [])), `pointsFor`),
    o = l(
      (e) =>
        Z(e).reduce((e, t) => {
          let n = t.a.x - t.b.x,
            r = t.a.y - t.b.y;
          return e + Math.hypot(n, r);
        }, 0),
      `pathLength`,
    ),
    s = l((e, t) => {
      let n = 0;
      for (let r = 0; r < i.length; r++) {
        let o = Z(a(i[r], e, t));
        for (let s = r + 1; s < i.length; s++) {
          let r = Z(a(i[s], e, t));
          for (let e of o) for (let t of r) We(e.a, e.b, t.a, t.b, Y) && n++;
        }
      }
      return n;
    }, `strictCrossingCount`),
    c = l((e, t) => {
      if (e.horizontal) {
        let n = e.a.y;
        return (
          (Math.abs(n - t.top) < 1 || Math.abs(n - t.bottom) < 1) &&
          U(e.a.x, e.b.x, t.left, t.right) >= X
        );
      }
      if (e.vertical) {
        let n = e.a.x;
        return (
          (Math.abs(n - t.left) < 1 || Math.abs(n - t.right) < 1) &&
          U(e.a.y, e.b.y, t.top, t.bottom) >= X
        );
      }
      return !1;
    }, `segmentRunsAlongRectBorder`),
    u = l((e) => {
      let n = [e.start, e.end].filter((e) => !!e),
        r = [];
      for (let e of n) {
        let n = t.get(e),
          i = n ? G(n) : void 0;
        i && r.push(i);
      }
      return r;
    }, `endpointRectsFor`),
    d = l((e, t) => {
      if (t + 3 >= e.length) return [];
      let n = e[t],
        r = e[t + 1],
        i = e[t + 2],
        a = e[t + 3],
        o = V(n, r, Y) && H(r, i, Y) && V(i, a, Y),
        s = H(n, r, Y) && V(r, i, Y) && H(i, a, Y);
      if (
        (!o && !s) ||
        !(o
          ? Math.sign(r.x - n.x) !== Math.sign(a.x - i.x)
          : Math.sign(r.y - n.y) !== Math.sign(a.y - i.y))
      )
        return [];
      let c =
          z(n, a, Y) || B(n, a, Y)
            ? []
            : [
                { x: n.x, y: a.y },
                { x: a.x, y: n.y },
              ],
        l =
          c.length === 0
            ? [[...e.slice(0, t + 1), ...e.slice(t + 3)]]
            : c.map((n) => [...e.slice(0, t + 1), n, ...e.slice(t + 3)]),
        u = new Set();
      return l
        .map((e) => Ye(W(e)))
        .filter((e) => {
          if (Z(e).length !== e.length - 1 || !e.some((e) => Ce(e, a, Y)))
            return !1;
          let t = e.map((e) => `${e.x.toFixed(3)},${e.y.toFixed(3)}`).join(`|`);
          return !u.has(t) && (u.add(t), !0);
        });
    }, `shortcutCandidatesAt`),
    f = l((e, t, o) => {
      let l = [e.start, e.end].filter((e) => !!e),
        d = u(e);
      for (let e of Z(t))
        if (
          K(e.a, e.b, n, l, -2) ||
          K(e.a, e.b, r, [], -2) ||
          d.some((t) => c(e, t))
        )
          return !1;
      for (let n of i)
        if (n !== e) {
          for (let e of Z(t))
            for (let t of Z(a(n))) if (we(e, t, 0.5) >= X) return !1;
        }
      return s(e, t) <= o;
    }, `candidateIsSafe`);
  for (let e = 0; e < 8; e++) {
    let e = s(),
      t,
      n,
      r = e,
      c = 1 / 0,
      l = 1 / 0;
    for (let u of i) {
      let i = a(u),
        p = Ee(i, Y),
        m = o(i);
      for (let a = 0; a <= i.length - 4; a++)
        for (let h of d(i, a)) {
          let i = Ee(h, Y),
            a = o(h);
          if (!(i < p || (i === p && a < m - Y)) || !f(u, h, e)) continue;
          let d = s(u, h);
          d > r ||
            (d === r && (i > c || (i === c && a >= l))) ||
            ((t = u), (n = h), (r = d), (c = i), (l = a));
        }
    }
    if (!t || !n) return;
    t.points = n;
  }
}
function Rt(e, t) {
  let n = [];
  for (let e of t.values()) {
    if (e.isGroup || e.isEdgeLabel) continue;
    let t = e.x ?? 0,
      r = e.y ?? 0,
      i = G(e);
    i && n.push({ id: String(e.id ?? ``), cx: t, cy: r, rect: i });
  }
  if (n.length === 0) return;
  let r = new Map(n.map((e) => [e.id, e])),
    i = n.map((e) => ({ id: e.id, rect: e.rect })),
    a = [`top`, `bottom`, `left`, `right`],
    o = {
      top: Math.min(...n.map((e) => e.rect.top)) - 20,
      bottom: Math.max(...n.map((e) => e.rect.bottom)) + 20,
      left: Math.min(...n.map((e) => e.rect.left)) - 20,
      right: Math.max(...n.map((e) => e.rect.right)) + 20,
    },
    s = e.filter((e) => !e.isLayoutOnly),
    c = new Map(s.map((e, t) => [e, t])),
    u = l((e) => {
      let t = e === `left` || e === `top` ? -1 : 1,
        n = [];
      for (let r = 0; r <= 2; r++) n.push(o[e] + t * 20 * r);
      return n;
    }, `outwardTracksForSide`),
    d = l(
      (e, t = new Map()) => W(t.get(e) ?? e.points ?? []),
      `replacementPointsFor`,
    ),
    f = l((e, t) => {
      let n = 0;
      for (let r of e) for (let e of t) We(r.a, r.b, e.a, e.b, Y) && n++;
      return n;
    }, `crossingCountBetweenSegments`),
    p = l((e, t) => f(Z(e), Z(t)), `crossingCountBetweenPaths`),
    m = l((e = new Map()) => {
      let t = 0,
        n = [],
        r = new Set(),
        i = [],
        a = l((e) => {
          r.has(e) || (r.add(e), i.push(e));
        }, `addEdge`);
      for (let r = 0; r < s.length; r++) {
        let i = s[r],
          o = d(i, e);
        for (let c = r + 1; c < s.length; c++) {
          let r = s[c],
            l = p(o, d(r, e));
          l > 0 &&
            ((t += l), n.push({ first: i, second: r, count: l }), a(i), a(r));
        }
      }
      return (
        i.sort((e, t) => (c.get(e) ?? 0) - (c.get(t) ?? 0)),
        { count: t, pairs: n, edgeSet: r, edges: i }
      );
    }, `crossingSnapshot`),
    h = l((e, t) => {
      let n = new Set(t.keys());
      if (n.size === 0) return e.count;
      let r = 0;
      for (let t of e.pairs)
        (n.has(t.first) || n.has(t.second)) && (r += t.count);
      let i = 0;
      for (let e = 0; e < s.length; e++) {
        let r = s[e],
          a = n.has(r),
          o = d(r, t);
        for (let r = e + 1; r < s.length; r++) {
          let e = s[r];
          (a || n.has(e)) && (i += p(o, d(e, t)));
        }
      }
      return e.count - r + i;
    }, `crossingCountWithReplacements`),
    g = l((e) => {
      let t = new Map();
      for (let n of e.pairs) {
        let e = t.get(n.first) ?? new Set();
        (e.add(n.second), t.set(n.first, e));
        let r = t.get(n.second) ?? new Set();
        (r.add(n.first), t.set(n.second, r));
      }
      let n = [],
        r = new Set();
      for (let i of e.edges) {
        if (r.has(i)) continue;
        let e = [i],
          a = [];
        for (r.add(i); e.length > 0; ) {
          let n = e.pop();
          a.push(n);
          for (let i of t.get(n) ?? []) r.has(i) || (r.add(i), e.push(i));
        }
        (a.sort((e, t) => (c.get(e) ?? 0) - (c.get(t) ?? 0)),
          a.length > 1 && n.push(a));
      }
      return n;
    }, `crossingComponents`),
    _ = l((e) => [e.start, e.end].filter((e) => !!e), `endpointIdsFor`),
    v = l((e) => {
      let t = [];
      for (let n of g(e)) {
        let e = new Set(n),
          r = new Set(n.flatMap((e) => _(e))),
          i = [...n];
        for (let t of s) e.has(t) || (_(t).some((e) => r.has(e)) && i.push(t));
        (i.sort((e, t) => (c.get(e) ?? 0) - (c.get(t) ?? 0)), t.push(i));
      }
      return t;
    }, `pairSearchGroups`),
    y = l(
      (e, t, n) => h(e, new Map([[t, n]])),
      `crossingCountWithSingleReplacement`,
    ),
    b = l((e) => {
      let t = new Map();
      for (let n of e.pairs)
        (t.set(n.first, (t.get(n.first) ?? 0) + n.count),
          t.set(n.second, (t.get(n.second) ?? 0) + n.count));
      return t;
    }, `currentCrossingsByEdge`),
    x = l(
      (e) =>
        e.slice(1).reduce((t, n, r) => {
          let i = e[r];
          return t + Math.abs(n.x - i.x) + Math.abs(n.y - i.y);
        }, 0),
      `pathLength`,
    ),
    S = l(
      (e = new Map()) => s.reduce((t, n) => t + Ee(d(n, e)), 0),
      `totalBends`,
    ),
    C = l(
      (e = new Map()) => s.reduce((t, n) => t + x(d(n, e)), 0),
      `totalLength`,
    ),
    w = l((e, t, n = new Map()) => {
      let r = Z(t);
      for (let t of s)
        if (t !== e) {
          for (let e of r)
            for (let r of Z(d(t, n))) if (we(e, r, 0.5) >= X) return !0;
        }
      return !1;
    }, `pathHasSegmentConflict`),
    T = l((e, t) => {
      let n = [e.start, e.end].filter((e) => !!e);
      for (let e of Z(t)) if (K(e.a, e.b, i, n, -2)) return !0;
      return !1;
    }, `pathHitsNode`),
    E = l((e, t) => {
      let n = Ye(W(t));
      Z(n).length === n.length - 1 && e.push(n);
    }, `pushOrthogonalCandidate`),
    D = l((e) => e === `left` || e === `right`, `sideIsHorizontal`),
    O = l((e, t, n) => {
      switch (t) {
        case `left`:
          return Math.min(e.x, n.x) - 20;
        case `right`:
          return Math.max(e.x, n.x) + 20;
        case `top`:
          return Math.min(e.y, n.y) - 20;
        case `bottom`:
          return Math.max(e.y, n.y) + 20;
      }
    }, `localTrackForSameSide`),
    k = l((e, t, n, r) => {
      let i = n === `left` || n === `top` ? -1 : 1,
        a = [O(t, n, r), o[n]];
      for (let o of a)
        for (let a = 0; a <= 2; a++) E(e, Ie(t, n, r, o + i * 20 * a));
    }, `addSameSideCandidates`),
    A = l((e, t, n, r, i) => {
      for (let a of u(n))
        for (let n of u(i))
          E(e, [t, { x: a, y: t.y }, { x: a, y: n }, { x: r.x, y: n }, r]);
    }, `addHorizontalToVerticalCandidates`),
    j = l((e, t, n, r, i) => {
      for (let a of u(n))
        for (let n of u(i))
          E(e, [t, { x: t.x, y: a }, { x: n, y: a }, { x: n, y: r.y }, r]);
    }, `addVerticalToHorizontalCandidates`),
    ee = l((e, t, n, r, i) => {
      let a = [...u(`top`), ...u(`bottom`)];
      for (let o of u(n))
        for (let n of u(i))
          for (let i of a)
            E(e, [
              t,
              { x: o, y: t.y },
              { x: o, y: i },
              { x: n, y: i },
              { x: n, y: r.y },
              r,
            ]);
    }, `addHorizontalPairCandidates`),
    te = l((e, t, n, r, i) => {
      let a = [...u(`left`), ...u(`right`)];
      for (let o of u(n))
        for (let n of u(i))
          for (let i of a)
            E(e, [
              t,
              { x: t.x, y: o },
              { x: i, y: o },
              { x: i, y: n },
              { x: r.x, y: n },
              r,
            ]);
    }, `addVerticalPairCandidates`),
    M = l((e) => {
      let t = new Set();
      return e
        .map((e) => W(e))
        .filter((e) => {
          let n = e.map((e) => `${e.x.toFixed(3)},${e.y.toFixed(3)}`).join(`|`);
          return t.has(n) || e.length < 2 ? !1 : (t.add(n), !0);
        });
    }, `dedupeCandidatePaths`),
    ne = l((e, t, n, r) => {
      let i = [],
        a = Fe(e, t, n, r, 20, Y);
      (a && E(i, a), t === r && k(i, e, t, n));
      let o = D(t),
        s = D(r);
      return (
        o && !s
          ? A(i, e, t, n, r)
          : !o && s
            ? j(i, e, t, n, r)
            : o
              ? ee(i, e, t, n, r)
              : te(i, e, t, n, r),
        M(i)
      );
    }, `buildCandidatesForSides`),
    re = l((e, t, n, r) => {
      let i = [...u(`left`), ...u(`right`)],
        o = [...u(`top`), ...u(`bottom`)];
      for (let s of a) {
        let a = Pe(r, s),
          c = s === `top` || s === `bottom` ? u(s) : o;
        for (let r of i) {
          E(e, [t, n, { x: r, y: n.y }, { x: r, y: a.y }, a]);
          for (let i of c)
            E(e, [t, n, { x: r, y: n.y }, { x: r, y: i }, { x: a.x, y: i }, a]);
        }
      }
    }, `addVerticalDepartureOuterTrackCandidates`),
    ie = l((e, t, n, r) => {
      let i = [...u(`left`), ...u(`right`)],
        o = [...u(`top`), ...u(`bottom`)];
      for (let s of a) {
        let a = Pe(r, s),
          c = s === `left` || s === `right` ? u(s) : i;
        for (let r of o) {
          E(e, [t, n, { x: n.x, y: r }, { x: a.x, y: r }, a]);
          for (let i of c)
            E(e, [t, n, { x: n.x, y: r }, { x: i, y: r }, { x: i, y: a.y }, a]);
        }
      }
    }, `addHorizontalDepartureOuterTrackCandidates`),
    N = l((e) => {
      let t = e.start,
        n = e.end,
        i = n ? r.get(n) : void 0;
      if (!t || !i) return [];
      let a = W(e.points ?? []);
      if (a.length < 4) return [];
      let o = a[0],
        s = a[1],
        c = [];
      return (H(o, s, Y) ? re(c, o, s, i) : V(o, s, Y) && ie(c, o, s, i), c);
    }, `terminalPreservingOuterTrackCandidates`),
    ae = l((e) => {
      let t = e.start,
        n = e.end,
        i = t ? r.get(t) : void 0,
        o = n ? r.get(n) : void 0;
      if (!i || !o) return [];
      let s = [];
      for (let e of a) {
        let t = Pe(i, e);
        for (let n of a) s.push(...ne(t, e, Pe(o, n), n));
      }
      return (s.push(...N(e)), s);
    }, `candidatePathsFor`),
    oe = l(() => new Map(s.map((e) => [e, Z(d(e))])), `currentSegmentsByEdge`),
    P = l((e, t, n) => {
      let r = new Set();
      for (let i of s) {
        if (i === e) continue;
        let a = n.get(i) ?? Z(d(i));
        t.some((e) => a.some((t) => we(e, t, 0.5) >= X)) && r.add(i);
      }
      return r;
    }, `sharedTrackConflictsFor`),
    se = l((e, t, n, r) => {
      let i = new Set();
      return ae(e)
        .map((e) => Ye(W(e)))
        .filter((t) => {
          if (T(e, t)) return !1;
          let n = t.map((e) => `${e.x.toFixed(3)},${e.y.toFixed(3)}`).join(`|`);
          return i.has(n) || t.length < 2 ? !1 : (i.add(n), !0);
        })
        .map((i) => {
          let a = Z(i),
            o = 0;
          for (let t of s) t !== e && (o += f(a, n.get(t) ?? Z(d(t))));
          return {
            candidate: i,
            candidateSegments: a,
            crossings: t.count - (r.get(e) ?? 0) + o,
            bends: Ee(i, Y),
            totalBends: Ee(i),
            length: x(i),
          };
        })
        .filter(({ crossings: e }) => e <= t.count)
        .sort(
          (e, t) =>
            e.crossings - t.crossings ||
            e.bends - t.bends ||
            e.length - t.length,
        )
        .slice(0, 48)
        .map((t) => ({
          path: t.candidate,
          segments: t.candidateSegments,
          sharedTrackConflicts: P(e, t.candidateSegments, n),
          totalBends: t.totalBends,
          length: t.length,
        }));
    }, `pairCandidatesFor`),
    ce = l((e, t, n, r, i, a) => {
      let o = 0;
      for (let n of e.pairs)
        (n.first === t || n.second === t || n.first === r || n.second === r) &&
          (o += n.count);
      let c = f(n.segments, i.segments);
      for (let e of s) {
        if (e === t || e === r) continue;
        let o = a.get(e) ?? Z(d(e));
        c += f(n.segments, o) + f(i.segments, o);
      }
      return e.count - o + c;
    }, `pairCrossingCount`),
    le = l((e, t) => {
      for (let n of e.sharedTrackConflicts) if (n !== t) return !1;
      return !0;
    }, `conflictsOnlyWith`),
    ue = l(
      (e, t) =>
        e.segments.some((e) => t.segments.some((t) => we(e, t, 0.5) >= X)),
      `candidatesShareTrack`,
    ),
    de = l(
      (e, t, n, r) => le(t, n.edge) && le(r, e.edge) && !ue(t, r),
      `pairCandidatesAreCompatible`,
    ),
    fe = l((e, t, n, r, i) => {
      let a = ce(e.current, t.edge, n, r.edge, i, e.baseSegments);
      if (!(a >= e.current.count))
        return {
          replacements: new Map([
            [t.edge, n.path],
            [r.edge, i.path],
          ]),
          crossings: a,
          bends:
            e.currentBends -
            (e.baseBendsByEdge.get(t.edge) ?? 0) -
            (e.baseBendsByEdge.get(r.edge) ?? 0) +
            n.totalBends +
            i.totalBends,
          length:
            e.currentLength -
            (e.baseLengthByEdge.get(t.edge) ?? 0) -
            (e.baseLengthByEdge.get(r.edge) ?? 0) +
            n.length +
            i.length,
        };
    }, `scorePairReplacement`),
    pe = l(
      (e, t) =>
        e.crossings < t.crossings ||
        (e.crossings === t.crossings &&
          (e.bends < t.bends || (e.bends === t.bends && e.length < t.length))),
      `pairScoreIsBetter`,
    ),
    F = l((e, t, n, r) => {
      let i = r;
      for (let r of t.candidates)
        for (let a of n.candidates) {
          if (!de(t, r, n, a)) continue;
          let o = fe(e, t, r, n, a);
          o && pe(o, i) && (i = o);
        }
      return i;
    }, `bestScoreForOptionPair`),
    I = l((e) => {
      let t = S(),
        n = C(),
        r = oe(),
        i = b(e),
        a = new Map(s.map((e) => [e, Ee(d(e))])),
        o = new Map(s.map((e) => [e, x(d(e))])),
        c = new Map(),
        l = v(e);
      for (let t of l)
        for (let n of t) {
          if (c.has(n)) continue;
          let t = se(n, e, r, i);
          t.length > 0 && c.set(n, { edge: n, candidates: t });
        }
      let u = {
          replacements: new Map(),
          crossings: e.count,
          bends: t,
          length: n,
        },
        f = {
          current: e,
          currentBends: t,
          currentLength: n,
          baseBendsByEdge: a,
          baseLengthByEdge: o,
          baseSegments: r,
        };
      for (let t of l) {
        let n = new Set(t.filter((t) => e.edgeSet.has(t))),
          r = t.map((e) => c.get(e)).filter((e) => !!e);
        for (let e = 0; e < r.length; e++) {
          let t = r[e];
          for (let i = e + 1; i < r.length; i++) {
            let e = r[i];
            (n.has(t.edge) || n.has(e.edge)) && (u = F(f, t, e, u));
          }
        }
      }
      return u.replacements.size > 0 ? u.replacements : void 0;
    }, `bestPairedReplacement`);
  for (let e = 0; e < 4; e++) {
    let e = m(),
      t = e.count;
    if (t === 0) return;
    let n,
      r,
      i = t,
      a = 1 / 0;
    for (let o of e.edges) {
      let s = Ee(d(o), Y);
      for (let c of ae(o)) {
        let l = T(o, c),
          u = !l && w(o, c),
          d = y(e, o, c),
          f = Ee(c, Y);
        l ||
          u ||
          ((d < t || (d === t && f < s)) &&
            (d > i ||
              (d === i && f >= a) ||
              ((n = o), (r = c), (i = d), (a = f))));
      }
    }
    if (n && r) {
      n.points = r;
      continue;
    }
    let o = I(e);
    if (!o) return;
    for (let [e, t] of o) e.points = t;
  }
}
function zt(e, t) {
  let { nodeInfoById: n, realNodeRects: r } = Le(t),
    i = [`top`, `bottom`, `left`, `right`],
    a = {
      top: Math.min(...r.map((e) => e.rect.top)) - 20,
      bottom: Math.max(...r.map((e) => e.rect.bottom)) + 20,
      left: Math.min(...r.map((e) => e.rect.left)) - 20,
      right: Math.max(...r.map((e) => e.rect.right)) + 20,
    },
    o = l((e, t, n, r) => {
      let i = [],
        o = Fe(e, t, n, r, 20, Cr);
      return (o && i.push(o), t === r && i.push(Ie(e, t, n, a[t])), i);
    }, `buildOrthogonalPathCandidates`),
    s = l((e, t) => {
      for (let n = 0; n < e.length - 1; n++) {
        let i = e[n],
          a = e[n + 1];
        if (K(i, a, r, t, 1)) return !0;
      }
      return !1;
    }, `pathHitsNode`),
    c = l((t, n, r = !1) => {
      let i = 0,
        a = Te(t, Cr),
        o = n.start,
        s = n.end;
      for (let t of e) {
        if (t === n || t.isLayoutOnly) continue;
        let e = t.start,
          c = t.end;
        if (!r && o && s && (e === o || e === s || c === o || c === s))
          continue;
        let l = t.points;
        if (!(!l || l.length < 2))
          for (let e of a)
            for (let t of Te(l, Cr)) {
              if (Ve(e.a, e.b, t.a, t.b, Cr, Cr)) {
                i++;
                continue;
              }
              we(e, t, Cr) >= wr && i++;
            }
      }
      return i;
    }, `pathConflictCount`),
    u = l((e, t) => {
      let n = Math.abs(e.y - t.rect.top),
        r = Math.abs(e.y - t.rect.bottom),
        i = Math.abs(e.x - t.rect.left),
        a = Math.abs(e.x - t.rect.right),
        o = `top`,
        s = n;
      return (
        r < s && ((o = `bottom`), (s = r)),
        i < s && ((o = `left`), (s = i)),
        a < s && ((o = `right`), (s = a)),
        o
      );
    }, `nearestSideOfRect`),
    d = new Map(),
    f = l((e, t, n) => {
      let r = d.get(e) ?? [];
      (r.push({ side: t, edgeId: n }), d.set(e, r));
    }, `addFaceClaim`);
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let e = t.points ?? [];
    if (e.length < 1) continue;
    let r = t.id ?? ``,
      i = t.start,
      a = t.end;
    if (i) {
      let t = n.get(i);
      t && f(i, u(e[0], t), r);
    }
    if (a) {
      let t = n.get(a);
      t && f(a, u(e[e.length - 1], t), r);
    }
  }
  let p = l(
    (e, t, n) => d.get(e)?.some((e) => e.edgeId !== n && e.side === t) ?? !1,
    `faceIsClaimed`,
  );
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let e = t.points;
    if (!e || e.length < 2) continue;
    let r = Ee(e, Cr);
    if (r < 4) continue;
    let a = t.start,
      l = t.end;
    if (!a || !l) continue;
    let m = n.get(a),
      h = n.get(l);
    if (!m || !h) continue;
    let g = t.id ?? ``,
      _ = c(e, t, !0),
      v = c(e, t),
      y,
      b = _,
      x = r;
    for (let e of i) {
      if (p(a, e, g)) continue;
      let n = Pe(m, e);
      for (let r of i) {
        if (p(l, r, g)) continue;
        let i = Pe(h, r);
        for (let u of o(n, e, i, r)) {
          if (s(u, [a, l])) continue;
          let e = Ee(u, Cr);
          if (_ > 0) {
            let n = c(u, t, !0);
            if (n > b || (n === b && e >= x)) continue;
            ((b = n), (x = e), (y = u));
            continue;
          }
          c(u, t) > v || (e < x && ((x = e), (y = u)));
        }
      }
    }
    if (y) {
      t.points = y;
      let e = d.get(a);
      e &&
        d.set(
          a,
          e.filter((e) => e.edgeId !== g),
        );
      let n = d.get(l);
      (n &&
        d.set(
          l,
          n.filter((e) => e.edgeId !== g),
        ),
        f(a, u(y[0], m), g),
        f(l, u(y[y.length - 1], h), g));
    }
  }
}
function Bt(e, t) {
  let n = t ? 0 : e.length - 1,
    r = t ? 1 : -1,
    i = e[n],
    a = e[n + r];
  if (!i || !a) return;
  let o = a.x - i.x,
    s = a.y - i.y;
  if (!(Math.abs(o) + Math.abs(s) < Q)) {
    if (Math.abs(s) <= Q) {
      let e = i.x + Math.sign(o) * Tr;
      return {
        left: Math.min(i.x, e),
        right: Math.max(i.x, e),
        top: i.y - Er,
        bottom: i.y + Er,
      };
    }
    if (Math.abs(o) <= Q) {
      let e = i.y + Math.sign(s) * Tr;
      return {
        left: i.x - Er,
        right: i.x + Er,
        top: Math.min(i.y, e),
        bottom: Math.max(i.y, e),
      };
    }
    return {
      left: Math.min(i.x, a.x),
      right: Math.max(i.x, a.x),
      top: Math.min(i.y, a.y),
      bottom: Math.max(i.y, a.y),
    };
  }
}
function Vt(e) {
  return {
    left: Math.min(e.left, e.right),
    right: Math.max(e.left, e.right),
    top: Math.min(e.top, e.bottom),
    bottom: Math.max(e.top, e.bottom),
  };
}
function Ht(e, t) {
  let n = W(t);
  return [Bt(n, !0), Bt(n, !1)].some((t) => t && je(e, Vt(t)));
}
function Ut(e, t) {
  let n = [];
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let e = t.points;
    if (!(!e || e.length < 2))
      for (let r = 0; r < e.length - 1; r++)
        n.push({ edgeId: t.id, p1: e[r], p2: e[r + 1] });
  }
  let r = [],
    i = [];
  for (let e of t.values()) {
    let t = e.isGroup,
      n = e.parentId;
    if (t && !n) {
      let t = G(e);
      t && i.push({ id: e.id, rect: t });
      continue;
    }
    if (t || e.isEdgeLabel) continue;
    let a = G(e);
    a && r.push({ nodeId: e.id, rect: a });
  }
  let a = l((e, t) => {
      let n = Me(t, 3);
      for (let { nodeId: t, rect: i } of r) if (t !== e && je(n, i)) return !0;
      return !1;
    }, `labelOverlapsForeignNode`),
    o = l((e, t) => {
      let r = Me(t, 3);
      for (let t of n) if (t.edgeId !== e && Oe(t.p1, t.p2, r)) return !0;
      return !1;
    }, `labelOverlapsForeignEdge`),
    s = l((e, t, n) => a(e, n) || o(t, n), `labelOverlapsAnything`),
    c = [],
    u = l((e) => {
      for (let { id: t, rect: n } of i) if (Ae(n, e)) return t;
    }, `findContainingLane`),
    d = l(
      (e, t) => c.some((n) => n.labelId !== e && je(t, n.rect)),
      `overlapsPlacedLabel`,
    );
  for (let n of e) {
    if (n.isLayoutOnly) continue;
    let e = n.labelNodeId;
    if (!e) continue;
    let r = t.get(e);
    if (!r) continue;
    let f = n.points;
    if (!f || f.length < 2) continue;
    let p = r.width ?? 0,
      m = r.height ?? 0;
    if (p <= 0 || m <= 0) continue;
    let h = [];
    for (let e = 0; e < f.length - 1; e++) {
      let t = f[e],
        n = f[e + 1],
        r = Math.abs(t.x - n.x),
        i = Math.abs(t.y - n.y);
      (r < Q && i < Q) ||
        (r >= Q && i >= Q) ||
        h.push({
          idx: e,
          length: r + i,
          orientation: r >= Q ? `horizontal` : `vertical`,
          midX: (t.x + n.x) / 2,
          midY: (t.y + n.y) / 2,
        });
    }
    if (h.length === 0) continue;
    let g =
        h.length >= 3 ? h.filter((e) => e.idx > 0 && e.idx < h.length - 1) : h,
      _ = g.length > 0 ? g : h,
      v = p >= m ? `horizontal` : `vertical`,
      y = l(
        (e) =>
          [...e].sort((e, t) => {
            let n = e.orientation === v;
            if (n !== (t.orientation === v)) return n ? -1 : 1;
            let r = e.length >= (e.orientation === `horizontal` ? p : m) + 2;
            return r ===
              t.length >= (t.orientation === `horizontal` ? p : m) + 2
              ? t.length - e.length
              : r
                ? -1
                : 1;
          }),
        `rankSegments`,
      ),
      b = h[0],
      x = h[h.length - 1],
      S = [0.5, 0.25, 0.75, 0.05, 0.95, 0.15, 0.85, 0.1, 0.9],
      C = l((e, t) => {
        let n = f[e.idx],
          r = f[e.idx + 1];
        return { midX: n.x + (r.x - n.x) * t, midY: n.y + (r.y - n.y) * t };
      }, `anchorAtT`),
      w = l((e, t, n) => Math.min(n, Math.max(t, e)), `clamp`),
      T = l(
        (e, t) =>
          e.midX >= t.left - Q &&
          e.midX <= t.right + Q &&
          e.midY >= t.top - Q &&
          e.midY <= t.bottom + Q,
        `pointInsideRectInclusive`,
      ),
      E = l((e) => {
        let t = Ne(e.midX, e.midY, p, m),
          n = u(t);
        if (n) return { laneId: n, anchor: e, rect: t };
        let r = i.find(({ rect: t }) => T(e, t));
        if (!r) return;
        let a = r.rect.left + p / 2 + 1,
          o = r.rect.right - p / 2 - 1,
          s = r.rect.top + m / 2 + 1,
          c = r.rect.bottom - m / 2 - 1;
        if (a > o || s > c) return;
        let l = { midX: w(e.midX, a, o), midY: w(e.midY, s, c) },
          d = Ne(l.midX, l.midY, p, m);
        return T(e, d) ? { laneId: r.id, anchor: l, rect: d } : void 0;
      }, `placementForAnchor`),
      D = l(
        (e, t, n) =>
          e.orientation === `horizontal`
            ? Math.abs(t.midX - n.x)
            : Math.abs(t.midY - n.y),
        `distanceAlongSegment`,
      ),
      O = l((e, t) => {
        let n = (e.orientation === `horizontal` ? p / 2 : m / 2) + 12;
        if (e === b) {
          let r = f[e.idx];
          if (D(e, t, r) + Q < n) return !1;
        }
        if (e === x) {
          let r = f[e.idx + 1];
          if (D(e, t, r) + Q < n) return !1;
        }
        return !0;
      }, `labelClearsTerminalEndpoints`),
      k = l((t) => {
        let r = y(t);
        for (let t of r)
          for (let r of S) {
            let i = C(t, r);
            if (!O(t, i)) continue;
            let a = E(i);
            if (a && !Ht(a.rect, f) && !d(e, a.rect) && !s(e, n.id, a.rect))
              return { laneId: a.laneId, anchor: a.anchor };
          }
      }, `tryPool`),
      A = l((t, r, i = !1) => {
        let s = y(t);
        for (let t of s) {
          let s = { midX: t.midX, midY: t.midY };
          if (r && !O(t, s)) continue;
          let c = E(s);
          if (
            c &&
            !Ht(c.rect, f) &&
            !d(e, c.rect) &&
            !a(e, c.rect) &&
            (i || !o(n.id, c.rect))
          )
            return { laneId: c.laneId, anchor: c.anchor };
        }
      }, `findLaneContainingFallback`),
      j =
        k(_) ??
        (_.length < h.length ? k(h) : void 0) ??
        A(h, !0) ??
        A(h, !1) ??
        A(h, !1, !0);
    if (j) {
      ((r.x = j.anchor.midX), (r.y = j.anchor.midY), (r.parentId = j.laneId));
      let t = Ne(j.anchor.midX, j.anchor.midY, p, m),
        n = c.findIndex((t) => t.labelId === e);
      n >= 0
        ? (c[n] = { labelId: e, rect: t })
        : c.push({ labelId: e, rect: t });
    }
  }
}
function Wt(e, t) {
  return e < t ? `${e}::${t}` : `${t}::${e}`;
}
function Gt(e, t) {
  let { nodeInfoById: n, realNodeRects: r } = Le(t),
    i = new Map();
  for (let e of t) {
    let t = e.id;
    if (!e.isGroup && e.isEdgeLabel) {
      i.set(t, { w: e.width ?? 0, h: e.height ?? 0 });
      continue;
    }
  }
  let a = l((t, n, r, a) => {
    let o = Wt(n, r),
      s = 0,
      c = l((e) => {
        if (!e) return;
        let t = i.get(e);
        if (!t) return;
        let n = a === `x` ? t.w / 2 : t.h / 2;
        n > s && (s = n);
      }, `consider`);
    c(t.labelNodeId);
    for (let n of e) {
      if (n === t || n.isLayoutOnly) continue;
      let e = n.start,
        r = n.end;
      e && r && Wt(e, r) === o && c(n.labelNodeId);
    }
    return s > 0 ? s + kr : 0;
  }, `labelClearanceFor`);
  for (let t of e) {
    if (t.isLayoutOnly) continue;
    let i = t.points;
    if (!De(i, Dr)) continue;
    let o = Be(t, n, Dr);
    if (!o) continue;
    let {
      srcId: s,
      dstId: c,
      srcInfo: l,
      dstInfo: u,
      collinearX: d,
      collinearY: f,
    } = o;
    if (d === f) continue;
    let p, m;
    if (d) {
      let e = u.cy > l.cy;
      ((p = { x: l.cx, y: e ? l.rect.bottom : l.rect.top }),
        (m = { x: u.cx, y: e ? u.rect.top : u.rect.bottom }));
    } else {
      let e = u.cx > l.cx;
      ((p = { x: e ? l.rect.right : l.rect.left, y: l.cy }),
        (m = { x: e ? u.rect.left : u.rect.right, y: u.cy }));
    }
    if (K(p, m, r, [s, c], 1)) continue;
    let h = a(t, s, c, d ? `x` : `y`),
      g = h > Or ? h : Or,
      _ = [0, g, -g];
    for (let n of _) {
      let i = { ...p },
        a = { ...m };
      if (d) {
        if (
          ((i.x += n),
          (a.x += n),
          i.x <= l.rect.left ||
            i.x >= l.rect.right ||
            a.x <= u.rect.left ||
            a.x >= u.rect.right)
        )
          continue;
      } else if (
        ((i.y += n),
        (a.y += n),
        i.y <= l.rect.top ||
          i.y >= l.rect.bottom ||
          a.y <= u.rect.top ||
          a.y >= u.rect.bottom)
      )
        continue;
      if (!K(i, a, r, [s, c], 1) && !Ue(i, a, e, t, { epsilon: Dr })) {
        t.points = [i, a];
        break;
      }
    }
  }
}
function Kt(e, t) {
  let n = 0.001,
    { realNodeRects: r, labelNodeRects: i } = Re(t.values()),
    a = l(
      (e, t) =>
        Te(t, n).map((n) => ({
          ...n,
          edge: e,
          interior: n.index >= 1 && n.index <= t.length - 3,
        })),
      `segmentsFor`,
    ),
    o = l(() => {
      let t = [];
      for (let n of e) {
        if (n.isLayoutOnly) continue;
        let e = n.points;
        !e || e.length < 2 || t.push(...a(n, W(e)));
      }
      return t;
    }, `allSegments`),
    s = l(
      (e, t) =>
        e.horizontal && t.horizontal
          ? U(e.a.x, e.b.x, t.a.x, t.b.x) >= 8 && Math.abs(e.a.y - t.a.y) < 7
          : e.vertical && t.vertical
            ? U(e.a.y, e.b.y, t.a.y, t.b.y) >= 8 && Math.abs(e.a.x - t.a.x) < 7
            : !1,
      `hasCrowdedParallelTrack`,
    ),
    c = l((t, o) => {
      let c = t.start,
        l = t.end,
        u = a(t, o);
      if (u.length !== o.length - 1) return !1;
      let d = [c, l].filter((e) => !!e),
        f = t.labelNodeId ? [t.labelNodeId] : [];
      for (let e of u)
        if (K(e.a, e.b, r, d, -2) || K(e.a, e.b, i, f, -2)) return !1;
      for (let r of e) {
        if (r === t || r.isLayoutOnly) continue;
        let e = r.points;
        if (!(!e || e.length < 2)) {
          for (let t of u)
            for (let i of a(r, W(e)))
              if (s(t, i) || We(t.a, t.b, i.a, i.b, n)) return !1;
        }
      }
      return !0;
    }, `candidateIsSafe`),
    u = l((e, t) => {
      let n = W(e.edge.points ?? []);
      if (n.length < 4 || e.index >= n.length - 1) return;
      let r = n.map((e) => ({ ...e }));
      if (e.horizontal) ((r[e.index].y += t), (r[e.index + 1].y += t));
      else if (e.vertical) ((r[e.index].x += t), (r[e.index + 1].x += t));
      else return;
      return a(e.edge, r).length === r.length - 1 ? r : void 0;
    }, `shiftedCandidate`),
    d = l(
      (e, t) => ({
        x: e.x ?? (t.left + t.right) / 2,
        y: e.y ?? (t.top + t.bottom) / 2,
      }),
      `nodeCenter`,
    ),
    f = l((e) => {
      let n = e.edge,
        r = W(n.points ?? []);
      if (r.length !== 4 || e.index !== 1) return;
      let i = n.start ? t.get(n.start) : void 0,
        a = n.end ? t.get(n.end) : void 0,
        o = i ? G(i) : void 0,
        s = a ? G(a) : void 0,
        c = r.slice(e.index + 2);
      if (i && a && o && s && c.length !== 0)
        return {
          sourceCenter: d(i, o),
          targetCenter: d(a, s),
          sourceRect: o,
          tail: c,
        };
    }, `sourceDetourContextFor`),
    p = l((e, t, r, i, a, o) => {
      let s = i.y >= r.y,
        c = s ? a.bottom : a.top,
        l = c + (s ? 20 : -20);
      if ((s && e.b.y <= l + n) || (!s && e.b.y >= l - n)) return;
      let u = e.a.x + t;
      return W(
        [
          { x: r.x, y: c },
          { x: r.x, y: l },
          { x: u, y: l },
          { x: u, y: e.b.y },
          ...o,
        ],
        n,
      );
    }, `verticalSourceDetour`),
    m = l((e, t, r, i, a, o) => {
      let s = i.x >= r.x,
        c = s ? a.right : a.left,
        l = c + (s ? 20 : -20);
      if ((s && e.b.x <= l + n) || (!s && e.b.x >= l - n)) return;
      let u = e.a.y + t;
      return W(
        [
          { x: c, y: r.y },
          { x: l, y: r.y },
          { x: l, y: u },
          { x: e.b.x, y: u },
          ...o,
        ],
        n,
      );
    }, `horizontalSourceDetour`),
    h = l((e, t) => {
      let n = f(e);
      if (n) {
        if (e.vertical)
          return p(e, t, n.sourceCenter, n.targetCenter, n.sourceRect, n.tail);
        if (e.horizontal)
          return m(e, t, n.sourceCenter, n.targetCenter, n.sourceRect, n.tail);
      }
    }, `sourceDetourCandidate`),
    g = [-7, 7, -14, 14, -21, 21];
  for (let e = 0; e < 12; e++) {
    let e = o(),
      t = !1;
    for (let n = 0; n < e.length && !t; n++)
      for (let r = n + 1; r < e.length && !t; r++) {
        let i = e[n],
          a = e[r];
        if (i.edge === a.edge || !s(i, a)) continue;
        let o = [i, a].filter((e) => e.interior);
        for (let e of o) {
          for (let n of g) {
            let r = u(e, n);
            if (r && c(e.edge, r)) {
              ((e.edge.points = r), (t = !0));
              break;
            }
            let i = h(e, n);
            if (i && c(e.edge, i)) {
              ((e.edge.points = i), (t = !0));
              break;
            }
          }
          if (t) break;
        }
      }
    if (!t) return;
  }
}
function qt(e, t, n, r) {
  let i = t.x - e.x,
    a = t.y - e.y,
    o = r.x - n.x,
    s = r.y - n.y,
    c = i * s - a * o;
  if (Math.abs(c) < 1e-10) return !1;
  let l = n.x - e.x,
    u = n.y - e.y,
    d = (l * s - u * o) / c,
    f = (l * a - u * i) / c,
    p = 0.01;
  return d > p && d < 0.99 && f > p && f < 0.99;
}
function Jt(e) {
  let t = e.nodes ?? [],
    n = e.edges ?? [],
    i = [];
  if (!n.length || !t.length) return i;
  let a = ze(t),
    o = [];
  for (let e of n) {
    if (e.isLayoutOnly) continue;
    let t = e.points;
    if (!t || t.length < 2) continue;
    let n = e.start,
      r = e.end,
      s = e.labelNodeId,
      c = e.id ?? `${n}->${r}`;
    for (let e of a)
      if (e.nodeId !== n && e.nodeId !== r && !(s && e.nodeId === s)) {
        for (let n = 0; n < t.length - 1; n++)
          if (Oe(t[n], t[n + 1], e, -1)) {
            i.push({
              type: `edge-node-overlap`,
              edgeId: c,
              targetId: e.nodeId,
              detail: `segment ${n} passes through node "${e.nodeId}"`,
            });
            break;
          }
      }
    for (let e = 0; e < t.length - 1; e++)
      o.push({ edgeId: c, start: n, end: r, p1: t[e], p2: t[e + 1] });
  }
  let s = new Set();
  for (let e = 0; e < o.length; e++)
    for (let t = e + 1; t < o.length; t++) {
      let n = o[e],
        r = o[t];
      if (
        n.edgeId !== r.edgeId &&
        n.start !== r.start &&
        n.start !== r.end &&
        n.end !== r.start &&
        n.end !== r.end &&
        qt(n.p1, n.p2, r.p1, r.p2)
      ) {
        let e =
          n.edgeId < r.edgeId
            ? `${n.edgeId}|${r.edgeId}`
            : `${r.edgeId}|${n.edgeId}`;
        s.has(e) ||
          (s.add(e),
          i.push({
            type: `edge-edge-crossing`,
            edgeId: n.edgeId,
            targetId: r.edgeId,
            detail: `edges "${n.edgeId}" and "${r.edgeId}" cross`,
          }));
      }
    }
  if (i.length > 0) {
    let e = i.filter((e) => e.type === `edge-node-overlap`).length,
      t = i.filter((e) => e.type === `edge-edge-crossing`).length;
    r.warn(
      `[SWIMLANE_VALIDATE] ${i.length} issue(s) detected: ${e} edge-node overlap(s), ${t} edge crossing(s)`,
    );
    for (let e of i) r.warn(`[SWIMLANE_VALIDATE]   ${e.type}: ${e.detail}`);
  }
  return i;
}
function Yt(e, t) {
  let n = e.nodes ?? [],
    r = e.edges ?? [],
    i = n.filter((e) => !e.isGroup);
  if (
    ((t === `LR` || t === `RL`) && i.length > 0 && !Dt(e, t)) ||
    (t === `BT` && i.length > 0 && !Et(e))
  )
    return;
  for (let e of r) {
    if (e.isLayoutOnly) continue;
    let t = e.points;
    !t || t.length < 2 || (e.points = Ye(Je(t)));
  }
  (zt(r, n), Gt(r, n), Ot(r, n));
  let a = new Map();
  for (let e of n) a.set(String(e.id), e);
  (Ut(r, a),
    $e(r, a),
    kt(r, a),
    Kt(r, a),
    At(r, a),
    jt(r, a),
    Mt(r, a),
    Ft(r, a));
  let o = l(() => {
    (Rt(r, a),
      It(r, a),
      Lt(r, a),
      Ut(r, a),
      vt(r, a),
      Mt(r, a),
      Ut(r, a),
      vt(r, a));
  }, `finalizeRenderedEdges`);
  (o(), Kt(r, a), o(), Nt(r, a), Pt(r, a), Nt(r, a), Pt(r, a));
}
function Xt(e) {
  let t = new Map(e.nodeById),
    n = new Set(),
    r = [];
  for (let i of e.edges) {
    if (!t.has(i.src) || !t.has(i.dst)) continue;
    let e = `${i.id}:${i.src}->${i.dst}`;
    n.has(e) || (n.add(e), r.push(i));
  }
  return { nodes: [...t.keys()], edges: r, layout: e.layout, nodeById: t };
}
function Zt(e, t) {
  return e.edges.filter((e) => e.dst === t);
}
function Qt(e) {
  let t = new Map();
  for (let n of e.nodes) t.set(n, []);
  for (let n of e.edges) t.get(n.src).push(n.dst);
  return t;
}
function $t(e) {
  let t = Qt(e);
  for (let e of t.values()) e.sort((e, t) => e.localeCompare(t));
  return t;
}
function en(e) {
  let t = new Map();
  for (let n of e.nodes) t.set(n, 0);
  for (let n of e.edges) t.set(n.dst, (t.get(n.dst) ?? 0) + 1);
  return t;
}
function tn(e) {
  return [...e.entries()]
    .filter(([, e]) => e === 0)
    .map(([e]) => e)
    .sort((e, t) => e.localeCompare(t));
}
function nn(e, t = () => !0) {
  let n = new Map(),
    r = new Map();
  for (let t of e.nodes) (n.set(t, []), r.set(t, []));
  for (let i of e.edges)
    t(i) && (r.get(i.src).push(i.dst), n.get(i.dst).push(i.src));
  return { preds: n, succs: r };
}
function rn(e, t, n, r) {
  let i = 0;
  for (let t of e.nodes)
    (r?.skipGroups && e.nodeById.get(t)?.isGroup) ||
      (i = Math.max(i, n[t] ?? 0));
  let a = Array.from({ length: i + 1 }, () => []);
  for (let i of t)
    (r?.skipGroups && e.nodeById.get(i)?.isGroup) ||
      a[Math.max(0, n[i] ?? 0)].push(i);
  return a;
}
function an(e) {
  let t = en(e),
    n = tn(t),
    r = [],
    i = $t(e);
  for (; n.length; ) {
    let e = n.shift();
    r.push(e);
    for (let r of i.get(e) ?? [])
      if ((t.set(r, (t.get(r) ?? 0) - 1), (t.get(r) ?? 0) === 0)) {
        let e = 0;
        for (; e < n.length && n[e] < r; ) e++;
        n.splice(e, 0, r);
      }
  }
  return r.length === e.nodes.length ? r : null;
}
function on(e) {
  let t = new Map(),
    n = 0;
  for (let r of e) (t.set(r, n), n++);
  return t;
}
function sn(e) {
  let t = Array(e.length),
    n = l((r, i) => {
      if (i - r <= 1) return 0;
      let a = (r + i) >> 1,
        o = n(r, a) + n(a, i),
        s = r,
        c = a,
        l = r;
      for (; s < a || c < i; )
        c >= i || (s < a && e[s] <= e[c])
          ? (t[l++] = e[s++])
          : ((t[l++] = e[c++]), (o += a - s));
      for (let n = r; n < i; n++) e[n] = t[n];
      return o;
    }, `count`);
  return n(0, e.length);
}
function cn(e) {
  let t = Xt(e),
    n = new Map();
  for (let e of t.nodes) n.set(e, []);
  for (let e of t.edges) n.get(e.src).push(e);
  for (let e of n.values())
    e.sort((e, t) =>
      e.dst === t.dst ? e.id.localeCompare(t.id) : e.dst.localeCompare(t.dst),
    );
  let r = Object.create(null);
  for (let e of t.nodes) r[e] = 0;
  let i = [],
    a = l((e) => {
      r[e] = 1;
      for (let t of n.get(e) ?? []) {
        let e = t.dst;
        r[e] === 0 ? a(e) : r[e] === 1 && i.push(t);
      }
      r[e] = 2;
    }, `dfs`),
    o = [...t.nodes].sort((e, t) => e.localeCompare(t));
  for (let e of o) r[e] === 0 && a(e);
  let s = new Set(i.map((e) => `${e.id}:${e.src}->${e.dst}`)),
    c = t.edges.map((e) =>
      s.has(`${e.id}:${e.src}->${e.dst}`)
        ? { id: e.id, src: e.dst, dst: e.src, weight: e.weight, ref: e.ref }
        : e,
    );
  return {
    acyclic: {
      nodes: [...t.nodes],
      edges: c,
      layout: t.layout,
      nodeById: new Map(t.nodeById),
    },
    reversed: i,
  };
}
function ln(e) {
  let t = new Map(),
    n = l((r) => {
      if (t.has(r)) return t.get(r);
      let i = e.nodeById.get(r);
      if (!i) return (t.set(r, null), null);
      let a = i.parentId;
      if (!a) return (t.set(r, null), null);
      let o = n(a) ?? a;
      return (t.set(r, o), o);
    }, `resolve`);
  for (let t of e.nodes) n(t);
  return t;
}
function un(e) {
  let t = ln(e);
  return (e) => t.get(e) ?? null;
}
function dn(e) {
  let t = [];
  for (let n of e.layout.nodes ?? []) n.isGroup && !n.parentId && t.push(n.id);
  return [...new Set(t)].reverse();
}
function fn(e, t) {
  let n = dn(e);
  if (!t || t.length === 0) return n;
  let r = new Set(n),
    i = new Set(),
    a = [];
  for (let e of t) r.has(e) && !i.has(e) && (i.add(e), a.push(e));
  for (let e of n) i.has(e) || a.push(e);
  return a;
}
function pn(e, t) {
  let n = Xt(e),
    r = t?.laneOf ?? (() => null),
    i = t?.rankHint,
    { preds: a } = nn(n);
  for (let e of a.values()) e.sort((e, t) => e.localeCompare(t));
  let o = an(n) ?? [...n.nodes].sort((e, t) => e.localeCompare(t)),
    s = new Map();
  for (let [e, t] of o.entries()) s.set(t, e);
  let c = new Map(),
    u = new Map();
  for (let e of n.nodes) u.set(e, []);
  for (let e of o) {
    let t = (a.get(e) ?? []).filter((e) => c.has(e));
    if (t.length > 0) {
      let n = mn(e, t, { laneOf: r, rankHint: i, topoIndex: s });
      (c.set(e, n), u.get(n).push(e));
    } else c.has(e) || c.set(e, null);
  }
  for (let e of n.nodes) c.has(e) || c.set(e, null);
  let d = new Set();
  for (let e of n.nodes) (c.get(e) ?? null) === null && d.add(e);
  let f = [...d].sort((e, t) => {
      let n = s.get(e) ?? 0,
        r = s.get(t) ?? 0;
      return n === r ? e.localeCompare(t) : n - r;
    }),
    p = hn(n),
    m = new Map();
  for (let [e, t] of p.entries())
    m.set(
      e,
      [...t].sort((e, t) => e.localeCompare(t)),
    );
  let h = gn(m),
    g = _n(m),
    _ = new Map();
  for (let e of n.nodes) _.set(e, []);
  for (let e of g)
    for (let t of e.nodes) {
      let n = _.get(t);
      n ? n.push(e.id) : _.set(t, [e.id]);
    }
  let v = [],
    y = [],
    b = new Set(),
    x = l((e) => {
      if (!b.has(e)) {
        (b.add(e), v.push(e));
        for (let t of u.get(e) ?? []) x(t);
        y.push(e);
      }
    }, `walk`);
  for (let e of f) x(e);
  for (let e of o) x(e);
  return {
    parent: c,
    children: u,
    roots: f,
    componentOf: h,
    blocks: g,
    nodeBlocks: _,
    adjacency: m,
    preorder: v,
    postorder: y,
    topologicalOrder: o,
  };
}
function mn(e, t, n) {
  let r = n.laneOf(e);
  return [...t].sort((e, t) => {
    let i = n.laneOf(e),
      a = n.laneOf(t),
      o = i != null && i === r;
    if (o !== (a != null && a === r)) return o ? -1 : 1;
    let s = n.rankHint?.[e],
      c = n.rankHint?.[t];
    if (s != null && c != null && s !== c) return c - s;
    let l = n.topoIndex.get(e) ?? 0,
      u = n.topoIndex.get(t) ?? 0;
    return l === u ? e.localeCompare(t) : l - u;
  })[0];
}
function hn(e) {
  let t = new Map();
  for (let n of e.nodes) t.set(n, new Set());
  for (let n of e.edges) (t.get(n.src).add(n.dst), t.get(n.dst).add(n.src));
  return t;
}
function gn(e) {
  let t = new Map(),
    n = 0;
  for (let r of e.keys()) {
    if (t.has(r)) continue;
    let i = [r];
    for (; i.length > 0; ) {
      let r = i.pop();
      if (!t.has(r)) {
        t.set(r, n);
        for (let n of e.get(r) ?? []) t.has(n) || i.push(n);
      }
    }
    n++;
  }
  return t;
}
function _n(e) {
  let t = new Map(),
    n = new Map(),
    r = [],
    i = [],
    a = 0,
    o = l((s, c) => {
      (t.set(s, ++a), n.set(s, a));
      for (let l of e.get(s) ?? [])
        l !== c &&
          (t.has(l)
            ? (t.get(l) ?? 0) < (t.get(s) ?? 0) &&
              (r.push([s, l]), n.set(s, Math.min(n.get(s) ?? a, t.get(l) ?? a)))
            : (r.push([s, l]),
              o(l, s),
              n.set(s, Math.min(n.get(s) ?? a, n.get(l) ?? a)),
              (n.get(l) ?? 0) >= (t.get(s) ?? 0) &&
                i.push(vn(s, l, r, i.length))));
    }, `visit`);
  for (let n of e.keys()) t.has(n) || o(n, null);
  return i;
}
function vn(e, t, n, r) {
  let i = [],
    a = new Set();
  for (; n.length > 0; ) {
    let r = n.pop();
    if (
      (i.push(r),
      a.add(r[0]),
      a.add(r[1]),
      (r[0] === e && r[1] === t) || (r[0] === t && r[1] === e))
    )
      break;
  }
  return { id: r, edges: i, nodes: [...a] };
}
function yn(e, t, n) {
  let r = [...e.nodes],
    i = new Map();
  for (let [e, t] of r.entries()) i.set(t, e);
  let a = r.length,
    o = Array(a).fill(-1),
    s = Array(a).fill(0),
    c = [],
    u = new Set();
  for (let e of r) {
    let t = n.parent.get(e) ?? null,
      r = i.get(e);
    r != null &&
      (t ?? ((o[r] = -1), (s[r] = 0), u.has(e) || (u.add(e), c.push(e))));
  }
  for (; c.length > 0; ) {
    let e = c.shift(),
      t = i.get(e);
    if (t == null) continue;
    let r = n.children.get(e) ?? [];
    for (let e of r) {
      if (u.has(e)) continue;
      let n = i.get(e);
      n != null && ((o[n] = t), (s[n] = s[t] + 1), u.add(e), c.push(e));
    }
  }
  for (let e of r) {
    if (u.has(e)) continue;
    let t = i.get(e);
    t != null && ((o[t] = -1), (s[t] = 0), u.add(e));
  }
  let d = Math.max(1, Math.ceil(Math.log2(Math.max(1, a))) + 1),
    f = Array.from({ length: d }, () => Array(a).fill(-1));
  for (let e = 0; e < a; e++) f[0][e] = o[e];
  for (let e = 1; e < d; e++)
    for (let t = 0; t < a; t++) {
      let n = f[e - 1][t];
      f[e][t] = n === -1 ? -1 : f[e - 1][n];
    }
  let p = l((e, t) => {
      if (e === -1 || t === -1) return -1;
      s[e] < s[t] && ([e, t] = [t, e]);
      let n = s[e] - s[t];
      for (let t = 0; t < d; t++)
        if ((n >> t) & 1 && ((e = f[t][e]), e === -1)) return -1;
      if (e === t) return e;
      for (let n = d - 1; n >= 0; n--) {
        let r = f[n][e],
          i = f[n][t];
        r !== -1 && i !== -1 && r !== i && ((e = r), (t = i));
      }
      return f[0][e];
    }, `lcaIndex`),
    m = Array.from({ length: a }, () => new Map());
  for (let n of e.edges) {
    let e = n.src,
      r = n.dst,
      a = t[e],
      o = t[r];
    if (
      a == null ||
      o == null ||
      (a > o && (([e, r] = [r, e]), ([a, o] = [o, a])),
      a == null || o == null || a === o)
    )
      continue;
    let s = i.get(e),
      c = i.get(r);
    if (s == null || c == null) continue;
    let l = p(s, c);
    if (l === -1) continue;
    let u = m[l];
    for (let e = a; e < o; e++) u.set(e, (u.get(e) ?? 0) + 1);
  }
  let h = new Map(),
    g = l((e, t) => {
      if (t.size !== 0) for (let [n, r] of t) e.set(n, (e.get(n) ?? 0) + r);
    }, `mergeInto`),
    _ = new Set(),
    v = l((e) => {
      let r = i.get(e);
      _.add(e);
      let a = r == null ? void 0 : m[r],
        o = a ? new Map(a) : new Map(),
        s = n.children.get(e) ?? [];
      for (let n of s) {
        let r = v(n),
          i = t[e];
        if (i != null) {
          let a = h.get(e);
          a || ((a = new Map()), h.set(e, a));
          let o = r.get(i) ?? 0,
            s = t[n];
          (s != null && s > i && (o += 1), a.set(n, o));
        }
        g(o, r);
      }
      return o;
    }, `dfs`);
  for (let e of n.roots) _.has(e) || v(e);
  for (let e of r) _.has(e) || v(e);
  return h;
}
function bn(e, t, n) {
  let r = new Map(),
    i = l((e) => {
      let a = n[e] ?? 0,
        o = [...(t.get(e) ?? [])];
      o.sort(xn(n));
      for (let e of o) {
        i(e);
        let t = r.get(e);
        t != null && (a = Math.min(a, t));
      }
      r.set(e, a);
    }, `annotate`);
  for (let t of e) i(t);
  return r;
}
function xn(e) {
  return (t, n) => {
    let r = e[t] ?? 0,
      i = e[n] ?? 0;
    return r === i ? t.localeCompare(n) : r - i;
  };
}
function Sn(e, t, n, r) {
  let i = 0;
  for (let e of t) {
    let t = n[e] ?? 0;
    t > i && (i = t);
  }
  let a = Array.from({ length: i + 1 }, () => []),
    o = new Set(),
    s = l((e) => {
      if (o.has(e)) return;
      o.add(e);
      let t = n[e] ?? 0;
      (a[t] || (a[t] = []), a[t].push(e));
      for (let t of r(e)) s(t);
    }, `emit`);
  for (let t of e) s(t);
  for (let e of t)
    if (!o.has(e)) {
      let t = n[e] ?? 0;
      (a[t] || (a[t] = []), a[t].push(e), o.add(e));
    }
  return a;
}
function Cn(e) {
  let t = [];
  for (let n of e) {
    let e = new Set(),
      r = [];
    for (let t of n) e.has(t) || (e.add(t), r.push(t));
    t.push(r);
  }
  return t;
}
function wn(e, t, n, r) {
  return (i) => {
    let a = e.get(i) ?? [];
    if (a.length === 0) return [];
    let o = t[i] ?? 0,
      s = [],
      c = [],
      l = n.get(i);
    for (let e of a) {
      let t = r.get(e) ?? o;
      t > o ? s.push({ child: e, min: t }) : c.push(e);
    }
    return (
      s.sort((e, t) =>
        e.min === t.min ? e.child.localeCompare(t.child) : e.min - t.min,
      ),
      c.sort((e, t) => {
        let n = l?.get(e) ?? 0,
          i = l?.get(t) ?? 0;
        if (n !== i) return n - i;
        let a = r.get(e) ?? o,
          s = r.get(t) ?? o;
        return a === s ? e.localeCompare(t) : a - s;
      }),
      [...s.map((e) => e.child), ...c]
    );
  };
}
function Tn(e, t, n) {
  let r = pn(e, { rankHint: t, laneOf: n }),
    { children: i, roots: a } = r;
  for (let t of e.nodes) i.has(t) || i.set(t, []);
  let o = yn(e, t, r),
    s = [...a].sort(xn(t)),
    c = wn(i, t, o, bn(s, i, t)),
    l = Sn(s, e.nodes, t, c);
  return ((l = Cn(l)), l);
}
function En(e, t, n) {
  let r = new Set(e),
    i = new Set(t),
    a = on(t),
    o = [];
  for (let e of n) r.has(e.src) && i.has(e.dst) && o.push(a.get(e.dst));
  return sn(o);
}
function Dn(e, t, n) {
  let r = [];
  for (let e of t) {
    let t = n[e.src],
      i = n[e.dst];
    if (t == null || i == null || t === i) continue;
    let a = e.src,
      o = e.dst,
      s = t,
      c = i;
    t > i && ((a = e.dst), (o = e.src), (s = i), (c = t));
    for (let t = s; t < c; t++)
      r.push({ id: `${e.id}@${t}`, src: a, dst: o, ref: e.ref });
  }
  let i = 0;
  for (let t = 0; t + 1 < e.length; t++) i += En(e[t], e[t + 1], r);
  return i;
}
function On(e, t) {
  let n = { ...t },
    { preds: r } = nn(e),
    i = un(e),
    a = Dn(Tn(e, n, i), e.edges, n),
    o = jr.MAX_CROSSING_OPTIMIZATION_PASSES;
  for (let t = 0; t < o; t++) {
    let t = !1,
      o = [...e.nodes].sort((e, t) => (n[t] ?? 0) - (n[e] ?? 0));
    for (let s of o) {
      let o = n[s] ?? 0;
      if (o === 0) continue;
      let c = 0;
      for (let e of r.get(s) ?? []) c = Math.max(c, (n[e] ?? 0) + 1);
      if (c >= o) continue;
      let l = o;
      n[s] = c;
      let u = Dn(Tn(e, n, i), e.edges, n);
      u < a ? ((a = u), (t = !0)) : (n[s] = l);
    }
    if (!t) break;
  }
  return n;
}
function kn(e, t) {
  let n = un(e),
    r = [...e.nodes].sort(
      (e, n) => (t[e] ?? 0) - (t[n] ?? 0) || e.localeCompare(n),
    );
  for (let i of r) {
    let r = n(i);
    if (!r) continue;
    let a = e.edges.filter((e) => e.src === i);
    if (a.length === 0) continue;
    let o = !1,
      s = 0;
    for (let e of a) {
      let t = n(e.dst);
      t == null || t === r ? (o = !0) : s++;
    }
    if (s === 0 || o) continue;
    let c = 0,
      l = !1;
    for (let t of e.edges) {
      if (t.dst !== i) continue;
      let e = n(t.src);
      e && (e === r ? (l = !0) : c++);
    }
    if (c > 0 || !l) continue;
    let u = t[i] ?? 0,
      d = u + s,
      f = 0;
    for (let n of e.edges)
      n.dst === i && (f = Math.max(f, (t[n.src] ?? 0) + 1));
    let p = Math.max(u, f, d);
    p !== u && (t[i] = p);
  }
}
function An(e, t) {
  let n = Xt(e),
    r = an(n) ?? [...n.nodes].sort(),
    i = t?.compactSingleInput ?? !1,
    a = un(n),
    o = Object.create(null);
  for (let e of r) {
    let r = Zt(n, e),
      s = t?.ignoreCrossLaneEdges
        ? r.filter((t) => {
            let n = a(t.src),
              r = a(e);
            return !n || !r || n === r;
          })
        : r;
    if (s.length === 0) o[e] = 0;
    else if (i && s.length === 1) {
      let t = s[0].src;
      a(t) === a(e) ? (o[e] = (o[t] ?? 0) + 1) : (o[e] = o[t] ?? 0);
    } else {
      let t = -1 / 0;
      for (let e of s) t = Math.max(t, (o[e.src] ?? 0) + 1);
      o[e] = t === -1 / 0 ? 0 : t;
    }
  }
  return (
    (t?.optimizeRanksByCrossings ?? !1) && (o = On(n, o)),
    t?.ignoreCrossLaneEdges && kn(n, o),
    { layers: Tn(n, o, a), rankOf: o, dummy: new Set() }
  );
}
function jn(e, t) {
  let n = Xt(e),
    r = {
      ...An(n, {
        compactSingleInput: t?.compactSingleInput,
        ignoreCrossLaneEdges: t?.ignoreCrossLaneEdges,
        optimizeRanksByCrossings: t?.optimizeRanksByCrossings,
      }).rankOf,
    },
    i = un(n),
    { preds: a, succs: o } = nn(n, (e) => {
      if (t?.ignoreCrossLaneEdges) {
        let t = i(e.src),
          n = i(e.dst);
        if (t && n && t !== n) return !1;
      }
      return !0;
    }),
    s = an(n) ?? [...n.nodes],
    c = [...s].reverse(),
    u = l((e, t) => {
      let n = 0;
      for (let t of a.get(e) ?? []) n = Math.max(n, (r[t] ?? 0) + 1);
      let i = 1 / 0,
        s = o.get(e) ?? [];
      return (
        s.length > 0 && (i = Math.min(...s.map((e) => (r[e] ?? 0) - 1))),
        Number.isFinite(i) || (i = Math.max(n, t)),
        Math.min(Math.max(t, n), i)
      );
    }, `clampFeasible`),
    d = jr.GRAVITY_ITERATIONS,
    f = l((e) => {
      let t = !1;
      for (let n of e) {
        let e = a.get(n) ?? [],
          i = o.get(n) ?? [];
        if (e.length === 0 && i.length === 0) continue;
        let s =
            e.length > 0
              ? e.reduce((e, t) => e + (r[t] ?? 0) + 1, 0) / e.length
              : (r[n] ?? 0),
          c =
            i.length > 0
              ? i.reduce((e, t) => e + (r[t] ?? 0) - 1, 0) / i.length
              : (r[n] ?? 0),
          l = Math.round((s + c) / 2),
          d = u(n, l);
        d !== r[n] && ((r[n] = d), (t = !0));
      }
      return t;
    }, `relaxOrder`);
  for (let e = 0; e < d; e++) {
    let e = f(s),
      t = f(c);
    if (!e && !t) break;
  }
  for (let e of s) {
    let t = 0;
    for (let n of a.get(e) ?? []) t = Math.max(t, (r[n] ?? 0) + 1);
    (r[e] ?? 0) < t && (r[e] = t);
  }
  for (let e of c) {
    let t = o.get(e) ?? [];
    if (t.length > 0) {
      let n = Math.min(...t.map((e) => (r[e] ?? 0) - 1));
      (r[e] ?? 0) > n && (r[e] = n);
    }
  }
  return { layers: rn(n, s, r), rankOf: r, dummy: new Set() };
}
function Mn(e) {
  let t = en(e),
    n = $t(e),
    r = tn(t),
    i = [];
  for (; r.length > 0; ) {
    let e = [];
    for (let a of r) {
      i.push(a);
      for (let r of n.get(a) ?? [])
        (t.set(r, (t.get(r) ?? 0) - 1), (t.get(r) ?? 0) === 0 && e.push(r));
    }
    r = e.sort((e, t) => e.localeCompare(t));
  }
  return i.length === e.nodes.length ? i : null;
}
function Nn(e, t) {
  let n = Xt(e),
    r =
      t?.direction === `LR`
        ? (Mn(n) ?? [...n.nodes].sort())
        : (an(n) ?? [...n.nodes].sort()),
    i = un(n),
    a = l((e) => i(e) ?? e, `laneOf`),
    o = Object.create(null),
    s = new Map(),
    c = l(
      (e, n) => ((t?.ignoreCrossLaneEdges ?? !0) ? +(a(e) === a(n)) : 1),
      `edgeWeight`,
    );
  for (let e of r) {
    if (n.nodeById.get(e)?.isGroup) continue;
    let t = Zt(n, e),
      r = 0;
    if (t.length > 0)
      for (let n of t) {
        let t = n.src,
          i = o[t] ?? 0;
        r = Math.max(r, i + c(t, e));
      }
    let i = a(e),
      l = s.get(i) ?? 0,
      u = Math.max(r, l);
    ((o[e] = u), s.set(i, u + 1));
  }
  return {
    layers: rn(n, r, o, { skipGroups: !0 }),
    rankOf: o,
    dummy: new Set(),
  };
}
function Pn(e, t) {
  let n = Xt(t),
    { rankOf: r } = e,
    i = e.layers.map((e) => [...e]),
    a = new Set(e.dummy ? [...e.dummy] : []),
    o = 0,
    s = new Map(n.nodeById),
    c = l((e) => {
      let t = `placeholder-${o++}`,
        n = { id: t, isGroup: !1, isDummy: !0, width: 0, height: 0 };
      for (s.set(t, n), a.add(t); i.length <= e; ) i.push([]);
      return (i[e].push(t), (r[t] = e), t);
    }, `addDummyAt`),
    u = [...n.edges].sort((e, t) =>
      e.id === t.id
        ? e.src === t.src
          ? e.dst.localeCompare(t.dst)
          : e.src.localeCompare(t.src)
        : e.id.localeCompare(t.id),
    ),
    d = [];
  for (let e of u) {
    let t = r[e.src] ?? 0,
      n = r[e.dst] ?? 0;
    if (n - t <= 1) {
      d.push(e);
      continue;
    }
    let i = e.src;
    for (let r = t + 1, a = 0; r < n; r++, a++) {
      let t = c(r);
      (d.push({
        id: `${e.id}#${a}`,
        src: i,
        dst: t,
        weight: e.weight,
        ref: e.ref,
      }),
        (i = t));
    }
    let a = n - t - 2;
    d.push({
      id: `${e.id}#${Math.max(a + 1, 0)}`,
      src: i,
      dst: e.dst,
      weight: e.weight,
      ref: e.ref,
    });
  }
  let f = {
    nodes: [...n.nodes, ...[...a].filter((e) => !n.nodes.includes(e))],
    edges: d,
    layout: n.layout,
    nodeById: s,
  };
  return { layering: { layers: i, rankOf: r, dummy: a }, graphWithDummies: f };
}
function Fn(e) {
  let t = e.length;
  if (t === 0) return 1 / 0;
  let n = [...e].sort((e, t) => e - t);
  return t % 2 == 1 ? n[(t - 1) / 2] : 0.5 * (n[t / 2 - 1] + n[t / 2]);
}
function In(e) {
  return e.length === 0 ? 1 / 0 : e.reduce((e, t) => e + t, 0) / e.length;
}
function Ln(e, t, n, r) {
  let i = new Map();
  for (let t of e) i.set(t, []);
  for (let e of n)
    r === `down`
      ? t.has(e.src) && i.has(e.dst) && i.get(e.dst).push(t.get(e.src))
      : t.has(e.dst) && i.has(e.src) && i.get(e.src).push(t.get(e.dst));
  return i;
}
function Rn(e, t, n) {
  let r = n.get(e) ?? 0,
    i = n.get(t) ?? 0;
  return r === i ? e.localeCompare(t) : r - i;
}
function zn(e, t, n) {
  let r = new Set(e),
    i = new Set(t),
    a = on(e),
    o = on(t),
    s = [];
  for (let e of n)
    r.has(e.src) &&
      i.has(e.dst) &&
      s.push({ u: a.get(e.src), v: o.get(e.dst) });
  return (
    s.sort((e, t) => (e.u === t.u ? e.v - t.v : e.u - t.u)),
    sn(s.map((e) => e.v))
  );
}
function Bn(e, t, n) {
  return [...e].sort((e, r) => {
    let i = Fn(t.get(e) ?? []),
      a = Fn(t.get(r) ?? []);
    return i === a ? Rn(e, r, n) : isFinite(i) ? (isFinite(a) ? i - a : -1) : 1;
  });
}
function Vn(e, t, n, r, i, a) {
  let o = on(e),
    s = on(t),
    c = Ln(t, o, n, r);
  if (!i || !a || a.length === 0) return Bn(t, c, s);
  let l = new Map();
  for (let e of t) {
    let t = i(e),
      n = l.get(t) ?? [];
    (n.push(e), l.set(t, n));
  }
  let u = [];
  for (let e of a) {
    let t = l.get(e);
    if (!t || t.length === 0) continue;
    let n = Bn(t, c, s);
    u.push(...n);
  }
  let d = l.get(null);
  if (d && d.length > 0) {
    let e = Bn(d, c, s);
    for (let t of e) {
      let e = In(c.get(t) ?? []),
        n = u.length;
      if (isFinite(e)) {
        for (let [t, r] of u.entries())
          if (e < In(c.get(r) ?? [])) {
            n = t;
            break;
          }
      }
      u.splice(n, 0, t);
    }
  }
  return u;
}
function Hn(e, t, n, r, i) {
  let a = [...t],
    o = new Set(e),
    s = new Set(t),
    c = r ? new Set(r) : null,
    u = n.filter((e) => o.has(e.src) && s.has(e.dst)),
    d = c ? n.filter((e) => s.has(e.src) && c.has(e.dst)) : void 0,
    f = l((t) => {
      let n = zn(e, t, u);
      return (d && r && (n += zn(t, r, d)), n);
    }, `crossingScore`),
    p = i ? new Map() : null;
  if (i && p) for (let e of t) p.set(e, i(e));
  let m = !0,
    h = f(a);
  for (; m; ) {
    m = !1;
    for (let e = 0; e + 1 < a.length; e++) {
      if (p && p.get(a[e]) !== p.get(a[e + 1])) continue;
      let t = h;
      [a[e], a[e + 1]] = [a[e + 1], a[e]];
      let n = f(a);
      n < t ? ((h = n), (m = !0)) : ([a[e], a[e + 1]] = [a[e + 1], a[e]]);
    }
  }
  return a;
}
function Un(e, t, n) {
  let r = e.layers.map((e) => [...e]),
    i = t.edges,
    a = un(t),
    o = fn(t, n?.laneOrder);
  for (let e = 0; e < 3; e++) {
    for (let e = 1; e < r.length; e++)
      ((r[e] = Vn(r[e - 1], r[e], i, `down`, a, o)),
        (r[e] = Hn(r[e - 1], r[e], i, r[e + 1], a)));
    for (let e = r.length - 2; e >= 0; e--)
      ((r[e] = Vn(r[e + 1], r[e], i, `up`, a, o)),
        (r[e] = Hn(r[e + 1], r[e], i, r[e - 1], a)));
  }
  return { layers: r };
}
function Wn(e, t, n) {
  let r = n?.layerGap ?? Mr.DEFAULT_LAYER_GAP,
    i = n?.nodeGap ?? Mr.DEFAULT_NODE_GAP,
    a = n?.laneGap ?? i * 2,
    o = n?.direction ?? `TB`,
    s = o === `LR` || o === `RL`,
    c = e.layers,
    u = Object.create(null),
    d = Object.create(null),
    f = l((e) => t.nodeById.get(e), `getNode`),
    p = l((e) => f(e)?.width ?? 0, `getWidth`),
    m = l((e) => f(e)?.height ?? 0, `getHeight`),
    h = un(t),
    g = fn(t, n?.laneOrder),
    _ = c.map((e) => e.reduce((e, t) => Math.max(e, m(t)), 0)),
    v = [];
  if (s)
    for (let e = 0; e + 1 < c.length; e++) {
      let t = c[e].reduce((e, t) => Math.max(e, p(t)), 0),
        n = c[e + 1].reduce((e, t) => Math.max(e, p(t)), 0),
        i = _[e],
        a = _[e + 1],
        o = i / 2 + a / 2,
        s = (t + n) / 2,
        l = Math.max(0, s - o - r);
      v.push(l);
    }
  let y = new Set();
  for (let e of c) for (let t of e) y.add(h(t));
  let b = y.has(null),
    x = g.filter((e) => y.has(e)),
    S = [...(b ? [null] : []), ...x],
    C = Object.create(null);
  for (let e of x) C[e] = 0;
  b && (C.null = 0);
  for (let e of c) {
    let t = Object.create(null),
      n = [];
    for (let r of e) {
      let e = h(r);
      e === null ? n.push(r) : (t[e] ||= []).push(r);
    }
    for (let [e, n] of Object.entries(t)) {
      let t = n.reduce((e, t) => e + p(t), 0) + i * Math.max(0, n.length - 1);
      C[e] = Math.max(C[e] ?? 0, t);
    }
    if (b && n.length) {
      let e = n.reduce((e, t) => e + p(t), 0) + i * Math.max(0, n.length - 1);
      C.null = Math.max(C.null ?? 0, e);
    }
  }
  let w = new Map();
  {
    let e = S.map((e) => (e === null ? C.null : C[e]) ?? 0),
      t = -(e.reduce((e, t) => e + t, 0) + a * Math.max(0, S.length - 1)) / 2;
    for (let n = 0; n < S.length; n++) {
      let r = S[n],
        i = e[n] ?? 0,
        o = t + i / 2;
      (w.set(r, o), (t += i), n < S.length - 1 && (t += a));
    }
  }
  let T = 0;
  for (let [e, t] of c.entries()) {
    let n = _[e] ?? 0,
      a = new Map();
    for (let e of t) {
      let t = h(e),
        n = a.get(t) ?? [];
      (n.push(e), a.set(t, n));
    }
    for (let e of S) {
      let t = a.get(e) ?? [];
      if (t.length === 0) continue;
      let r = w.get(e);
      if (t.length === 1) {
        let e = t[0];
        ((u[e] = r), (d[e] = T + n / 2));
      } else {
        let e = t.map((e) => p(e)),
          a = r - (e.reduce((e, t) => e + t, 0) + i * (t.length - 1)) / 2;
        for (let [r, o] of t.entries()) {
          let t = e[r];
          ((u[o] = a + t / 2), (d[o] = T + n / 2), (a += t + i));
        }
      }
    }
    let o = v[e] ?? 0;
    T += n + r + o;
  }
  let E = new Map();
  for (let e of t.edges) {
    let t = e.ref.id;
    (E.has(t) || E.set(t, []), E.get(t).push(e));
  }
  for (let [, e] of E) {
    if (e.length === 0) continue;
    let n = e[0].ref,
      r = n.start,
      i = n.end;
    if (r == null || i == null) continue;
    let a = Math.round(((u[r] ?? 0) + (u[i] ?? 0)) / 2),
      o = new Set();
    for (let t of e) (o.add(t.src), o.add(t.dst));
    for (let e of o)
      e !== r && e !== i && t.nodeById.get(e)?.isDummy && (u[e] = a);
  }
  return { x: u, y: d };
}
function Gn(e) {
  let t = 2166136261;
  for (let n = 0; n < e.length; n++)
    ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
  return t >>> 0;
}
function Kn(e) {
  let t = e >>> 0;
  return () => {
    t += 1831565813;
    let e = t;
    return (
      (e = Math.imul(e ^ (e >>> 15), e | 1)),
      (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
      ((e ^ (e >>> 14)) >>> 0) / 4294967296
    );
  };
}
function qn(e, t) {
  let n = [...e],
    r = Kn(t);
  for (let e = n.length - 1; e > 0; e--) {
    let t = Math.floor(r() * (e + 1));
    [n[e], n[t]] = [n[t], n[e]];
  }
  return n;
}
function Jn(e, t) {
  let n = 0;
  for (let [r, i] of e.entries()) n += Math.abs(r - (t.get(i) ?? r));
  return n;
}
function Yn(e, t) {
  let n = new Map();
  for (let [t, r] of e.entries()) n.set(r, t);
  let r = 0;
  for (let { a: e, b: i, weight: a } of t) {
    let t = n.get(e),
      o = n.get(i);
    t != null && o != null && (r += a * Math.abs(t - o));
  }
  return r;
}
function Xn(e) {
  let t = dn(e);
  if (t.length < 2) return [];
  let n = new Map(t.map((e, t) => [e, t])),
    r = un(e),
    i = new Map();
  for (let t of e.layout.edges ?? []) {
    if (t.isLayoutOnly) continue;
    let a = typeof t.start == `string` ? t.start : void 0,
      o = typeof t.end == `string` ? t.end : void 0;
    if (!a || !o || !e.nodeById.has(a) || !e.nodeById.has(o)) continue;
    let s = r(a),
      c = r(o);
    if (!s || !c || s === c) continue;
    let l = n.get(s),
      u = n.get(c);
    if (l == null || u == null) continue;
    let [d, f] = l <= u ? [s, c] : [c, s],
      p = `${d}\0${f}`,
      m = i.get(p);
    m ? m.weight++ : i.set(p, { a: d, b: f, weight: 1 });
  }
  return [...i.values()];
}
function Zn(e, t, n) {
  let r = [...e],
    i = Yn(r, t),
    a = !0,
    o = 0,
    s = Math.max(1, r.length);
  for (; a && o < s; ) {
    ((a = !1), o++);
    for (let e = 0; e + 1 < r.length; e++) {
      [r[e], r[e + 1]] = [r[e + 1], r[e]];
      let n = Yn(r, t);
      n < i ? ((i = n), (a = !0)) : ([r[e], r[e + 1]] = [r[e + 1], r[e]]);
    }
  }
  return { order: r, cost: i, sourceDistance: Jn(r, n) };
}
function Qn(e, t) {
  return e.cost === t.cost
    ? e.sourceDistance < t.sourceDistance
    : e.cost < t.cost;
}
function $n(e, t, n) {
  let r = [...t]
    .sort((e, t) =>
      e.a === t.a ? e.b.localeCompare(t.b) : e.a.localeCompare(t.a),
    )
    .map(({ a: e, b: t, weight: n }) => `${e}:${t}:${n}`)
    .join(`|`);
  return Gn(`${e.join(`|`)}#${r}#${n}`);
}
function er(e, t = {}) {
  let n = dn(e);
  if (n.length < 2) return n;
  let r = Xn(e);
  if (r.length === 0) return n;
  let i = new Map(n.map((e, t) => [e, t])),
    a = Zn(n, r, i),
    o = Math.max(0, t.restarts ?? Nr);
  for (let e = 0; e < o; e++) {
    let t = Zn(qn(n, $n(n, r, e)), r, i);
    Qn(t, a) && (a = t);
  }
  return a.order;
}
function tr(e, t) {
  let n = t?.ignoreCrossLaneEdges ?? !0,
    r = t?.optimizeRanksByCrossings ?? !0,
    i = Xt(e),
    a = t?.automaticLaneOrdering ? er(i, { restarts: Nr }) : void 0,
    o = cn(i),
    s = o.acyclic,
    { layering: c, graphWithDummies: l } = Pn(
      n
        ? Nn(s, {
            compactSingleInput:
              t?.compactSingleInput ?? jr.DEFAULT_COMPACT_SINGLE_INPUT,
            ignoreCrossLaneEdges: !0,
            direction: t?.direction,
          })
        : jn(s, {
            compactSingleInput:
              t?.compactSingleInput ?? jr.DEFAULT_COMPACT_SINGLE_INPUT,
            ignoreCrossLaneEdges: !1,
            optimizeRanksByCrossings: r,
          }),
      s,
    ),
    u = Un(c, l, { laneOrder: a }),
    d = Wn(u, l, {
      layerGap: t?.layerGap,
      nodeGap: t?.nodeGap,
      direction: t?.direction,
      laneOrder: a,
    });
  return {
    acyclic: s,
    reversed: o.reversed,
    layering: c,
    ordered: u,
    coordinates: d,
  };
}
function nr(e, t, n) {
  let r = e.x ?? 0,
    i = e.y ?? 0,
    a = t.x - r,
    o = t.y - i,
    s = Math.abs(a),
    c = Math.abs(o);
  return s < $ && c < $
    ? n
    : c > $ && c * 3 >= s
      ? o > 0
        ? `bottom`
        : `top`
      : s > $
        ? a > 0
          ? `right`
          : `left`
        : n;
}
function rr(e, t) {
  return Math.abs(e.to - t.from) < $ || Math.abs(e.to - t.to) < $
    ? e.to
    : e.from;
}
function ir(e, t) {
  return e.orient === `vertical` ? { x: e.coord, y: t } : { x: t, y: e.coord };
}
function ar(e, t) {
  let n = e.nodes ?? [],
    r = e.edges ?? [],
    i = [];
  for (let e of r) e.isLayoutOnly || i.push({ ...e, __originalEdge: e });
  let a = new Map(),
    o = new Map(),
    s = [],
    c = t === `LR`;
  for (let e of n) a.set(e.id, e);
  let u = n.filter((e) => e.isGroup && !e.parentId);
  for (let e of u) {
    let t = { id: e.id },
      r = l((e) => {
        (o.set(e.id, t), n.filter((t) => t.parentId === e.id).forEach(r));
      }, `assignLane`);
    r(e);
  }
  let d = n
      .filter((e) => !e.isGroup && !e.isEdgeLabel)
      .map((e) => {
        let t = e.width ?? 10,
          n = e.height ?? 10,
          r = e.x ?? 0,
          i = e.y ?? 0,
          a = Pr;
        return {
          nodeId: e.id,
          minX: r - t / 2 - a,
          maxX: r + t / 2 + a,
          minY: i - n / 2 - a,
          maxY: i + n / 2 + a,
          visualXHalfExtent: c ? n / 2 + a : t / 2 + a,
        };
      }),
    f = l((e, t, n, r) => {
      let i = s.find((n) => n.orientation === e && Math.abs(n.coord - t) < 1);
      return (
        i ||
          ((i = {
            id: `pipe-${e}-${t.toFixed(0)}`,
            orientation: e,
            coord: t,
            spanMin: n,
            spanMax: r,
            tracks: [],
          }),
          s.push(i)),
        (i.spanMin = Math.min(i.spanMin, n)),
        (i.spanMax = Math.max(i.spanMax, r)),
        i
      );
    }, `getOrAddPipe`),
    p = l((e, t) => {
      let n = e.width ?? 10,
        r = e.height ?? 10,
        i = e.x ?? 0,
        a = e.y ?? 0;
      switch (t) {
        case `top`:
          return { x: i, y: a - r / 2 };
        case `bottom`:
          return { x: i, y: a + r / 2 };
        case `left`:
          return { x: i - n / 2, y: a };
        case `right`:
          return { x: i + n / 2, y: a };
      }
    }, `portForSide`),
    m = l(
      (e, t, n) => p(e, nr(e, t, n ? `bottom` : `top`)),
      `getOrthogonalPort`,
    ),
    h = [],
    g = [],
    _ = new Set(),
    v = 1e3,
    y = l((e, t, n) => {
      if (h.length === 0) return 0;
      let r = Math.abs(t.y - n.y) < $,
        i = Math.abs(t.x - n.x) < $;
      if (!r && !i) return 0;
      let a = 0;
      if (r) {
        let r = t.y,
          i = Math.min(t.x, n.x) - $,
          o = Math.max(t.x, n.x) + $;
        if (o <= i) return 0;
        for (let t of h)
          t.edgeIndex !== e &&
            t.orientation === `vertical` &&
            (t.pipe.coord < i ||
              t.pipe.coord > o ||
              (t.from - $ <= r && t.to + $ >= r && (a += v)));
      } else if (i) {
        let r = t.x,
          i = Math.min(t.y, n.y) - $,
          o = Math.max(t.y, n.y) + $;
        if (o <= i) return 0;
        for (let t of h)
          t.edgeIndex !== e &&
            t.orientation === `horizontal` &&
            (t.pipe.coord < i ||
              t.pipe.coord > o ||
              (t.from - $ <= r && t.to + $ >= r && (a += v)));
      }
      return a;
    }, `crossingPenalty`),
    b = i
      .map((e, t) => {
        if (!e.start || !e.end) return { idx: t, crossLane: 0, dx: 0, dy: 0 };
        let n = a.get(e.start),
          r = a.get(e.end),
          i = o.get(e.start),
          s = o.get(e.end);
        return {
          idx: t,
          crossLane: i && s && i.id !== s.id ? 1 : 0,
          dx: n && r ? Math.abs((r.x ?? 0) - (n.x ?? 0)) : 0,
          dy: n && r ? Math.abs((r.y ?? 0) - (n.y ?? 0)) : 0,
        };
      })
      .sort((e, t) => {
        if (e.crossLane !== t.crossLane) return t.crossLane - e.crossLane;
        let n = e.dx + e.dy,
          r = t.dx + t.dy;
        return Math.abs(n - r) > 1 ? n - r : e.idx - t.idx;
      })
      .map((e) => e.idx),
    x = l((e, t, n, r) => {
      let i = Math.min(e.x, t.x),
        a = Math.max(e.x, t.x),
        o = Math.min(e.y, t.y),
        s = Math.max(e.y, t.y);
      return !!d.find((c) =>
        (n && c.nodeId === n) || (r && c.nodeId === r)
          ? !1
          : Math.abs(e.x - t.x) > $
            ? c.minY < e.y && c.maxY > e.y && c.maxX > i && c.minX < a
            : c.minX < e.x && c.maxX > e.x && c.maxY > o && c.minY < s,
      );
    }, `isSegmentBlocked`),
    S = new Map(),
    C = new Map();
  for (let e of i)
    e.start &&
      e.end &&
      e.start !== e.end &&
      (C.set(e.start, (C.get(e.start) ?? 0) + 1),
      C.set(e.end, (C.get(e.end) ?? 0) + 1));
  let w = l((e, t) => nr(e, t, `bottom`), `determineSide`),
    T = new Map();
  for (let [e, t] of i.entries()) {
    if (
      !t.start ||
      !t.end ||
      t.start === t.end ||
      (t.points && t.points.length > 0)
    )
      continue;
    let n = a.get(t.start),
      r = a.get(t.end);
    if (!n || !r) continue;
    let i = (r.x ?? 0) - (n.x ?? 0),
      o = (r.y ?? 0) - (n.y ?? 0);
    T.set(e, {
      edgeIdx: e,
      srcId: t.start,
      dstId: t.end,
      srcSide: w(n, { x: r.x ?? 0, y: r.y ?? 0 }),
      dstSide: w(r, { x: n.x ?? 0, y: n.y ?? 0 }),
      absDx: Math.abs(i),
      absDy: Math.abs(o),
      dxSign: Math.sign(i),
      dySign: Math.sign(o),
    });
  }
  let E = l(
      (e) =>
        e.srcSide === `top` || e.srcSide === `bottom`
          ? e.absDx === 0
            ? 1 / 0
            : e.absDy / e.absDx
          : e.absDy === 0
            ? 1 / 0
            : e.absDx / e.absDy,
      `preferenceStrength`,
    ),
    D = l(
      (e) =>
        e.srcSide === `top` || e.srcSide === `bottom`
          ? e.dxSign >= 0
            ? `right`
            : `left`
          : e.dySign >= 0
            ? `bottom`
            : `top`,
      `secondarySide`,
    ),
    O = new Map();
  for (let e of T.values()) {
    let t = `${e.srcId}:${e.srcSide}`;
    (O.has(t) || O.set(t, []), O.get(t).push(e));
  }
  let k = new Map(),
    A = l((e, t) => `${e}:${t}`, `loadKey`);
  for (let e of T.values())
    (k.set(A(e.srcId, e.srcSide), (k.get(A(e.srcId, e.srcSide)) ?? 0) + 1),
      k.set(A(e.dstId, e.dstSide), (k.get(A(e.dstId, e.dstSide)) ?? 0) + 1));
  for (let e of O.values())
    if (!(e.length < 2)) {
      e.sort((e, t) => {
        let n = E(e),
          r = E(t);
        return Math.abs(n - r) > 1e-9 ? r - n : e.edgeIdx - t.edgeIdx;
      });
      for (let t = 1; t < e.length; t++) {
        let n = e[t],
          r = D(n),
          i = k.get(A(n.srcId, n.srcSide)) ?? 0,
          a = k.get(A(n.srcId, r)) ?? 0;
        a >= i ||
          (k.set(A(n.srcId, n.srcSide), i - 1),
          k.set(A(n.srcId, r), a + 1),
          (n.srcSide = r));
      }
    }
  let j = l((e) => {
      let t = e?.shape;
      return t === `question` || t === `diamond`;
    }, `isDiamondNode`),
    ee = new Map();
  for (let e of T.values())
    (ee.has(e.dstId) || ee.set(e.dstId, new Set()),
      ee.get(e.dstId).add(e.dstSide));
  for (let e of T.values()) {
    if (!j(a.get(e.srcId))) continue;
    let t = ee.get(e.srcId);
    if (!t?.has(e.srcSide)) continue;
    let n = D(e);
    if (t.has(n) || (k.get(A(e.srcId, n)) ?? 0) > 0) continue;
    let r = k.get(A(e.srcId, e.srcSide)) ?? 0;
    (k.set(A(e.srcId, e.srcSide), Math.max(0, r - 1)),
      k.set(A(e.srcId, n), 1),
      (e.srcSide = n));
  }
  for (let e of T.values()) {
    let { edgeIdx: t, srcId: n, dstId: r, srcSide: i, dstSide: o } = e,
      s = a.get(n),
      c = a.get(r),
      l = `${n}:${i}:src`,
      u = i === `top` || i === `bottom` ? (c.x ?? 0) : (c.y ?? 0);
    (S.has(l) || S.set(l, []), S.get(l).push({ edgeIdx: t, oppositeCoord: u }));
    let d = `${r}:${o}:dst`,
      f = o === `top` || o === `bottom` ? (s.x ?? 0) : (s.y ?? 0);
    (S.has(d) || S.set(d, []), S.get(d).push({ edgeIdx: t, oppositeCoord: f }));
  }
  let te = new Map();
  for (let [e, t] of S) {
    if (t.length < 2) continue;
    t.sort((e, t) => e.oppositeCoord - t.oppositeCoord);
    let n = e.split(`:`),
      r = n.slice(0, -2).join(`:`),
      i = n[n.length - 2],
      o = n[n.length - 1],
      s = a.get(r);
    if (!s) continue;
    let c = i === `left` || i === `right` ? (s.height ?? 10) : (s.width ?? 10),
      l = s.shape,
      u = l === `question` || l === `diamond` ? c * 0.3 : c,
      d = Math.min(20, Math.max(8, u / (t.length + 1))),
      f = -(d * (t.length - 1)) / 2;
    for (let [e, n] of t.entries()) {
      let t = f + e * d,
        r = `${n.edgeIdx}:${o}`;
      te.set(r, t);
    }
  }
  let M = l((e) => !!i[e]?.labelNodeId, `edgeHasLabelNode`),
    ne = l(
      (e, t) =>
        e
          ? (S.get(`${e}:${t}:src`) ?? []).some(({ edgeIdx: e }) => M(e)) ||
            (S.get(`${e}:${t}:dst`) ?? []).some(({ edgeIdx: e }) => M(e))
          : !1,
      `faceHasLabelNode`,
    ),
    re = l(
      (e, t, n) =>
        t === `top` || t === `bottom`
          ? { x: e.x + n, y: e.y }
          : { x: e.x, y: e.y + n },
      `applyPortOffset`,
    ),
    ie = l((e, t, n) => {
      let r = T.get(e),
        i = { x: n.x ?? 0, y: n.y ?? 0 },
        a = { x: t.x ?? 0, y: t.y ?? 0 },
        o = r?.srcSide ?? w(t, i),
        s = r?.dstSide ?? w(n, a),
        c = r ? p(t, r.srcSide) : m(t, i, !0),
        l = r ? p(n, r.dstSide) : m(n, a, !1),
        u = te.get(`${e}:src`),
        d = te.get(`${e}:dst`);
      return (
        u !== void 0 && (c = re(c, o, u)),
        d !== void 0 && (l = re(l, s, d)),
        { pSrcPort: c, pDstPort: l, srcSide: o, dstSide: s }
      );
    }, `portsForEdge`);
  for (let e of b) {
    let t = i[e];
    if (
      ((g[e] = []),
      !t.start ||
        !t.end ||
        (t.points && t.points.length > 0) ||
        t.start === t.end)
    )
      continue;
    let n = a.get(t.start),
      r = a.get(t.end);
    if (!n || !r) continue;
    let { pSrcPort: o, pDstPort: u, srcSide: p, dstSide: m } = ie(e, n, r),
      v = { ...o },
      b = { ...u },
      w = p === `top` || p === `bottom`,
      T = m === `top` || m === `bottom`;
    (w
      ? (v.y = o.y > (n.y ?? 0) ? o.y + Rr : o.y - Rr)
      : (v.x = o.x > (n.x ?? 0) ? o.x + Rr : o.x - Rr),
      T
        ? (b.y = u.y > (r.y ?? 0) ? u.y + Rr : u.y - Rr)
        : (b.x = u.x > (r.x ?? 0) ? u.x + Rr : u.x - Rr));
    let E = l((e, t) => {
        for (let n of d)
          if (
            !t.includes(n.nodeId) &&
            e.x > n.minX &&
            e.x < n.maxX &&
            e.y > n.minY &&
            e.y < n.maxY
          )
            return { inside: !0, obstacle: n };
        return { inside: !1 };
      }, `isPointInObstacle`),
      D = l((e, t, n, r, i) => {
        if (i) {
          let i = e.y > (t.y ?? 0);
          return {
            x: (n.x ?? 0) >= e.x ? r.maxX + Fr : r.minX - Fr,
            y: i ? r.maxY + Ir : r.minY - Ir,
            leavesPositiveSide: i,
          };
        }
        let a = e.x > (t.x ?? 0),
          o = (n.y ?? 0) >= e.y;
        return {
          x: a ? r.maxX + Fr : r.minX - Fr,
          y: o ? r.maxY + Ir : r.minY - Ir,
          leavesPositiveSide: a,
        };
      }, `obstacleDetour`),
      O = [],
      k = [t.start, t.end],
      A = E(v, k);
    if (A.inside && A.obstacle) {
      let e = A.obstacle;
      if (w) {
        let t = D(o, n, r, e, !0);
        ((v.x = t.x), (v.y = t.y));
        let i = t.leavesPositiveSide
          ? Math.min(e.minY - 2, o.y + Rr)
          : Math.max(e.maxY + 2, o.y - Rr);
        O = [
          { x: o.x, y: i },
          { x: t.x, y: i },
          { x: t.x, y: t.y },
        ];
      } else {
        let t = D(o, n, r, e, !1),
          i = t.leavesPositiveSide
            ? Math.min(e.minX - 2, o.x + Rr)
            : Math.max(e.maxX + 2, o.x - Rr);
        ((v.x = t.x),
          (v.y = t.y),
          (O = [
            { x: i, y: o.y },
            { x: i, y: t.y },
            { x: t.x, y: t.y },
          ]));
      }
    }
    let j = [],
      ee = E(b, k);
    if (ee.inside && ee.obstacle) {
      let e = ee.obstacle;
      if (T) {
        let t = D(u, r, n, e, !0);
        ((b.x = t.x),
          (b.y = t.y),
          (j = [
            { x: t.x, y: t.y },
            { x: u.x, y: t.y },
          ]));
      } else {
        let t = D(u, r, n, e, !1);
        ((b.x = t.x),
          (b.y = t.y),
          (j = [
            { x: t.x, y: t.y },
            { x: t.x, y: u.y },
          ]));
      }
    }
    if (O.length === 0 && j.length === 0) {
      let n = Fr,
        r = Math.abs(v.x - b.x) < n,
        i = Math.abs(v.y - b.y) < n,
        a = te.get(`${e}:src`) !== void 0 || te.get(`${e}:dst`) !== void 0,
        s =
          (S.get(`${t.start ?? ``}:${p}:src`)?.length ?? 0) +
          (S.get(`${t.start ?? ``}:${p}:dst`)?.length ?? 0),
        c =
          (S.get(`${t.end ?? ``}:${m}:src`)?.length ?? 0) +
          (S.get(`${t.end ?? ``}:${m}:dst`)?.length ?? 0),
        l = s > 1 || c > 1,
        d = C.get(t.start ?? ``) ?? 0,
        f = C.get(t.end ?? ``) ?? 0,
        g = (s > 1 && ne(t.start, p)) || (c > 1 && ne(t.end, m));
      if (
        (r || i) &&
        !a &&
        (!l || (l && !g && (s <= 1 || d <= 2) && (c <= 1 || f <= 2))) &&
        !x(o, u, t.start, t.end)
      ) {
        ((t.points = [{ ...o }, { ...v }, { ...b }, { ...u }]), _.add(e));
        let n = i ? `horizontal` : `vertical`,
          r = i ? o.y : o.x,
          a = i ? Math.min(o.x, u.x) : Math.min(o.y, u.y),
          s = i ? Math.max(o.x, u.x) : Math.max(o.y, u.y),
          c = {
            id: `fast-path-${n}-${r.toFixed(0)}-${e}`,
            orientation: n,
            coord: r,
            spanMin: a,
            spanMax: s,
            tracks: [],
          };
        h.push({
          edgeIndex: e,
          segmentIndex: 0,
          orientation: n,
          pipe: c,
          trackIndex: 0,
          from: a,
          to: s,
        });
        continue;
      }
    }
    ((v.x = f(`vertical`, v.x, v.y, v.y).coord),
      (b.x = f(`vertical`, b.x, b.y, b.y).coord));
    let M = Math.min(v.x, b.x) - 50,
      re = Math.max(v.x, b.x) + 50,
      N = Math.min(v.y, b.y) - 50,
      ae = Math.max(v.y, b.y) + 50;
    for (let e of d) {
      let t = Math.min(v.x, b.x),
        n = Math.max(v.x, b.x),
        r = Math.min(v.y, b.y),
        i = Math.max(v.y, b.y);
      e.minX < n &&
        e.maxX > t &&
        e.minY < i &&
        e.maxY > r &&
        ((M = Math.min(M, e.minX - Lr)),
        (re = Math.max(re, e.maxX + Lr)),
        (N = Math.min(N, e.minY - Lr)),
        (ae = Math.max(ae, e.maxY + Lr)));
    }
    for (let e of d) {
      if (e.maxX < M || e.minX > re || e.maxY < N || e.minY > ae) continue;
      let t = Fr;
      (f(`horizontal`, e.minY - t, M, re), f(`horizontal`, e.maxY + t, M, re));
      let n = Ir;
      (f(`vertical`, e.minX - n, N, ae), f(`vertical`, e.maxX + n, N, ae));
    }
    (f(`horizontal`, v.y, M, re), f(`horizontal`, b.y, M, re));
    let oe = s.filter(
        (e) => e.orientation === `horizontal` && e.coord >= N && e.coord <= ae,
      ),
      P = s.filter(
        (e) => e.orientation === `vertical` && e.coord >= M && e.coord <= re,
      ),
      se = l((e, t) => `${e.toFixed(1)},${t.toFixed(1)}`, `getKey`),
      ce = se(v.x, v.y),
      le = se(b.x, b.y),
      ue = new Map(),
      de = new Map(),
      fe = new Map(),
      pe = new Set(),
      F = [];
    (ue.set(ce, 0),
      fe.set(ce, `n`),
      F.push({ key: ce, f: Math.hypot(b.x - v.x, b.y - v.y), pt: v }),
      pe.add(ce));
    let I = [],
      me = l((e, n) => x(e, n, t.start, t.end), `checkSegmentBlocked`),
      he = { x: b.x, y: v.y },
      ge = me(v, he),
      _e = me(he, b),
      ve = ge || _e,
      ye = { x: v.x, y: b.y },
      be = me(v, ye),
      xe = me(ye, b);
    if (
      (ve
        ? be || xe || (I = Math.abs(v.x - b.x) < $ ? [v, b] : [v, ye, b])
        : (I =
            Math.abs(v.y - b.y) < $ || Math.abs(v.x - b.x) < $
              ? [v, b]
              : [v, he, b]),
      I.length === 0)
    )
      for (; F.length > 0; ) {
        F.sort((e, t) => e.f - t.f);
        let n = F.shift();
        if ((pe.delete(n.key), n.key === le)) {
          let e = le,
            t = b;
          for (I = [t]; de.has(e); ) {
            let n = de.get(e);
            (I.unshift(n), (t = n), (e = se(n.x, n.y)));
          }
          break;
        }
        let r = n.pt.x,
          i = n.pt.y,
          a = P.sort((e, t) => e.coord - t.coord),
          o = a.findIndex((e) => Math.abs(e.coord - r) < 1),
          s = oe.sort((e, t) => e.coord - t.coord),
          c = s.findIndex((e) => Math.abs(e.coord - i) < 1),
          l = [];
        (o > 0 && l.push({ x: a[o - 1].coord, y: i }),
          o >= 0 && o < a.length - 1 && l.push({ x: a[o + 1].coord, y: i }),
          c > 0 && l.push({ x: r, y: s[c - 1].coord }),
          c >= 0 && c < s.length - 1 && l.push({ x: r, y: s[c + 1].coord }));
        for (let a of l) {
          let o = Math.min(r, a.x),
            s = Math.max(r, a.x),
            c = Math.min(i, a.y),
            l = Math.max(i, a.y);
          if (
            d.some((e) =>
              e.nodeId === t.start || e.nodeId === t.end
                ? !1
                : o === s
                  ? e.minX < r && e.maxX > r && e.maxY > c && e.minY < l
                  : e.minY < i && e.maxY > i && e.maxX > o && e.minX < s,
            )
          )
            continue;
          let u = se(a.x, a.y),
            f = Math.abs(a.x - r) + Math.abs(a.y - i),
            p = y(e, n.pt, a),
            m = 0,
            h = b.x - v.x,
            g = b.y - v.y,
            _ = a.x - r,
            x = a.y - i;
          (((g > 10 && x < -5) || (g < -10 && x > 5)) &&
            (m = Math.abs(x) * 100),
            ((h > 10 && _ < -5) || (h < -10 && _ > 5)) &&
              (m += Math.abs(_) * 50));
          let S = 0,
            C = fe.get(n.key) ?? `n`,
            w = Math.abs(_) > $ ? `h` : `v`;
          C !== `n` && C !== w && (S = 50);
          let T = f + p + m + S,
            E = (ue.get(n.key) ?? 1 / 0) + T,
            D = Math.abs(b.x - a.x) + Math.abs(b.y - a.y);
          if (E < (ue.get(u) ?? 1 / 0)) {
            if ((de.set(u, n.pt), ue.set(u, E), fe.set(u, w), !pe.has(u)))
              (F.push({ key: u, f: E + D, pt: a }), pe.add(u));
            else {
              let e = F.findIndex((e) => e.key === u);
              e !== -1 && (F[e].f = E + D);
            }
          }
        }
      }
    if ((I.length === 0 && (I = [v, { x: v.x, y: b.y }, b]), I.length > 4)) {
      let e = I[0],
        t = I[I.length - 1],
        n = Math.min(e.x, t.x),
        r = Math.max(e.x, t.x),
        i = Math.min(e.y, t.y),
        a = Math.max(e.y, t.y);
      for (let e of I)
        ((n = Math.min(n, e.x)),
          (r = Math.max(r, e.x)),
          (i = Math.min(i, e.y)),
          (a = Math.max(a, e.y)));
      let o = r > Math.max(e.x, t.x),
        s = n < Math.min(e.x, t.x);
      if (c) {
        let i = Ir;
        if (o) {
          let n = Math.max(e.x, t.x),
            a = Math.min(e.y, t.y),
            o = Math.max(e.y, t.y),
            s = d.filter(
              (e) => e.minX < n && e.maxX > n && e.minY < o && e.maxY > a,
            );
          if (s.length > 0) {
            let n = Math.max(e.x, t.x);
            for (let e of s) {
              let t = (e.minX + e.maxX) / 2;
              if (e.visualXHalfExtent === void 0 || isNaN(e.visualXHalfExtent))
                continue;
              let r = t + e.visualXHalfExtent + i;
              n = Math.max(n, r);
            }
            isNaN(n) || (r = n);
          }
        }
        if (s) {
          let r = d.filter(
            (n) =>
              n.minX < Math.min(e.x, t.x) + i &&
              n.minY < Math.max(e.y, t.y) &&
              n.maxY > Math.min(e.y, t.y),
          );
          if (r.length > 0) {
            let a = Math.min(e.x, t.x);
            for (let e of r) {
              let t = (e.minX + e.maxX) / 2 - e.visualXHalfExtent - i;
              a = Math.min(a, t);
            }
            n = a;
          }
        }
      }
      let u = l((n) => {
          let r = t.y > e.y,
            i = d.filter((n) => {
              let r =
                  Math.min(e.x, t.x) < n.maxX && Math.max(e.x, t.x) > n.minX,
                i = Math.min(e.y, t.y) < n.maxY && Math.max(e.y, t.y) > n.minY;
              return r && i;
            }),
            a = i;
          if (c && i.length > 0) {
            let e = i.filter((e) => e.minX < n && e.maxX > n);
            e.length > 0 && (a = e);
          }
          if (a.length === 0) return t.y;
          let o = Fr;
          if (r) {
            let e = Math.max(...a.map((e) => e.maxY)) + o;
            if (e < t.y - $) return e;
          } else {
            let e = Math.min(...a.map((e) => e.minY)) - o;
            if (e > t.y + $) return e;
          }
          return t.y;
        }, `findBestReturnY`),
        f = l((n) => {
          let r = u(n),
            i = { x: n, y: e.y },
            a = { x: n, y: r },
            o = { x: t.x, y: r },
            s = me(e, i),
            c = me(i, a),
            l = me(a, o),
            d = r !== t.y && me(o, t);
          return !s && !c && !l && !d
            ? Math.abs(r - t.y) < $
              ? [e, i, a, t]
              : [e, i, a, o, t]
            : null;
        }, `trySimplifyWithDetourX`),
        p = o && !s ? f(r) : s && !o ? f(n) : null;
      p && (I = p);
    }
    let L = [o, ...O, ...I, ...j.reverse(), u];
    if (L.length >= 3) {
      let e = L[L.length - 1],
        t = L[L.length - 2],
        n = L[L.length - 3],
        r = Math.abs(n.y - t.y) < $ && Math.abs(t.y - e.y) < $,
        i = Math.abs(n.x - t.x) < $ && Math.abs(t.x - e.x) < $;
      if (r) {
        let r = Math.sign(t.x - n.x),
          i = Math.sign(e.x - n.x);
        r !== 0 &&
          r === i &&
          Math.abs(t.x - n.x) > Math.abs(e.x - n.x) &&
          L.splice(-2, 1);
      } else if (i) {
        let r = Math.sign(t.y - n.y),
          i = Math.sign(e.y - n.y);
        r !== 0 &&
          r === i &&
          Math.abs(t.y - n.y) > Math.abs(e.y - n.y) &&
          L.splice(-2, 1);
      }
    }
    let R = [L[0]];
    for (let e = 1; e < L.length - 1; e++) {
      if (e === 1) {
        R.push(L[e]);
        continue;
      }
      let t = R[R.length - 1],
        n = L[e],
        r = L[e + 1];
      if (Math.abs(t.y - n.y) < $ && Math.abs(n.y - r.y) < $) {
        if (n.x > t.x != r.x > n.x) {
          R.push(n);
          continue;
        }
        continue;
      }
      if (Math.abs(t.x - n.x) < $ && Math.abs(n.x - r.x) < $) {
        if (n.y > t.y != r.y > n.y) {
          R.push(n);
          continue;
        }
        continue;
      }
      R.push(n);
    }
    R.push(L[L.length - 1]);
    for (let t = 0; t < R.length - 1; t++) {
      let n = R[t],
        r = R[t + 1],
        i = Math.abs(n.x - r.x) < $ ? `vertical` : `horizontal`,
        a = i === `vertical` ? n.x : n.y,
        o = i === `vertical` ? Math.min(n.y, r.y) : Math.min(n.x, r.x),
        s = i === `vertical` ? Math.max(n.y, r.y) : Math.max(n.x, r.x),
        c = f(i, a, o, s),
        l = {
          edgeIndex: e,
          segmentIndex: t,
          orientation: i,
          pipe: c,
          trackIndex: 0,
          from: o,
          to: s,
        };
      (h.push(l),
        g[e].push(h.length - 1),
        c.tracks[0] ||
          (c.tracks[0] = { index: 0, coord: c.coord, segments: [] }),
        c.tracks[0].segments.push({
          edgeIndex: e,
          segmentIndex: t,
          from: o,
          to: s,
        }));
    }
  }
  let N = l((e, t) => e.from < t.to && t.from < e.to, `segmentsOverlap`),
    ae = l((e, t, n, r) => {
      let i = !r.segments.some(
          (n) =>
            (n.edgeIndex !== t.edgeIndex ||
              n.segmentIndex !== t.segmentIndex) &&
            N(n, e),
        ),
        a = !n.segments.some(
          (n) =>
            (n.edgeIndex !== e.edgeIndex ||
              n.segmentIndex !== e.segmentIndex) &&
            N(n, t),
        );
      return i && a
        ? ((e.trackIndex = r.index),
          (t.trackIndex = n.index),
          (n.segments = [
            ...n.segments.filter(
              (t) =>
                t.edgeIndex !== e.edgeIndex ||
                t.segmentIndex !== e.segmentIndex,
            ),
            {
              edgeIndex: t.edgeIndex,
              segmentIndex: t.segmentIndex,
              from: t.from,
              to: t.to,
            },
          ]),
          (r.segments = [
            ...r.segments.filter(
              (e) =>
                e.edgeIndex !== t.edgeIndex ||
                e.segmentIndex !== t.segmentIndex,
            ),
            {
              edgeIndex: e.edgeIndex,
              segmentIndex: e.segmentIndex,
              from: e.from,
              to: e.to,
            },
          ]),
          !0)
        : !1;
    }, `trySwapSegmentsAcrossTracks`),
    oe = l((e) => {
      let t = e.tracks.length;
      return ((e.tracks[t] = { index: t, coord: e.coord, segments: [] }), t);
    }, `createNewTrack`),
    P = l((e, t) => {
      let n = e.pipe.tracks[e.trackIndex];
      ((n.segments = n.segments.filter(
        (t) => t.edgeIndex !== e.edgeIndex || t.segmentIndex !== e.segmentIndex,
      )),
        (e.trackIndex = t),
        e.pipe.tracks[t].segments.push({
          edgeIndex: e.edgeIndex,
          segmentIndex: e.segmentIndex,
          from: e.from,
          to: e.to,
        }));
    }, `moveSegmentToTrack`),
    se = l((e, t) => {
      let n = g[e.edgeIndex];
      for (let r of n) {
        let n = h[r];
        n.pipe === e.pipe && P(n, t);
      }
    }, `moveSegmentChainToTrack`),
    ce = l((e) => {
      let t = g[e.edgeIndex],
        n = t.indexOf(h.indexOf(e)),
        r = [];
      return (
        n > 0 && r.push(h[t[n - 1]]),
        n < t.length - 1 && r.push(h[t[n + 1]]),
        r
      );
    }, `getAdjacentSegmentsAlongEdge`),
    le = l((e, t) => {
      if (e.orientation === t.orientation) return !1;
      let n = e.orientation === `horizontal` ? e : t,
        r = e.orientation === `horizontal` ? t : e;
      return (
        r.pipe.coord > n.from &&
        r.pipe.coord < n.to &&
        n.pipe.coord > r.from &&
        n.pipe.coord < r.to
      );
    }, `haveAnyCrossing`),
    ue = l((e, t) => {
      for (let n of e.tracks)
        if (
          !n.segments.some(
            (e) =>
              (e.edgeIndex !== t.edgeIndex ||
                e.segmentIndex !== t.segmentIndex) &&
              N(e, t),
          )
        )
          return n.index;
      return -1;
    }, `findAvailableTrack`),
    de = l((e, t) => {
      if (e.trackIndex === t.trackIndex) return N(e, t);
      let n = ce(e),
        r = ce(t);
      return n.some((e) => r.some((t) => le(e, t)));
    }, `segmentsConflict`),
    fe = l((e, t, n) => {
      if (ae(e, t, e.pipe.tracks[e.trackIndex], t.pipe.tracks[t.trackIndex]))
        return;
      let r = ue(e.pipe, t);
      n(t, r === -1 ? oe(e.pipe) : r);
    }, `resolveTrackConflict`),
    pe = l((e) => {
      let t = 0;
      for (let n = 0; n < e.length; n++)
        for (let r = n + 1; r < e.length; r++) {
          let i = e[n],
            a = e[r];
          i.pipe === a.pipe && de(i, a) && (t++, fe(i, a, se));
        }
      return t;
    }, `resolveHandleConflicts`),
    F = new Map(),
    I = l((e) => {
      if (F.has(e)) return F.get(e);
      let t = g[e];
      if (t.length === 0) {
        let t = { dest: 0, deviation: 0, base: 0, delta: 0 };
        return (F.set(e, t), t);
      }
      let n = h[t[0]].pipe.coord,
        r = n;
      for (let e = 1; e < t.length; e++) {
        let i = h[t[e]];
        if (i.orientation === `horizontal`) {
          let e = i.from,
            t = i.to;
          r = Math.abs(e - n) > Math.abs(t - n) ? e : t;
          break;
        }
      }
      let i = Math.abs(r - n),
        a = { dest: r, deviation: i, base: n, delta: r - n };
      return (F.set(e, a), a);
    }, `getDestInfo`),
    me = l(() => {
      let e = 0,
        t = new Map();
      for (let [e, n] of i.entries())
        g[e].length !== 0 &&
          n.start &&
          (t.has(n.start) || t.set(n.start, []), t.get(n.start).push(e));
      let n = l((e) => {
        let t = i[e];
        if (!t.start || !t.end) return 0;
        let n = a.get(t.start),
          r = a.get(t.end);
        if (!n || !r) return 0;
        let o = (r.x ?? 0) - (n.x ?? 0),
          s = (r.y ?? 0) - (n.y ?? 0);
        return Math.abs(o) + Math.abs(s);
      }, `getEdgeDistance`);
      for (let r of t.values()) {
        r.sort((e, t) => {
          let r = I(e),
            i = I(t);
          if (Math.abs(r.deviation - i.deviation) > 1)
            return r.deviation - i.deviation;
          if (Math.abs(r.dest - i.dest) > 1) return r.dest - i.dest;
          let a = n(e),
            o = n(t);
          if (Math.abs(a - o) > 1) return o - a;
          let s = g[e].length,
            c = g[t].length;
          if (s !== c) return s - c;
          if (s === 1) {
            let n = g[e][0],
              r = g[t][0];
            if (h[n] && h[r]) {
              let e = h[n],
                t = h[r],
                i = Math.abs(e.to - e.from),
                a = Math.abs(t.to - t.from);
              if (Math.abs(i - a) > 1) return i - a;
            }
          }
          return 0;
        });
        let t = r.map((e) => h[g[e][0]]);
        e += pe(t);
      }
      return e;
    }, `fixSourceHandleCrossings`),
    he = l(() => {
      let e = 0,
        t = new Map();
      for (let [e, n] of i.entries())
        g[e].length !== 0 &&
          n.end &&
          (t.has(n.end) || t.set(n.end, []), t.get(n.end).push(e));
      for (let n of t.values()) {
        n.sort((e, t) => {
          let n = l((e) => {
              let t = g[e];
              if (t.length < 2) return 0;
              let n = h[t[t.length - 2]];
              return Math.abs(n.to - n.from);
            }, `getDist`),
            r = n(e),
            i = n(t);
          return Math.abs(r - i) > 0.1 ? r - i : e - t;
        });
        let t = n.map((e) => h[g[e][g[e].length - 1]]);
        e += pe(t);
      }
      return e;
    }, `fixTargetHandleCrossings`),
    ge = l(() => {
      let e = 0;
      for (let t of s) {
        let n = [];
        for (let e of t.tracks)
          for (let t of e.segments) {
            let e = g[t.edgeIndex].find(
              (e) => h[e].segmentIndex === t.segmentIndex,
            );
            e !== void 0 && n.push(h[e]);
          }
        n.sort(
          (e, t) =>
            e.edgeIndex - t.edgeIndex || e.segmentIndex - t.segmentIndex,
        );
        for (let t = 0; t < n.length; t++)
          for (let r = t + 1; r < n.length; r++) {
            let i = n[t],
              a = n[r];
            de(i, a) && (e++, fe(i, a, P));
          }
      }
      return e;
    }, `fixPipeCrossings`),
    _e = 0;
  for (; _e < 10; ) {
    let e = 0;
    if (((e += me()), (e += he()), (e += ge()), e === 0)) break;
    _e++;
  }
  let ve = new Map();
  for (let e of s) {
    let t = [];
    (e.tracks.forEach((e) => {
      e.segments.forEach((n) => {
        t.push({
          edgeIndex: n.edgeIndex,
          segmentIndex: n.segmentIndex,
          trackIndex: e.index,
          from: n.from,
          to: n.to,
        });
      });
    }),
      t.sort((e, t) => e.from - t.from));
    let n = [];
    if (t.length > 0) {
      let e = [t[0]],
        r = t[0].to;
      for (let i = 1; i < t.length; i++) {
        let a = t[i];
        a.from < r
          ? (e.push(a), (r = Math.max(r, a.to)))
          : (n.push(e), (e = [a]), (r = a.to));
      }
      n.push(e);
    }
    for (let t of n) {
      let n = new Set();
      t.forEach((e) => n.add(e.trackIndex));
      let r = new Map();
      t.forEach((e) => {
        let t = I(e.edgeIndex);
        r.set(e.trackIndex, (r.get(e.trackIndex) ?? 0) + t.delta);
      });
      let i = [...n].filter((e) => (r.get(e) ?? 0) < -1),
        a = [...n].filter((e) => (r.get(e) ?? 0) > 1),
        o = [...n].filter((e) => Math.abs(r.get(e) ?? 0) <= 1);
      (i.sort((e, t) => (r.get(t) ?? 0) - (r.get(e) ?? 0)),
        a.sort((e, t) => (r.get(e) ?? 0) - (r.get(t) ?? 0)));
      let s = l((n, r) => {
          t.filter((e) => e.trackIndex === n).forEach((t) => {
            let n = _.has(t.edgeIndex) ? e.coord : r;
            ve.set(`${t.edgeIndex}-${t.segmentIndex}`, n);
          });
        }, `assignCoord`),
        c = 0;
      for (let t of i) (c++, s(t, e.coord - c * zr));
      if (o.length === 0 && n.size > 0) {
        let e = [...n].sort(
            (e, t) => Math.abs(r.get(e) ?? 0) - Math.abs(r.get(t) ?? 0),
          )[0],
          t = i.indexOf(e);
        t !== -1 && i.splice(t, 1);
        let s = a.indexOf(e);
        (s !== -1 && a.splice(s, 1), o.push(e));
      }
      let u = 0;
      for (let t of o) {
        if (u === 0) s(t, e.coord);
        else {
          let n = u % 2 == 1 ? 1 : -1,
            r = Math.ceil(u / 2);
          s(t, e.coord + n * r * zr * 0.5);
        }
        u++;
      }
      let d = 0;
      for (let t of a) (d++, s(t, e.coord + d * zr));
    }
  }
  for (let [e, t] of i.entries()) {
    let n = g[e] ?? [];
    if (n.length === 0) continue;
    let r = [],
      { pSrcPort: i, pDstPort: o } = ie(e, a.get(t.start), a.get(t.end)),
      s = n.map((e) => {
        let t = h[e],
          n = ve.get(`${t.edgeIndex}-${t.segmentIndex}`) ?? t.pipe.coord;
        return { orient: t.orientation, coord: n, from: t.from, to: t.to };
      });
    r.push(i);
    for (let e = 0; e < s.length; e++) {
      let t = s[e],
        n = r[r.length - 1],
        i = t.orient === `vertical` ? n.y : n.x,
        a = t.orient === `vertical` ? n.x : n.y,
        o = s[e + 1],
        c = e < s.length - 1;
      if (
        (Math.abs(a - t.coord) > $ && r.push(ir(t, i)),
        c && o.orient === t.orient)
      ) {
        if (Math.abs(t.coord - o.coord) > $) {
          let e = t.orient === `vertical` ? (i + o.from) / 2 : rr(t, o);
          r.push(ir(t, e), ir(o, e));
        } else (e === 0 || e === s.length - 2) && r.push(ir(t, rr(t, o)));
      } else if (c) r.push(ir(t, o.coord));
      else {
        let e = Math.abs(t.from - i) < Math.abs(t.to - i) ? t.to : t.from;
        r.push(ir(t, e));
      }
    }
    let c = r[r.length - 1];
    (Math.abs(c.x - o.x) > $ || Math.abs(c.y - o.y) > $) && r.push(o);
    let l = [];
    r.length > 0 && l.push(r[0]);
    for (let e = 1; e < r.length; e++) {
      let t = r[e],
        n = l[l.length - 1];
      (Math.abs(t.x - n.x) > $ || Math.abs(t.y - n.y) > $) && l.push(t);
    }
    t.points = l;
  }
  for (let e of i) {
    let t = e.__originalEdge;
    t && e.points && (t.points = e.points);
  }
  e.edges = (e.edges ?? []).filter((e) => !e.isLayoutOnly);
  let ye = l((e, t) => {
    let n = t.x ?? 0,
      r = t.y ?? 0,
      i = t.width ?? 0,
      a = t.height ?? 0;
    if (i <= 0 || a <= 0) return e;
    let o = n - i / 2,
      s = n + i / 2,
      c = r - a / 2,
      l = r + a / 2;
    if (e.x < o || e.x > s || e.y < c || e.y > l) return e;
    let u = e.x - o,
      d = s - e.x,
      f = e.y - c,
      p = l - e.y,
      m = Math.min(u, d, f, p);
    return m === u
      ? { x: o, y: e.y }
      : m === d
        ? { x: s, y: e.y }
        : m === f
          ? { x: e.x, y: c }
          : { x: e.x, y: l };
  }, `nodeBoundaryClamp`);
  for (let t of e.edges) {
    let e = t.points;
    if (!e || e.length < 2) continue;
    let n = t.start,
      r = t.end,
      i = n ? a.get(n) : void 0,
      o = r ? a.get(r) : void 0;
    (i && (e[0] = ye(e[0], i)),
      o && (e[e.length - 1] = ye(e[e.length - 1], o)));
  }
  return e;
}
function or(e) {
  return e.direction ?? `TB`;
}
function sr(e) {
  let t = be(e),
    n = e.config.flowchart?.nodeSpacing ?? 40,
    r = e.config.flowchart?.rankSpacing ?? 100,
    i = e.config.swimlane?.ignoreCrossLaneEdges ?? !0,
    a = e.config.swimlane?.optimizeRanksByCrossings ?? !0,
    o = e.config.swimlane?.automaticLaneOrdering ?? !1,
    s = or(e),
    { ordered: c, coordinates: l } = tr(t, {
      nodeGap: n,
      layerGap: r,
      ignoreCrossLaneEdges: i,
      optimizeRanksByCrossings: a,
      automaticLaneOrdering: o,
      direction: s,
    });
  xe(t, c, l, { nodeGap: n, layerGap: r });
  for (let t of e.edges ?? []) delete t.points;
  ar(e, s);
  for (let t of e.edges ?? [])
    (!t.curve || t.curve === `basis`) && (t.curve = `rounded`);
  return (Yt(e, s), Jt(e), s);
}
async function cr(e, t) {
  let n = t.select(`g`);
  (te(n, e.markers, e.type, e.diagramId), E(), ne(), O(), c(), ye(e));
  let r = L(e);
  ((e.nodes = r.nodes), (e.edges = r.edges));
  let { groups: i } = await re(n, e);
  (sr(e), await he(e, i));
}
var lr,
  ur,
  dr,
  fr,
  pr,
  mr,
  hr,
  gr,
  q,
  J,
  _r,
  vr,
  yr,
  br,
  xr,
  Y,
  X,
  Z,
  Sr,
  Cr,
  wr,
  Q,
  Tr,
  Er,
  Dr,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  Nr,
  $,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr;
function Br() {
  return (Br = e(() => {
    (s(),
      M(),
      w(),
      S(),
      _(),
      y(),
      h(),
      m(),
      o(),
      f(),
      i(),
      u(),
      x(),
      t(),
      l(re, `createGraphWithElements`),
      (lr = 5),
      (ur = 1e-5),
      (dr = 1e-6),
      l(ie, `buildSegmentList`),
      l(N, `segmentIntersection`),
      l(ae, `isHorizontalSeg`),
      l(oe, `findEdgeIntersections`),
      l(P, `fmt`),
      l(se, `pointToString`),
      l(ce, `getArcSweepFlag`),
      (fr = 0.001),
      l(le, `applyMarkerOffsets`),
      l(ue, `emitJump`),
      l(de, `computeRoundedCorner`),
      l(fe, `rewriteEdgePath`),
      l(pe, `isStraightPath`),
      l(F, `curveSupportsLineHops`),
      l(I, `decodeDataPoints`),
      l(me, `applyLineJumpsToSvg`),
      l(he, `adjustLayout`),
      l(ge, `positionEdgeLabel`),
      (pr = `__swimlane_default__`),
      (mr = 21),
      (hr = 20),
      l(_e, `topLaneHorizontalPadding`),
      l(ve, `assignTopLaneTitleRect`),
      l(ye, `prepareLayoutForSwimlanes`),
      l(be, `toGraphView`),
      l(xe, `writeBackToLayoutData`),
      (gr = `[EdgeLabelNodes]`),
      l(L, `createEdgeLabelNodes`),
      (q = 0.001),
      l(R, `measuredNodeRect`),
      l(Se, `nodeBoundsInfoFor`),
      l(Ce, `samePoint`),
      l(z, `sameX`),
      l(B, `sameY`),
      l(V, `isHorizontalSegment`),
      l(H, `isVerticalSegment`),
      l(U, `overlapLength`),
      l(we, `sameAxisSegmentOverlapLength`),
      l(Te, `orthogonalSegmentsForPoints`),
      l(Ee, `countOrthogonalBends`),
      l(W, `dedupeConsecutivePoints`),
      l(De, `classifyThreeSegmentRoute`),
      l(Oe, `segmentBoundsOverlapRect`),
      l(ke, `pointInsideRect`),
      l(Ae, `rectContainsRect`),
      l(je, `rectsOverlap`),
      l(Me, `inflateRect`),
      l(Ne, `rectFromCenterSize`),
      l(G, `rectOfNodeBounds`),
      l(Pe, `portForRectSide`),
      l(Fe, `buildOrthogonalPortPath`),
      l(Ie, `buildSameSideTrackPath`),
      l(Le, `collectRealNodeBounds`),
      l(Re, `collectNodeRectEntries`),
      l(ze, `collectLayoutNodeRects`),
      l(Be, `getNodePairGeometry`),
      l(K, `segmentHitsAnyRect`),
      l(Ve, `orthogonalSegmentsCross`),
      l(He, `sameAxisSegmentsOverlap`),
      l(Ue, `segmentConflictsWithAnyEdge`),
      l(We, `orthogonalSegmentsStrictlyCross`),
      l(Ge, `strictlyBetween`),
      l(Ke, `isCollinearIntermediate`),
      l(qe, `simplifyPolylineOnce`),
      l(Je, `orthogonalizePolyline`),
      l(Ye, `simplifyPolyline`),
      (J = 0.001),
      (_r = 0.5),
      (vr = 4),
      l(Xe, `endpointContextFor`),
      l(Ze, `segmentEnterPoint`),
      l(Qe, `clipEndpoint`),
      l($e, `clipEdgeEndpointsToNodeBoundaries`),
      l(et, `snapEndpointToBoundary`),
      l(tt, `firstDistinctAdjacent`),
      l(nt, `cornerClearanceRange`),
      l(rt, `clampToCornerClearance`),
      l(it, `intersectRanges`),
      l(at, `clearanceRangeForSide`),
      l(ot, `terminalSideForSegment`),
      l(st, `isHorizontalSide`),
      l(ct, `straightClearanceRange`),
      l(lt, `clearStraightEndpointCornerAxis`),
      l(ut, `clearStraightEndpointCornerConnections`),
      l(dt, `cornerClearedEndpoint`),
      l(ft, `moveCollinearEndpointRun`),
      l(pt, `clearEndpointCornerConnection`),
      l(mt, `borderSideForSegment`),
      l(ht, `leavesOutward`),
      l(gt, `collapseOwnBorderStub`),
      l(_t, `snapAndCollapseEndpoints`),
      l(vt, `prepareEdgeEndpointsForRenderer`),
      l(yt, `buildNodeMap`),
      l(bt, `resolveTopLevelGroupId`),
      l(xt, `groupDepth`),
      l(St, `boundsForChildren`),
      l(Ct, `applyGroupBounds`),
      l(wt, `recomputeNestedGroupBounds`),
      l(Tt, `mirrorAxis`),
      l(Et, `applyBtDirectionTransform`),
      l(Dt, `applyLrDirectionTransform`),
      (yr = 1e-6),
      (br = 8),
      (xr = [0, br, -br, 2 * br, -2 * br]),
      l(Ot, `portSwapToLShape`),
      l(kt, `collapseShortTerminalStub`),
      (Y = 0.001),
      (X = 8),
      (Z = Te),
      (Sr = l((e, t) => z(e, t, Y) || B(e, t, Y), `orthogonallyAligned`)),
      l(At, `separateSharedRenderedTerminalLanes`),
      l(jt, `collapseRedundantRectangularDoglegs`),
      l(Mt, `liftObstacleHuggingSameSideRails`),
      l(Nt, `liftTopLaneTitleBandsAboveRails`),
      l(Pt, `shiftLeftLaneTitleBandsLeftOfRails`),
      l(Ft, `swapDestinationTerminalTailsToReduceCrossings`),
      l(It, `reassignCrossingExternalRailChannels`),
      l(Lt, `shortcutRedundantOrthogonalJogs`),
      l(Rt, `resolveRenderedOrthogonalCrossings`),
      (Cr = 0.001),
      (wr = 8),
      l(zt, `simplifyDetouredEdges`),
      (Q = 0.001),
      (Tr = 10),
      (Er = 7),
      l(Bt, `markerClearanceRectFor`),
      l(Vt, `normalizeRect`),
      l(Ht, `labelOverlapsOwnMarker`),
      l(Ut, `anchorLabelsToPolyline`),
      (Dr = 1e-6),
      (Or = 4),
      (kr = 3),
      l(Wt, `pairKey`),
      l(Gt, `straightenCollinearSiblingDetours`),
      l(Kt, `nudgeSharedInteriorSubpaths`),
      l(qt, `segmentsIntersect`),
      l(Jt, `validateSwimlanesLayout`),
      l(Yt, `postProcessSwimlaneLayout`),
      l(Xt, `normalizeGraph`),
      l(Zt, `incoming`),
      l(Qt, `buildSuccessorMap`),
      l($t, `buildSortedSuccessorMap`),
      l(en, `buildInDegreeMap`),
      l(tn, `sortedZeroInDegreeNodes`),
      l(nn, `buildPredecessorSuccessorMaps`),
      l(rn, `buildLayersFromRanks`),
      l(an, `topoSortIfAcyclic`),
      l(on, `buildLayerIndex`),
      l(sn, `countInversions`),
      l(cn, `removeCycles_DFS`),
      l(ln, `buildTopLaneMap`),
      l(un, `createTopLaneResolver`),
      l(dn, `buildTopLaneOrder`),
      l(fn, `resolveTopLaneOrder`),
      (Ar = { EPSILON: 1e-6 }),
      (jr = {
        GRAVITY_ITERATIONS: 8,
        MAX_CROSSING_OPTIMIZATION_PASSES: 4,
        DEFAULT_COMPACT_SINGLE_INPUT: !0,
      }),
      (Mr = { DEFAULT_LAYER_GAP: 100, DEFAULT_NODE_GAP: 40 }),
      l(pn, `buildDrivingTree`),
      l(mn, `chooseParent`),
      l(hn, `buildAdjacency`),
      l(gn, `assignComponents`),
      l(_n, `computeBlocks`),
      l(vn, `popBlock`),
      l(yn, `computeSubtreeCrossCounts`),
      l(bn, `annotateMinimumLayers`),
      l(xn, `compareByRankThenId`),
      l(Sn, `emitNodesInTreeOrder`),
      l(Cn, `deduplicateLayers`),
      l(wn, `createChildOrderer`),
      l(Tn, `buildMultitreeLayerOrder`),
      l(En, `countCrossingsBetweenAdjacent`),
      l(Dn, `totalCrossings`),
      l(On, `optimizeRanksByCrossings`),
      l(kn, `adjustCrossLaneSources`),
      l(An, `assignLayers_LongestPath`),
      l(jn, `assignLayers_Gravity`),
      l(Mn, `topoSortByGenerationIfAcyclic`),
      l(Nn, `assignLayers_LaneAwareCompact`),
      l(Pn, `makeProperLayering`),
      l(Fn, `median`),
      l(In, `barycenter`),
      l(Ln, `neighborPositionsFor`),
      l(Rn, `currentOrderTieBreak`),
      l(zn, `countCrossingsBetweenAdjacent`),
      l(Bn, `sortByHeuristic`),
      l(Vn, `reorderLayer`),
      l(Hn, `transposeImprove`),
      l(Un, `orderLayers`),
      l(Wn, `assignCoordinates`),
      (Nr = 8),
      l(Gn, `hashString`),
      l(Kn, `mulberry32`),
      l(qn, `deterministicShuffle`),
      l(Jn, `sourceDistance`),
      l(Yn, `laneArrangementCost`),
      l(Xn, `buildWeightedLaneEdges`),
      l(Zn, `greedySwitch`),
      l(Qn, `isBetterCandidate`),
      l($n, `seedForRestart`),
      l(er, `optimizeTopLaneOrder`),
      l(tr, `sugiyamaLayout`),
      ($ = Ar.EPSILON),
      (Pr = 8),
      (Fr = 15),
      (Ir = 15),
      (Lr = 25),
      (Rr = 20),
      (zr = 10),
      l(nr, `chooseOrthogonalSide`),
      l(rr, `sharedLineEndpointCoord`),
      l(ir, `pointOnLine`),
      l(ar, `routeEdgesOrthogonal`),
      l(or, `getSwimlaneDirection`),
      l(sr, `runSwimlaneLayoutCore`),
      l(cr, `render`));
  }))();
}
Br();
export { cr as render };
//# sourceMappingURL=swimlanes-5IMT3BWC-7de8f9e28c6f.js.map
