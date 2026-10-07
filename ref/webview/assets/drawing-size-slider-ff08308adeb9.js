import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Dan as t,
  Hcn as ee,
  Oan as te,
  Tan as ne,
  Ucn as n,
  cfn as r,
  eln as i,
  kan as a,
  sfn as re,
} from "./app-shared-122c56612a72.js";
function o(e) {
  let n = (0, ie.c)(73),
    {
      "aria-label": r,
      className: i,
      disabled: a,
      forceExpanded: re,
      min: o,
      max: l,
      name: u,
      title: d,
      preserveTextFocus: oe,
      value: se,
      onValueChange: f,
      onInteractionStart: ce,
      onInteractionEnd: p,
    } = e,
    le = re !== void 0 && re,
    m = oe !== void 0 && oe,
    [ue, de] = (0, s.useState)(!1),
    [fe, pe] = (0, s.useState)(!1),
    [h, g] = (0, s.useState)(!1),
    me = !a && (le || ue || fe || h),
    he = (0, s.useRef)(null),
    ge = (0, s.useRef)(null),
    _ = (0, s.useRef)(null),
    v;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = new Set()), (n[0] = v))
    : (v = n[0]);
  let y = (0, s.useRef)(v),
    b = (0, s.useRef)(null),
    x;
  n[1] === p
    ? (x = n[2])
    : ((x = (e) => {
        if (_.current === e) {
          if (((_.current = null), e === `pointer`)) {
            pe(!1);
            let e = b.current;
            ((b.current = null),
              e?.textarea.isConnected &&
                e.slider.contains(e.textarea.ownerDocument.activeElement) &&
                e.textarea.focus({ preventScroll: !0 }));
          }
          p?.();
        }
      }),
      (n[1] = p),
      (n[2] = x));
  let S = x,
    C;
  n[3] === ce
    ? (C = n[4])
    : ((C = (e) => {
        _.current ?? ((_.current = e), e === `pointer` && pe(!0), ce?.());
      }),
      (n[3] = ce),
      (n[4] = C));
  let w = C,
    T;
  n[5] === p
    ? (T = n[6])
    : ((T = () => {
        _.current != null &&
          ((_.current = null), y.current.clear(), (b.current = null), p?.());
      }),
      (n[5] = p),
      (n[6] = T));
  let _e = (0, s.useEffectEvent)(T),
    E;
  n[7] === _e ? (E = n[8]) : ((E = () => () => _e()), (n[7] = _e), (n[8] = E));
  let D;
  (n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = []), (n[9] = D))
    : (D = n[9]),
    (0, s.useEffect)(E, D));
  let O, k;
  (n[10] === h
    ? ((O = n[11]), (k = n[12]))
    : ((k = () => {
        let e = he.current?.ownerDocument;
        if (!h || e == null) return;
        let t = () => g(!1);
        return (
          e.addEventListener(`pointerdown`, t, !0),
          () => e.removeEventListener(`pointerdown`, t, !0)
        );
      }),
      (O = [h]),
      (n[10] = h),
      (n[11] = O),
      (n[12] = k)),
    (0, s.useEffect)(k, O));
  let A;
  n[13] === a
    ? (A = n[14])
    : ((A = (e) => {
        let t = ge.current?.getBoundingClientRect();
        de(
          !a &&
            e.pointerType !== `touch` &&
            t != null &&
            e.clientX >= t.left &&
            e.clientX <= t.right,
        );
      }),
      (n[13] = a),
      (n[14] = A));
  let j = A,
    M = a ? `cursor-not-allowed` : `cursor-ns-resize`,
    N = a && `opacity-50`,
    P;
  n[15] !== i || n[16] !== M || n[17] !== N
    ? ((P = ee(
        `relative flex h-48 w-8 touch-none items-center justify-center select-none browser:h-56 browser:w-12`,
        M,
        N,
        i,
      )),
      (n[15] = i),
      (n[16] = M),
      (n[17] = N),
      (n[18] = P))
    : (P = n[18]);
  let F = m || void 0,
    I = Math.min(Math.max(se, o), l),
    L;
  n[19] === I ? (L = n[20]) : ((L = [I]), (n[19] = I), (n[20] = L));
  let R;
  n[21] === S
    ? (R = n[22])
    : ((R = () => {
        (g(!1), y.current.clear(), S(`keyboard`));
      }),
      (n[21] = S),
      (n[22] = R));
  let z;
  n[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (e) => {
        g(_.current !== `pointer` && e.target.matches(`:focus-visible`));
      }),
      (n[23] = z))
    : (z = n[23]);
  let B;
  n[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = () => de(!1)), (n[24] = B))
    : (B = n[24]);
  let V;
  n[25] !== w || n[26] !== a || n[27] !== S || n[28] !== m
    ? ((V = (e) => {
        if (a || e.button !== 0) {
          e.preventDefault();
          return;
        }
        (g(!1), y.current.clear(), S(`keyboard`));
        let t = e.currentTarget.ownerDocument.activeElement;
        ((b.current =
          m &&
          t instanceof HTMLTextAreaElement &&
          t.closest(`[data-sketch-canvas-surface]`) != null
            ? { textarea: t, slider: e.currentTarget }
            : null),
          w(`pointer`));
      }),
      (n[25] = w),
      (n[26] = a),
      (n[27] = S),
      (n[28] = m),
      (n[29] = V))
    : (V = n[29]);
  let H, U, W;
  n[30] === S
    ? ((H = n[31]), (U = n[32]), (W = n[33]))
    : ((H = () => S(`pointer`)),
      (U = () => S(`pointer`)),
      (W = () => S(`pointer`)),
      (n[30] = S),
      (n[31] = H),
      (n[32] = U),
      (n[33] = W));
  let G;
  n[34] !== w || n[35] !== a
    ? ((G = (e) => {
        !a &&
          _.current !== `pointer` &&
          ae.has(e.key) &&
          (g(!0), y.current.add(e.key), w(`keyboard`));
      }),
      (n[34] = w),
      (n[35] = a),
      (n[36] = G))
    : (G = n[36]);
  let K;
  n[37] === S
    ? (K = n[38])
    : ((K = (e) => {
        ae.has(e.key) &&
          (y.current.delete(e.key), y.current.size === 0 && S(`keyboard`));
      }),
      (n[37] = S),
      (n[38] = K));
  let q;
  n[39] !== a || n[40] !== f
    ? ((q = (e) => {
        let [t] = e;
        !a && t != null && f(t);
      }),
      (n[39] = a),
      (n[40] = f),
      (n[41] = q))
    : (q = n[41]);
  let ve = me
      ? `polygon(10% 0%, 90% 0%, calc(50% + 1px) 100%, calc(50% - 1px) 100%)`
      : `polygon(calc(50% - 1px) 0%, calc(50% + 1px) 0%, calc(50% + 1px) 100%, calc(50% - 1px) 100%)`,
    J;
  n[42] === ve
    ? (J = n[43])
    : ((J = (0, c.jsx)(`div`, {
        ref: ge,
        "aria-hidden": !0,
        className: `pointer-events-none absolute inset-y-4 start-1/2 w-6 -translate-x-1/2 rtl:translate-x-1/2 browser:w-10`,
        children: (0, c.jsx)(`div`, {
          className: `absolute h-full w-full bg-[#8f8f8f]/40 transition-[clip-path] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[clip-path] motion-reduce:transition-none dark:bg-[#afafaf]/40`,
          style: { clipPath: ve },
        }),
      })),
      (n[42] = ve),
      (n[43] = J));
  let Y;
  n[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, c.jsx)(te, {
        className: `relative h-[calc(100%_-_2rem)] w-full bg-transparent`,
      })),
      (n[44] = Y))
    : (Y = n[44]);
  let ye = !a && h && `outline outline-2 outline-offset-2 outline-[#2c67c5]`,
    be = me ? `scale-110` : `scale-100`,
    X;
  n[45] !== ye || n[46] !== be
    ? ((X = ee(
        `pointer-events-none block size-4 rounded-full border border-black/20 bg-white shadow-[0_4px_6px_-1px_rgba(0,0,0,0.1),0_2px_4px_-2px_rgba(0,0,0,0.1)] transition-transform duration-300 ease-out motion-reduce:transition-none browser:size-5`,
        ye,
        be,
      )),
      (n[45] = ye),
      (n[46] = be),
      (n[47] = X))
    : (X = n[47]);
  let Z;
  n[48] === X
    ? (Z = n[49])
    : ((Z = (0, c.jsx)(`span`, { "aria-hidden": !0, className: X })),
      (n[48] = X),
      (n[49] = Z));
  let Q;
  n[50] !== r || n[51] !== Z
    ? ((Q = (0, c.jsx)(t, {
        "aria-label": r,
        className: `relative flex size-8 items-center justify-center rounded-full focus:outline-none`,
        children: Z,
      })),
      (n[50] = r),
      (n[51] = Z),
      (n[52] = Q))
    : (Q = n[52]);
  let $;
  return (
    n[53] !== a ||
    n[54] !== l ||
    n[55] !== o ||
    n[56] !== u ||
    n[57] !== P ||
    n[58] !== F ||
    n[59] !== L ||
    n[60] !== R ||
    n[61] !== V ||
    n[62] !== H ||
    n[63] !== U ||
    n[64] !== W ||
    n[65] !== G ||
    n[66] !== K ||
    n[67] !== q ||
    n[68] !== J ||
    n[69] !== Q ||
    n[70] !== d ||
    n[71] !== j
      ? (($ = (0, c.jsxs)(ne, {
          ref: he,
          className: P,
          "data-sketch-preserve-text-focus": F,
          disabled: a,
          min: o,
          max: l,
          name: u,
          title: d,
          orientation: `vertical`,
          step: 1,
          value: L,
          onBlur: R,
          onFocus: z,
          onPointerEnter: j,
          onPointerMove: j,
          onPointerLeave: B,
          onPointerDown: V,
          onPointerUp: H,
          onPointerCancel: U,
          onLostPointerCapture: W,
          onKeyDown: G,
          onKeyUp: K,
          onValueChange: q,
          children: [J, Y, Q],
        })),
        (n[53] = a),
        (n[54] = l),
        (n[55] = o),
        (n[56] = u),
        (n[57] = P),
        (n[58] = F),
        (n[59] = L),
        (n[60] = R),
        (n[61] = V),
        (n[62] = H),
        (n[63] = U),
        (n[64] = W),
        (n[65] = G),
        (n[66] = K),
        (n[67] = q),
        (n[68] = J),
        (n[69] = Q),
        (n[70] = d),
        (n[71] = j),
        (n[72] = $))
      : ($ = n[72]),
    $
  );
}
var ie, s, c, ae;
function l() {
  return (l = e(() => {
    ((ie = re()),
      a(),
      n(),
      (s = r()),
      (c = i()),
      (ae = new Set([
        `ArrowDown`,
        `ArrowLeft`,
        `ArrowRight`,
        `ArrowUp`,
        `End`,
        `Home`,
        `PageDown`,
        `PageUp`,
      ])));
  }))();
}
export { l as n, o as t };
//# sourceMappingURL=drawing-size-slider-ff08308adeb9.js.map
