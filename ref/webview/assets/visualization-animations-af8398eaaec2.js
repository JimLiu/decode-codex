import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t, eln as n } from "./app-shared-122c56612a72.js";
var r, i, a, o, s, c, l, u, d, f, p, m, h, g;
function _() {
  return (_ = e(() => {
    ((r = t()),
      (i = n()),
      (a = `__OAI_LEARNING_BLOCK_CHROMATIC_DISABLE_VISUALIZATION_ANIMATIONS__`),
      (o = 1831565813),
      (s = `(prefers-reduced-motion: reduce)`),
      (c = () => globalThis[a] === !0),
      (l = () => !c()),
      (u = () =>
        typeof document > `u` || document.visibilityState !== `hidden`),
      (d = ({ enabled: e = !0 } = {}) => {
        let t = (0, r.useRef)(null),
          n = l(),
          [i, a] = (0, r.useState)(!0),
          [o, c] = (0, r.useState)(!0),
          [d, f] = (0, r.useState)(!1);
        return (
          (0, r.useEffect)(() => {
            if (!e) return;
            let n = t.current;
            if (n == null || typeof IntersectionObserver > `u`) return;
            let r = new IntersectionObserver(([e]) => {
              a(e?.isIntersecting ?? !0);
            });
            return (r.observe(n), () => r.disconnect());
          }, [e]),
          (0, r.useEffect)(() => {
            if (!e || typeof document > `u`) return;
            let t = () => c(u());
            return (
              t(),
              document.addEventListener(`visibilitychange`, t),
              () => document.removeEventListener(`visibilitychange`, t)
            );
          }, [e]),
          (0, r.useEffect)(() => {
            if (
              !e ||
              typeof window > `u` ||
              typeof window.matchMedia != `function`
            )
              return;
            let t = window.matchMedia(s),
              n = () => f(t.matches);
            return (
              n(),
              t.addEventListener(`change`, n),
              () => t.removeEventListener(`change`, n)
            );
          }, [e]),
          { animationTargetRef: t, animationsEnabled: e && n && i && o && !d }
        );
      }),
      (f = (e) => (l() ? (0, i.jsx)(`animate`, { ...e }) : null)),
      (p = (e) => {
        let t = 2166136261;
        for (let n = 0; n < e.length; n += 1)
          ((t ^= e.charCodeAt(n)), (t = Math.imul(t, 16777619)));
        return t >>> 0;
      }),
      (m = (e) => {
        let t = e || o;
        return () => {
          t = (t + o) >>> 0;
          let e = Math.imul(t ^ (t >>> 15), t | 1);
          return (
            (e ^= e + Math.imul(e ^ (e >>> 7), e | 61)),
            ((e ^ (e >>> 14)) >>> 0) / 4294967296
          );
        };
      }),
      (h = (e) => {
        let t = m(p(e));
        return () => t();
      }),
      (g = (e) => {
        let t = l();
        return (0, r.useMemo)(() => (t ? () => Math.random() : h(e)), [t, e]);
      }));
  }))();
}
export { g as a, l as i, _ as n, d as r, f as t };
//# sourceMappingURL=visualization-animations-af8398eaaec2.js.map
