import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Bwt as t,
  Gwt as n,
  Hwt as r,
  Kwt as i,
  Uwt as a,
  Vwt as o,
  Wwt as s,
} from "./app-shared-122c56612a72.js";
function c(
  e,
  {
    assetUrl: t,
    dataTestId: n = `browser-agent-cursor`,
    glowColor: r,
    onArrived: i,
  },
) {
  let a = l(e, t, n, r),
    o = null,
    c = F(),
    f = null,
    p = null,
    m = null,
    h = null,
    g = null,
    _ = null,
    v = !1,
    y = !1,
    x = () => {
      m != null && p != null && g !== p && ((g = p), i?.(m));
    },
    S = () => {
      o != null ||
        f == null ||
        y ||
        (o = pe((e) => {
          o = null;
          let t = f;
          if (t == null) return;
          let n = v ? G : Math.max(G, (e - c) / 1e3);
          ((v = !1), (c = e));
          let r = ee(t, n, e);
          (b(a, t), r && x(), te(t) && S());
        }));
    };
  return {
    destroy: () => {
      ((y = !0), o != null && (me(o), (o = null)), a.layer.remove());
    },
    setState: (e) => {
      let t = e.turnKey ?? ``,
        n = e.cursor != null,
        r = ne({
          cursorX: e.cursor?.x,
          cursorY: e.cursor?.y,
          viewportHeight: e.viewportSize.height,
          viewportWidth: e.viewportSize.width,
        }),
        i = e.isVisible !== !1 && e.cursor?.visible !== !1,
        o = e.cursor?.animateMovement !== !1,
        c = i && !n;
      if (
        ((m = e.cursor?.moveSequence ?? null),
        (p = m == null ? null : `${t}:${m}`),
        (f ??= u(r, i)),
        (f.visibilitySpring.target = +!!i),
        c &&
          h !== t &&
          ((h = t), A(f.visibilitySpring, 1), (f.thinkStartedAt = F())),
        !n)
      ) {
        (T(f, r), b(a, f), S());
        return;
      }
      let l =
        e.cursor?.moveSequence != null &&
        i &&
        f.visibilitySpring.value <= 0.001 &&
        _ !== t;
      f.thinkStartedAt = null;
      let ee = s(f.point, r);
      if (!o || l || ee < 0.5) {
        (l && ((_ = t), A(f.visibilitySpring, 1)),
          T(f, r),
          o ||
            ((f.stretchSpring.force = 0),
            (f.stretchSpring.value = 1),
            (f.stretchSpring.velocity = 0)),
          b(a, f),
          x(),
          S());
        return;
      }
      (d(f, r, e.viewportSize), (v = !0), b(a, f), S());
    },
  };
}
function l(e, t, n, r) {
  let i = document.createElement(`div`);
  (i.setAttribute(`aria-hidden`, `true`),
    (i.style.inset = `0`),
    (i.style.overflow = `hidden`),
    (i.style.pointerEvents = `none`),
    (i.style.position = `absolute`),
    (i.style.zIndex = `20`));
  let a = document.createElement(`div`);
  ((a.dataset.testid = n),
    (a.style.height = `${I}px`),
    (a.style.left = `0`),
    (a.style.position = `absolute`),
    (a.style.top = `0`),
    (a.style.transformOrigin = `${L}px ${L}px`),
    (a.style.willChange = `transform`),
    (a.style.width = `${I}px`));
  let o = document.createElement(`div`);
  o.style.transform = `translate3d(${B}px, ${V}px, 0)`;
  let s = document.createElement(`img`);
  return (
    (s.alt = ``),
    (s.dataset.browserAgentCursorAsset = ``),
    (s.dataset.testid = `${n}-asset`),
    (s.draggable = !1),
    (s.height = z),
    (s.src = t),
    (s.style.display = `block`),
    s.style.setProperty(U, r),
    (s.style.filter = W),
    (s.style.transform = `rotate(${H}deg) scale(1)`),
    (s.style.transformOrigin = `0 0`),
    (s.width = R),
    o.appendChild(s),
    a.appendChild(o),
    i.appendChild(a),
    e.appendChild(i),
    { cursor: a, layer: i }
  );
}
function u(e, t) {
  let n = +!!t,
    r = N(-44);
  return {
    motion: null,
    point: e,
    positionXSpring: k(e.x, e.x, X),
    positionYSpring: k(e.y, e.y, X),
    rotation: r,
    rotationSpring: k(r, r, Z),
    scootAxisRotation: 0,
    scootAxisSpring: k(0, 0, Z),
    scootRotationSpring: k(0, 0, je),
    scootStretchSpring: k(1, 1, Me),
    stretchSpring: k(1, 1, Oe),
    thinkStartedAt: null,
    visibilitySpring: k(n, n, ke),
  };
}
function d(e, t, n) {
  e.thinkStartedAt = null;
  let i = { x: e.point.x, y: e.point.y };
  if (s(i, t) <= we) {
    f(e, i, t);
    return;
  }
  let a = o({ bounds: n, end: t, start: i }),
    c = r(a);
  (C(e, oe(c.response), c.dampingFraction),
    (e.motion = { mode: `bezier`, path: a, progressSpring: k(0, 1, c) }));
}
function f(e, t, n) {
  let r = p(t, n);
  (C(e, X.response, X.dampingFraction),
    (e.positionXSpring.target = n.x),
    (e.positionYSpring.target = n.y),
    D(e.rotationSpring, N(-44)),
    D(e.scootAxisSpring, r.axisRotation),
    (e.motion = {
      axisRotation: r.axisRotation,
      end: n,
      mode: `scoot`,
      progressSpring: k(0, 1, Ae),
      rotationTarget: r.rotationTarget,
      start: t,
    }));
}
function p(e, t) {
  let n = ue({ x: t.x - e.x, y: t.y - e.y });
  return { axisRotation: m(n), rotationTarget: h(n) };
}
function m(e) {
  return s({ x: 0, y: 0 }, e) < 0.001
    ? 0
    : Math.atan2(e.y, e.x) * (180 / Math.PI);
}
function h(e) {
  return t(e.x * 0.75 + -e.y * 0.62, -1, 1) * Te;
}
function ee(e, t, n) {
  let r = g(e, t, n);
  return (
    j(e.visibilitySpring, t),
    j(e.stretchSpring, t),
    j(e.scootStretchSpring, t),
    j(e.scootRotationSpring, t),
    r
  );
}
function g(e, t, n) {
  if (e.motion == null)
    return (
      (e.stretchSpring.target = 1),
      (e.scootStretchSpring.target = 1),
      (e.scootRotationSpring.target = 0),
      !1
    );
  let r = Math.max(0, t);
  return (
    (e.thinkStartedAt = null),
    e.motion.mode === `scoot` ? v(e, r, n) : _(e, r, n)
  );
}
function _(e, n, r) {
  let o = e.motion;
  if (o?.mode !== `bezier`) return !1;
  ((e.scootStretchSpring.target = 1),
    (e.scootRotationSpring.target = 0),
    j(o.progressSpring, n));
  let s = t(o.progressSpring.value, 0, 1),
    c = i(o.path, s),
    l = a(c.tangent);
  ((e.positionXSpring.target = c.point.x),
    (e.positionYSpring.target = c.point.y),
    D(e.rotationSpring, l),
    D(e.scootAxisSpring, 0));
  let u = se(e, n);
  if (
    ((e.stretchSpring.target = ie(u.speed)),
    s >= 0.999 && Math.abs(o.progressSpring.velocity) < 0.01 && ce(e, c.point))
  ) {
    let t = i(o.path, 1),
      n = a(t.tangent);
    return (
      w(e, t.point),
      A(e.rotationSpring, n),
      (e.rotation = n),
      A(e.scootAxisSpring, 0),
      (e.scootAxisRotation = 0),
      A(e.stretchSpring, 1),
      (e.motion = null),
      (e.thinkStartedAt = r),
      !0
    );
  }
  return !1;
}
function v(e, t, n) {
  let r = e.motion;
  if (r?.mode !== `scoot`) return !1;
  (j(r.progressSpring, t),
    (e.positionXSpring.target = r.end.x),
    (e.positionYSpring.target = r.end.y),
    D(e.scootAxisSpring, r.axisRotation),
    D(e.rotationSpring, N(-44)));
  let i = le(se(e, t).point, r.start, r.end),
    a = Math.sin(Math.min(1, i) * Math.PI);
  return (
    (e.stretchSpring.target = 1),
    (e.scootStretchSpring.target = ae(i)),
    (e.scootRotationSpring.target = r.rotationTarget * a),
    i >= 0.999 && Math.abs(r.progressSpring.velocity) < 0.01 && ce(e, r.end)
      ? (w(e, r.end),
        A(e.rotationSpring, N(-44)),
        (e.rotation = e.rotationSpring.value),
        E(e),
        A(e.stretchSpring, 1),
        (e.motion = null),
        (e.thinkStartedAt = n),
        !0)
      : !1
  );
}
function te(e) {
  return (
    e.motion != null ||
    e.thinkStartedAt != null ||
    !y(e.positionXSpring) ||
    !y(e.positionYSpring) ||
    !y(e.rotationSpring) ||
    !y(e.scootAxisSpring) ||
    !y(e.scootRotationSpring) ||
    !y(e.scootStretchSpring) ||
    !y(e.stretchSpring) ||
    !y(e.visibilitySpring)
  );
}
function y(e) {
  return e.value === e.target && fe(e);
}
function b(e, t) {
  let n = re(t, F());
  x(e.cursor, {
    point: t.point,
    rotation: n,
    scootAxisRotation: t.scootAxisRotation,
    scootRotation: t.scootRotationSpring.value,
    scootStretch: t.scootStretchSpring.value,
    stretch: t.stretchSpring.value,
    visibility: t.visibilitySpring.value,
  });
}
function x(e, t) {
  let n = S(t);
  ((e.style.transform = n.transform),
    (e.style.opacity = `${n.opacity}`),
    (e.style.filter = n.filter));
}
function S({
  point: e,
  rotation: n,
  scootAxisRotation: r,
  scootRotation: i,
  scootStretch: a,
  stretch: o,
  visibility: s,
}) {
  let c = t(s, 0, 1),
    l = M(ge, 1, c),
    u = M(he, 0, c),
    d = t(a, q, 1),
    f = [`translate3d(${P(e.x - L)}px, ${P(e.y - L)}px, 0)`];
  return (
    (Math.abs(O(0, r)) > 0.001 || Math.abs(d - 1) > 0.001) &&
      f.push(`rotate(${P(r)}deg)`, `scale(1, ${P(d)})`, `rotate(${P(-r)}deg)`),
    f.push(`rotate(${P(N(n + i))}deg)`, `scale(${P(o * l)}, ${P(l)})`),
    { filter: `blur(${P(u)}px)`, opacity: P(c), transform: f.join(` `) }
  );
}
function ne({ cursorX: e, cursorY: n, viewportHeight: r, viewportWidth: i }) {
  return {
    x: t(e ?? Math.round(i * xe), 0, i),
    y: t(n ?? Math.round(r * Se), 0, r),
  };
}
function re(e, t) {
  if (e.thinkStartedAt == null) return e.rotation;
  let n = (t - e.thinkStartedAt) / 1e3 - _e;
  if (n < 0) return e.rotation;
  let r = Math.min(1, n / ve),
    i = Math.sin(r * Math.PI),
    a = Math.sin((n / ye) * Math.PI * 2) * i;
  return r >= 1 ? ((e.thinkStartedAt = null), e.rotation) : e.rotation + a * be;
}
function ie(e) {
  return t(1 - e / 5500, 0.65, 1);
}
function ae(e) {
  let n = Math.sin(t(e, 0, 1) * Math.PI);
  return M(1, M(1, q, n), Ee);
}
function oe(e) {
  return t(e * 0.18, 0.035, 0.12);
}
function C(e, t, n) {
  ((e.positionXSpring.response = t),
    (e.positionYSpring.response = t),
    (e.positionXSpring.dampingFraction = n),
    (e.positionYSpring.dampingFraction = n));
}
function se(e, t) {
  let n = e.point;
  (j(e.positionXSpring, t),
    j(e.positionYSpring, t),
    j(e.rotationSpring, t),
    j(e.scootAxisSpring, t));
  let r = { x: e.positionXSpring.value, y: e.positionYSpring.value },
    i = s(n, r) / Math.max(t, 1 / 240);
  return (
    (e.point = r),
    (e.rotation = e.rotationSpring.value),
    (e.scootAxisRotation = e.scootAxisSpring.value),
    { point: r, speed: i }
  );
}
function ce(e, t) {
  return (
    s(e.point, t) <= Ce &&
    Math.abs(e.positionXSpring.velocity) <= K &&
    Math.abs(e.positionYSpring.velocity) <= K
  );
}
function w(e, t) {
  ((e.point = t), A(e.positionXSpring, t.x), A(e.positionYSpring, t.y));
}
function T(e, t) {
  ((e.motion = null),
    w(e, t),
    A(e.rotationSpring, N(-44)),
    (e.rotation = e.rotationSpring.value),
    E(e),
    A(e.stretchSpring, 1));
}
function E(e) {
  (A(e.scootAxisSpring, 0),
    A(e.scootRotationSpring, 0),
    A(e.scootStretchSpring, 1),
    (e.scootAxisRotation = 0));
}
function le(e, n, r) {
  let i = { x: r.x - n.x, y: r.y - n.y },
    a = i.x * i.x + i.y * i.y;
  if (a < 0.001) return 1;
  let o = ((e.x - n.x) * i.x + (e.y - n.y) * i.y) / a;
  return t(o, 0, 1);
}
function D(e, t) {
  e.target = e.value + O(e.value, t);
}
function O(e, t) {
  let n = t - e;
  for (; n > 180; ) n -= 360;
  for (; n < -180; ) n += 360;
  return n;
}
function ue(e) {
  let t = Math.sqrt(e.x * e.x + e.y * e.y);
  return t < 0.001 ? { x: 1, y: 0 } : { x: e.x / t, y: e.y / t };
}
function k(e, t, n) {
  return {
    dampingFraction: n.dampingFraction,
    force: 0,
    response: n.response,
    simulationTime: 0,
    scriptTime: 0,
    target: t,
    value: e,
    velocity: 0,
  };
}
function A(e, t) {
  ((e.force = 0),
    (e.simulationTime = 0),
    (e.scriptTime = 0),
    (e.target = t),
    (e.value = t),
    (e.velocity = 0));
}
function j(e, t) {
  let n = Math.max(0.001, e.response),
    r = 1 / (2 * J ** 2),
    i = Math.min((Math.PI * 2) ** 2 / n ** 2, r),
    a = Math.sqrt(i) * 2 * e.dampingFraction;
  for (
    e.scriptTime += Math.max(0, t),
      e.scriptTime - e.simulationTime > De &&
        (e.simulationTime = e.scriptTime - G);
    e.simulationTime < e.scriptTime;

  )
    (de(e, i, a), (e.simulationTime += J));
  fe(e) && (e.value = e.target);
}
function de(e, t, n) {
  let r = J / 2,
    i = e.velocity + e.force * r;
  ((e.value += i * J),
    (e.force = i * -n + (e.target - e.value) * t),
    (e.velocity = i + e.force * r));
}
function fe(e) {
  if (Math.max(e.velocity * e.velocity, e.force * e.force) > Y * Y) return !1;
  let t = e.target * 0.01,
    n = e.target - e.value;
  return t === 0 || n * n <= t * t;
}
function M(e, t, n) {
  return e + (t - e) * n;
}
function N(e) {
  let t = e % 360;
  return t < 0 ? t + 360 : t;
}
function P(e) {
  return Math.round(e * 1e3) / 1e3;
}
function F() {
  return typeof performance > `u` ? Date.now() : performance.now();
}
function pe(e) {
  return typeof window < `u` && window.requestAnimationFrame != null
    ? window.requestAnimationFrame(e)
    : typeof window < `u`
      ? window.setTimeout(() => e(F()), G * 1e3)
      : (e(F()), 0);
}
function me(e) {
  if (typeof window < `u` && window.cancelAnimationFrame != null) {
    window.cancelAnimationFrame(e);
    return;
  }
  typeof window < `u` && window.clearTimeout(e);
}
var I,
  L,
  R,
  z,
  B,
  V,
  H,
  U,
  W,
  he,
  ge,
  _e,
  ve,
  ye,
  be,
  xe,
  Se,
  G,
  Ce,
  K,
  we,
  Te,
  Ee,
  q,
  J,
  De,
  Y,
  Oe,
  ke,
  Ae,
  X,
  Z,
  je,
  Me;
function Q() {
  return (Q = e(() => {
    (n(),
      (I = 24),
      (L = I / 2),
      (R = 23),
      (z = 24),
      (B = 12),
      (V = -2.5),
      (H = 44),
      (U = `--browser-agent-cursor-glow-color`),
      (W = `drop-shadow(0 0 6px color-mix(in srgb, var(${U}) 90%, transparent)) drop-shadow(0 0 15px color-mix(in srgb, var(${U}) 48%, transparent))`),
      (he = 5),
      (ge = 0.4),
      (_e = 0),
      (ve = 1.41),
      (ye = 0.66),
      (be = 12.5),
      (xe = 0.58),
      (Se = 0.55),
      (G = 1 / 60),
      (Ce = 0.85),
      (K = 12),
      (we = 196),
      (Te = 70),
      (Ee = 0.15),
      (q = 0),
      (J = 1 / 240),
      (De = 1),
      (Y = 0.06),
      (Oe = { dampingFraction: 0.85, response: 0.2 }),
      (ke = { dampingFraction: 0.86, response: 0.42 }),
      (Ae = { dampingFraction: 0.94, response: 0.19 }),
      (X = { dampingFraction: 0.9, response: 0.19 }),
      (Z = { dampingFraction: 0.9, response: 0.12 }),
      (je = { dampingFraction: 0.82, response: 0.055 }),
      (Me = { dampingFraction: 0.86, response: 0.12 }));
  }))();
}
function Ne() {
  return (Ne = e(() => {
    Q();
  }))();
}
var Pe;
function $() {
  return ($ = e(() => {
    Pe = `data:image/png;base64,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`;
  }))();
}
export { c as a, Q as i, $ as n, Ne as r, Pe as t };
//# sourceMappingURL=cursor-chat-11169de4ee05.js.map
