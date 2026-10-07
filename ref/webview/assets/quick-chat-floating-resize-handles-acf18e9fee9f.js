import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Ucn as n,
  cfn as r,
  dE as i,
  eln as a,
  fE as o,
  pE as s,
  sfn as c,
} from "./app-shared-122c56612a72.js";
import { Gqt as l, Wqt as u } from "./app-initial-69cd8dbddec5.js";
function d(e, t, n, r, i = 0, a = 0) {
  if (e == null)
    return {
      x: Math.round((r - t.width) / 2),
      y: Math.round((n - t.height) / 2),
    };
  let o = 16 - i / 2,
    s = e.endsWith(`left`) ? o : r - t.width - o;
  return (
    e === `bottom-center` && (s = Math.round((r - t.width) / 2)),
    { x: s, y: e.startsWith(`top`) ? a + o : n - t.height - o }
  );
}
function f(e, t, n) {
  let r = e.left + e.width / 2;
  return e.top + e.height / 2 >= t / 2 && r >= n / 4 && r <= (n * 3) / 4
    ? `bottom-center`
    : `${e.top + e.height / 2 < t / 2 ? `top` : `bottom`}-${e.left + e.width / 2 < n / 2 ? `left` : `right`}`;
}
function p(e, t, n) {
  return g.reduce((r, i) => {
    let a = d(r, e, t, n);
    return h(e, d(i, e, t, n)) < h(e, a) ? i : r;
  });
}
function m(e, t, n, r, i, a, o, s = 0) {
  let c = d(e, n, a, o, s).x + r,
    l = t === `left` ? c + n.width - i : c,
    u = 16 - s / 2;
  return (
    Math.min(o - i - u, Math.max(u, l)) - d(e, { ...n, width: i }, a, o, s).x
  );
}
function h(e, t) {
  return (e.left - t.x) ** 2 + (e.top - t.y) ** 2;
}
var g;
function _() {
  return (_ = e(() => {
    g = [null, `bottom-left`, `bottom-right`];
  }))();
}
function v(e) {
  let n = (0, b.c)(34),
    {
      edge: r,
      getCurrentSize: i,
      maximumSize: a,
      minimumSize: c,
      onResizeEnd: l,
      onResizingChange: u,
      setSize: d,
      verticalEdge: f,
    } = e,
    p = r === void 0 ? `left` : r,
    m = f === void 0 ? `top` : f,
    h = s(),
    g = (0, x.useRef)(null),
    _;
  n[0] !== p ||
  n[1] !== a ||
  n[2] !== c ||
  n[3] !== d ||
  n[4] !== m ||
  n[5] !== h
    ? ((_ = (e) => {
        let t = g.current;
        if (t == null || t.pointerId !== e.pointerId) return;
        e.preventDefault();
        let n = {
          height: y(
            t.startSize.height +
              (m === `top` ? -1 : 1) * (o(e.clientY, h) - t.startPointer.y),
            c.height,
            a.height,
          ),
          width: y(
            t.startSize.width +
              (p === `left` ? -1 : 1) * (o(e.clientX, h) - t.startPointer.x),
            c.width,
            a.width,
          ),
        };
        ((t.didMove ||=
          n.height !== t.startSize.height || n.width !== t.startSize.width),
          (t.lastSize = n),
          d(n));
      }),
      (n[0] = p),
      (n[1] = a),
      (n[2] = c),
      (n[3] = d),
      (n[4] = m),
      (n[5] = h),
      (n[6] = _))
    : (_ = n[6]);
  let v = _,
    C;
  n[7] !== l || n[8] !== u
    ? ((C = (e, t) => {
        let n = g.current;
        n?.pointerId === e.pointerId &&
          ((g.current = null), u?.(!1), t && n.didMove && l?.(n.lastSize));
      }),
      (n[7] = l),
      (n[8] = u),
      (n[9] = C))
    : (C = n[9]);
  let w = C,
    T = m === `top` ? `top-0` : `bottom-0`,
    E = p === `left` ? `left-0` : `right-0`,
    D =
      (p === `left`) == (m === `top`)
        ? `cursor-nwse-resize`
        : `cursor-nesw-resize`,
    O;
  n[10] !== T || n[11] !== E || n[12] !== D
    ? ((O = t(
        `group absolute z-50 flex size-4 touch-none select-none`,
        T,
        E,
        D,
      )),
      (n[10] = T),
      (n[11] = E),
      (n[12] = D),
      (n[13] = O))
    : (O = n[13]);
  let k;
  n[14] === w
    ? (k = n[15])
    : ((k = (e) => {
        w(e, !1);
      }),
      (n[14] = w),
      (n[15] = k));
  let A;
  n[16] !== v || n[17] !== w
    ? ((A = (e) => {
        (v(e), w(e, !0));
      }),
      (n[16] = v),
      (n[17] = w),
      (n[18] = A))
    : (A = n[18]);
  let j;
  n[19] !== i || n[20] !== u || n[21] !== h
    ? ((j = (e) => {
        if (e.button !== 0) return;
        (e.preventDefault(), e.currentTarget.setPointerCapture?.(e.pointerId));
        let t = i();
        ((g.current = {
          didMove: !1,
          lastSize: t,
          pointerId: e.pointerId,
          startPointer: { x: o(e.clientX, h), y: o(e.clientY, h) },
          startSize: t,
        }),
          u?.(!0));
      }),
      (n[19] = i),
      (n[20] = u),
      (n[21] = h),
      (n[22] = j))
    : (j = n[22]);
  let M;
  n[23] !== v || n[24] !== w
    ? ((M = (e) => {
        (v(e), w(e, !0));
      }),
      (n[23] = v),
      (n[24] = w),
      (n[25] = M))
    : (M = n[25]);
  let N;
  n[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, S.jsx)(`div`, {
        className: `pointer-events-none m-auto h-px w-2 rotate-45 bg-text/25 opacity-0 group-hover:opacity-100 group-active:opacity-100`,
      })),
      (n[26] = N))
    : (N = n[26]);
  let P;
  return (
    n[27] !== v ||
    n[28] !== A ||
    n[29] !== j ||
    n[30] !== M ||
    n[31] !== O ||
    n[32] !== k
      ? ((P = (0, S.jsx)(`div`, {
          "aria-hidden": !0,
          className: O,
          onLostPointerCapture: k,
          onPointerCancel: A,
          onPointerDown: j,
          onPointerMove: v,
          onPointerUp: M,
          children: N,
        })),
        (n[27] = v),
        (n[28] = A),
        (n[29] = j),
        (n[30] = M),
        (n[31] = O),
        (n[32] = k),
        (n[33] = P))
      : (P = n[33]),
    P
  );
}
function y(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
var b, x, S;
function C() {
  return (C = e(() => {
    ((b = c()), n(), (x = r()), i(), (S = a()));
  }))();
}
function w(e) {
  let t = (0, T.c)(32),
    {
      currentSize: n,
      defaultSize: r,
      extendIntoToolbar: i,
      heightLabel: a,
      maximumSize: o,
      minimumSize: s,
      onResize: c,
      onResizeEnd: l,
      onResizingChange: d,
      verticalEdge: f,
      widthLabel: p,
    } = e,
    m = i === void 0 || i,
    h = f === void 0 ? `top` : f,
    g;
  t[0] !== n ||
  t[1] !== r ||
  t[2] !== m ||
  t[3] !== o ||
  t[4] !== s ||
  t[5] !== c ||
  t[6] !== l ||
  t[7] !== d ||
  t[8] !== p
    ? ((g = D.map((e) =>
        (0, E.jsx)(
          u,
          {
            ariaLabel: p,
            defaultSize: r.width,
            edge: e,
            extendIntoToolbar: m,
            getCurrentSize: () => n.width,
            maximumSize: o.width,
            minimumSize: s.width,
            onResizeEnd: (e) => {
              l({ ...n, width: e });
            },
            onResizingChange: d,
            setSize: (t) => {
              c(e, { ...n, width: t });
            },
          },
          e,
        ),
      )),
      (t[0] = n),
      (t[1] = r),
      (t[2] = m),
      (t[3] = o),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l),
      (t[7] = d),
      (t[8] = p),
      (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] !== n ||
  t[11] !== r ||
  t[12] !== a ||
  t[13] !== o ||
  t[14] !== s ||
  t[15] !== c ||
  t[16] !== l ||
  t[17] !== d ||
  t[18] !== h
    ? ((_ =
        h != null &&
        (0, E.jsx)(u, {
          ariaLabel: a,
          defaultSize: r.height,
          edge: h,
          getCurrentSize: () => n.height,
          maximumSize: o.height,
          minimumSize: s.height,
          onResizeEnd: (e) => {
            l({ ...n, height: e });
          },
          onResizingChange: d,
          setSize: (e) => {
            c(`right`, { ...n, height: e });
          },
        })),
      (t[10] = n),
      (t[11] = r),
      (t[12] = a),
      (t[13] = o),
      (t[14] = s),
      (t[15] = c),
      (t[16] = l),
      (t[17] = d),
      (t[18] = h),
      (t[19] = _))
    : (_ = t[19]);
  let y;
  t[20] !== n ||
  t[21] !== o ||
  t[22] !== s ||
  t[23] !== c ||
  t[24] !== l ||
  t[25] !== d ||
  t[26] !== h
    ? ((y =
        h != null &&
        D.map((e) =>
          (0, E.jsx)(
            v,
            {
              edge: e,
              getCurrentSize: () => n,
              maximumSize: o,
              minimumSize: s,
              verticalEdge: h,
              onResizeEnd: l,
              onResizingChange: d,
              setSize: (t) => {
                c(e, t);
              },
            },
            e,
          ),
        )),
      (t[20] = n),
      (t[21] = o),
      (t[22] = s),
      (t[23] = c),
      (t[24] = l),
      (t[25] = d),
      (t[26] = h),
      (t[27] = y))
    : (y = t[27]);
  let b;
  return (
    t[28] !== g || t[29] !== _ || t[30] !== y
      ? ((b = (0, E.jsxs)(E.Fragment, { children: [g, _, y] })),
        (t[28] = g),
        (t[29] = _),
        (t[30] = y),
        (t[31] = b))
      : (b = t[31]),
    b
  );
}
var T, E, D;
function O() {
  return (O = e(() => {
    ((T = c()), l(), C(), (E = a()), (D = [`left`, `right`]));
  }))();
}
export { d as a, m as i, O as n, f as o, p as r, _ as s, w as t };
//# sourceMappingURL=quick-chat-floating-resize-handles-acf18e9fee9f.js.map
