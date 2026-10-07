import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  A as t,
  Bt as n,
  C as r,
  Cn as i,
  Ct as a,
  D as o,
  F as s,
  Ft as c,
  H as l,
  Ht as u,
  It as d,
  Jt as ee,
  L as f,
  Lt as p,
  M as te,
  Mt as m,
  Nt as ne,
  O as re,
  P as ie,
  Pt as h,
  Rt as g,
  S as ae,
  Sn as oe,
  St as se,
  Tt as ce,
  Ut as le,
  V as ue,
  Vt as _,
  Wt as de,
  Yt as fe,
  _ as pe,
  _n as me,
  _t as he,
  at as ge,
  b as _e,
  bn as ve,
  c as ye,
  cn as be,
  d as xe,
  gt as Se,
  h as Ce,
  ht as we,
  j as Te,
  lt as Ee,
  m as De,
  nn as Oe,
  nt as ke,
  ot as Ae,
  p as v,
  rn as je,
  rt as Me,
  s as Ne,
  sn as Pe,
  t as y,
  u as Fe,
  ut as Ie,
  v as Le,
  vt as Re,
  wn as b,
  wt as ze,
  x,
  y as S,
  yt as Be,
  zt as C,
} from "./esm-3e2ce6e31ba0.js";
import {
  a as Ve,
  n as He,
  o as Ue,
  r as We,
  t as Ge,
} from "./replayStats-8eb2b3f5a1de.js";
var w, T, E, D, O, Ke;
function k() {
  return (k = e(() => {
    ((w = {
      FullSnapshot: 2,
      IncrementalSnapshot: 3,
      Meta: 4,
      Focus: 6,
      ViewEnd: 7,
      VisualViewport: 8,
      FrustrationRecord: 9,
      Change: 12,
    }),
      (T = {
        AddString: 0,
        AddNode: 1,
        RemoveNode: 2,
        Attribute: 3,
        Text: 4,
        Size: 5,
        ScrollPosition: 6,
        AddStyleSheet: 7,
        AttachedStyleSheets: 8,
        MediaPlaybackState: 9,
        VisualViewport: 10,
      }),
      (E = {
        Mutation: 0,
        MouseMove: 1,
        MouseInteraction: 2,
        Scroll: 3,
        ViewportResize: 4,
        Input: 5,
        TouchMove: 6,
        MediaInteraction: 7,
        StyleSheetRule: 8,
      }),
      (D = {
        MouseUp: 0,
        MouseDown: 1,
        Click: 2,
        ContextMenu: 3,
        DblClick: 4,
        Focus: 5,
        Blur: 6,
        TouchStart: 7,
        TouchEnd: 9,
      }),
      (O = { Play: 0, Pause: 1 }),
      (Ke = { V1: 0, Change: 1 }));
  }))();
}
function qe(e) {
  return Ye(void 0, void 0, e);
}
function Je(e, t, n) {
  return Ye(e, t, n);
}
function Ye(e, t, n) {
  let r = {
      container: void 0,
      parentId: e,
      previousSiblingId: void 0,
      nextSiblingId: t,
    },
    i = (e) =>
      r.previousSiblingId === e - 1
        ? 0
        : r.nextSiblingId === void 0
          ? r.parentId === void 0
            ? null
            : e - r.parentId
          : r.nextSiblingId - e;
  return {
    advance(e) {
      let t = n.getOrInsert(e),
        a = i(t);
      return ((r.previousSiblingId = t), { nodeId: t, insertionPoint: a });
    },
    ascend() {
      r.container && (r = r.container);
    },
    descend() {
      r.previousSiblingId !== void 0 &&
        (r = {
          container: r,
          parentId: r.previousSiblingId,
          previousSiblingId: void 0,
          nextSiblingId: void 0,
        });
    },
  };
}
function Xe() {
  return {
    cssText: { count: 0, max: 0, sum: 0 },
    serializationDuration: { count: 0, max: 0, sum: 0 },
  };
}
function Ze(e, t, n) {
  ((e[t].count += 1), (e[t].max = Math.max(e[t].max, n)), (e[t].sum += n));
}
function Qe(e, t) {
  for (let n of [`cssText`, `serializationDuration`])
    ((e[n].count += t[n].count),
      (e[n].max = Math.max(e[n].max, t[n].max)),
      (e[n].sum += t[n].sum));
}
function $e(e) {
  let t = {},
    n = (t) => {
      for (let i = 0, a = t.length; i < a; i++) {
        let a = t[i];
        if (typeof a == `string`) {
          let n = e.size;
          n < 1e6
            ? ((t[i] = e.getOrInsert(a)), e.size > n && r(T.AddString, a))
            : (t[i] = e.get(a) ?? a);
        } else Array.isArray(a) && n(a);
      }
    },
    r = (e, r) => {
      (e in t || (t[e] = [e]),
        e !== T.AddString && Array.isArray(r) && n(r),
        t[e].push(r));
    };
  return {
    add: r,
    flush: () => {
      let e = [];
      return (
        [
          T.AddString,
          T.AddNode,
          T.RemoveNode,
          T.Attribute,
          T.Text,
          T.Size,
          T.ScrollPosition,
          T.AddStyleSheet,
          T.AttachedStyleSheets,
          T.MediaPlaybackState,
          T.VisualViewport,
        ].forEach((n) => {
          let r = t[n];
          r && e.push(r);
        }),
        (t = {}),
        e
      );
    },
  };
}
function et() {
  return (et = e(() => {
    k();
  }))();
}
function tt(e, t, n, r, i, a) {
  let o = $e(r.stringIds),
    s = Xe(),
    c = {
      addMetric(e, t) {
        Ze(s, e, t);
      },
      addNode(...e) {
        o.add(T.AddNode, e);
      },
      addStyleSheet(e, t, n) {
        n
          ? o.add(T.AddStyleSheet, [e, t || [], n])
          : t
            ? o.add(T.AddStyleSheet, [e, t])
            : o.add(T.AddStyleSheet, [e]);
      },
      attachStyleSheets(e, t) {
        let n = [e];
        for (let e of t) n.push(e);
        o.add(T.AttachedStyleSheets, n);
      },
      removeNode(e) {
        o.add(T.RemoveNode, e);
      },
      setAttributes(e) {
        o.add(T.Attribute, e);
      },
      setMediaPlaybackState(e, t) {
        o.add(T.MediaPlaybackState, [e, t]);
      },
      setScrollPosition(e, t, n) {
        o.add(T.ScrollPosition, [e, t, n]);
      },
      setSize(e, t, n) {
        o.add(T.Size, [e, t, n]);
      },
      setText(e, t) {
        o.add(T.Text, [e, t]);
      },
      kind: e,
      scope: r,
    },
    l = b();
  (a(c), Ze(s, `serializationDuration`, oe(l, b())));
  let u = o.flush();
  (u.length > 0 &&
    t(
      e === 0 || e === 1
        ? { data: u, format: Ke.Change, type: w.FullSnapshot, timestamp: i }
        : { data: u, type: w.Change, timestamp: i },
    ),
    n(s));
}
function A() {
  return (A = e(() => {
    (k(), et(), i());
  }))();
}
function nt() {
  return rt() === 1;
}
function rt() {
  return (at ??= it());
}
function it(e = window) {
  let t = e.navigator.userAgent;
  return e.chrome || /HeadlessChrome/.test(t)
    ? 0
    : e.navigator.vendor?.indexOf(`Apple`) === 0 ||
        (/safari/i.test(t) && !/chrome|android/i.test(t))
      ? 1
      : 2;
}
var at;
function ot() {
  return (ot = e(() => {}))();
}
function j(e, t) {
  let n = e.tagName,
    r = e.value;
  if (S(e, t)) {
    let t = e.type;
    return n === `INPUT` && (t === `button` || t === `submit` || t === `reset`)
      ? r
      : !r || n === `OPTION`
        ? void 0
        : `***`;
  }
  if (n === `OPTION` || n === `SELECT`) return e.value;
  if (n === `INPUT` || n === `TEXTAREA`) return r;
}
function st(e, t) {
  return e.replace(dt, (e, n, r, i, a, o) => {
    let s = r || a || o;
    if (!t || !s || ft.test(s) || pt.test(s)) return e;
    let c = n || i || ``;
    return `url(${c}${ct(s, t)}${c})`;
  });
}
function ct(e, t) {
  try {
    return Pe(e, t).href;
  } catch {
    return e;
  }
}
function lt(e) {
  return e.tagName.toLowerCase();
}
function ut(e, t) {
  return `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='${e}' height='${t}' style='background-color:silver'%3E%3C/svg%3E`;
}
var dt, ft, pt;
function M() {
  return (M = e(() => {
    (y(),
      be(),
      (dt = /url\((?:(')([^']*)'|(")([^"]*)"|([^)]*))\)/gm),
      (ft = /^[A-Za-z]+:|^\/\//),
      (pt = /^["']?data:.*,/i));
  }))();
}
function mt(e, t, n, r) {
  if (t === x.HIDDEN) return null;
  let i = e.getAttribute(n),
    a = e.tagName;
  if (Le(a, n, i, t, r)) {
    if (a === `IMG`) {
      let t = e;
      if (t.naturalWidth > 0) return ut(t.naturalWidth, t.naturalHeight);
      let { width: n, height: r } = e.getBoundingClientRect();
      return n > 0 || r > 0 ? ut(n, r) : _e;
    }
    return a === `SOURCE` ? _e : `***`;
  }
  return i && ie(i, ht);
}
var ht;
function N() {
  return (N = e(() => {
    (M(), y(), (ht = 1e6));
  }))();
}
function gt(e, t, n) {
  if (t === x.HIDDEN) return {};
  let r = {},
    i = lt(e);
  for (let i = 0; i < e.attributes.length; i += 1) {
    let a = e.attributes.item(i).name,
      o = mt(e, t, a, n.scope.configuration);
    o !== null && (r[a] = o);
  }
  if (
    e.value &&
    (i === `textarea` || i === `select` || i === `option` || i === `input`)
  ) {
    let n = j(e, t);
    n !== void 0 && (r.value = n);
  }
  if (i === `option`) {
    let n = e;
    n.selected && !S(n, t) ? (r.selected = ``) : delete r.selected;
  }
  let a = e;
  return (
    i === `input` &&
      (a.type === `radio` || a.type === `checkbox`) &&
      (a.checked && !S(a, t) ? (r.checked = ``) : delete r.checked),
    r
  );
}
function _t(e, t, n) {
  if (t === x.HIDDEN) return {};
  let r = {},
    i = e.ownerDocument,
    a = lt(e);
  if (a === `link`) {
    let t = Array.from(i.styleSheets).find((t) => t.href === e.href),
      a = P(t);
    a && t && (n.addMetric(`cssText`, a.length), (r._cssText = a));
  }
  if (a === `style` && e.sheet) {
    let t = P(e.sheet);
    t && (n.addMetric(`cssText`, t.length), (r._cssText = t));
  }
  (a === `audio` || a === `video`) &&
    (r.rr_mediaState = e.paused ? `paused` : `played`);
  let o, s;
  switch (n.kind) {
    case 0:
      ((o = Math.round(e.scrollTop)),
        (s = Math.round(e.scrollLeft)),
        (o || s) &&
          n.scope.elementsScrollPositions.set(e, {
            scrollTop: o,
            scrollLeft: s,
          }));
      break;
    case 1:
      n.scope.elementsScrollPositions.has(e) &&
        ({ scrollTop: o, scrollLeft: s } =
          n.scope.elementsScrollPositions.get(e));
  }
  return (s && (r.rr_scrollLeft = s), o && (r.rr_scrollTop = o), r);
}
function P(e) {
  if (!e) return null;
  let t;
  try {
    t = e.rules || e.cssRules;
  } catch {}
  return t ? st(Array.from(t, nt() ? vt : yt).join(``), e.href) : null;
}
function vt(e) {
  return xt(e) && e.selectorText.includes(`:`)
    ? e.cssText.replace(/(\[[\w-]+[^\\])(:[^\]]+\])/g, `$1\\$2`)
    : yt(e);
}
function yt(e) {
  return (bt(e) && P(e.styleSheet)) || e.cssText;
}
function bt(e) {
  return `styleSheet` in e;
}
function xt(e) {
  return `selectorText` in e;
}
function St() {
  return (St = e(() => {
    (M(), N(), y(), ot());
  }))();
}
function F(e, t, n, r) {
  if (t.parentNode?.nodeName === `STYLE` || n === x.HIDDEN || n === x.IGNORE)
    return;
  let i,
    a = De(t);
  if (((i = a ? pe(a, n) : n), i === x.HIDDEN)) {
    kt(e, t, r);
    return;
  }
  if (i !== x.IGNORE) {
    switch (t.nodeType) {
      case t.CDATA_SECTION_NODE:
        Ot(e, t, r);
        break;
      case t.DOCUMENT_NODE:
        Ct(e, t, r);
        break;
      case t.DOCUMENT_FRAGMENT_NODE:
        wt(e, t, r);
        break;
      case t.DOCUMENT_TYPE_NODE:
        Tt(e, t, r);
        break;
      case t.ELEMENT_NODE:
        Et(e, t, i, r);
        break;
      case t.TEXT_NODE:
        Dt(e, t, i, r);
        break;
      default:
        return;
    }
    switch (t.nodeType) {
      case t.CDATA_SECTION_NODE:
      case t.DOCUMENT_TYPE_NODE:
      case t.TEXT_NODE:
        return;
    }
    (e.descend(),
      o(t, (t) => {
        F(e, t, i, r);
      }),
      e.ascend());
  }
}
function Ct(e, t, n) {
  let { nodeId: r, insertionPoint: i } = e.advance(t);
  (n.addNode(i, `#document`),
    n.setScrollPosition(r, Fe(), xe()),
    At(t.adoptedStyleSheets, r, n));
}
function wt(e, t, n) {
  let { nodeId: r, insertionPoint: i } = e.advance(t);
  if (!te(t)) {
    n.addNode(i, `#document-fragment`);
    return;
  }
  (n.addNode(i, `#shadow-root`),
    n.scope.shadowRootsController.addShadowRoot(t, n.scope),
    At(t.adoptedStyleSheets, r, n));
}
function Tt(e, t, n) {
  let { insertionPoint: r } = e.advance(t);
  n.addNode(r, `#doctype`, t.name, t.publicId, t.systemId);
}
function Et(e, t, n, r) {
  let { nodeId: i, insertionPoint: a } = e.advance(t),
    o = Object.entries(gt(t, n, r));
  r.addNode(a, Mt(t), ...o);
  let {
      _cssText: s,
      rr_mediaState: c,
      rr_scrollLeft: l,
      rr_scrollTop: u,
    } = _t(t, n, r),
    d = t;
  if (s !== void 0 && d.sheet) {
    let e = r.scope.styleSheetIds.getOrInsert(d.sheet);
    (r.addStyleSheet(s), r.attachStyleSheets(i, [e]));
  }
  (c === `played`
    ? r.setMediaPlaybackState(i, O.Play)
    : c === `paused` && r.setMediaPlaybackState(i, O.Pause),
    (l !== void 0 || u !== void 0) && r.setScrollPosition(i, l || 0, u || 0));
}
function Dt(e, t, n, r) {
  let { insertionPoint: i } = e.advance(t),
    a = Ce(t, n);
  r.addNode(i, `#text`, a);
}
function Ot(e, t, n) {
  let { insertionPoint: r } = e.advance(t);
  n.addNode(r, `#cdata-section`);
}
function kt(e, n, i) {
  if (!t(n)) return;
  let { nodeId: a, insertionPoint: o } = e.advance(n);
  i.addNode(o, Mt(n), [ae, r]);
  let { width: s, height: c } = n.getBoundingClientRect();
  i.setSize(a, s, c);
}
function At(e, t, n) {
  e &&
    e.length !== 0 &&
    n.attachStyleSheets(
      t,
      e.map((e) => jt(e, n)),
    );
}
function jt(e, t) {
  let n = Array.from(e.cssRules || e.rules, (e) => e.cssText),
    r = e.media.length > 0 ? Array.from(e.media) : void 0;
  return (
    t.addMetric(
      `cssText`,
      n.reduce((e, t) => e + t.length, 0),
    ),
    t.addStyleSheet(n, r, e.disabled),
    t.scope.styleSheetIds.getOrInsert(e)
  );
}
function Mt(e) {
  let t = e.nodeName;
  return Nt(e) ? `svg>${t}` : t;
}
function Nt(e) {
  return e.namespaceURI === `http://www.w3.org/2000/svg`;
}
function I() {
  return (I = e(() => {
    (k(), St(), y());
  }))();
}
function Pt(e, t, n, r, i, a) {
  (a.resetIds(),
    tt(t, r, i, a, e, (e) => {
      F(qe(a.nodeIds), n, a.configuration.defaultPrivacyLevel, e);
    }));
}
function L() {
  return (L = e(() => {
    (A(), I());
  }))();
}
function Ft(e, t, n, r, i) {
  tt(2, n, r, i, e, (e) => It(t, e));
}
function It(e, t) {
  let n = new Set(),
    r = new Map(),
    i = new Map(),
    a = new Set();
  for (let t of e)
    switch (t.type) {
      case `attributes`: {
        let e = t.target,
          n = r.get(e);
        n || ((n = new Map()), r.set(e, n));
        let i = t.attributeName;
        n.has(i) || n.set(i, t.oldValue);
        break;
      }
      case `characterData`:
        i.has(t.target) || i.set(t.target, t.oldValue);
        break;
      case `childList`:
        for (let e = 0; e < t.addedNodes.length; e++) n.add(t.addedNodes[e]);
        for (let e = 0; e < t.removedNodes.length; e++)
          a.add(t.removedNodes[e]);
    }
  let o = t.scope.nodeIds.nextId,
    s = new Map();
  (Lt(a, t), Rt(n, s, t), zt(i, o, s, t), Bt(r, o, s, t));
}
function Lt(e, t) {
  let n = t.scope.nodeIds;
  for (let r of e) {
    let e = n.get(r);
    e !== void 0 &&
      (Ht(r, (e) => {
        (Te(e) && t.scope.shadowRootsController.removeShadowRoot(e.shadowRoot),
          n.delete(e));
      }),
      t.removeNode(e));
  }
}
function Rt(e, t, n) {
  let r = n.scope.nodeIds;
  for (let i of e) {
    if (!i.isConnected || r.get(i) !== void 0) continue;
    let e = re(i);
    if (!e) continue;
    let a = r.get(e);
    if (a === void 0) continue;
    let o = v(e, n.scope.configuration.defaultPrivacyLevel, t);
    F(Je(a, Vt(i, r), r), i, o, n);
  }
}
function zt(e, t, n, r) {
  let i = r.scope.nodeIds;
  for (let [a, o] of e) {
    if (a.textContent === o || !a.isConnected) continue;
    let e = i.get(a);
    if (e === void 0 || e >= t) continue;
    let s = re(a);
    if (!s) continue;
    let c = v(s, r.scope.configuration.defaultPrivacyLevel, n);
    if (c === x.HIDDEN || c === x.IGNORE) continue;
    let l = Ce(a, c);
    r.setText(e, l);
  }
}
function Bt(e, t, n, r) {
  let i = r.scope.nodeIds;
  for (let [a, o] of e) {
    if (!a.isConnected) continue;
    let e = i.get(a);
    if (e === void 0 || e >= t) continue;
    let s = v(a, r.scope.configuration.defaultPrivacyLevel, n);
    if (s === x.HIDDEN || s === x.IGNORE) continue;
    let c = [e];
    for (let [e, t] of o) {
      if (a.getAttribute(e) === t) continue;
      if (e === `value`) {
        let t = j(a, s);
        t !== void 0 && c.push([e, t]);
        continue;
      }
      let n = mt(a, s, e, r.scope.configuration);
      n === null ? c.push([e]) : c.push([e, n]);
    }
    c.length > 1 && r.setAttributes(c);
  }
}
function Vt(e, t) {
  let n = e.nextSibling;
  for (; n; ) {
    let e = t.get(n);
    if (e !== void 0) return e;
    n = n.nextSibling;
  }
}
function Ht(e, t) {
  (t(e), o(e, (e) => Ht(e, t)));
}
function R() {
  return (R = e(() => {
    (M(), A(), N(), I(), y());
  }))();
}
function z() {
  return (z = e(() => {
    (M(), N(), I(), L(), R());
  }))();
}
function Ut(e) {
  return (
    Math.abs(e.pageTop - e.offsetTop - window.scrollY) > B ||
    Math.abs(e.pageLeft - e.offsetLeft - window.scrollX) > B
  );
}
var B, Wt, V;
function H() {
  return (H = e(() => {
    ((B = 25),
      (Wt = (e, t) => {
        let n = window.visualViewport,
          r = {
            layoutViewportX: e,
            layoutViewportY: t,
            visualViewportX: e,
            visualViewportY: t,
          };
        if (n)
          Ut(n)
            ? ((r.layoutViewportX = Math.round(e + n.offsetLeft)),
              (r.layoutViewportY = Math.round(t + n.offsetTop)))
            : ((r.visualViewportX = Math.round(e - n.offsetLeft)),
              (r.visualViewportY = Math.round(t - n.offsetTop)));
        else return r;
        return r;
      }),
      (V = (e) => ({
        scale: e.scale,
        offsetLeft: e.offsetLeft,
        offsetTop: e.offsetTop,
        pageLeft: e.pageLeft,
        pageTop: e.pageTop,
        height: e.height,
        width: e.width,
      })));
  }))();
}
function Gt(e, t, n, r, i) {
  Kt(b(), 0, t, n, i);
  let { unsubscribe: a } = e.subscribe(s.VIEW_CREATED, (e) => {
    (r(), Kt(e.startClocks.timeStamp, 1, t, n, i));
  });
  return { stop: a };
}
function Kt(e, t, n, r, i) {
  let { width: a, height: o } = Ne();
  (n({
    data: { height: o, href: window.location.href, width: a },
    type: w.Meta,
    timestamp: e,
  }),
    n({
      data: { has_focus: document.hasFocus() },
      type: w.Focus,
      timestamp: e,
    }),
    Pt(e, t, document, n, r, i),
    window.visualViewport &&
      n({
        data: V(window.visualViewport),
        type: w.VisualViewport,
        timestamp: e,
      }));
}
function U() {
  return (U = e(() => {
    (k(), L(), z(), H(), y(), i());
  }))();
}
function qt() {
  return Qt(1);
}
function Jt() {
  return Qt(0);
}
function Yt() {
  return Zt(0);
}
function Xt() {
  return Qt(0);
}
function Zt(e) {
  return $t(() => new Map(), e);
}
function Qt(e) {
  return $t(() => new WeakMap(), e);
}
function $t(e, t) {
  let n = e(),
    r = t,
    i = (e) => n.get(e);
  return {
    clear() {
      r !== t && ((n = e()), (r = t));
    },
    delete(e) {
      n.delete(e);
    },
    get: i,
    getOrInsert(e) {
      let t = i(e);
      return (t === void 0 && ((t = r++), n.set(e, t)), t);
    },
    get nextId() {
      return r;
    },
    get size() {
      return r - t;
    },
  };
}
function en(e, t, n) {
  let r = {
    resetIds() {
      (r.eventIds.clear(),
        r.nodeIds.clear(),
        r.stringIds.clear(),
        r.styleSheetIds.clear());
    },
    configuration: e,
    elementsScrollPositions: t,
    eventIds: qt(),
    nodeIds: Jt(),
    shadowRootsController: n,
    stringIds: Yt(),
    styleSheetIds: Xt(),
  };
  return r;
}
function tn() {
  return (tn = e(() => {}))();
}
function nn() {
  let e = new WeakMap();
  return {
    set(t, n) {
      (t !== document || document.scrollingElement) &&
        e.set(t === document ? document.scrollingElement : t, n);
    },
    get(t) {
      return e.get(t);
    },
    has(t) {
      return e.has(t);
    },
  };
}
function rn(e) {
  return !!e.changedTouches;
}
function W(e) {
  return e.composed === !0 && Te(e.target) ? e.composedPath()[0] : e.target;
}
function G() {
  return (G = e(() => {
    y();
  }))();
}
function K(e, t, n = b()) {
  return {
    data: { source: e, ...t },
    type: w.IncrementalSnapshot,
    timestamp: n,
  };
}
function q() {
  return (q = e(() => {
    (k(), i());
  }))();
}
function an(e, t) {
  let { throttled: n, cancel: r } = _(
      (n) => {
        let r = W(n),
          i = t.nodeIds.get(r);
        if (i === void 0) return;
        let a = on(n);
        if (!a) return;
        let o = { id: i, timeOffset: 0, x: a.x, y: a.y };
        e(K(rn(n) ? E.TouchMove : E.MouseMove, { positions: [o] }));
      },
      sn,
      { trailing: !1 },
    ),
    { stop: i } = h(document, [m.MOUSE_MOVE, m.TOUCH_MOVE], n, {
      capture: !0,
      passive: !0,
    });
  return {
    stop: () => {
      (i(), r());
    },
  };
}
function on(e) {
  let { clientX: t, clientY: n } = rn(e) ? e.changedTouches[0] : e;
  if (window.visualViewport) {
    let { visualViewportX: e, visualViewportY: r } = Wt(t, n);
    ((t = e), (n = r));
  }
  if (Number.isFinite(t) && Number.isFinite(n)) return { x: t, y: n };
}
var sn;
function J() {
  return (J = e(() => {
    (k(), H(), G(), q(), c(), C(), (sn = 50));
  }))();
}
function cn(e, t) {
  return h(
    document,
    Object.keys(ln),
    (n) => {
      let r = W(n),
        i = t.nodeIds.get(r);
      if (
        i === void 0 ||
        v(r, t.configuration.defaultPrivacyLevel) === x.HIDDEN
      )
        return;
      let a = ln[n.type],
        o;
      if (a !== D.Blur && a !== D.Focus) {
        let e = on(n);
        if (!e) return;
        o = { id: i, type: a, x: e.x, y: e.y };
      } else o = { id: i, type: a };
      e({ id: t.eventIds.getOrInsert(n), ...K(E.MouseInteraction, o) });
    },
    { capture: !0, passive: !0 },
  );
}
var ln;
function un() {
  return (un = e(() => {
    (k(),
      G(),
      q(),
      J(),
      y(),
      c(),
      (ln = {
        [m.POINTER_UP]: D.MouseUp,
        [m.MOUSE_DOWN]: D.MouseDown,
        [m.CLICK]: D.Click,
        [m.CONTEXT_MENU]: D.ContextMenu,
        [m.DBL_CLICK]: D.DblClick,
        [m.FOCUS]: D.Focus,
        [m.BLUR]: D.Blur,
        [m.TOUCH_START]: D.TouchStart,
        [m.TOUCH_END]: D.TouchEnd,
      }));
  }))();
}
function dn(e, t, n) {
  let { throttled: r, cancel: i } = _((e) => {
      let r = W(e);
      if (!r) return;
      let i = n.nodeIds.get(r);
      if (
        i === void 0 ||
        v(r, n.configuration.defaultPrivacyLevel) === x.HIDDEN
      )
        return;
      let a =
        r === document
          ? { scrollTop: xe(), scrollLeft: Fe() }
          : {
              scrollTop: Math.round(r.scrollTop),
              scrollLeft: Math.round(r.scrollLeft),
            };
      (n.elementsScrollPositions.set(r, a),
        t(K(E.Scroll, { id: i, x: a.scrollLeft, y: a.scrollTop })));
    }, fn),
    { stop: a } = ne(e, m.SCROLL, r, { capture: !0, passive: !0 });
  return {
    stop: () => {
      (a(), i());
    },
  };
}
var fn;
function Y() {
  return (Y = e(() => {
    (k(), G(), q(), y(), c(), C(), (fn = 100));
  }))();
}
function pn(e) {
  let t = ye().subscribe((t) => {
    e(K(E.ViewportResize, t));
  });
  return {
    stop: () => {
      t.unsubscribe();
    },
  };
}
function mn(e) {
  let t = window.visualViewport;
  if (!t) return { stop: n };
  let { throttled: r, cancel: i } = _(
      () => {
        e({ data: V(t), type: w.VisualViewport, timestamp: b() });
      },
      hn,
      { trailing: !1 },
    ),
    { stop: a } = h(t, [m.RESIZE, m.SCROLL], r, { capture: !0, passive: !0 });
  return {
    stop: () => {
      (a(), i());
    },
  };
}
var hn;
function gn() {
  return (gn = e(() => {
    (k(), H(), q(), y(), c(), C(), i(), (hn = 200));
  }))();
}
function _n(e, t) {
  return h(
    document,
    [m.PLAY, m.PAUSE],
    (n) => {
      let r = W(n);
      if (!r) return;
      let i = t.nodeIds.get(r);
      i !== void 0 &&
        v(r, t.configuration.defaultPrivacyLevel) !== x.HIDDEN &&
        e(
          K(E.MediaInteraction, {
            id: i,
            type: n.type === m.PLAY ? O.Play : O.Pause,
          }),
        );
    },
    { capture: !0, passive: !0 },
  );
}
function vn() {
  return (vn = e(() => {
    (k(), G(), q(), y(), c());
  }))();
}
function yn(e, t) {
  function n(e, n) {
    if (!e?.ownerNode) return;
    let r = t.nodeIds.get(e.ownerNode);
    r !== void 0 && n(r);
  }
  let r = [
    p(
      CSSStyleSheet.prototype,
      `insertRule`,
      ({ target: t, parameters: [r, i] }) => {
        n(t, (t) =>
          e(K(E.StyleSheetRule, { id: t, adds: [{ rule: r, index: i }] })),
        );
      },
    ),
    p(
      CSSStyleSheet.prototype,
      `deleteRule`,
      ({ target: t, parameters: [r] }) => {
        n(t, (t) => e(K(E.StyleSheetRule, { id: t, removes: [{ index: r }] })));
      },
    ),
  ];
  typeof CSSGroupingRule < `u`
    ? i(CSSGroupingRule)
    : (i(CSSMediaRule), i(CSSSupportsRule));
  function i(t) {
    r.push(
      p(t.prototype, `insertRule`, ({ target: t, parameters: [r, i] }) => {
        n(t.parentStyleSheet, (n) => {
          let a = bn(t);
          a &&
            (a.push(i || 0),
            e(K(E.StyleSheetRule, { id: n, adds: [{ rule: r, index: a }] })));
        });
      }),
      p(t.prototype, `deleteRule`, ({ target: t, parameters: [r] }) => {
        n(t.parentStyleSheet, (n) => {
          let i = bn(t);
          i &&
            (i.push(r),
            e(K(E.StyleSheetRule, { id: n, removes: [{ index: i }] })));
        });
      }),
    );
  }
  return {
    stop: () => {
      r.forEach((e) => e.stop());
    },
  };
}
function bn(e) {
  let t = [],
    n = e;
  for (; n.parentRule; ) {
    let e = Array.from(n.parentRule.cssRules).indexOf(n);
    (t.unshift(e), (n = n.parentRule));
  }
  if (!n.parentStyleSheet) return;
  let r = Array.from(n.parentStyleSheet.cssRules).indexOf(n);
  return (t.unshift(r), t);
}
function xn() {
  return (xn = e(() => {
    (k(), q(), d());
  }))();
}
function Sn(e) {
  return h(window, [m.FOCUS, m.BLUR], () => {
    e({
      data: { has_focus: document.hasFocus() },
      type: w.Focus,
      timestamp: b(),
    });
  });
}
function Cn() {
  return (Cn = e(() => {
    (k(), c(), i());
  }))();
}
function wn(e, t, n) {
  let r = e.subscribe(s.VIEW_ENDED, () => {
    (n(), t({ timestamp: b(), type: w.ViewEnd }));
  });
  return {
    stop: () => {
      r.unsubscribe();
    },
  };
}
function X() {
  return (X = e(() => {
    (k(), y(), i());
  }))();
}
function Tn(e, t, r) {
  let i = r.configuration.defaultPrivacyLevel,
    a = new WeakMap(),
    o = e !== document,
    { stop: s } = h(
      e,
      o ? [m.CHANGE] : [m.INPUT, m.CHANGE],
      (e) => {
        let t = W(e);
        (t instanceof HTMLInputElement ||
          t instanceof HTMLTextAreaElement ||
          t instanceof HTMLSelectElement) &&
          l(t);
      },
      { capture: !0, passive: !0 },
    ),
    c;
  if (o) c = n;
  else {
    let e = [
      g(HTMLInputElement.prototype, `value`, l),
      g(HTMLInputElement.prototype, `checked`, l),
      g(HTMLSelectElement.prototype, `value`, l),
      g(HTMLTextAreaElement.prototype, `value`, l),
      g(HTMLSelectElement.prototype, `selectedIndex`, l),
    ];
    c = () => {
      e.forEach((e) => e.stop());
    };
  }
  return {
    stop: () => {
      (c(), s());
    },
  };
  function l(e) {
    let t = v(e, i);
    if (t === x.HIDDEN) return;
    let n = e.type,
      r;
    if (n === `radio` || n === `checkbox`) {
      if (S(e, t)) return;
      r = { isChecked: e.checked };
    } else {
      let n = j(e, t);
      if (n === void 0) return;
      r = { text: n };
    }
    u(e, r);
    let a = e.name;
    n === `radio` &&
      a &&
      e.checked &&
      document
        .querySelectorAll(`input[type="radio"][name="${CSS.escape(a)}"]`)
        .forEach((t) => {
          t !== e && u(t, { isChecked: !1 });
        });
  }
  function u(e, n) {
    let i = r.nodeIds.get(e);
    if (i === void 0) return;
    let o = a.get(e);
    (!o || o.text !== n.text || o.isChecked !== n.isChecked) &&
      (a.set(e, n), t(K(E.Input, { id: i, ...n })));
  }
}
function Z() {
  return (Z = e(() => {
    (k(), M(), z(), G(), q(), y(), c(), d(), C());
  }))();
}
function En(e) {
  let t = n,
    r = [];
  function i() {
    (t(), e(r), (r = []));
  }
  let { throttled: a, cancel: o } = _(i, 16, { leading: !1 });
  return {
    addMutations: (e) => {
      r.length === 0 && (t = l(a, { timeout: Dn }));
      for (let t of e) r.push(t);
    },
    flush: i,
    stop: () => {
      (t(), o());
    },
  };
}
var Dn;
function On() {
  return (On = e(() => {
    (C(), ue(), (Dn = 100));
  }))();
}
function kn(e, t, r, i) {
  let a = f();
  if (!a) return { stop: n, flush: n };
  let o = En((e) => {
      Ft(b(), e.concat(s.takeRecords()), t, r, i);
    }),
    s = new a(je(o.addMutations));
  return (
    s.observe(e, {
      attributeOldValue: !0,
      attributes: !0,
      characterData: !0,
      characterDataOldValue: !0,
      childList: !0,
      subtree: !0,
    }),
    {
      stop: () => {
        (s.disconnect(), o.stop());
      },
      flush: () => {
        o.flush();
      },
    }
  );
}
function Q() {
  return (Q = e(() => {
    (R(), z(), On(), y(), Oe(), C(), i());
  }))();
}
function An() {
  return (An = e(() => {
    (J(), un(), Y(), gn(), vn(), X(), Z(), Q());
  }))();
}
var jn;
function Mn() {
  return (Mn = e(() => {
    (Y(),
      Z(),
      Q(),
      An(),
      (jn = (e, t) => {
        let n = new Map();
        return {
          addShadowRoot: (r, i) => {
            if (n.has(r)) return;
            let a = kn(r, e, t, i),
              o = Tn(r, e, i),
              s = dn(r, e, i);
            n.set(r, {
              flush: () => a.flush(),
              stop: () => {
                (a.stop(), o.stop(), s.stop());
              },
            });
          },
          removeShadowRoot: (e) => {
            let t = n.get(e);
            t && (t.stop(), n.delete(e));
          },
          stop: () => {
            n.forEach(({ stop: e }) => e());
          },
          flush: () => {
            n.forEach(({ flush: e }) => e());
          },
        };
      }));
  }))();
}
function Nn(e) {
  let { emitRecord: t, emitStats: n, configuration: r, lifeCycle: i } = e;
  if (!t || !n) throw Error(`emit functions are required`);
  let a = (n) => {
      (t(n), ce(`record`, { record: n }));
      let r = e.viewHistory.findView();
      Ge(r.id);
    },
    o = jn(a, n),
    s = en(r, nn(), o),
    { stop: c } = Gt(i, a, n, l, s);
  function l() {
    (o.flush(), u.flush());
  }
  let u = kn(document, a, n, s),
    d = [
      u,
      an(a, s),
      cn(a, s),
      dn(document, a, s),
      pn(a),
      Tn(document, a, s),
      _n(a, s),
      yn(a, s),
      Sn(a),
      mn(a),
      wn(i, a, l),
    ];
  return {
    stop: () => {
      (o.stop(), d.forEach((e) => e.stop()), c());
    },
    flushMutations: l,
    shadowRootsController: o,
  };
}
function Pn() {
  return (Pn = e(() => {
    (U(),
      tn(),
      Ue(),
      J(),
      un(),
      Y(),
      gn(),
      vn(),
      xn(),
      Cn(),
      X(),
      Z(),
      Q(),
      An(),
      Mn(),
      ze());
  }))();
}
function Fn() {
  return (Fn = e(() => {
    (I(), z(), U(), y());
  }))();
}
function In() {
  return (In = e(() => {
    (z(), Fn(), Pn());
  }))();
}
function Ln(e, t, n, r) {
  let i = new FormData();
  i.append(
    `segment`,
    new Blob([e], { type: `application/octet-stream` }),
    `${t.session.id}-${t.start}`,
  );
  let a = { raw_segment_size: r, compressed_segment_size: e.byteLength, ...t },
    o = JSON.stringify(a);
  return (
    i.append(`event`, new Blob([o], { type: `application/json` })),
    {
      data: i,
      bytesCount: e.byteLength,
      cssText: n.cssText,
      isFullSnapshot: t.index_in_view === 0,
      rawSize: r,
      recordCount: t.records_count,
      serializationDuration: n.serializationDuration,
    }
  );
}
function Rn({ context: e, creationReason: t, encoder: n }) {
  let r = 0,
    i = e.view.id,
    a = {
      start: 1 / 0,
      end: -1 / 0,
      creation_reason: t,
      records_count: 0,
      has_full_snapshot: !1,
      index_in_view: Ve(i),
      source: `browser`,
      ...e,
    },
    o = Xe();
  He(i);
  function s(e, t) {
    ((a.start = Math.min(a.start, e.timestamp)),
      (a.end = Math.max(a.end, e.timestamp)),
      (a.records_count += 1),
      (a.has_full_snapshot ||=
        e.type === w.FullSnapshot ||
        (e.type === w.Change && a.index_in_view === 0)));
    let i = n.isEmpty ? `{"records":[` : `,`;
    n.write(i + JSON.stringify(e), (e) => {
      ((r += e), t(r));
    });
  }
  function c(e) {
    Qe(o, e);
  }
  function l(e) {
    if (n.isEmpty) throw Error(`Empty segment flushed`);
    (n.write(`],${JSON.stringify(a).slice(1)}\n`),
      n.finish((t) => {
        (We(a.view.id, t.rawBytesCount), e(a, o, t));
      }));
  }
  return { addRecord: s, addStats: c, flush: l };
}
function zn() {
  return (zn = e(() => {
    (k(), Ue(), In());
  }))();
}
function Bn(e, t, n, r, i, a) {
  return Vn(e, () => Hn(t.applicationId, n, r), i, a);
}
function Vn(e, t, n, r) {
  let i = { status: 0, nextSegmentCreationReason: `init` },
    { unsubscribe: a } = e.subscribe(s.VIEW_CREATED, () => {
      c(`view_change`);
    }),
    { unsubscribe: o } = e.subscribe(s.PREPARE_URGENT_FLUSH, (e) => {
      c(e);
    });
  function c(e) {
    (i.status === 1 &&
      (i.segment.flush((t, r, i) => {
        let a = Ln(i.output, t, r, i.rawBytesCount);
        Ie(e) ? n.sendOnExit(a) : n.send(a);
      }),
      u(i.expirationTimeoutId)),
      (i =
        e === `stop`
          ? { status: 2 }
          : { status: 0, nextSegmentCreationReason: e }));
  }
  return {
    addRecord: (e) => {
      if (i.status !== 2) {
        if (i.status === 0) {
          let e = t();
          if (!e) return;
          i = {
            status: 1,
            segment: Rn({
              encoder: r,
              context: e,
              creationReason: i.nextSegmentCreationReason,
            }),
            expirationTimeoutId: de(() => {
              c(`segment_duration_limit`);
            }, Un),
          };
        }
        i.segment.addRecord(e, (e) => {
          e > 6e4 && c(`segment_bytes_limit`);
        });
      }
    },
    addStats: (e) => {
      i.status === 1 && i.segment.addStats(e);
    },
    stop: () => {
      (c(`stop`), a(), o());
    },
  };
}
function Hn(e, t, n) {
  let r = t.findTrackedSession(),
    i = n.findView();
  if (r && i)
    return {
      application: { id: e },
      session: { id: r.id },
      view: { id: i.id },
    };
}
var Un;
function $() {
  return ($ = e(() => {
    (zn(), y(), le(), Ee(), i(), (Un = 5 * me));
  }))();
}
function Wn(e, t) {
  if (!e.metricsEnabled) return { stop: n };
  let { unsubscribe: r } = t.subscribe((e) => {
    if (
      e.type === `failure` ||
      e.type === `queue-full` ||
      (e.type === `success` && e.payload.isFullSnapshot)
    ) {
      let t = Gn(e.type, e.bandwidth, e.payload);
      ge(ke.SEGMENT_METRICS_TELEMETRY_NAME, { metrics: t });
    }
  });
  return { stop: r };
}
function Gn(e, t, n) {
  return {
    cssText: { count: n.cssText.count, max: n.cssText.max, sum: n.cssText.sum },
    encoding: { fullSnapshot: `change`, incrementalSnapshot: `change` },
    isFullSnapshot: n.isFullSnapshot,
    ongoingRequests: {
      count: t.ongoingRequestCount,
      totalSize: t.ongoingByteCount,
    },
    recordCount: n.recordCount,
    result: e,
    serializationDuration: {
      count: n.serializationDuration.count,
      max: n.serializationDuration.max,
      sum: n.serializationDuration.sum,
    },
    size: { compressed: n.bytesCount, raw: n.rawSize },
  };
}
function Kn() {
  return (Kn = e(() => {
    (Ae(), C());
  }))();
}
function qn() {
  return (qn = e(() => {
    $();
  }))();
}
function Jn(e) {
  let t = Se();
  return {
    addRecord: (n) => {
      let r = e.findView();
      t.send(`record`, n, r.id);
    },
  };
}
function Yn() {
  return (Yn = e(() => {
    he();
  }))();
}
function Xn(e, t, r, i, a, o, c) {
  let l = [],
    u =
      c ||
      Re(
        [ee(t, `replay`)],
        (t) => {
          (e.notify(s.RAW_ERROR_COLLECTED, {
            error: { message: t, source: se.AGENT, startClocks: ve() },
          }),
            Me(`Error reported to customer`, { "error.message": t }));
        },
        6e4,
      ),
    d,
    f;
  if (we()) (({ addRecord: d } = Jn(i)), (f = n));
  else {
    let n = Bn(e, t, r, i, u, a);
    ((d = n.addRecord), (f = n.addStats), l.push(n.stop));
    let s = Wn(o, u.observable);
    l.push(s.stop);
  }
  let { stop: p } = Nn({
    emitRecord: d,
    emitStats: f,
    configuration: t,
    lifeCycle: e,
    viewHistory: i,
  });
  return (
    l.push(p),
    {
      stop: () => {
        l.forEach((e) => e());
      },
    }
  );
}
function Zn() {
  return (Zn = e(() => {
    (Pn(),
      In(),
      $(),
      Kn(),
      qn(),
      Yn(),
      y(),
      a(),
      Ae(),
      he(),
      Be(),
      C(),
      i(),
      fe());
  }))();
}
Zn();
export { Xn as startRecording };
//# sourceMappingURL=datadogRecorder-1574867c1652.js.map
