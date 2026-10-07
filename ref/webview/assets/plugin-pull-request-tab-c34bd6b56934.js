import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $2 as t,
  $Mt as n,
  $ft as r,
  CEt as i,
  Cyt as a,
  DEt as o,
  FE as s,
  FKt as c,
  IE as l,
  IKt as u,
  LE as d,
  ME as f,
  Nin as p,
  No as m,
  Oin as h,
  PE as g,
  Po as _,
  Q2 as v,
  QJt as y,
  QMt as b,
  RE as x,
  UT as S,
  WT as C,
  ZJt as w,
  _7t as T,
  bE as E,
  byt as D,
  cfn as O,
  eln as k,
  ept as A,
  f7t as j,
  fZt as ee,
  jEt as te,
  kEt as M,
  lkt as ne,
  m7t as re,
  mkt as ie,
  pZt as ae,
  sfn as N,
  wyt as oe,
  xE as se,
  y7t as P,
} from "./app-shared-122c56612a72.js";
import {
  $In as ce,
  $Jt as le,
  ALt as ue,
  F6 as de,
  Gvn as fe,
  HIn as pe,
  Jvn as me,
  Kvn as he,
  L6 as ge,
  QJt as _e,
  Rqt as ve,
  bat as ye,
  dA as be,
  fA as xe,
  jLt as F,
  qvn as Se,
  xat as Ce,
  zqt as we,
} from "./app-initial-69cd8dbddec5.js";
import { r as Te, t as Ee } from "./plugin-view-frame-e1f4c44dd011.js";
function De(e) {
  let t = (0, I.c)(6),
    { children: r, fallback: i } = e,
    a = i === void 0 ? null : i,
    o = T(n, `3821940642`),
    s = P(M),
    c = P(C),
    l;
  return (
    t[0] !== r || t[1] !== o || t[2] !== a || t[3] !== c || t[4] !== s
      ? ((l = o ? r(!s || c) : a),
        (t[0] = r),
        (t[1] = o),
        (t[2] = a),
        (t[3] = c),
        (t[4] = s),
        (t[5] = l))
      : (l = t[5]),
    l
  );
}
var I;
function L() {
  return (L = e(() => {
    ((I = N()), j(), S(), i(), b());
  }))();
}
function Oe(e) {
  let t = Math.abs(Math.floor(e)) % 4294967296;
  return () => ((t = (t * 1664525 + 1013904223) % 4294967296), t / 4294967296);
}
function ke(e) {
  let t = Math.trunc(e) | 0;
  return (
    (t = Math.imul(t ^ (t >>> 16), 569420461)),
    (t = Math.imul(t ^ (t >>> 15), 1935289751)),
    (t = (t ^ (t >>> 15)) >>> 0),
    `012345789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノ*+.`[
      t % 63
    ] ?? `0`
  );
}
var R;
function z() {
  return (z = e(() => {
    R = `012345789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノ*+.`;
  }))();
}
function Ae(e, t, n) {
  let r = e.getContext(`2d`),
    i = document.createElement(`canvas`),
    a = i.getContext(`2d`);
  if (r == null || a == null) return () => {};
  let o = r,
    s = a,
    c = new Map(),
    l,
    u = 0,
    d = 0,
    f = 0,
    p = 0,
    m = 0,
    h = 0,
    g,
    _ = !1,
    v = ``,
    y = ``,
    b = 0,
    x = 0,
    S = 0,
    C = 0,
    w = (e, t, n, r) => {
      let a = c.get(n);
      a == null ||
        e + b < 0 ||
        t + x < 0 ||
        e > f ||
        t > p ||
        ((o.globalAlpha = r), o.drawImage(i, a, 0, S, C, e, t, b, x));
    };
  function T(n = !1) {
    let r = e.getBoundingClientRect(),
      a = getComputedStyle(e),
      u = `14px ${a.getPropertyValue(`--font-mono`) || `monospace`}`,
      _ = n || u !== v,
      w = f !== r.width || p !== r.height;
    ((f = r.width), (p = r.height));
    let T = window.devicePixelRatio || 1;
    T !== h &&
      ((h = T),
      l?.removeEventListener(`change`, O),
      (l = window.matchMedia(`(resolution: ${h}dppx)`)),
      l.addEventListener(`change`, O));
    let E = Math.min(h, 2, Math.sqrt(B / Math.max(1, f * p))),
      D = w || E !== m,
      k = _ || a.color !== y || E !== m;
    if (
      ((m = E),
      (v = u),
      (y = a.color),
      D &&
        ((e.width = Math.floor(f * m)),
        (e.height = Math.floor(p * m)),
        o.setTransform(m, 0, 0, m, 0, 0)),
      k)
    ) {
      ((s.font = v), (s.textBaseline = `alphabetic`));
      let e = 0,
        t = 0,
        n = 0,
        r = 0;
      for (let i of R) {
        let a = s.measureText(i);
        ((e = Math.max(e, a.actualBoundingBoxLeft)),
          (t = Math.max(t, a.width, a.actualBoundingBoxRight)),
          (n = Math.max(n, a.actualBoundingBoxAscent)),
          (r = Math.max(r, a.actualBoundingBoxDescent)));
      }
      ((b = Math.ceil(e + t) + 2),
        (x = Math.ceil(n + r) + 2),
        (S = Math.ceil(b * m)),
        (C = Math.ceil(x * m)),
        (i.width = S * R.length),
        (i.height = C),
        s.setTransform(m, 0, 0, m, 0, 0),
        (s.font = v),
        (s.textBaseline = `alphabetic`),
        (s.fillStyle = y));
      for (let t = 0; t < R.length; t++) {
        let r = R[t];
        r &&
          (c.set(r, t * S),
          s.setTransform(-m, 0, 0, m, (t + 1) * S, 0),
          s.fillText(r, e + 1, n + 1));
      }
    }
    (w || _) &&
      (t.resize({ width: f, height: p }, b, x), (d = 0), (g = void 0));
  }
  function E(e) {
    _ ||
      ((window.devicePixelRatio || 1) !== h && T(),
      g != null && !n && (d += Math.min((e - g) / 1e3, 0.05)),
      (g = e),
      o.clearRect(0, 0, f, p),
      t.frame(d, w),
      (o.globalAlpha = 1),
      !n && !document.hidden && (u = requestAnimationFrame(E)));
  }
  function D() {
    (cancelAnimationFrame(u),
      (g = void 0),
      !_ && !document.hidden && E(performance.now()));
  }
  function O() {
    _ || (T(), D());
  }
  function k() {
    _ || (T(!0), D());
  }
  let A = new ResizeObserver(O),
    j = new MutationObserver(O);
  A.observe(e);
  for (let t = e; t != null; t = t.parentElement)
    j.observe(t, {
      attributes: !0,
      attributeFilter: [`class`, `style`, `data-theme`],
    });
  return (
    document.addEventListener(`visibilitychange`, D),
    window.addEventListener(`resize`, O),
    document.fonts?.addEventListener(`loadingdone`, k),
    O(),
    () => {
      ((_ = !0),
        cancelAnimationFrame(u),
        A.disconnect(),
        j.disconnect(),
        l?.removeEventListener(`change`, O),
        document.removeEventListener(`visibilitychange`, D),
        window.removeEventListener(`resize`, O),
        document.fonts?.removeEventListener(`loadingdone`, k),
        (i.width = 0),
        (i.height = 0),
        c.clear());
    }
  );
}
var B;
function je() {
  return (je = e(() => {
    (z(), (B = 4e6));
  }))();
}
function Me(e) {
  let t = [],
    n = 0,
    r = 18,
    i = 19;
  return {
    resize(a, o, s) {
      let c = Oe(e);
      ((i = Math.max(19, s, a.height / 72)),
        (n = Math.min(72, Math.ceil(a.height / i))),
        (r = Math.max(18, o, a.width / 128)),
        (t = Array.from(
          { length: Math.min(128, Math.ceil(a.width / r)) },
          () => {
            let e = Ne(n, c);
            return {
              ...e,
              phase: c() * e.period,
              speed: 3 + c() * 9,
              cadence: 0.07 + c() * 0.6,
              salt: Math.floor(c() * 1e5),
              tick: -1,
              glyphs: Array.from({ length: n }, () => `0`),
            };
          },
        )));
    },
    frame(e, a) {
      for (let o = 0; o < t.length; o++) {
        let s = t[o];
        if (!s) continue;
        let c = Math.floor(e / s.cadence);
        if (s.tick !== c) {
          for (let e = 0; e < n; e++) s.glyphs[e] = ke(s.salt + e * 7919 + c);
          s.tick = c;
        }
        for (let t = 0; t < s.heads.length; t++) {
          let c = (s.heads[t] + s.phase + e * s.speed) % s.period,
            l = s.lengths[t],
            u = Math.min(n - 1, Math.floor(c));
          for (let e = Math.max(0, Math.ceil(c - l)); e <= u; e++) {
            let t = e,
              n = c - e;
            a(
              o * r,
              t * i,
              s.glyphs[t] ?? `0`,
              n < 0.9 ? 1 : 0.65 * (1 - n / l) ** 1.7,
            );
          }
        }
      }
    },
  };
}
function Ne(e, t) {
  let n = new Float64Array(3),
    r = new Float64Array(3),
    i = new Float64Array(3),
    a = 0,
    o = 0;
  for (let n = 0; n < 3; n++) {
    let s = 2 + t() ** 2 * Math.min(26, e * 0.4);
    ((r[n] = s),
      (o = Math.max(o, s)),
      (i[n] = 2 + t() ** 2 * Math.max(3, e * 0.25)),
      (a += s + i[n]));
  }
  let s = Math.max(0, e + o + 1 - a) / 3;
  a = 0;
  for (let e = 0; e < 3; e++) ((a += r[e] + i[e] + s), (n[e] = a));
  return { heads: n, lengths: r, period: a };
}
function Pe() {
  return (Pe = e(() => {
    z();
  }))();
}
var Fe, Ie;
function Le() {
  return (Le = e(() => {
    ((Fe = `_canvas_ah96u_1`), (Ie = { canvas: Fe }));
  }))();
}
function Re(e) {
  let t = (0, ze.c)(3),
    { seed: n, still: r } = e,
    i = r !== void 0 && r,
    a;
  return (
    t[0] !== n || t[1] !== i
      ? ((a = (0, Be.jsx)(`canvas`, {
          className: Ie.canvas,
          "aria-hidden": `true`,
          ref: (e) => {
            if (e != null)
              return Ae(
                e,
                Me(n ?? (i ? 42 : Math.floor(Math.random() * 4294967296))),
                i,
              );
          },
        })),
        (t[0] = n),
        (t[1] = i),
        (t[2] = a))
      : (a = t[2]),
    a
  );
}
var ze, Be;
function Ve() {
  return (Ve = e(() => {
    ((ze = N()), je(), Pe(), Le(), (Be = k()));
  }))();
}
var He, Ue;
function We() {
  return (We = e(() => {
    ((He = `_rain_1fvov_2`), (Ue = { rain: He }));
  }))();
}
function V(e) {
  let t = (0, H.c)(5),
    { children: n, animateBackground: r } = e,
    i = r !== void 0 && r,
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = i
        ? (0, U.jsx)(De, { fallback: (0, U.jsx)(Ke, {}), children: Ge })
        : (0, U.jsx)(Ke, {})),
      (t[0] = i),
      (t[1] = a));
  let o;
  return (
    t[2] !== n || t[3] !== a
      ? ((o = (0, U.jsxs)(`main`, {
          className: `relative flex h-full min-h-0 items-center justify-center overflow-hidden bg-surface p-8 text-default select-none`,
          children: [a, n],
        })),
        (t[2] = n),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Ge(e) {
  return (0, U.jsx)(Re, { seed: void 0, still: e });
}
function Ke() {
  let e = (0, H.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, U.jsx)(`div`, {
          className: Ue.rain,
          "aria-hidden": !0,
          children: Array.from({ length: 24 }, qe),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function qe(e, t) {
  return (0, U.jsxs)(
    `span`,
    {
      children: [
        `01アイウエオカキクケコサシスセソ{}[]<>/`.slice(t % 12),
        `0123456789タチツテトナニヌネノ`,
      ],
    },
    t,
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = N()), L(), Ve(), We(), (U = k()));
  }))();
}
function Je(e) {
  let t = (0, Ye.c)(6),
    { refreshing: n, onRefresh: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, G.jsx)(`img`, {
        className: `size-40 object-contain`,
        src: ve,
        alt: ``,
        draggable: !1,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, G.jsx)(`h1`, {
        className: `text-lg font-semibold`,
        role: `alert`,
        children: (0, G.jsx)(p, {
          id: `codeReview.connectionError.title`,
          defaultMessage: `Couldn’t load Code Review`,
          description: `Heading when Code Review cannot check the user's connection`,
        }),
      })),
      (t[1] = a))
    : (a = t[1]);
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, G.jsx)(p, {
        id: `codeReview.connectionError.retry`,
        defaultMessage: `Try again`,
        description: `Button to retry loading Code Review after a connection error`,
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  return (
    t[3] !== r || t[4] !== n
      ? ((s = (0, G.jsx)(V, {
          children: (0, G.jsxs)(`div`, {
            className: `relative flex max-w-md flex-col items-center gap-6 text-center`,
            children: [
              i,
              a,
              (0, G.jsx)(f, {
                size: `detailAction`,
                radius: `full`,
                loading: n,
                onClick: r,
                children: o,
              }),
            ],
          }),
        })),
        (t[3] = r),
        (t[4] = n),
        (t[5] = s))
      : (s = t[5]),
    s
  );
}
var Ye, G;
function Xe() {
  return (Xe = e(() => {
    ((Ye = N()), h(), g(), we(), W(), (G = k()));
  }))();
}
var Ze;
function Qe() {
  return (Qe = e(() => {
    Ze = `data:image/svg+xml,%3csvg%20width='256'%20height='256'%20viewBox='0%200%20256%20256'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20transform='scale(0.5)'%3e%3crect%20width='512'%20height='512'%20fill='black'/%3e%3cpath%20d='M157.434%2093.8585C187.599%2093.8585%20212.055%20118.314%20212.055%20148.48C212.055%20173.69%20194.954%20194.834%20171.735%20201.126V310.851C194.956%20317.141%20212.055%20338.307%20212.055%20363.519C212.055%20393.684%20187.599%20418.141%20157.434%20418.141C127.268%20418.141%20102.812%20393.684%20102.812%20363.519C102.812%20338.307%20119.911%20317.141%20143.132%20310.851V201.126C119.913%20194.834%20102.812%20173.69%20102.812%20148.48C102.812%20118.314%20127.268%2093.8585%20157.434%2093.8585ZM157.434%20337.501C143.063%20337.501%20131.415%20349.15%20131.415%20363.519C131.415%20377.89%20143.063%20389.539%20157.434%20389.539C171.804%20389.539%20183.452%20377.89%20183.452%20363.519C183.452%20349.15%20171.804%20337.501%20157.434%20337.501ZM157.434%20122.461C143.063%20122.461%20131.415%20134.109%20131.415%20148.48C131.415%20162.85%20143.063%20174.499%20157.434%20174.499C171.804%20174.499%20183.452%20162.85%20183.452%20148.48C183.452%20134.109%20171.804%20122.461%20157.434%20122.461Z'%20fill='white'/%3e%3cpath%20d='M354.562%20308.898C384.723%20308.905%20409.184%20333.357%20409.184%20363.519C409.184%20393.682%20384.723%20418.134%20354.562%20418.141C324.396%20418.141%20299.941%20393.684%20299.941%20363.519C299.941%20333.353%20324.396%20308.898%20354.562%20308.898ZM354.562%20337.501C340.193%20337.501%20328.544%20349.15%20328.544%20363.519C328.544%20377.89%20340.193%20389.538%20354.562%20389.538C368.929%20389.532%20380.582%20377.885%20380.582%20363.519C380.582%20349.152%20368.929%20337.505%20354.562%20337.501Z'%20fill='white'/%3e%3cpath%20d='M283.956%20100.684C289.502%2097.0247%20297.046%2097.6343%20301.932%20102.511C307.515%20108.094%20307.513%20117.17%20301.932%20122.755L290.508%20134.179H327.677C355.365%20134.184%20377.826%20156.638%20377.826%20184.326V238.087C377.822%20245.975%20371.412%20252.378%20363.524%20252.388C355.63%20252.388%20349.228%20245.981%20349.224%20238.087V184.326C349.224%20172.434%20339.569%20162.786%20327.677%20162.781H290.508L301.932%20174.205L303.759%20176.452C307.422%20182.001%20306.815%20189.541%20301.932%20194.428C297.045%20199.311%20289.505%20199.919%20283.956%20196.255L281.709%20194.428L245.861%20158.581C240.288%20152.996%20240.284%20143.939%20245.861%20138.358L281.709%20102.511L283.956%20100.684Z'%20fill='white'/%3e%3c/g%3e%3c/svg%3e`;
  }))();
}
var $e;
function et() {
  return (et = e(() => {
    $e = `data:image/svg+xml,%3csvg%20width='256'%20height='256'%20viewBox='0%200%20256%20256'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20transform='scale(0.5)'%3e%3crect%20width='512'%20height='512'%20fill='white'/%3e%3cpath%20d='M157.434%2093.8585C187.599%2093.8585%20212.055%20118.314%20212.055%20148.48C212.055%20173.69%20194.954%20194.834%20171.735%20201.126V310.851C194.956%20317.141%20212.055%20338.307%20212.055%20363.519C212.055%20393.684%20187.599%20418.141%20157.434%20418.141C127.268%20418.141%20102.812%20393.684%20102.812%20363.519C102.812%20338.307%20119.911%20317.141%20143.132%20310.851V201.126C119.913%20194.834%20102.812%20173.69%20102.812%20148.48C102.812%20118.314%20127.268%2093.8585%20157.434%2093.8585ZM157.434%20337.501C143.063%20337.501%20131.415%20349.15%20131.415%20363.519C131.415%20377.89%20143.063%20389.539%20157.434%20389.539C171.804%20389.539%20183.452%20377.89%20183.452%20363.519C183.452%20349.15%20171.804%20337.501%20157.434%20337.501ZM157.434%20122.461C143.063%20122.461%20131.415%20134.109%20131.415%20148.48C131.415%20162.85%20143.063%20174.499%20157.434%20174.499C171.804%20174.499%20183.452%20162.85%20183.452%20148.48C183.452%20134.109%20171.804%20122.461%20157.434%20122.461Z'%20fill='black'/%3e%3cpath%20d='M354.562%20308.898C384.723%20308.905%20409.184%20333.357%20409.184%20363.519C409.184%20393.682%20384.723%20418.134%20354.562%20418.141C324.396%20418.141%20299.941%20393.684%20299.941%20363.519C299.941%20333.353%20324.396%20308.898%20354.562%20308.898ZM354.562%20337.501C340.193%20337.501%20328.544%20349.15%20328.544%20363.519C328.544%20377.89%20340.193%20389.538%20354.562%20389.538C368.929%20389.532%20380.582%20377.885%20380.582%20363.519C380.582%20349.152%20368.929%20337.505%20354.562%20337.501Z'%20fill='black'/%3e%3cpath%20d='M283.956%20100.684C289.502%2097.0247%20297.046%2097.6343%20301.932%20102.511C307.515%20108.094%20307.513%20117.17%20301.932%20122.755L290.508%20134.179H327.677C355.365%20134.184%20377.826%20156.638%20377.826%20184.326V238.087C377.822%20245.975%20371.412%20252.378%20363.524%20252.388C355.63%20252.388%20349.228%20245.981%20349.224%20238.087V184.326C349.224%20172.434%20339.569%20162.786%20327.677%20162.781H290.508L301.932%20174.205L303.759%20176.452C307.422%20182.001%20306.815%20189.541%20301.932%20194.428C297.045%20199.311%20289.505%20199.919%20283.956%20196.255L281.709%20194.428L245.861%20158.581C240.288%20152.996%20240.284%20143.939%20245.861%20138.358L281.709%20102.511L283.956%20100.684Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e`;
  }))();
}
var tt;
function nt() {
  return (nt = e(() => {
    tt = `` + new URL(`icon-bac15cf51dd8.png`, import.meta.url).href;
  }))();
}
var K, rt;
function q() {
  return (q = e(() => {
    (nt(),
      F(),
      t(),
      (K = k()),
      (rt = {
        github: (0, K.jsx)(v, { className: `size-4`, "aria-hidden": !0 }),
        gitlab: (0, K.jsx)(ue, {
          className: `size-4`,
          src: tt,
          alt: ``,
          fallback: (0, K.jsx)(K.Fragment, {}),
        }),
      }));
  }))();
}
function it(e) {
  let t = (0, at.c)(17),
    { providers: n, connectingProvider: r, onConnect: i, onCancel: a } = e,
    o = se() ? Ze : $e,
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, J.jsx)(d, { asset: _ })), (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === o
    ? (c = t[2])
    : ((c = (0, J.jsx)(ue, {
        className: `size-16 rounded-2xl shadow-lg`,
        alt: ``,
        src: o,
        fallback: s,
      })),
      (t[1] = o),
      (t[2] = c));
  let l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, J.jsx)(`h1`, {
        className: `text-xl font-semibold`,
        children: (0, J.jsx)(p, {
          id: `codeReview.onboarding.title`,
          defaultMessage: `Code review`,
          description: `Heading welcoming users to Code Review`,
        }),
      })),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] === r
    ? (u = t[5])
    : ((u = (0, J.jsxs)(`div`, {
        className: `flex flex-col gap-3`,
        "aria-live": `polite`,
        children: [
          l,
          (0, J.jsx)(`p`, {
            className: `text-lg text-default select-none`,
            children:
              r == null
                ? (0, J.jsx)(p, {
                    id: `codeReview.onboarding.description`,
                    defaultMessage: `Review code, catch issues, and make fixes with Codex`,
                    description: `Description of the Code Review plugin`,
                  })
                : (0, J.jsx)(p, {
                    id: `codeReview.onboarding.browserPending`,
                    defaultMessage: `Continue setup in your browser`,
                    description: `Message on the Code Review onboarding screen while account connection or repository access setup is pending in the browser`,
                  }),
          }),
        ],
      })),
      (t[4] = r),
      (t[5] = u));
  let m;
  t[6] !== r || t[7] !== a || t[8] !== i || t[9] !== n
    ? ((m =
        r == null
          ? n.map((e, t) =>
              (0, J.jsxs)(
                ot.Fragment,
                {
                  children: [
                    e.connection != null &&
                      (0, J.jsx)(f, {
                        size: `detailAction`,
                        radius: `full`,
                        onClick: () => i(e),
                        children: (0, J.jsx)(p, {
                          id: `codeReview.onboarding.reconnectInstance`,
                          defaultMessage: `Reconnect {hostname}`,
                          description: `Button to reconnect the selected code hosting server to Code Review`,
                          values: { hostname: e.connection.hostname },
                        }),
                      }),
                    (0, J.jsxs)(f, {
                      size: `detailAction`,
                      radius: `full`,
                      color: t === 0 ? `primary` : `secondary`,
                      onClick: () => i(e, null),
                      children: [
                        rt[e.id],
                        e.id === `gitlab`
                          ? (0, J.jsx)(p, {
                              id: `codeReview.onboarding.setupGitlabBeta`,
                              defaultMessage: `Set up GitLab (beta)`,
                              description: `Button to connect GitLab to Code Review during its beta release`,
                            })
                          : (0, J.jsx)(p, {
                              id: `codeReview.onboarding.setupProvider`,
                              defaultMessage: `Set up {provider}`,
                              description: `Button to connect the named code hosting provider to Code Review`,
                              values: { provider: e.name },
                            }),
                      ],
                    }),
                    e.connections?.map((t) =>
                      (0, J.jsx)(
                        f,
                        {
                          size: `detailAction`,
                          radius: `full`,
                          color: `ghostSecondary`,
                          onClick: () =>
                            i(e, { hostname: t.hostname, ...t.connection }),
                          children: (0, J.jsx)(p, {
                            id: `codeReview.onboarding.useConnection`,
                            defaultMessage: `Use {hostname} — {name}`,
                            description: `Button to use an existing code hosting account in Code Review, showing the server hostname and account name`,
                            values: { hostname: t.hostname, name: t.name },
                          }),
                        },
                        t.connection.accountLinkId,
                      ),
                    ),
                    e.connectors
                      ?.filter(
                        (t) =>
                          t.id !== e.connection?.connectorId &&
                          !e.connections?.some(
                            (e) => e.connection.connectorId === t.id,
                          ),
                      )
                      .map((t) =>
                        (0, J.jsx)(
                          f,
                          {
                            size: `detailAction`,
                            radius: `full`,
                            color: `ghostSecondary`,
                            onClick: () => i(e, { connectorId: t.id }),
                            children: (0, J.jsx)(p, {
                              id: `codeReview.onboarding.setupInstance`,
                              defaultMessage: `Set up {name}`,
                              description: `Button to connect a workspace's code hosting instance to Code Review`,
                              values: { name: t.name },
                            }),
                          },
                          t.id,
                        ),
                      ),
                  ],
                },
                e.id,
              ),
            )
          : (0, J.jsx)(f, {
              size: `detailAction`,
              radius: `full`,
              color: `outlineGhostMuted`,
              onClick: a,
              children: (0, J.jsx)(p, {
                id: `codeReview.onboarding.cancel`,
                defaultMessage: `Cancel setup`,
                description: `Button on the Code Review onboarding screen to stop waiting for account connection or repository access setup and let the user retry`,
              }),
            })),
      (t[6] = r),
      (t[7] = a),
      (t[8] = i),
      (t[9] = n),
      (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] === m
    ? (h = t[12])
    : ((h = (0, J.jsx)(`div`, {
        className: `flex flex-col gap-2`,
        children: m,
      })),
      (t[11] = m),
      (t[12] = h));
  let g;
  return (
    t[13] !== c || t[14] !== u || t[15] !== h
      ? ((g = (0, J.jsx)(V, {
          animateBackground: !0,
          children: (0, J.jsxs)(`div`, {
            className: `relative flex max-w-md flex-col items-center gap-6 text-center`,
            children: [c, u, h],
          }),
        })),
        (t[13] = c),
        (t[14] = u),
        (t[15] = h),
        (t[16] = g))
      : (g = t[16]),
    g
  );
}
var at, ot, J;
function st() {
  return (st = e(() => {
    ((at = N()),
      m(),
      (ot = O()),
      h(),
      g(),
      x(),
      F(),
      E(),
      Qe(),
      et(),
      W(),
      q(),
      (J = k()));
  }))();
}
function ct(e) {
  let t = (0, Y.c)(3),
    n = e.account?.provider === void 0 ? `pending` : `account`,
    r;
  return (
    t[0] !== e || t[1] !== n
      ? ((r = (0, Z.jsx)(lt, { ...e }, n)), (t[0] = e), (t[1] = n), (t[2] = r))
      : (r = t[2]),
    r
  );
}
function lt(e) {
  let t = (0, Y.c)(35),
    {
      account: n,
      children: r,
      onConnect: i,
      onRefresh: a,
      registerOnboardingView: o,
    } = e,
    l = (0, X.useRef)(null),
    u = P(c),
    [d, f] = (0, X.useState)(!1),
    [p, m] = (0, X.useState)(!1),
    h;
  t[0] !== i || t[1] !== a
    ? ((h = {
        mutationFn: async (e) => {
          if (e == null) {
            await a();
            return;
          }
          let t = new AbortController();
          return ((l.current = t), i(e.provider.id, t.signal, e.selection));
        },
      }),
      (t[0] = i),
      (t[1] = a),
      (t[2] = h))
    : (h = t[2]);
  let g = y(h),
    _;
  t[3] !== n || t[4] !== p || t[5] !== g
    ? ((_ = dt(n, g, p)), (t[3] = n), (t[4] = p), (t[5] = g), (t[6] = _))
    : (_ = t[6]);
  let v = _;
  v.status === `ready` && v.connected && !p && m(!0);
  let b = v.status !== `ready`,
    x;
  t[7] === o ? (x = t[8]) : ((x = () => o?.(f)), (t[7] = o), (t[8] = x));
  let S = (0, X.useEffectEvent)(x),
    C = o != null,
    w,
    T;
  (t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = () => () => l.current?.abort()), (T = []), (t[9] = w), (t[10] = T))
    : ((w = t[9]), (T = t[10])),
    (0, X.useEffect)(w, T));
  let E;
  t[11] !== S || t[12] !== C || t[13] !== b
    ? ((E = () => {
        if (!C || !b) return;
        let e = !1,
          t;
        return (
          S()
            ?.then((n) => {
              e ? n[Symbol.dispose]() : (t = n);
            })
            .catch(ut),
          () => {
            ((e = !0), t?.[Symbol.dispose]());
          }
        );
      }),
      (t[11] = S),
      (t[12] = C),
      (t[13] = b),
      (t[14] = E))
    : (E = t[14]);
  let D;
  if (
    (t[15] !== C || t[16] !== b
      ? ((D = [C, b]), (t[15] = C), (t[16] = b), (t[17] = D))
      : (D = t[17]),
    (0, X.useEffect)(E, D),
    v.status === `loading`)
  ) {
    let e;
    return (
      t[18] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(`div`, {
            className: `flex h-full items-center justify-center bg-surface`,
            children: (0, Z.jsx)(s, {}),
          })),
          (t[18] = e))
        : (e = t[18]),
      e
    );
  }
  if (v.status === `ready`) {
    let e;
    return (
      t[19] === r
        ? (e = t[20])
        : ((e = (0, Z.jsx)(Z.Fragment, { children: r })),
          (t[19] = r),
          (t[20] = e)),
      e
    );
  }
  if (u || d) {
    let e;
    return (
      t[21] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(V, { animateBackground: !0, children: null })),
          (t[21] = e))
        : (e = t[21]),
      e
    );
  }
  if (v.status === `error` || v.status === `refreshing`) {
    let e = v.status === `refreshing`,
      n;
    t[22] === g
      ? (n = t[23])
      : ((n = () => g.mutate(null)), (t[22] = g), (t[23] = n));
    let r;
    return (
      t[24] !== e || t[25] !== n
        ? ((r = (0, Z.jsx)(Je, { refreshing: e, onRefresh: n })),
          (t[24] = e),
          (t[25] = n),
          (t[26] = r))
        : (r = t[26]),
      r
    );
  }
  let O = v.status === `connecting` ? v.provider : null,
    k,
    A;
  t[27] === g
    ? ((k = t[28]), (A = t[29]))
    : ((A = () => {
        (l.current?.abort(), (l.current = null), m(!1), g.reset());
      }),
      (k = (e, t) => {
        (m(!1), g.mutate({ provider: e, selection: t }));
      }),
      (t[27] = g),
      (t[28] = k),
      (t[29] = A));
  let j;
  return (
    t[30] !== k || t[31] !== O || t[32] !== A || t[33] !== v.providers
      ? ((j = (0, Z.jsx)(it, {
          providers: v.providers,
          connectingProvider: O,
          onCancel: A,
          onConnect: k,
        })),
        (t[30] = k),
        (t[31] = O),
        (t[32] = A),
        (t[33] = v.providers),
        (t[34] = j))
      : (j = t[34]),
    j
  );
}
function ut() {}
function dt(e, t, n) {
  if (e?.provider === void 0) return { status: `loading` };
  let r = e.onboarding;
  if (r == null) return { status: `ready`, connected: !1 };
  let i = ft(e.provider, r.status, t, n);
  return i == null
    ? r.status === `ready`
      ? { status: `ready`, connected: t.data === `connected` }
      : t.isPending
        ? { status: `refreshing` }
        : r.status === `loading`
          ? { status: `loading` }
          : r.status === `error` || t.isError || t.data === `failed`
            ? { status: `error` }
            : { status: `required`, providers: r.providers }
    : { status: `connecting`, provider: i, providers: r.providers };
}
function ft(e, t, n, r) {
  let i = n.variables;
  return i == null
    ? null
    : n.isPending
      ? i.provider.id
      : n.data !== `connected` ||
          r ||
          t === `error` ||
          (t === `ready` && e === i.provider.id)
        ? null
        : i.provider.id;
}
var Y, X, Z;
function pt() {
  return (pt = e(() => {
    ((Y = N()), w(), j(), (X = O()), u(), l(), Xe(), W(), st(), (Z = k()));
  }))();
}
function mt(e) {
  let t = (0, Q.c)(20),
    { fallback: n, tab: r, useNativeView: i } = e,
    o = re(pe),
    s = P(ye),
    c = `item` in r ? ge(r.item.url) : null,
    l = null;
  `request` in r ? (l = r.request) : c?.provider === `github` && (l = c);
  let u = T(
    be,
    s != null && l != null
      ? {
          hostId:
            `request` in r && r.request.provider === `gitlab`
              ? r.request.account.hostId
              : s.hostId,
          target: { provider: l.provider, pullRequest: l.pullRequest },
        }
      : null,
  );
  if (
    s == null ||
    l == null ||
    u?.status !== `ready` ||
    (`request` in r &&
      r.request.provider === `gitlab` &&
      (u.provider !== `gitlab` ||
        u.account.accountLinkId !== r.request.account.accountLinkId))
  )
    return n;
  let { pullRequest: d } = l;
  if (i && d.hostname.toLowerCase() !== `github.com`) return n;
  if (i)
    return (0, $.jsx)(ht, {
      hostId: s.hostId,
      pullRequest: d,
      tab: r,
      children: n,
    });
  let f = gt,
    p = s.hostId,
    m = l.provider,
    h;
  t[0] !== r.tabId ||
  t[1] !== s.hostId ||
  t[2] !== s.server ||
  t[3] !== s.tool.name
    ? ((h = JSON.stringify([s.hostId, s.server, s.tool.name, r.tabId])),
      (t[0] = r.tabId),
      (t[1] = s.hostId),
      (t[2] = s.server),
      (t[3] = s.tool.name),
      (t[4] = h))
    : (h = t[4]);
  let g =
      u.provider === `gitlab`
        ? a({ account: u.account, pullRequest: d })
        : D(d),
    _;
  t[5] === g
    ? (_ = t[6])
    : ((_ = { _codexReviewTargetUrl: g }), (t[5] = g), (t[6] = _));
  let v = o.value.kind === `other` ? null : o,
    y;
  t[7] === d
    ? (y = t[8])
    : ((y = { initialView: `pull_request`, pullRequest: d }),
      (t[7] = d),
      (t[8] = y));
  let b;
  t[9] !== h || t[10] !== _ || t[11] !== v || t[12] !== y || t[13] !== s
    ? ((b = (0, $.jsx)(
        Ee,
        {
          hostToolResultMetadata: _,
          lifetime: `component`,
          recipient: v,
          toolArguments: y,
          useHostThread: !0,
          view: s,
        },
        h,
      )),
      (t[9] = h),
      (t[10] = _),
      (t[11] = v),
      (t[12] = y),
      (t[13] = s),
      (t[14] = b))
    : (b = t[14]);
  let x = r.renderSlots({ headerRows: [], content: b }),
    S;
  return (
    t[15] !== f || t[16] !== x || t[17] !== l || t[18] !== s.hostId
      ? ((S = (0, $.jsx)(f, { hostId: p, provider: m, children: x })),
        (t[15] = f),
        (t[16] = x),
        (t[17] = l),
        (t[18] = s.hostId),
        (t[19] = S))
      : (S = t[19]),
    S
  );
}
function ht(e) {
  let t = (0, Q.c)(10),
    { children: r, hostId: i, pullRequest: a, tab: o } = e,
    s = T(n, `1892621033`),
    c = `item` in o ? (o.hostId ?? o.target.hostId) : o.request.account.hostId,
    l;
  t[0] !== a.hostname || t[1] !== a.owner || t[2] !== a.repository
    ? ((l = { host: a.hostname, owner: a.owner, repo: a.repository }),
      (t[0] = a.hostname),
      (t[1] = a.owner),
      (t[2] = a.repository),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] !== c || t[5] !== l
    ? ((u = {
        cwd: null,
        hostId: c,
        repository: l,
        operation: `detail`,
        operationSource: `pull_request_board`,
      }),
      (t[4] = c),
      (t[5] = l),
      (t[6] = u))
    : (u = t[6]);
  let { source: d } = T(le, u);
  if (!s || d === `github-cli` || d === `loading`) return r;
  let f;
  return (
    t[7] !== r || t[8] !== i
      ? ((f = (0, $.jsx)(gt, { hostId: i, provider: `github`, children: r })),
        (t[7] = r),
        (t[8] = i),
        (t[9] = f))
      : (f = t[9]),
    f
  );
}
function gt(e) {
  let t = (0, Q.c)(23),
    { children: n, hostId: r, provider: i } = e,
    a = re(pe),
    s = P(A),
    c = P(ne),
    l;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = ee()), (t[0] = l))
    : (l = t[0]);
  let u = te(l.gitHostingProvider),
    d = T(fe, i ?? u),
    f = P(M);
  if (P(o)) return n;
  let p;
  t[1] !== s || t[2] !== c
    ? ((p = JSON.stringify([s, c])), (t[1] = s), (t[2] = c), (t[3] = p))
    : (p = t[3]);
  let m;
  t[4] !== d || t[5] !== i || t[6] !== f || t[7] !== u
    ? ((m = f
        ? {
            provider: i ?? u,
            onboarding:
              i != null && d != null
                ? { ...d, providers: d.providers.filter((e) => e.id === i) }
                : d,
          }
        : void 0),
      (t[4] = d),
      (t[5] = i),
      (t[6] = f),
      (t[7] = u),
      (t[8] = m))
    : (m = t[8]);
  let h;
  t[9] !== r || t[10] !== i || t[11] !== a
    ? ((h = (e, t, n) => he(a, r, e, t, i == null, n)),
      (t[9] = r),
      (t[10] = i),
      (t[11] = a),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] !== i || t[14] !== a || t[15] !== u
    ? ((g = () => me(a, i ?? u)),
      (t[13] = i),
      (t[14] = a),
      (t[15] = u),
      (t[16] = g))
    : (g = t[16]);
  let _;
  return (
    t[17] !== n || t[18] !== p || t[19] !== m || t[20] !== h || t[21] !== g
      ? ((_ = (0, $.jsx)(
          ct,
          { account: m, onConnect: h, onRefresh: g, children: n },
          p,
        )),
        (t[17] = n),
        (t[18] = p),
        (t[19] = m),
        (t[20] = h),
        (t[21] = g),
        (t[22] = _))
      : (_ = t[22]),
    _
  );
}
var Q, $;
function _t() {
  return (_t = e(() => {
    ((Q = N()),
      j(),
      ae(),
      r(),
      ie(),
      _e(),
      oe(),
      ce(),
      i(),
      b(),
      Se(),
      pt(),
      de(),
      Ce(),
      Te(),
      xe(),
      ($ = k()));
  }))();
}
_t();
export { mt as CodeReviewPluginPullRequestTab };
//# sourceMappingURL=plugin-pull-request-tab-c34bd6b56934.js.map
