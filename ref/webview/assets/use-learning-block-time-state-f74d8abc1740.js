import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
import { n, t as r } from "./use-reduced-motion-dfb22ebb9e17.js";
var i, a, o, s, c, l;
function u() {
  return (u = e(() => {
    (r(),
      (i = t()),
      (a = (e, t, n) => Math.min(Math.max(e, t), n)),
      (o = (e, t) => Number((Math.round(e / t) * t).toFixed(6))),
      (s = (e, t) => (Number.isFinite(e) && e > 0 ? e : t)),
      (c = (e) => {
        let [t, n] = (0, i.useState)(
            () =>
              typeof document > `u` || document.visibilityState !== `hidden`,
          ),
          [r, a] = (0, i.useState)(!0);
        return (
          (0, i.useEffect)(() => {
            if (typeof document > `u`) return;
            let e = () => n(document.visibilityState !== `hidden`);
            return (
              document.addEventListener(`visibilitychange`, e),
              () => document.removeEventListener(`visibilitychange`, e)
            );
          }, []),
          (0, i.useEffect)(() => {
            let t = e.current;
            if (!t || typeof IntersectionObserver > `u`) return;
            let n = new IntersectionObserver(([e]) => {
              a(e?.isIntersecting ?? !0);
            });
            return (n.observe(t), () => n.disconnect());
          }, [e]),
          t && r
        );
      }),
      (l = ({
        durationSeconds: e,
        timeStepSeconds: t,
        endPauseSeconds: r = 0,
        enabled: l,
        autoplay: u,
        loop: d = !0,
      }) => {
        let f = n(),
          p = s(t, 0.001),
          m = Math.max(p, s(e, p)),
          h = m + (Number.isFinite(r) && r > 0 ? r : 0),
          g = u && f !== !0,
          _ = l && g ? 0 : m,
          v = (0, i.useRef)(null),
          y = c(v),
          b = (0, i.useRef)(_),
          x = (0, i.useRef)(null),
          S = (0, i.useRef)(null),
          C = (0, i.useRef)(_),
          [w, T] = (0, i.useState)(_),
          [E, D] = (0, i.useState)(l && g),
          O = (0, i.useCallback)(
            (e) => {
              let t = a(e, 0, m),
                n = t >= m ? m : o(t, p);
              return a(n, 0, m);
            },
            [m, p],
          ),
          k = (0, i.useCallback)(
            (e) => {
              let t = O(e);
              C.current !== t && ((C.current = t), T(t));
            },
            [O],
          ),
          A = (0, i.useCallback)(
            (e) => {
              let t = a(e, 0, m);
              ((b.current = t), (x.current = null), k(t));
            },
            [k, m],
          ),
          j = (0, i.useCallback)(() => D(!1), []),
          M = (0, i.useCallback)(() => {
            l && ((x.current = null), D(!0));
          }, [l]),
          N = (0, i.useCallback)(() => {
            (A(0), l && D(!0));
          }, [l, A]),
          P = (0, i.useCallback)(() => {
            let e = l && g;
            (A(e ? 0 : m), D(e));
          }, [l, m, A, g]),
          F = (0, i.useCallback)(() => (E ? j() : M()), [E, j, M]);
        return (
          (0, i.useEffect)(() => {
            l || ((b.current = m), (x.current = null), D(!1), k(m));
          }, [l, k, m]),
          (0, i.useEffect)(() => {
            f === !0 && D(!1);
          }, [f]),
          (0, i.useEffect)(() => {
            ((b.current = a(b.current, 0, d ? h : m)), k(b.current));
          }, [d, h, k, m]),
          (0, i.useEffect)(() => {
            if (!l || !E || !y) {
              x.current = null;
              return;
            }
            let e = (t) => {
              let n = x.current;
              if (((x.current = t), n != null)) {
                let e = Math.max(0, t - n) / 1e3,
                  r = b.current + e;
                if (!d && r >= m) {
                  ((b.current = m), k(m), D(!1));
                  return;
                }
                ((b.current = d && r >= h ? r % h : r), k(b.current));
              }
              S.current = requestAnimationFrame(e);
            };
            return (
              (S.current = requestAnimationFrame(e)),
              () => {
                (S.current != null &&
                  (cancelAnimationFrame(S.current), (S.current = null)),
                  (x.current = null));
              }
            );
          }, [l, y, E, d, h, k, m]),
          {
            containerRef: v,
            duration: m,
            timeStep: p,
            time: w,
            progress: a(w / m, 0, 1),
            isPlaying: E,
            pause: j,
            play: M,
            reset: P,
            restart: N,
            scrub: A,
            togglePlayback: F,
          }
        );
      }));
  }))();
}
export { l as n, u as t };
//# sourceMappingURL=use-learning-block-time-state-f74d8abc1740.js.map
