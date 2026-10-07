import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n, sfn as r } from "./app-shared-122c56612a72.js";
import { Ir as i, Lr as a } from "./app-initial-69cd8dbddec5.js";
function o(e) {
  let t = (0, s.c)(25),
    {
      animate: n,
      children: r,
      className: i,
      completionFallbackMs: o,
      components: d,
      fadeSegmentDelayMs: f,
      onComplete: p,
    } = e,
    m = o === void 0 ? u : o,
    h = f === void 0 ? 24 : f,
    g = (0, c.useRef)(null),
    _;
  t[0] === p
    ? (_ = t[1])
    : ((_ = () => {
        p?.();
      }),
      (t[0] = p),
      (t[1] = _));
  let v = (0, c.useEffectEvent)(_),
    y = p != null,
    b;
  t[2] !== n || t[3] !== v || t[4] !== m || t[5] !== y
    ? ((b = () => {
        if (!n || !y) return;
        let e = window.setTimeout(() => {
          g.current === e && ((g.current = null), v());
        }, m);
        return (
          (g.current = e),
          () => {
            (window.clearTimeout(e), g.current === e && (g.current = null));
          }
        );
      }),
      (t[2] = n),
      (t[3] = v),
      (t[4] = m),
      (t[5] = y),
      (t[6] = b))
    : (b = t[6]);
  let x;
  (t[7] !== n || t[8] !== r || t[9] !== m || t[10] !== y
    ? ((x = [n, r, m, y]),
      (t[7] = n),
      (t[8] = r),
      (t[9] = m),
      (t[10] = y),
      (t[11] = x))
    : (x = t[11]),
    (0, c.useEffect)(b, x));
  let S;
  t[12] !== n || t[13] !== y || t[14] !== p
    ? ((S = (e) => {
        if (!n || !y || g.current == null || !(e.target instanceof HTMLElement))
          return;
        let t = e.target.style.getPropertyValue(`--fade-delay`);
        if (t === ``) return;
        let r = Number.parseFloat(t);
        Array.from(
          e.currentTarget.querySelectorAll(`[style*="--fade-delay"]`),
        ).some(
          (e) =>
            Number.parseFloat(e.style.getPropertyValue(`--fade-delay`)) > r,
        ) || (window.clearTimeout(g.current), (g.current = null), p());
      }),
      (t[12] = n),
      (t[13] = y),
      (t[14] = p),
      (t[15] = S))
    : (S = t[15]);
  let C;
  t[16] !== n || t[17] !== r || t[18] !== i || t[19] !== d || t[20] !== h
    ? ((C = (0, l.jsx)(a, {
        className: i,
        components: d,
        fadeSegmentDelayMs: h,
        fadeSegmentMaxDelayMs: 800,
        isStreaming: n,
        children: r,
      })),
      (t[16] = n),
      (t[17] = r),
      (t[18] = i),
      (t[19] = d),
      (t[20] = h),
      (t[21] = C))
    : (C = t[21]);
  let w;
  return (
    t[22] !== S || t[23] !== C
      ? ((w = (0, l.jsx)(`div`, { onAnimationEnd: S, children: C })),
        (t[22] = S),
        (t[23] = C),
        (t[24] = w))
      : (w = t[24]),
    w
  );
}
var s, c, l, u;
function d() {
  return (d = e(() => {
    ((s = r()), (c = t()), i(), (l = n()), (u = 2500));
  }))();
}
export { d as n, o as t };
//# sourceMappingURL=streaming-text-c7055d1539b0.js.map
