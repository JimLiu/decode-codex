import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  Oin as n,
  Rin as r,
  Ucn as i,
  aqt as a,
  cfn as o,
  eln as s,
  pqt as c,
  rqt as l,
  sfn as u,
} from "./app-shared-122c56612a72.js";
function d({
  containerWidth: e,
  maxWidth: t,
  minWidth: n,
  visibleInset: r = 0,
}) {
  let i = Math.min(n, e),
    a = Math.min(t ?? e, Math.max(0, e - r)),
    o = Math.min(e * f, a);
  return Math.min(e, Math.max(i, o));
}
var f;
function p() {
  return (p = e(() => {
    f = 0.9;
  }))();
}
function ee(e) {
  let n = (0, fe.c)(184),
    {
      id: i,
      left: a,
      right: o,
      className: s,
      leftClassName: c,
      rightClassName: u,
      handleClassName: d,
      defaultLeftPercent: f,
      minLeftWidth: p,
      minRightWidth: ee,
      handleWidth: oe,
      drawerBreakpoint: he,
      drawerMaxWidth: x,
      drawerVisibleInset: be,
      isLeftOpen: xe,
      isRightOpen: Se,
      onLeftOpenChange: S,
      onRightOpenChange: C,
    } = e,
    w = p === void 0 ? me : p,
    T = ee === void 0 ? me : ee,
    E = oe === void 0 ? pe : oe,
    D = he === void 0 ? _e : he,
    O = be === void 0 ? 0 : be,
    k = xe === void 0 || xe,
    A = Se === void 0 || Se,
    Ce = r(),
    we = te(),
    j = o != null,
    M = j ? A : !1,
    N = !j || k,
    P = `${i}:split-left-width`,
    Te = l(P, NaN),
    Ee = Number.isFinite(Te) && Te <= 1,
    De;
  n[0] === f ? (De = n[1]) : ((De = ae(f)), (n[0] = f), (n[1] = De));
  let Oe = Ee ? g(Te) : De,
    [F, I] = (0, y.useState)(0),
    [L, R] = (0, y.useState)(!1),
    z = (0, y.useRef)(null),
    B = (0, y.useRef)(null),
    V = (0, y.useRef)(null),
    H = (0, y.useRef)(null),
    ke = (0, y.useRef)(!1),
    Ae = (0, y.useRef)(null),
    je = (0, y.useRef)(null),
    U = (0, y.useRef)(null),
    W = (0, y.useRef)(null),
    G = (0, y.useRef)(null),
    K = (0, y.useRef)(Oe),
    q = (0, y.useRef)(0),
    Me = (0, y.useRef)(Ee ? g(Te) : null),
    J = j && !N && M,
    Y = D > 0 && j && F > 0 && F <= D && !J,
    X = Y ? 0 : E,
    Ne;
  n[2] === I
    ? (Ne = n[3])
    : ((Ne = () => {
        let e = z.current;
        if (!e) return;
        let t = e.getBoundingClientRect().width;
        I(t);
      }),
      (n[2] = I),
      (n[3] = Ne));
  let Pe;
  (n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = []), (n[4] = Pe))
    : (Pe = n[4]),
    (0, y.useLayoutEffect)(Ne, Pe));
  let Fe;
  n[5] === I
    ? (Fe = n[6])
    : ((Fe = () => {
        let e = z.current;
        if (!e || typeof ResizeObserver > `u`) return;
        let t = new ResizeObserver((e) => {
          let t = e[0]?.contentRect.width ?? 0;
          I(t);
        });
        return (
          t.observe(e),
          () => {
            t.disconnect();
          }
        );
      }),
      (n[5] = I),
      (n[6] = Fe));
  let Ie;
  (n[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ie = []), (n[7] = Ie))
    : (Ie = n[7]),
    (0, y.useEffect)(Fe, Ie));
  let Le, Re;
  (n[8] !== F || n[9] !== j || n[10] !== k || n[11] !== A || n[12] !== S
    ? ((Le = () => {
        F && j && !k && !A && S?.(!0);
      }),
      (Re = [F, j, k, A, S]),
      (n[8] = F),
      (n[9] = j),
      (n[10] = k),
      (n[11] = A),
      (n[12] = S),
      (n[13] = Le),
      (n[14] = Re))
    : ((Le = n[13]), (Re = n[14])),
    (0, y.useEffect)(Le, Re));
  let ze;
  n[15] !== F ||
  n[16] !== D ||
  n[17] !== x ||
  n[18] !== O ||
  n[19] !== X ||
  n[20] !== N ||
  n[21] !== M ||
  n[22] !== J ||
  n[23] !== j ||
  n[24] !== k ||
  n[25] !== A ||
  n[26] !== K ||
  n[27] !== w ||
  n[28] !== T ||
  n[29] !== P
    ? ((ze = () => {
        let e = z.current;
        if (!e) return;
        let t = F || e.getBoundingClientRect().width;
        if (!t) return;
        let n = Ae.current,
          r = je.current,
          i = (n != null && Math.abs(n - t) >= 1) || (r != null && r !== N);
        ke.current
          ? i && ne([U, W, G], V)
          : (ne([U, W, G], V), (ke.current = !0));
        let a = () => {
          ((Ae.current = t), (je.current = N));
        };
        if (D > 0 && j && t <= D && !J) {
          (ue({
            containerWidth: t,
            drawerMaxWidth: x,
            drawerVisibleInset: O,
            minRightWidth: T,
            isOpen: M,
            node: e,
            rafRef: B,
          }),
            a());
          return;
        }
        let o = m(t);
        if (!j) {
          (v({
            containerWidth: t,
            handleWidth: 0,
            nextLeftWidth: t,
            rightWidth: 0,
            rightTranslate: 0,
            node: e,
            rafRef: B,
            opts: { immediate: !0 },
          }),
            a());
          return;
        }
        if (!M) {
          let n = o * g(K.current),
            { rightWidth: r, boundedLeftRatio: i } = _({
              containerWidth: t,
              minLeftWidth: w,
              minRightWidth: T,
              leftWidth: n,
            });
          K.current = i;
          let s = le(q.current > 0 ? q.current : r, o);
          ((q.current = s),
            v({
              containerWidth: t,
              handleWidth: 0,
              nextLeftWidth: t,
              rightWidth: s,
              rightTranslate: s,
              node: e,
              rafRef: B,
              opts: { immediate: !0 },
            }),
            a());
          return;
        }
        if (!k) {
          let n = o;
          ((q.current = n),
            v({
              containerWidth: t,
              handleWidth: X,
              nextLeftWidth: 0,
              rightWidth: n,
              rightTranslate: 0,
              node: e,
              rafRef: B,
              opts: { immediate: !0 },
            }),
            a());
          return;
        }
        let s = o * g(K.current),
          {
            boundedLeftWidth: c,
            rightWidth: l,
            boundedLeftRatio: u,
          } = _({
            containerWidth: t,
            minLeftWidth: w,
            minRightWidth: T,
            leftWidth: s,
          });
        ((q.current = l),
          (K.current = u),
          k && A && de(P, Me, u),
          v({
            containerWidth: t,
            handleWidth: X,
            nextLeftWidth: c,
            rightWidth: l,
            rightTranslate: 0,
            node: e,
            rafRef: B,
            opts: { immediate: !0 },
          }),
          a());
        let d = B.current;
        return () => {
          (d != null &&
            (cancelAnimationFrame(d), B.current === d && (B.current = null)),
            V.current != null &&
              (cancelAnimationFrame(V.current), (V.current = null)));
        };
      }),
      (n[15] = F),
      (n[16] = D),
      (n[17] = x),
      (n[18] = O),
      (n[19] = X),
      (n[20] = N),
      (n[21] = M),
      (n[22] = J),
      (n[23] = j),
      (n[24] = k),
      (n[25] = A),
      (n[26] = K),
      (n[27] = w),
      (n[28] = T),
      (n[29] = P),
      (n[30] = ze))
    : (ze = n[30]);
  let Be;
  (n[31] !== F ||
  n[32] !== D ||
  n[33] !== x ||
  n[34] !== O ||
  n[35] !== X ||
  n[36] !== N ||
  n[37] !== M ||
  n[38] !== J ||
  n[39] !== j ||
  n[40] !== we ||
  n[41] !== Y ||
  n[42] !== k ||
  n[43] !== L ||
  n[44] !== A ||
  n[45] !== w ||
  n[46] !== T ||
  n[47] !== P
    ? ((Be = [F, N, M, X, D, x, O, J, j, Y, k, A, L, w, T, we, P]),
      (n[31] = F),
      (n[32] = D),
      (n[33] = x),
      (n[34] = O),
      (n[35] = X),
      (n[36] = N),
      (n[37] = M),
      (n[38] = J),
      (n[39] = j),
      (n[40] = we),
      (n[41] = Y),
      (n[42] = k),
      (n[43] = L),
      (n[44] = A),
      (n[45] = w),
      (n[46] = T),
      (n[47] = P),
      (n[48] = Be))
    : (Be = n[48]),
    (0, y.useLayoutEffect)(ze, Be));
  let Ve;
  n[49] !== F ||
  n[50] !== Y ||
  n[51] !== k ||
  n[52] !== A ||
  n[53] !== S ||
  n[54] !== C ||
  n[55] !== R
    ? ((Ve = (e) => {
        if (e.button !== 0) return;
        let t = z.current,
          n = h(F, t);
        if (Y || !t || !n) return;
        (e.preventDefault(), e.currentTarget.setPointerCapture(e.pointerId));
        let r = t.getBoundingClientRect();
        ((H.current = r.left), k || S?.(!0), A || C?.(!0), R(!0));
      }),
      (n[49] = F),
      (n[50] = Y),
      (n[51] = k),
      (n[52] = A),
      (n[53] = S),
      (n[54] = C),
      (n[55] = R),
      (n[56] = Ve))
    : (Ve = n[56]);
  let He = Ve,
    Ue;
  n[57] !== F ||
  n[58] !== X ||
  n[59] !== A ||
  n[60] !== K ||
  n[61] !== w ||
  n[62] !== T ||
  n[63] !== P
    ? ((Ue = (e) => {
        let t = z.current;
        if (!t || !F || !A) return;
        let n = F * K.current;
        if (e.key === `ArrowLeft`) n -= ge;
        else if (e.key === `ArrowRight`) n += ge;
        else if (e.key === `Home`) n = 0;
        else if (e.key === `End`) n = F;
        else return;
        (e.preventDefault(), e.stopPropagation());
        let {
          boundedLeftWidth: r,
          rightWidth: i,
          boundedLeftRatio: a,
        } = _({
          containerWidth: F,
          minLeftWidth: w,
          minRightWidth: T,
          leftWidth: n,
        });
        ((K.current = a),
          (q.current = i),
          v({
            containerWidth: F,
            handleWidth: X,
            nextLeftWidth: r,
            node: t,
            rafRef: B,
            opts: { immediate: !0 },
          }),
          de(P, Me, a));
      }),
      (n[57] = F),
      (n[58] = X),
      (n[59] = A),
      (n[60] = K),
      (n[61] = w),
      (n[62] = T),
      (n[63] = P),
      (n[64] = Ue))
    : (Ue = n[64]);
  let We = Ue,
    Ge;
  n[65] !== F ||
  n[66] !== X ||
  n[67] !== k ||
  n[68] !== L ||
  n[69] !== A ||
  n[70] !== K ||
  n[71] !== w ||
  n[72] !== T ||
  n[73] !== R ||
  n[74] !== P
    ? ((Ge = () => {
        if (!L) return;
        let e = (e) => {
            e.preventDefault();
            let t = z.current,
              n = h(F, t);
            if (!t || !n) return;
            let r = ie(e, t, H),
              {
                boundedLeftWidth: i,
                rightWidth: a,
                boundedLeftRatio: o,
              } = _({
                containerWidth: n,
                minLeftWidth: w,
                minRightWidth: T,
                leftWidth: r,
              });
            ((q.current = a),
              (K.current = o),
              v({
                containerWidth: n,
                handleWidth: X,
                nextLeftWidth: i,
                rightWidth: a,
                rightTranslate: 0,
                node: t,
                rafRef: B,
              }));
          },
          t = (e) => {
            e.preventDefault();
            let t = z.current,
              n = h(F, t);
            if (!t || !n) {
              R(!1);
              return;
            }
            let r = ie(e, t, H),
              {
                boundedLeftWidth: i,
                rightWidth: a,
                boundedLeftRatio: o,
              } = _({
                containerWidth: n,
                minLeftWidth: w,
                minRightWidth: T,
                leftWidth: r,
              });
            ((q.current = a),
              (K.current = o),
              v({
                containerWidth: n,
                handleWidth: X,
                nextLeftWidth: i,
                rightWidth: a,
                rightTranslate: 0,
                node: t,
                rafRef: B,
                opts: { immediate: !0 },
              }),
              k && A && de(P, Me, o),
              (H.current = null),
              R(!1));
          },
          n = () => {
            ((H.current = null), R(!1));
          };
        return (
          window.addEventListener(`pointermove`, e),
          window.addEventListener(`pointerup`, t),
          window.addEventListener(`pointercancel`, t),
          window.addEventListener(`blur`, n),
          () => {
            (window.removeEventListener(`pointermove`, e),
              window.removeEventListener(`pointerup`, t),
              window.removeEventListener(`pointercancel`, t),
              window.removeEventListener(`blur`, n),
              (H.current = null));
          }
        );
      }),
      (n[65] = F),
      (n[66] = X),
      (n[67] = k),
      (n[68] = L),
      (n[69] = A),
      (n[70] = K),
      (n[71] = w),
      (n[72] = T),
      (n[73] = R),
      (n[74] = P),
      (n[75] = Ge))
    : (Ge = n[75]);
  let Ke;
  (n[76] !== F ||
  n[77] !== X ||
  n[78] !== k ||
  n[79] !== L ||
  n[80] !== A ||
  n[81] !== w ||
  n[82] !== T ||
  n[83] !== P
    ? ((Ke = [F, X, k, L, A, w, T, P]),
      (n[76] = F),
      (n[77] = X),
      (n[78] = k),
      (n[79] = L),
      (n[80] = A),
      (n[81] = w),
      (n[82] = T),
      (n[83] = P),
      (n[84] = Ke))
    : (Ke = n[84]),
    (0, y.useEffect)(Ge, Ke));
  let qe;
  n[85] !== F ||
  n[86] !== x ||
  n[87] !== O ||
  n[88] !== X ||
  n[89] !== j ||
  n[90] !== Y ||
  n[91] !== k ||
  n[92] !== A ||
  n[93] !== K ||
  n[94] !== w ||
  n[95] !== T ||
  n[96] !== S ||
  n[97] !== C
    ? ((qe = (e) => {
        if (e === `left`) {
          if (!k) return;
          (re([U, W, G], V), S?.(!1));
          let e = z.current,
            t = h(F, e);
          if (!e || !t) return;
          let n = m(t);
          ((q.current = n),
            v({
              containerWidth: t,
              handleWidth: X,
              nextLeftWidth: 0,
              rightWidth: n,
              rightTranslate: 0,
              node: e,
              rafRef: B,
              opts: { immediate: !0 },
            }));
          return;
        }
        if (!A || !j) return;
        (re([U, W, G], V), C?.(!1));
        let t = z.current,
          n = h(F, t);
        if (!t || !n) return;
        if (Y) {
          ue({
            containerWidth: n,
            drawerMaxWidth: x,
            drawerVisibleInset: O,
            minRightWidth: T,
            isOpen: !1,
            node: t,
            rafRef: B,
          });
          return;
        }
        let r = m(n),
          i = r * g(K.current),
          { rightWidth: a, boundedLeftRatio: o } = _({
            containerWidth: n,
            minLeftWidth: w,
            minRightWidth: T,
            leftWidth: i,
          });
        K.current = o;
        let s = le(q.current > 0 ? q.current : a, r);
        ((q.current = s),
          v({
            containerWidth: n,
            handleWidth: 0,
            nextLeftWidth: n,
            rightWidth: s,
            rightTranslate: s,
            node: t,
            rafRef: B,
            opts: { immediate: !0 },
          }));
      }),
      (n[85] = F),
      (n[86] = x),
      (n[87] = O),
      (n[88] = X),
      (n[89] = j),
      (n[90] = Y),
      (n[91] = k),
      (n[92] = A),
      (n[93] = K),
      (n[94] = w),
      (n[95] = T),
      (n[96] = S),
      (n[97] = C),
      (n[98] = qe))
    : (qe = n[98]);
  let Z = qe,
    Je;
  n[99] !== F ||
  n[100] !== x ||
  n[101] !== O ||
  n[102] !== X ||
  n[103] !== j ||
  n[104] !== Y ||
  n[105] !== k ||
  n[106] !== A ||
  n[107] !== K ||
  n[108] !== w ||
  n[109] !== T ||
  n[110] !== S ||
  n[111] !== C ||
  n[112] !== P
    ? ((Je = (e) => {
        let t = z.current,
          n = h(F, t);
        if (!t || !n) return;
        if (e === `left`) {
          if (k) return;
          (re([U, W, G], V), S?.(!0));
          let e = m(n) * g(K.current),
            {
              boundedLeftWidth: r,
              rightWidth: i,
              boundedLeftRatio: a,
            } = _({
              containerWidth: n,
              minLeftWidth: w,
              minRightWidth: T,
              leftWidth: e,
            });
          ((K.current = a),
            A && de(P, Me, a),
            (q.current = i),
            v({
              containerWidth: n,
              handleWidth: X,
              nextLeftWidth: r,
              rightWidth: i,
              rightTranslate: 0,
              node: t,
              rafRef: B,
              opts: { immediate: !0 },
            }));
          return;
        }
        if (A || !j) return;
        if ((re([U, W, G], V), C?.(!0), Y)) {
          ue({
            containerWidth: n,
            drawerMaxWidth: x,
            drawerVisibleInset: O,
            minRightWidth: T,
            isOpen: !0,
            node: t,
            rafRef: B,
          });
          return;
        }
        let r = m(n) * g(K.current),
          {
            boundedLeftWidth: i,
            rightWidth: a,
            boundedLeftRatio: o,
          } = _({
            containerWidth: n,
            minLeftWidth: w,
            minRightWidth: T,
            leftWidth: r,
          });
        ((K.current = o),
          k && de(P, Me, o),
          (q.current = a),
          v({
            containerWidth: n,
            handleWidth: X,
            nextLeftWidth: i,
            rightWidth: a,
            rightTranslate: 0,
            node: t,
            rafRef: B,
            opts: { immediate: !0 },
          }));
      }),
      (n[99] = F),
      (n[100] = x),
      (n[101] = O),
      (n[102] = X),
      (n[103] = j),
      (n[104] = Y),
      (n[105] = k),
      (n[106] = A),
      (n[107] = K),
      (n[108] = w),
      (n[109] = T),
      (n[110] = S),
      (n[111] = C),
      (n[112] = P),
      (n[113] = Je))
    : (Je = n[113]);
  let Q = Je,
    Ye;
  n[114] !== Z || n[115] !== Q || n[116] !== k || n[117] !== A
    ? ((Ye = (e) => {
        if (e === `left`) {
          if (k) {
            Z(`left`);
            return;
          }
          Q(`left`);
          return;
        }
        if (A) {
          Z(`right`);
          return;
        }
        Q(`right`);
      }),
      (n[114] = Z),
      (n[115] = Q),
      (n[116] = k),
      (n[117] = A),
      (n[118] = Ye))
    : (Ye = n[118]);
  let Xe = Ye,
    Ze;
  n[119] !== Z ||
  n[120] !== N ||
  n[121] !== M ||
  n[122] !== Q ||
  n[123] !== L ||
  n[124] !== Xe
    ? ((Ze = {
        isLeftOpen: N,
        isRightOpen: M,
        isResizing: L,
        collapse: Z,
        expand: Q,
        toggle: Xe,
      }),
      (n[119] = Z),
      (n[120] = N),
      (n[121] = M),
      (n[122] = Q),
      (n[123] = L),
      (n[124] = Xe),
      (n[125] = Ze))
    : (Ze = n[125]);
  let Qe = Ze,
    $e = j && !Y && N && M,
    et = `min(calc(100% - ${E}px), max(0px, ${N && M ? `calc(var(--split-left-width, 100%) - (${E}px / 2))` : `calc(100% - (${E}px / 2))`}))`,
    tt = L && `cursor-col-resize`,
    nt;
  n[126] !== s || n[127] !== tt
    ? ((nt = t(
        `group/split-view relative h-full w-full min-w-0 overflow-hidden`,
        tt,
        s,
      )),
      (n[126] = s),
      (n[127] = tt),
      (n[128] = nt))
    : (nt = n[128]);
  let rt = `${i}-left`,
    it = !N && `pointer-events-none`,
    at;
  n[129] !== c || n[130] !== it
    ? ((at = t(
        `absolute inset-y-0 left-0 min-w-0 overflow-hidden [will-change:width]`,
        it,
        `duration-relaxed ease-basic`,
        c,
      )),
      (n[129] = c),
      (n[130] = it),
      (n[131] = at))
    : (at = n[131]);
  let ot = L ? `none` : `width`,
    st;
  n[132] === ot
    ? (st = n[133])
    : ((st = {
        width: `var(--split-left-width, 100%)`,
        contain: `strict`,
        transitionProperty: ot,
      }),
      (n[132] = ot),
      (n[133] = st));
  let ct = N ? `visible` : `hidden`,
    lt = `${i}-left`,
    ut;
  n[134] !== a || n[135] !== ct || n[136] !== lt
    ? ((ut = (0, b.jsx)(`div`, {
        className: `h-full min-w-0`,
        children: (0, b.jsx)(y.Activity, { mode: ct, name: lt, children: a }),
      })),
      (n[134] = a),
      (n[135] = ct),
      (n[136] = lt),
      (n[137] = ut))
    : (ut = n[137]);
  let dt;
  n[138] !== rt || n[139] !== at || n[140] !== st || n[141] !== ut
    ? ((dt = (0, b.jsx)(`div`, {
        ref: U,
        id: rt,
        className: at,
        style: st,
        children: ut,
      })),
      (n[138] = rt),
      (n[139] = at),
      (n[140] = st),
      (n[141] = ut),
      (n[142] = dt))
    : (dt = n[142]);
  let ft;
  n[143] !== F ||
  n[144] !== N ||
  n[145] !== d ||
  n[146] !== We ||
  n[147] !== et ||
  n[148] !== He ||
  n[149] !== E ||
  n[150] !== j ||
  n[151] !== i ||
  n[152] !== Oe ||
  n[153] !== Ce ||
  n[154] !== Y ||
  n[155] !== $e ||
  n[156] !== L ||
  n[157] !== w ||
  n[158] !== T
    ? ((ft =
        j && !Y && N
          ? (0, b.jsx)(`div`, {
              ref: W,
              role: `separator`,
              "aria-controls": `${i}-left`,
              "aria-hidden": !$e,
              "aria-label": Ce.formatMessage({
                id: `splitView.resize`,
                defaultMessage: `Resize panels`,
                description: `Accessible name for the split-view resize handle`,
              }),
              "aria-orientation": `vertical`,
              "aria-valuemax": se(F, w, T),
              "aria-valuemin": Math.min(w, F),
              "aria-valuenow": ce(F * Oe, F, w, T),
              className: t(
                `group absolute inset-y-0 z-20 select-none touch-none`,
                `cursor-col-resize duration-relaxed ease-basic [will-change:left]`,
                `focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring`,
                $e ? `opacity-100` : `opacity-0 pointer-events-none`,
                d,
              ),
              style: {
                width: `${E}px`,
                left: et,
                transitionProperty: L ? `none` : `left, opacity`,
              },
              onKeyDown: We,
              onPointerDown: He,
              tabIndex: $e ? 0 : -1,
              children: (0, b.jsx)(`div`, {
                className: t(
                  `pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-border transition-colors duration-relaxed ease-basic`,
                  L
                    ? `bg-text/25`
                    : `group-hover:bg-text/25 group-active:bg-text/25 group-focus-visible:bg-text/25`,
                ),
              }),
            })
          : null),
      (n[143] = F),
      (n[144] = N),
      (n[145] = d),
      (n[146] = We),
      (n[147] = et),
      (n[148] = He),
      (n[149] = E),
      (n[150] = j),
      (n[151] = i),
      (n[152] = Oe),
      (n[153] = Ce),
      (n[154] = Y),
      (n[155] = $e),
      (n[156] = L),
      (n[157] = w),
      (n[158] = T),
      (n[159] = ft))
    : (ft = n[159]);
  let pt = Y
      ? `z-30 shadow-[-16px_0_32px_rgba(0,0,0,0.28)] electron:bg-surface electron:elevation-prominent windows:rounded-tl-lg`
      : `z-10`,
    mt = M ? `opacity-100` : `opacity-0`,
    ht = !M && `pointer-events-none`,
    gt;
  n[160] !== u || n[161] !== pt || n[162] !== mt || n[163] !== ht
    ? ((gt = t(
        `absolute inset-y-0 min-w-0 overflow-hidden [will-change:transform]`,
        pt,
        mt,
        ht,
        `duration-relaxed ease-basic`,
        u,
      )),
      (n[160] = u),
      (n[161] = pt),
      (n[162] = mt),
      (n[163] = ht),
      (n[164] = gt))
    : (gt = n[164]);
  let _t = L ? `none` : `width, transform, opacity`,
    vt;
  n[165] === _t
    ? (vt = n[166])
    : ((vt = {
        width: `var(--split-right-width, 0px)`,
        minWidth: 0,
        maxWidth: `var(--split-right-width, 0px)`,
        right: 0,
        transform: `translateX(var(--split-right-translate, 0px))`,
        contain: `strict`,
        transitionProperty: _t,
      }),
      (n[165] = _t),
      (n[166] = vt));
  let yt;
  n[167] !== M || n[168] !== j || n[169] !== i || n[170] !== o
    ? ((yt = j
        ? (0, b.jsx)(`div`, {
            className: `h-full min-w-0`,
            children: (0, b.jsx)(y.Activity, {
              mode: M ? `visible` : `hidden`,
              name: `${i}-right`,
              children: (0, b.jsx)(`div`, {
                className: t(
                  `h-full w-full min-w-0 transition-opacity duration-relaxed ease-basic`,
                  M ? `opacity-100` : `opacity-0`,
                ),
                style: { transitionDelay: M ? `${ve}ms` : `0ms` },
                children: o,
              }),
            }),
          })
        : null),
      (n[167] = M),
      (n[168] = j),
      (n[169] = i),
      (n[170] = o),
      (n[171] = yt))
    : (yt = n[171]);
  let bt;
  n[172] !== gt || n[173] !== vt || n[174] !== yt
    ? ((bt = (0, b.jsx)(`div`, {
        ref: G,
        className: gt,
        style: vt,
        children: yt,
      })),
      (n[172] = gt),
      (n[173] = vt),
      (n[174] = yt),
      (n[175] = bt))
    : (bt = n[175]);
  let $;
  n[176] !== nt || n[177] !== dt || n[178] !== ft || n[179] !== bt
    ? (($ = (0, b.jsxs)(`div`, {
        ref: z,
        className: nt,
        children: [dt, ft, bt],
      })),
      (n[176] = nt),
      (n[177] = dt),
      (n[178] = ft),
      (n[179] = bt),
      (n[180] = $))
    : ($ = n[180]);
  let xt;
  return (
    n[181] !== Qe || n[182] !== $
      ? ((xt = (0, b.jsx)(ye.Provider, { value: Qe, children: $ })),
        (n[181] = Qe),
        (n[182] = $),
        (n[183] = xt))
      : (xt = n[183]),
    xt
  );
}
function te() {
  let e = (0, fe.c)(2),
    [t, n] = (0, y.useState)(x.version),
    r,
    i;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = () => {}), (i = []), (e[0] = r), (e[1] = i))
      : ((r = e[0]), (i = e[1])),
    (0, y.useEffect)(r, i),
    t
  );
}
function ne(e, t) {
  for (let t of e) t.current?.style.setProperty(`transition`, `none`);
  (t.current != null && cancelAnimationFrame(t.current),
    (t.current = requestAnimationFrame(() => {
      t.current = requestAnimationFrame(() => {
        for (let t of e) t.current?.style.removeProperty(`transition`);
        t.current = null;
      });
    })));
}
function re(e, t) {
  t.current != null && (cancelAnimationFrame(t.current), (t.current = null));
  for (let t of e) t.current?.style.removeProperty(`transition`);
}
function ie(e, t, n) {
  let r = n.current;
  return (
    r ?? ((r = t.getBoundingClientRect().left), (n.current = r)),
    e.clientX - r
  );
}
function m(e) {
  return Math.max(0, e);
}
function h(e, t) {
  return e || (t?.getBoundingClientRect().width ?? 0);
}
function g(e) {
  return Math.min(Math.max(e, 0), 1);
}
function ae(e) {
  return e == null ? he : g(e / 100);
}
function oe(e, t) {
  return e === 0 ? 0 : g(t / e);
}
function se(e, t, n) {
  let r = m(e),
    i = r - n;
  return i <= t ? Math.max(0, r) : Math.max(t, i);
}
function ce(e, t, n, r) {
  let i = m(t);
  if (i === 0) return 0;
  let a = Math.min(n, i),
    o = se(t, n, r);
  return o <= a ? Math.max(0, i) : Math.min(Math.max(e, a), o);
}
function le(e, t) {
  return Math.min(Math.max(e, 0), t);
}
function _({
  containerWidth: e,
  minLeftWidth: t,
  minRightWidth: n,
  leftWidth: r,
}) {
  let i = m(e),
    a = ce(r, e, t, n),
    o = le(Math.max(0, i - a), i);
  return {
    openAvailableWidth: i,
    boundedLeftWidth: a,
    boundedLeftRatio: oe(i, a),
    rightWidth: o,
  };
}
function ue({
  containerWidth: e,
  drawerMaxWidth: t,
  drawerVisibleInset: n,
  minRightWidth: r,
  isOpen: i,
  node: a,
  rafRef: o,
}) {
  let s = d({ containerWidth: e, maxWidth: t, minWidth: r, visibleInset: n });
  v({
    containerWidth: e,
    handleWidth: 0,
    nextLeftWidth: e,
    rightWidth: s,
    rightTranslate: i ? 0 : s,
    node: a,
    rafRef: o,
    opts: { immediate: !0 },
  });
}
function de(e, t, n) {
  t.current !== n && (c(e, n), (t.current = n));
}
function v({
  containerWidth: e,
  handleWidth: t,
  nextLeftWidth: n,
  rightWidth: r,
  rightTranslate: i,
  node: a,
  rafRef: o,
  opts: s,
}) {
  let c = m(e),
    l = Math.min(Math.max(n, 0), c),
    u = Math.max(0, c - l),
    d = le(r ?? u, c),
    f = le(i ?? 0, d),
    p = () => {
      (a.style.setProperty(`--split-left-width`, `${l}px`),
        a.style.setProperty(`--split-handle-width`, `${t}px`),
        a.style.setProperty(`--split-right-width`, `${d}px`),
        a.style.setProperty(`--split-right-translate`, `${f}px`),
        a
          .querySelector(`:scope > [role="separator"]`)
          ?.setAttribute(`aria-valuenow`, String(l)));
    };
  if (
    (o.current != null && (cancelAnimationFrame(o.current), (o.current = null)),
    s?.immediate)
  ) {
    p();
    return;
  }
  o.current = requestAnimationFrame(p);
}
var fe, y, b, pe, me, he, ge, _e, ve, x, ye;
function be() {
  return (be = e(() => {
    ((fe = u()),
      i(),
      (y = o()),
      n(),
      a(),
      p(),
      (b = s()),
      (pe = 12),
      (me = 160),
      (he = 0.5),
      (ge = 10),
      (_e = 720),
      (ve = 150),
      (x = { version: 0, listeners: new Set() }),
      (ye = (0, y.createContext)(null)));
  }))();
}
export { be as n, ee as t };
//# sourceMappingURL=split-view-34e9cb369d22.js.map
