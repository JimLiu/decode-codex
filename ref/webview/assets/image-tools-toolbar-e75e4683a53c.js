import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $v as t,
  Bot as n,
  Cm as r,
  ET as i,
  Ein as a,
  Ev as o,
  FE as s,
  G7 as c,
  Hcn as l,
  I9 as ee,
  IE as u,
  LE as te,
  ME as d,
  Nin as f,
  Oin as p,
  Ott as m,
  PE as ne,
  Qcn as h,
  RE as re,
  Rct as ie,
  Rin as ae,
  Rst as g,
  S2t as _,
  Sm as oe,
  TE as v,
  TT as y,
  Ucn as b,
  Vot as x,
  Zv as S,
  _E as C,
  _tt as se,
  cC as ce,
  cfn as w,
  dE as le,
  eln as T,
  ktt as E,
  m9 as ue,
  mE as D,
  nC as de,
  oC as fe,
  p9 as O,
  pC as k,
  pE as pe,
  rC as A,
  s8 as me,
  sfn as he,
  ty as j,
  vYt as ge,
  vtt as M,
  wE as N,
  zct as _e,
  zst as P,
} from "./app-shared-122c56612a72.js";
import {
  dUt as F,
  ht as I,
  mt as L,
  pUt as R,
} from "./app-initial-69cd8dbddec5.js";
import { n as z, t as ve } from "./image-edit-toolbar-2aedf6299baf.js";
import { n as ye, t as be } from "./drawing-size-slider-ff08308adeb9.js";
import { n as xe, t as Se } from "./image-edit-size-control-b54bdd4011cc.js";
function Ce(e, { canStart: t, onStart: n, onMove: r, onEnd: i }) {
  let a = `pending`,
    o = new Set(),
    s = new WeakSet(),
    c = [`touchstart`, `touchmove`, `touchend`, `touchcancel`],
    l = (e) => {
      let t = a === `image`;
      ((a = `browser`), t && i(e));
    },
    ee = () => {
      for (let t of c) {
        e.ownerDocument.removeEventListener(t, u, !0);
        for (let e of o) e.removeEventListener(t, u);
      }
      (o.clear(), (a = `pending`));
    },
    u = {
      handleEvent(i) {
        if (s.has(i)) return;
        if ((s.add(i), i.type === `touchend` || i.type === `touchcancel`)) {
          (l(i), i.touches.length === 0 && ee());
          return;
        }
        if (i.type === `touchstart`) {
          for (let t of c)
            t !== `touchmove` &&
              e.ownerDocument.addEventListener(t, u, {
                capture: !0,
                passive: t !== `touchstart`,
              });
          for (let e of Array.from(i.touches))
            if (!o.has(e.target)) {
              (t(e) || l(i), o.add(e.target));
              for (let t of c) e.target.addEventListener(t, u, { passive: !1 });
            }
        }
        if (a === `browser`) return;
        if (!i.cancelable) {
          l(i);
          return;
        }
        let te = i.touches.item(0),
          d = i.touches.item(1);
        if (i.touches.length !== 2 || te == null || d == null) {
          (i.type === `touchmove` || a === `image` || i.touches.length > 2) &&
            l(i);
          return;
        }
        if (a === `pending` && i.type !== `touchstart`) {
          l(i);
          return;
        }
        if ((i.preventDefault(), !i.defaultPrevented)) {
          l(i);
          return;
        }
        (i.stopPropagation(),
          a === `pending`
            ? ((a = `image`), n(te, d))
            : i.type === `touchmove` && r(te, d));
      },
    },
    te = {
      handleEvent(e) {
        u.handleEvent(e);
      },
    };
  return (
    e.addEventListener(`touchstart`, te, { passive: !1 }),
    () => {
      (l(), ee(), e.removeEventListener(`touchstart`, te));
    }
  );
}
var B, we, V, H, U, Te, Ee, W, G, De, K, Oe, ke, Ae, je, Me, Ne, Pe, Fe, Ie, q;
function Le() {
  return (Le = e(() => {
    ((B = `_ImageViewer_yzw9q_2`),
      (we = `_Toolbar_yzw9q_2`),
      (V = `_Stage_yzw9q_2`),
      (H = `_Image_yzw9q_2`),
      (U = `_ZoomableStage_yzw9q_2`),
      (Te = `_UnpaddedStage_yzw9q_2`),
      (Ee = `_StageOverlay_yzw9q_2`),
      (W = `_ZoomableImage_yzw9q_2`),
      (G = `_ZoomControlsRenderer_yzw9q_2`),
      (De = `_ZoomControls_yzw9q_2`),
      (K = `_ZoomControlButton_yzw9q_2`),
      (Oe = `_ZoomControlDivider_yzw9q_2`),
      (ke = `_Canvas_yzw9q_2`),
      (Ae = `_CanvasGroup_yzw9q_2`),
      (je = `_CanvasGroupLabel_yzw9q_2`),
      (Me = `_CanvasGroupImages_yzw9q_2`),
      (Ne = `_CanvasImageButton_yzw9q_2`),
      (Pe = `_CanvasCustomImage_yzw9q_2`),
      (Fe = `_CanvasCustomImageOverlay_yzw9q_2`),
      (Ie = `_CanvasImage_yzw9q_2`),
      (q = {
        ImageViewer: B,
        Toolbar: we,
        Stage: V,
        Image: H,
        ZoomableStage: U,
        UnpaddedStage: Te,
        StageOverlay: Ee,
        ZoomableImage: W,
        ZoomControlsRenderer: G,
        ZoomControls: De,
        ZoomControlButton: K,
        ZoomControlDivider: Oe,
        Canvas: ke,
        CanvasGroup: Ae,
        CanvasGroupLabel: je,
        CanvasGroupImages: Me,
        CanvasImageButton: Ne,
        CanvasCustomImage: Pe,
        CanvasCustomImageOverlay: Fe,
        CanvasImage: Ie,
      }));
  }))();
}
function Re(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function ze(e, t) {
  return {
    x: Re(e.x, -t.maxOffsetX, t.maxOffsetX),
    y: Re(e.y, -t.maxOffsetY, t.maxOffsetY),
  };
}
function Be(e, t) {
  return e.x === t.x && e.y === t.y;
}
function Ve(e, t) {
  let n = e - t;
  return n > 0 ? n / 2 + dt : 0;
}
function He(e, t) {
  if (typeof e == `function`) {
    let n = e(t);
    return typeof n == `function` ? n : () => e(null);
  }
  if (e != null)
    return (
      (e.current = t),
      () => {
        e.current = null;
      }
    );
}
function Ue({
  nextScale: e,
  renderedScale: t,
  viewportElement: n,
  imageElement: r,
}) {
  if (e <= X || n == null || r == null) return pt;
  let i = n.clientWidth,
    a = n.clientHeight,
    o = r.getBoundingClientRect(),
    s = t > 0 ? t : X,
    c = o.width / s,
    l = o.height / s;
  return i <= 0 || a <= 0 || c <= 0 || l <= 0
    ? pt
    : { maxOffsetX: Ve(c * e, i), maxOffsetY: Ve(l * e, a) };
}
function We(e) {
  return e == null ||
    e.naturalWidth <= 0 ||
    e.naturalHeight <= 0 ||
    e.clientWidth <= 0 ||
    e.clientHeight <= 0
    ? null
    : Math.min(
        e.clientWidth / e.naturalWidth,
        e.clientHeight / e.naturalHeight,
      ) * 100;
}
function Ge(e) {
  return Math.round(e);
}
function Ke(e) {
  return e <= 0 ? X : Math.min(X, it / e);
}
function qe(e, t) {
  return Math.hypot(e.clientX - t.clientX, e.clientY - t.clientY);
}
function Je(e, t) {
  return {
    clientX: (e.clientX + t.clientX) / 2,
    clientY: (e.clientY + t.clientY) / 2,
  };
}
function Ye() {
  let e = (0, J.useContext)(mt);
  if (e == null)
    throw Error(`ImageViewer components must be rendered inside ImageViewer`);
  return e;
}
function Xe({ image: e, children: t }) {
  return (0, Y.jsx)(mt.Provider, {
    value: e,
    children: (0, Y.jsx)(`div`, { className: q.ImageViewer, children: t }),
  });
}
function Ze({ children: e, "aria-label": t }) {
  return (0, Y.jsx)(`div`, {
    className: q.Toolbar,
    role: `group`,
    "aria-label": t,
    children: e,
  });
}
function Qe({ imageRef: e }) {
  let t = Ye();
  return (0, Y.jsx)(`div`, {
    className: q.Stage,
    children: (0, Y.jsx)(`img`, {
      ref: e,
      className: q.Image,
      src: t.src,
      referrerPolicy: t.referrerPolicy,
      alt: t.alt,
      fetchPriority: `high`,
      loading: `eager`,
      decoding: `async`,
      "data-transparent": t.transparentBackground,
    }),
  });
}
function $e({
  image: e,
  imageRef: t,
  zoomedImageLabel: n,
  defaultZoomPercent: r,
  onZoomPercentChange: i,
  unpadded: a = !1,
  minimumFitHeight: o,
  renderOverlay: s,
  panOnDrag: c = !1,
  overflowViewportRef: l,
  onViewportInteractionStart: ee,
  shouldPanOnPointerDown: u,
  ...te
}) {
  let d = s != null,
    f = (0, J.useRef)(null),
    p = (0, J.useRef)(null),
    m = (0, J.useRef)(X),
    ne = (0, J.useRef)(X),
    h = (0, J.useRef)(ft),
    re = (0, J.useRef)(pt),
    ie = (0, J.useRef)(null),
    ae = (0, J.useRef)(null),
    g = (0, J.useRef)(ft),
    _ = (0, J.useRef)(ft),
    oe = (0, J.useRef)(null),
    v = (0, J.useRef)(null),
    y = (0, J.useRef)(null),
    [b, x] = (0, J.useState)(X),
    [S, C] = (0, J.useState)(ft),
    [se, ce] = (0, J.useState)(!1),
    [w, le] = (0, J.useState)(!1),
    T = (0, J.useRef)(100),
    E = (0, J.useRef)(r),
    ue = (0, J.useRef)(i);
  ue.current = i;
  let [D, de] = (0, J.useState)(100),
    [fe, O] = (0, J.useState)(null),
    [k, pe] = (0, J.useState)(null),
    A = (0, J.useRef)(!1),
    [me, he] = (0, J.useState)(!1),
    j = (0, J.useCallback)((e) => {
      ((A.current = e), he(e));
    }, []),
    ge = (0, J.useRef)(0),
    M = (0, J.useRef)(ee);
  M.current = ee;
  let N =
      fe == null
        ? null
        : {
            fitImageRect: fe,
            imageRect: {
              left: fe.left + S.x + (fe.width * (1 - b)) / 2,
              top: fe.top + S.y + (fe.height * (1 - b)) / 2,
              width: fe.width * b,
              height: fe.height * b,
            },
            isInteracting: se || w,
            isDragging: se,
            isPanReady: me,
          },
    _e = (0, J.useCallback)(
      (e) => {
        p.current = e;
        let n = He(t, e);
        return () => {
          ((p.current = null), n?.());
        };
      },
      [t],
    ),
    P = (0, J.useCallback)((e) => {
      ((h.current = e), C((t) => (Be(t, e) ? t : e)));
    }, []),
    F = (0, J.useCallback)((e) => {
      let t = Ue({
        nextScale: e,
        renderedScale: ne.current,
        viewportElement: f.current,
        imageElement: p.current,
      });
      return ((re.current = t), t);
    }, []),
    I = (0, J.useCallback)(() => {
      let e = p.current,
        t = f.current;
      if (e != null && t != null) {
        let n = t.ownerDocument.defaultView;
        if (
          n != null &&
          o != null &&
          e.naturalWidth > 0 &&
          e.naturalHeight > 0
        ) {
          let r = n.getComputedStyle(t),
            i = n.getComputedStyle(e),
            a =
              Number.parseFloat(i.borderLeftWidth || `0`) +
              Number.parseFloat(i.borderRightWidth || `0`),
            s =
              Number.parseFloat(i.borderTopWidth || `0`) +
              Number.parseFloat(i.borderBottomWidth || `0`),
            c =
              t.clientWidth -
              Number.parseFloat(r.paddingLeft || `0`) -
              Number.parseFloat(r.paddingRight || `0`) -
              a,
            l =
              t.clientHeight -
              Number.parseFloat(r.paddingTop || `0`) -
              Number.parseFloat(r.paddingBottom || `0`) -
              s,
            ee = Math.max(
              0,
              Math.min(
                Math.max(1, o / e.naturalHeight),
                c / e.naturalWidth,
                l / e.naturalHeight,
              ),
            );
          ((e.style.width = `${e.naturalWidth * ee + a}px`),
            (e.style.height = `${e.naturalHeight * ee + s}px`));
        } else
          (e.style.removeProperty(`width`), e.style.removeProperty(`height`));
      }
      if (d && e != null && t != null) {
        let n = e.getBoundingClientRect(),
          r = t.getBoundingClientRect(),
          i = l?.current?.getBoundingClientRect(),
          a =
            i == null
              ? null
              : {
                  left: i.left - r.left,
                  top: i.top - r.top,
                  width: i.width,
                  height: i.height,
                };
        pe((e) =>
          e?.left === a?.left &&
          e?.top === a?.top &&
          e?.width === a?.width &&
          e?.height === a?.height
            ? e
            : a,
        );
        let o = e.ownerDocument.defaultView?.getComputedStyle(e),
          s = Number.parseFloat(o?.borderLeftWidth || `0`),
          c = Number.parseFloat(o?.borderTopWidth || `0`),
          ee = n.width / ne.current,
          u = n.height / ne.current,
          te = ee - s * 2,
          d = u - c * 2,
          f = {
            left: n.left - r.left - h.current.x + (n.width - ee) / 2 + s,
            top: n.top - r.top - h.current.y + (n.height - u) / 2 + c,
            width: te,
            height: d,
          };
        O((e) =>
          e?.left === f.left &&
          e.top === f.top &&
          e.width === f.width &&
          e.height === f.height
            ? e
            : f,
        );
      }
      let n = We(p.current);
      if (n == null) return;
      let r = T.current,
        i = m.current,
        a = E.current;
      if (
        ((T.current = n),
        (E.current = null),
        a != null || (i !== X && r > 0 && Math.abs(r - n) >= 0.01))
      ) {
        let e = Re((a ?? r * i) / n, Ke(n), rt);
        e !== i && ((m.current = e), x(e));
      }
      de((e) => (Math.abs(e - n) < 0.01 ? e : n));
    }, [d, o, l]),
    L = (0, J.useCallback)(() => {
      let e = ie.current,
        t = f.current;
      ((ie.current = null),
        (ae.current = null),
        e != null &&
          t?.hasPointerCapture(e) === !0 &&
          t.releasePointerCapture(e),
        ce(!1));
    }, []),
    R = (0, J.useCallback)(() => {
      if ((I(), m.current === X)) {
        ((re.current = pt), P(ft), L());
        return;
      }
      if (m.current < X) {
        ((re.current = pt), P(ft), L());
        return;
      }
      let e = F(m.current);
      P(ze(h.current, e));
    }, [F, L, I, P]),
    z = (0, J.useCallback)(
      (e, t, n = ft) => {
        let r = m.current,
          i = Re(e, Ke(T.current), rt),
          a = n.x !== ft.x || n.y !== ft.y;
        if (i !== r || a) {
          if (((m.current = i), i < X)) ((re.current = pt), P(ft), L());
          else if (i === X) ((re.current = pt), P(ft), L());
          else {
            let e = F(i),
              a = p.current,
              o = { x: h.current.x + n.x, y: h.current.y + n.y };
            if (t != null && a != null) {
              let e = a.getBoundingClientRect(),
                n = e.left + e.width / 2,
                s = e.top + e.height / 2,
                c = i / r;
              o = {
                x: o.x + (1 - c) * (t.clientX - n),
                y: o.y + (1 - c) * (t.clientY - s),
              };
            }
            P(ze(o, e));
          }
          (x(i), i !== r && ue.current?.(i * T.current));
        }
      },
      [F, L, P],
    ),
    ve = (0, J.useCallback)(
      (e) => {
        M.current?.();
        let t = e === `in` ? at : -0.25;
        z(m.current + t);
      },
      [z],
    ),
    ye = (0, J.useCallback)(() => {
      (M.current?.(),
        (m.current = X),
        (re.current = pt),
        P(ft),
        L(),
        x((e) => (e === X ? e : X)),
        ue.current?.(null));
    }, [L, P]),
    be = (0, J.useCallback)(
      (e) => {
        if (!Number.isFinite(e)) return;
        let t = T.current;
        t <= 0 || (M.current?.(), z(e / t));
      },
      [z],
    ),
    xe = (0, J.useCallback)(
      (e) => {
        if (
          (e.target instanceof Node && !e.currentTarget.contains(e.target)) ||
          ((v.current = { clientX: e.clientX, clientY: e.clientY }),
          et(e.target)) ||
          e.pointerType === `touch`
        )
          return;
        let t = e.button === 1 || A.current,
          n = e.button === 0 && N != null && u?.(e, N) === !0;
        if (
          c &&
          s != null &&
          e.pointerType === `mouse` &&
          e.button === 0 &&
          !t &&
          !n
        ) {
          ((ae.current = e.pointerId),
            (g.current = { x: e.clientX, y: e.clientY }),
            (_.current = h.current));
          return;
        }
        (s != null && t && (e.preventDefault(), e.stopPropagation()),
          !(
            m.current <= X ||
            (s != null && !t && !n) ||
            (e.button !== 0 && e.button !== 1)
          ) &&
            (e.preventDefault(),
            s != null && e.stopPropagation(),
            M.current?.(),
            (ie.current = e.pointerId),
            (g.current = { x: e.clientX, y: e.clientY }),
            (_.current = h.current),
            F(m.current),
            e.currentTarget.setPointerCapture(e.pointerId),
            ce(!0)));
      },
      [F, N, c, s, u],
    ),
    Se = (0, J.useCallback)(
      (e) => {
        if (
          ((v.current = { clientX: e.clientX, clientY: e.clientY }),
          e.pointerId === ae.current)
        ) {
          if (e.buttons % 2 == 0) {
            ae.current = null;
            return;
          }
          if (Math.hypot(e.clientX - g.current.x, e.clientY - g.current.y) < ut)
            return;
          ((ae.current = null),
            M.current?.(),
            (ie.current = e.pointerId),
            F(m.current),
            e.currentTarget.setPointerCapture(e.pointerId),
            ce(!0));
        }
        if (e.pointerId !== ie.current) {
          e.pointerType === `touch` &&
            oe.current != null &&
            e.stopPropagation();
          return;
        }
        (e.preventDefault(), s != null && e.stopPropagation());
        let t = e.clientX - g.current.x,
          n = e.clientY - g.current.y;
        P(ze({ x: _.current.x + t, y: _.current.y + n }, re.current));
      },
      [F, s, P],
    ),
    B = (0, J.useCallback)(
      (e) => {
        if (e.pointerId === ae.current) {
          ((ae.current = null),
            e.type === `pointerup` &&
              Math.hypot(e.clientX - g.current.x, e.clientY - g.current.y) >=
                ut &&
              (M.current?.(), e.preventDefault(), e.stopPropagation()));
          return;
        }
        e.pointerId === ie.current &&
          (e.preventDefault(), s != null && e.stopPropagation(), L());
      },
      [s, L],
    ),
    we = (0, J.useCallback)(
      (e) => {
        if (m.current <= X) return;
        let t = 0,
          n = 0;
        switch (e.key) {
          case `ArrowDown`:
            n = -40;
            break;
          case `ArrowLeft`:
            t = lt;
            break;
          case `ArrowRight`:
            t = -40;
            break;
          case `ArrowUp`:
            n = lt;
            break;
          default:
            return;
        }
        (e.preventDefault(), e.stopPropagation(), M.current?.());
        let r = F(m.current);
        P(ze({ x: h.current.x + t, y: h.current.y + n }, r));
      },
      [F, P],
    ),
    V = (0, J.useCallback)(() => {
      let e = p.current;
      if (e == null) return null;
      let t = e.getBoundingClientRect();
      return { clientX: t.left + t.width / 2, clientY: t.top + t.height / 2 };
    }, []),
    H = (0, J.useCallback)(() => {
      (y.current != null && (clearTimeout(y.current), (y.current = null)),
        le(!1));
    }, []),
    U = (0, J.useCallback)(() => {
      (y.current ?? M.current?.(),
        y.current != null && clearTimeout(y.current),
        le(!0),
        (y.current = setTimeout(() => {
          ((y.current = null), le(!1));
        }, st)));
    }, []),
    Te = (0, J.useCallback)(
      (e) => {
        if (et(e.target, { allowTextInput: e.ctrlKey })) return;
        if (!e.ctrlKey) {
          if (m.current <= X) return;
          (e.preventDefault(), e.stopPropagation(), U());
          let t = e.deltaMode === WheelEvent.DOM_DELTA_LINE ? ct : 1,
            n = e.deltaMode === WheelEvent.DOM_DELTA_PAGE ? f.current : null;
          z(m.current, void 0, {
            x: -e.deltaX * (n?.clientWidth ?? t),
            y: -e.deltaY * (n?.clientHeight ?? t),
          });
          return;
        }
        (e.preventDefault(), e.stopPropagation(), U());
        let t = m.current * Math.exp(-e.deltaY * ot),
          n =
            e.clientX === 0 && e.clientY === 0
              ? (v.current ?? V())
              : { clientX: e.clientX, clientY: e.clientY };
        z(t, n ?? void 0);
      },
      [U, V, z],
    ),
    Ee = (0, J.useCallback)((e) => {
      (oe.current != null && e != null && (ge.current = e.timeStamp),
        (oe.current = null),
        le(!1));
    }, []),
    W = (0, J.useCallback)(
      (e, t) => {
        (M.current?.(),
          H(),
          le(!0),
          L(),
          (oe.current = {
            distance: qe(e, t),
            midpoint: Je(e, t),
            scale: m.current,
          }));
      },
      [L, H],
    ),
    G = (0, J.useCallback)(
      (e, t) => {
        let n = oe.current;
        if (n == null) return;
        let r = qe(e, t);
        if (r <= 0 || n.distance <= 0) return;
        let i = Je(e, t);
        (z(n.scale * (r / n.distance), n.midpoint, {
          x: i.clientX - n.midpoint.clientX,
          y: i.clientY - n.midpoint.clientY,
        }),
          (oe.current = { distance: r, midpoint: i, scale: m.current }));
      },
      [z],
    );
  ((0, J.useLayoutEffect)(() => {
    ((ne.current = b), I());
  }, [b, I]),
    (0, J.useEffect)(() => {
      let e = f.current;
      if (e == null) return;
      let t = Ce(e, {
        canStart: (t) =>
          t.target instanceof Node &&
          e.contains(t.target) &&
          !et(t.target, { allowTextInput: !0 }),
        onStart: W,
        onMove: G,
        onEnd: Ee,
      });
      return (
        e.addEventListener(`wheel`, Te, { passive: !1 }),
        () => {
          (t(), e.removeEventListener(`wheel`, Te));
        }
      );
    }, [Ee, G, W, Te]),
    (0, J.useEffect)(() => {
      let e = f.current,
        t = e?.ownerDocument.defaultView;
      if (!d || e == null || t == null) return;
      let n = (e) => {
          e.code === `Space` && j(!0);
        },
        r = (e) => {
          e.code === `Space` && j(!1);
        },
        i = () => {
          (j(!1), L());
        };
      return (
        t.addEventListener(`keydown`, n, !0),
        t.addEventListener(`keyup`, r, !0),
        t.addEventListener(`blur`, i),
        () => {
          (j(!1),
            t.removeEventListener(`keydown`, n, !0),
            t.removeEventListener(`keyup`, r, !0),
            t.removeEventListener(`blur`, i));
        }
      );
    }, [d, L, j]),
    (0, J.useEffect)(() => {
      let e = f.current,
        t = p.current;
      if (e == null || t == null || typeof ResizeObserver > `u`) return;
      let n = new ResizeObserver(R);
      return (
        n.observe(e),
        n.observe(t),
        l?.current != null && n.observe(l.current),
        () => {
          n.disconnect();
        }
      );
    }, [R, l]),
    (0, J.useEffect)(
      () => () => {
        let e = ie.current,
          t = f.current;
        ((ie.current = null),
          e != null &&
            t?.hasPointerCapture(e) === !0 &&
            t.releasePointerCapture(e),
          y.current != null && clearTimeout(y.current));
      },
      [],
    ));
  let De =
      b !== X || !Be(S, ft)
        ? {
            transform: `translate3d(${S.x}px, ${S.y}px, 0) scale(${b})`,
            transformOrigin: `center center`,
            transition:
              s != null || se || w ? void 0 : `transform 150ms ease-out`,
            willChange: b !== X || se ? `transform` : void 0,
          }
        : void 0,
    K = {
      zoomPercent: Ge(D * b),
      fitZoomPercent: Ge(D),
      minZoomPercent: Ge(D * Ke(D)),
      maxZoomPercent: Ge(D * rt),
      onZoomPercentChange: be,
      onResetZoom: ye,
    };
  return (0, Y.jsxs)(`div`, {
    ref: f,
    className: `${q.Stage} ${q.ZoomableStage}${a ? ` ${q.UnpaddedStage}` : ``}`,
    "data-zoomed": b > X || void 0,
    "data-overflow-viewport": l != null || void 0,
    "data-pan-ready": (d && me) || void 0,
    "data-dragging": se || void 0,
    onPointerDown: d ? void 0 : xe,
    onPointerMove: d ? void 0 : Se,
    onPointerUp: d ? void 0 : B,
    onPointerCancel: d ? void 0 : B,
    onPointerDownCapture: d ? xe : void 0,
    onPointerMoveCapture: d ? Se : void 0,
    onPointerUpCapture: d ? B : void 0,
    onPointerCancelCapture: d ? B : void 0,
    onPointerLeave: (e) => {
      e.pointerId === ae.current && (ae.current = null);
    },
    onLostPointerCapture: L,
    onClickCapture: (e) => {
      e.target instanceof Node &&
        e.currentTarget.contains(e.target) &&
        ge.current > 0 &&
        e.timeStamp - ge.current < 500 &&
        (e.preventDefault(), e.stopPropagation());
    },
    onKeyDownCapture: (e) => {
      s != null &&
        e.code === `Space` &&
        e.target instanceof Node &&
        e.currentTarget.contains(e.target) &&
        !et(e.target) &&
        !(e.target instanceof Element && e.target.closest(`button`)) &&
        (j(!0), e.preventDefault(), e.stopPropagation());
    },
    onKeyUpCapture: (e) => {
      e.code === `Space` && j(!1);
    },
    onBlur: (e) => {
      e.currentTarget.contains(e.relatedTarget) || j(!1);
    },
    children: [
      (0, Y.jsx)(`img`, {
        ref: _e,
        className: `${q.Image} ${q.ZoomableImage}`,
        src: e.src,
        referrerPolicy: e.referrerPolicy,
        alt: e.alt,
        fetchPriority: `high`,
        loading: `eager`,
        decoding: `async`,
        "data-transparent": e.transparentBackground,
        draggable: !1,
        onLoad: R,
        onKeyDown: we,
        tabIndex: b > X ? 0 : void 0,
        "aria-label": b > X ? n : void 0,
        "aria-keyshortcuts":
          b > X ? `ArrowUp ArrowDown ArrowLeft ArrowRight` : void 0,
        style: De,
      }),
      s != null &&
        N != null &&
        (0, Y.jsx)(`div`, {
          className: q.StageOverlay,
          style: k ?? void 0,
          children: s(
            k == null
              ? N
              : {
                  ...N,
                  imageRect: {
                    ...N.imageRect,
                    left: N.imageRect.left - k.left,
                    top: N.imageRect.top - k.top,
                  },
                  fitImageRect: {
                    ...N.fitImageRect,
                    left: N.fitImageRect.left - k.left,
                    top: N.fitImageRect.top - k.top,
                  },
                },
          ),
        }),
      te.renderZoomControls == null
        ? (0, Y.jsxs)(`div`, {
            className: q.ZoomControls,
            role: `group`,
            "aria-label": te.zoomControlsLabel,
            onPointerDown: (e) => {
              e.stopPropagation();
            },
            children: [
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: q.ZoomControlButton,
                "aria-label": te.zoomOutLabel,
                disabled: b <= Ke(T.current),
                onClick: () => {
                  ve(`out`);
                },
                children: `−`,
              }),
              (0, Y.jsx)(`div`, { className: q.ZoomControlDivider }),
              (0, Y.jsx)(`button`, {
                type: `button`,
                className: q.ZoomControlButton,
                "aria-label": te.zoomInLabel,
                disabled: b >= rt,
                onClick: () => {
                  ve(`in`);
                },
                children: `+`,
              }),
            ],
          })
        : (0, Y.jsx)(`div`, {
            className: q.ZoomControlsRenderer,
            onPointerDown: (e) => {
              e.stopPropagation();
            },
            children: te.renderZoomControls(K),
          }),
    ],
  });
}
function et(e, { allowTextInput: t = !1 } = {}) {
  return (
    e instanceof Element &&
    (e.closest(
      `[data-annotation-control], button:not([data-sketch-comment]), select, [role="slider"]`,
    ) != null ||
      (!t && e.closest(`input, textarea, [contenteditable="true"]`) != null))
  );
}
function tt(e) {
  let t = Ye();
  return (0, Y.jsx)($e, { image: t, ...e }, t.id);
}
function nt({
  groups: e,
  activeImageId: t,
  activeImageRef: n,
  onSelectImage: r,
  selectedImageIds: i,
  renderImage: a,
}) {
  return (0, Y.jsx)(`div`, {
    className: q.Canvas,
    "data-image-viewer-canvas": !0,
    children: e.map((e) =>
      (0, Y.jsxs)(
        `div`,
        {
          className: q.CanvasGroup,
          children: [
            e.label == null
              ? null
              : (0, Y.jsx)(`div`, {
                  className: q.CanvasGroupLabel,
                  children: e.label,
                }),
            (0, Y.jsx)(`div`, {
              className: q.CanvasGroupImages,
              children: e.images.map((e) => {
                let o = (0, Y.jsx)(`img`, {
                    className: q.CanvasImage,
                    src: e.src,
                    referrerPolicy: e.referrerPolicy,
                    alt: ``,
                    width: e.width,
                    height: e.height,
                    loading: `lazy`,
                    decoding: `async`,
                  }),
                  s = i?.includes(e.id);
                return a == null
                  ? (0, Y.jsx)(
                      `button`,
                      {
                        ref: e.id === t ? n : void 0,
                        type: `button`,
                        className: q.CanvasImageButton,
                        "aria-label": e.alt,
                        "aria-pressed": s ?? e.id === t,
                        onClick: () => r(e),
                        children: o,
                      },
                      e.id,
                    )
                  : (0, Y.jsxs)(
                      `div`,
                      {
                        className: `${q.CanvasImageButton} ${q.CanvasCustomImage}`,
                        "data-selected": s || void 0,
                        children: [
                          o,
                          (0, Y.jsx)(`div`, {
                            className: q.CanvasCustomImageOverlay,
                            children: a(e),
                          }),
                        ],
                      },
                      e.id,
                    );
              }),
            }),
          ],
        },
        e.id,
      ),
    ),
  });
}
var J, Y, X, rt, it, at, ot, st, ct, lt, ut, dt, ft, pt, mt, ht;
function gt() {
  return (gt = e(() => {
    ((J = w()),
      Le(),
      (Y = T()),
      (X = 1),
      (rt = 5),
      (it = 10),
      (at = 0.25),
      (ot = 0.01),
      (st = 150),
      (ct = 16),
      (lt = 40),
      (ut = 4),
      (dt = 24),
      (ft = { x: 0, y: 0 }),
      (pt = { maxOffsetX: 0, maxOffsetY: 0 }),
      (mt = (0, J.createContext)(null)),
      (ht = Object.assign(Xe, {
        Canvas: nt,
        Toolbar: Ze,
        Stage: Qe,
        ZoomableStage: tt,
      })));
  }))();
}
function _t() {
  return (_t = e(() => {
    gt();
  }))();
}
function vt(e) {
  let t = (0, bt.c)(8),
    {
      zoomPercent: n,
      fitZoomPercent: r,
      onZoomPercentChange: i,
      onResetZoom: a,
    } = e,
    o;
  t[0] !== r || t[1] !== a || t[2] !== i || t[3] !== n
    ? ((o = (e) => {
        if (e.type === `reset-zoom`) {
          a();
          return;
        }
        let t = [..._, r].sort(yt),
          o = e.delta > 0 ? t.find((e) => e > n) : t.findLast((e) => e < n);
        o != null && i(o);
      }),
      (t[0] = r),
      (t[1] = a),
      (t[2] = i),
      (t[3] = n),
      (t[4] = o))
    : (o = t[4]);
  let s = (0, xt.useEffectEvent)(o),
    c;
  t[5] === s ? (c = t[6]) : ((c = () => R(s)), (t[5] = s), (t[6] = c));
  let l;
  return (
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = []), (t[7] = l))
      : (l = t[7]),
    (0, xt.useEffect)(c, l),
    null
  );
}
function yt(e, t) {
  return e - t;
}
var bt, xt;
function St() {
  return (St = e(() => {
    ((bt = he()), ge(), (xt = w()), F());
  }))();
}
var Ct, wt, Tt, Et;
function Dt() {
  return (Dt = e(() => {
    ((Ct = `_fallbackControls_8badz_1`),
      (wt = `_toolbarContents_8badz_6`),
      (Tt = `_editorControls_8badz_6`),
      (Et = { fallbackControls: Ct, toolbarContents: wt, editorControls: Tt }));
  }))();
}
function Ot(e) {
  let n = (0, At.c)(130),
    {
      mode: r,
      minimumImageHeight: a,
      alt: o,
      clipboardScope: s,
      src: c,
      hasImageRail: ee,
      hasNavigationGutters: u,
      overlayToolbarHeight: te,
      footerActions: d,
      imageId: p,
      imageRef: m,
      onImageError: ne,
      onImageEditSubmitted: h,
      previewOverlay: re,
      markupEditorRef: ie,
      standaloneMarkupComposer: ae,
      markupSourceConversationId: g,
      isSubmitting: _,
      referrerPolicy: oe,
      renderHeader: v,
      viewerHeaderHeight: y,
      renderToolbar: b,
      keepToolbarMounted: x,
      renderOverlay: C,
      showCommentTool: se,
      sizeControlContainer: ce,
      sourceImage: w,
      imageEditAttribution: le,
      chatGptConversationId: T,
      prepareNativeMarkup: E,
      tabId: ue,
      toolbarControls: D,
      trailingControls: de,
      toolbarVariant: fe,
      zoom: O,
      zoomControlContainer: k,
      viewerZoomControlContainer: A,
      onCancel: me,
      onViewportInteractionStart: he,
    } = e,
    j = ee !== void 0 && ee,
    ge = u !== void 0 && u,
    M = te === void 0 ? 0 : te,
    N = re !== void 0 && re,
    _e = y === void 0 ? 0 : y,
    P = x !== void 0 && x,
    F = fe === void 0 ? `compact` : fe,
    I = pe(),
    L = v != null || A !== void 0,
    R = L || k !== void 0,
    [z, ye] = (0, jt.useState)(null),
    [be, xe] = (0, jt.useState)(null),
    [Se, Ce] = (0, jt.useState)(null),
    [B, we] = (0, jt.useState)(null),
    V = (0, jt.useRef)(null),
    H = (0, jt.useRef)(null),
    [U, Te] = (0, jt.useState)(null),
    Ee;
  n[0] === m ? (Ee = n[1]) : ((Ee = i(m, Te)), (n[0] = m), (n[1] = Ee));
  let W = Ee,
    [G, De] = (0, jt.useState)(null),
    [K, Oe] = (0, jt.useState)(!1),
    ke;
  n[2] === ne ? (ke = n[3]) : ((ke = () => ne?.()), (n[2] = ne), (n[3] = ke));
  let Ae = (0, jt.useEffectEvent)(ke),
    je;
  n[4] !== U || n[5] !== Ae
    ? ((je = () => {
        if (U == null) return;
        let e = () => {
            U.naturalWidth > 0 &&
              U.naturalHeight > 0 &&
              (Oe(!1),
              De((e) =>
                e?.width === U.naturalWidth && e.height === U.naturalHeight
                  ? e
                  : { width: U.naturalWidth, height: U.naturalHeight },
              ));
          },
          t = () => {
            (Oe(!0), Ae());
          };
        return (
          U.addEventListener(`load`, e),
          U.addEventListener(`error`, t),
          e(),
          U.complete && U.naturalWidth === 0 && t(),
          () => {
            (U.removeEventListener(`load`, e),
              U.removeEventListener(`error`, t));
          }
        );
      }),
      (n[4] = U),
      (n[5] = Ae),
      (n[6] = je))
    : (je = n[6]);
  let Me;
  (n[7] === U ? (Me = n[8]) : ((Me = [U]), (n[7] = U), (n[8] = Me)),
    (0, jt.useEffect)(je, Me));
  let Ne = P ? Se : be,
    Pe;
  n[9] !== P || n[10] !== b || n[11] !== Ne
    ? ((Pe = (e) =>
        Ne == null || b == null
          ? null
          : (0, Mt.createPortal)(
              (0, Z.jsx)(`div`, {
                className: `contents`,
                "data-annotation-control": !0,
                onPointerDown: kt,
                children: P ? e : b(e),
              }),
              Ne,
            )),
      (n[9] = P),
      (n[10] = b),
      (n[11] = Ne),
      (n[12] = Pe))
    : (Pe = n[12]);
  let Fe = Pe,
    Ie = null;
  if (P && (r !== `markup` || R)) {
    let e;
    (n[13] !== r || n[14] !== b || n[15] !== D
      ? ((e =
          b != null && (D != null || r === `remove` || r === `markup`)
            ? b(
                (0, Z.jsxs)(`div`, {
                  className: l(`contents`, Et.toolbarContents),
                  children: [
                    (0, Z.jsx)(`div`, {
                      ref: Ce,
                      className: l(`contents`, Et.editorControls),
                    }),
                    (0, Z.jsx)(`div`, {
                      className: Et.fallbackControls,
                      inert: r === `markup` || r === `remove`,
                      children: D,
                    }),
                  ],
                }),
              )
            : D),
        (n[13] = r),
        (n[14] = b),
        (n[15] = D),
        (n[16] = e))
      : (e = n[16]),
      (Ie = e));
  } else if (!P && (r === `view` || r === `comment`) && D != null) {
    let e;
    (n[17] !== b || n[18] !== D
      ? ((e = b == null ? D : b(D)), (n[17] = b), (n[18] = D), (n[19] = e))
      : (e = n[19]),
      (Ie = e));
  }
  let q;
  n[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (e) => {
        if (
          e.defaultPrevented ||
          e.nativeEvent.isComposing ||
          V.current == null ||
          V.current.isReadOnly ||
          (e.target instanceof Element &&
            e.target.closest(`input, textarea, [contenteditable="true"]`))
        )
          return;
        let t = e.key.toLowerCase(),
          n = (e.metaKey || e.ctrlKey) && t === `z`,
          r = (n && e.shiftKey) || (e.ctrlKey && t === `y`);
        (n || r) &&
          (V.current.commitComment(),
          V.current.editor.commitPendingTextEdit(),
          (r ? V.current.editor.redo() : V.current.editor.undo()) &&
            (e.preventDefault(), e.stopPropagation()));
      }),
      (n[20] = q))
    : (q = n[20]);
  let Le;
  n[21] === v
    ? (Le = n[22])
    : ((Le =
        v == null
          ? null
          : (0, Z.jsx)(`div`, {
              className: `absolute inset-x-0 top-0 z-30`,
              children: v(
                (0, Z.jsx)(`span`, { ref: ye, className: `contents` }),
              ),
            })),
      (n[21] = v),
      (n[22] = Le));
  let Re = Ie,
    ze = j || ge ? `-inset-x-18` : `inset-x-0`,
    Be;
  n[23] === ze
    ? (Be = n[24])
    : ((Be = l(
        `absolute top-0 bottom-[calc(-1*var(--right-panel-composer-overlay-reserve,0px))] overflow-hidden`,
        ze,
      )),
      (n[23] = ze),
      (n[24] = Be));
  let Ve;
  n[25] !== L || n[26] !== k
    ? ((Ve =
        !L &&
        k === void 0 &&
        (0, Z.jsx)(`span`, { ref: ye, className: `contents` })),
      (n[25] = L),
      (n[26] = k),
      (n[27] = Ve))
    : (Ve = n[27]);
  let He = j || ge ? `inset-x-18` : `inset-x-0`,
    Ue;
  n[28] === He
    ? (Ue = n[29])
    : ((Ue = l(
        `absolute top-0 bottom-[var(--right-panel-composer-overlay-reserve,0px)]`,
        He,
      )),
      (n[28] = He),
      (n[29] = Ue));
  let We;
  n[30] !== L ||
  n[31] !== M ||
  n[32] !== N ||
  n[33] !== D ||
  n[34] !== _e ||
  n[35] !== O?.manualZoomPercent
    ? ((We =
        L && O?.manualZoomPercent == null
          ? {
              top: _e,
              marginBottom:
                N && D != null ? `calc(${M}px + var(--spacing) * 8)` : void 0,
            }
          : void 0),
      (n[30] = L),
      (n[31] = M),
      (n[32] = N),
      (n[33] = D),
      (n[34] = _e),
      (n[35] = O?.manualZoomPercent),
      (n[36] = We))
    : (We = n[36]);
  let Ge = 1 / I,
    Ke;
  n[37] === Ge
    ? (Ke = n[38])
    : ((Ke = { zoom: Ge }), (n[37] = Ge), (n[38] = Ke));
  let qe = w?.transparentBackground,
    Je;
  n[39] !== o || n[40] !== p || n[41] !== oe || n[42] !== c || n[43] !== qe
    ? ((Je = {
        id: p,
        src: c,
        alt: o,
        referrerPolicy: oe,
        transparentBackground: qe,
      }),
      (n[39] = o),
      (n[40] = p),
      (n[41] = oe),
      (n[42] = c),
      (n[43] = qe),
      (n[44] = Je))
    : (Je = n[44]);
  let Ye = a == null ? void 0 : a * I,
    Xe = O?.manualZoomPercent,
    Ze;
  n[45] === O
    ? (Ze = n[46])
    : ((Ze = (e) => {
        e == null ? O?.onZoomToFit() : O?.onZoomPercentChange(e);
      }),
      (n[45] = O),
      (n[46] = Ze));
  let Qe = r === `comment`,
    $e;
  n[47] === he
    ? ($e = n[48])
    : (($e = () => {
        he?.();
        let e = V.current;
        e == null ||
          e.isReadOnly ||
          (e.commitComment(),
          e.editor.getSnapshot().preview?.replaceObjectId == null
            ? e.editor.pointerCancel(void 0, { preserveReleasedErasure: !0 })
            : e.editor.pointerCommit(),
          e.editor.commitPendingTextEdit());
      }),
      (n[47] = he),
      (n[48] = $e));
  let et;
  n[49] !== r || n[50] !== G
    ? ((et = (e, t) => {
        let { imageRect: n } = t;
        if (r !== `markup`) return r === `view`;
        let i = V.current;
        if (i == null || G == null || i.isReadOnly) return !1;
        let a = i.editor,
          o = a.getSnapshot();
        if (
          o.activeTool !== `select` ||
          o.selectionId != null ||
          o.hasActiveGesture ||
          o.hasPendingTextEdit
        )
          return !1;
        let s = n.width / ((G.width * 1024) / Math.max(G.width, G.height)),
          c = e.currentTarget.getBoundingClientRect();
        return (
          a.getObjectAtPoint(
            {
              x: (e.clientX - c.left - n.left) / s,
              y: (e.clientY - c.top - n.top) / s,
            },
            10 / s,
            { viewportScale: s },
          ) == null
        );
      }),
      (n[49] = r),
      (n[50] = G),
      (n[51] = et))
    : (et = n[51]);
  let tt;
  n[52] !== K ||
  n[53] !== L ||
  n[54] !== N ||
  n[55] !== G ||
  n[56] !== F ||
  n[57] !== de ||
  n[58] !== A ||
  n[59] !== k ||
  n[60] !== z
    ? ((tt = (e) => {
        let {
            zoomPercent: n,
            fitZoomPercent: r,
            onZoomPercentChange: i,
            onResetZoom: a,
          } = e,
          o = A;
        if (
          (A === void 0 && (o = k === void 0 ? z : k),
          G == null || K || o == null)
        )
          return null;
        let s = (0, Z.jsx)(ve, {
            variant: F,
            children: (0, Z.jsx)(t, {
              variant: F,
              zoomPercent: Math.round(n),
              onZoomPercentChange: i,
              fitOption: { selected: n === r, onSelect: a },
            }),
          }),
          c = s;
        return (
          L
            ? (c = (0, Z.jsx)(S, {
                zoomOptions: [25, 50, 100, 150, 200],
                zoomPercent: Math.round(n),
                onZoomPercentChange: i,
                fitOption: { selected: n === r, onSelect: a },
              }))
            : k === void 0 &&
              (c = (0, Z.jsxs)(`div`, {
                className: `absolute top-2 right-2 z-40 flex items-center gap-1`,
                children: [s, de],
              })),
          (0, Mt.createPortal)(
            (0, Z.jsxs)(Z.Fragment, {
              children: [
                N
                  ? (0, Z.jsx)(vt, {
                      zoomPercent: n,
                      fitZoomPercent: r,
                      onZoomPercentChange: i,
                      onResetZoom: a,
                    })
                  : null,
                c,
              ],
            }),
            o,
          )
        );
      }),
      (n[52] = K),
      (n[53] = L),
      (n[54] = N),
      (n[55] = G),
      (n[56] = F),
      (n[57] = de),
      (n[58] = A),
      (n[59] = k),
      (n[60] = z),
      (n[61] = tt))
    : (tt = n[61]);
  let nt;
  n[62] !== o ||
  n[63] !== T ||
  n[64] !== s ||
  n[65] !== K ||
  n[66] !== d ||
  n[67] !== B ||
  n[68] !== le ||
  n[69] !== p ||
  n[70] !== _ ||
  n[71] !== L ||
  n[72] !== ie ||
  n[73] !== g ||
  n[74] !== r ||
  n[75] !== me ||
  n[76] !== h ||
  n[77] !== E ||
  n[78] !== Fe ||
  n[79] !== C ||
  n[80] !== b ||
  n[81] !== se ||
  n[82] !== G ||
  n[83] !== ce ||
  n[84] !== w ||
  n[85] !== c ||
  n[86] !== ae ||
  n[87] !== ue ||
  n[88] !== R ||
  n[89] !== be ||
  n[90] !== I
    ? ((nt = (e) =>
        G == null || K
          ? null
          : r === `markup`
            ? (0, Z.jsx)(
                Nt,
                {
                  ref: i(V, ie),
                  alt: o,
                  src: c,
                  sourceImage: w,
                  imageEditAttribution: le,
                  chatGptConversationId: T,
                  standaloneComposer: ae,
                  sourceConversationId: g,
                  prepareNativeMarkup: E,
                  tabId: ue,
                  isSubmitting: _,
                  imageSize: G,
                  viewport: e,
                  clipboardScope: s ?? (b == null ? void 0 : be),
                  showCommentTool: se,
                  sizeControlContainer: ce,
                  isUnifiedViewerEnabled: L,
                  renderToolbar: R ? Fe : void 0,
                  onCancel: me,
                  onImageEditSubmitted: h,
                },
                p,
              )
            : (0, Z.jsxs)(Z.Fragment, {
                children: [
                  C?.(e, G, Fe),
                  be != null && B != null && d != null
                    ? (0, Mt.createPortal)(
                        (0, Z.jsx)(`div`, {
                          className: `relative`,
                          style: {
                            bottom:
                              be.clientHeight -
                              (e.imageRect.top + e.imageRect.height) / I,
                          },
                          children: d,
                        }),
                        B,
                      )
                    : null,
                ],
              })),
      (n[62] = o),
      (n[63] = T),
      (n[64] = s),
      (n[65] = K),
      (n[66] = d),
      (n[67] = B),
      (n[68] = le),
      (n[69] = p),
      (n[70] = _),
      (n[71] = L),
      (n[72] = ie),
      (n[73] = g),
      (n[74] = r),
      (n[75] = me),
      (n[76] = h),
      (n[77] = E),
      (n[78] = Fe),
      (n[79] = C),
      (n[80] = b),
      (n[81] = se),
      (n[82] = G),
      (n[83] = ce),
      (n[84] = w),
      (n[85] = c),
      (n[86] = ae),
      (n[87] = ue),
      (n[88] = R),
      (n[89] = be),
      (n[90] = I),
      (n[91] = nt))
    : (nt = n[91]);
  let J;
  n[92] !== o ||
  n[93] !== W ||
  n[94] !== Ye ||
  n[95] !== Xe ||
  n[96] !== Ze ||
  n[97] !== Qe ||
  n[98] !== $e ||
  n[99] !== et ||
  n[100] !== tt ||
  n[101] !== nt
    ? ((J = (0, Z.jsx)(ht.ZoomableStage, {
        imageRef: W,
        minimumFitHeight: Ye,
        overflowViewportRef: H,
        defaultZoomPercent: Xe,
        onZoomPercentChange: Ze,
        zoomedImageLabel: o,
        unpadded: !0,
        panOnDrag: Qe,
        onViewportInteractionStart: $e,
        shouldPanOnPointerDown: et,
        renderZoomControls: tt,
        renderOverlay: nt,
      })),
      (n[92] = o),
      (n[93] = W),
      (n[94] = Ye),
      (n[95] = Xe),
      (n[96] = Ze),
      (n[97] = Qe),
      (n[98] = $e),
      (n[99] = et),
      (n[100] = tt),
      (n[101] = nt),
      (n[102] = J))
    : (J = n[102]);
  let Y;
  n[103] !== Je || n[104] !== J
    ? ((Y = (0, Z.jsx)(ht, { image: Je, children: J })),
      (n[103] = Je),
      (n[104] = J),
      (n[105] = Y))
    : (Y = n[105]);
  let X;
  n[106] !== Ke || n[107] !== Y
    ? ((X = (0, Z.jsx)(`div`, {
        className: `absolute top-0 left-0 h-full w-full`,
        style: Ke,
        children: Y,
      })),
      (n[106] = Ke),
      (n[107] = Y),
      (n[108] = X))
    : (X = n[108]);
  let rt;
  n[109] !== Ue || n[110] !== We || n[111] !== X
    ? ((rt = (0, Z.jsx)(`div`, { className: Ue, style: We, children: X })),
      (n[109] = Ue),
      (n[110] = We),
      (n[111] = X),
      (n[112] = rt))
    : (rt = n[112]);
  let it;
  n[113] !== Be || n[114] !== Ve || n[115] !== rt
    ? ((it = (0, Z.jsxs)(`div`, { ref: H, className: Be, children: [Ve, rt] })),
      (n[113] = Be),
      (n[114] = Ve),
      (n[115] = rt),
      (n[116] = it))
    : (it = n[116]);
  let at;
  n[117] !== _ || n[118] !== it || n[119] !== Ie
    ? ((at = (0, Z.jsxs)(`div`, {
        ref: xe,
        className: `relative min-h-0 flex-1`,
        inert: _,
        children: [Re, it],
      })),
      (n[117] = _),
      (n[118] = it),
      (n[119] = Ie),
      (n[120] = at))
    : (at = n[120]);
  let ot;
  n[121] === d
    ? (ot = n[122])
    : ((ot =
        d == null
          ? null
          : (0, Z.jsx)(`div`, { ref: we, className: `shrink-0` })),
      (n[121] = d),
      (n[122] = ot));
  let st;
  n[123] === K
    ? (st = n[124])
    : ((st =
        K &&
        (0, Z.jsx)(`div`, {
          role: `alert`,
          className: `absolute inset-x-0 bottom-0 p-4 text-sm text-danger`,
          children: (0, Z.jsx)(f, {
            id: `imageEditViewer.imageLoadError`,
            defaultMessage: `Could not load this image. Close and reopen the image to try again`,
            description: `The source image failed to load in the image viewer or editor`,
          }),
        })),
      (n[123] = K),
      (n[124] = st));
  let ct;
  return (
    n[125] !== Le || n[126] !== at || n[127] !== ot || n[128] !== st
      ? ((ct = (0, Z.jsxs)(`div`, {
          className: `relative flex min-h-0 flex-1 flex-col`,
          role: `presentation`,
          onKeyDown: q,
          children: [Le, at, ot, st],
        })),
        (n[125] = Le),
        (n[126] = at),
        (n[127] = ot),
        (n[128] = st),
        (n[129] = ct))
      : (ct = n[129]),
    ct
  );
}
function kt(e) {
  return e.stopPropagation();
}
var At, jt, Mt, Z, Nt;
function Pt() {
  return (Pt = e(() => {
    ((At = he()),
      L(),
      _t(),
      b(),
      (jt = w()),
      (Mt = h()),
      p(),
      le(),
      ne(),
      N(),
      u(),
      St(),
      y(),
      o(),
      j(),
      z(),
      Dt(),
      (Z = T()),
      (Nt = v(I, {
        fallback: (0, Z.jsx)(s, {}),
        errorFallback: ({ onCancel: e }) =>
          (0, Z.jsxs)(`div`, {
            className: `flex h-full flex-col items-center justify-center gap-4 p-4`,
            children: [
              (0, Z.jsx)(f, {
                id: `imageMarkup.loadError`,
                defaultMessage: `Could not load markup. Reload to try again`,
                description: `The image markup editor failed to download`,
              }),
              (0, Z.jsx)(d, {
                color: `secondary`,
                onClick: e,
                children: (0, Z.jsx)(f, {
                  id: `imageMarkup.back`,
                  defaultMessage: `Back to image`,
                  description: `Leave the failed image markup editor`,
                }),
              }),
            ],
          }),
      })));
  }))();
}
function Ft(e) {
  let t = (0, Ht.c)(126),
    {
      ref: n,
      imageSize: r,
      isSubmitting: i,
      onCancel: a,
      onSubmit: o,
      sizeControlContainer: s,
      renderToolbar: c,
      toolbarVariant: ee,
      viewport: u,
    } = e,
    p = ee === void 0 ? `compact` : ee,
    m = ae(),
    ne = pe(),
    h = p === `embedded`,
    re = (0, Ut.useRef)(null),
    g = (0, Ut.useRef)(null),
    [_, oe] = (0, Ut.useState)(Wt),
    [v, y] = (0, Ut.useState)(null),
    b;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = []), (t[0] = b))
    : (b = t[0]);
  let [x, S] = (0, Ut.useState)(b),
    C;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = []), (t[1] = C))
    : (C = t[1]);
  let [ce, w] = (0, Ut.useState)(C),
    le = x.length > 0 || ce.length > 0,
    T =
      u.imageRect.width > 0
        ? (_ * u.fitImageRect.width) / u.imageRect.width
        : _,
    ue = (Vt(r, _) * u.fitImageRect.width) / r.width,
    fe;
  t[2] === r
    ? (fe = t[3])
    : ((fe = (e, t) => {
        (S(e), w(t));
        let n = re.current;
        n != null && Lt(n, r, e, getComputedStyle(n).color);
      }),
      (t[2] = r),
      (t[3] = fe));
  let O = fe,
    k;
  t[4] !== r || t[5] !== x
    ? ((k = () => {
        let e = g.current;
        ((g.current = null), y(null));
        let t = re.current;
        e != null &&
          t != null &&
          (t.hasPointerCapture(e.pointerId) &&
            t.releasePointerCapture(e.pointerId),
          Lt(t, r, x, getComputedStyle(t).color));
      }),
      (t[4] = r),
      (t[5] = x),
      (t[6] = k))
    : (k = t[6]);
  let A = k,
    me;
  (t[7] === A
    ? (me = t[8])
    : ((me = () => ({ onViewportInteractionStart: A })),
      (t[7] = A),
      (t[8] = me)),
    (0, Ut.useImperativeHandle)(n, me));
  let he;
  t[9] !== A ||
  t[10] !== x ||
  t[11] !== O ||
  t[12] !== u.isInteracting ||
  t[13] !== u.isPanReady
    ? ((he = (e) => {
        let t = g.current;
        if (t != null && t.pointerId === e.pointerId) {
          if (e.defaultPrevented || u.isInteracting || u.isPanReady) {
            A();
            return;
          }
          ((g.current = null),
            e.currentTarget.hasPointerCapture(e.pointerId) &&
              e.currentTarget.releasePointerCapture(e.pointerId),
            O([...x, t.stroke], []));
        }
      }),
      (t[9] = A),
      (t[10] = x),
      (t[11] = O),
      (t[12] = u.isInteracting),
      (t[13] = u.isPanReady),
      (t[14] = he))
    : (he = t[14]);
  let j = he,
    ge;
  t[15] !== le || t[16] !== h
    ? ((ge = le
        ? null
        : (0, Q.jsx)(`span`, {
            className: l(
              `min-w-0 truncate leading-[18px] text-tertiary`,
              h ? `px-2.5 text-sm` : `px-1.5 text-base`,
            ),
            children: (0, Q.jsx)(f, {
              id: `imageSidePanel.removeHelper`,
              defaultMessage: `Brush over what you want to remove`,
              description: `Helper text shown while selecting an image area to remove.`,
            }),
          })),
      (t[15] = le),
      (t[16] = h),
      (t[17] = ge))
    : (ge = t[17]);
  let M = x.length === 0,
    N = !le,
    _e = h ? `large` : `default`,
    P = h ? `imageToolbar` : `composerSm`,
    F;
  t[18] === m
    ? (F = t[19])
    : ((F = m.formatMessage({
        id: `imageSidePanel.undoRemoveSelection`,
        defaultMessage: `Undo`,
        description: `Toolbar action that undoes the last brushed remove selection.`,
      })),
      (t[18] = m),
      (t[19] = F));
  let I;
  t[20] !== x || t[21] !== ce || t[22] !== O
    ? ((I = () => {
        let e = x.at(-1);
        e != null && O(x.slice(0, -1), [...ce, e]);
      }),
      (t[20] = x),
      (t[21] = ce),
      (t[22] = O),
      (t[23] = I))
    : (I = t[23]);
  let L;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, Q.jsx)(te, { "aria-hidden": !1, asset: ie })), (t[24] = L))
    : (L = t[24]);
  let R;
  t[25] !== N ||
  t[26] !== _e ||
  t[27] !== P ||
  t[28] !== F ||
  t[29] !== I ||
  t[30] !== M
    ? ((R = (0, Q.jsx)(d, {
        color: `ghostActive`,
        disabled: M,
        hidden: N,
        radius: _e,
        size: P,
        uniform: !0,
        "aria-label": F,
        onClick: I,
        children: L,
      })),
      (t[25] = N),
      (t[26] = _e),
      (t[27] = P),
      (t[28] = F),
      (t[29] = I),
      (t[30] = M),
      (t[31] = R))
    : (R = t[31]);
  let z = ce.length === 0,
    ye = !le,
    xe = h ? `large` : `default`,
    Ce = h ? `imageToolbar` : `composerSm`,
    B;
  t[32] === m
    ? (B = t[33])
    : ((B = m.formatMessage({
        id: `imageSidePanel.redoRemoveSelection`,
        defaultMessage: `Redo`,
        description: `Toolbar action that redoes the last undone remove selection.`,
      })),
      (t[32] = m),
      (t[33] = B));
  let we;
  t[34] !== x || t[35] !== ce || t[36] !== O
    ? ((we = () => {
        let e = ce.at(-1);
        e != null && O([...x, e], ce.slice(0, -1));
      }),
      (t[34] = x),
      (t[35] = ce),
      (t[36] = O),
      (t[37] = we))
    : (we = t[37]);
  let V;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Q.jsx)(te, {
        className: `-scale-x-100`,
        "aria-hidden": !1,
        asset: ie,
      })),
      (t[38] = V))
    : (V = t[38]);
  let H;
  t[39] !== z ||
  t[40] !== ye ||
  t[41] !== xe ||
  t[42] !== Ce ||
  t[43] !== B ||
  t[44] !== we
    ? ((H = (0, Q.jsx)(d, {
        color: `ghostActive`,
        disabled: z,
        hidden: ye,
        radius: xe,
        size: Ce,
        uniform: !0,
        "aria-label": B,
        onClick: we,
        children: V,
      })),
      (t[39] = z),
      (t[40] = ye),
      (t[41] = xe),
      (t[42] = Ce),
      (t[43] = B),
      (t[44] = we),
      (t[45] = H))
    : (H = t[45]);
  let U = h
      ? void 0
      : `!border-transparent !bg-chart-blue !text-base !text-inverse enabled:hover:!bg-chart-blue/90 data-[state=open]:!bg-chart-blue/90`,
    Te = x.length === 0 || i,
    Ee = h ? `dialog` : `composerSm`,
    W;
  t[46] !== r || t[47] !== o || t[48] !== x
    ? ((W = () => {
        x.length > 0 && o(Bt(r, x));
      }),
      (t[46] = r),
      (t[47] = o),
      (t[48] = x),
      (t[49] = W))
    : (W = t[49]);
  let G;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, Q.jsx)(f, {
        id: `imageSidePanel.sendRemoveSelection`,
        defaultMessage: `Send`,
        description: `Toolbar action that submits the selected image area to remove.`,
      })),
      (t[50] = G))
    : (G = t[50]);
  let De;
  t[51] !== i || t[52] !== U || t[53] !== Te || t[54] !== Ee || t[55] !== W
    ? ((De = (0, Q.jsx)(d, {
        className: U,
        color: `primary`,
        disabled: Te,
        loading: i,
        size: Ee,
        onClick: W,
        children: G,
      })),
      (t[51] = i),
      (t[52] = U),
      (t[53] = Te),
      (t[54] = Ee),
      (t[55] = W),
      (t[56] = De))
    : (De = t[56]);
  let K = h ? `ghostActive` : `ghostTertiary`,
    Oe = h ? `large` : `default`,
    ke = h ? `imageToolbar` : `composerSm`,
    Ae;
  t[57] === m
    ? (Ae = t[58])
    : ((Ae = m.formatMessage({
        id: `imageSidePanel.cancelRemoveMode`,
        defaultMessage: `Cancel`,
        description: `Toolbar action that exits image remove mode.`,
      })),
      (t[57] = m),
      (t[58] = Ae));
  let je;
  t[59] === h
    ? (je = t[60])
    : ((je = h
        ? (0, Q.jsx)(se, {})
        : (0, Q.jsx)(D, {
            legacyIcon: de,
            asset16: E,
            legacyClassName: `icon-2xs`,
            "aria-hidden": !0,
          })),
      (t[59] = h),
      (t[60] = je));
  let Me;
  t[61] !== a ||
  t[62] !== K ||
  t[63] !== Oe ||
  t[64] !== ke ||
  t[65] !== Ae ||
  t[66] !== je
    ? ((Me = (0, Q.jsx)(d, {
        color: K,
        radius: Oe,
        size: ke,
        uniform: !0,
        "aria-label": Ae,
        onClick: a,
        children: je,
      })),
      (t[61] = a),
      (t[62] = K),
      (t[63] = Oe),
      (t[64] = ke),
      (t[65] = Ae),
      (t[66] = je),
      (t[67] = Me))
    : (Me = t[67]);
  let Ne;
  t[68] !== R || t[69] !== H || t[70] !== De || t[71] !== Me || t[72] !== ge
    ? ((Ne = (0, Q.jsxs)(Q.Fragment, { children: [ge, R, H, De, Me] })),
      (t[68] = R),
      (t[69] = H),
      (t[70] = De),
      (t[71] = Me),
      (t[72] = ge),
      (t[73] = Ne))
    : (Ne = t[73]);
  let Pe = Ne,
    Fe;
  t[74] !== Pe || t[75] !== p
    ? ((Fe = (0, Q.jsx)(ve, {
        className: `pointer-events-auto`,
        variant: p,
        children: Pe,
      })),
      (t[74] = Pe),
      (t[75] = p),
      (t[76] = Fe))
    : (Fe = t[76]);
  let Ie;
  t[77] !== c || t[78] !== Fe
    ? ((Ie = c(Fe)), (t[77] = c), (t[78] = Fe), (t[79] = Ie))
    : (Ie = t[79]);
  let q = u.imageRect,
    Le;
  t[80] === m
    ? (Le = t[81])
    : ((Le = m.formatMessage({
        id: `imageSidePanel.removeSurface`,
        defaultMessage: `Mark areas to remove`,
        description: `Accessible label for the image surface where users brush over areas to remove.`,
      })),
      (t[80] = m),
      (t[81] = Le));
  let Re = !u.isPanReady && !u.isInteracting && `cursor-none`,
    ze;
  t[82] === Re
    ? (ze = t[83])
    : ((ze = l(
        `absolute inset-0 h-full w-full touch-none text-info opacity-50`,
        Re,
      )),
      (t[82] = Re),
      (t[83] = ze));
  let Be;
  t[84] !== T ||
  t[85] !== r ||
  t[86] !== u.isInteracting ||
  t[87] !== u.isPanReady
    ? ((Be = (e) => {
        if (
          e.defaultPrevented ||
          e.button !== 0 ||
          u.isInteracting ||
          u.isPanReady ||
          (e.pointerType === `touch` && !e.isPrimary)
        )
          return;
        let t = It(e);
        t != null &&
          (y(t),
          (g.current = {
            pointerId: e.pointerId,
            stroke: { brushSize: T, points: [t] },
          }),
          e.currentTarget.setPointerCapture(e.pointerId),
          zt(
            e.currentTarget,
            r,
            t,
            t,
            T,
            getComputedStyle(e.currentTarget).color,
          ));
      }),
      (t[84] = T),
      (t[85] = r),
      (t[86] = u.isInteracting),
      (t[87] = u.isPanReady),
      (t[88] = Be))
    : (Be = t[88]);
  let Ve;
  t[89] !== r || t[90] !== u.isInteracting || t[91] !== u.isPanReady
    ? ((Ve = (e) => {
        if (u.isInteracting || u.isPanReady) return;
        let t = It(e);
        y(t);
        let n = g.current;
        if (n == null || n.pointerId !== e.pointerId || t == null) return;
        let i = n.stroke.points.at(-1);
        i != null &&
          (n.stroke.points.push(t),
          zt(
            e.currentTarget,
            r,
            i,
            t,
            n.stroke.brushSize,
            getComputedStyle(e.currentTarget).color,
          ));
      }),
      (t[89] = r),
      (t[90] = u.isInteracting),
      (t[91] = u.isPanReady),
      (t[92] = Ve))
    : (Ve = t[92]);
  let He;
  t[93] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((He = () => {
        y(null);
      }),
      (t[93] = He))
    : (He = t[93]);
  let Ue;
  t[94] !== A ||
  t[95] !== j ||
  t[96] !== r.height ||
  t[97] !== r.width ||
  t[98] !== Le ||
  t[99] !== ze ||
  t[100] !== Be ||
  t[101] !== Ve
    ? ((Ue = (0, Q.jsx)(`canvas`, {
        ref: re,
        "aria-label": Le,
        className: ze,
        height: r.height,
        width: r.width,
        onPointerDown: Be,
        onPointerMove: Ve,
        onPointerUp: j,
        onPointerCancel: A,
        onLostPointerCapture: A,
        onPointerLeave: He,
      })),
      (t[94] = A),
      (t[95] = j),
      (t[96] = r.height),
      (t[97] = r.width),
      (t[98] = Le),
      (t[99] = ze),
      (t[100] = Be),
      (t[101] = Ve),
      (t[102] = Ue))
    : (Ue = t[102]);
  let We;
  t[103] !== v ||
  t[104] !== ue ||
  t[105] !== u.isInteracting ||
  t[106] !== u.isPanReady
    ? ((We =
        v != null && !u.isInteracting && !u.isPanReady
          ? (0, Q.jsx)(`div`, {
              "aria-hidden": !0,
              className: `pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-text/20`,
              style: {
                height: ue,
                left: `${v.x * 100}%`,
                top: `${v.y * 100}%`,
                width: ue,
              },
            })
          : null),
      (t[103] = v),
      (t[104] = ue),
      (t[105] = u.isInteracting),
      (t[106] = u.isPanReady),
      (t[107] = We))
    : (We = t[107]);
  let Ge;
  t[108] !== Ue || t[109] !== We || t[110] !== u.imageRect
    ? ((Ge = (0, Q.jsx)(`div`, {
        className: `absolute inset-0 overflow-hidden`,
        children: (0, Q.jsxs)(`div`, {
          className: `absolute`,
          style: q,
          children: [Ue, We],
        }),
      })),
      (t[108] = Ue),
      (t[109] = We),
      (t[110] = u.imageRect),
      (t[111] = Ge))
    : (Ge = t[111]);
  let Ke;
  t[112] === m
    ? (Ke = t[113])
    : ((Ke = m.formatMessage({
        id: `imageSidePanel.removeBrushSize`,
        defaultMessage: `Brush size`,
        description: `Accessible label for the slider that changes the remove selection brush size.`,
      })),
      (t[112] = m),
      (t[113] = Ke));
  let qe;
  t[114] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = (e) => {
        (y(null), oe(e));
      }),
      (t[114] = qe))
    : (qe = t[114]);
  let Je;
  t[115] !== _ || t[116] !== Ke
    ? ((Je = (0, Q.jsx)(be, {
        className: `max-h-[100cqh]`,
        "aria-label": Ke,
        disabled: !1,
        max: Gt,
        min: Kt,
        name: `remove-brush-size`,
        value: _,
        onValueChange: qe,
      })),
      (t[115] = _),
      (t[116] = Ke),
      (t[117] = Je))
    : (Je = t[117]);
  let Ye;
  t[118] !== s || t[119] !== Je || t[120] !== ne
    ? ((Ye = (0, Q.jsx)(Se, { container: s, zoom: ne, children: Je })),
      (t[118] = s),
      (t[119] = Je),
      (t[120] = ne),
      (t[121] = Ye))
    : (Ye = t[121]);
  let Xe;
  return (
    t[122] !== Ie || t[123] !== Ge || t[124] !== Ye
      ? ((Xe = (0, Q.jsxs)(`div`, {
          className: `relative h-full w-full`,
          children: [Ie, Ge, Ye],
        })),
        (t[122] = Ie),
        (t[123] = Ge),
        (t[124] = Ye),
        (t[125] = Xe))
      : (Xe = t[125]),
    Xe
  );
}
function It(e) {
  let t = e.currentTarget.getBoundingClientRect();
  return t.width <= 0 || t.height <= 0
    ? null
    : { x: (e.clientX - t.left) / t.width, y: (e.clientY - t.top) / t.height };
}
function Lt(e, t, n, r) {
  ((e.width = t.width), (e.height = t.height));
  for (let i of n) Rt(e, t, i, r);
}
function Rt(e, t, n, r) {
  for (let i = 0; i < n.points.length; i += 1) {
    let a = n.points[i];
    a != null && zt(e, t, n.points[i - 1] ?? a, a, n.brushSize, r);
  }
}
function zt(e, t, n, r, i, a) {
  let o = e.getContext(`2d`);
  if (o == null) return;
  let s = n.x * t.width,
    c = n.y * t.height,
    l = r.x * t.width,
    ee = r.y * t.height,
    u = Vt(t, i);
  if (s === l && c === ee) {
    ((o.fillStyle = a),
      o.beginPath(),
      o.arc(s, c, u / 2, 0, Math.PI * 2),
      o.fill());
    return;
  }
  ((o.strokeStyle = a),
    (o.lineCap = `round`),
    (o.lineJoin = `round`),
    (o.lineWidth = u),
    o.beginPath(),
    o.moveTo(s, c),
    o.lineTo(l, ee),
    o.stroke());
}
function Bt(e, t) {
  let n = document.createElement(`canvas`);
  ((n.width = e.width), (n.height = e.height));
  let r = n.getContext(`2d`);
  if (r == null) return ``;
  ((r.fillStyle = `black`), r.fillRect(0, 0, e.width, e.height));
  for (let r of t) Rt(n, e, r, `white`);
  return n.toDataURL(`image/png`);
}
function Vt(e, t) {
  return (Math.min(e.width, e.height) * t) / qt;
}
var Ht, Ut, Q, Wt, Gt, Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Ht = he()),
      _e(),
      m(),
      b(),
      (Ut = w()),
      p(),
      le(),
      ne(),
      ye(),
      re(),
      M(),
      C(),
      A(),
      xe(),
      z(),
      (Q = T()),
      (Wt = 70),
      (Gt = 130),
      (Kt = 5),
      (qt = 500));
  }))();
}
var Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    (w(),
      (Yt = T()),
      (Xt = (e) =>
        (0, Yt.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Yt.jsx)(`path`, {
            d: `M16.0015 7.33334C16.0015 6.62231 16.0016 6.12897 15.9702 5.74545C15.9472 5.4635 15.9094 5.27399 15.8579 5.13022L15.8022 5.00034C15.6483 4.69823 15.4139 4.4452 15.1265 4.26889L14.9995 4.19858C14.8415 4.11812 14.63 4.0613 14.2544 4.03061C13.8709 3.99929 13.3774 3.99838 12.6665 3.99838H7.3335C6.62246 3.99838 6.12913 3.99928 5.74561 4.03061C5.3699 4.06131 5.1585 4.11807 5.00049 4.19858C4.65524 4.3745 4.37465 4.65509 4.19873 5.00034C4.11822 5.15834 4.06146 5.36975 4.03076 5.74545C3.99943 6.12897 3.99854 6.62231 3.99854 7.33334V12.6664C3.99854 13.3772 3.99945 13.8708 4.03076 14.2542C4.06145 14.6298 4.11827 14.8414 4.19873 14.9994L4.26904 15.1263C4.44535 15.4137 4.69838 15.6482 5.00049 15.8021L5.13037 15.8578C5.27414 15.9092 5.46365 15.947 5.74561 15.9701C6.12912 16.0014 6.62246 16.0013 7.3335 16.0013H12.6665C13.3774 16.0013 13.8709 16.0014 14.2544 15.9701C14.6298 15.9394 14.8415 15.8825 14.9995 15.8021C15.3448 15.6262 15.6263 15.3446 15.8022 14.9994L15.8579 14.8695C15.9093 14.7257 15.9472 14.536 15.9702 14.2542C16.0015 13.8708 16.0015 13.3772 16.0015 12.6664V7.33334ZM17.3315 12.6664C17.3315 13.3554 17.3322 13.9124 17.2954 14.3626C17.2627 14.7636 17.1977 15.1248 17.0532 15.4613L16.9868 15.6039C16.6834 16.1992 16.1993 16.6833 15.604 16.9867C15.2272 17.1786 14.8208 17.2578 14.3628 17.2953C13.9126 17.332 13.3555 17.3314 12.6665 17.3314H7.3335C6.64441 17.3314 6.08745 17.332 5.63721 17.2953C5.23652 17.2625 4.87587 17.1973 4.53955 17.0531L4.39697 16.9867C3.87586 16.7211 3.43936 16.3174 3.13525 15.8216L3.01318 15.6039C2.82122 15.2271 2.74201 14.8206 2.70459 14.3626C2.66782 13.9124 2.66846 13.3553 2.66846 12.6664V7.33334C2.66846 6.64425 2.6678 6.0873 2.70459 5.63706C2.742 5.17926 2.82138 4.77344 3.01318 4.39682C3.31662 3.80129 3.80144 3.31647 4.39697 3.01303C4.77359 2.82123 5.17942 2.74185 5.63721 2.70444C6.08745 2.66765 6.6444 2.66831 7.3335 2.66831H12.6665C13.3555 2.66831 13.9126 2.66767 14.3628 2.70444C14.8208 2.74186 15.2272 2.82106 15.604 3.01303L15.8218 3.1351C16.3176 3.4392 16.7213 3.8757 16.9868 4.39682L17.0532 4.5394C17.1975 4.87572 17.2627 5.23637 17.2954 5.63706C17.3322 6.0873 17.3315 6.64425 17.3315 7.33334V12.6664Z`,
          }),
        })));
  }))();
}
var Qt, $t;
function en() {
  return (en = e(() => {
    (w(),
      (Qt = T()),
      ($t = (e) =>
        (0, Qt.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, Qt.jsx)(`path`, {
            d: `M15.1687 6.5C15.1687 5.78896 15.1678 5.29563 15.1365 4.91211C15.1134 4.6301 15.0756 4.44066 15.0242 4.29688L14.9685 4.16699C14.8145 3.8648 14.5803 3.61186 14.2927 3.43555L14.1667 3.36524C14.0088 3.28475 13.7971 3.22797 13.4216 3.19727C13.0382 3.16594 12.5446 3.16504 11.8337 3.16504H8.16675C7.45571 3.16504 6.96238 3.16593 6.57886 3.19727C6.20315 3.22797 5.99175 3.28473 5.83374 3.36524C5.4885 3.54116 5.2079 3.82175 5.03198 4.16699C4.95147 4.325 4.89472 4.5364 4.86401 4.91211C4.83268 5.29563 4.83179 5.78896 4.83179 6.5V13.5C4.83179 14.211 4.83268 14.7044 4.86401 15.0879C4.89472 15.4636 4.95147 15.675 5.03198 15.833L5.1023 15.959C5.27861 16.2466 5.53148 16.4807 5.83374 16.6348L5.96362 16.6914C6.10737 16.7428 6.297 16.7797 6.57886 16.8027C6.96238 16.8341 7.45571 16.835 8.16675 16.835H11.8337C12.5446 16.835 13.0382 16.8341 13.4216 16.8027C13.7971 16.772 14.0088 16.7153 14.1667 16.6348L14.2927 16.5645C14.5803 16.3881 14.8145 16.1352 14.9685 15.833L15.0242 15.7031C15.0756 15.5593 15.1134 15.3699 15.1365 15.0879C15.1678 14.7044 15.1687 14.211 15.1687 13.5V6.5ZM16.4988 13.5C16.4988 14.1891 16.4985 14.746 16.4617 15.1963C16.4289 15.5969 16.3647 15.9577 16.2205 16.2939L16.1531 16.4365C15.8875 16.9577 15.484 17.3941 14.988 17.6982L14.7703 17.8203C14.3937 18.0122 13.9878 18.0915 13.53 18.1289C13.0799 18.1657 12.5227 18.165 11.8337 18.165H8.16675C7.47766 18.165 6.9207 18.1657 6.47046 18.1289C6.06981 18.0962 5.70909 18.031 5.3728 17.8867L5.23023 17.8203C4.70919 17.5548 4.2726 17.151 3.96851 16.6553L3.84644 16.4365C3.65463 16.0599 3.57525 15.6541 3.53784 15.1963C3.50106 14.746 3.50171 14.1891 3.50171 13.5V6.5C3.50171 5.81091 3.50106 5.25395 3.53784 4.80371C3.57525 4.34592 3.65463 3.94009 3.84644 3.56348C4.14988 2.96794 4.63469 2.48313 5.23023 2.17969C5.60684 1.98788 6.01267 1.90851 6.47046 1.87109C6.9207 1.83431 7.47766 1.83496 8.16675 1.83496H11.8337C12.5227 1.83496 13.0799 1.83431 13.53 1.87109C13.9878 1.90853 14.3937 1.98783 14.7703 2.17969L14.988 2.30176C15.484 2.60587 15.8875 3.04228 16.1531 3.56348L16.2205 3.70606C16.3647 4.0423 16.4289 4.40313 16.4617 4.80371C16.4985 5.25395 16.4988 5.81091 16.4988 6.5V13.5Z`,
          }),
        })));
  }))();
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    (w(),
      (tn = T()),
      (nn = (e) =>
        (0, tn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, tn.jsx)(`path`, {
            d: `M16.835 8.16666C16.835 7.45562 16.8341 6.96229 16.8027 6.57877C16.7797 6.29691 16.7428 6.10728 16.6914 5.96353L16.6348 5.83365C16.4807 5.53139 16.2466 5.27852 15.959 5.1022L15.833 5.03189C15.675 4.95138 15.4636 4.89462 15.0879 4.86392C14.7044 4.83259 14.211 4.8317 13.5 4.8317H6.5C5.78896 4.8317 5.29563 4.83259 4.91211 4.86392C4.5364 4.89462 4.325 4.95138 4.16699 5.03189C3.82175 5.20781 3.54116 5.48841 3.36524 5.83365C3.28473 5.99166 3.22797 6.20306 3.19727 6.57877C3.16593 6.96229 3.16504 7.45562 3.16504 8.16666V11.8336C3.16504 12.5445 3.16594 13.0381 3.19727 13.4215C3.22797 13.797 3.28475 14.0087 3.36524 14.1667L3.43555 14.2926C3.61186 14.5802 3.8648 14.8144 4.16699 14.9684L4.29688 15.0241C4.44066 15.0756 4.6301 15.1133 4.91211 15.1364C5.29563 15.1677 5.78896 15.1686 6.5 15.1686H13.5C14.211 15.1686 14.7044 15.1677 15.0879 15.1364C15.4635 15.1057 15.675 15.0489 15.833 14.9684L15.959 14.8971C16.2464 14.7209 16.4808 14.4687 16.6348 14.1667L16.6914 14.0358C16.7427 13.8922 16.7797 13.7028 16.8027 13.4215C16.8341 13.0381 16.835 12.5445 16.835 11.8336V8.16666ZM18.165 11.8336C18.165 12.5226 18.1657 13.0798 18.1289 13.5299C18.0961 13.9306 18.031 14.2913 17.8867 14.6276L17.8203 14.7702C17.5549 15.2911 17.1509 15.7268 16.6553 16.0309L16.4365 16.153C16.0598 16.3449 15.6542 16.4242 15.1963 16.4616C14.746 16.4984 14.1891 16.4987 13.5 16.4987H6.5C5.81091 16.4987 5.25395 16.4984 4.80371 16.4616C4.40313 16.4288 4.0423 16.3646 3.70606 16.2204L3.56348 16.153C3.04228 15.8874 2.60587 15.4839 2.30176 14.9879L2.17969 14.7702C1.98783 14.3936 1.90853 13.9877 1.87109 13.5299C1.83431 13.0798 1.83496 12.5226 1.83496 11.8336V8.16666C1.83496 7.47757 1.83431 6.92061 1.87109 6.47037C1.90851 6.01258 1.98788 5.60675 2.17969 5.23013C2.48313 4.6346 2.96794 4.14978 3.56348 3.84634C3.94009 3.65454 4.34592 3.57516 4.80371 3.53775C5.25395 3.50096 5.81091 3.50162 6.5 3.50162H13.5C14.1891 3.50162 14.746 3.50096 15.1963 3.53775C15.6541 3.57516 16.0599 3.65454 16.4365 3.84634L16.6553 3.96842C17.151 4.27251 17.5548 4.7091 17.8203 5.23013L17.8867 5.37271C18.031 5.709 18.0962 6.06972 18.1289 6.47037C18.1657 6.92061 18.165 7.47756 18.165 8.16666V11.8336Z`,
          }),
        })));
  }))();
}
var an, on;
function sn() {
  return (sn = e(() => {
    (w(),
      (an = T()),
      (on = (e) =>
        (0, an.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, an.jsx)(`path`, {
            d: `M9.16504 2.33154C8.454 2.33154 7.96067 2.33243 7.57715 2.36377C7.29514 2.38681 7.1057 2.4246 6.96191 2.47607L6.83203 2.53174C6.52984 2.68571 6.2769 2.91997 6.10059 3.20752L6.03027 3.3335C5.94979 3.49146 5.89301 3.70311 5.86231 4.07861C5.83098 4.46207 5.83008 4.95564 5.83008 5.6665V14.3335C5.83008 15.0445 5.83097 15.5379 5.86231 15.9214C5.89301 16.2971 5.94977 16.5085 6.03027 16.6665C6.2062 17.0117 6.48679 17.2923 6.83203 17.4683C6.99004 17.5488 7.20144 17.6055 7.57715 17.6362C7.96067 17.6676 8.454 17.6685 9.16504 17.6685L10.835 17.7056C11.546 17.7056 12.0393 17.7047 12.4229 17.6733C12.7986 17.6426 13.01 17.5859 13.168 17.5054L13.2939 17.4351C13.5816 17.2587 13.8157 17.0059 13.9697 16.7036L14.0264 16.5737C14.0778 16.43 14.1147 16.2404 14.1377 15.9585C14.169 15.575 14.1699 15.0816 14.1699 14.3706V5.70361C14.1699 4.99275 14.169 4.49918 14.1377 4.11572C14.107 3.74022 14.0502 3.52857 13.9697 3.3706L13.8994 3.24463C13.7231 2.95708 13.4702 2.72282 13.168 2.56885L13.0381 2.51318C12.8943 2.46171 12.7049 2.42392 12.4229 2.40088C12.0393 2.36954 11.546 2.36865 10.835 2.36865L9.16504 2.33154ZM10.835 1.03857C11.5241 1.03857 12.081 1.0389 12.5312 1.07568C12.9318 1.10842 13.2927 1.1727 13.6289 1.31689L13.7715 1.38428C14.2927 1.64984 14.7291 2.05339 15.0332 2.54932L15.1553 2.76709C15.3471 3.14369 15.4264 3.54956 15.4639 4.00732C15.5006 4.45749 15.5 5.01467 15.5 5.70361V14.3706C15.5 15.0597 15.5007 15.6167 15.4639 16.0669C15.4311 16.4675 15.3659 16.8283 15.2217 17.1646L15.1553 17.3071C14.8898 17.8282 14.4859 18.2648 13.9902 18.5688L13.7715 18.6909C13.3949 18.8827 12.989 18.9621 12.5312 18.9995C12.081 19.0363 11.5241 19.0356 10.835 19.0356L9.16504 18.9985C8.47595 18.9985 7.91899 18.9992 7.46875 18.9624C7.01096 18.925 6.60513 18.8456 6.22852 18.6538C5.63298 18.3504 5.14817 17.8656 4.84473 17.27C4.65292 16.8934 4.57355 16.4876 4.53613 16.0298C4.49935 15.5795 4.5 15.0226 4.5 14.3335V5.6665C4.5 4.97756 4.49935 4.42038 4.53613 3.97021C4.57356 3.51245 4.65287 3.10658 4.84473 2.72998L4.9668 2.51221C5.2709 2.01628 5.70732 1.61273 6.22852 1.34717L6.37109 1.27979C6.70734 1.13559 7.06817 1.07131 7.46875 1.03857C7.91899 1.00179 8.47595 1.00146 9.16504 1.00146L10.835 1.03857Z`,
          }),
        })));
  }))();
}
var cn, ln;
function un() {
  return (un = e(() => {
    (w(),
      (cn = T()),
      (ln = (e) =>
        (0, cn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, cn.jsx)(`path`, {
            d: `M17.6685 9C17.6685 8.28896 17.6676 7.79563 17.6362 7.41211C17.6132 7.1301 17.5754 6.94066 17.5239 6.79688L17.4683 6.66699C17.3143 6.3648 17.08 6.11186 16.7925 5.93555L16.6665 5.86524C16.5085 5.78475 16.2969 5.72797 15.9214 5.69727C15.5379 5.66594 15.0444 5.66504 14.3335 5.66504H5.6665C4.95547 5.66504 4.46213 5.66593 4.07861 5.69727C3.70291 5.72797 3.4915 5.78473 3.3335 5.86524C2.98825 6.04116 2.70766 6.32175 2.53174 6.66699C2.45123 6.825 2.39447 7.0364 2.36377 7.41211C2.33244 7.79563 2.33154 8.28896 2.33154 9V11C2.33154 11.711 2.33244 12.2044 2.36377 12.5879C2.39447 12.9636 2.45123 13.175 2.53174 13.333L2.60205 13.459C2.77837 13.7466 3.03124 13.9807 3.3335 14.1348L3.46338 14.1914C3.60713 14.2428 3.79676 14.2797 4.07861 14.3027C4.46213 14.3341 4.95547 14.335 5.6665 14.335H14.3335C15.0444 14.335 15.5379 14.3341 15.9214 14.3027C16.2969 14.272 16.5085 14.2153 16.6665 14.1348L16.7925 14.0645C17.08 13.8881 17.3143 13.6352 17.4683 13.333L17.5239 13.2031C17.5754 13.0593 17.6132 12.8699 17.6362 12.5879C17.6676 12.2044 17.6685 11.711 17.6685 11V9ZM18.9985 11C18.9985 11.6891 18.9982 12.246 18.9614 12.6963C18.9287 13.0969 18.8644 13.4577 18.7202 13.7939L18.6528 13.9365C18.3873 14.4577 17.9837 14.8941 17.4878 15.1982L17.27 15.3203C16.8934 15.5122 16.4876 15.5915 16.0298 15.6289C15.5796 15.6657 15.0224 15.665 14.3335 15.665H5.6665C4.97741 15.665 4.42046 15.6657 3.97022 15.6289C3.56957 15.5962 3.20885 15.531 2.87256 15.3867L2.72998 15.3203C2.20895 15.0548 1.77236 14.651 1.46826 14.1553L1.34619 13.9365C1.15439 13.5599 1.07501 13.1541 1.0376 12.6963C1.00081 12.246 1.00147 11.6891 1.00147 11V9C1.00147 8.31091 1.00081 7.75395 1.0376 7.30371C1.07501 6.84592 1.15439 6.44009 1.34619 6.06348C1.64963 5.46794 2.13445 4.98313 2.72998 4.67969C3.1066 4.48788 3.51242 4.40851 3.97022 4.37109C4.42046 4.33431 4.97741 4.33496 5.6665 4.33496H14.3335C15.0224 4.33496 15.5796 4.33431 16.0298 4.37109C16.4876 4.40853 16.8934 4.48783 17.27 4.67969L17.4878 4.80176C17.9837 5.10587 18.3873 5.54228 18.6528 6.06348L18.7202 6.20606C18.8644 6.5423 18.9287 6.90313 18.9614 7.30371C18.9982 7.75395 18.9985 8.31091 18.9985 9V11Z`,
          }),
        })));
  }))();
}
var dn, fn;
function pn() {
  return (pn = e(() => {
    (w(),
      (dn = T()),
      (fn = (e) =>
        (0, dn.jsx)(`svg`, {
          width: 20,
          height: 20,
          viewBox: `0 0 20 20`,
          fill: `currentColor`,
          xmlns: `http://www.w3.org/2000/svg`,
          ...e,
          children: (0, dn.jsx)(`path`, {
            fillRule: `evenodd`,
            clipRule: `evenodd`,
            d: `M14.667 4.80762C15.6931 4.80779 16.5252 5.63994 16.5254 6.66602V13.333C16.5254 14.3592 15.6932 15.1912 14.667 15.1914H5.33301C4.30683 15.1912 3.47461 14.3592 3.47461 13.333V6.66602C3.47478 5.63994 4.30694 4.80779 5.33301 4.80762H14.667ZM5.33301 5.8584C4.88683 5.85857 4.52557 6.21984 4.52539 6.66602V8.99414C4.76984 8.87578 5.04327 8.80767 5.33301 8.80762H10.667C11.6931 8.80779 12.5252 9.63995 12.5254 10.666V13.333C12.5254 13.6232 12.4566 13.8969 12.3379 14.1416H14.667C15.1133 14.1414 15.4746 13.7793 15.4746 13.333V6.66602C15.4744 6.21984 15.1132 5.85857 14.667 5.8584H5.33301ZM5.33301 9.8584C4.88684 9.85857 4.52557 10.2198 4.52539 10.666V13.333C4.52539 13.7793 4.88673 14.1414 5.33301 14.1416H10.667C11.1133 14.1414 11.4746 13.7793 11.4746 13.333V10.666C11.4744 10.2198 11.1132 9.85857 10.667 9.8584H5.33301Z`,
          }),
        })));
  }))();
}
function mn(e) {
  let t = (0, hn.c)(93),
    {
      canEditImage: r,
      downloadAction: i,
      isLoading: a,
      isSubmittingBackgroundRemoval: o,
      isSubmittingResize: s,
      onComment: u,
      onMarkup: p,
      showComment: m,
      onErase: ne,
      onRemoveBackground: h,
      onResize: re,
      resizeMenuOpen: ie,
      onResizeMenuOpenChange: _,
      variant: v,
    } = e,
    y = m === void 0 || m,
    b = ae(),
    x = v === `embedded`,
    S = v === `imageTools`,
    C = x
      ? `[@container_(max-width:450px)]:sr-only`
      : `[@container_(max-width:630px)]:sr-only`,
    se = x ? `ghostSecondary` : `ghostActive`,
    w = x || S ? `imageToolbar` : `composerSm`,
    le = x ? `large` : `default`,
    T;
  t[0] !== se || t[1] !== w || t[2] !== le
    ? ((T = { color: se, size: w, radius: le }),
      (t[0] = se),
      (t[1] = w),
      (t[2] = le),
      (t[3] = T))
    : (T = t[3]);
  let E = T,
    D;
  t[4] === b
    ? (D = t[5])
    : ((D = b.formatMessage({
        id: `imageSidePanel.comment`,
        defaultMessage: `Comment`,
        description: `Toolbar action that enters image comment mode.`,
      })),
      (t[4] = b),
      (t[5] = D));
  let de = D,
    k;
  t[6] !== b || t[7] !== x || t[8] !== S
    ? ((k =
        x || S
          ? b.formatMessage({
              id: `imageSidePanel.erase`,
              defaultMessage: `Erase`,
              description: `Image panel toolbar action that lets the user brush over an area of the image to erase it.`,
            })
          : b.formatMessage({
              id: `imageSidePanel.remove`,
              defaultMessage: `Remove`,
              description: `Toolbar action that enters image remove mode.`,
            })),
      (t[6] = b),
      (t[7] = x),
      (t[8] = S),
      (t[9] = k))
    : (k = t[9]);
  let pe = k,
    A = x ? pe : void 0,
    he = !r || o,
    j;
  t[10] === S
    ? (j = t[11])
    : ((j = S
        ? (0, $.jsx)(me, {})
        : (0, $.jsx)(te, { "aria-hidden": !1, asset: n })),
      (t[10] = S),
      (t[11] = j));
  let ge = !x && !S && `text-base`,
    M;
  t[12] !== C || t[13] !== ge
    ? ((M = l(C, ge)), (t[12] = C), (t[13] = ge), (t[14] = M))
    : (M = t[14]);
  let N;
  t[15] !== pe || t[16] !== M
    ? ((N = (0, $.jsx)(`span`, { className: M, children: pe })),
      (t[15] = pe),
      (t[16] = M),
      (t[17] = N))
    : (N = t[17]);
  let _e;
  t[18] !== E ||
  t[19] !== pe ||
  t[20] !== ne ||
  t[21] !== j ||
  t[22] !== N ||
  t[23] !== A ||
  t[24] !== he
    ? ((_e = (0, $.jsxs)(d, {
        ...E,
        "aria-label": pe,
        title: A,
        disabled: he,
        onClick: ne,
        children: [j, N],
      })),
      (t[18] = E),
      (t[19] = pe),
      (t[20] = ne),
      (t[21] = j),
      (t[22] = N),
      (t[23] = A),
      (t[24] = he),
      (t[25] = _e))
    : (_e = t[25]);
  let P = _e,
    F = x ? void 0 : `pointer-events-auto`,
    I;
  t[26] !== E ||
  t[27] !== r ||
  t[28] !== b ||
  t[29] !== x ||
  t[30] !== o ||
  t[31] !== C ||
  t[32] !== p
    ? ((I =
        p == null
          ? null
          : (0, $.jsxs)(d, {
              ...E,
              title: x
                ? b.formatMessage({
                    id: `imageSidePanel.markup`,
                    defaultMessage: `Markup`,
                    description: `Open drawing, text, shapes, and comments on an image`,
                  })
                : void 0,
              disabled: !r || o,
              onClick: p,
              children: [
                (0, $.jsx)(ee, {}),
                (0, $.jsx)(`span`, {
                  className: C,
                  children: (0, $.jsx)(f, {
                    id: `imageSidePanel.markup`,
                    defaultMessage: `Markup`,
                    description: `Open drawing, text, shapes, and comments on an image`,
                  }),
                }),
              ],
            })),
      (t[26] = E),
      (t[27] = r),
      (t[28] = b),
      (t[29] = x),
      (t[30] = o),
      (t[31] = C),
      (t[32] = p),
      (t[33] = I))
    : (I = t[33]);
  let L;
  t[34] !== E ||
  t[35] !== de ||
  t[36] !== x ||
  t[37] !== S ||
  t[38] !== a ||
  t[39] !== o ||
  t[40] !== C ||
  t[41] !== u ||
  t[42] !== y
    ? ((L = y
        ? (0, $.jsxs)(d, {
            ...E,
            "aria-label": de,
            title: x ? de : void 0,
            disabled: a || o,
            onClick: u,
            children: [
              S
                ? (0, $.jsx)(c, {})
                : (0, $.jsx)(te, { "aria-hidden": !1, asset: x ? oe : g }),
              (0, $.jsx)(`span`, {
                className: l(C, !x && !S && `text-base`),
                children: de,
              }),
            ],
          })
        : null),
      (t[34] = E),
      (t[35] = de),
      (t[36] = x),
      (t[37] = S),
      (t[38] = a),
      (t[39] = o),
      (t[40] = C),
      (t[41] = u),
      (t[42] = y),
      (t[43] = L))
    : (L = t[43]);
  let R;
  t[44] === b
    ? (R = t[45])
    : ((R = b.formatMessage({
        id: `imageSidePanel.removeBackground`,
        defaultMessage: `Remove BG`,
        description: `Compact image panel action that immediately removes the current image's background while preserving its foreground subjects. BG is short for background.`,
      })),
      (t[44] = b),
      (t[45] = R));
  let z = !r || s,
    ye;
  t[46] === S
    ? (ye = t[47])
    : ((ye = S ? (0, $.jsx)(ue, {}) : (0, $.jsx)(O, {})),
      (t[46] = S),
      (t[47] = ye));
  let be;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(f, {
        id: `imageSidePanel.removeBackground`,
        defaultMessage: `Remove BG`,
        description: `Compact image panel action that immediately removes the current image's background while preserving its foreground subjects. BG is short for background.`,
      })),
      (t[48] = be))
    : (be = t[48]);
  let xe;
  t[49] === C
    ? (xe = t[50])
    : ((xe = (0, $.jsx)(`span`, { className: C, children: be })),
      (t[49] = C),
      (t[50] = xe));
  let Se;
  t[51] !== E ||
  t[52] !== o ||
  t[53] !== h ||
  t[54] !== R ||
  t[55] !== z ||
  t[56] !== ye ||
  t[57] !== xe
    ? ((Se = (0, $.jsxs)(d, {
        ...E,
        "aria-label": R,
        disabled: z,
        loading: o,
        onClick: h,
        children: [ye, xe],
      })),
      (t[51] = E),
      (t[52] = o),
      (t[53] = h),
      (t[54] = R),
      (t[55] = z),
      (t[56] = ye),
      (t[57] = xe),
      (t[58] = Se))
    : (Se = t[58]);
  let Ce = x ? `top` : `bottom`,
    B;
  t[59] === b
    ? (B = t[60])
    : ((B = b.formatMessage({
        id: `imageSidePanel.resize`,
        defaultMessage: `Resize`,
        description: `Toolbar action that resizes the current image.`,
      })),
      (t[59] = b),
      (t[60] = B));
  let we = !r || o,
    V = S ? `icon-md` : `icon-sm`,
    H;
  t[61] === V
    ? (H = t[62])
    : ((H = (0, $.jsx)(fn, { className: V })), (t[61] = V), (t[62] = H));
  let U = !x && !S && `text-base`,
    Te;
  t[63] !== C || t[64] !== U
    ? ((Te = l(C, U)), (t[63] = C), (t[64] = U), (t[65] = Te))
    : (Te = t[65]);
  let Ee;
  t[66] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = (0, $.jsx)(f, {
        id: `imageSidePanel.resize`,
        defaultMessage: `Resize`,
        description: `Toolbar action that resizes the current image.`,
      })),
      (t[66] = Ee))
    : (Ee = t[66]);
  let W;
  t[67] === Te
    ? (W = t[68])
    : ((W = (0, $.jsx)(`span`, { className: Te, children: Ee })),
      (t[67] = Te),
      (t[68] = W));
  let G;
  t[69] !== E ||
  t[70] !== s ||
  t[71] !== B ||
  t[72] !== we ||
  t[73] !== H ||
  t[74] !== W
    ? ((G = (0, $.jsxs)(d, {
        ...E,
        "aria-label": B,
        disabled: we,
        loading: s,
        children: [H, W],
      })),
      (t[69] = E),
      (t[70] = s),
      (t[71] = B),
      (t[72] = we),
      (t[73] = H),
      (t[74] = W),
      (t[75] = G))
    : (G = t[75]);
  let De;
  t[76] === re
    ? (De = t[77])
    : ((De = gn.map((e) => {
        let { icon: t, label: n, ratio: r } = e;
        return (0, $.jsx)(
          ce.Item,
          {
            LeftIcon: t,
            onSelect: () => re(r),
            children: (0, $.jsxs)(`span`, {
              className: `flex w-full items-center justify-between gap-4`,
              children: [
                (0, $.jsx)(f, { ...n }),
                (0, $.jsx)(`span`, { className: `text-tertiary`, children: r }),
              ],
            }),
          },
          r,
        );
      })),
      (t[76] = re),
      (t[77] = De));
  let K;
  t[78] !== _ || t[79] !== ie || t[80] !== Ce || t[81] !== G || t[82] !== De
    ? ((K = (0, $.jsx)(fe, {
        align: `center`,
        contentWidth: `xs`,
        open: ie,
        onOpenChange: _,
        side: Ce,
        triggerButton: G,
        children: De,
      })),
      (t[78] = _),
      (t[79] = ie),
      (t[80] = Ce),
      (t[81] = G),
      (t[82] = De),
      (t[83] = K))
    : (K = t[83]);
  let Oe;
  return (
    t[84] !== i ||
    t[85] !== P ||
    t[86] !== F ||
    t[87] !== I ||
    t[88] !== L ||
    t[89] !== Se ||
    t[90] !== K ||
    t[91] !== v
      ? ((Oe = (0, $.jsxs)(ve, {
          className: F,
          variant: v,
          children: [I, L, Se, P, K, i],
        })),
        (t[84] = i),
        (t[85] = P),
        (t[86] = F),
        (t[87] = I),
        (t[88] = L),
        (t[89] = Se),
        (t[90] = K),
        (t[91] = v),
        (t[92] = Oe))
      : (Oe = t[92]),
    Oe
  );
}
var hn, $, gn;
function _n() {
  return (_n = e(() => {
    ((hn = he()),
      P(),
      r(),
      x(),
      b(),
      p(),
      ne(),
      k(),
      re(),
      M(),
      Zt(),
      en(),
      rn(),
      sn(),
      un(),
      pn(),
      z(),
      ($ = T()),
      (gn = [
        {
          icon: Xt,
          label: a({
            id: `imageSidePanel.aspectRatio.square`,
            defaultMessage: `Square`,
            description: `Label for the 1:1 image resize option.`,
          }),
          ratio: `1:1`,
        },
        {
          icon: $t,
          label: a({
            id: `imageSidePanel.aspectRatio.portrait`,
            defaultMessage: `Portrait`,
            description: `Label for the 3:4 image resize option.`,
          }),
          ratio: `3:4`,
        },
        {
          icon: on,
          label: a({
            id: `imageSidePanel.aspectRatio.story`,
            defaultMessage: `Story`,
            description: `Label for the 9:16 image resize option.`,
          }),
          ratio: `9:16`,
        },
        {
          icon: nn,
          label: a({
            id: `imageSidePanel.aspectRatio.landscape`,
            defaultMessage: `Landscape`,
            description: `Label for the 4:3 image resize option.`,
          }),
          ratio: `4:3`,
        },
        {
          icon: ln,
          label: a({
            id: `imageSidePanel.aspectRatio.widescreen`,
            defaultMessage: `Widescreen`,
            description: `Label for the 16:9 image resize option.`,
          }),
          ratio: `16:9`,
        },
      ]));
  }))();
}
export { Ot as a, Jt as i, _n as n, Pt as o, Ft as r, mn as t };
//# sourceMappingURL=image-tools-toolbar-e75e4683a53c.js.map
