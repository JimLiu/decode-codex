import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  W7t as r,
  f7t as i,
} from "./app-shared-122c56612a72.js";
import { K5 as a, q5 as o } from "./app-initial-69cd8dbddec5.js";
function s(
  e,
  {
    activeDirection: t,
    enabled: n,
    event: r,
    executionStatus: i,
    mapping: o,
    previousActiveDirection: s,
  },
) {
  if (!n) return l(e);
  if (r.distance < m) return e.visible ? { ...e, event: r } : e;
  let c = a(r, m);
  if (c == null) return e;
  let u = o[c];
  return t === c && s !== c
    ? {
        action: u,
        direction: c,
        event: r,
        status: u == null ? `unassigned` : (i ?? `unavailable`),
        visible: !0,
      }
    : {
        action: u,
        direction: c,
        event: r,
        status:
          e.visible &&
          e.direction === c &&
          t === c &&
          s === c &&
          e.status !== `tracking`
            ? e.status
            : `tracking`,
        visible: !0,
      };
}
function c(e, t, n) {
  return {
    action: null,
    direction: a(t, m) ?? e.direction,
    event: t,
    gameActivationProgress: Math.min(Math.max(n, 0), 1),
    status: `game-gesture`,
    visible: !0,
  };
}
function l(e) {
  return e.visible ? { ...e, visible: !1 } : e;
}
function u(e, t) {
  let n = s(e.get(g), t);
  return (e.set(g, n), n);
}
function d(e, t, n) {
  e.set(g, c(e.get(g), t, n));
}
function f(e) {
  e.set(g, l);
}
function p(e) {
  e.set(g, h);
}
var m, h, g;
function _() {
  return (_ = e(() => {
    (i(),
      o(),
      n(),
      (m = 0.1),
      (h = {
        action: null,
        direction: `right`,
        event: { angle: 0, distance: 0 },
        status: `tracking`,
        visible: !1,
      }),
      (g = r(t, h)));
  }))();
}
export { u as a, p as i, f as n, d as o, _ as r, g as t };
//# sourceMappingURL=codex-micro-joystick-feedback-ebd6e9b85dcc.js.map
