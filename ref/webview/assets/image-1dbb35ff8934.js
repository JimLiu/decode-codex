import { a as e, t } from "./rolldown-runtime-7467d20d835c.js";
import {
  $ as n,
  $t as r,
  An as i,
  B as a,
  Cn as o,
  Ct as s,
  Dn as c,
  Dt as l,
  En as u,
  Et as d,
  F as f,
  Fn as p,
  Ft as m,
  G as h,
  H as g,
  I as _,
  In as ee,
  J as v,
  K as y,
  L as b,
  Ln as x,
  Mn as S,
  N as te,
  Nn as C,
  Nt as w,
  On as T,
  Ot as ne,
  P as E,
  Pn as D,
  Pt as O,
  Q as k,
  Qt as A,
  R as j,
  Rn as re,
  Sn as M,
  St as N,
  Tn as P,
  Tt as F,
  U as I,
  V as L,
  W as R,
  X as z,
  Xt as B,
  Y as ie,
  Yt as ae,
  Z as oe,
  Zt as se,
  _t as ce,
  a as le,
  an as ue,
  at as de,
  bn as fe,
  bt as pe,
  c as V,
  ct as H,
  dt as me,
  en as he,
  et as ge,
  ft as _e,
  gt as ve,
  ht as ye,
  i as be,
  in as U,
  it as xe,
  jn as Se,
  kn as Ce,
  kt as we,
  l as Te,
  lt as Ee,
  mt as De,
  nn as W,
  nt as Oe,
  o as ke,
  ot as Ae,
  pt as je,
  q as Me,
  r as Ne,
  rn as Pe,
  rt as Fe,
  s as Ie,
  st as Le,
  t as Re,
  tn as G,
  tt as ze,
  u as Be,
  ut as Ve,
  vn as He,
  vt as K,
  wn as Ue,
  wt as We,
  xn as Ge,
  xt as Ke,
  yn as qe,
  yt as Je,
  z as Ye,
  zn as Xe,
} from "./runtime.worker-e29df688df60.js";
function Ze() {
  return { id: void 0, elements: [], charts: [] };
}
const Qe = {
  encode(e, t = new re()) {
    e.id !== void 0 && t.uint32(10).string(e.id);
    for (let n of e.elements) c.encode(n, t.uint32(18).fork()).join();
    for (let n of e.charts) i.encode(n, t.uint32(26).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof x ? e : new x(e),
      r = t === void 0 ? n.len : n.pos + t,
      a = Ze();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          a.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          a.elements.push(c.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 26) break;
          a.charts.push(i.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return a;
  },
  create(e) {
    return Qe.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ze();
    return (
      (t.id = e.id ?? void 0),
      (t.elements = e.elements?.map((e) => c.fromPartial(e)) || []),
      (t.charts = e.charts?.map((e) => i.fromPartial(e)) || []),
      t
    );
  },
};
(() => {
  if (typeof globalThis < `u`) return globalThis;
  if (typeof self < `u`) return self;
  if (typeof window < `u`) return window;
  if (typeof global < `u`) return global;
  throw `Unable to locate global object`;
})();
const $e = A(
  W({
    id: B,
    name: U().min(1),
    color: ae,
    modes: Pe(U(), ae).optional(),
  }).strict(),
);
var et = class {
  #e = new Map();
  #t;
  constructor(e, t = {}) {
    ((this.#t = t.onChanged), this.replace(e));
  }
  get items() {
    return this.toRecords();
  }
  getById(e) {
    let t = this.#e.get(e);
    return t === void 0 ? void 0 : structuredClone(t);
  }
  getByName(e) {
    let t = [...this.#e.values()].filter((t) => t.name === e);
    if (t.length > 1) throw Error(`Ambiguous palette color name "${e}".`);
    let n = t[0];
    return n === void 0 ? void 0 : structuredClone(n);
  }
  add(e) {
    return (
      this.replace([...this.#e.values(), e]),
      this.#t?.(),
      structuredClone(e)
    );
  }
  update(e, t) {
    let n = this.#e.get(e);
    if (n === void 0) throw Error(`Unknown palette color "${e}".`);
    (this.replace(
      [...this.#e.values()].map((r) =>
        r.id === e ? { ...n, ...t, id: e } : r,
      ),
    ),
      this.#t?.());
  }
  delete(e) {
    if (!this.#e.delete(e)) throw Error(`Unknown palette color "${e}".`);
    this.#t?.();
  }
  replace(e) {
    let t = new Map();
    for (let n of $e.parse(e)) {
      if (t.has(n.id)) throw Error(`Duplicate palette theme slot "${n.id}".`);
      tt(n.color);
      for (let e of Object.values(n.modes ?? {})) tt(e);
      t.set(n.id, n);
    }
    this.#e = t;
  }
  toRecords() {
    return structuredClone([...this.#e.values()]);
  }
  colorByName(e) {
    let t = this.getByName(e);
    if (t === void 0) throw Error(`Unknown palette color name "${e}".`);
    return this.color(t.id);
  }
  color(e) {
    return { type: `theme`, value: B.parse(e) };
  }
  resolveContext(e, t, n) {
    let r = { ...e.colorMap },
      i = (t) => (
        tt(t),
        new S(t, { resolveThemeColor: (t) => e.colorMap[t] }).hex
      );
    for (let e of this.#e.values()) {
      let n = (t === void 0 ? void 0 : e.modes?.[t]) ?? e.color;
      r[e.id] = i(n);
    }
    for (let [e, t] of Object.entries(n?.themeColors ?? {})) {
      let n = B.parse(e);
      r[n] = i(t);
    }
    Object.freeze(r);
    let a = Object.freeze({ ...e, colorMap: r });
    return Object.freeze({ themeMap: a });
  }
};
function tt(e) {
  let t = new S(e);
  if (t.type !== `rgb` && t.type !== `theme`)
    throw Error(`Palette definitions require an RGB color or a theme slot.`);
  if (
    t.transform !== void 0 &&
    Object.entries(t.transform).some(
      ([e, t]) => t !== void 0 && (e !== `alpha` || t !== 1e5),
    )
  )
    throw Error(
      `Palette definitions must be opaque and untransformed. Apply transforms to theme references.`,
    );
}
const nt = W({
  author: W({
    userId: U().min(1),
    displayName: U().min(1),
    kind: se([`human`, `agent`]),
  })
    .strict()
    .optional(),
}).strict();
var rt = class {
  kind = `sticky-note`;
  id;
  #e;
  constructor(e, t) {
    ((this.id = e), (this.#e = t));
  }
  static createShape(e, t) {
    let n = e.add({
      geometry: `rect`,
      position: { width: 200, height: 200, ...t.position },
      fill: t.payload.fill ?? `#FFF4B8`,
      line: { style: `solid`, fill: `none`, width: 0 },
      text: t.payload.text,
    });
    return (
      (n.text.style = {
        fontSize: 16,
        color: `#242424`,
        alignment: `left`,
        verticalAlignment: `top`,
        wrap: `square`,
        insets: { left: 20, top: 20, right: 20, bottom: 48 },
      }),
      t.payload.textStyle !== void 0 && (n.text.style = t.payload.textStyle),
      t.name !== void 0 && (n.name = t.name),
      n
    );
  }
  get shape() {
    return this.#e.getShape(this.id);
  }
  get author() {
    let e = this.#e.getData(this.id).author;
    return e === void 0 ? void 0 : { ...e };
  }
  set author(e) {
    this.#e.setData(this.id, nt.parse({ author: e }));
  }
};
const it = `webview:`,
  at = ue({ protocol: /^https?$/ })
    .transform((e) => new URL(e).href)
    .refine((e) => {
      let t = new URL(e);
      return !t.username && !t.password;
    }, `Webview references must not contain URL credentials.`);
var ot = class {
  type = `webview`;
  kind = `webview`;
  id;
  #e;
  constructor(e, t) {
    ((this.id = e), (this.#e = t));
  }
  static createElement(e, t) {
    r(`webview`).parse(t.type);
    let n = at.parse(t.reference),
      i = {
        ...t.position,
        left: t.position?.left ?? 0,
        top: t.position?.top ?? 0,
        width: t.position?.width ?? 640,
        height: t.position?.height ?? 480,
      };
    if (
      Object.values(i).some(
        (e) => typeof e == `number` && !Number.isFinite(e),
      ) ||
      i.width <= 0 ||
      i.height <= 0
    )
      throw Error(`Webview geometry must be finite with positive dimensions.`);
    let a = e.add({
      proto: c.fromPartial({
        type: T.ELEMENT_TYPE_EMBEDDED_ARTIFACT,
        name: t.name,
        embeddedArtifact: {
          embeddedView: {
            artifact: { kind: Se.ARTIFACT_KIND_DATA, id: `${it}${n}` },
          },
        },
      }),
    });
    return ((a.position = i), a);
  }
  get element() {
    return this.#e.getElement(this.id);
  }
  get name() {
    return this.element.name;
  }
  set name(e) {
    this.element.name = e;
  }
  get position() {
    return this.element.position;
  }
  set position(e) {
    this.element.position = e;
  }
  get frame() {
    return this.element.frame;
  }
  set frame(e) {
    this.element.frame = e;
  }
  resolveFrame() {
    return this.element.resolveFrame();
  }
  get reference() {
    return this.element.artifactId.slice(8);
  }
  set reference(e) {
    let t = at.parse(e);
    if (t === this.reference) return;
    let n = this.element.artifactReference;
    if (n === void 0)
      throw Error(`The webview widget is missing its reference.`);
    this.element.artifactReference = { ...n, id: `${it}${t}` };
  }
};
function q(e) {
  let t = e.artifactReference;
  return (
    t?.kind === Se.ARTIFACT_KIND_DATA &&
    t.id.startsWith(it) &&
    at.safeParse(t.id.slice(8)).success
  );
}
const st = W({ id: U().min(1), kind: r(`sticky-note`), payload: nt }).strict();
var ct = class {
  #e;
  #t = new Map();
  constructor(e, t) {
    ((this.#e = e), t !== void 0 && this.replace(t));
  }
  get items() {
    return this.#e.getElements().items.flatMap((e) => {
      let t = this.getById(e.id);
      return t === void 0 ? [] : [t];
    });
  }
  getById(e) {
    let t = this.#e.getElements().getById(e);
    if (t?.type === `visualization`) return t;
    if (t?.type === `embeddedArtifact` && q(t)) return this.#i(e);
    if (t?.type === `shape` && this.#t.has(e)) return this.#a(e);
  }
  add(e) {
    if (`type` in e) {
      if (e.type === `visualize`)
        return this.#e.getElements().visualizations.add({
          fileId: e.reference,
          state: e.state,
          position: e.position,
          name: e.name,
        });
      let t = ot.createElement(this.#e.getElements().artifacts, e);
      return this.#i(t.id);
    }
    let t = nt.parse({ author: e.payload.author }),
      n = rt.createShape(this.#e.getElements().shapes, e);
    return (
      this.#t.set(n.id, { id: n.id, kind: e.kind, payload: t }),
      this.#e.onChanged(n.id),
      this.#a(n.id)
    );
  }
  duplicate(e, t) {
    let n = this.#e.getElements().getById(e);
    if (n?.type === `visualization`) {
      let e = structuredClone(n.toProto());
      ((e.id = m()), (e.creationId = m()));
      let r = this.#e.getElements().visualizations.add({ proto: e });
      return (t !== void 0 && r.position.merge(t), r);
    }
    if (n?.type === `embeddedArtifact` && q(n)) {
      let e = structuredClone(n.toProto());
      ((e.id = m()), (e.creationId = m()));
      let r = this.#e.getElements().artifacts.add({ proto: e });
      return (t !== void 0 && r.position.merge(t), this.#i(r.id));
    }
    let r = this.#n(e),
      i = structuredClone(this.#r(e).toProto());
    ((i.id = m()), (i.creationId = m()));
    let a = this.#e.getElements().shapes.add({ proto: i });
    return (
      t !== void 0 && a.position.merge(t),
      this.#t.set(a.id, { ...structuredClone(r), id: a.id }),
      this.#e.onChanged(a.id),
      this.#a(a.id)
    );
  }
  delete(e) {
    let t = this.#e.getElements().getById(e);
    if (
      t?.type === `visualization` ||
      (t?.type === `embeddedArtifact` && q(t))
    ) {
      this.#e.getElements().deleteById(e);
      return;
    }
    (this.#n(e),
      this.#e.getElements().shapes.deleteById(e),
      this.#t.delete(e),
      this.#e.onChanged(e));
  }
  toProto() {
    return [...this.#t.values()]
      .filter((e) => this.#e.getElements().shapes.getById(e.id) !== void 0)
      .map((e) => structuredClone(e));
  }
  replace(e) {
    this.#t = new Map(
      e.map((e) => {
        let t = st.parse(e);
        return [t.id, t];
      }),
    );
  }
  #n(e) {
    let t = this.#t.get(e);
    if (t === void 0) throw Error(`The whiteboard widget no longer exists.`);
    return t;
  }
  #r(e) {
    let t = this.#e.getElements().shapes.getById(e);
    if (t === void 0)
      throw Error(`The whiteboard widget shape no longer exists.`);
    return t;
  }
  #i(e) {
    return new ot(e, {
      getElement: (e) => {
        let t = this.#e.getElements().getById(e);
        if (t?.type !== `embeddedArtifact` || !q(t))
          throw Error(`The webview widget no longer exists.`);
        return t;
      },
    });
  }
  #a(e) {
    return new rt(e, {
      getShape: (e) => this.#r(e),
      getData: (e) => this.#n(e).payload,
      setData: (e, t) => {
        (this.#r(e),
          this.#t.set(e, { id: e, kind: `sticky-note`, payload: t }),
          this.#e.onChanged(e));
      },
    });
  }
};
const lt = `.whiteboard`,
  ut = `.png`,
  dt = `application/x-granola-whiteboard`,
  ft = A(st);
function pt(e) {
  let t = e.buffer;
  if (
    t instanceof ArrayBuffer &&
    e.byteOffset === 0 &&
    e.byteLength === t.byteLength
  )
    return new Uint8Array(t);
  let n = new Uint8Array(e.byteLength);
  return (n.set(e), n);
}
function mt(e, t = []) {
  let { palette: n, ...r } = e,
    i = Qe.encode(r);
  for (let e of t) p.encode(e, i.uint32(802).fork()).join();
  return (
    e.widgets !== void 0 &&
      e.widgets.length > 0 &&
      i.uint32(842).string(JSON.stringify(e.widgets)),
    n !== void 0 && i.uint32(850).string(JSON.stringify($e.parse(n))),
    pt(i.finish())
  );
}
function ht(e) {
  let t = Qe.decode(e),
    { images: n, widgets: r, palette: i } = gt(e);
  return {
    proto: {
      id: t.id,
      elements: t.elements,
      charts: t.charts,
      ...(r.length > 0 ? { widgets: r } : {}),
      ...(i === void 0 ? {} : { palette: i }),
    },
    images: n,
  };
}
function gt(e) {
  let t = 0,
    n = [],
    r = [],
    i;
  for (; t < e.length; ) {
    let a = J(e, t),
      o = a.value;
    if (((t = a.offset), o === 0)) break;
    let s = o >>> 3,
      c = o & 7;
    if ((s === 100 || s === 105 || s === 106) && c === 2) {
      let a = J(e, t),
        o = a.offset + a.value,
        c = e.subarray(a.offset, o);
      (s === 100
        ? n.push(p.decode(c))
        : s === 105
          ? r.push(...ft.parse(JSON.parse(new TextDecoder().decode(c))))
          : (i = $e.parse(JSON.parse(new TextDecoder().decode(c)))),
        (t = o));
      continue;
    }
    t = _t(e, t, c);
  }
  return { images: n, widgets: r, palette: i };
}
function _t(e, t, n) {
  if (n === 0) return J(e, t).offset;
  if (n === 1) return t + 8;
  if (n === 2) {
    let n = J(e, t);
    return n.offset + n.value;
  }
  if (n === 5) return t + 4;
  throw Error(`Unsupported whiteboard protobuf wire type: ${n}`);
}
function J(e, t) {
  let n = 0,
    r = 0;
  for (; t < e.length; ) {
    let i = e[t];
    if (i === void 0) break;
    if (((t += 1), (n += (i & 127) * 2 ** r), !(i & 128)))
      return { value: n, offset: t };
    r += 7;
  }
  throw Error(`Truncated whiteboard protobuf varint.`);
}
function vt(e, t = []) {
  return new Blob([mt(e, t)], { type: dt });
}
function yt(e, t, n) {
  let r = Math.max(1, Math.round(e * n)),
    i = Math.max(1, Math.round(t * n));
  if (typeof OffscreenCanvas < `u`) return new OffscreenCanvas(r, i);
  throw Error(`OffscreenCanvas API is not available for whiteboard export.`);
}
async function bt(e, t) {
  let n = t !== void 0 && t >= 0 && t <= 1 ? t : void 0;
  if (typeof e.convertToBlob != `function`)
    throw Error(`OffscreenCanvas.convertToBlob is required for export.`);
  return e.convertToBlob({ type: `image/png`, quality: n });
}
function xt(e) {
  let t = e.getTransform(),
    n = Math.hypot(t.a, t.b);
  return {
    color: `rgba(0, 0, 0, 0.16)`,
    blur: 12 * n,
    offsetX: 0,
    offsetY: 4 * n,
  };
}
function St(e, t, n) {
  let r = e.author,
    i = e.shape;
  if (r === void 0) return;
  let a = i.resolveFrame();
  ne(t, a);
  try {
    (t.beginPath(),
      t.rect(0, 0, a.width, a.height),
      t.clip(),
      (t.font = `12px ${M(i.text.typeface, `presentation`)}`),
      (t.textAlign = `left`),
      (t.textBaseline = `bottom`),
      (t.fillStyle = n.text(`#595959`)),
      t.fillText(r.displayName, 20, a.height - 16, Math.max(1, a.width - 40)));
  } finally {
    t.restore();
  }
}
const Ct = new WeakMap();
let wt = 0;
Ue(() => {
  wt += 1;
});
function Tt(e) {
  let t = new Set(),
    n = (e) => {
      e?.type === D.FILL_TYPE_PICTURE &&
        e.imageReference?.id &&
        t.add(e.imageReference.id);
    };
  n(e.textStyle?.fill);
  for (let t of e.paragraphs ?? []) {
    n(t.textStyle?.fill);
    for (let e of t.runs ?? []) n(e.textStyle?.fill);
    for (let e of t.inlineNodes ?? []) n(e.textRun?.textStyle?.fill);
  }
  return [...t];
}
async function Et(e, t, n) {
  if (t.length === 0) return;
  let r = await Promise.all(
      t.map(async (t) => {
        let r = e.resolveImageAsset(t),
          i = await r?.getBitmap(n.width, n.height);
        return i ? [t, { bitmap: i, contentType: r?.contentType }] : void 0;
      }),
    ),
    i = new Map();
  for (let e of r) e && i.set(e[0], e[1]);
  return i.size > 0 ? i : void 0;
}
function Dt(e, t = {}) {
  let n = Lt(t.padding),
    r = e.contentBounds,
    i = r ? r.width + n * 2 : 1,
    a = r ? r.height + n * 2 : 1;
  return {
    contentBounds: r,
    canvas: { width: Math.max(1, i), height: Math.max(1, a) },
    offset: { x: r ? n - r.left : 0, y: r ? n - r.top : 0 },
  };
}
async function Ot(e, t, n = {}) {
  let r = Dt(e, n),
    i = n.background ?? `transparent`;
  t.save();
  try {
    (n.clearBeforeDraw !== !1 &&
      t.clearRect(0, 0, r.canvas.width, r.canvas.height),
      i !== `transparent` &&
        ((t.fillStyle = i), t.fillRect(0, 0, r.canvas.width, r.canvas.height)),
      t.translate(r.offset.x, r.offset.y),
      kt(e, t, {
        left: -r.offset.x,
        top: -r.offset.y,
        width: r.canvas.width,
        height: r.canvas.height,
      }),
      await At(
        e,
        t,
        n.textLayoutCollector
          ? { textLayoutCollector: n.textLayoutCollector }
          : {},
      ));
  } finally {
    t.restore();
  }
  return r;
}
function kt(e, t, n, r = {}) {
  if (!e.view.gridVisible || n.width <= 0 || n.height <= 0) return;
  let i = r.scale ?? 1;
  if (!Number.isFinite(i) || i <= 0)
    throw Error(`Whiteboard grid scale must be a positive finite number.`);
  let a = 18;
  for (; a * i < 9; ) a *= 2;
  let o = a / 18,
    s = Math.ceil((n.left - o) / a) * a,
    c = Math.ceil((n.top - o) / a) * a,
    l = n.left + n.width + o,
    u = n.top + n.height + o;
  t.save();
  try {
    ((t.fillStyle = r.color ?? `#DEE0E3`), t.beginPath());
    for (let e = c; e < u; e += a)
      for (let n = s; n < l; n += a)
        (t.moveTo(n + o, e), t.arc(n, e, o, 0, Math.PI * 2));
    t.fill();
  } finally {
    t.restore();
  }
}
async function At(e, t, n = {}) {
  let r = e.resolveRenderContext(
      n.themeMap ?? e.resolveColorContext(n.colorMode).themeMap,
    ),
    { elements: i } = r;
  for (let a = 0; a < i.length; a += 1) {
    let s = i[a];
    if (!s) continue;
    let c = s.id === n.activeTextElementId;
    (n.viewport &&
      !c &&
      Nt(e, s, r, t, n.viewport, n.textLayoutCollector !== void 0)) ||
      (await jt({
        element: s,
        elementIndex: a,
        ctx: t,
        renderContext: r,
        whiteboard: e,
        paints: n.paints ?? o,
        scale: c ? void 0 : n.scale,
        ...(n.textLayoutCollector
          ? { textLayoutCollector: n.textLayoutCollector }
          : {}),
      }));
  }
}
async function jt({
  element: e,
  elementIndex: t,
  ctx: n,
  renderContext: r,
  whiteboard: i,
  paints: o,
  textLayoutCollector: s,
  scale: c,
}) {
  if (e.type === `page`) return;
  let { themeMap: l } = r;
  if (e instanceof a) {
    await le(e, n, l);
    return;
  }
  let u = e.resolveFrame(),
    p = { x: u.left, y: u.top, width: u.width, height: u.height };
  if (e instanceof L) {
    let t = e.chart?.toProto();
    if (t) {
      let r = o;
      if (o.enabled) {
        let e = Ge(n, p, t.chartFill ?? t.chartSpaceFill, l, o.backgroundColor);
        r = o.withBackground(e);
      }
      w(n, t, p, {
        themeMap: l,
        paints: r,
        elementId: e.id,
        titleBlockId: t.id ? `whiteboardChartTitle:${t.id}` : void 0,
      });
    }
    return;
  }
  if (e instanceof f) {
    let i = r.getElementProto(e),
      a = He(i, n, l, { resolvedStyle: _, paints: o });
    if ((a && e.updateRenderedRowHeights(a.rowHeightsPx), a && s))
      for (let n of a.cellLayouts ?? [])
        n.cellId &&
          s.add({
            id: Xe(e.id, n.cellId),
            layout: n.block,
            rotationDeg: u.rotation ?? 0,
            zIndex: t,
            hitBox: {
              x: n.xPx,
              y: n.yPx,
              width: n.widthPx,
              height: n.heightPx,
            },
            getRunText: (e, t) =>
              i.table?.rows?.[n.row]?.cells?.[n.col]?.paragraphs?.[e]?.runs?.[t]
                ?.text ?? ``,
          });
    return;
  }
  let m = i.widgets.getById(e.id);
  if (m?.kind === `webview`) return;
  let h = o;
  if (e instanceof j) {
    let t = await e.getPictureFillBitmap(),
      a = e.fill.imageReference?.id,
      s = a ? i.resolveImageAsset(a) : void 0,
      c = { ...e.renderStyleData, useBackgroundFill: void 0 },
      f = be(n, p, d(c, l), l, o, !!a);
    ((h = f.textPaints),
      F(e, n, void 0, r.renderSurface, l, {
        paints: o,
        fillPaints: f.fillPaints,
        shadow: m?.kind === `sticky-note` ? xt(n) : void 0,
        frame: u,
        pictureFillBitmap: t
          ? { bitmap: t, contentType: s?.contentType }
          : void 0,
        pictureFill: e.fill,
        source: c,
        cornerSmoothing: 4,
        connectorRouteElements: e.connector
          ? r.getConnectorRouteElements(e)
          : void 0,
      }),
      m?.kind === `sticky-note` && St(m, n, h));
  }
  let g = s !== void 0 && e instanceof j;
  if (e.paragraphs.length > 0 || g) {
    let a = Mt({
      whiteboard: i,
      element: e,
      frame: u,
      renderContext: r,
      themeMap: l,
      includeEmptyParagraph: g,
    });
    if (!a.layout) return;
    let o = c !== void 0 && !a.hasTextDecorations && a.maxFontSize * c < 1;
    if (o && s === void 0) return;
    let d = o ? void 0 : await Et(i, a.pictureFillImageIds, u);
    ne(n, u);
    let f;
    try {
      (m?.kind === `sticky-note` &&
        (n.beginPath(),
        n.rect(0, 0, u.width, Math.max(0, u.height - 48)),
        n.clip()),
        (f = fe(a.proto, a.layout, n, void 0, {
          ...a.options,
          themeMap: l,
          mode: o ? `layout` : `draw`,
          paints: h,
          pictureFillBitmaps: d,
        })));
    } finally {
      n.restore();
    }
    if (f && s) {
      let n = It(u, { x: f.x, y: f.y });
      s.add({
        id: e.id,
        layout: {
          ...f,
          x: n.x,
          y: n.y,
          lines: f.lines.map((e) => ({
            ...e,
            segments: e.segments.map((e) =>
              e.xPx === void 0 ? e : { ...e, xPx: n.x + e.xPx - f.x },
            ),
          })),
        },
        rotationDeg: (u.rotation ?? 0) + (a.proto.textStyle?.rotation ?? 0),
        zIndex: t,
        hitBox: {
          x: u.left,
          y: u.top,
          width: u.width,
          height: u.height,
          rotationDeg: u.rotation ?? 0,
          rotationOrigin: { x: u.left + u.width / 2, y: u.top + u.height / 2 },
        },
        getRunText: (e, t) => a.proto.paragraphs?.[e]?.runs?.[t]?.text ?? ``,
      });
    }
  }
}
function Mt({
  whiteboard: e,
  element: t,
  frame: n,
  renderContext: r,
  themeMap: i,
  includeEmptyParagraph: a,
}) {
  let o = Ct.get(e);
  o || ((o = new Map()), Ct.set(e, o));
  let s = e.getElementRenderVersion(t.id),
    c = o.get(t.id);
  if (
    c &&
    c.elementVersion === s &&
    c.fontVersion === wt &&
    c.themeMap === i &&
    c.options.includeEmptyParagraph === a
  )
    return c;
  let l = r.getElementProto(t),
    u = {
      includeEmptyParagraph: a,
      resolvedStyle: Ft(l.textStyle),
      bboxPx: { x: 0, y: 0, width: n.width, height: n.height },
      wrap: l.textStyle?.wrap !== ee.TEXT_WRAPPING_TYPE_NONE,
    },
    d = {
      elementVersion: s,
      fontVersion: wt,
      proto: l,
      layout: qe(l, i, u),
      options: u,
      pictureFillImageIds: Tt(l),
      themeMap: i,
      maxFontSize: 0,
      hasTextDecorations: !1,
    };
  if (d.layout)
    for (let e of d.layout.lines) {
      d.maxFontSize = Math.max(d.maxFontSize, e.maxPx);
      for (let t of e.segments)
        d.hasTextDecorations ||= !!(
          t.shadowSource ||
          t.outlineSource ||
          t.mathLayout ||
          t.highlight
        );
    }
  return (o.set(t.id, d), d);
}
function Nt(e, t, n, r, i, a) {
  if (
    !(t instanceof j) ||
    t.connector ||
    t.computedEffects.isSet ||
    t.customPaths.length > 0 ||
    (t.geometry !== `rect` &&
      t.geometry !== `roundRect` &&
      t.geometry !== `ellipse`)
  )
    return !1;
  let o = t.resolveFrame();
  if (
    o.rotation ||
    o.horizontalFlip ||
    o.verticalFlip ||
    (o.left <= i.left + i.width &&
      o.top <= i.top + i.height &&
      o.left + o.width >= i.left &&
      o.top + o.height >= i.top)
  )
    return !1;
  let s = Mt({
    whiteboard: e,
    element: t,
    frame: o,
    renderContext: n,
    themeMap: n.themeMap,
    includeEmptyParagraph: a,
  });
  if (
    (s.paintBounds === void 0 && (s.paintBounds = Pt(s, o, r)),
    s.paintBounds === null)
  )
    return !1;
  let c = s.paintBounds,
    l = Math.max(40, (t.line.width ?? 0) / 2 + 1),
    u = o.left + c.left - l,
    d = o.top + c.top - l;
  return (
    u > i.left + i.width ||
    d > i.top + i.height ||
    u + c.width + l * 2 < i.left ||
    d + c.height + l * 2 < i.top
  );
}
function Pt(e, t, n) {
  if (e.proto.textStyle?.rotation) return null;
  let r = 0,
    i = 0,
    a = t.width,
    o = t.height;
  if (e.layout) {
    let t = fe(e.proto, e.layout, n, void 0, {
      ...e.options,
      themeMap: e.themeMap,
      mode: `layout`,
    });
    if (t)
      for (let e of t.lines) {
        if (e.baselineY === void 0) return null;
        for (let t of e.segments) {
          if (
            t.xPx === void 0 ||
            t.shadowSource ||
            t.outlineSource ||
            t.mathLayout
          )
            return null;
          let n = e.baselineY - (t.baselineShiftPx ?? 0);
          ((r = Math.min(r, t.xPx - t.inkLeftPx)),
            (a = Math.max(a, t.xPx + Math.max(t.widthPx, t.inkRightPx))),
            (i = Math.min(i, n - Math.max(t.px, t.inkAscentPx))),
            (o = Math.max(o, n + Math.max(t.px, t.inkDescentPx))));
        }
      }
  }
  return { left: r, top: i, width: a - r, height: o - i };
}
function Ft(e) {
  return { ...u({}, e, _), fill: e?.fill ?? _.fill };
}
function It(e, t) {
  let n = ((e.rotation ?? 0) * Math.PI) / 180,
    r = Math.cos(n),
    i = Math.sin(n),
    a = e.width / 2,
    o = e.height / 2,
    s = e.left + a,
    c = e.top + o,
    l = t.x - a,
    u = t.y - o;
  return { x: s + l * r - u * i, y: c + l * i + u * r };
}
function Lt(e) {
  if (e === void 0) return 16;
  if (!Number.isFinite(e))
    throw Error(`Board render padding must be a finite number.`);
  return Math.max(0, e);
}
var Rt = class {
  #e;
  constructor(e) {
    this.#e = e;
  }
  get items() {
    return this.#e.items;
  }
  get count() {
    return this.#e.items.length;
  }
  getById(e) {
    return this.#e.getById(e);
  }
  delete(e) {
    this.#e.deleteById(this.#t(e));
  }
  bringToFront(e) {
    this.#e.bringToFront(this.#t(e));
  }
  sendToBack(e) {
    this.#e.sendToBack(this.#t(e));
  }
  #t(e) {
    return typeof e == `string` ? e : e.id;
  }
};
function zt(e) {
  let t, n, r, i;
  for (let a of e) {
    let e = a.resolveFrame();
    if (e.width <= 0 || e.height <= 0) continue;
    let o = Bt({
        left: e.left,
        top: e.top,
        width: e.width,
        height: e.height,
        rotation: ((e.rotation ?? 0) * Math.PI) / 180,
      }),
      s = o.left + o.width,
      c = o.top + o.height;
    ((t = t === void 0 ? o.left : Math.min(t, o.left)),
      (n = n === void 0 ? o.top : Math.min(n, o.top)),
      (r = r === void 0 ? s : Math.max(r, s)),
      (i = i === void 0 ? c : Math.max(i, c)));
  }
  if (t !== void 0 && n !== void 0 && r !== void 0 && i !== void 0)
    return { left: t, top: n, width: r - t, height: i - n };
}
function Bt(e) {
  if (e.rotation === 0)
    return { left: e.left, top: e.top, width: e.width, height: e.height };
  let t = e.left + e.width / 2,
    n = e.top + e.height / 2,
    r = e.width / 2,
    i = e.height / 2,
    a = Math.cos(e.rotation),
    o = Math.sin(e.rotation),
    s = [
      Vt({ centerX: t, centerY: n, dx: -r, dy: -i, cos: a, sin: o }),
      Vt({ centerX: t, centerY: n, dx: r, dy: -i, cos: a, sin: o }),
      Vt({ centerX: t, centerY: n, dx: r, dy: i, cos: a, sin: o }),
      Vt({ centerX: t, centerY: n, dx: -r, dy: i, cos: a, sin: o }),
    ],
    c = s.map((e) => e.x),
    l = s.map((e) => e.y),
    u = Math.min(...c),
    d = Math.max(...c),
    f = Math.min(...l),
    p = Math.max(...l);
  return { left: u, top: f, width: d - u, height: p - f };
}
function Vt(e) {
  return {
    x: e.centerX + e.dx * e.cos - e.dy * e.sin,
    y: e.centerY + e.dx * e.sin + e.dy * e.cos,
  };
}
function Ht(e, t) {
  let n = new Map(),
    r = e.map((e) => Ut(e)),
    i = {
      themeMap: t,
      layout: void 0,
      masterLayout: void 0,
      background: { baseColor: `transparent`, fallbackColor: `transparent` },
      masterElements: [],
      layoutElements: [],
      slideElements: e,
      drawElements: e,
      usesBackgroundFill: !1,
      drawElementProtos: r,
      drawElementInheritedMaskSources: e.map(() => void 0),
      drawElementShapeRenderSources: e.map(() => void 0),
    };
  return {
    themeMap: t,
    elements: e,
    renderSurface: { elements: { items: e }, resolveRenderContext: () => i },
    getElementProto: (e) => {
      let t = n.get(e.id);
      if (t) return t;
      let r = e.toRenderProto();
      return (n.set(e.id, r), r);
    },
    getConnectorRouteElements: (e) => {
      let t = e.connector;
      if (!t) return r;
      let n = new Set([e.id, t.fromElementId, t.toElementId]);
      return r.filter((e) => n.has(e.id));
    },
  };
}
function Ut(e) {
  let t = e.resolveFrame(),
    n = {
      id: e.id,
      name: e.name,
      zIndex: e.zIndex,
      type: Wt(e),
      bbox: {
        xEmu: Math.round(t.left / P),
        yEmu: Math.round(t.top / P),
        widthEmu: Math.round(t.width / P),
        heightEmu: Math.round(t.height / P),
        rotation: l(t.rotation),
        horizontalFlip: t.horizontalFlip,
        verticalFlip: t.verticalFlip,
      },
      effects: [],
      children: [],
      levelsStyles: [],
      citations: [],
      paragraphs: [],
    };
  if (e.type === `shape`) {
    let t = e.renderStyleData,
      r = t.geometry;
    if (r === void 0)
      throw Error(`Board shape route element requires geometry.`);
    ((n.shape = {
      geometry: r,
      fill: void 0,
      line: void 0,
      adjustmentList: [...t.adjustmentList],
      rectFormula: void 0,
      customPaths: [...t.customPaths],
      customGeometryGuides: [],
    }),
      (n.connector = e.connector));
  }
  return n;
}
function Wt(e) {
  switch (e.type) {
    case `shape`:
      return T.ELEMENT_TYPE_SHAPE;
    case `image`:
      return T.ELEMENT_TYPE_IMAGE;
    case `table`:
      return T.ELEMENT_TYPE_TABLE;
    case `chart`:
      return T.ELEMENT_TYPE_CHART_REFERENCE;
    case `visualization`:
    case `page`:
    case `embeddedArtifact`:
      return T.ELEMENT_TYPE_EMBEDDED_ARTIFACT;
  }
  throw Error(`Unsupported whiteboard route element type: ${e.type}`);
}
function Gt() {
  return {
    async open() {
      throw Error(
        `Board.session.open is only available from the node entrypoint.`,
      );
    },
    async run() {
      throw Error(`Board.run is only available from the node entrypoint.`);
    },
  };
}
function Y(e) {
  return e
    ? {
        point: { x: e.point.x, y: e.point.y },
        label: e.label,
        status: e.status,
      }
    : null;
}
function X(e) {
  return e
    ? {
        selectedElementIds: [...e.selectedElementIds],
        label: e.label,
        status: e.status,
      }
    : null;
}
function Z(e) {
  return e
    ? {
        mode: e.mode,
        primaryElementId: e.primaryElementId,
        elements: e.elements.map((e) => ({
          elementId: e.elementId,
          frame: { ...e.frame },
        })),
        label: e.label,
        status: e.status,
      }
    : null;
}
var Kt = class {
    #e = new Map();
    #t = null;
    #n = null;
    #r = null;
    #i = !1;
    get cursor() {
      return Y(this.#t);
    }
    get selection() {
      return X(this.#n);
    }
    get interactionPreview() {
      return Z(this.#r);
    }
    setCursor(e) {
      (this.#a(`setCursor`), (this.#t = Y(e)));
    }
    setSelection(e) {
      (this.#a(`setSelection`), (this.#n = X(e)));
    }
    setInteractionPreview(e) {
      (this.#a(`setInteractionPreview`), (this.#r = Z(e)));
    }
    clearCursor() {
      (this.#a(`clearCursor`), (this.#t = null));
    }
    clearSelection() {
      (this.#a(`clearSelection`), (this.#n = null));
    }
    clearInteractionPreview() {
      (this.#a(`clearInteractionPreview`), (this.#r = null));
    }
    setPresenceCursor(e, t, n = {}) {
      if ((this.#a(`setPresenceCursor`), this.#o(e), !t)) {
        this.clearPresenceCursor(e);
        return;
      }
      let r = this.#e.get(e);
      this.#e.set(e, {
        id: e,
        kind: n.kind ?? r?.kind ?? `collaborator`,
        color: n.color ?? r?.color,
        cursor: Y(t),
        selection: X(r?.selection ?? null),
        interactionPreview: Z(r?.interactionPreview ?? null),
      });
    }
    setPresenceSelection(e, t, n = {}) {
      if ((this.#a(`setPresenceSelection`), this.#o(e), !t)) {
        this.clearPresenceSelection(e);
        return;
      }
      let r = this.#e.get(e);
      this.#e.set(e, {
        id: e,
        kind: n.kind ?? r?.kind ?? `collaborator`,
        color: n.color ?? r?.color,
        cursor: Y(r?.cursor ?? null),
        selection: X(t),
        interactionPreview: Z(r?.interactionPreview ?? null),
      });
    }
    setPresenceInteractionPreview(e, t, n = {}) {
      if ((this.#a(`setPresenceInteractionPreview`), this.#o(e), !t)) {
        this.clearPresenceInteractionPreview(e);
        return;
      }
      let r = this.#e.get(e);
      this.#e.set(e, {
        id: e,
        kind: n.kind ?? r?.kind ?? `collaborator`,
        color: n.color ?? r?.color,
        cursor: Y(r?.cursor ?? null),
        selection: X(r?.selection ?? null),
        interactionPreview: Z(t),
      });
    }
    clearPresenceCursor(e) {
      (this.#a(`clearPresenceCursor`), this.#o(e));
      let t = this.#e.get(e);
      if (t) {
        if (t.selection || t.interactionPreview) {
          this.#e.set(e, { ...t, cursor: null });
          return;
        }
        this.#e.delete(e);
      }
    }
    clearPresenceSelection(e) {
      (this.#a(`clearPresenceSelection`), this.#o(e));
      let t = this.#e.get(e);
      if (t) {
        if (t.cursor || t.interactionPreview) {
          this.#e.set(e, { ...t, selection: null });
          return;
        }
        this.#e.delete(e);
      }
    }
    clearPresenceInteractionPreview(e) {
      (this.#a(`clearPresenceInteractionPreview`), this.#o(e));
      let t = this.#e.get(e);
      if (t) {
        if (t.cursor || t.selection) {
          this.#e.set(e, { ...t, interactionPreview: null });
          return;
        }
        this.#e.delete(e);
      }
    }
    clearPresence(e) {
      (this.#a(`clearPresence`), this.#o(e), this.#e.delete(e));
    }
    getPresenceCursors() {
      let e = [];
      for (let t of this.#e.values())
        t.cursor &&
          e.push({
            presenceId: t.id,
            kind: t.kind,
            color: t.color,
            point: { ...t.cursor.point },
            label: t.cursor.label,
            status: t.cursor.status,
          });
      return e;
    }
    getPresenceSelections() {
      let e = [];
      for (let t of this.#e.values())
        t.selection &&
          e.push({
            presenceId: t.id,
            kind: t.kind,
            color: t.color,
            selectedElementIds: [...t.selection.selectedElementIds],
            label: t.selection.label,
            status: t.selection.status,
          });
      return e;
    }
    getPresenceInteractionPreviews() {
      let e = [];
      for (let t of this.#e.values()) {
        if (!t.interactionPreview) continue;
        let n = Z(t.interactionPreview);
        n && e.push({ presenceId: t.id, kind: t.kind, color: t.color, ...n });
      }
      return e;
    }
    dispose() {
      this.#i ||
        ((this.#i = !0),
        (this.#t = null),
        (this.#n = null),
        (this.#r = null),
        this.#e.clear());
    }
    #a(e) {
      if (this.#i)
        throw Error(`BoardAwarenessState.${e} cannot run after dispose.`);
    }
    #o(e) {
      if (e.length === 0) throw Error(`Presence id is required.`);
    }
  },
  qt = e(h()),
  Jt = class {
    #e;
    #t = new Map();
    #n = [];
    #r;
    constructor(e) {
      ((this.#e = e),
        (this.#r = (t, n) => {
          let r = e.getCollabOrigins();
          if (n.origin === r.local || n.origin === r.record) return;
          let i = this.#a();
          t.some((t) =>
            t.target === e.root && t instanceof Je
              ? [...t.keysChanged].some((e) => i.includes(e))
              : i.includes(String(t.path[0])),
          ) && this.applyToOwner();
        }),
        e.root.observeDeep(this.#r));
    }
    dispose() {
      this.#e.root.unobserveDeep(this.#r);
    }
    isInitialized() {
      return this.#e.root.get(`${this.#e.prefix}.schemaVersion`) === 1;
    }
    activate() {
      if (this.isInitialized()) return;
      let [e, t, n] = this.#a();
      (this.#e.root.set(e, new K()),
        this.#e.root.set(t, new ce()),
        this.#e.root.set(n, 1));
    }
    flushFromOwner() {
      this.activate();
      let { entries: e, order: t } = this.#o(),
        n = this.#e.read(),
        r = new Map(),
        i = [];
      for (let e of n) {
        if (e.id.length === 0 || r.has(e.id))
          throw Error(`Collaborative entities require unique non-empty IDs.`);
        (r.set(e.id, Yt(e)), i.push(e.id));
      }
      (this.#e.runLocalTransaction(() => {
        for (let t of this.#t.keys()) {
          if (r.has(t)) continue;
          let n = e.get(t);
          n !== void 0 && n.set(`deleted`, !0);
        }
        for (let [t, n] of r) {
          let r = e.get(t);
          r === void 0 && ((r = new K()), e.set(t, r));
          let i = this.#t.get(t);
          if ((i === void 0 && r.set(`deleted`, !1), i !== void 0))
            for (let e of i.keys()) n.has(e) || r.delete(e);
          for (let [e, t] of n)
            (i?.has(e) && (0, qt.default)(i.get(e), t)) ||
              (0, qt.default)(r.get(e), t) ||
              r.set(e, Q(t));
        }
        (0, qt.default)(i, this.#n) || this.#i(t, i);
      }),
        (this.#t = r),
        (this.#n = i));
    }
    applyToOwner() {
      if (this.#e.shouldApply?.() === !1 || !this.isInitialized()) return;
      let { entries: e, order: t } = this.#o(),
        n = new Set(),
        r = [...t.toArray(), ...[...e.keys()].sort()],
        i = [];
      for (let t of r) {
        if (n.has(t)) continue;
        n.add(t);
        let r = e.get(t);
        if (r === void 0 || r.get(`deleted`) === !0) continue;
        let a = Xt(t, r);
        i.push(a);
      }
      this.#e.apply(i);
      let a = this.#e.read();
      ((this.#t = new Map(a.map((e) => [e.id, Yt(e)]))),
        (this.#n = a.map((e) => e.id)));
    }
    #i(e, t) {
      let n = new Set(t);
      for (let t = e.length - 1; t >= 0; --t) {
        let r = e.get(t);
        this.#t.has(r) && !n.has(r) && e.delete(t, 1);
      }
      let r = $t(this.#n, t);
      for (let n = 0; n < t.length; n += 1) {
        let i = t[n];
        if (r.has(i)) continue;
        for (let t = e.length - 1; t >= 0; --t)
          e.get(t) === i && e.delete(t, 1);
        let a = t.slice(n + 1).find((e) => r.has(e)),
          o = a === void 0 ? e.length : e.toArray().indexOf(a);
        e.insert(o < 0 ? e.length : o, [i]);
      }
    }
    #a() {
      let e = this.#e.prefix;
      return [`${e}.entriesById`, `${e}.order`, `${e}.schemaVersion`];
    }
    #o() {
      let [e, t] = this.#a(),
        n = this.#e.root.get(e),
        r = this.#e.root.get(t);
      if (!(n instanceof K) || !(r instanceof ce))
        throw Error(`Invalid collaborative entity collection.`);
      return { entries: n, order: r };
    }
  };
function Yt(e) {
  let t = new Map(),
    n = (e, r) => {
      if (e !== void 0) {
        if (Zt(e) && Object.keys(e).length > 0) {
          for (let [t, i] of Object.entries(e))
            (r.length !== 0 || t !== `id`) && n(i, [...r, t]);
          return;
        }
        t.set(`field:${JSON.stringify(r)}`, Q(e));
      }
    };
  return (n(e, []), t);
}
function Xt(e, t) {
  let n = { id: e };
  for (let [e, r] of [...t.entries()].sort(([e], [t]) => e.localeCompare(t))) {
    if (!e.startsWith(`field:`)) continue;
    let t = JSON.parse(e.slice(6));
    if (
      !Array.isArray(t) ||
      t.length === 0 ||
      !t.every(
        (e) =>
          typeof e == `string` &&
          e !== `__proto__` &&
          e !== `constructor` &&
          e !== `prototype`,
      )
    )
      throw Error(`Invalid collaborative entity field path.`);
    let i = n;
    for (let e = 0; e < t.length - 1; e += 1) {
      let n = t[e],
        r = i[n];
      if (Zt(r)) i = r;
      else {
        let e = {};
        ((i[n] = e), (i = e));
      }
    }
    i[t.at(-1)] = Q(r);
  }
  return { ...n, id: e };
}
function Zt(e) {
  return typeof e == `object` && !!e && !Array.isArray(e) && !Qt(e);
}
function Qt(e) {
  return (
    ArrayBuffer.isView(e) &&
    Object.prototype.toString.call(e) === `[object Uint8Array]`
  );
}
function Q(e) {
  return Qt(e)
    ? Uint8Array.from(e)
    : Array.isArray(e)
      ? Array.from(e, Q)
      : Zt(e)
        ? Object.fromEntries(Object.entries(e).map(([e, t]) => [e, Q(t)]))
        : e;
}
function $t(e, t) {
  let n = new Map(e.map((e, t) => [e, t])),
    r = t.filter((e) => n.has(e)),
    i = [],
    a = [];
  for (let e = 0; e < r.length; e += 1) {
    let t = n.get(r[e]),
      o = 0,
      s = i.length;
    for (; o < s; ) {
      let e = Math.floor((o + s) / 2);
      n.get(r[i[e]]) < t ? (o = e + 1) : (s = e);
    }
    ((a[e] = o === 0 ? -1 : i[o - 1]), (i[o] = e));
  }
  let o = new Set(),
    s = i.length === 0 ? -1 : i[i.length - 1];
  for (; s >= 0; ) (o.add(r[s]), (s = a[s]));
  return o;
}
const en = `meta`,
  tn = `schemaVersion`;
function nn(e) {
  return e.getMap(`whiteboardState`);
}
function rn(e) {
  let t = e.root.get(en),
    n;
  t instanceof K
    ? (n = t)
    : ((n = new K()),
      e.runLocalTransaction(() => {
        e.root.set(en, n);
      }));
  let r = n.get(tn);
  if (r !== 2) {
    if (r !== void 0)
      throw Error(
        `Existing whiteboard schemas must be imported into a new session before editing.`,
      );
    e.runLocalTransaction(() => {
      (n.set(tn, 2), n.set(`id`, e.id));
    });
  }
}
function $(e) {
  let t = e.get(en);
  if (!(t instanceof K)) return;
  let n = t.get(tn);
  if (typeof n == `number`) return n;
}
function an(e) {
  let t = e.get(en);
  if (!(t instanceof K)) return;
  let n = t.get(`id`);
  return typeof n == `string` ? n : void 0;
}
var on = class {
    #e;
    #t;
    #n;
    constructor(e) {
      ((this.#t = new Jt({
        ...e,
        prefix: `${e.prefix}.charts`,
        read: () => e.readContent().charts,
        apply: (t) => e.applyContent({ ...e.readContent(), charts: t }),
      })),
        (this.#e = new Jt({
          ...e,
          prefix: `${e.prefix}.elements`,
          read: () => e.readContent().elements,
          apply: (t) => e.applyContent({ ...e.readContent(), elements: t }),
        })),
        (this.#n = new R({
          ...e,
          schemaVersion: 1,
          readSnapshotFromOwner: e.readContent,
          applySnapshotToOwner: (t) => {
            t !== void 0 && $(e.root) === 1 && e.applyContent(t);
          },
          encodeSnapshot: (e) => e,
          decodeSnapshot: (e) => e,
        })));
    }
    dispose() {
      (this.#e.dispose(), this.#t.dispose(), this.#n.dispose());
    }
    activate() {
      (this.#t.activate(), this.#e.activate());
    }
    flushFromOwner() {
      (this.#t.flushFromOwner(), this.#e.flushFromOwner());
    }
  },
  sn = class {
    #e;
    #t;
    constructor(e) {
      ((this.#e = new Jt({
        ...e,
        shouldApply: () => $(e.root) !== 1,
        read: () =>
          e
            .readImages()
            .map((e) => ({ ...e, data: e.uri ? new Uint8Array() : e.data })),
        apply: e.applyImages,
      })),
        (this.#t = new R({
          ...e,
          schemaVersion: 1,
          readSnapshotFromOwner: e.readImages,
          applySnapshotToOwner: (t) => {
            t !== void 0 && $(e.root) === 1 && e.applyImages(t);
          },
          encodeSnapshot: (e) =>
            e.map(({ data: e, ...t }) => ({ ...t, data: Array.from(e) })),
          decodeSnapshot: (e) =>
            e.map((e) => ({
              ...e,
              data: e.data ? new Uint8Array(e.data) : new Uint8Array(),
            })),
        })));
    }
    dispose() {
      (this.#e.dispose(), this.#t.dispose());
    }
    activate() {
      this.#e.activate();
    }
    flushFromOwner() {
      this.#e.flushFromOwner();
    }
  },
  cn = class {
    #e;
    #t;
    #n;
    #r = !1;
    constructor(e) {
      ((this.#e = new on({
        root: e.root,
        prefix: `content`,
        runLocalTransaction: e.runLocalTransaction,
        getCollabOrigins: e.getCollabOrigins,
        readContent: e.readContent,
        applyContent: e.applyContent,
      })),
        (this.#n = new Jt({
          root: e.root,
          prefix: `widgets`,
          runLocalTransaction: e.runLocalTransaction,
          getCollabOrigins: e.getCollabOrigins,
          read: e.readWidgets,
          apply: e.applyWidgets,
        })),
        (this.#t = new sn({
          root: e.root,
          prefix: `images`,
          runLocalTransaction: e.runLocalTransaction,
          getCollabOrigins: e.getCollabOrigins,
          readImages: e.readImages,
          applyImages: e.applyImages,
        })));
    }
    dispose() {
      this.#r ||
        ((this.#r = !0),
        this.#e.dispose(),
        this.#n.dispose(),
        this.#t.dispose());
    }
    activate() {
      (this.#i(`activate`),
        this.#e.activate(),
        this.#n.activate(),
        this.#t.activate());
    }
    flushFromOwner() {
      (this.#i(`flushFromOwner`),
        this.#e.flushFromOwner(),
        this.#n.flushFromOwner(),
        this.#t.flushFromOwner());
    }
    #i(e) {
      if (this.#r)
        throw Error(`WhiteboardCollabState.${e} cannot run after dispose.`);
    }
  },
  ln = class {
    #e;
    constructor(e = {}) {
      this.#e = e.gridVisible ?? !0;
    }
    get gridVisible() {
      return this.#e;
    }
    showGrid() {
      this.#t(!0);
    }
    hideGrid() {
      this.#t(!1);
    }
    toggleGrid() {
      let e = !this.#e;
      return (this.#t(e), e);
    }
    #t(e) {
      this.#e !== e && (this.#e = e);
    }
  },
  un = t((e, t) => {
    function n(e, t) {
      for (
        var n = -1, r = e == null ? 0 : e.length;
        ++n < r && t(e[n], n, e) !== !1;

      );
      return e;
    }
    t.exports = n;
  }),
  dn = t((e, t) => {
    var n = Ve();
    t.exports = (function () {
      try {
        var e = n(Object, `defineProperty`);
        return (e({}, ``, {}), e);
      } catch {}
    })();
  }),
  fn = t((e, t) => {
    var n = dn();
    function r(e, t, r) {
      t == `__proto__` && n
        ? n(e, t, { configurable: !0, enumerable: !0, value: r, writable: !0 })
        : (e[t] = r);
    }
    t.exports = r;
  }),
  pn = t((e, t) => {
    var n = fn(),
      r = De(),
      i = Object.prototype.hasOwnProperty;
    function a(e, t, a) {
      var o = e[t];
      (!(i.call(e, t) && r(o, a)) || (a === void 0 && !(t in e))) && n(e, t, a);
    }
    t.exports = a;
  }),
  mn = t((e, t) => {
    var n = pn(),
      r = fn();
    function i(e, t, i, a) {
      var o = !i;
      i ||= {};
      for (var s = -1, c = t.length; ++s < c; ) {
        var l = t[s],
          u = a ? a(i[l], e[l], l, i, e) : void 0;
        (u === void 0 && (u = e[l]), o ? r(i, l, u) : n(i, l, u));
      }
      return i;
    }
    t.exports = i;
  }),
  hn = t((e, t) => {
    var n = mn(),
      r = v();
    function i(e, t) {
      return e && n(t, r(t), e);
    }
    t.exports = i;
  }),
  gn = t((e, t) => {
    function n(e) {
      var t = [];
      if (e != null) for (var n in Object(e)) t.push(n);
      return t;
    }
    t.exports = n;
  }),
  _n = t((e, t) => {
    var n = me(),
      r = oe(),
      i = gn(),
      a = Object.prototype.hasOwnProperty;
    function o(e) {
      if (!n(e)) return i(e);
      var t = r(e),
        o = [];
      for (var s in e)
        (s != `constructor` || (!t && a.call(e, s))) && o.push(s);
      return o;
    }
    t.exports = o;
  }),
  vn = t((e, t) => {
    var n = k(),
      r = _n(),
      i = ie();
    function a(e) {
      return i(e) ? n(e, !0) : r(e);
    }
    t.exports = a;
  }),
  yn = t((e, t) => {
    var n = mn(),
      r = vn();
    function i(e, t) {
      return e && n(t, r(t), e);
    }
    t.exports = i;
  }),
  bn = t((e, t) => {
    var n = je(),
      r = typeof e == `object` && e && !e.nodeType && e,
      i = r && typeof t == `object` && t && !t.nodeType && t,
      a = i && i.exports === r ? n.Buffer : void 0,
      o = a ? a.allocUnsafe : void 0;
    function s(e, t) {
      if (t) return e.slice();
      var n = e.length,
        r = o ? o(n) : new e.constructor(n);
      return (e.copy(r), r);
    }
    t.exports = s;
  }),
  xn = t((e, t) => {
    function n(e, t) {
      var n = -1,
        r = e.length;
      for (t ||= Array(r); ++n < r; ) t[n] = e[n];
      return t;
    }
    t.exports = n;
  }),
  Sn = t((e, t) => {
    var n = mn(),
      r = Fe();
    function i(e, t) {
      return n(e, r(e), t);
    }
    t.exports = i;
  }),
  Cn = t((e, t) => {
    t.exports = z()(Object.getPrototypeOf, Object);
  }),
  wn = t((e, t) => {
    var n = Le(),
      r = Cn(),
      i = Fe(),
      a = xe();
    t.exports = Object.getOwnPropertySymbols
      ? function (e) {
          for (var t = []; e; ) (n(t, i(e)), (e = r(e)));
          return t;
        }
      : a;
  }),
  Tn = t((e, t) => {
    var n = mn(),
      r = wn();
    function i(e, t) {
      return n(e, r(e), t);
    }
    t.exports = i;
  }),
  En = t((e, t) => {
    var n = de(),
      r = wn(),
      i = vn();
    function a(e) {
      return n(e, i, r);
    }
    t.exports = a;
  }),
  Dn = t((e, t) => {
    var n = Object.prototype.hasOwnProperty;
    function r(e) {
      var t = e.length,
        r = new e.constructor(t);
      return (
        t &&
          typeof e[0] == `string` &&
          n.call(e, `index`) &&
          ((r.index = e.index), (r.input = e.input)),
        r
      );
    }
    t.exports = r;
  }),
  On = t((e, t) => {
    var n = H();
    function r(e) {
      var t = new e.constructor(e.byteLength);
      return (new n(t).set(new n(e)), t);
    }
    t.exports = r;
  }),
  kn = t((e, t) => {
    var n = On();
    function r(e, t) {
      var r = t ? n(e.buffer) : e.buffer;
      return new e.constructor(r, e.byteOffset, e.byteLength);
    }
    t.exports = r;
  }),
  An = t((e, t) => {
    var n = /\w*$/;
    function r(e) {
      var t = new e.constructor(e.source, n.exec(e));
      return ((t.lastIndex = e.lastIndex), t);
    }
    t.exports = r;
  }),
  jn = t((e, t) => {
    var n = _e(),
      r = n ? n.prototype : void 0,
      i = r ? r.valueOf : void 0;
    function a(e) {
      return i ? Object(i.call(e)) : {};
    }
    t.exports = a;
  }),
  Mn = t((e, t) => {
    var n = On();
    function r(e, t) {
      var r = t ? n(e.buffer) : e.buffer;
      return new e.constructor(r, e.byteOffset, e.length);
    }
    t.exports = r;
  }),
  Nn = t((e, t) => {
    var n = On(),
      r = kn(),
      i = An(),
      a = jn(),
      o = Mn(),
      s = `[object Boolean]`,
      c = `[object Date]`,
      l = `[object Map]`,
      u = `[object Number]`,
      d = `[object RegExp]`,
      f = `[object Set]`,
      p = `[object String]`,
      m = `[object Symbol]`,
      h = `[object ArrayBuffer]`,
      g = `[object DataView]`,
      _ = `[object Float32Array]`,
      ee = `[object Float64Array]`,
      v = `[object Int8Array]`,
      y = `[object Int16Array]`,
      b = `[object Int32Array]`,
      x = `[object Uint8Array]`,
      S = `[object Uint8ClampedArray]`,
      te = `[object Uint16Array]`,
      C = `[object Uint32Array]`;
    function w(e, t, w) {
      var T = e.constructor;
      switch (t) {
        case h:
          return n(e);
        case s:
        case c:
          return new T(+e);
        case g:
          return r(e, w);
        case _:
        case ee:
        case v:
        case y:
        case b:
        case x:
        case S:
        case te:
        case C:
          return o(e, w);
        case l:
          return new T();
        case u:
        case p:
          return new T(e);
        case d:
          return i(e);
        case f:
          return new T();
        case m:
          return a(e);
      }
    }
    t.exports = w;
  }),
  Pn = t((e, t) => {
    var n = me(),
      r = Object.create;
    t.exports = (function () {
      function e() {}
      return function (t) {
        if (!n(t)) return {};
        if (r) return r(t);
        e.prototype = t;
        var i = new e();
        return ((e.prototype = void 0), i);
      };
    })();
  }),
  Fn = t((e, t) => {
    var n = Pn(),
      r = Cn(),
      i = oe();
    function a(e) {
      return typeof e.constructor == `function` && !i(e) ? n(r(e)) : {};
    }
    t.exports = a;
  }),
  In = t((e, t) => {
    var n = y(),
      r = Oe(),
      i = `[object Map]`;
    function a(e) {
      return r(e) && n(e) == i;
    }
    t.exports = a;
  }),
  Ln = t((e, t) => {
    var r = In(),
      i = ge(),
      a = n(),
      o = a && a.isMap;
    t.exports = o ? i(o) : r;
  }),
  Rn = t((e, t) => {
    var n = y(),
      r = Oe(),
      i = `[object Set]`;
    function a(e) {
      return r(e) && n(e) == i;
    }
    t.exports = a;
  }),
  zn = t((e, t) => {
    var r = Rn(),
      i = ge(),
      a = n(),
      o = a && a.isSet;
    t.exports = o ? i(o) : r;
  }),
  Bn = t((e, t) => {
    var n = Ee(),
      r = un(),
      i = pn(),
      a = hn(),
      o = yn(),
      s = bn(),
      c = xn(),
      l = Sn(),
      u = Tn(),
      d = Me(),
      f = En(),
      p = y(),
      m = Dn(),
      h = Nn(),
      g = Fn(),
      _ = Ae(),
      ee = ze(),
      b = Ln(),
      x = me(),
      S = zn(),
      te = v(),
      C = vn(),
      w = 1,
      T = 2,
      ne = 4,
      E = `[object Arguments]`,
      D = `[object Array]`,
      O = `[object Boolean]`,
      k = `[object Date]`,
      A = `[object Error]`,
      j = `[object Function]`,
      re = `[object GeneratorFunction]`,
      M = `[object Map]`,
      N = `[object Number]`,
      P = `[object Object]`,
      F = `[object RegExp]`,
      I = `[object Set]`,
      L = `[object String]`,
      R = `[object Symbol]`,
      z = `[object WeakMap]`,
      B = `[object ArrayBuffer]`,
      ie = `[object DataView]`,
      ae = `[object Float32Array]`,
      oe = `[object Float64Array]`,
      se = `[object Int8Array]`,
      ce = `[object Int16Array]`,
      le = `[object Int32Array]`,
      ue = `[object Uint8Array]`,
      de = `[object Uint8ClampedArray]`,
      fe = `[object Uint16Array]`,
      pe = `[object Uint32Array]`,
      V = {};
    ((V[E] =
      V[D] =
      V[B] =
      V[ie] =
      V[O] =
      V[k] =
      V[ae] =
      V[oe] =
      V[se] =
      V[ce] =
      V[le] =
      V[M] =
      V[N] =
      V[P] =
      V[F] =
      V[I] =
      V[L] =
      V[R] =
      V[ue] =
      V[de] =
      V[fe] =
      V[pe] =
        !0),
      (V[A] = V[j] = V[z] = !1));
    function H(e, t, v, y, D, O) {
      var k,
        A = t & w,
        M = t & T,
        N = t & ne;
      if ((v && (k = D ? v(e, y, D, O) : v(e)), k !== void 0)) return k;
      if (!x(e)) return e;
      var F = _(e);
      if (F) {
        if (((k = m(e)), !A)) return c(e, k);
      } else {
        var I = p(e),
          L = I == j || I == re;
        if (ee(e)) return s(e, A);
        if (I == P || I == E || (L && !D)) {
          if (((k = M || L ? {} : g(e)), !A))
            return M ? u(e, o(k, e)) : l(e, a(k, e));
        } else {
          if (!V[I]) return D ? e : {};
          k = h(e, I, A);
        }
      }
      O ||= new n();
      var R = O.get(e);
      if (R) return R;
      (O.set(e, k),
        S(e)
          ? e.forEach(function (n) {
              k.add(H(n, t, v, n, e, O));
            })
          : b(e) &&
            e.forEach(function (n, r) {
              k.set(r, H(n, t, v, r, e, O));
            }));
      var z = F ? void 0 : (N ? (M ? f : d) : M ? C : te)(e);
      return (
        r(z || e, function (n, r) {
          (z && ((r = n), (n = e[r])), i(k, r, H(n, t, v, r, e, O)));
        }),
        k
      );
    }
    t.exports = H;
  }),
  Vn = e(
    t((e, t) => {
      var n = Bn(),
        r = 1,
        i = 4;
      function a(e, t) {
        return ((t = typeof t == `function` ? t : void 0), n(e, r | i, t));
      }
      t.exports = a;
    })(),
  );
const Hn = W({
  type: he(C),
  value: U(),
  lastColor: U().optional(),
  transform: W({
    tint: G().optional(),
    shade: G().optional(),
    lumMod: G().optional(),
    lumOff: G().optional(),
    satMod: G().optional(),
    alpha: G().optional(),
  })
    .strict()
    .optional(),
}).strict();
function Un() {
  return [
    { id: `tx1`, name: `ink`, color: `tx1`, modes: { dark: `#F5F5F5` } },
    { id: `bg1`, name: `paper`, color: `bg1`, modes: { dark: `#202123` } },
    { id: `tx2`, name: `gray`, color: `tx2`, modes: { dark: `#A1A1AA` } },
    {
      id: `accent1`,
      name: `blue`,
      color: `accent1`,
      modes: { dark: `#70A9FF` },
    },
    {
      id: `accent2`,
      name: `green`,
      color: `accent2`,
      modes: { dark: `#6BCD88` },
    },
    {
      id: `accent3`,
      name: `red`,
      color: `accent3`,
      modes: { dark: `#FF7773` },
    },
    {
      id: `accent4`,
      name: `purple`,
      color: `accent4`,
      modes: { dark: `#B783FF` },
    },
    {
      id: `accent5`,
      name: `orange`,
      color: `accent5`,
      modes: { dark: `#FFA15D` },
    },
    {
      id: `accent6`,
      name: `teal`,
      color: `accent6`,
      modes: { dark: `#50CABA` },
    },
  ];
}
function Wn(e, t) {
  return (0, Vn.default)(e, (e) => {
    if (typeof e != `object` || !e || !(`type` in e) || !(`value` in e)) return;
    let n = Hn.safeParse(e);
    if (!n.success) return;
    let r = n.data;
    if (r.type !== C.COLOR_TYPE_SCHEME) return;
    let i = new S(
      { type: `proto`, proto: { ...r, transform: void 0 } },
      { resolveThemeColor: (e) => t.themeMap.colorMap[e] },
    );
    return {
      ...r,
      type: C.COLOR_TYPE_RGB,
      value: i.hex.slice(1),
      lastColor: void 0,
    };
  });
}
var Gn = class e {
  static session = Gt();
  static run(t, n, r) {
    return e.session.run(t, n, r);
  }
  #e;
  #t;
  #n;
  #r;
  #i;
  #a;
  #o;
  #s;
  #c;
  #l;
  #u = !1;
  #d = !1;
  #f = !1;
  #p = !1;
  #m = !1;
  #h = !1;
  #g;
  #_ = new V();
  #v;
  #y;
  #b;
  #x;
  #S;
  #C = !1;
  #w = 0;
  #T = 0;
  #E = new Map();
  #D;
  #O = new Map();
  #k;
  #A = !1;
  awareness;
  view;
  widgets;
  palette;
  constructor(e, t = {}) {
    ((this.#r = { id: e.id && e.id.length > 0 ? e.id : O() }),
      (this.#i = new ye()),
      (this.#a = nn(this.#i)),
      (this.#s = {}),
      (this.#c = {}),
      (this.#o = new ve(this.#i, {
        trackedOrigins: new Set([this.#s]),
        captureTimeout: 0,
      })),
      (this.#g = new te()),
      (this.palette = new et(e.palette ?? Un(), {
        onChanged: () => {
          (this.#O.clear(), this.#M());
        },
      })),
      (this.#x = new I(this.#L(), [...(e.charts ?? [])])),
      (this.#S = new g(this.#I(t.imageRasterizer), t.images ?? [])),
      (this.#v = new E(this.#P(), e.elements ?? [])),
      (this.#b = new Rt(this.#v)),
      (this.widgets = new ct(
        {
          getElements: () => this.#v,
          onChanged: (e) => {
            (this.#M(e), this.queueWhiteboardCollabPublish());
          },
        },
        e.widgets,
      )),
      (this.awareness = new Kt()),
      (this.view = new ln(t)),
      (this.#n = new Ye({
        root: this.#a,
        readTargets: () =>
          this.shapes.items.map((e) => ({ ownerId: this.id, shape: e })),
        getOwnerState: () => this.#a,
        runLocalTransaction: (e) => this.runLocalCollabTransaction(e),
        getCollabOrigins: () => this.getCollabOrigins(),
        onProjected: () => this.#M(),
      })),
      (this.#l = new cn({
        root: this.#a,
        runLocalTransaction: (e) => this.runLocalCollabTransaction(e),
        getCollabOrigins: () => this.getCollabOrigins(),
        readContent: () => this.#z(),
        applyContent: (e) => this.#B(e),
        readWidgets: () => this.widgets.toProto(),
        applyWidgets: (e) => {
          (this.widgets.replace(e), this.#M());
        },
        readImages: () => this.#S.toProto(),
        applyImages: (e) => {
          this.#S.replace(e, { preserveHydratedData: !0 });
        },
      })));
  }
  static create(t = {}) {
    return new e({ id: void 0, elements: [], charts: [] }, t);
  }
  static load(t, n = {}) {
    return new e(t, n);
  }
  static fromWhiteboardBytes(t, n = {}) {
    let r = ht(t);
    return e.load(r.proto, { ...n, images: r.images });
  }
  get id() {
    return this.#r.id;
  }
  get session() {
    if (this.#e === void 0)
      throw Error(`Board is not attached to an artifact session.`);
    return this.#e;
  }
  attachSessionController(e) {
    this.#e = e;
  }
  attachArtifactSessionOutputSink(e) {
    this.#t = e;
  }
  get fontFamilies() {
    return this.#_.fontFamilies;
  }
  get elements() {
    return this.#b;
  }
  get shapes() {
    return this.#v.shapes;
  }
  get images() {
    return this.#v.images;
  }
  get tables() {
    return this.#v.tables;
  }
  get pages() {
    return this.#v.pages;
  }
  get charts() {
    return this.#v.charts;
  }
  get visualizations() {
    return this.#v.visualizations;
  }
  get chartAssets() {
    return this.#x;
  }
  get imageAssets() {
    return this.#S;
  }
  getImageAssetItems() {
    return this.#S.items;
  }
  onImageAssetChange(e) {
    return this.#S.subscribe(e);
  }
  markImageAssetReferenced(e) {
    this.#S.markReferenced(e);
  }
  deleteImageAsset(e) {
    this.#S.delete(e) && this.queueWhiteboardCollabPublish();
  }
  createImageAsset(e = {}) {
    return this.#S.add(e);
  }
  resolveImageAsset(e) {
    return this.#S.getById(e);
  }
  get contentBounds() {
    return ((this.#A ||= ((this.#k = zt(this.#b.items)), !0)), this.#k);
  }
  record(e) {
    if ((this.#K(`record`), this.#m))
      throw Error(`Board.record does not support nested recordings.`);
    this.#H();
    let t = [],
      n = (e, n) => {
        (n === this.#s || n === this.#c) && t.push(new Uint8Array(e));
      };
    (this.#i.on(`updateV2`, n), (this.#m = !0));
    let r;
    try {
      return (
        this.#i.transact(() => {
          ((r = e()), this.queueWhiteboardCollabPublish(), this.#W());
        }, this.#s),
        t.length > 0 && this.#M(),
        { result: r, crdtUpdateV2: t.length > 0 ? We(t) : void 0 }
      );
    } finally {
      (this.#i.off(`updateV2`, n), this.#o.stopCapturing(), (this.#m = !1));
    }
  }
  async recordAsync(e, t) {
    if ((this.#K(`recordAsync`), this.#m))
      throw Error(`Board.recordAsync does not support nested recordings.`);
    this.#H();
    let n = [],
      r = (e) => {
        this.#u || n.push(new Uint8Array(e));
      };
    (this.#i.on(`updateV2`, r), (this.#m = !0));
    try {
      let r;
      this.#i.transact(() => {
        r = e();
      }, this.#s);
      let i = await r;
      return (
        t?.(),
        this.#i.transact(() => {
          (this.queueWhiteboardCollabPublish(), this.#W());
        }, this.#s),
        n.length > 0 && this.#M(),
        { result: i, crdtUpdateV2: n.length > 0 ? We(n) : void 0 }
      );
    } finally {
      (this.#i.off(`updateV2`, r), this.#o.stopCapturing(), (this.#m = !1));
    }
  }
  hydrateCrdtFromProto() {
    (this.#K(`hydrateCrdtFromProto`),
      this.#G(`hydrateCrdtFromProto`),
      this.runLocalCollabTransaction(() => {
        (this.#V(),
          (this.#p = !0),
          this.#v.hydrateCollaborativeRefsFromProto(),
          this.#n.initializeFromOwner(),
          this.#l.activate(),
          this.#l.flushFromOwner());
      }));
  }
  loadInitialCrdtStateV2(e) {
    (this.#K(`loadInitialCrdtStateV2`),
      this.#G(`loadInitialCrdtStateV2`),
      this.applyCrdtUpdateV2(e));
  }
  encodeCrdtStateAsUpdateV2(e) {
    return (
      this.#K(`encodeCrdtStateAsUpdateV2`),
      e === void 0 ? N(this.#i) : N(this.#i, e)
    );
  }
  encodeCrdtStateVector() {
    return (this.#K(`encodeCrdtStateVector`), s(this.#i));
  }
  getCrdtDoc() {
    return (this.#K(`getCrdtDoc`), this.#i);
  }
  isCollaborativeStateReady() {
    return (this.#K(`isCollaborativeStateReady`), this.#p);
  }
  applyCrdtUpdateV2(e) {
    (this.#K(`applyCrdtUpdateV2`), (this.#p = !0), (this.#u = !0));
    try {
      pe(this.#i, e instanceof Uint8Array ? e : new Uint8Array(e));
      let t = an(this.#a);
      t !== void 0 && (this.#r.id = t);
    } finally {
      ((this.#u = !1), this.#N());
    }
  }
  onCrdtUpdateV2(e) {
    this.#K(`onCrdtUpdateV2`);
    let t = (t, n) => {
      e(new Uint8Array(t), n);
    };
    return (
      this.#i.on(`updateV2`, t),
      () => {
        this.#i.off(`updateV2`, t);
      }
    );
  }
  undo() {
    (this.#K(`undo`), this.#o.undo());
  }
  redo() {
    (this.#K(`redo`), this.#o.redo());
  }
  canUndo() {
    return (this.#K(`canUndo`), this.#o.canUndo());
  }
  canRedo() {
    return (this.#K(`canRedo`), this.#o.canRedo());
  }
  dispose() {
    if (!this.#h) {
      if (this.#m) throw Error(`Board.dispose cannot run during recording.`);
      ((this.#h = !0),
        (this.#f = !1),
        (this.#d = !1),
        (this.#p = !1),
        this.awareness.dispose(),
        this.#l.dispose(),
        this.#n.dispose(),
        this.#o.destroy(),
        this.#i.destroy());
    }
  }
  runLocalCollabTransaction(e) {
    this.#K(`runLocalCollabTransaction`);
    let t;
    return (
      this.#i.transact(
        () => {
          t = e();
        },
        this.#m ? this.#s : this.#c,
      ),
      t
    );
  }
  getCollabOrigins() {
    return (this.#K(`getCollabOrigins`), { record: this.#s, local: this.#c });
  }
  queueWhiteboardCollabPublish() {
    this.#h ||
      !this.#p ||
      this.#u ||
      $(this.#a) !== 2 ||
      ((this.#d = !0), this.#U());
  }
  assertCollaborativeEditingSupported() {
    if (this.#p && $(this.#a) !== 2)
      throw Error(
        `Board editing requires a shared schema-v2 bootstrap. Older native sessions remain read-only; import their document into a new session to edit.`,
      );
  }
  __flushPendingCollaborativePublishes() {
    this.#W();
  }
  toSnapshot() {
    return {
      aid: `wb/${this.id}`,
      kind: `whiteboard`,
      id: this.id,
      elementCount: this.#v.items.length,
      bounds: this.contentBounds,
    };
  }
  toProto() {
    let e = this.widgets.toProto();
    return {
      id: this.#r.id,
      elements: this.#v.toProto(),
      charts: this.#x.toProto(),
      palette: this.palette.toRecords(),
      ...(e.length > 0 ? { widgets: e } : {}),
    };
  }
  toPortableElements(e) {
    return Wn([...e], this.resolveColorContext());
  }
  resolveColorContext(e) {
    let t = this.#O.get(e);
    if (t !== void 0) return t;
    let n = this.palette.resolveContext(b, e);
    return (this.#O.set(e, n), n);
  }
  toWhiteboardBytes() {
    return mt(this.toProto(), this.#S.toProto());
  }
  async export(e = { format: `proto` }) {
    let t = e.format ?? `proto`;
    if (t === `png` && this.widgets.items.some((e) => e.kind === `webview`))
      throw Error(
        `PNG export cannot render websites. Export as .whiteboard to preserve webview widgets.`,
      );
    if (t === `png` && this.visualizations.items.length > 0)
      throw Error(
        `PNG export cannot render inline HTML visualizations. Export as .whiteboard to preserve visualization references and state.`,
      );
    await Ie(this);
    let n;
    if (t === `png` && this.pages.items.length > 0)
      throw Error(`PNG export does not support live Page elements.`);
    if (t === `png`) n = await this.#j(e);
    else if (t === `proto`) n = vt(this.toProto(), this.#S.toProto());
    else throw Error(`Board export supports proto and png formats.`);
    let r = Te(n);
    return (
      await Be(
        this.#t ?? this.#e ?? we(),
        {
          kind: `export`,
          fileName: e.fileName,
          defaultFileName: `whiteboard`,
          defaultExtension: t === `proto` ? lt : ut,
          allowedExtensions: [t === `proto` ? lt : ut],
          contentType: t === `proto` ? dt : `image/png`,
        },
        r,
        r,
      ),
      r
    );
  }
  async exportBundle(e = {}) {
    let [t, n] = await Promise.all([
      this.export({ format: `proto` }),
      this.export({ ...e, format: `png` }),
    ]);
    return { whiteboard: t, png: n, whiteboardExtension: lt, pngExtension: ut };
  }
  async #j(e) {
    let t = e.scale && Number.isFinite(e.scale) && e.scale > 0 ? e.scale : 1,
      n = Dt(this, { padding: e.padding, background: e.background }),
      r = yt(n.canvas.width, n.canvas.height, t),
      i = r.getContext(`2d`);
    if (!i)
      throw Error(
        `Unable to acquire a 2D canvas context for whiteboard export.`,
      );
    i.save();
    try {
      (t !== 1 && i.scale(t, t),
        await Ot(this, i, { padding: e.padding, background: e.background }));
    } finally {
      i.restore();
    }
    return bt(r, e.quality);
  }
  get dirty() {
    return this.#C;
  }
  getElementRenderVersion(e) {
    return this.#E.get(e) ?? this.#T;
  }
  resolveRenderContext(e) {
    return (
      (this.#D && this.#D.themeMap === e) || (this.#D = Ht(this.#b.items, e)),
      this.#D
    );
  }
  markSaved() {
    this.#C = !1;
  }
  #M(e) {
    ((this.#C = !0), this.#N(e));
  }
  #N(e) {
    if (
      ((this.#w += 1),
      (this.#D = void 0),
      (this.#k = void 0),
      (this.#A = !1),
      e !== void 0)
    ) {
      this.#E.set(e, this.#w);
      return;
    }
    ((this.#T = this.#w), this.#E.clear());
  }
  #P() {
    return {
      ...this.#F(),
      createElementId: m,
      fontFamilyCache: this.#_,
      elementOrder: `collection`,
      colorContext: {
        resolvePaletteColor: (e) => this.palette.colorByName(e),
        resolveThemeColor: (e) =>
          this.resolveColorContext().themeMap.colorMap[e],
      },
      imageFit: `contain`,
      getTextStyleByName: (e) => this.#R(e),
      textLayoutDefaults: { themeMap: b, textStyle: _ },
      getExistingElementIds: () =>
        this.#y ? [...this.#y] : (this.#v?.items.map((e) => e.id) ?? []),
      stub: () => {},
      onElementMutated: (e) => {
        (this.#M(e), this.queueWhiteboardCollabPublish());
      },
      onElementPreviewChanged: (e) => {
        this.#N(e);
      },
      getElementCollabState: () => {
        if (this.#p && $(this.#a) === 2) return this.#a;
      },
    };
  }
  #F() {
    return {
      getChartById: (e) => this.#x.getById(e),
      getImageById: (e) => this.#S.getById(e),
      createImageAsset: (e) => (
        this.#M(),
        this.queueWhiteboardCollabPublish(),
        this.#S.add(e)
      ),
      createChartAsset: (e) => (
        this.#M(),
        this.queueWhiteboardCollabPublish(),
        this.#x.add(e)
      ),
      attachChartAsset: (e) => (
        this.#M(),
        this.queueWhiteboardCollabPublish(),
        this.#x.attach(e)
      ),
    };
  }
  #I(e) {
    return { stub: () => {}, imageRasterizer: e };
  }
  #L() {
    return { fontFamilyCache: this.#_, stub: () => {} };
  }
  #R(e) {
    return this.#g.resolveTextStyle(e);
  }
  #z() {
    return {
      elements: this.#n
        .omitCollaborativeText(this.id, this.#v.toProto())
        .map((e) =>
          this.#p && $(this.#a) === 2 && this.shapes.getById(e.id) !== void 0
            ? { ...e, bbox: void 0 }
            : e,
        ),
      charts: this.#x.toProto(),
    };
  }
  #B(e) {
    (this.#x.replace(e.charts), (this.#y = []));
    let t;
    try {
      t = new E(this.#P(), e.elements);
    } finally {
      this.#y = void 0;
    }
    ((this.#v = t),
      (this.#b = new Rt(this.#v)),
      this.#n.applyToOwner(),
      this.#M());
  }
  #V() {
    rn({
      root: this.#a,
      id: this.id,
      runLocalTransaction: (e) => this.runLocalCollabTransaction(e),
    });
  }
  #H() {
    if (!this.#p) {
      this.hydrateCrdtFromProto();
      return;
    }
    (this.assertCollaborativeEditingSupported(), this.#n.initializeFromOwner());
  }
  #U() {
    this.#h ||
      this.#f ||
      ((this.#f = !0),
      queueMicrotask(() => {
        this.#W();
      }));
  }
  #W() {
    if (((this.#f = !1), this.#h)) {
      this.#d = !1;
      return;
    }
    !this.#d ||
      this.#u ||
      ((this.#d = !1),
      this.runLocalCollabTransaction(() => {
        (this.#V(),
          this.#n.flushFromOwner(),
          this.#l.activate(),
          this.#l.flushFromOwner());
      }));
  }
  #G(e) {
    if (this.#q())
      throw Error(`${e} requires an empty collaborative document.`);
  }
  #K(e) {
    if (this.#h) throw Error(`Board.${e} cannot run after dispose.`);
  }
  #q() {
    return Ke(N(this.#i)).structs.length > 0;
  }
};
async function Kn(e, t) {
  let n = Re(e);
  if (!n || typeof OffscreenCanvas > `u`) return null;
  let r = Gn.create(),
    i;
  try {
    for (let e of n)
      r.shapes.add({ proto: { ...e, id: ``, creationId: void 0 } });
    r.view.hideGrid();
    let e = Dt(r, { padding: 16 }),
      { width: a, height: o } = e.canvas;
    if (!e.contentBounds || !Number.isFinite(a + o)) return null;
    let s = Math.min(1, 2048 / Math.max(a, o)),
      c = yt(a, o, s),
      l = c.getContext(`2d`);
    if (!l) return null;
    if ((l.scale(s, s), t)) {
      let {
        layout: r,
        masterLayout: a,
        background: o,
      } = t.slide.resolveRenderContext();
      i = ke.load(
        Ce.fromPartial({
          theme: t.presentation.theme.toProto(),
          layouts: [r, a].flatMap((e) => {
            if (!e) return [];
            let t = e.toProto();
            return [
              {
                ...t,
                elements: t.elements.filter(
                  (e) =>
                    e.placeholderType != null || e.placeholderIndex != null,
                ),
                background: void 0,
              },
            ];
          }),
          slides: [
            {
              ...t.slide.toProto(),
              elements: n,
              showMasterShapes: !1,
              notesSlide: void 0,
              background: void 0,
            },
          ],
        }),
      );
      let s = i.slides.items[0];
      ((s.background.fill = o.fallbackColor),
        l.translate(e.offset.x, e.offset.y),
        await Ne(s, i, l));
    } else await Ot(r, l, { padding: 16 });
    let u = await bt(c);
    return u.size <= 4194304 ? u : null;
  } catch {
    return null;
  } finally {
    (r.dispose(), i?.getCrdtDoc().destroy());
  }
}
export { Kn as renderPopcornShapeClipboardPng };
//# sourceMappingURL=image-1dbb35ff8934.js.map
