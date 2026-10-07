import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Fan as t,
  Fsn as n,
  Hcn as r,
  Ian as i,
  Isn as a,
  Msn as o,
  Nan as s,
  Pan as c,
  Psn as l,
  Qcn as u,
  Tsn as d,
  Ucn as f,
  Xin as p,
  aan as m,
  bsn as h,
  can as g,
  cfn as _,
  ean as v,
  eln as y,
  nan as b,
  oan as x,
  san as S,
  uan as C,
  vsn as w,
} from "./app-shared-122c56612a72.js";
function T(e, t) {
  let n = Math.abs(t.top - e.y),
    r = Math.abs(t.bottom - e.y),
    i = Math.abs(t.right - e.x),
    a = Math.abs(t.left - e.x);
  switch (Math.min(n, r, i, a)) {
    case a:
      return `left`;
    case i:
      return `right`;
    case n:
      return `top`;
    case r:
      return `bottom`;
    default:
      throw Error(`unreachable`);
  }
}
function E(e, t, n = 5) {
  let r = [];
  switch (t) {
    case `top`:
      r.push({ x: e.x - n, y: e.y + n }, { x: e.x + n, y: e.y + n });
      break;
    case `bottom`:
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x + n, y: e.y - n });
      break;
    case `left`:
      r.push({ x: e.x + n, y: e.y - n }, { x: e.x + n, y: e.y + n });
      break;
    case `right`:
      r.push({ x: e.x - n, y: e.y - n }, { x: e.x - n, y: e.y + n });
  }
  return r;
}
function D(e) {
  let { top: t, right: n, bottom: r, left: i } = e;
  return [
    { x: i, y: t },
    { x: n, y: t },
    { x: n, y: r },
    { x: i, y: r },
  ];
}
function O(e, t) {
  let { x: n, y: r } = e,
    i = !1,
    a = t.at(-1);
  for (let e of t)
    (a &&
      e.y > r != a.y > r &&
      n < ((a.x - e.x) * (r - e.y)) / (a.y - e.y) + e.x &&
      (i = !i),
      (a = e));
  return i;
}
function k(e) {
  let t = e.slice();
  return (
    t.sort((e, t) =>
      e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y),
    ),
    A(t)
  );
}
function A(e) {
  if (e.length <= 1) return e.slice();
  let t = [];
  for (let n of e) {
    for (; t.length >= 2; ) {
      let e = t.at(-1),
        r = t.at(-2);
      if (e && r && (e.x - r.x) * (n.y - r.y) >= (e.y - r.y) * (n.x - r.x))
        t.pop();
      else break;
    }
    t.push(n);
  }
  t.pop();
  let n = [];
  for (let t of [...e].reverse()) {
    for (; n.length >= 2; ) {
      let e = n.at(-1),
        r = n.at(-2);
      if (e && r && (e.x - r.x) * (t.y - r.y) >= (e.y - r.y) * (t.x - r.x))
        n.pop();
      else break;
    }
    n.push(t);
  }
  return (
    n.pop(),
    t.length === 1 &&
    n.length === 1 &&
    t[0]?.x === n[0]?.x &&
    t[0]?.y === n[0]?.y
      ? t
      : t.concat(n)
  );
}
var j;
function M() {
  return (M = e(() => {
    j = (e, t) => {
      let n = e.currentTarget;
      if (!(n instanceof HTMLElement)) return [];
      let r = { x: e.clientX, y: e.clientY },
        i = E(r, T(r, n.getBoundingClientRect())),
        a = D(t.getBoundingClientRect());
      return k([...i, ...a]);
    };
  }))();
}
var N, P, F;
function I() {
  return (I = e(() => {
    ((N = _()),
      (P = (0, N.createContext)(null)),
      (F = () => {
        let e = (0, N.use)(P);
        if (!e)
          throw Error(`Popover components must be wrapped in <Popover />`);
        return e;
      }));
  }))();
}
var L, R, z, B;
function V() {
  return (V = e(() => {
    ((L = `_Popover_oe2a7_2`),
      (R = `_shake_oe2a7_2`),
      (z = `_Transition_oe2a7_2`),
      (B = { Popover: L, shake: R, Transition: z }));
  }))();
}
var H, U, W, G, K, q, J;
function Y() {
  return (Y = e(() => {
    (f(),
      C(),
      (H = _()),
      h(),
      m(),
      S(),
      l(),
      v(),
      p(),
      M(),
      I(),
      V(),
      (U = y()),
      (W = ({
        open: e,
        onOpenChange: n,
        showOnHover: r = !1,
        hoverOpenDelay: i = 150,
        children: a,
      }) => {
        let [o, s] = (0, H.useState)(!1),
          [c, l] = (0, H.useState)(!1),
          u = (0, H.useRef)(null),
          [f, p] = (0, H.useState)(null),
          m = (0, H.useRef)(null),
          h = (0, H.useRef)(void 0),
          _ = (0, H.useRef)(!1),
          v = (0, H.useRef)(!1),
          y = e ?? o,
          [b, x] = (0, H.useState)(!1);
        d(() => x(!1), b ? 500 : null);
        let S = g(n),
          C = g((e) => {
            (clearTimeout(h.current),
              y !== e &&
                (e ||
                  (l(!1),
                  r && _.current && u.current?.focus(),
                  (_.current = !1)),
                S.current?.(e),
                s(e),
                r && x(e)));
          }),
          w = (0, H.useCallback)(
            (e) => {
              C.current(e);
            },
            [C],
          ),
          T = (0, H.useCallback)(() => {
            h.current = setTimeout(() => w(!0), i);
          }, [w, i]),
          E = (0, H.useCallback)(() => {
            clearTimeout(h.current);
          }, []);
        (0, H.useEffect)(
          () => () => {
            clearTimeout(h.current);
          },
          [],
        );
        let D = (0, H.useMemo)(
          () => ({
            open: y,
            setOpen: w,
            shake: c,
            setShake: l,
            showOnHover: r,
            temporarilyPreventClickToClose: b,
            onTriggerEnter: T,
            onTriggerLeave: E,
            isPointerInTransitRef: v,
            triggerRef: u,
            triggerElement: f,
            setTriggerElement: p,
            contentRef: m,
            hoverOpenFocusedWithTab: _,
          }),
          [y, w, c, l, r, b, _, v, f, T, E],
        );
        return (0, U.jsx)(P, {
          value: D,
          children: (0, U.jsx)(t, {
            open: y,
            onOpenChange: w,
            modal: !1,
            children: a,
          }),
        });
      }),
      (G = ({ children: e, onPointerDown: t, onClick: n }) => {
        let {
            setOpen: r,
            showOnHover: a,
            temporarilyPreventClickToClose: o,
            onTriggerEnter: s,
            onTriggerLeave: c,
            isPointerInTransitRef: l,
            triggerRef: u,
            setTriggerElement: d,
            contentRef: f,
          } = F(),
          p = (0, H.useRef)(!1),
          m = (0, H.useCallback)(
            (e) => {
              ((u.current = e), d(e));
            },
            [u, d],
          ),
          h = (e) => {
            e.currentTarget.nodeName.toLocaleLowerCase() !== `a` &&
              o &&
              (e.preventDefault(), e.stopPropagation());
          };
        return (0, U.jsx)(i, {
          asChild: !0,
          ref: m,
          onPointerDown: (e) => {
            (h(e), t?.(e));
          },
          onClick: (e) => {
            (h(e), n?.(e));
          },
          onPointerMove: a
            ? (e) => {
                e.pointerType !== `touch` &&
                  !p.current &&
                  !l.current &&
                  (s(), (p.current = !0));
              }
            : void 0,
          onPointerLeave: a
            ? () => {
                p.current &&= (c(), !1);
              }
            : void 0,
          onFocus: a ? () => r(!0) : void 0,
          onBlur: a
            ? () => {
                setTimeout(() => {
                  f.current?.contains(document.activeElement) || r(!1);
                }, 50);
              }
            : void 0,
          children: e,
        });
      }),
      (K = ({
        children: e,
        avoidCollisions: t,
        width: i,
        minWidth: c,
        maxWidth: l,
        side: u,
        sideOffset: d = 8,
        align: f,
        alignOffset: p,
        translucent: m,
        className: h,
        autoFocus: g = !0,
        onCloseAutoFocus: _,
        preventCloseOnFocusOutside: v = !1,
      }) => {
        let { showOnHover: y, shake: b, contentRef: x } = F();
        return (0, U.jsx)(s, {
          forceMount: !0,
          ref: x,
          className: r(B.Popover, h),
          style: a({
            "popover-width": i,
            "popover-min-width": c,
            "popover-max-width": l,
          }),
          onCloseAutoFocus: _ ?? (y ? n : void 0),
          "data-animate": b ? `shake` : void 0,
          "data-translucent": m ? `true` : void 0,
          side: u,
          sideOffset: d,
          align: f,
          alignOffset: p ?? (f === `center` ? 0 : -5),
          avoidCollisions: t ?? !0,
          hideWhenDetached: !0,
          collisionPadding: 20,
          onFocusOutside: v ? n : void 0,
          onOpenAutoFocus: (e) => {
            e.preventDefault();
            let t = x.current;
            g &&
              !y &&
              t &&
              !t.contains(document.activeElement) &&
              t.focus({ preventScroll: !0 });
          },
          onEscapeKeyDown: n,
          onKeyDown: (e) => {
            let t = x.current;
            if (t && e.target === t && e.key === `Tab` && e.shiftKey) {
              (e.preventDefault(), e.stopPropagation());
              let n = o(t);
              n[n.length - 1]?.focus();
            }
          },
          children: e,
        });
      }),
      (q = (e) => {
        let {
            setOpen: t,
            triggerRef: n,
            contentRef: r,
            isPointerInTransitRef: i,
            hoverOpenFocusedWithTab: a,
          } = F(),
          [s, c] = (0, H.useState)(null),
          l = (0, H.useCallback)(() => {
            (c(null), (i.current = !1));
          }, [i]),
          u = (0, H.useCallback)(
            (e, t) => {
              let n = j(e, t);
              (c(n), (i.current = !0));
            },
            [i],
          );
        return (
          (0, H.useEffect)(() => () => l(), [l]),
          (0, H.useEffect)(() => {
            let e = n.current,
              t = r.current;
            if (!e || !t) return;
            let i = (e) => u(e, t),
              a = (t) => u(t, e);
            return (
              e.addEventListener(`pointerleave`, i),
              t.addEventListener(`pointerleave`, a),
              () => {
                (e.removeEventListener(`pointerleave`, i),
                  t.removeEventListener(`pointerleave`, a));
              }
            );
          }, [r, n, u, l]),
          (0, H.useEffect)(() => {
            if (!s) return;
            let e = (e) => {
              let i = n.current,
                a = r.current,
                o = e.target;
              if (!(o instanceof Element)) return;
              let c = { x: e.clientX, y: e.clientY },
                u = i?.contains(o) || a?.contains(o),
                d = !O(c, s),
                f = o.hasAttribute(`aria-haspopup`);
              u ? l() : (d || f) && (l(), t(!1));
            };
            return (
              document.addEventListener(`pointermove`, e),
              () => document.removeEventListener(`pointermove`, e)
            );
          }, [s, t, l, n, r]),
          (0, H.useEffect)(() => {
            let e = (t) => {
              if (r.current && t.key === `Tab` && !t.shiftKey) {
                let [n] = o(r.current);
                n &&
                  (t.preventDefault(),
                  n.focus(),
                  (a.current = !0),
                  document.removeEventListener(`keydown`, e));
              }
            };
            return (
              document.addEventListener(`keydown`, e),
              () => {
                document.removeEventListener(`keydown`, e);
              }
            );
          }, [r, a]),
          (0, U.jsx)(K, { ...e })
        );
      }),
      (J = (e) => {
        let { open: t, showOnHover: n, setOpen: r, triggerElement: i } = F(),
          a = b() ?? i?.closest(`[role="dialog"]`) ?? void 0;
        return (
          x(t, () => {
            r(!1);
          }),
          (0, U.jsx)(c, {
            forceMount: !0,
            container: a,
            children: (0, U.jsx)(w, {
              enterDuration: 600,
              exitDuration: 300,
              className: B.Transition,
              children:
                t &&
                (n
                  ? (0, U.jsx)(q, { ...e }, `popover-hover`)
                  : (0, U.jsx)(K, { ...e }, `popover`)),
            }),
          })
        );
      }),
      (W.Trigger = G),
      (W.Content = J));
  }))();
}
function X() {
  return (X = e(() => {
    (_(), u(), l(), I());
  }))();
}
function Z() {
  return (Z = e(() => {
    (Y(), X());
  }))();
}
export { W as n, Y as r, Z as t };
//# sourceMappingURL=popover-6fa16a00ff7d.js.map
