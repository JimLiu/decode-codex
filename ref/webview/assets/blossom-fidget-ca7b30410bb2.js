import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  BT as t,
  Stn as n,
  _tn as r,
  bE as i,
  cE as a,
  cfn as o,
  eln as s,
  lE as c,
  ltn as ee,
  sfn as l,
  utn as u,
  vtn as te,
  xE as ne,
  xtn as d,
  zT as f,
} from "./app-shared-122c56612a72.js";
import { Js as re, Ys as ie } from "./app-primary-1a9a7a89414a.js";
var ae;
function p() {
  return (p = e(() => {
    ae =
      `` +
      new URL(`chatgpt-iris-vibrant-dark-f96cf0d3bd49.png`, import.meta.url)
        .href;
  }))();
}
var oe;
function m() {
  return (m = e(() => {
    oe =
      `` +
      new URL(`chatgpt-iris-vibrant-light-9f5a2e48c3cb.png`, import.meta.url)
        .href;
  }))();
}
function h() {
  let e = (0, ue.c)(79),
    [r, i] = (0, g.useState)(`idle`),
    a = te(0),
    o = t(),
    s = ne(),
    l = (0, g.useRef)(null),
    u = (0, g.useRef)(0),
    d = (0, g.useRef)(null),
    f = (0, g.useRef)(!1),
    ie = (0, g.useRef)(null),
    p = (0, g.useRef)(!1),
    m = (0, g.useRef)(1),
    h = (0, g.useRef)(null),
    he = r !== `idle`,
    y = 1;
  o || (r === `dragging` ? (y = 1.2) : r === `hovering` && (y = 1.05));
  let ge;
  e[0] === o
    ? (ge = e[1])
    : ((ge = o ? { duration: 0 } : de), (e[0] = o), (e[1] = ge));
  let b = ge,
    x;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = function () {
        (l.current != null &&
          (cancelAnimationFrame(l.current), (l.current = null)),
          (ie.current = null));
      }),
      (e[2] = x))
    : (x = e[2]);
  let S = x,
    C;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = function () {
        (h.current?.stop(), (h.current = null));
      }),
      (e[3] = C))
    : (C = e[3]);
  let w = C,
    T;
  e[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = function () {
        (w(), (p.current = !1), (u.current = m.current * v.hoverRotationSpeed));
      }),
      (e[4] = T))
    : (T = e[4]);
  let E = T,
    D;
  e[5] === a
    ? (D = e[6])
    : ((D = function (e) {
        w();
        let t = a.get(),
          n =
            m.current < 0
              ? Math.floor(t / v.stepDegrees) * v.stepDegrees - v.stepDegrees
              : Math.ceil(t / v.stepDegrees) * v.stepDegrees + v.stepDegrees,
          r = ee(a, n, {
            ...de,
            onComplete: () => {
              (h.current === r && (h.current = null), e?.());
            },
          });
        h.current = r;
      }),
      (e[5] = a),
      (e[6] = D));
  let O = D,
    k;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = function () {
        ((u.current = 0), (p.current = !1), S());
      }),
      (e[7] = k))
    : (k = e[7]);
  let A = k,
    j;
  e[8] !== O || e[9] !== o
    ? ((j = function () {
        (A(), o || O());
      }),
      (e[8] = O),
      (e[9] = o),
      (e[10] = j))
    : (j = e[10]);
  let _e = j,
    M;
  e[11] !== o || e[12] !== a
    ? ((M = (e) => {
        if (o || d.current != null || u.current === 0) return (S(), !1);
        let t = ie.current ?? e;
        ie.current = e;
        let n = Math.min(e - t, pe) / 1e3,
          r = u.current;
        if ((a.set(a.get() + r * n), p.current)) {
          let e = Math.max(
            0,
            Math.abs(r) - v.momentumDecelerationPerSecond * n,
          );
          if (e <= (f.current ? v.hoverRotationSpeed : v.momentumSnapThreshold))
            return (
              (m.current = r < 0 ? -1 : 1),
              f.current ? (E(), !0) : (A(), !1)
            );
          u.current = e * Math.sign(r);
        }
        return !0;
      }),
      (e[11] = o),
      (e[12] = a),
      (e[13] = M))
    : (M = e[13]);
  let ve = c(M),
    N;
  e[14] !== ve || e[15] !== o
    ? ((N = function () {
        if (l.current != null || u.current === 0 || d.current != null || o)
          return;
        let e = (t) => {
          ((l.current = null), ve(t) && (l.current = requestAnimationFrame(e)));
        };
        l.current = requestAnimationFrame(e);
      }),
      (e[14] = ve),
      (e[15] = o),
      (e[16] = N))
    : (N = e[16]);
  let P = N,
    F;
  e[17] === P
    ? (F = e[18])
    : ((F = (e) => {
        e ? (w(), A()) : f.current && d.current == null && (E(), P());
      }),
      (e[17] = P),
      (e[18] = F));
  let ye = (0, g.useEffectEvent)(F),
    I,
    L;
  (e[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = () => () => {
        (S(), h.current?.stop());
      }),
      (L = []),
      (e[19] = I),
      (e[20] = L))
    : ((I = e[19]), (L = e[20])),
    (0, g.useEffect)(I, L));
  let R;
  e[21] !== o || e[22] !== ye
    ? ((R = () => {
        ye(o);
      }),
      (e[21] = o),
      (e[22] = ye),
      (e[23] = R))
    : (R = e[23]);
  let z;
  (e[24] === o ? (z = e[25]) : ((z = [o]), (e[24] = o), (e[25] = z)),
    (0, g.useEffect)(R, z));
  let B;
  e[26] !== O || e[27] !== P || e[28] !== o
    ? ((B = function (e) {
        if (!(e.pointerType === `touch` || f.current)) {
          if (p.current) m.current = u.current < 0 ? -1 : 1;
          else {
            let t = e.currentTarget.getBoundingClientRect();
            m.current = e.clientX > t.left + t.width / 2 ? -1 : 1;
          }
          ((f.current = !0),
            d.current ??
              (i(`hovering`),
              S(),
              (p.current = !1),
              (u.current = 0),
              o ||
                O(() => {
                  f.current && d.current == null && (E(), P());
                })));
        }
      }),
      (e[26] = O),
      (e[27] = P),
      (e[28] = o),
      (e[29] = B))
    : (B = e[29]);
  let be = B,
    xe;
  e[30] === _e
    ? (xe = e[31])
    : ((xe = function (e) {
        e.pointerType !== `touch` &&
          f.current &&
          ((f.current = !1), d.current ?? (i(`idle`), _e()));
      }),
      (e[30] = _e),
      (e[31] = xe));
  let Se = xe,
    Ce;
  e[32] === a
    ? (Ce = e[33])
    : ((Ce = function (e) {
        if (e.button !== 0 || !e.isPrimary || d.current != null) return;
        (e.preventDefault(), w(), S(), (p.current = !1), (u.current = 0));
        let t = e.currentTarget.getBoundingClientRect(),
          n = t.left + t.width / 2,
          r = t.top + t.height / 2,
          o = a.get(),
          s = Math.min(t.width, t.height) * me,
          c = Math.hypot(e.clientX - n, e.clientY - r),
          ee = c < s ? null : se(e.clientX, e.clientY, n, r, o);
        ((d.current = {
          centerX: n,
          centerY: r,
          direction: null,
          minimumDragRadius: s,
          pointerId: e.pointerId,
          rotationOffset: ee == null ? null : o - ee,
          samples: [ce(o, c, e.nativeEvent)],
        }),
          e.currentTarget.setPointerCapture(e.pointerId),
          i(`dragging`));
      }),
      (e[32] = a),
      (e[33] = Ce));
  let we = Ce,
    Te;
  e[34] !== o || e[35] !== a
    ? ((Te = function (e, t) {
        let n = a.get(),
          r = Math.hypot(e.clientX - t.centerX, e.clientY - t.centerY);
        if (r < t.minimumDragRadius) {
          ((t.rotationOffset = null), (t.samples = [ce(n, r, e)]));
          return;
        }
        if (t.rotationOffset == null) {
          ((t.rotationOffset =
            n - se(e.clientX, e.clientY, t.centerX, t.centerY, n)),
            (t.samples = [ce(n, r, e)]));
          return;
        }
        let i =
            se(
              e.clientX,
              e.clientY,
              t.centerX,
              t.centerY,
              n - t.rotationOffset,
            ) + t.rotationOffset,
          s = i - n;
        (s !== 0 && (t.direction = s > 0 ? 1 : -1),
          o || a.set(i),
          t.samples.push(ce(i, r, e)));
        let c = t.samples[0];
        for (
          ;
          t.samples.length > 1 && c != null && e.timeStamp - c.timeStamp > fe;

        )
          (t.samples.shift(), (c = t.samples[0]));
      }),
      (e[34] = o),
      (e[35] = a),
      (e[36] = Te))
    : (Te = e[36]);
  let V = Te,
    Ee;
  e[37] === V
    ? (Ee = e[38])
    : ((Ee = function (e) {
        let t = d.current;
        if (t == null || t.pointerId !== e.pointerId) return;
        e.preventDefault();
        let n = e.nativeEvent.getCoalescedEvents(),
          r = n.length > 0 ? n : [e.nativeEvent];
        for (let e of r) V(e, t);
      }),
      (e[37] = V),
      (e[38] = Ee));
  let De = Ee,
    H;
  e[39] !== P || e[40] !== o || e[41] !== V
    ? ((H = function (e, t) {
        let n = d.current;
        if (n == null || n.pointerId !== e.pointerId) return;
        if (t) {
          if ((V(e.nativeEvent, n), e.pointerType !== `touch`)) {
            let t = e.currentTarget.getBoundingClientRect();
            f.current =
              e.clientX >= t.left &&
              e.clientX <= t.right &&
              e.clientY >= t.top &&
              e.clientY <= t.bottom;
          }
        } else e.pointerType !== `touch` && (f.current = !1);
        ((d.current = null),
          e.currentTarget.hasPointerCapture(e.pointerId) &&
            e.currentTarget.releasePointerCapture(e.pointerId),
          i(f.current ? `hovering` : `idle`),
          n.direction != null && (m.current = n.direction));
        let r = le(n.samples),
          a =
            t && !o
              ? Math.min(v.maximumMomentumVelocity, Math.abs(r)) * Math.sign(r)
              : 0;
        (a !== 0 && (m.current = a < 0 ? -1 : 1),
          (u.current = a),
          Math.abs(a) >= v.minimumMomentumVelocity
            ? ((p.current = !0), P())
            : f.current && !o
              ? (E(), P())
              : A());
      }),
      (e[39] = P),
      (e[40] = o),
      (e[41] = V),
      (e[42] = H))
    : (H = e[42]);
  let U = H,
    W;
  e[43] === y ? (W = e[44]) : ((W = { scale: y }), (e[43] = y), (e[44] = W));
  let G, K;
  e[45] === U
    ? ((G = e[46]), (K = e[47]))
    : ((G = (e) => {
        U(e, !1);
      }),
      (K = (e) => {
        U(e, !1);
      }),
      (e[45] = U),
      (e[46] = G),
      (e[47] = K));
  let q;
  e[48] === U
    ? (q = e[49])
    : ((q = (e) => {
        U(e, !0);
      }),
      (e[48] = U),
      (e[49] = q));
  let J;
  e[50] === a ? (J = e[51]) : ((J = { rotate: a }), (e[50] = a), (e[51] = J));
  let Oe = he ? 0 : 0.2,
    Y;
  e[52] === Oe
    ? (Y = e[53])
    : ((Y = { opacity: Oe }), (e[52] = Oe), (e[53] = Y));
  let ke;
  e[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = (0, _.jsx)(re, { className: `size-full` })), (e[54] = ke))
    : (ke = e[54]);
  let X;
  e[55] !== b || e[56] !== Y
    ? ((X = (0, _.jsx)(n.div, {
        animate: Y,
        className: `absolute inset-0 text-default`,
        initial: !1,
        transition: b,
        children: ke,
      })),
      (e[55] = b),
      (e[56] = Y),
      (e[57] = X))
    : (X = e[57]);
  let Ae = +!!he,
    Z;
  e[58] === Ae
    ? (Z = e[59])
    : ((Z = { opacity: Ae }), (e[58] = Ae), (e[59] = Z));
  let je = s === !0 ? ae : oe,
    Q;
  e[60] !== b || e[61] !== Z || e[62] !== je
    ? ((Q = (0, _.jsx)(n.img, {
        alt: ``,
        animate: Z,
        className: `absolute inset-0 block size-full scale-90`,
        draggable: !1,
        initial: !1,
        src: je,
        transition: b,
      })),
      (e[60] = b),
      (e[61] = Z),
      (e[62] = je),
      (e[63] = Q))
    : (Q = e[63]);
  let $;
  e[64] !== J || e[65] !== X || e[66] !== Q
    ? (($ = (0, _.jsxs)(n.div, {
        className: `size-full`,
        style: J,
        children: [X, Q],
      })),
      (e[64] = J),
      (e[65] = X),
      (e[66] = Q),
      (e[67] = $))
    : ($ = e[67]);
  let Me;
  return (
    e[68] !== we ||
    e[69] !== be ||
    e[70] !== Se ||
    e[71] !== De ||
    e[72] !== b ||
    e[73] !== W ||
    e[74] !== G ||
    e[75] !== K ||
    e[76] !== q ||
    e[77] !== $
      ? ((Me = (0, _.jsx)(n.div, {
          "aria-hidden": `true`,
          animate: W,
          className: `pointer-events-auto relative size-15 cursor-interaction touch-none select-none`,
          initial: !1,
          transition: b,
          onLostPointerCapture: G,
          onPointerCancel: K,
          onPointerDown: we,
          onPointerEnter: be,
          onPointerLeave: Se,
          onPointerMove: De,
          onPointerUp: q,
          children: $,
        })),
        (e[68] = we),
        (e[69] = be),
        (e[70] = Se),
        (e[71] = De),
        (e[72] = b),
        (e[73] = W),
        (e[74] = G),
        (e[75] = K),
        (e[76] = q),
        (e[77] = $),
        (e[78] = Me))
      : (Me = e[78]),
    Me
  );
}
function se(e, t, n, r, i) {
  let a = (Math.atan2(t - r, e - n) * 180) / Math.PI;
  return (a < 0 && (a += 360), a + Math.round((i - a) / 360) * 360);
}
function ce(e, t, n) {
  return { radius: t, rotation: e, timeStamp: n.timeStamp };
}
function le(e) {
  let t = e[0],
    n = e.at(-1);
  if (t == null || n == null || n.timeStamp <= t.timeStamp) return 0;
  let r = 0,
    i = t;
  for (let t of e.slice(1)) {
    let e = (i.radius + t.radius) / 2;
    ((r += ((t.rotation - i.rotation) * Math.PI * e) / 180), (i = t));
  }
  return (r / (n.timeStamp - t.timeStamp)) * 1e3;
}
var ue, g, _, v, de, fe, pe, me;
function he() {
  return (he = e(() => {
    ((ue = l()),
      u(),
      d(),
      r(),
      (g = o()),
      p(),
      m(),
      f(),
      ie(),
      i(),
      a(),
      (_ = s()),
      (v = {
        hoverRotationSpeed: 60,
        maximumMomentumVelocity: 1500,
        minimumMomentumVelocity: 45,
        momentumDecelerationPerSecond: 180,
        momentumSnapThreshold: 12,
        stepDegrees: 60,
      }),
      (de = { type: `spring`, visualDuration: 0.2, bounce: 0 }),
      (fe = 80),
      (pe = 40),
      (me = 0.1));
  }))();
}
he();
export { h as BlossomFidget };
//# sourceMappingURL=blossom-fidget-ca7b30410bb2.js.map
