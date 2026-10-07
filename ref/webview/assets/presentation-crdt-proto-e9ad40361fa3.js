import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  FGn as t,
  HGn as n,
  VGn as r,
  YGn as i,
  yKn as a,
} from "./app-initial-69cd8dbddec5.js";
import { $t as o, j as s } from "./presentation-b15e27d58b86.js";
import {
  A as c,
  C as l,
  En as u,
  Fn as d,
  Gt as f,
  Kt as p,
  Mn as m,
  On as h,
  Pn as g,
  S as _,
  Sn as v,
  a as y,
  an as b,
  dn as x,
  fn as S,
  i as C,
  jn as w,
  k as T,
  n as E,
  on as D,
  r as O,
  sn as k,
} from "./presentation-image-assets-5c37f32aaac7.js";
function A(e, t) {
  let r = M(e);
  if (!r) return [...t];
  if (e.get(I) !== P)
    throw Error(`Unsupported presentation shape structure schema.`);
  let i = N(e),
    a = e.get(z);
  if (a !== void 0 && a !== 1)
    throw Error(`Unsupported presentation element structure schema.`);
  let o = a === 1,
    s = new Map(t.map((e) => [e.id, e])),
    c = [],
    l = v(r);
  for (let e of l) {
    let t = i.get(e);
    if (t instanceof n) {
      let e = t.get(R);
      if (!(e instanceof n)) throw Error(`Invalid shared shape structure.`);
      c.push(h(e));
    } else {
      let t = s.get(e);
      !o && t && !j(t) && c.push(t);
    }
  }
  let u = new Set(l);
  for (let e of t) !o && !j(e) && !u.has(e.id) && c.push(e);
  return c;
}
function j(e) {
  return (
    e.type === s.ELEMENT_TYPE_SHAPE ||
    e.type === s.ELEMENT_TYPE_TEXT ||
    e.type === s.ELEMENT_TYPE_TEXT_GROUP
  );
}
function M(e) {
  let t = e.get(F);
  if (t !== void 0) {
    if (!(t instanceof r)) throw Error(`Invalid shared element order.`);
    return t;
  }
}
function N(e) {
  let t = e.get(L);
  if (!(t instanceof n)) throw Error(`Invalid shared shapes map.`);
  return t;
}
var P, F, I, L, R, z;
function B() {
  return (B = e(() => {
    (o(),
      a(),
      u(),
      (P = 1),
      (F = `elementOrder`),
      (I = `shapeStructureSchemaVersion`),
      (L = `shapes`),
      (R = `structure`),
      (z = `elementStructureSchemaVersion`));
  }))();
}
function V(e, r, a = []) {
  let o = new t(),
    c = w(o),
    l = { local: {}, record: {} },
    u = new C({
      root: c,
      getSchemaVersion: () => g(c) ?? 3,
      runLocalTransaction: () => {
        throw Error(`A presentation CRDT projection cannot publish changes.`);
      },
      getCollabOrigins: () => l,
      readTheme: () => e.theme,
      applyTheme: (t) => {
        e.theme = t;
      },
      readTableStyles: () => e.tableStyles,
      applyTableStyles: (t) => {
        e.tableStyles = t;
      },
      readFonts: () => e.fonts,
      applyFonts: (t) => {
        e.fonts = _(t);
      },
      readLayouts: () => e.layouts,
      applyLayouts: (t) => {
        e.layouts = t;
      },
      readCharts: () => e.charts,
      applyCharts: (t) => {
        e.charts = t;
      },
      readImages: void 0,
      applyImages: (t) => {
        e.images = E(e.images, t);
      },
      readCitations: () => e.contentReferences,
      applyCitations: (t) => {
        e.contentReferences = t;
      },
      readComments: () => ({ people: e.people, threads: e.threads }),
      applyComments: ({ people: t, threads: n }) => {
        ((e.people = t), (e.threads = n));
      },
      readSlides: () => e.slides,
      applySlides: (t) => {
        e.slides = t.map(({ imageAltTexts: e, ...t }) => t);
      },
    });
  try {
    i(o, r);
    for (let e of a) i(o, e);
    let t = d(c);
    if (t !== void 0)
      for (let r of e.slides) {
        let i = t.get(r.id);
        if (!(i instanceof n)) continue;
        if (g(c) === 4) {
          let e = i.get(`features`);
          if (!(e instanceof n)) throw Error(`Invalid shared slide features.`);
          let t = e.get(`notes`),
            a = e.get(`background`);
          if (t !== void 0 && typeof t != `string`)
            throw Error(`Invalid shared speaker notes.`);
          if (a !== void 0 && typeof a != `string`)
            throw Error(`Invalid shared slide background.`);
          ((r.notesSlide = t === void 0 ? void 0 : JSON.parse(t)),
            (r.background = a === void 0 ? void 0 : JSON.parse(a)),
            r.notesSlide &&
              r.useLayoutId &&
              (r.notesSlide.useLayoutId = r.useLayoutId));
        }
        let a = A(i, r.elements);
        r.elements = a;
        let o = i.get(`shapes`);
        if (o instanceof n)
          for (let t of a) {
            let r = o.get(t.id);
            if (!(r instanceof n)) continue;
            let i = r.get(`text`);
            if (
              i !== void 0 &&
              (t.type === s.ELEMENT_TYPE_SHAPE ||
                t.type === s.ELEMENT_TYPE_TEXT ||
                t.type === s.ELEMENT_TYPE_TEXT_GROUP)
            ) {
              let { paragraphs: e, textStyle: n } = S(i);
              ((t.paragraphs = e), (t.textStyle = n));
            }
            let a = r.get(`bbox`);
            if (a instanceof n && a.size > 0) {
              let e = T.fromProto(t.bbox);
              (e.bindToBboxStruct(a), (t.bbox = e.toProto()));
            }
            (g(c) === 4 &&
              (t.type === s.ELEMENT_TYPE_IMAGE ||
                t.type === s.ELEMENT_TYPE_IMAGE_REFERENCE) &&
              H(t, e.images),
              delete t.editorState);
          }
      }
    return O(e);
  } finally {
    (u.dispose(), o.destroy());
  }
}
function H(e, t) {
  let { fit: n, lockAspectRatio: r, intrinsicRatio: i } = b(e.editorState),
    a = i;
  if (a === void 0) {
    let n = t.find((t) => t.id === e.imageReference?.id),
      r = n && n.data.byteLength > 0 ? k(n.data, n.contentType) : void 0;
    r && (a = r.width / r.height);
  }
  let o = T.fromProto(e.bbox);
  f(e, {
    fit: n,
    lockAspectRatio: r,
    hasExplicitCrop: e.fill?.srcRect !== void 0,
    frame: { left: o.left, top: o.top, width: o.width, height: o.height },
    ratio: a,
  });
}
function U() {
  return (U = e(() => {
    (o(), a(), m(), B(), x(), D(), p(), c(), l(), y());
  }))();
}
U();
export { V as applyPresentationCrdtToProto };
//# sourceMappingURL=presentation-crdt-proto-e9ad40361fa3.js.map
