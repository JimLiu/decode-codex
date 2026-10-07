import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { V0t as t } from "./app-shared-122c56612a72.js";
import {
  $n as n,
  Ca as r,
  H as i,
  Jn as a,
  Qn as o,
  Vi as s,
  br as c,
  zi as l,
} from "./three.core-cb39b1271a0d.js";
import { n as u, r as d } from "./three.module-b65ff644899d.js";
var f;
function p() {
  return (p = e(() => {
    f = [
      0, 0.66148, 2.103122, 3.214896, 4.031711, 4.752532, 5.393067, 5.962045,
      6.480408, 6.944665, 7.389724, 7.79115, 8.162905, 8.515461, 8.840093,
      9.135053, 9.498082, 9.745919, 9.993755, 10.255555, 10.489429, 10.711086,
      10.932742, 11.133455, 11.335913, 11.5279, 11.71465, 11.880456, 12.056734,
      12.203342, 12.369148, 12.494812, 12.711233, 12.821189, 12.953834,
      13.076007, 13.203416, 13.322098, 13.43729, 13.550736, 13.665928,
      13.765412, 13.868386, 13.969615, 14.058627, 14.15113, 14.229669,
      14.313445, 14.405948, 14.477506, 14.557791, 14.634586, 14.704399,
      14.760249, 14.837044, 14.89813, 14.962708, 15.022049, 15.070918,
      15.138986, 15.184364, 15.229743, 15.283848, 15.3205, 15.386823, 15.418239,
      15.468853, 15.510741, 15.564846, 15.564846, 15.636405, 15.636405,
      15.707963, 15.781267, 15.781267, 15.781267, 15.852826, 15.852826,
      15.852826, 15.905185, 15.947073, 15.947073, 15.962781, 15.997688,
      15.997688, 16.029104, 16.043066, 16.070992, 16.070992, 16.095426,
      16.095426, 16.109389, 16.132078, 16.132078, 16.132078, 16.166985,
      16.166985, 16.166985, 16.166985, 16.186183, 16.186183, 16.186183,
      16.186183, 16.200146, 16.200146, 16.217599, 16.217599, 16.217599,
      16.217599, 16.217599, 16.217599, 16.217599, 16.200146, 16.200146,
      16.200146, 16.186183, 16.186183, 16.186183, 16.186183, 16.166985,
      16.166985, 16.166985, 16.166985, 16.166985, 16.153022, 16.132078,
      16.132078, 16.132078, 16.132078, 16.109389, 16.095426, 16.095426,
      16.095426, 16.070992, 16.070992, 16.070992, 16.043066, 16.043066,
      16.029104, 16.029104, 16.029104, 15.997688, 15.997688, 15.997688,
      15.962781, 15.947073, 15.947073, 15.947073, 15.947073, 15.905185,
      15.905185, 15.905185, 15.905185, 15.905185, 15.852826, 15.852826,
      15.852826, 15.852826, 15.852826, 15.852826, 15.852826, 15.781267,
      15.781267, 15.781267, 15.781267, 15.781267, 15.781267, 15.781267,
      15.781267, 15.781267, 15.781267, 15.781267, 15.781267, 15.781267,
      15.707963, 15.707963, 15.707963, 15.707963, 15.707963, 15.707963,
      15.707963,
    ];
  }))();
}
function m(e, d, p, m, y) {
  let b = p,
    x = new u({
      canvas: e,
      alpha: !0,
      antialias: !0,
      powerPreference: `low-power`,
    });
  (x.setClearColor(0, 0), (x.outputColorSpace = l), (x.toneMapping = 0));
  let S = new s(),
    C = new c(-159, 159, 159, -159, 1, 5e3);
  C.position.z = 1300;
  let w = new r(112, 47, 80, 160),
    T = new n({ color: b.color }),
    E = new o(w, T);
  S.add(E);
  let D = h(b),
    O = f.at(-1) ?? 1,
    k = f[0] ?? 0,
    A = null,
    j,
    M = document.hidden,
    N = !1,
    P = null,
    F = 0,
    I = null,
    L = null;
  function R(e) {
    if (N) return;
    P ?? ((P = e), y());
    let t = (e - P) / (L?.duration ?? g),
      n = Math.min(1, t);
    if (L != null) {
      let e = n,
        t = L.target - L.angle,
        r = (L.velocity * L.duration) / 1e3;
      ((E.rotation.y =
        L.angle +
        t * (3 * e * e - 2 * e * e * e) +
        r * (e * e * e - 2 * e * e + e)),
        (F =
          ((t * (6 * e - 6 * e * e) + r * (3 * e * e - 4 * e + 1)) * 1e3) /
          L.duration));
      let i = e * e * (3 - 2 * e);
      (E.scale.setScalar(a.lerp(L.scale, 1, i)),
        T.color.copy(L.color).lerp(L.landingColor, i));
    } else {
      let e = n * (f.length - 1),
        t = Math.floor(e),
        r = f[t] ?? O,
        i = f[Math.min(t + 1, f.length - 1)] ?? O,
        o = a.lerp(r, i, e - t);
      if (
        ((E.rotation.y = (o / O) * v * Math.PI * 2),
        (F = (((i - r) / O) * v * Math.PI * 2 * (f.length - 1) * 1e3) / g),
        E.scale.setScalar(1 - 0.02 * (1 - Math.cos(2 * Math.PI * n))),
        D != null)
      ) {
        let e = (o - k) / (O - k),
          t = Math.min(1, Math.max(0, e / 0.96)) * (D.length - 1),
          n = Math.floor(t),
          r = Math.min(1, Math.max(0, (t - n - 0.55) / 0.45)),
          i = r * r * r * (r * (r * 6 - 15) + 10),
          a = D[0];
        a != null &&
          T.color
            .copy(D[n] ?? a)
            .lerp(D[Math.min(n + 1, D.length - 1)] ?? a, i);
      }
    }
    (x.render(S, C),
      n < 1
        ? (A = requestAnimationFrame(R))
        : ((A = null),
          I?.resolve(void 0),
          (I = null),
          b.repeatDelayMs != null &&
            (j = window.setTimeout(() => {
              H({ ...b, color: b.landingColor });
            }, b.repeatDelayMs))));
  }
  function z(e) {
    (e.preventDefault(),
      (N = !0),
      window.clearTimeout(j),
      A != null && cancelAnimationFrame(A),
      I?.resolve(void 0),
      (I = null),
      m());
  }
  function B() {
    let { width: t, height: n } = e.getBoundingClientRect(),
      r = d.getBoundingClientRect();
    t === 0 ||
      n === 0 ||
      r.width === 0 ||
      r.height === 0 ||
      N ||
      ((C.right = (159 * t) / r.width),
      (C.left = -C.right),
      (C.top = (159 * n) / r.height),
      (C.bottom = -C.top),
      C.updateProjectionMatrix(),
      x.setPixelRatio(Math.min(window.devicePixelRatio, 2)),
      x.setSize(t, n, !1),
      x.render(S, C));
  }
  let V = new ResizeObserver(B);
  (V.observe(e, {
    box:
      `devicePixelContentBoxSize` in ResizeObserverEntry.prototype
        ? `device-pixel-content-box`
        : `content-box`,
  }),
    window.addEventListener(`resize`, B),
    B(),
    e.addEventListener(`webglcontextlost`, z),
    document.addEventListener(`visibilitychange`, U),
    x.render(S, C),
    document.hidden || (A = requestAnimationFrame(R)));
  function H(e) {
    if (!N) {
      if (((b = e), window.clearTimeout(j), (j = void 0), document.hidden)) {
        M = !0;
        return;
      }
      if (A == null)
        ((L = null),
          (P = null),
          (D = h(e)),
          T.color.set(e.color),
          (A = requestAnimationFrame(R)));
      else {
        let t = E.rotation.y,
          n = (Math.ceil(t / (Math.PI * 2)) + 1) * Math.PI * 2;
        ((L = {
          angle: t,
          velocity: F,
          target: n,
          scale: E.scale.x,
          color: T.color.clone(),
          landingColor: new i(e.landingColor),
          duration: Math.min(_, (3e3 * (n - t)) / Math.max(F, 1)),
        }),
          (P = performance.now()));
      }
    }
  }
  function U() {
    document.hidden
      ? ((M = A != null || j != null),
        window.clearTimeout(j),
        (j = void 0),
        A != null && (cancelAnimationFrame(A), (A = null)),
        I != null &&
          ((M = !1),
          (E.rotation.y = 0),
          E.scale.setScalar(1),
          T.color.set(b.landingColor),
          I.resolve(void 0),
          (I = null)))
      : M &&
        ((M = !1),
        H({
          ...b,
          color: b.landingColor,
          palette: b.repeatDelayMs == null ? void 0 : b.palette,
        }));
  }
  return {
    spin: H,
    settle() {
      return I == null
        ? (window.clearTimeout(j),
          (j = void 0),
          (b = { ...b, repeatDelayMs: void 0 }),
          N || document.hidden || A == null
            ? Promise.resolve()
            : ((I = t()),
              H({ ...b, color: b.landingColor, palette: void 0 }),
              I.promise))
        : I.promise;
    },
    dispose() {
      ((N = !0),
        window.clearTimeout(j),
        A != null && cancelAnimationFrame(A),
        I?.resolve(void 0),
        (I = null),
        e.removeEventListener(`webglcontextlost`, z),
        document.removeEventListener(`visibilitychange`, U),
        V.disconnect(),
        window.removeEventListener(`resize`, B),
        w.dispose(),
        T.dispose(),
        x.dispose());
    },
  };
}
function h({ color: e, palette: t, landingColor: n }) {
  return t?.length ? [e, ...t, ...t, n].map((e) => new i(e)) : null;
}
var g, _, v;
function y() {
  return (y = e(() => {
    (d(), p(), (g = 3e3), (_ = 900), (v = 2));
  }))();
}
y();
export { m as renderOrbitIntroductionLogo };
//# sourceMappingURL=orbit-introduction-logo-renderer-d62ea6bc873e.js.map
