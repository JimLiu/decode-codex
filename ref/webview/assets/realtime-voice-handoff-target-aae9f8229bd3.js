import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  cfn as n,
  dE as r,
  eln as i,
  pE as a,
  sfn as o,
  zT as s,
} from "./app-shared-122c56612a72.js";
import { X_ as c, Y_ as l, Z_ as u } from "./app-initial-69cd8dbddec5.js";
function d(e) {
  let n = (0, m.c)(13),
    {
      children: r,
      className: i,
      handoff: o,
      presentationAnchorRef: s,
      style: c,
      surface: l,
      usesFadeTransition: u,
    } = e,
    d = u !== void 0 && u,
    p = a(),
    _ = t(),
    v = (0, h.useRef)(null),
    y = (0, h.useRef)(null),
    b;
  n[0] !== o ||
  n[1] !== s ||
  n[2] !== _ ||
  n[3] !== l ||
  n[4] !== d ||
  n[5] !== p
    ? ((b = (e) => {
        if ((s?.(e), v.current?.cancel(), (v.current = null), o == null)) {
          y.current = null;
          return;
        }
        e != null &&
          y.current !== o.sequence &&
          ((y.current = o.sequence), (v.current = f(e, o, l, d, p, _)));
      }),
      (n[0] = o),
      (n[1] = s),
      (n[2] = _),
      (n[3] = l),
      (n[4] = d),
      (n[5] = p),
      (n[6] = b))
    : (b = n[6]);
  let x = b,
    S;
  return (
    n[7] !== r || n[8] !== i || n[9] !== c || n[10] !== l || n[11] !== x
      ? ((S = (0, g.jsx)(`div`, {
          ref: x,
          className: i,
          "data-realtime-voice-handoff-target": l,
          style: c,
          children: r,
        })),
        (n[7] = r),
        (n[8] = i),
        (n[9] = c),
        (n[10] = l),
        (n[11] = x),
        (n[12] = S))
      : (S = n[12]),
    S
  );
}
function f(e, t, n, r, i, a) {
  if (typeof e.animate != `function` || a) return null;
  if (r)
    return e.animate([{ opacity: 0 }, { opacity: 1 }], {
      duration: 200,
      easing: _,
      fill: `backwards`,
    });
  if (n === `global-overlay` && t.from === `main-thread`)
    return e.animate([{ opacity: 0.96 }, { opacity: 1 }], {
      duration: 90,
      easing: _,
      fill: `backwards`,
    });
  let o = u(e.getBoundingClientRect(), {
      screenX: window.screenX,
      screenY: window.screenY,
    }),
    s =
      t.origin == null
        ? p(t.from)
        : l(t.origin, o, i, n === `main-thread` ? 300 : 180);
  if (n === `main-thread` && Math.hypot(s.x, s.y) < 4)
    return e.animate(
      [
        { filter: `blur(1.5px)`, opacity: 0.96 },
        { filter: `blur(0px)`, opacity: 1 },
      ],
      { duration: 120, easing: _, fill: `backwards` },
    );
  let d = n === `main-thread` ? 0.86 : 0.82;
  t.origin != null &&
    o.width !== 0 &&
    (d = Math.min(1.12, Math.max(0.82, t.origin.width / o.width)));
  let f =
      t.velocity == null
        ? { x: 0, y: 0 }
        : c(t.velocity, i, n === `main-thread` ? 56 : 48),
    m = Math.min(3, Math.max(-3, s.x / 40)),
    h = { x: s.x * 0.3 + f.x, y: s.y * 0.3 + f.y };
  return e.animate(
    [
      {
        opacity: n === `main-thread` ? 0.88 : 0.82,
        transform: `translate3d(${s.x}px, ${s.y}px, 0) scale(${d}) rotate(${m}deg)`,
      },
      {
        opacity: 1,
        transform: `translate3d(${h.x}px, ${h.y}px, 0) scale(1.045) rotate(${m * -0.35}deg)`,
        offset: 0.46,
      },
      {
        opacity: 1,
        transform: `translate3d(${h.y * -0.045}px, ${h.x * 0.045 - 2}px, 0) scale(1.018) rotate(0deg)`,
        offset: 0.8,
      },
      { opacity: 1, transform: `translate3d(0, 0, 0) scale(1) rotate(0deg)` },
    ],
    {
      delay: n === `global-overlay` ? 24 : 0,
      duration: n === `main-thread` ? 300 : 280,
      easing: _,
      fill: `backwards`,
    },
  );
}
function p(e) {
  switch (e) {
    case `in-window`:
      return { x: 0, y: 0 };
    case `global-overlay`:
      return { x: 0, y: -28 };
    case `main-thread`:
      return { x: 0, y: 18 };
  }
}
var m, h, g, _;
function v() {
  return (v = e(() => {
    ((m = o()),
      (h = n()),
      r(),
      s(),
      (g = i()),
      (_ = `cubic-bezier(0.22, 1, 0.36, 1)`));
  }))();
}
export { v as n, d as t };
//# sourceMappingURL=realtime-voice-handoff-target-aae9f8229bd3.js.map
