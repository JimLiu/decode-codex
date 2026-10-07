import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as t } from "./app-shared-122c56612a72.js";
function n(e) {
  let t = (0, r.useRef)(e);
  return (
    (0, r.useInsertionEffect)(() => {
      t.current = e;
    }, [e]),
    (0, r.useMemo)(
      () =>
        (...e) => {
          let { current: n } = t;
          return n(...e);
        },
      [],
    )
  );
}
var r;
function i() {
  return (i = e(() => {
    r = t();
  }))();
}
var a, o;
function s() {
  return (s = e(() => {
    ((a = t()),
      i(),
      (o = ({
        elementRef: e,
        onDrag: t,
        shouldThrottle: r = () => !0,
        disabled: i = !1,
      }) => {
        let o = (0, a.useRef)(null),
          s = (0, a.useRef)(null),
          c = (0, a.useRef)(null),
          [l, u] = (0, a.useState)(null),
          d = n(t),
          f = (0, a.useCallback)(() => {
            c.current = null;
            let e = o.current,
              t = s.current;
            ((s.current = null), e && t && d({ ...e, ...t }));
          }, [d]),
          p = (0, a.useCallback)(
            (t, n) => {
              let r = e.current;
              if (i || !r) return;
              let a = r.getBoundingClientRect();
              if (a.width <= 0 || a.height <= 0) return;
              let s = {
                target: t,
                pointerId: n.pointerId,
                bounds: {
                  left: a.left,
                  top: a.top,
                  width: a.width,
                  height: a.height,
                },
              };
              ((o.current = s), u(t));
              try {
                r.setPointerCapture?.(n.pointerId);
              } catch {}
              (d({ ...s, clientX: n.clientX, clientY: n.clientY }),
                n.preventDefault(),
                n.stopPropagation());
            },
            [i, e, d],
          ),
          m = (0, a.useCallback)(
            (e) => {
              let t = o.current;
              return !t || t.pointerId !== e.pointerId
                ? !1
                : r(t.target)
                  ? ((s.current = { clientX: e.clientX, clientY: e.clientY }),
                    (c.current ??= requestAnimationFrame(f)),
                    e.preventDefault(),
                    !0)
                  : (d({ ...t, clientX: e.clientX, clientY: e.clientY }),
                    e.preventDefault(),
                    !0);
            },
            [d, f, r],
          ),
          h = (0, a.useCallback)(
            (t) => {
              let n = o.current;
              if (!n || n.pointerId !== t.pointerId) return !1;
              (c.current != null &&
                (cancelAnimationFrame(c.current), (c.current = null), f()),
                (o.current = null),
                (s.current = null),
                u(null));
              try {
                e.current?.releasePointerCapture?.(t.pointerId);
              } catch {}
              return !0;
            },
            [e, f],
          );
        return (
          (0, a.useEffect)(
            () => () => {
              c.current != null && cancelAnimationFrame(c.current);
            },
            [],
          ),
          {
            activeTarget: l,
            startDrag: p,
            handlePointerMove: m,
            handlePointerEnd: h,
          }
        );
      }));
  }))();
}
export { n as i, o as n, i as r, s as t };
//# sourceMappingURL=use-learning-block-drag-fe2770a378b9.js.map
