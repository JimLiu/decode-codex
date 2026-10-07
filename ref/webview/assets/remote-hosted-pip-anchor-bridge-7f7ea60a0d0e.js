import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t({
  homeSurfaceRect: e,
  hostId: t,
  hostRect: i,
  isCodexHomeAvailable: a,
  obstacleRects: o,
}) {
  let s = o.map((e) => l(i, e)),
    c = a && e != null ? r(i, e) : null;
  return {
    anchorRect: i,
    anchors: D.map((e) => n(e, i, s, e === `top-right` ? c : null)),
    animated: !1,
    hostId: t,
    homeSurfaceWidth: e?.width ?? null,
    isCodexHomeAvailable: a,
    interactionPassthroughRect: null,
    presentationScope: `thread`,
  };
}
function n(e, t, n, r) {
  if (r != null) return { alignment: e, point: u(e, t, r) };
  let o = d(i(e, t), t),
    s = o;
  for (let r = 0; r < C; r += 1) {
    let r = c(s, n);
    if (r == null) break;
    s = a({
      alignment: e,
      hostRect: t,
      obstacle: r,
      obstacles: n,
      rect: s,
      sourceRect: o,
    });
  }
  return { alignment: e, point: u(e, t, s) };
}
function r(e, t) {
  let n = t.x - e.x + t.width,
    r = t.y - e.y;
  return f(n - S.width, r, S);
}
function i(e, t) {
  switch (e) {
    case `top-left`:
      return f(b, b, S);
    case `top-right`:
      return f(t.width - S.width - b, b, S);
    case `bottom-left`:
      return f(b, t.height - S.height - b, S);
    case `bottom-right`:
      return f(t.width - S.width - b, t.height - S.height - b, S);
  }
}
function a({
  alignment: e,
  hostRect: t,
  obstacle: n,
  obstacles: r,
  rect: i,
  sourceRect: a,
}) {
  let c = o(e, i, n).map((e) => ({ priority: e.priority, rect: d(e.rect, t) })),
    l = c[0],
    u = l == null ? 1 / 0 : s(l, r, a);
  for (let e of c.slice(1)) {
    let t = s(e, r, a);
    t < u && ((l = e), (u = t));
  }
  return l?.rect ?? i;
}
function o(e, t, n) {
  let r = f(t.left, n.bottom, t),
    i = f(t.left, n.top - t.height, t),
    a = f(n.right, t.top, t),
    o = f(n.left - t.width, t.top, t);
  switch (e) {
    case `top-left`:
      return [
        { priority: 0, rect: r },
        { priority: 1, rect: a },
        { priority: 2, rect: o },
        { priority: 3, rect: i },
      ];
    case `top-right`:
      return [
        { priority: 0, rect: r },
        { priority: 1, rect: o },
        { priority: 2, rect: a },
        { priority: 3, rect: i },
      ];
    case `bottom-left`:
      return [
        { priority: 0, rect: i },
        { priority: 1, rect: a },
        { priority: 2, rect: o },
        { priority: 3, rect: r },
      ];
    case `bottom-right`:
      return [
        { priority: 0, rect: i },
        { priority: 1, rect: o },
        { priority: 2, rect: a },
        { priority: 3, rect: r },
      ];
  }
}
function s(e, t, n) {
  let r = t.reduce((t, n) => t + m(e.rect, n), 0);
  return (
    (r > 0 ? w : 0) +
    r * T +
    e.priority * E +
    (e.rect.left - n.left) ** 2 +
    (e.rect.top - n.top) ** 2
  );
}
function c(e, t) {
  for (let n of t) if (m(e, n) > 0) return n;
  return null;
}
function l(e, t) {
  return p({
    bottom: t.y - e.y + t.height + x,
    left: t.x - e.x - x,
    right: t.x - e.x + t.width + x,
    top: t.y - e.y - x,
  });
}
function u(e, t, n) {
  switch (e) {
    case `top-left`:
      return { x: t.x + n.left, y: t.y + n.top };
    case `top-right`:
      return { x: t.x + n.right, y: t.y + n.top };
    case `bottom-left`:
      return { x: t.x + n.left, y: t.y + n.bottom };
    case `bottom-right`:
      return { x: t.x + n.right, y: t.y + n.bottom };
  }
}
function d(e, t) {
  return f(
    h(e.left, b, Math.max(b, t.width - e.width - b)),
    h(e.top, b, Math.max(b, t.height - e.height - b)),
    e,
  );
}
function f(e, t, n) {
  return {
    bottom: t + n.height,
    height: n.height,
    left: e,
    right: e + n.width,
    top: t,
    width: n.width,
  };
}
function p({ bottom: e, left: t, right: n, top: r }) {
  return { bottom: e, height: e - r, left: t, right: n, top: r, width: n - t };
}
function m(e, t) {
  let n = Math.min(e.right, t.right) - Math.max(e.left, t.left),
    r = Math.min(e.bottom, t.bottom) - Math.max(e.top, t.top);
  return n <= 0 || r <= 0 ? 0 : n * r;
}
function h(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var g, _, v, y, b, x, S, C, w, T, E, D;
function O() {
  return (O = e(() => {
    ((g = `codex-main-thread`),
      (_ = `data-pip-anchor-host`),
      (v = `data-pip-home-surface`),
      (y = `data-pip-obstacle`),
      (b = 24),
      (x = 12),
      (S = { height: 250, width: 250 }),
      (C = 6),
      (w = 1e9),
      (T = 1e4),
      (E = 1e6),
      (D = [`top-left`, `top-right`, `bottom-left`, `bottom-right`]));
  }))();
}
function k(e) {
  let n = window.electronBridge?.sendMessageFromView;
  if (n == null || document.body == null)
    return { setCodexHomeAvailable() {}, stop() {} };
  let r = n,
    i = Number.isFinite(e) && e > 0 ? e : 1,
    a = null,
    o = !1,
    s = null,
    c = null,
    l = new ResizeObserver(m),
    u = new MutationObserver((e) => {
      e.some(M) && (b(), m());
    }),
    d = new MutationObserver(m);
  function f(e) {
    let t = j(e);
    if (t === c) return;
    let n = s?.anchorRect != null && e.anchorRect != null,
      i = { ...e, animated: n };
    ((s = i),
      (c = t),
      r({ layout: i, type: `remote-hosted-pip-host-layout-changed` }));
  }
  function p() {
    f({
      anchors: null,
      anchorRect: null,
      animated: !1,
      hostId: g,
      homeSurfaceWidth: null,
      isCodexHomeAvailable: !1,
      interactionPassthroughRect: null,
      presentationScope: `thread`,
    });
  }
  function m() {
    a ??= window.requestAnimationFrame(() => {
      ((a = null), h());
    });
  }
  function h() {
    let e = null;
    for (let t of document.querySelectorAll(P))
      if (((e = A(t)), e != null)) break;
    if (e == null) {
      p();
      return;
    }
    let n = [];
    for (let e of document.querySelectorAll(I)) {
      let t = A(e);
      t != null && n.push(t);
    }
    let r = null;
    for (let e of document.querySelectorAll(F))
      if (((r = A(e, !0)), r != null)) {
        r.width = e.offsetWidth * i;
        break;
      }
    f(
      t({
        homeSurfaceRect: r,
        hostId: g,
        hostRect: e,
        isCodexHomeAvailable: o,
        obstacleRects: n,
      }),
    );
  }
  function b() {
    (l.disconnect(), d.disconnect());
    for (let e of document.querySelectorAll(L))
      (l.observe(e),
        d.observe(e, {
          attributeFilter: [`class`, `hidden`, `style`],
          attributes: !0,
        }));
  }
  return (
    u.observe(document.body, {
      attributeFilter: [_, v, y],
      attributes: !0,
      childList: !0,
      subtree: !0,
    }),
    window.addEventListener(`resize`, m),
    document.addEventListener(`scroll`, m, !0),
    b(),
    m(),
    {
      setCodexHomeAvailable(e) {
        o !== e && ((o = e), m());
      },
      stop() {
        (a != null && window.cancelAnimationFrame(a),
          l.disconnect(),
          u.disconnect(),
          d.disconnect(),
          window.removeEventListener(`resize`, m),
          document.removeEventListener(`scroll`, m, !0),
          p());
      },
    }
  );
}
function A(e, t = !1) {
  if (e.hidden || window.getComputedStyle(e).visibility === `hidden`)
    return null;
  let n = e.getBoundingClientRect();
  return n.width <= 0 || (!t && n.height <= 0)
    ? null
    : { height: n.height, width: n.width, x: n.left, y: n.top };
}
function j(e) {
  return JSON.stringify({
    anchors: e.anchors,
    anchorRect: e.anchorRect,
    hostId: e.hostId,
    homeSurfaceWidth: e.homeSurfaceWidth,
    isCodexHomeAvailable: e.isCodexHomeAvailable,
    presentationScope: e.presentationScope,
  });
}
function M(e) {
  if (e.type === `attributes`) return !0;
  for (let t of e.addedNodes) if (N(t)) return !0;
  for (let t of e.removedNodes) if (N(t)) return !0;
  return !1;
}
function N(e) {
  return (
    e instanceof HTMLElement && (e.matches(L) || e.querySelector(L) != null)
  );
}
var P, F, I, L;
function R() {
  return (R = e(() => {
    (O(),
      (P = `[${_}="${g}"]`),
      (F = `[${v}]`),
      (I = `[${y}]`),
      (L = `${P},${F},${I}`));
  }))();
}
export { O as i, k as n, g as r, R as t };
//# sourceMappingURL=remote-hosted-pip-anchor-bridge-7f7ea60a0d0e.js.map
