import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $n as t,
  Fn as n,
  Ha as r,
  Jn as i,
  Ln as a,
  Lr as o,
  N as s,
  Oi as c,
  Ot as l,
  Qn as u,
  Rt as ee,
  Sr as te,
  T as ne,
  Ut as re,
  Va as ie,
  Vi as ae,
  W as oe,
  Yt as se,
  Za as ce,
  Zn as le,
  ea as ue,
  jn as de,
  jt as fe,
  va as pe,
} from "./three.core-cb39b1271a0d.js";
import { n as me, r as he } from "./three.module-b65ff644899d.js";
function ge(e, t) {
  let n = e % t;
  return (n < 0 && (n += t), n);
}
function _e(e) {
  return e.reduce((e, t) => e + t, 0);
}
function ve(e, t) {
  return Math.sqrt((e.x - t.x) ** 2 + (e.y - t.y) ** 2);
}
function ye(e, t) {
  return Math.atan2(t.y - e.y, t.x - e.x);
}
function be(e, t) {
  return [0, Math.PI * 2, -Math.PI * 2].reduce((n, r) => {
    let i = t - e + r;
    return Math.abs(i) < Math.abs(n) ? i : n;
  }, 1 / 0);
}
function xe(e, t) {
  return Math.acos(
    Math.cos(e.pitch) * Math.cos(t.pitch) * Math.cos(e.yaw - t.yaw) +
      Math.sin(e.pitch) * Math.sin(t.pitch),
  );
}
function Se([e, t], [n, r]) {
  e - n > Math.PI ? (e -= 2 * Math.PI) : e - n < -Math.PI && (e += 2 * Math.PI);
  let i = (n - e) * Math.cos((t + r) / 2),
    a = r - t;
  return Math.sqrt(i * i + a * a);
}
function Ce(e) {
  return typeof e == `string`
    ? e.match(/^[a-z]/i)
      ? document.getElementById(e)
      : document.querySelector(e)
    : e;
}
function we(e, t, n) {
  n === void 0
    ? e.classList.toggle(t)
    : n
      ? e.classList.add(t)
      : n || e.classList.remove(t);
}
function Te(e, t) {
  e.classList.add(...t.split(` `).filter((e) => !!e));
}
function Ee(e, t) {
  e.classList.remove(...t.split(` `).filter((e) => !!e));
}
function De(e, t) {
  let n = e;
  do {
    if (n === t) return !0;
    n = n.parentElement;
  } while (n);
  return !1;
}
function Oe(e, t) {
  if (!e?.matches) return null;
  let n = e;
  do {
    if (n.matches(t)) return n;
    n = n.parentElement;
  } while (n);
  return null;
}
function ke(e) {
  return e?.composedPath()[0] || null;
}
function Ae(e, t) {
  return e
    ? e
        .composedPath()
        .find((e) =>
          !(e instanceof HTMLElement) && !(e instanceof SVGElement)
            ? !1
            : e.matches(t),
        )
    : null;
}
function je(e) {
  let t = 0,
    n = 0,
    r = e;
  for (; r; )
    ((t += r.offsetLeft - r.scrollLeft + r.clientLeft),
      (n += r.offsetTop - r.scrollTop + r.clientTop),
      (r = r.offsetParent));
  return ((t -= window.scrollX), (n -= window.scrollY), { x: t, y: n });
}
function d(e, t) {
  return window.getComputedStyle(e).getPropertyValue(t);
}
function Me(e) {
  if (e.touches.length < 2) return null;
  let t = { x: e.touches[0].clientX, y: e.touches[0].clientY },
    n = { x: e.touches[1].clientX, y: e.touches[1].clientY };
  return {
    distance: ve(t, n),
    angle: ye(t, n),
    center: { x: (t.x + n.x) / 2, y: (t.y + n.y) / 2 },
  };
}
function Ne(e, t = !1) {
  return t ? e === It : document.fullscreenElement === e;
}
function Pe(e, t = !1) {
  t
    ? ((It = e),
      e.classList.add(`psv-fullscreen-emulation`),
      document.dispatchEvent(new Event(`fullscreenchange`)))
    : e.requestFullscreen();
}
function Fe(e = !1) {
  e
    ? (It.classList.remove(`psv-fullscreen-emulation`),
      (It = null),
      document.dispatchEvent(new Event(`fullscreenchange`)))
    : document.exitFullscreen();
}
function Ie(e, t) {
  let n,
    r = !1,
    i = !1,
    a = !1,
    o = !1;
  return (
    t === `+`
      ? (n = t)
      : t.split(`+`).forEach((e) => {
          switch (e) {
            case `Shift`:
              r = !0;
              break;
            case `Ctrl`:
              i = !0;
              break;
            case `Alt`:
              a = !0;
              break;
            case `Meta`:
              o = !0;
              break;
            case `Space`:
              n = ` `;
              break;
            case `Plus`:
              n = `+`;
              break;
            case `Minus`:
              n = `-`;
              break;
            default:
              n = e;
          }
        }),
    r === e.shiftKey &&
      i === e.ctrlKey &&
      a === e.altKey &&
      o === e.metaKey &&
      n === e.key
  );
}
function Le(e) {
  return e.replace(
    /[A-Z](?:(?=[^A-Z])|[A-Z]*(?=[A-Z][^A-Z]|$))/g,
    (e, t) => (t > 0 ? `-` : ``) + e.toLowerCase(),
  );
}
function Re(e, t) {
  let n = !1;
  return function (...r) {
    n ||
      ((n = !0),
      setTimeout(() => {
        (e.apply(this, r), (n = !1));
      }, t));
  };
}
function ze(e) {
  if (
    typeof e != `object` ||
    !e ||
    Object.prototype.toString.call(e) !== `[object Object]`
  )
    return !1;
  if (Object.getPrototypeOf(e) === null) return !0;
  let t = e;
  for (; Object.getPrototypeOf(t) !== null; ) t = Object.getPrototypeOf(t);
  return Object.getPrototypeOf(e) === t;
}
function Be(e, t) {
  let n = t;
  return (function e(t, r) {
    return (
      Array.isArray(r)
        ? (!t || !Array.isArray(t) ? (t = []) : (t.length = 0),
          r.forEach((n, r) => {
            t[r] = e(null, n);
          }))
        : typeof r == `object`
          ? ((!t || Array.isArray(t)) && (t = {}),
            Object.keys(r).forEach((i) => {
              i !== `__proto__` &&
                (typeof r[i] != `object` || !r[i] || !ze(r[i])
                  ? (t[i] = r[i])
                  : r[i] !== n &&
                    (t[i] ? e(t[i], r[i]) : (t[i] = e(null, r[i]))));
            }))
          : (t = r),
      t
    );
  })(e, t);
}
function Ve(e) {
  return Be(null, e);
}
function He(e) {
  return !e || (Object.keys(e).length === 0 && e.constructor === Object);
}
function f(e) {
  return e == null;
}
function p(...e) {
  for (let t of e) if (!f(t)) return t;
  return null;
}
function Ue(e, t) {
  if (e === t) return !0;
  if (We(e) && We(t)) {
    if (Object.keys(e).length !== Object.keys(t).length) return !1;
    for (let n of Object.keys(e)) if (!Ue(e[n], t[n])) return !1;
    return !0;
  }
  return !1;
}
function We(e) {
  return typeof e == `object` && !!e;
}
function Ge(e, t) {
  ze(e) ? (t(e.initial, !0), e.promise.then((e) => t(e, !1))) : t(e, !0);
}
function Ke(e) {
  return { initial: !e.initial, promise: e.promise.then((e) => !e) };
}
function qe() {
  let e = Error(`Loading was aborted.`);
  return ((e.name = `AbortError`), e);
}
function Je(e) {
  return e?.name === `AbortError`;
}
function m(e) {
  console.warn(`PhotoSphereViewer: ${e}`);
}
function Ye(e) {
  return !e || Array.isArray(e)
    ? !1
    : [
        [`textureX`, `textureY`],
        [`yaw`, `pitch`],
      ].some(([t, n]) => e[t] !== void 0 && e[n] !== void 0);
}
function h(e, t, n = !0) {
  let r = e.match(`<GPano:` + t + `>(.*)</GPano:` + t + `>`);
  if (r !== null) {
    let e = n ? parseInt(r[1], 10) : parseFloat(r[1]);
    return isNaN(e) ? null : e;
  }
  if (((r = e.match(`GPano:` + t + `="(.*?)"`)), r !== null)) {
    let e = n ? parseInt(r[1], 10) : parseFloat(r[1]);
    return isNaN(e) ? null : e;
  }
  return null;
}
function Xe(e) {
  if (!e) return { x: 0.5, y: 0.5 };
  if (typeof e == `object`) return e;
  let t = e.toLocaleLowerCase().split(` `).slice(0, 2);
  t.length === 1 && (t = Lt[t[0]] ? [t[0], w] : [t[0], t[0]]);
  let n =
    t[1] !== `left` && t[1] !== `right` && t[0] !== `top` && t[0] !== `bottom`;
  ((t = t.map((e) => Lt[e] || e)), n || t.reverse());
  let r = t.join(` `).match(/^([0-9.]+)% ([0-9.]+)%$/);
  return r
    ? { x: parseFloat(r[1]) / 100, y: parseFloat(r[2]) / 100 }
    : { x: 0.5, y: 0.5 };
}
function Ze(
  e,
  { allowCenter: t, cssOrder: n } = { allowCenter: !0, cssOrder: !0 },
) {
  return e
    ? (typeof e == `string` && (e = e.split(` `)),
      e.length === 1 &&
        (e[0] === w
          ? (e = [w, w])
          : Rt.indexOf(e[0]) === -1
            ? zt.indexOf(e[0]) !== -1 && (e = [e[0], w])
            : (e = [w, e[0]])),
      e.length !== 2 || Bt.indexOf(e[0]) === -1 || Bt.indexOf(e[1]) === -1
        ? (m(`Unparsable position ${e}`), null)
        : !t && e[0] === w && e[1] === w
          ? (m(`Invalid position center center`), null)
          : (n && !Qe(e) && (e = [e[1], e[0]]),
            e[1] === w && Rt.indexOf(e[0]) !== -1 && (e = [w, e[0]]),
            e[0] === w && zt.indexOf(e[1]) !== -1 && (e = [e[1], w]),
            e))
    : null;
}
function Qe(e) {
  return zt.indexOf(e[0]) !== -1 && Rt.indexOf(e[1]) !== -1;
}
function $e(e) {
  let t;
  if (typeof e == `string`) {
    let n = e.toString().trim(),
      r = parseFloat(n.replace(/^(-?[0-9]+(?:\.[0-9]*)?).*$/, `$1`)),
      a = n.replace(/^-?[0-9]+(?:\.[0-9]*)?(.*)$/, `$1`).trim();
    switch ((a.match(/(pm|per minute)$/) && (r /= 60), a)) {
      case `dpm`:
      case `degrees per minute`:
      case `dps`:
      case `degrees per second`:
        t = i.degToRad(r);
        break;
      case `rdpm`:
      case `radians per minute`:
      case `rdps`:
      case `radians per second`:
        t = r;
        break;
      case `rpm`:
      case `revolutions per minute`:
      case `rps`:
      case `revolutions per second`:
        t = r * Math.PI * 2;
        break;
      default:
        throw new C(`Unknown speed unit "${a}"`);
    }
  } else t = e;
  return t;
}
function et(e, t) {
  if (typeof e != `number`) {
    let n = $e(e);
    return (t / Math.abs(n)) * 1e3;
  }
  return Math.abs(e);
}
function g(e, t = !1, n = t) {
  let r;
  if (typeof e == `string`) {
    let t = e
      .toLowerCase()
      .trim()
      .match(/^(-?[0-9]+(?:\.[0-9]*)?)(.*)$/);
    if (!t) throw new C(`Unknown angle "${e}"`);
    let n = parseFloat(t[1]),
      a = t[2];
    if (a)
      switch (a) {
        case `deg`:
        case `degs`:
          r = i.degToRad(n);
          break;
        case `rad`:
        case `rads`:
          r = n;
          break;
        default:
          throw new C(`Unknown angle unit "${a}"`);
      }
    else r = n;
  } else if (typeof e == `number` && !isNaN(e)) r = e;
  else throw new C(`Unknown angle "${e}"`);
  return (
    (r = ge(t ? r + Math.PI : r, Math.PI * 2)),
    t ? i.clamp(r - Math.PI, -Math.PI / (n ? 2 : 1), Math.PI / (n ? 2 : 1)) : r
  );
}
function tt(e, t = !1) {
  let r = new pe(e);
  return (
    (r.needsUpdate = !0),
    (r.minFilter = t ? n : de),
    (r.generateMipmaps = t),
    (r.anisotropy = t ? 2 : 1),
    r
  );
}
function nt(e, t) {
  (Vt.setFromEuler(t).invert(), e.applyQuaternion(Vt));
}
function rt(e, t) {
  let n = function (n) {
    let r = Ve({ ...e, ...n }),
      i = {};
    for (let [n, a] of Object.entries(r)) {
      if (t && n in t) a = t[n](a, { rawConfig: r, defValue: e[n] });
      else if (!(n in e)) {
        m(`Unknown option ${n}`);
        continue;
      }
      i[n] = a;
    }
    return i;
  };
  return ((n.defaults = e), (n.parsers = t || {}), n);
}
function it(e, t) {
  d(e, `--psv-${t}-loaded`) !== `true` &&
    console.error(
      `PhotoSphereViewer: stylesheet "@photo-sphere-viewer/${t}/index.css" is not loaded`,
    );
}
function at(e, t, n) {
  t &&
    t !== n &&
    console.error(
      `PhotoSphereViewer: @photo-sphere-viewer/${e} is in version ${t} but @photo-sphere-viewer/core is in version ${n}`,
    );
}
function ot(e) {
  do {
    if (e instanceof ShadowRoot && e.mode === `closed`) {
      console.error(
        `PhotoSphereViewer: closed shadow DOM detected, the viewer might not work as expected`,
      );
      return;
    }
    e = e.parentNode;
  } while (e);
}
function st(e, t, n, r) {
  let i = {
    isEquirectangular: !0,
    fullWidth: p(n?.fullWidth, r?.fullWidth),
    fullHeight: p(n?.fullHeight, r?.fullHeight),
    croppedWidth: p(n?.croppedWidth, r?.croppedWidth, e),
    croppedHeight: p(n?.croppedHeight, r?.croppedHeight, t),
    croppedX: p(n?.croppedX, r?.croppedX),
    croppedY: p(n?.croppedY, r?.croppedY),
    poseHeading: p(n?.poseHeading, r?.poseHeading, 0),
    posePitch: p(n?.posePitch, r?.posePitch, 0),
    poseRoll: p(n?.poseRoll, r?.poseRoll, 0),
    initialHeading: r?.initialHeading,
    initialPitch: r?.initialPitch,
    initialFov: r?.initialFov,
  };
  if (i.croppedWidth !== e) {
    let t = e / i.croppedWidth;
    [
      `fullWidth`,
      `fullHeight`,
      `croppedWidth`,
      `croppedHeight`,
      `croppedX`,
      `croppedY`,
    ].forEach((e) => {
      i[e] && (i[e] = Math.round(i[e] * t));
    });
  }
  return (
    !i.fullWidth &&
      !i.fullHeight &&
      ((i.fullWidth = Math.max(i.croppedWidth, i.croppedHeight * 2)),
      (i.fullHeight = Math.round(i.fullWidth / 2))),
    (i.fullWidth ||= i.fullHeight * 2),
    (i.fullHeight ||= Math.round(i.fullWidth / 2)),
    i.croppedX === null && (i.croppedX = Math.round((i.fullWidth - e) / 2)),
    i.croppedY === null && (i.croppedY = Math.round((i.fullHeight - t) / 2)),
    Math.abs(i.fullWidth - i.fullHeight * 2) > 1 &&
      (m(`Invalid panoData, fullWidth should be twice fullHeight`),
      (i.fullHeight = Math.round(i.fullWidth / 2))),
    i.croppedX + i.croppedWidth > i.fullWidth &&
      (m(`Invalid panoData, croppedX + croppedWidth > fullWidth`),
      (i.croppedX = i.fullWidth - i.croppedWidth)),
    i.croppedY + i.croppedHeight > i.fullHeight &&
      (m(`Invalid panoData, croppedY + croppedHeight > fullHeight`),
      (i.croppedY = i.fullHeight - i.croppedHeight)),
    i.croppedX < 0 && (m(`Invalid panoData, croppedX < 0`), (i.croppedX = 0)),
    i.croppedY < 0 && (m(`Invalid panoData, croppedY < 0`), (i.croppedY = 0)),
    i
  );
}
function ct(e) {
  if (e) {
    for (let [, t] of [[`_`, e], ...Object.entries(e)])
      if (t.prototype instanceof Gn) return (at(t.id, t.VERSION, `5.14.1`), t);
  }
  return null;
}
function lt() {
  try {
    return document.createElement(`canvas`).getContext(`webgl2`);
  } catch {
    return null;
  }
}
function ut() {
  let e = `ontouchstart` in window || navigator.maxTouchPoints > 0;
  H in localStorage && (e = localStorage[H] === `true`);
  let t = new Promise((t) => {
    let n = () => {
        (window.removeEventListener(`mousedown`, r),
          window.removeEventListener(`touchstart`, i),
          clearTimeout(o));
      },
      r = () => {
        (n(), (localStorage[H] = !1), t(!1));
      },
      i = () => {
        (n(), (localStorage[H] = !0), t(!0));
      },
      a = () => {
        (n(), (localStorage[H] = e), t(e));
      };
    (window.addEventListener(`mousedown`, r, !1),
      window.addEventListener(`touchstart`, i, !1));
    let o = setTimeout(a, 1e4);
  });
  return { initial: e, promise: t };
}
function dt(e) {
  let t = e,
    n = !1,
    r = document.createElement(`canvas`),
    i = r.getContext(`2d`);
  for (r.width = 1, r.height = 1; t > 1024 && !n; ) {
    let e = document.createElement(`canvas`),
      r = e.getContext(`2d`);
    ((e.width = t), (e.height = t / 2));
    try {
      ((r.fillStyle = `white`),
        r.fillRect(t - 1, t / 2 - 1, 1, 1),
        i.drawImage(e, t - 1, t / 2 - 1, 1, 1, 0, 0, 1, 1),
        i.getImageData(0, 0, 1, 1).data[0] > 0 && (n = !0));
    } catch {}
    ((e.width = 0), (e.height = 0), n || (t /= 2));
  }
  if (n) return t;
  throw new C(`Unable to detect system capabilities`);
}
function ft(e) {
  let t = 0;
  switch (e) {
    case 0:
      t = 90;
      break;
    case 1:
      t = -90;
      break;
    case 3:
      t = 180;
      break;
    default:
      t = 0;
  }
  return S.arrow.replace(`rotate(0`, `rotate(${t}`);
}
function pt(e) {
  if (e) {
    for (let [, t] of [[`_`, e], ...Object.entries(e)])
      if (t.prototype instanceof fr) return (at(t.id, t.VERSION, `5.14.1`), t);
  }
  return null;
}
function mt(e, t) {
  if (!e.id) throw new C(`Button id is required`);
  if (
    ((_r[e.id] = e),
    e.groupId && (vr[e.groupId] = vr[e.groupId] || []).push(e),
    t)
  ) {
    let n = J.navbar;
    switch (t) {
      case `start`:
        n.unshift(e.id);
        break;
      case `end`:
        n.push(e.id);
        break;
      default: {
        let [r, i] = t.split(`:`),
          a = n.indexOf(r);
        if (!r || !i || a === -1) throw new C(`Invalid defaultPosition ${t}`);
        n.splice(a + +(i === `right`), 0, e.id);
      }
    }
  }
}
var ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  wt,
  Tt,
  Et,
  Dt,
  Ot,
  kt,
  At,
  jt,
  Mt,
  _,
  v,
  y,
  Nt,
  b,
  x,
  S,
  Pt,
  Ft,
  It,
  C,
  Lt,
  Rt,
  zt,
  Bt,
  w,
  Vt,
  Ht,
  T,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  E,
  Xt,
  Zt,
  Qt,
  D,
  $t,
  en,
  tn,
  nn,
  rn,
  O,
  an,
  on,
  sn,
  k,
  cn,
  A,
  ln,
  un,
  dn,
  j,
  fn,
  pn,
  mn,
  M,
  hn,
  gn,
  _n,
  vn,
  yn,
  N,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  P,
  Tn,
  F,
  En,
  I,
  Dn,
  On,
  kn,
  L,
  An,
  jn,
  Mn,
  R,
  Nn,
  Pn,
  Fn,
  z,
  In,
  B,
  Ln,
  V,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  H,
  U,
  Kn,
  qn,
  Jn,
  Yn,
  Xn,
  W,
  Zn,
  G,
  Qn,
  K,
  $n,
  er,
  tr,
  nr,
  rr,
  q,
  ir,
  ar,
  or,
  sr,
  cr,
  lr,
  ur,
  dr,
  fr,
  pr,
  J,
  mr,
  hr,
  gr,
  Y,
  _r,
  vr,
  yr,
  X,
  br,
  xr,
  Sr,
  Cr,
  wr,
  Tr,
  Er,
  Dr,
  Z,
  Q,
  Or,
  kr,
  Ar,
  jr,
  Mr,
  $,
  Nr,
  Pr,
  Fr,
  Ir,
  Lr,
  Rr,
  zr,
  Br,
  Vr,
  Hr,
  Ur;
function Wr() {
  return (Wr = e(() => {
    (he(),
      (ht = Object.defineProperty),
      (gt = (e, t) => {
        for (var n in t) ht(e, n, { get: t[n], enumerable: !0 });
      }),
      (_t = {}),
      gt(_t, {
        ACTIONS: () => Nt,
        ANIMATION_MIN_DURATION: () => Dt,
        CAPTURE_EVENTS_CLASS: () => y,
        CTRLZOOM_TIMEOUT: () => Mt,
        DBLCLICK_DELAY: () => kt,
        EASINGS: () => Pt,
        ICONS: () => S,
        IDS: () => b,
        KEY_CODES: () => x,
        LONGTOUCH_DELAY: () => At,
        MOVE_THRESHOLD: () => Ot,
        SPHERE_RADIUS: () => _,
        TWOFINGERSOVERLAY_DELAY: () => jt,
        VIEWER_DATA: () => v,
      }),
      (vt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="40 40 432 432"><g transform="rotate(0, 256, 256)"><path fill="currentColor" d="M425.23 210.55H227.39a5 5 0 01-3.53-8.53l56.56-56.57a45.5 45.5 0 000-64.28 45.15 45.15 0 00-32.13-13.3 45.15 45.15 0 00-32.14 13.3L41.32 256l174.83 174.83a45.15 45.15 0 0032.14 13.3 45.15 45.15 0 0032.13-13.3 45.5 45.5 0 000-64.28l-56.57-56.57a5 5 0 013.54-8.53h197.84c25.06 0 45.45-20.39 45.45-45.45s-20.4-45.45-45.45-45.45z"/></g><!-- Created by Flatart from the Noun Project --></svg>
`),
      (yt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><g fill="currentColor" transform=" translate(50, 50) rotate(45)"><rect x="-5" y="-65" width="10" height="130"/><rect x="-65" y="-5" width="130" height="10"/></g></svg>`),
      (bt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M83.3 35.6h-17V3H32.2v32.6H16.6l33.6 32.7 33-32.7z"/><path fill="currentColor" d="M83.3 64.2v16.3H16.6V64.2H-.1v32.6H100V64.2H83.3z"/><!--Created by Michael Zenaty from the Noun Project--></svg>
`),
      (xt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M100 40H87.1V18.8h-21V6H100zM100 93.2H66V80.3h21.1v-21H100zM34 93.2H0v-34h12.9v21.1h21zM12.9 40H0V6h34v12.9H12.8z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`),
      (St = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M66 7h13v21h21v13H66zM66 60.3h34v12.9H79v21H66zM0 60.3h34v34H21V73.1H0zM21 7h13v34H0V28h21z"/><!--Created by Garrett Knoll from the Noun Project--></svg>
`),
      (Ct = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><path fill="currentColor" d="M28.3 26.1c-1 2.6-1.9 4.8-2.6 7-2.5 7.4-5 14.7-7.2 22-1.3 4.4.5 7.2 4.3 7.8 1.3.2 2.8.2 4.2-.1 8.2-2 11.9-8.6 15.7-15.2l-2.2 2a18.8 18.8 0 0 1-7.4 5.2 2 2 0 0 1-1.6-.2c-.2-.1 0-1 0-1.4l.8-1.8L41.9 28c.5-1.4.9-3 .7-4.4-.2-2.6-3-4.4-6.3-4.4-8.8.2-15 4.5-19.5 11.8-.2.3-.2.6-.3 1.3 3.7-2.8 6.8-6.1 11.8-6.2z"/><circle fill="currentColor" cx="39.3" cy="9.2" r="8.2"/><!--Created by Arafat Uddin from the Noun Project--></svg>
`),
      (wt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 10 80 80"><g fill="currentColor"><circle r="10" cx="20" cy="20"/><circle r="10" cx="50" cy="20"/><circle r="10" cx="80" cy="20"/><circle r="10" cx="20" cy="50"/><circle r="10" cx="50" cy="50"/><circle r="10" cx="80" cy="50"/><circle r="10" cx="20" cy="80"/><circle r="10" cx="50" cy="80"/><circle r="10" cx="80" cy="80"/></g><!-- Created by Richard Kunák from the Noun Project--></svg>
`),
      (Tt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M8.728 4.009H6.744v2.737H4.006V8.73h2.738v2.736h1.984V8.73h2.737V6.746H8.728z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`),
      (Et = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path fill="currentColor" d="M14.043 12.22a7.738 7.738 0 1 0-1.823 1.822l4.985 4.985c.503.504 1.32.504 1.822 0a1.285 1.285 0 0 0 0-1.822l-4.984-4.985zm-6.305 1.043a5.527 5.527 0 1 1 0-11.053 5.527 5.527 0 0 1 0 11.053z"/><path fill="currentColor" d="M4.006 6.746h7.459V8.73H4.006z"/><!--Created by Ryan Canning from the Noun Project--></svg>
`),
      (Dt = 500),
      (Ot = 4),
      (kt = 300),
      (At = 500),
      (jt = 100),
      (Mt = 2e3),
      (_ = 10),
      (v = `photoSphereViewer`),
      (y = `psv--capture-event`),
      (Nt = ((e) => (
        (e.ROTATE_UP = `ROTATE_UP`),
        (e.ROTATE_DOWN = `ROTATE_DOWN`),
        (e.ROTATE_RIGHT = `ROTATE_RIGHT`),
        (e.ROTATE_LEFT = `ROTATE_LEFT`),
        (e.ZOOM_IN = `ZOOM_IN`),
        (e.ZOOM_OUT = `ZOOM_OUT`),
        e
      ))(Nt || {})),
      (b = {
        MENU: `menu`,
        TWO_FINGERS: `twoFingers`,
        CTRL_ZOOM: `ctrlZoom`,
        ERROR: `error`,
        DESCRIPTION: `description`,
      }),
      (x = {
        Enter: `Enter`,
        Control: `Control`,
        Escape: `Escape`,
        Space: ` `,
        PageUp: `PageUp`,
        PageDown: `PageDown`,
        ArrowLeft: `ArrowLeft`,
        ArrowUp: `ArrowUp`,
        ArrowRight: `ArrowRight`,
        ArrowDown: `ArrowDown`,
        Delete: `Delete`,
        Plus: `+`,
        Minus: `-`,
      }),
      (S = {
        arrow: vt,
        close: yt,
        download: bt,
        fullscreenIn: xt,
        fullscreenOut: St,
        info: Ct,
        menu: wt,
        zoomIn: Tt,
        zoomOut: Et,
      }),
      (Pt = {
        linear: (e) => e,
        inQuad: (e) => e * e,
        outQuad: (e) => e * (2 - e),
        inOutQuad: (e) => (e < 0.5 ? 2 * e * e : -1 + (4 - 2 * e) * e),
        inCubic: (e) => e * e * e,
        outCubic: (e) => --e * e * e + 1,
        inOutCubic: (e) =>
          e < 0.5 ? 4 * e * e * e : (e - 1) * (2 * e - 2) * (2 * e - 2) + 1,
        inQuart: (e) => e * e * e * e,
        outQuart: (e) => 1 - --e * e * e * e,
        inOutQuart: (e) =>
          e < 0.5 ? 8 * e * e * e * e : 1 - 8 * --e * e * e * e,
        inQuint: (e) => e * e * e * e * e,
        outQuint: (e) => 1 + --e * e * e * e * e,
        inOutQuint: (e) =>
          e < 0.5 ? 16 * e * e * e * e * e : 1 + 16 * --e * e * e * e * e,
        inSine: (e) => 1 - Math.cos((Math.PI / 2) * e),
        outSine: (e) => Math.sin((Math.PI / 2) * e),
        inOutSine: (e) => 0.5 - 0.5 * Math.cos(Math.PI * e),
        inExpo: (e) => 2 ** (10 * (e - 1)),
        outExpo: (e) => 1 - 2 ** (-10 * e),
        inOutExpo: (e) =>
          (e = e * 2 - 1) < 0 ? 0.5 * 2 ** (10 * e) : 1 - 0.5 * 2 ** (-10 * e),
        inCirc: (e) => 1 - Math.sqrt(1 - e * e),
        outCirc: (e) => Math.sqrt(1 - (e - 1) * (e - 1)),
        inOutCirc: (e) =>
          (e *= 2) < 1
            ? 0.5 - 0.5 * Math.sqrt(1 - e * e)
            : 0.5 + 0.5 * Math.sqrt(1 - (e -= 2) * e),
      }),
      (Ft = {}),
      gt(Ft, {
        Animation: () => Ht,
        Dynamic: () => T,
        MultiDynamic: () => Ut,
        PressHandler: () => Wt,
        Slider: () => Kt,
        SliderDirection: () => Gt,
        addClasses: () => Te,
        angle: () => ye,
        applyEulerInverse: () => nt,
        checkClosedShadowDom: () => ot,
        checkStylesheet: () => it,
        checkVersion: () => at,
        cleanCssPosition: () => Ze,
        clone: () => Ve,
        createTexture: () => tt,
        cssPositionIsOrdered: () => Qe,
        dasherize: () => Le,
        deepEqual: () => Ue,
        deepmerge: () => Be,
        distance: () => ve,
        exitFullscreen: () => Fe,
        firstNonNull: () => p,
        getAbortError: () => qe,
        getAngle: () => xe,
        getClosest: () => Oe,
        getConfigParser: () => rt,
        getElement: () => Ce,
        getEventTarget: () => ke,
        getMatchingTarget: () => Ae,
        getPosition: () => je,
        getShortestArc: () => be,
        getStyleProperty: () => d,
        getTouchData: () => Me,
        getXMPValue: () => h,
        greatArcDistance: () => Se,
        hasParent: () => De,
        invertResolvableBoolean: () => Ke,
        isAbortError: () => Je,
        isEmpty: () => He,
        isExtendedPosition: () => Ye,
        isFullscreenEnabled: () => Ne,
        isNil: () => f,
        isPlainObject: () => ze,
        keyPressMatch: () => Ie,
        logWarn: () => m,
        mergePanoData: () => st,
        parseAngle: () => g,
        parsePoint: () => Xe,
        parseSpeed: () => $e,
        removeClasses: () => Ee,
        requestFullscreen: () => Pe,
        resolveBoolean: () => Ge,
        speedToDuration: () => et,
        sum: () => _e,
        throttle: () => Re,
        toggleClass: () => we,
        wrap: () => ge,
      }),
      (C = class e extends Error {
        constructor(t, n) {
          (super(n && n instanceof Error ? `${t}: ${n.message}` : t),
            (this.name = `PSVError`),
            Error.captureStackTrace?.(this, e));
        }
      }),
      (Lt = {
        top: `0%`,
        bottom: `100%`,
        left: `0%`,
        right: `100%`,
        center: `50%`,
      }),
      (Rt = [`left`, `center`, `right`]),
      (zt = [`top`, `center`, `bottom`]),
      (Bt = [...Rt, ...zt]),
      (w = `center`),
      (Vt = new o()),
      (Ht = class {
        constructor(e) {
          ((this.easing = Pt.linear),
            (this.callbacks = []),
            (this.resolved = !1),
            (this.cancelled = !1),
            (this.options = e),
            e
              ? (e.easing &&
                  (this.easing =
                    typeof e.easing == `function`
                      ? e.easing
                      : Pt[e.easing] || Pt.linear),
                (this.delayTimeout = setTimeout(() => {
                  ((this.delayTimeout = void 0),
                    (this.animationFrame = window.requestAnimationFrame((e) =>
                      this.__run(e),
                    )));
                }, e.delay || 0)))
              : (this.resolved = !0));
        }
        __run(e) {
          if (this.cancelled) return;
          this.start ||= e;
          let t = (e - this.start) / this.options.duration,
            n = {};
          if (t < 1) {
            for (let [e, r] of Object.entries(this.options.properties))
              r && (n[e] = r.start + (r.end - r.start) * this.easing(t));
            (this.options.onTick(n, t),
              (this.animationFrame = window.requestAnimationFrame((e) =>
                this.__run(e),
              )));
          } else {
            for (let [e, t] of Object.entries(this.options.properties))
              t && (n[e] = t.end);
            (this.options.onTick(n, 1),
              this.__resolve(!0),
              (this.animationFrame = void 0));
          }
        }
        __resolve(e) {
          (e ? (this.resolved = !0) : (this.cancelled = !0),
            this.callbacks.forEach((t) => t(e)),
            (this.callbacks.length = 0));
        }
        then(e) {
          return this.resolved || this.cancelled
            ? Promise.resolve(this.resolved).then(e)
            : new Promise((e) => {
                this.callbacks.push(e);
              }).then(e);
        }
        cancel() {
          !this.cancelled &&
            !this.resolved &&
            (this.__resolve(!1),
            (this.delayTimeout &&=
              (window.clearTimeout(this.delayTimeout), void 0)),
            (this.animationFrame &&=
              (window.cancelAnimationFrame(this.animationFrame), void 0)));
        }
      }),
      (T = class {
        constructor(e, t) {
          if (
            ((this.fn = e),
            (this.mode = 0),
            (this.speed = 0),
            (this.speedMult = 0),
            (this.currentSpeed = 0),
            (this.target = 0),
            (this.__current = 0),
            (this.min = t.min),
            (this.max = t.max),
            (this.wrap = t.wrap),
            (this.current = t.defaultValue),
            this.wrap && this.min !== 0)
          )
            throw new C(`invalid config`);
          this.fn && this.fn(this.current);
        }
        get current() {
          return this.__current;
        }
        set current(e) {
          this.__current = e;
        }
        setSpeed(e) {
          this.speed = e;
        }
        goto(e, t = 1) {
          ((this.mode = 2),
            (this.target = this.wrap
              ? ge(e, this.max)
              : i.clamp(e, this.min, this.max)),
            (this.speedMult = t));
        }
        step(e, t = 1) {
          t === 0
            ? this.setValue(this.current + e)
            : (this.mode !== 2 && (this.target = this.current),
              this.goto(this.target + e, t));
        }
        roll(e = !1, t = 1) {
          ((this.mode = 1),
            (this.target = e ? -1 / 0 : 1 / 0),
            (this.speedMult = t));
        }
        stop() {
          this.mode = 0;
        }
        setValue(e) {
          return (
            (this.target = this.wrap
              ? ge(e, this.max)
              : i.clamp(e, this.min, this.max)),
            (this.mode = 0),
            (this.currentSpeed = 0),
            this.target !== this.current &&
              ((this.current = this.target),
              this.fn && this.fn(this.current),
              !0)
          );
        }
        update(e) {
          if (this.mode === 2) {
            this.wrap &&
              Math.abs(this.target - this.current) > this.max / 2 &&
              (this.current =
                this.current < this.target
                  ? this.current + this.max
                  : this.current - this.max);
            let e =
              (this.currentSpeed * this.currentSpeed) /
              (this.speed * this.speedMult * 4);
            Math.abs(this.target - this.current) <= e && (this.mode = 0);
          }
          let t = this.mode === 0 ? 0 : this.speed * this.speedMult;
          (this.target < this.current && (t = -t),
            this.currentSpeed < t
              ? (this.currentSpeed = Math.min(
                  t,
                  this.currentSpeed +
                    (e / 1e3) * this.speed * this.speedMult * 2,
                ))
              : this.currentSpeed > t &&
                (this.currentSpeed = Math.max(
                  t,
                  this.currentSpeed -
                    (e / 1e3) * this.speed * this.speedMult * 2,
                )));
          let n = null;
          return (
            this.current > this.target && this.currentSpeed
              ? (n = Math.max(
                  this.target,
                  this.current + (this.currentSpeed * e) / 1e3,
                ))
              : this.current < this.target &&
                this.currentSpeed &&
                (n = Math.min(
                  this.target,
                  this.current + (this.currentSpeed * e) / 1e3,
                )),
            n !== null &&
              ((n = this.wrap
                ? ge(n, this.max)
                : i.clamp(n, this.min, this.max)),
              n !== this.current) &&
              ((this.current = n), this.fn && this.fn(this.current), !0)
          );
        }
      }),
      (Ut = class {
        constructor(e, t) {
          ((this.fn = e),
            (this.dynamics = t),
            this.fn && this.fn(this.current));
        }
        get current() {
          return Object.entries(this.dynamics).reduce(
            (e, [t, n]) => ((e[t] = n.current), e),
            {},
          );
        }
        setSpeed(e) {
          for (let t of Object.values(this.dynamics)) t.setSpeed(e);
        }
        goto(e, t = 1) {
          for (let [n, r] of Object.entries(e)) this.dynamics[n].goto(r, t);
        }
        step(e, t = 1) {
          if (t === 0)
            this.setValue(
              Object.keys(e).reduce(
                (t, n) => ((t[n] = e[n] + this.dynamics[n].current), t),
                {},
              ),
            );
          else
            for (let [n, r] of Object.entries(e)) this.dynamics[n].step(r, t);
        }
        roll(e, t = 1) {
          for (let [n, r] of Object.entries(e)) this.dynamics[n].roll(r, t);
        }
        stop() {
          for (let e of Object.values(this.dynamics)) e.stop();
        }
        setValue(e) {
          let t = !1;
          for (let [n, r] of Object.entries(e))
            t = this.dynamics[n].setValue(r) || t;
          return (t && this.fn && this.fn(this.current), t);
        }
        update(e) {
          let t = !1;
          for (let n of Object.values(this.dynamics)) t = n.update(e) || t;
          return (t && this.fn && this.fn(this.current), t);
        }
      }),
      (Wt = class {
        constructor(e = 200) {
          ((this.delay = e), (this.time = 0), (this.delay = e));
        }
        get pending() {
          return this.time !== 0;
        }
        down(e) {
          ((this.timeout &&= (clearTimeout(this.timeout), void 0)),
            (this.time = new Date().getTime()),
            (this.data = e));
        }
        up(e) {
          this.time &&
            (Date.now() - this.time < this.delay
              ? (this.timeout = setTimeout(() => {
                  (e(this.data),
                    (this.timeout = void 0),
                    (this.time = 0),
                    (this.data = void 0));
                }, this.delay))
              : (e(this.data), (this.time = 0), (this.data = void 0)));
        }
      }),
      (Gt = ((e) => (
        (e.VERTICAL = `VERTICAL`),
        (e.HORIZONTAL = `HORIZONTAL`),
        e
      ))(Gt || {})),
      (Kt = class {
        constructor(e, t, n) {
          ((this.container = e),
            (this.direction = t),
            (this.listener = n),
            (this.mousedown = !1),
            (this.mouseover = !1),
            this.container.addEventListener(`click`, this),
            this.container.addEventListener(`mousedown`, this),
            this.container.addEventListener(`mouseenter`, this),
            this.container.addEventListener(`mouseleave`, this),
            this.container.addEventListener(`touchstart`, this),
            this.container.addEventListener(`mousemove`, this, !0),
            this.container.addEventListener(`touchmove`, this, !0),
            window.addEventListener(`mouseup`, this),
            window.addEventListener(`touchend`, this));
        }
        get isVertical() {
          return this.direction === `VERTICAL`;
        }
        get isHorizontal() {
          return this.direction === `HORIZONTAL`;
        }
        destroy() {
          (window.removeEventListener(`mouseup`, this),
            window.removeEventListener(`touchend`, this));
        }
        handleEvent(e) {
          switch (e.type) {
            case `click`:
              e.stopPropagation();
              break;
            case `mousedown`:
              this.__onMouseDown(e);
              break;
            case `mouseenter`:
              this.__onMouseEnter(e);
              break;
            case `mouseleave`:
              this.__onMouseLeave(e);
              break;
            case `touchstart`:
              this.__onTouchStart(e);
              break;
            case `mousemove`:
              this.__onMouseMove(e);
              break;
            case `touchmove`:
              this.__onTouchMove(e);
              break;
            case `mouseup`:
              this.__onMouseUp(e);
              break;
            case `touchend`:
              this.__onTouchEnd(e);
          }
        }
        __onMouseDown(e) {
          ((this.mousedown = !0), this.__update(e.clientX, e.clientY, !0));
        }
        __onMouseEnter(e) {
          ((this.mouseover = !0), this.__update(e.clientX, e.clientY, !0));
        }
        __onTouchStart(e) {
          ((this.mouseover = !0), (this.mousedown = !0));
          let t = e.changedTouches[0];
          this.__update(t.clientX, t.clientY, !0);
        }
        __onMouseMove(e) {
          (this.mousedown || this.mouseover) &&
            (e.stopPropagation(), this.__update(e.clientX, e.clientY, !0));
        }
        __onTouchMove(e) {
          if (this.mousedown || this.mouseover) {
            e.stopPropagation();
            let t = e.changedTouches[0];
            this.__update(t.clientX, t.clientY, !0);
          }
        }
        __onMouseUp(e) {
          this.mousedown &&
            ((this.mousedown = !1), this.__update(e.clientX, e.clientY, !1));
        }
        __onMouseLeave(e) {
          this.mouseover &&
            ((this.mouseover = !1), this.__update(e.clientX, e.clientY, !0));
        }
        __onTouchEnd(e) {
          if (this.mousedown) {
            ((this.mouseover = !1), (this.mousedown = !1));
            let t = e.changedTouches[0];
            this.__update(t.clientX, t.clientY, !1);
          }
        }
        __update(e, t, n) {
          let r = this.container.getBoundingClientRect(),
            a;
          ((a = this.isVertical
            ? i.clamp((r.bottom - t) / r.height, 0, 1)
            : i.clamp((e - r.left) / r.width, 0, 1)),
            this.listener({
              value: a,
              click: !n,
              mousedown: this.mousedown,
              mouseover: this.mouseover,
              cursor: { clientX: e, clientY: t },
            }));
        }
      }),
      (qt = {}),
      gt(qt, {
        BeforeAnimateEvent: () => Zt,
        BeforeRenderEvent: () => D,
        BeforeRotateEvent: () => en,
        ClickEvent: () => nn,
        ConfigChangedEvent: () => O,
        DoubleClickEvent: () => on,
        FullscreenEvent: () => k,
        HideNotificationEvent: () => A,
        HideOverlayEvent: () => un,
        HidePanelEvent: () => j,
        HideTooltipEvent: () => pn,
        KeypressEvent: () => M,
        LoadProgressEvent: () => gn,
        ObjectEnterEvent: () => Bn,
        ObjectEvent: () => Rn,
        ObjectHoverEvent: () => Wn,
        ObjectLeaveEvent: () => Hn,
        PanoramaErrorEvent: () => xn,
        PanoramaLoadEvent: () => vn,
        PanoramaLoadedEvent: () => N,
        PositionUpdatedEvent: () => P,
        ReadyEvent: () => I,
        RenderEvent: () => On,
        RollUpdatedEvent: () => F,
        ShowNotificationEvent: () => L,
        ShowOverlayEvent: () => jn,
        ShowPanelEvent: () => R,
        ShowTooltipEvent: () => Pn,
        SizeUpdatedEvent: () => z,
        StopAllEvent: () => B,
        TransitionDoneEvent: () => Cn,
        ViewerEvent: () => E,
        ZoomUpdatedEvent: () => V,
      }),
      (Jt = class extends Event {
        constructor(e, t = !1) {
          super(e, { cancelable: t });
        }
      }),
      (Yt = class extends EventTarget {
        dispatchEvent(e) {
          return super.dispatchEvent(e);
        }
        addEventListener(e, t, n) {
          super.addEventListener(e, t, n);
        }
        removeEventListener(e, t, n) {
          super.removeEventListener(e, t, n);
        }
      }),
      (E = class extends Jt {}),
      (Xt = class e extends E {
        constructor(t, n) {
          (super(e.type, !0), (this.position = t), (this.zoomLevel = n));
        }
      }),
      (Xt.type = `before-animate`),
      (Zt = Xt),
      (Qt = class e extends E {
        constructor(t, n) {
          (super(e.type), (this.timestamp = t), (this.elapsed = n));
        }
      }),
      (Qt.type = `before-render`),
      (D = Qt),
      ($t = class e extends E {
        constructor(t) {
          (super(e.type, !0), (this.position = t));
        }
      }),
      ($t.type = `before-rotate`),
      (en = $t),
      (tn = class e extends E {
        constructor(t) {
          (super(e.type), (this.data = t));
        }
      }),
      (tn.type = `click`),
      (nn = tn),
      (rn = class e extends E {
        constructor(t) {
          (super(e.type), (this.options = t));
        }
        containsOptions(...e) {
          return e.some((e) => this.options.includes(e));
        }
      }),
      (rn.type = `config-changed`),
      (O = rn),
      (an = class e extends E {
        constructor(t) {
          (super(e.type), (this.data = t));
        }
      }),
      (an.type = `dblclick`),
      (on = an),
      (sn = class e extends E {
        constructor(t) {
          (super(e.type), (this.fullscreenEnabled = t));
        }
      }),
      (sn.type = `fullscreen`),
      (k = sn),
      (cn = class e extends E {
        constructor(t) {
          (super(e.type), (this.notificationId = t));
        }
      }),
      (cn.type = `hide-notification`),
      (A = cn),
      (ln = class e extends E {
        constructor(t) {
          (super(e.type), (this.overlayId = t));
        }
      }),
      (ln.type = `hide-overlay`),
      (un = ln),
      (dn = class e extends E {
        constructor(t) {
          (super(e.type), (this.panelId = t));
        }
      }),
      (dn.type = `hide-panel`),
      (j = dn),
      (fn = class e extends E {
        constructor(t) {
          (super(e.type), (this.tooltipData = t));
        }
      }),
      (fn.type = `hide-tooltip`),
      (pn = fn),
      (mn = class e extends E {
        constructor(t, n) {
          (super(e.type, !0), (this.key = t), (this.originalEvent = n));
        }
        matches(e) {
          return Ie(this.originalEvent, e);
        }
      }),
      (mn.type = `key-press`),
      (M = mn),
      (hn = class e extends E {
        constructor(t) {
          (super(e.type), (this.progress = t));
        }
      }),
      (hn.type = `load-progress`),
      (gn = hn),
      (_n = class e extends E {
        constructor(t) {
          (super(e.type), (this.panorama = t));
        }
      }),
      (_n.type = `panorama-load`),
      (vn = _n),
      (yn = class e extends E {
        constructor(t) {
          (super(e.type), (this.data = t));
        }
      }),
      (yn.type = `panorama-loaded`),
      (N = yn),
      (bn = class e extends E {
        constructor(t, n) {
          (super(e.type), (this.panorama = t), (this.error = n));
        }
      }),
      (bn.type = `panorama-error`),
      (xn = bn),
      (Sn = class e extends E {
        constructor(t) {
          (super(e.type), (this.completed = t));
        }
      }),
      (Sn.type = `transition-done`),
      (Cn = Sn),
      (wn = class e extends E {
        constructor(t) {
          (super(e.type), (this.position = t));
        }
      }),
      (wn.type = `position-updated`),
      (P = wn),
      (Tn = class e extends E {
        constructor(t) {
          (super(e.type), (this.roll = t));
        }
      }),
      (Tn.type = `roll-updated`),
      (F = Tn),
      (En = class e extends E {
        constructor() {
          super(e.type);
        }
      }),
      (En.type = `ready`),
      (I = En),
      (Dn = class e extends E {
        constructor() {
          super(e.type);
        }
      }),
      (Dn.type = `render`),
      (On = Dn),
      (kn = class e extends E {
        constructor(t) {
          (super(e.type), (this.notificationId = t));
        }
      }),
      (kn.type = `show-notification`),
      (L = kn),
      (An = class e extends E {
        constructor(t) {
          (super(e.type), (this.overlayId = t));
        }
      }),
      (An.type = `show-overlay`),
      (jn = An),
      (Mn = class e extends E {
        constructor(t) {
          (super(e.type), (this.panelId = t));
        }
      }),
      (Mn.type = `show-panel`),
      (R = Mn),
      (Nn = class e extends E {
        constructor(t, n) {
          (super(e.type), (this.tooltip = t), (this.tooltipData = n));
        }
      }),
      (Nn.type = `show-tooltip`),
      (Pn = Nn),
      (Fn = class e extends E {
        constructor(t) {
          (super(e.type), (this.size = t));
        }
      }),
      (Fn.type = `size-updated`),
      (z = Fn),
      (In = class e extends E {
        constructor() {
          super(e.type);
        }
      }),
      (In.type = `stop-all`),
      (B = In),
      (Ln = class e extends E {
        constructor(t) {
          (super(e.type), (this.zoomLevel = t));
        }
      }),
      (Ln.type = `zoom-updated`),
      (V = Ln),
      (Rn = class extends E {
        constructor(e, t, n, r, i) {
          (super(e),
            (this.originalEvent = t),
            (this.object = n),
            (this.viewerPoint = r),
            (this.userDataKey = i));
        }
      }),
      (zn = class e extends Rn {
        constructor(t, n, r, i) {
          super(e.type, t, n, r, i);
        }
      }),
      (zn.type = `enter-object`),
      (Bn = zn),
      (Vn = class e extends Rn {
        constructor(t, n, r, i) {
          super(e.type, t, n, r, i);
        }
      }),
      (Vn.type = `leave-object`),
      (Hn = Vn),
      (Un = class e extends Rn {
        constructor(t, n, r, i) {
          super(e.type, t, n, r, i);
        }
      }),
      (Un.type = `hover-object`),
      (Wn = Un),
      (Gn = class {
        constructor(e) {
          this.viewer = e;
        }
        init() {}
        destroy() {}
        supportsTransition(e) {
          return !1;
        }
        supportsPreload(e) {
          return !1;
        }
        textureCoordsToSphericalCoords(e, t) {
          throw new C(`Current adapter does not support texture coordinates.`);
        }
        sphericalCoordsToTextureCoords(e, t) {
          throw new C(`Current adapter does not support texture coordinates.`);
        }
      }),
      (Gn.supportsDownload = !1),
      (H = `${v}_touchSupport`),
      (U = {
        loaded: !1,
        pixelRatio: 1,
        isWebGLSupported: !1,
        maxTextureWidth: 0,
        isTouchEnabled: null,
        __maxCanvasWidth: null,
        isIphone: !1,
        get maxCanvasWidth() {
          return (
            this.__maxCanvasWidth === null &&
              (this.__maxCanvasWidth = dt(this.maxTextureWidth)),
            this.__maxCanvasWidth
          );
        },
        load() {
          if (!this.loaded) {
            let e = lt();
            ((this.pixelRatio = window.devicePixelRatio || 1),
              (this.isWebGLSupported = !!e),
              (this.maxTextureWidth = e
                ? e.getParameter(e.MAX_TEXTURE_SIZE)
                : 0),
              (this.isTouchEnabled = ut()),
              (this.isIphone = /iPhone/i.test(navigator.userAgent)),
              (this.loaded = !0));
          }
          if (!U.isWebGLSupported) throw new C(`WebGL 2 is not supported.`);
          if (U.maxTextureWidth === 0)
            throw new C(`Unable to detect system capabilities`);
        },
      }),
      (Kn = rt(
        { resolution: 64, useXmpData: !0, blur: !1 },
        {
          resolution: (e) => {
            if (!e || !i.isPowerOfTwo(e))
              throw new C(
                `EquirectangularAdapter resolution must be power of two.`,
              );
            return e;
          },
        },
      )),
      (qn = class e extends Gn {
        static withConfig(t) {
          return [e, t];
        }
        constructor(e, t) {
          (super(e),
            (this.config = Kn(t)),
            (this.SPHERE_SEGMENTS = this.config.resolution),
            (this.SPHERE_HORIZONTAL_SEGMENTS = this.SPHERE_SEGMENTS / 2));
        }
        supportsTransition() {
          return !0;
        }
        supportsPreload() {
          return !0;
        }
        textureCoordsToSphericalCoords(e, t) {
          if (f(e.textureX) || f(e.textureY))
            throw new C(`Texture position is missing 'textureX' or 'textureY'`);
          let n = ((e.textureX + t.croppedX) / t.fullWidth) * Math.PI * 2,
            r = ((e.textureY + t.croppedY) / t.fullHeight) * Math.PI;
          return {
            yaw: n >= Math.PI ? n - Math.PI : n + Math.PI,
            pitch: Math.PI / 2 - r,
          };
        }
        sphericalCoordsToTextureCoords(e, t) {
          let n = (e.yaw / Math.PI / 2) * t.fullWidth,
            r = (e.pitch / Math.PI) * t.fullHeight,
            i =
              Math.round(
                e.yaw < Math.PI ? n + t.fullWidth / 2 : n - t.fullWidth / 2,
              ) - t.croppedX,
            a = Math.round(t.fullHeight / 2 - r) - t.croppedY;
          return (
            (i < 0 || i > t.croppedWidth || a < 0 || a > t.croppedHeight) &&
              (i = a = void 0),
            { textureX: i, textureY: a }
          );
        }
        async loadTexture(e, t = !0, n, r = this.config.useXmpData) {
          if (typeof e != `string` && (typeof e != `object` || !e.path))
            return Promise.reject(
              new C(`Invalid panorama url, are you using the right adapter?`),
            );
          let i;
          i = typeof e == `string` ? { path: e, data: n } : { data: n, ...e };
          let a = await this.viewer.textureLoader.loadFile(
              i.path,
              t ? (e) => this.viewer.textureLoader.dispatchProgress(e) : null,
              i.path,
            ),
            o = r ? await this.loadXMP(a) : null,
            s = await this.viewer.textureLoader.blobToImage(a);
          typeof i.data == `function` && (i.data = i.data(s, o));
          let c = st(s.width, s.height, i.data, o);
          return {
            panorama: e,
            texture: this.createEquirectangularTexture(s),
            panoData: c,
            cacheKey: i.path,
          };
        }
        async loadXMP(e) {
          let t = await this.loadBlobAsString(e),
            n = t.indexOf(`<x:xmpmeta`);
          if (n === -1) return null;
          let r = t.indexOf(`</x:xmpmeta>`, n);
          if (r === -1) return null;
          let i = t.substring(n, r);
          return i.includes(`GPano:`)
            ? {
                fullWidth: h(i, `FullPanoWidthPixels`),
                fullHeight: h(i, `FullPanoHeightPixels`),
                croppedWidth: h(i, `CroppedAreaImageWidthPixels`),
                croppedHeight: h(i, `CroppedAreaImageHeightPixels`),
                croppedX: h(i, `CroppedAreaLeftPixels`),
                croppedY: h(i, `CroppedAreaTopPixels`),
                poseHeading: h(i, `PoseHeadingDegrees`, !1),
                posePitch: h(i, `PosePitchDegrees`, !1),
                poseRoll: h(i, `PoseRollDegrees`, !1),
                initialHeading: h(i, `InitialViewHeadingDegrees`, !1),
                initialPitch: h(i, `InitialViewPitchDegrees`, !1),
                initialFov: h(i, `InitialHorizontalFOVDegrees`, !1),
              }
            : null;
        }
        loadBlobAsString(e) {
          return new Promise((t, n) => {
            let r = new FileReader();
            ((r.onload = () => t(r.result)), (r.onerror = n), r.readAsText(e));
          });
        }
        createEquirectangularTexture(e) {
          if (this.config.blur || e.width > U.maxTextureWidth) {
            let t = Math.min(1, U.maxCanvasWidth / e.width),
              n = new OffscreenCanvas(
                Math.floor(e.width * t),
                Math.floor(e.height * t),
              ),
              r = n.getContext(`2d`);
            return (
              this.config.blur && (r.filter = `blur(${n.width / 2048}px)`),
              r.drawImage(e, 0, 0, n.width, n.height),
              tt(n)
            );
          }
          return tt(e);
        }
        createMesh(e) {
          let n = (e.croppedX / e.fullWidth) * 2 * Math.PI,
            r = (e.croppedWidth / e.fullWidth) * 2 * Math.PI,
            i = (e.croppedY / e.fullHeight) * Math.PI,
            a = (e.croppedHeight / e.fullHeight) * Math.PI,
            o = new ue(
              _,
              Math.round((this.SPHERE_SEGMENTS / (2 * Math.PI)) * r),
              Math.round((this.SPHERE_HORIZONTAL_SEGMENTS / Math.PI) * a),
              -Math.PI / 2 + n,
              r,
              i,
              a,
            ).scale(-1, 1, 1),
            s = new t({ depthTest: !1, depthWrite: !1 });
          return new u(o, s);
        }
        setTexture(e, t) {
          e.material.map = t.texture;
        }
        setTextureOpacity(e, t) {
          ((e.material.opacity = t), (e.material.transparent = t < 1));
        }
        disposeTexture({ texture: e }) {
          e.dispose();
        }
        disposeMesh(e) {
          (e.geometry.dispose(), e.material.dispose());
        }
      }),
      (qn.id = `equirectangular`),
      (qn.VERSION = `5.14.1`),
      (qn.supportsDownload = !0),
      (Jn = qn),
      (Yn = class e extends Jn {
        static withConfig(t) {
          return [e, t];
        }
        constructor(e, t) {
          super(e, { resolution: t?.resolution ?? 64, useXmpData: !1 });
        }
        async loadTexture(e, t) {
          let n = await super.loadTexture(e, t, null, !1);
          return ((n.panoData = null), n);
        }
        createMesh() {
          let e = new ue(
              _,
              this.SPHERE_SEGMENTS,
              this.SPHERE_HORIZONTAL_SEGMENTS,
            )
              .scale(-1, 1, 1)
              .toNonIndexed(),
            n = e.getAttribute(`uv`),
            r = e.getAttribute(`normal`);
          for (let e = 0; e < n.count; e++)
            for (let t = 0; t < 3; t++) {
              let i = e * 3 + t,
                a = r.getX(i),
                o = r.getY(i),
                s = r.getZ(i),
                c = 0.947;
              if (e < n.count / 6) {
                let e =
                  a === 0 && s === 0
                    ? 1
                    : (Math.acos(o) / Math.sqrt(a * a + s * s)) * (2 / Math.PI);
                n.setXY(i, (c / 4) * a * e + 1 / 4, (c / 2) * s * e + 1 / 2);
              } else {
                let e =
                  a === 0 && s === 0
                    ? 1
                    : (Math.acos(-o) / Math.sqrt(a * a + s * s)) *
                      (2 / Math.PI);
                n.setXY(i, -a * (c / 4) * e + 3 / 4, (c / 2) * s * e + 1 / 2);
              }
            }
          (e.rotateX(-Math.PI / 2), e.rotateY(Math.PI));
          let i = new t({ depthTest: !1, depthWrite: !1 });
          return new u(e, i);
        }
      }),
      (Yn.id = `dual-fisheye`),
      (Yn.VERSION = `5.14.1`),
      (Xn = Yn),
      (W = class e {
        constructor(t, n) {
          ((this.parent = t),
            (this.children = []),
            (this.state = { visible: !0 }),
            (this.viewer = t instanceof e ? t.viewer : t),
            (this.container = document.createElement(n.tagName ?? `div`)),
            (this.container.className = n.className || ``),
            this.parent.children.push(this),
            this.parent.container.appendChild(this.container));
        }
        destroy() {
          this.parent.container.removeChild(this.container);
          let e = this.parent.children.indexOf(this);
          (e !== -1 && this.parent.children.splice(e, 1),
            this.children.slice().forEach((e) => e.destroy()),
            (this.children.length = 0));
        }
        toggle(e = !this.isVisible()) {
          e ? this.show() : this.hide();
        }
        hide(e) {
          ((this.container.style.display = `none`), (this.state.visible = !1));
        }
        show(e) {
          ((this.container.style.display = ``), (this.state.visible = !0));
        }
        isVisible() {
          return this.state.visible;
        }
      }),
      (Zn = rt({
        id: null,
        tagName: null,
        className: null,
        title: null,
        hoverScale: !1,
        collapsable: !1,
        tabbable: !0,
        icon: null,
        iconActive: null,
      })),
      (G = class extends W {
        constructor(e, t) {
          (super(e, {
            tagName: t.tagName,
            className: `psv-button ${t.hoverScale ? `psv-button--hover-scale` : ``} ${t.className || ``}`,
          }),
            (this.state = {
              visible: !0,
              enabled: !0,
              supported: !0,
              collapsed: !1,
              active: !1,
              width: 0,
            }),
            (this.config = Zn(t)),
            t.id || (this.config.id = this.constructor.id),
            t.icon && this.__setIcon(t.icon),
            (this.state.width = this.container.offsetWidth),
            this.config.title
              ? (this.container.title =
                  this.viewer.config.lang[this.config.title] ??
                  this.config.title)
              : this.id &&
                this.id in this.viewer.config.lang &&
                (this.container.title = this.viewer.config.lang[this.id]),
            t.tabbable && (this.container.tabIndex = 0),
            this.container.addEventListener(`click`, (e) => {
              (this.state.enabled && this.onClick(), e.stopPropagation());
            }),
            this.container.addEventListener(`keydown`, (e) => {
              e.key === x.Enter &&
                this.state.enabled &&
                (this.onClick(), e.stopPropagation());
            }));
        }
        get id() {
          return this.config.id;
        }
        get title() {
          return this.container.title;
        }
        get content() {
          return this.container.innerHTML;
        }
        get width() {
          return this.state.width;
        }
        get collapsable() {
          return this.config.collapsable;
        }
        show(e = !0) {
          this.isVisible() ||
            ((this.state.visible = !0),
            this.state.collapsed || (this.container.style.display = ``),
            e && this.viewer.navbar.autoSize());
        }
        hide(e = !0) {
          this.isVisible() &&
            ((this.state.visible = !1),
            (this.container.style.display = `none`),
            e && this.viewer.navbar.autoSize());
        }
        checkSupported() {
          Ge(this.isSupported(), (e, t) => {
            this.state &&
              ((this.state.supported = e),
              t ? e || this.hide() : this.toggle(e));
          });
        }
        autoSize() {}
        isSupported() {
          return !0;
        }
        toggleActive(e = !this.state.active) {
          e !== this.state.active &&
            ((this.state.active = e),
            we(this.container, `psv-button--active`, this.state.active),
            this.config.iconActive &&
              this.__setIcon(
                this.state.active ? this.config.iconActive : this.config.icon,
              ));
        }
        disable() {
          (this.container.classList.add(`psv-button--disabled`),
            (this.state.enabled = !1));
        }
        enable() {
          (this.container.classList.remove(`psv-button--disabled`),
            (this.state.enabled = !0));
        }
        collapse() {
          ((this.state.collapsed = !0),
            (this.container.style.display = `none`));
        }
        uncollapse() {
          ((this.state.collapsed = !1),
            this.state.visible && (this.container.style.display = ``));
        }
        __setIcon(e) {
          ((this.container.innerHTML = e),
            Te(this.container.querySelector(`svg`), `psv-button-svg`));
        }
      }),
      (Qn = class extends G {
        constructor(e, t) {
          (super(e, {
            id: t.id ?? `psvButton-${Math.random().toString(36).substring(2)}`,
            className: `psv-custom-button ${t.className || ``}`,
            hoverScale: !1,
            collapsable: t.collapsable !== !1,
            tabbable: t.tabbable !== !1,
            title: t.title,
          }),
            (this.customOnClick = t.onClick),
            t.content &&
              (typeof t.content == `string`
                ? (this.container.innerHTML = t.content)
                : (this.container.classList.add(
                    `psv-custom-button--no-padding`,
                  ),
                  (t.content.style.height = `100%`),
                  t.content.attachViewer?.(this.viewer),
                  this.container.appendChild(t.content))),
            (this.state.width = this.container.offsetWidth),
            t.disabled && this.disable(),
            t.visible === !1 && this.hide());
        }
        onClick() {
          this.customOnClick?.(this.viewer);
        }
      }),
      (K = class extends G {
        constructor(e) {
          (super(e, {
            className: `psv-description-button`,
            hoverScale: !0,
            collapsable: !1,
            tabbable: !0,
            icon: S.info,
          }),
            (this.mode = 0),
            this.viewer.addEventListener(A.type, this),
            this.viewer.addEventListener(L.type, this),
            this.viewer.addEventListener(j.type, this),
            this.viewer.addEventListener(R.type, this),
            this.viewer.addEventListener(O.type, this));
        }
        destroy() {
          (this.viewer.removeEventListener(A.type, this),
            this.viewer.removeEventListener(L.type, this),
            this.viewer.removeEventListener(j.type, this),
            this.viewer.removeEventListener(R.type, this),
            this.viewer.removeEventListener(O.type, this),
            super.destroy());
        }
        handleEvent(e) {
          if (e instanceof O) {
            e.containsOptions(`description`) && this.autoSize(!0);
            return;
          }
          if (!this.mode) return;
          let t = !1;
          (e instanceof A
            ? (t = this.mode === 1)
            : e instanceof L
              ? (t = this.mode === 1 && e.notificationId !== b.DESCRIPTION)
              : e instanceof j
                ? (t = this.mode === 2)
                : e instanceof R &&
                  (t = this.mode === 2 && e.panelId !== b.DESCRIPTION),
            t && (this.toggleActive(!1), (this.mode = 0)));
        }
        onClick() {
          this.mode ? this.__close() : this.__open();
        }
        hide(e) {
          (super.hide(e), this.mode && this.__close());
        }
        autoSize(e = !1) {
          if (e) {
            let e = this.viewer.navbar.getButton(`caption`, !1),
              t = e && !e.isVisible(),
              n = !!this.viewer.config.description;
            t || n ? this.show(!1) : this.hide(!1);
          }
        }
        __close() {
          switch (this.mode) {
            case 1:
              this.viewer.notification.hide(b.DESCRIPTION);
              break;
            case 2:
              this.viewer.panel.hide(b.DESCRIPTION);
          }
        }
        __open() {
          (this.toggleActive(!0),
            this.viewer.config.description
              ? ((this.mode = 2),
                this.viewer.panel.show({
                  id: b.DESCRIPTION,
                  content: `${this.viewer.config.caption ? `<p>${this.viewer.config.caption}</p>` : ``}${this.viewer.config.description}`,
                }))
              : ((this.mode = 1),
                this.viewer.notification.show({
                  id: b.DESCRIPTION,
                  content: this.viewer.config.caption,
                })));
        }
      }),
      (K.id = `description`),
      ($n = class extends G {
        constructor(e) {
          (super(e, {
            tagName: `a`,
            className: `psv-download-button`,
            hoverScale: !0,
            collapsable: !0,
            tabbable: !0,
            icon: S.download,
          }),
            this.viewer.addEventListener(O.type, this),
            this.viewer.addEventListener(N.type, this));
        }
        destroy() {
          (this.viewer.removeEventListener(O.type, this),
            this.viewer.removeEventListener(N.type, this),
            super.destroy());
        }
        handleEvent(e) {
          e instanceof O
            ? (e.containsOptions(`downloadUrl`) && this.checkSupported(),
              e.containsOptions(`downloadUrl`, `downloadName`) &&
                this.__update())
            : e instanceof N && this.__update();
        }
        onClick() {}
        checkSupported() {
          this.viewer.adapter.constructor.supportsDownload ||
          this.viewer.config.downloadUrl
            ? this.show()
            : this.hide();
        }
        __update() {
          let e = this.container;
          ((e.href =
            this.viewer.config.downloadUrl || this.viewer.config.panorama),
            (e.target = `_blank`),
            (e.download =
              e.href.startsWith(`data:`) && !this.viewer.config.downloadName
                ? `panorama.` +
                  e.href.substring(0, e.href.indexOf(`;`)).split(`/`).pop()
                : this.viewer.config.downloadName || e.href.split(`/`).pop()));
        }
      }),
      ($n.id = `download`),
      (er = class extends G {
        constructor(e) {
          (super(e, {
            className: `psv-fullscreen-button`,
            hoverScale: !0,
            collapsable: !1,
            tabbable: !0,
            icon: S.fullscreenIn,
            iconActive: S.fullscreenOut,
          }),
            this.viewer.addEventListener(k.type, this));
        }
        destroy() {
          (this.viewer.removeEventListener(k.type, this), super.destroy());
        }
        handleEvent(e) {
          e instanceof k && this.toggleActive(e.fullscreenEnabled);
        }
        onClick() {
          this.viewer.toggleFullscreen();
        }
      }),
      (er.id = `fullscreen`),
      (tr = `psvButton`),
      (nr = (e, t) => `
<div class="psv-panel-menu psv-panel-menu--stripped">
  <h1 class="psv-panel-menu-title">${S.menu} ${t}</h1>
  <ul class="psv-panel-menu-list">
    ${e
      .map(
        (e) => `
    <li data-psv-button="${e.id}" class="psv-panel-menu-item" tabindex="0">
      <span class="psv-panel-menu-item-icon">${e.content}</span>
      <span class="psv-panel-menu-item-label">${e.title}</span>
    </li>
    `,
      )
      .join(``)}
  </ul>
</div>
`),
      (rr = class extends G {
        constructor(e) {
          (super(e, {
            className: `psv-menu-button`,
            hoverScale: !0,
            collapsable: !1,
            tabbable: !0,
            icon: S.menu,
          }),
            this.viewer.addEventListener(R.type, this),
            this.viewer.addEventListener(j.type, this),
            super.hide());
        }
        destroy() {
          (this.viewer.removeEventListener(R.type, this),
            this.viewer.removeEventListener(j.type, this),
            super.destroy());
        }
        handleEvent(e) {
          e instanceof R
            ? this.toggleActive(e.panelId === b.MENU)
            : e instanceof j && this.toggleActive(!1);
        }
        onClick() {
          this.state.active ? this.__hideMenu() : this.__showMenu();
        }
        hide(e) {
          (super.hide(e), this.__hideMenu());
        }
        show(e) {
          (super.show(e), this.state.active && this.__showMenu());
        }
        __showMenu() {
          this.viewer.panel.show({
            id: b.MENU,
            content: nr(
              this.viewer.navbar.collapsed,
              this.viewer.config.lang.menu,
            ),
            noMargin: !0,
            clickHandler: (e) => {
              let t = e ? Oe(e, `.psv-panel-menu-item`) : void 0,
                n = t ? t.dataset[tr] : void 0;
              n &&
                (this.viewer.navbar.getButton(n).onClick(), this.__hideMenu());
            },
          });
        }
        __hideMenu() {
          this.viewer.panel.hide(b.MENU);
        }
      }),
      (rr.id = `menu`),
      (q = class extends G {
        constructor(e, t) {
          (super(e, {
            className: `psv-move-button`,
            hoverScale: !0,
            collapsable: !1,
            tabbable: !0,
            icon: ft(t),
          }),
            (this.direction = t),
            (this.handler = new Wt()),
            this.container.addEventListener(`mousedown`, this),
            this.container.addEventListener(`keydown`, this),
            this.container.addEventListener(`keyup`, this),
            this.viewer.container.addEventListener(`mouseup`, this),
            this.viewer.container.addEventListener(`touchend`, this));
        }
        destroy() {
          (this.__onMouseUp(),
            this.viewer.container.removeEventListener(`mouseup`, this),
            this.viewer.container.removeEventListener(`touchend`, this),
            super.destroy());
        }
        handleEvent(e) {
          switch (e.type) {
            case `mousedown`:
              this.__onMouseDown();
              break;
            case `mouseup`:
              this.__onMouseUp();
              break;
            case `touchend`:
              this.__onMouseUp();
              break;
            case `keydown`:
              e.key === x.Enter && this.__onMouseDown();
              break;
            case `keyup`:
              e.key === x.Enter && this.__onMouseUp();
          }
        }
        onClick() {}
        isSupported() {
          return Ke(U.isTouchEnabled);
        }
        __onMouseDown() {
          if (!this.state.enabled) return;
          let e = {};
          switch (this.direction) {
            case 0:
              e.pitch = !1;
              break;
            case 1:
              e.pitch = !0;
              break;
            case 3:
              e.yaw = !1;
              break;
            default:
              e.yaw = !0;
          }
          (this.viewer.stopAll(),
            this.viewer.dynamics.position.roll(e),
            this.handler.down());
        }
        __onMouseUp() {
          this.state.enabled &&
            this.handler.up(() => {
              (this.viewer.dynamics.position.stop(),
                this.viewer.resetIdleTimer());
            });
        }
      }),
      (q.groupId = `move`),
      (ir = class extends q {
        constructor(e) {
          super(e, 1);
        }
      }),
      (ir.id = `moveDown`),
      (ar = class extends q {
        constructor(e) {
          super(e, 2);
        }
      }),
      (ar.id = `moveLeft`),
      (or = class extends q {
        constructor(e) {
          super(e, 3);
        }
      }),
      (or.id = `moveRight`),
      (sr = class extends q {
        constructor(e) {
          super(e, 0);
        }
      }),
      (sr.id = `moveUp`),
      (cr = class extends G {
        constructor(e, t, n) {
          (super(e, {
            className: `psv-zoom-button`,
            hoverScale: !0,
            collapsable: !1,
            tabbable: !0,
            icon: t,
          }),
            (this.direction = n),
            (this.handler = new Wt()),
            this.container.addEventListener(`mousedown`, this),
            this.container.addEventListener(`keydown`, this),
            this.container.addEventListener(`keyup`, this),
            this.viewer.container.addEventListener(`mouseup`, this),
            this.viewer.container.addEventListener(`touchend`, this));
        }
        destroy() {
          (this.__onMouseUp(),
            this.viewer.container.removeEventListener(`mouseup`, this),
            this.viewer.container.removeEventListener(`touchend`, this),
            super.destroy());
        }
        handleEvent(e) {
          switch (e.type) {
            case `mousedown`:
              this.__onMouseDown();
              break;
            case `mouseup`:
              this.__onMouseUp();
              break;
            case `touchend`:
              this.__onMouseUp();
              break;
            case `keydown`:
              e.key === x.Enter && this.__onMouseDown();
              break;
            case `keyup`:
              e.key === x.Enter && this.__onMouseUp();
          }
        }
        onClick() {}
        isSupported() {
          return Ke(U.isTouchEnabled);
        }
        __onMouseDown() {
          this.state.enabled &&
            (this.viewer.dynamics.zoom.roll(this.direction === 1),
            this.handler.down());
        }
        __onMouseUp() {
          this.state.enabled &&
            this.handler.up(() => this.viewer.dynamics.zoom.stop());
        }
      }),
      (cr.groupId = `zoom`),
      (lr = class extends cr {
        constructor(e) {
          super(e, S.zoomIn, 0);
        }
      }),
      (lr.id = `zoomIn`),
      (ur = class extends cr {
        constructor(e) {
          super(e, S.zoomOut, 1);
        }
      }),
      (ur.id = `zoomOut`),
      (dr = class extends G {
        constructor(e) {
          (super(e, {
            className: `psv-zoom-range`,
            hoverScale: !1,
            collapsable: !1,
            tabbable: !1,
          }),
            (this.zoomRange = document.createElement(`div`)),
            (this.zoomRange.className = `psv-zoom-range-line`),
            this.container.appendChild(this.zoomRange),
            (this.zoomValue = document.createElement(`div`)),
            (this.zoomValue.className = `psv-zoom-range-handle`),
            this.zoomRange.appendChild(this.zoomValue),
            (this.slider = new Kt(this.container, `HORIZONTAL`, (e) =>
              this.__onSliderUpdate(e),
            )),
            (this.mediaMinWidth = parseInt(d(this.container, `max-width`), 10)),
            this.viewer.addEventListener(V.type, this),
            this.viewer.state.ready
              ? this.__moveZoomValue(this.viewer.getZoomLevel())
              : this.viewer.addEventListener(I.type, this));
        }
        destroy() {
          (this.slider.destroy(),
            this.viewer.removeEventListener(V.type, this),
            this.viewer.removeEventListener(I.type, this),
            super.destroy());
        }
        handleEvent(e) {
          e instanceof V
            ? this.__moveZoomValue(e.zoomLevel)
            : e instanceof I &&
              this.__moveZoomValue(this.viewer.getZoomLevel());
        }
        onClick() {}
        isSupported() {
          return Ke(U.isTouchEnabled);
        }
        autoSize() {
          this.state.supported &&
            (this.viewer.state.size.width <= this.mediaMinWidth &&
            this.state.visible
              ? this.hide(!1)
              : this.viewer.state.size.width > this.mediaMinWidth &&
                !this.state.visible &&
                this.show(!1));
        }
        __moveZoomValue(e) {
          this.zoomValue.style.left =
            (e / 100) * this.zoomRange.offsetWidth -
            this.zoomValue.offsetWidth / 2 +
            `px`;
        }
        __onSliderUpdate(e) {
          e.mousedown && this.viewer.zoom(e.value * 100);
        }
      }),
      (dr.id = `zoomRange`),
      (dr.groupId = `zoom`),
      (fr = class extends Yt {
        constructor(e) {
          (super(), (this.viewer = e));
        }
        init() {}
        destroy() {}
      }),
      (pr = class extends fr {
        constructor(e, t) {
          (super(e), (this.config = this.constructor.configParser(t)));
        }
        setOption(e, t) {
          this.setOptions({ [e]: t });
        }
        setOptions(e) {
          let t = { ...this.config, ...e },
            n = this.constructor,
            r = n.configParser,
            i = n.readonlyOptions,
            a = n.id;
          for (let [n, o] of Object.entries(e)) {
            if (!(n in r.defaults)) {
              m(`${a}: Unknown option "${n}"`);
              continue;
            }
            if (i.includes(n)) {
              m(`${a}: Option "${n}" cannot be updated`);
              continue;
            }
            (n in r.parsers &&
              (o = r.parsers[n](o, { rawConfig: t, defValue: r.defaults[n] })),
              (this.config[n] = o));
          }
        }
      }),
      (pr.readonlyOptions = []),
      (J = {
        panorama: null,
        container: null,
        adapter: [Jn, null],
        plugins: [],
        caption: null,
        description: null,
        downloadUrl: null,
        downloadName: null,
        loadingImg: null,
        loadingTxt: ``,
        size: null,
        fisheye: 0,
        minFov: 30,
        maxFov: 90,
        defaultZoomLvl: 50,
        defaultYaw: 0,
        defaultPitch: 0,
        sphereCorrection: null,
        moveSpeed: 1,
        zoomSpeed: 1,
        moveInertia: 0.8,
        mousewheel: !0,
        mousemove: !0,
        mousewheelCtrlKey: !1,
        touchmoveTwoFingers: !1,
        panoData: null,
        requestHeaders: null,
        canvasBackground: `#000`,
        defaultTransition: { speed: 1500, rotation: !0, effect: `fade` },
        rendererParameters: { alpha: !0, antialias: !0 },
        withCredentials: () => !1,
        navbar: [
          `zoom`,
          `move`,
          `download`,
          `description`,
          `caption`,
          `fullscreen`,
        ],
        lang: {
          zoom: `Zoom`,
          zoomOut: `Zoom out`,
          zoomIn: `Zoom in`,
          moveUp: `Move up`,
          moveDown: `Move down`,
          moveLeft: `Move left`,
          moveRight: `Move right`,
          description: `Description`,
          download: `Download`,
          fullscreen: `Fullscreen`,
          loading: `Loading...`,
          menu: `Menu`,
          close: `Close`,
          twoFingers: `Use two fingers to navigate`,
          ctrlZoom: `Use ctrl + scroll to zoom the image`,
          loadError: `The panorama cannot be loaded`,
          webglError: `Your browser does not seem to support WebGL`,
        },
        keyboard: `fullscreen`,
        keyboardActions: {
          [x.ArrowUp]: `ROTATE_UP`,
          [x.ArrowDown]: `ROTATE_DOWN`,
          [x.ArrowRight]: `ROTATE_RIGHT`,
          [x.ArrowLeft]: `ROTATE_LEFT`,
          [x.PageUp]: `ZOOM_IN`,
          [x.PageDown]: `ZOOM_OUT`,
          [x.Plus]: `ZOOM_IN`,
          [x.Minus]: `ZOOM_OUT`,
        },
      }),
      (mr = {
        panorama: `Use setPanorama method to change the panorama`,
        panoData: `Use setPanorama method to change the panorama`,
        container: `Cannot change viewer container`,
        adapter: `Cannot change adapter`,
        plugins: `Cannot change plugins`,
      }),
      (hr = {
        container: (e) => {
          if (!e) throw new C(`No value given for container.`);
          return e;
        },
        adapter: (e, { defValue: t }) => {
          if (
            ((e = e
              ? Array.isArray(e)
                ? [ct(e[0]), e[1]]
                : [ct(e), null]
              : t),
            !e[0])
          )
            throw new C(`An undefined value was given for adapter.`);
          if (!e[0].id) throw new C(`Adapter has no id.`);
          return e;
        },
        defaultYaw: (e) => g(e),
        defaultPitch: (e) => g(e, !0),
        defaultZoomLvl: (e) => i.clamp(e, 0, 100),
        minFov: (e, { rawConfig: t }) => (
          t.maxFov < e &&
            (m(`maxFov cannot be lower than minFov`), (e = t.maxFov)),
          i.clamp(e, 1, 179)
        ),
        maxFov: (e, { rawConfig: t }) => (
          e < t.minFov && (e = t.minFov),
          i.clamp(e, 1, 179)
        ),
        moveInertia: (e, { defValue: t }) => (e === !0 ? t : e === !1 ? 0 : e),
        lang: (e) => ({ ...J.lang, ...e }),
        fisheye: (e) => (e === !0 ? 1 : e === !1 ? 0 : e),
        requestHeaders: (e) =>
          e && typeof e == `object`
            ? () => e
            : typeof e == `function`
              ? e
              : null,
        withCredentials: (e) =>
          typeof e == `boolean`
            ? () => e
            : typeof e == `function`
              ? e
              : () => !1,
        defaultTransition: (e, { defValue: t }) =>
          e === null || e.speed === 0 ? null : { ...t, ...e },
        rendererParameters: (e, { defValue: t }) => ({ ...e, ...t }),
        plugins: (e) =>
          e.map((e, t) => {
            if (
              ((e = Array.isArray(e) ? [pt(e[0]), e[1]] : [pt(e), null]), !e[0])
            )
              throw new C(`An undefined value was given for plugin ${t}.`);
            if (!e[0].id) throw new C(`Plugin ${t} has no id.`);
            return e;
          }),
        navbar: (e) =>
          e === !1
            ? null
            : e === !0
              ? Ve(J.navbar)
              : typeof e == `string`
                ? e.split(/[ ,]/)
                : e,
      }),
      (gr = rt(J, hr)),
      (Y = class extends G {
        constructor(e) {
          (super(e, {
            className: `psv-caption`,
            hoverScale: !1,
            collapsable: !1,
            tabbable: !0,
          }),
            (this.contentWidth = 0),
            (this.state.width = 0),
            (this.contentElt = document.createElement(`div`)),
            (this.contentElt.className = `psv-caption-content`),
            this.container.appendChild(this.contentElt),
            this.setCaption(this.viewer.config.caption));
        }
        hide() {
          ((this.contentElt.style.display = `none`), (this.state.visible = !1));
        }
        show() {
          ((this.contentElt.style.display = ``), (this.state.visible = !0));
        }
        onClick() {}
        setCaption(e) {
          (this.show(),
            (this.contentElt.innerHTML = e ?? ``),
            (this.contentWidth = this.contentElt.innerHTML
              ? this.contentElt.offsetWidth
              : 0),
            this.autoSize());
        }
        autoSize() {
          (this.toggle(this.container.offsetWidth >= this.contentWidth),
            this.__refreshButton());
        }
        __refreshButton() {
          this.viewer.navbar.getButton(K.id, !1)?.autoSize(!0);
        }
      }),
      (Y.id = `caption`),
      (_r = {}),
      (vr = {}),
      [ur, dr, lr, K, Y, $n, er, ar, or, sr, ir].forEach((e) => mt(e)),
      (yr = class extends W {
        constructor(e) {
          (super(e, { className: `psv-navbar ${y}` }),
            (this.collapsed = []),
            (this.state.visible = !1));
        }
        show() {
          (this.viewer.container.classList.add(`psv--has-navbar`),
            this.container.classList.add(`psv-navbar--open`),
            (this.state.visible = !0));
        }
        hide() {
          (this.viewer.container.classList.remove(`psv--has-navbar`),
            this.container.classList.remove(`psv-navbar--open`),
            (this.state.visible = !1));
        }
        setButtons(e) {
          (this.children.slice().forEach((e) => e.destroy()),
            (this.children.length = 0),
            e.indexOf(Y.id) !== -1 &&
              e.indexOf(K.id) === -1 &&
              e.splice(e.indexOf(Y.id), 0, K.id),
            e.forEach((e) => {
              typeof e == `object`
                ? new Qn(this, e)
                : _r[e]
                  ? new _r[e](this)
                  : vr[e]
                    ? vr[e].forEach((e) => {
                        new e(this);
                      })
                    : m(`Unknown button ${e}`);
            }),
            new rr(this),
            this.children.forEach((e) => {
              e instanceof G && e.checkSupported();
            }),
            this.autoSize());
        }
        setCaption(e) {
          this.children.some((t) => t instanceof Y && (t.setCaption(e), !0));
        }
        getButton(e, t = !0) {
          let n = this.children.find((t) => t instanceof G && t.id === e);
          return (!n && t && m(`button "${e}" not found in the navbar`), n);
        }
        focusButton(e) {
          this.isVisible() &&
            (
              this.getButton(e, !1)?.container ||
              this.container.firstElementChild
            )?.focus();
        }
        autoSize() {
          this.children.forEach((e) => {
            e instanceof G && e.autoSize();
          });
          let e = this.container.offsetWidth,
            t = 0,
            n = [];
          (this.children.forEach((e) => {
            e.isVisible() &&
              e instanceof G &&
              ((t += e.width), e.collapsable && n.push(e));
          }),
            t !== 0 &&
              (e < t && n.length > 0
                ? (n.forEach((e) => e.collapse()),
                  (this.collapsed = n),
                  this.getButton(rr.id).show(!1))
                : e >= t &&
                  this.collapsed.length > 0 &&
                  (this.collapsed.forEach((e) => e.uncollapse()),
                  (this.collapsed = []),
                  this.getButton(rr.id).hide(!1)),
              this.getButton(Y.id, !1)?.autoSize()));
        }
      }),
      (s.enabled = !1),
      (X = {
        enabled: !0,
        maxItems: 10,
        ttl: 600,
        items: {},
        purgeInterval: null,
        init() {
          (s.enabled &&
            (m(`ThreeJS cache should be disabled`), (s.enabled = !1)),
            !this.purgeInterval &&
              this.enabled &&
              (this.purgeInterval = setInterval(() => this.purge(), 6e4)));
        },
        add(e, t, n) {
          this.enabled &&
            t &&
            ((this.items[t] = this.items[t] ?? { files: {}, lastAccess: null }),
            (this.items[t].files[e] = n),
            (this.items[t].lastAccess = Date.now()));
        },
        get(e, t) {
          if (this.enabled && t && this.items[t])
            return (
              (this.items[t].lastAccess = Date.now()),
              this.items[t].files[e]
            );
        },
        remove(e, t) {
          this.enabled &&
            t &&
            this.items[t] &&
            (delete this.items[t].files[e],
            Object.keys(this.items[t].files).length === 0 &&
              delete this.items[t]);
        },
        purge() {
          Object.entries(this.items)
            .sort(([, e], [, t]) => t.lastAccess - e.lastAccess)
            .forEach(([e, { lastAccess: t }], n) => {
              n > 0 &&
                (Date.now() - t >= this.ttl * 1e3 || n >= this.maxItems) &&
                delete this.items[e];
            });
        },
      }),
      (br = class extends W {
        constructor(e) {
          (super(e, { className: `psv-loader-container` }),
            (this.loader = document.createElement(`div`)),
            (this.loader.className = `psv-loader`),
            this.container.appendChild(this.loader),
            (this.size = this.loader.offsetWidth),
            (this.canvas = document.createElementNS(
              `http://www.w3.org/2000/svg`,
              `svg`,
            )),
            this.canvas.setAttribute(`class`, `psv-loader-canvas`),
            this.canvas.setAttribute(
              `viewBox`,
              `0 0 ${this.size} ${this.size}`,
            ),
            this.loader.appendChild(this.canvas),
            (this.textColor = d(this.loader, `color`)),
            (this.color = d(this.canvas, `color`)),
            (this.border = parseInt(d(this.loader, `--psv-loader-border`), 10)),
            (this.thickness = parseInt(
              d(this.loader, `--psv-loader-tickness`),
              10,
            )));
          let t = this.size / 2;
          ((this.canvas.innerHTML = `
            <circle cx="${t}" cy="${t}" r="${t}" fill="${this.color}"/>
            <path d="" fill="none" stroke="${this.textColor}" stroke-width="${this.thickness}" stroke-linecap="round"/>
        `),
            this.viewer.addEventListener(O.type, this),
            this.__updateContent(),
            this.hide());
        }
        destroy() {
          (this.viewer.removeEventListener(O.type, this), super.destroy());
        }
        handleEvent(e) {
          e instanceof O &&
            e.containsOptions(`loadingImg`, `loadingTxt`, `lang`) &&
            this.__updateContent();
        }
        setProgress(e) {
          this.container.classList.remove(`psv-loader--undefined`);
          let t = (i.clamp(e, 0, 99.999) / 100) * Math.PI * 2,
            n = this.size / 2,
            r = n,
            a = this.thickness / 2 + this.border,
            o = (this.size - this.thickness) / 2 - this.border,
            s = Math.sin(t) * o + n,
            c = -Math.cos(t) * o + n,
            l = e > 50 ? `1` : `0`;
          this.canvas
            .querySelector(`path`)
            .setAttributeNS(
              null,
              `d`,
              `M ${r} ${a} A ${o} ${o} 0 ${l} 1 ${s} ${c}`,
            );
        }
        showUndefined() {
          (this.show(),
            this.setProgress(25),
            this.container.classList.add(`psv-loader--undefined`));
        }
        __updateContent() {
          let e = this.loader.querySelector(
            `.psv-loader-image, .psv-loader-text`,
          );
          e && this.loader.removeChild(e);
          let t;
          if (
            (this.viewer.config.loadingImg
              ? ((t = document.createElement(`img`)),
                (t.className = `psv-loader-image`),
                (t.src = this.viewer.config.loadingImg))
              : this.viewer.config.loadingTxt !== null &&
                ((t = document.createElement(`div`)),
                (t.className = `psv-loader-text`),
                (t.innerHTML =
                  this.viewer.config.loadingTxt ||
                  this.viewer.config.lang.loading)),
            t)
          ) {
            let e = Math.round(
              Math.sqrt(
                2 * (this.size / 2 - this.thickness / 2 - this.border) ** 2,
              ),
            );
            ((t.style.maxWidth = e + `px`),
              (t.style.maxHeight = e + `px`),
              this.loader.appendChild(t));
          }
        }
      }),
      (xr = class extends W {
        constructor(e) {
          (super(e, { className: `psv-notification` }),
            (this.state = { visible: !1, contentId: null, timeout: null }),
            (this.content = document.createElement(`div`)),
            (this.content.className = `psv-notification-content`),
            this.container.appendChild(this.content),
            this.content.addEventListener(`click`, () => this.hide()));
        }
        isVisible(e) {
          return (
            this.state.visible &&
            (!e || !this.state.contentId || this.state.contentId === e)
          );
        }
        toggle() {
          throw new C(`Notification cannot be toggled`);
        }
        show(e) {
          (this.state.timeout &&
            (clearTimeout(this.state.timeout), (this.state.timeout = null)),
            typeof e == `string` && (e = { content: e }),
            (this.state.contentId = e.id || null),
            (this.content.innerHTML = e.content),
            this.container.classList.add(`psv-notification--visible`),
            (this.state.visible = !0),
            this.viewer.dispatchEvent(new L(this.state.contentId)),
            e.timeout &&
              (this.state.timeout = setTimeout(
                () => this.hide(this.state.contentId),
                e.timeout,
              )));
        }
        hide(e) {
          if (this.isVisible(e)) {
            let e = this.state.contentId;
            (this.container.classList.remove(`psv-notification--visible`),
              (this.state.visible = !1),
              (this.state.contentId = null),
              this.viewer.dispatchEvent(new A(e)));
          }
        }
      }),
      (Sr = class extends W {
        constructor(e) {
          (super(e, { className: `psv-overlay ${y}` }),
            (this.state = { visible: !1, contentId: null, dismissible: !0 }),
            (this.image = document.createElement(`div`)),
            (this.image.className = `psv-overlay-image`),
            this.container.appendChild(this.image),
            (this.title = document.createElement(`div`)),
            (this.title.className = `psv-overlay-title`),
            this.container.appendChild(this.title),
            (this.text = document.createElement(`div`)),
            (this.text.className = `psv-overlay-text`),
            this.container.appendChild(this.text),
            this.container.addEventListener(`click`, this),
            this.viewer.addEventListener(M.type, this),
            super.hide());
        }
        destroy() {
          (this.viewer.removeEventListener(M.type, this), super.destroy());
        }
        handleEvent(e) {
          e.type === `click`
            ? this.isVisible() &&
              this.state.dismissible &&
              (this.hide(), e.stopPropagation())
            : e instanceof M &&
              this.isVisible() &&
              this.state.dismissible &&
              e.matches(x.Escape) &&
              (this.hide(), e.preventDefault());
        }
        isVisible(e) {
          return (
            this.state.visible &&
            (!e || !this.state.contentId || this.state.contentId === e)
          );
        }
        toggle() {
          throw new C(`Overlay cannot be toggled`);
        }
        show(e) {
          (typeof e == `string` && (e = { title: e }),
            (this.state.contentId = e.id || null),
            (this.state.dismissible = e.dismissible !== !1),
            (this.image.innerHTML = e.image || ``),
            (this.title.innerHTML = e.title || ``),
            (this.text.innerHTML = e.text || ``),
            super.show(),
            this.viewer.dispatchEvent(new jn(this.state.contentId)));
        }
        hide(e) {
          if (this.isVisible(e)) {
            let e = this.state.contentId;
            (super.hide(),
              (this.state.contentId = null),
              this.viewer.dispatchEvent(new un(e)));
          }
        }
      }),
      (Cr = 200),
      (wr = `psv-panel-content--no-interaction`),
      (Tr = class extends W {
        constructor(e) {
          (super(e, { className: `psv-panel ${y}` }),
            (this.state = {
              visible: !1,
              contentId: null,
              mouseX: 0,
              mouseY: 0,
              mousedown: !1,
              clickHandler: null,
              keyHandler: null,
              width: {},
            }));
          let t = document.createElement(`div`);
          ((t.className = `psv-panel-resizer`), this.container.appendChild(t));
          let n = document.createElement(`div`);
          ((n.className = `psv-panel-close-button`),
            (n.innerHTML = S.close),
            (n.title = e.config.lang.close),
            this.container.appendChild(n),
            (this.content = document.createElement(`div`)),
            (this.content.className = `psv-panel-content`),
            this.container.appendChild(this.content),
            n.addEventListener(`click`, () => this.hide()),
            t.addEventListener(`mousedown`, this),
            t.addEventListener(`touchstart`, this),
            this.viewer.container.addEventListener(`mouseup`, this),
            this.viewer.container.addEventListener(`touchend`, this),
            this.viewer.container.addEventListener(`mousemove`, this),
            this.viewer.container.addEventListener(`touchmove`, this),
            this.viewer.addEventListener(M.type, this));
        }
        destroy() {
          (this.viewer.removeEventListener(M.type, this),
            this.viewer.container.removeEventListener(`mousemove`, this),
            this.viewer.container.removeEventListener(`touchmove`, this),
            this.viewer.container.removeEventListener(`mouseup`, this),
            this.viewer.container.removeEventListener(`touchend`, this),
            super.destroy());
        }
        handleEvent(e) {
          switch (e.type) {
            case `mousedown`:
              this.__onMouseDown(e);
              break;
            case `touchstart`:
              this.__onTouchStart(e);
              break;
            case `mousemove`:
              this.__onMouseMove(e);
              break;
            case `touchmove`:
              this.__onTouchMove(e);
              break;
            case `mouseup`:
              this.__onMouseUp(e);
              break;
            case `touchend`:
              this.__onTouchEnd(e);
              break;
            case M.type:
              this.__onKeyPress(e);
          }
        }
        isVisible(e) {
          return (
            this.state.visible &&
            (!e || !this.state.contentId || this.state.contentId === e)
          );
        }
        toggle() {
          throw new C(`Panel cannot be toggled`);
        }
        show(e) {
          typeof e == `string` && (e = { content: e });
          let t = this.isVisible(e.id);
          ((this.state.contentId = e.id || null),
            (this.state.visible = !0),
            this.state.clickHandler &&
              (this.content.removeEventListener(
                `click`,
                this.state.clickHandler,
              ),
              this.content.removeEventListener(
                `keydown`,
                this.state.keyHandler,
              ),
              (this.state.clickHandler = null),
              (this.state.keyHandler = null)),
            e.id && this.state.width[e.id]
              ? (this.container.style.width = this.state.width[e.id])
              : e.width
                ? (this.container.style.width = e.width)
                : (this.container.style.width = null),
            (this.content.innerHTML = e.content),
            (this.content.scrollTop = 0),
            this.container.classList.add(`psv-panel--open`),
            we(this.content, `psv-panel-content--no-margin`, e.noMargin === !0),
            e.clickHandler &&
              ((this.state.clickHandler = (t) => {
                e.clickHandler(ke(t));
              }),
              (this.state.keyHandler = (t) => {
                t.key === x.Enter && e.clickHandler(ke(t));
              }),
              this.content.addEventListener(`click`, this.state.clickHandler),
              this.content.addEventListener(`keydown`, this.state.keyHandler),
              t ||
                setTimeout(() => {
                  this.content.querySelector(`a,button,[tabindex]`)?.focus();
                }, 300)),
            this.viewer.dispatchEvent(new R(this.state.contentId)));
        }
        hide(e) {
          if (this.isVisible(e)) {
            let e = this.state.contentId;
            ((this.state.visible = !1),
              (this.state.contentId = null),
              (this.content.innerHTML = null),
              this.container.classList.remove(`psv-panel--open`),
              this.state.clickHandler &&
                (this.content.removeEventListener(
                  `click`,
                  this.state.clickHandler,
                ),
                this.content.removeEventListener(
                  `keydown`,
                  this.state.keyHandler,
                ),
                (this.state.clickHandler = null),
                (this.state.keyHandler = null)),
              this.viewer.dispatchEvent(new j(e)));
          }
        }
        __onMouseDown(e) {
          (e.stopPropagation(), this.__startResize(e.clientX, e.clientY));
        }
        __onTouchStart(e) {
          if ((e.stopPropagation(), e.touches.length === 1)) {
            let t = e.touches[0];
            this.__startResize(t.clientX, t.clientY);
          }
        }
        __onMouseUp(e) {
          this.state.mousedown &&
            (e.stopPropagation(),
            (this.state.mousedown = !1),
            this.content.classList.remove(wr));
        }
        __onTouchEnd(e) {
          this.state.mousedown &&
            (e.stopPropagation(),
            e.touches.length === 0 &&
              ((this.state.mousedown = !1), this.content.classList.remove(wr)));
        }
        __onMouseMove(e) {
          this.state.mousedown &&
            (e.stopPropagation(), this.__resize(e.clientX, e.clientY));
        }
        __onTouchMove(e) {
          if (this.state.mousedown) {
            let t = e.touches[0];
            this.__resize(t.clientX, t.clientY);
          }
        }
        __onKeyPress(e) {
          this.isVisible() &&
            e.matches(x.Escape) &&
            (this.hide(), e.preventDefault());
        }
        __startResize(e, t) {
          ((this.state.mouseX = e),
            (this.state.mouseY = t),
            (this.state.mousedown = !0),
            this.content.classList.add(wr));
        }
        __resize(e, t) {
          let n = e,
            r = t,
            i =
              Math.max(
                Cr,
                this.container.offsetWidth - (n - this.state.mouseX),
              ) + `px`;
          (this.state.contentId && (this.state.width[this.state.contentId] = i),
            (this.container.style.width = i),
            (this.state.mouseX = n),
            (this.state.mouseY = r));
        }
      }),
      (Er = class extends W {
        constructor(e, t) {
          (super(e, { className: `psv-tooltip` }),
            (this.state = {
              visible: !0,
              arrow: 0,
              border: 0,
              state: 0,
              width: 0,
              height: 0,
              pos: ``,
              config: null,
              data: null,
              hideTimeout: null,
            }),
            (this.content = document.createElement(`div`)),
            (this.content.className = `psv-tooltip-content`),
            this.container.appendChild(this.content),
            (this.arrow = document.createElement(`div`)),
            (this.arrow.className = `psv-tooltip-arrow`),
            this.container.appendChild(this.arrow),
            this.container.addEventListener(`transitionend`, this),
            this.container.addEventListener(`touchdown`, (e) =>
              e.stopPropagation(),
            ),
            this.container.addEventListener(`mousedown`, (e) =>
              e.stopPropagation(),
            ),
            (this.container.style.top = `-1000px`),
            (this.container.style.left = `-1000px`),
            this.show(t));
        }
        handleEvent(e) {
          e.type === `transitionend` && this.__onTransitionEnd(e);
        }
        destroy() {
          (clearTimeout(this.state.hideTimeout),
            delete this.state.data,
            super.destroy());
        }
        toggle() {
          throw new C(`Tooltip cannot be toggled`);
        }
        show(e) {
          if (this.state.state !== 0)
            throw new C(`Initialized tooltip cannot be re-initialized`);
          (e.className && Te(this.container, e.className),
            e.style && Object.assign(this.container.style, e.style),
            (this.state.state = 3),
            this.update(e.content, e),
            (this.state.data = e.data),
            (this.state.state = 1),
            this.viewer.dispatchEvent(new Pn(this, this.state.data)),
            this.__waitImages());
        }
        update(e, t) {
          this.content.innerHTML = e;
          let n = this.container.getBoundingClientRect();
          ((this.state.width = n.right - n.left),
            (this.state.height = n.bottom - n.top),
            (this.state.arrow = parseInt(
              d(this.arrow, `border-top-width`),
              10,
            )),
            (this.state.border = parseInt(
              d(this.container, `border-top-left-radius`),
              10,
            )),
            this.move(t ?? this.state.config),
            this.__waitImages());
        }
        move(e) {
          if (this.state.state !== 1 && this.state.state !== 3)
            throw new C(`Uninitialized tooltip cannot be moved`);
          ((e.box = e.box ?? this.state.config?.box ?? { width: 0, height: 0 }),
            (this.state.config = e));
          let t = this.container,
            n = this.arrow,
            r = {
              posClass: Ze(e.position, { allowCenter: !1, cssOrder: !1 }) || [
                `top`,
                `center`,
              ],
              width: this.state.width,
              height: this.state.height,
              top: 0,
              left: 0,
              arrowTop: 0,
              arrowLeft: 0,
            };
          this.__computeTooltipPosition(r, e);
          let i = null,
            a = null;
          if (
            (r.top < 0
              ? (i = `bottom`)
              : r.top + r.height > this.viewer.state.size.height && (i = `top`),
            r.left < 0
              ? (a = `right`)
              : r.left + r.width > this.viewer.state.size.width && (a = `left`),
            a || i)
          ) {
            let t = Qe(r.posClass);
            (i && (r.posClass[+!t] = i),
              a && (r.posClass[+!!t] = a),
              this.__computeTooltipPosition(r, e));
          }
          ((t.style.top = r.top + `px`),
            (t.style.left = r.left + `px`),
            (n.style.top = r.arrowTop + `px`),
            (n.style.left = r.arrowLeft + `px`));
          let o = r.posClass.join(`-`);
          o !== this.state.pos &&
            (t.classList.remove(`psv-tooltip--${this.state.pos}`),
            (this.state.pos = o),
            t.classList.add(`psv-tooltip--${this.state.pos}`));
        }
        hide() {
          (this.container.classList.remove(`psv-tooltip--visible`),
            (this.state.state = 2),
            this.viewer.dispatchEvent(new pn(this.state.data)));
          let e = parseFloat(d(this.container, `transition-duration`));
          this.state.hideTimeout = setTimeout(() => {
            this.destroy();
          }, e * 2);
        }
        __onTransitionEnd(e) {
          if (e.propertyName === `transform`)
            switch (this.state.state) {
              case 1:
                (this.container.classList.add(`psv-tooltip--visible`),
                  (this.state.state = 3));
                break;
              case 2:
                ((this.state.state = 0), this.destroy());
            }
        }
        __computeTooltipPosition(e, t) {
          let n = this.state.arrow,
            r = t.top,
            i = e.height,
            a = t.left,
            o = e.width,
            s = n + this.state.border,
            c = t.box.width / 2 + n * 2,
            l = t.box.height / 2 + n * 2;
          switch (e.posClass.join(`-`)) {
            case `top-left`:
              ((e.top = r - l - i),
                (e.left = a + s - o),
                (e.arrowTop = i),
                (e.arrowLeft = o - s - n));
              break;
            case `top-center`:
              ((e.top = r - l - i),
                (e.left = a - o / 2),
                (e.arrowTop = i),
                (e.arrowLeft = o / 2 - n));
              break;
            case `top-right`:
              ((e.top = r - l - i),
                (e.left = a - s),
                (e.arrowTop = i),
                (e.arrowLeft = n));
              break;
            case `bottom-left`:
              ((e.top = r + l),
                (e.left = a + s - o),
                (e.arrowTop = -n * 2),
                (e.arrowLeft = o - s - n));
              break;
            case `bottom-center`:
              ((e.top = r + l),
                (e.left = a - o / 2),
                (e.arrowTop = -n * 2),
                (e.arrowLeft = o / 2 - n));
              break;
            case `bottom-right`:
              ((e.top = r + l),
                (e.left = a - s),
                (e.arrowTop = -n * 2),
                (e.arrowLeft = n));
              break;
            case `left-top`:
              ((e.top = r + s - i),
                (e.left = a - c - o),
                (e.arrowTop = i - s - n),
                (e.arrowLeft = o));
              break;
            case `center-left`:
              ((e.top = r - i / 2),
                (e.left = a - c - o),
                (e.arrowTop = i / 2 - n),
                (e.arrowLeft = o));
              break;
            case `left-bottom`:
              ((e.top = r - s),
                (e.left = a - c - o),
                (e.arrowTop = n),
                (e.arrowLeft = o));
              break;
            case `right-top`:
              ((e.top = r + s - i),
                (e.left = a + c),
                (e.arrowTop = i - s - n),
                (e.arrowLeft = -n * 2));
              break;
            case `center-right`:
              ((e.top = r - i / 2),
                (e.left = a + c),
                (e.arrowTop = i / 2 - n),
                (e.arrowLeft = -n * 2));
              break;
            case `right-bottom`:
              ((e.top = r - s),
                (e.left = a + c),
                (e.arrowTop = n),
                (e.arrowLeft = -n * 2));
          }
        }
        __waitImages() {
          let e = this.content.querySelectorAll(`img`);
          if (e.length > 0) {
            let t = [];
            (e.forEach((e) => {
              e.complete ||
                t.push(
                  new Promise((t) => {
                    ((e.onload = t), (e.onerror = t));
                  }),
                );
            }),
              t.length &&
                Promise.all(t).then(() => {
                  if (this.state.state === 1 || this.state.state === 3) {
                    let e = this.container.getBoundingClientRect();
                    ((this.state.width = e.right - e.left),
                      (this.state.height = e.bottom - e.top),
                      this.move(this.state.config));
                  }
                }));
          }
        }
      }),
      (Dr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="15 15 70 70"><path fill="currentColor" d="M50,16.2c-18.6,0-33.8,15.1-33.8,33.8S31.4,83.7,50,83.7S83.8,68.6,83.8,50S68.6,16.2,50,16.2z M50,80.2c-16.7,0-30.2-13.6-30.2-30.2S33.3,19.7,50,19.7S80.3,33.3,80.3,50S66.7,80.2,50,80.2z"/><rect fill="currentColor" x="48" y="31.7" width="4" height="28"/><rect fill="currentColor" x="48" y="63.2" width="4" height="5"/><!--Created by Shastry from the Noun Project--></svg>
`),
      (Z = class {
        constructor(e) {
          ((this.viewer = e), (this.config = e.config), (this.state = e.state));
        }
        destroy() {}
      }),
      (Q = new r()),
      (Or = new l(0, 0, 0, `ZXY`)),
      (kr = class extends Z {
        constructor(e) {
          super(e);
        }
        fovToZoomLevel(e) {
          let t = Math.round(
            ((e - this.config.minFov) /
              (this.config.maxFov - this.config.minFov)) *
              100,
          );
          return i.clamp(t - 2 * (t - 50), 0, 100);
        }
        zoomLevelToFov(e) {
          return (
            this.config.maxFov +
            (e / 100) * (this.config.minFov - this.config.maxFov)
          );
        }
        vFovToHFov(e) {
          return i.radToDeg(
            2 * Math.atan(Math.tan(i.degToRad(e) / 2) * this.state.aspect),
          );
        }
        hFovToVFov(e) {
          return i.radToDeg(
            2 * Math.atan(Math.tan(i.degToRad(e) / 2) / this.state.aspect),
          );
        }
        getAnimationProperties(e, t, n) {
          let r = !f(t),
            i = !f(n),
            a = {},
            o = null;
          if (r) {
            let n = this.viewer.getPosition(),
              r = be(n.yaw, t.yaw);
            ((a.yaw = { start: n.yaw, end: n.yaw + r }),
              (a.pitch = { start: n.pitch, end: t.pitch }),
              (o = et(e, xe(n, t))));
          }
          if (i) {
            let t = this.viewer.getZoomLevel(),
              r = Math.abs(n - t);
            ((a.zoom = { start: t, end: n }),
              o === null && (o = et(e, ((Math.PI / 4) * r) / 100)));
          }
          return (
            (o =
              o === null ? (typeof e == `number` ? e : Dt) : Math.max(Dt, o)),
            { duration: o, properties: a }
          );
        }
        getTransitionOptions(e) {
          let t,
            n = this.config.defaultTransition ?? J.defaultTransition;
          return (
            (t =
              e.transition === !1 || e.transition === null
                ? null
                : e.transition === !0
                  ? { ...n }
                  : typeof e.transition == `object`
                    ? { ...n, ...e.transition }
                    : this.config.defaultTransition),
            t
          );
        }
        textureCoordsToSphericalCoords(e) {
          if (!this.state.textureData?.panoData)
            throw new C(
              `Current adapter does not support texture coordinates or no texture has been loaded`,
            );
          let t = this.viewer.adapter.textureCoordsToSphericalCoords(
            e,
            this.state.textureData.panoData,
          );
          return !Or.equals(this.viewer.renderer.panoramaPose) ||
            !Or.equals(this.viewer.renderer.sphereCorrection)
            ? (this.sphericalCoordsToVector3(t, Q),
              Q.applyEuler(this.viewer.renderer.panoramaPose),
              Q.applyEuler(this.viewer.renderer.sphereCorrection),
              this.vector3ToSphericalCoords(Q))
            : t;
        }
        sphericalCoordsToTextureCoords(e) {
          if (!this.state.textureData?.panoData)
            throw new C(
              `Current adapter does not support texture coordinates or no texture has been loaded`,
            );
          return (
            (!Or.equals(this.viewer.renderer.panoramaPose) ||
              !Or.equals(this.viewer.renderer.sphereCorrection)) &&
              (this.sphericalCoordsToVector3(e, Q),
              nt(Q, this.viewer.renderer.sphereCorrection),
              nt(Q, this.viewer.renderer.panoramaPose),
              (e = this.vector3ToSphericalCoords(Q))),
            this.viewer.adapter.sphericalCoordsToTextureCoords(
              e,
              this.state.textureData.panoData,
            )
          );
        }
        sphericalCoordsToVector3(e, t, n = _) {
          return (
            (t ||= new r()),
            (t.x = n * -Math.cos(e.pitch) * Math.sin(e.yaw)),
            (t.y = n * Math.sin(e.pitch)),
            (t.z = n * Math.cos(e.pitch) * Math.cos(e.yaw)),
            t
          );
        }
        vector3ToSphericalCoords(e) {
          let t = Math.acos(e.y / Math.sqrt(e.x * e.x + e.y * e.y + e.z * e.z)),
            n = Math.atan2(e.x, e.z);
          return { yaw: n < 0 ? -n : Math.PI * 2 - n, pitch: Math.PI / 2 - t };
        }
        viewerCoordsToVector3(e) {
          let t = this.viewer.renderer
            .getIntersections(e)
            .filter((e) => e.object.userData[v]);
          return t.length ? t[0].point : null;
        }
        viewerCoordsToSphericalCoords(e) {
          let t = this.viewerCoordsToVector3(e);
          return t ? this.vector3ToSphericalCoords(t) : null;
        }
        vector3ToViewerCoords(e) {
          let t = e.clone();
          return (
            t.project(this.viewer.renderer.camera),
            {
              x: Math.round(((t.x + 1) / 2) * this.state.size.width),
              y: Math.round(((1 - t.y) / 2) * this.state.size.height),
            }
          );
        }
        sphericalCoordsToViewerCoords(e) {
          return (
            this.sphericalCoordsToVector3(e, Q),
            this.vector3ToViewerCoords(Q)
          );
        }
        isPointVisible(e) {
          let t, n;
          if (e instanceof r) ((t = e), (n = this.vector3ToViewerCoords(e)));
          else if (Ye(e))
            ((t = this.sphericalCoordsToVector3(e, Q)),
              (n = this.vector3ToViewerCoords(t)));
          else return !1;
          return (
            t.dot(this.viewer.state.direction) > 0 &&
            n.x >= 0 &&
            n.x <= this.viewer.state.size.width &&
            n.y >= 0 &&
            n.y <= this.viewer.state.size.height
          );
        }
        cleanPosition(e) {
          if (`yaw` in e || `pitch` in e) {
            if (!(`yaw` in e) || !(`pitch` in e))
              throw new C(`Position is missing 'yaw' or 'pitch'`);
            return { yaw: g(e.yaw), pitch: g(e.pitch, !0) };
          }
          return this.textureCoordsToSphericalCoords(e);
        }
        cleanSphereCorrection(e) {
          return {
            pan: g(e?.pan || 0),
            tilt: g(e?.tilt || 0, !0),
            roll: g(e?.roll || 0, !0, !1),
          };
        }
        cleanPanoramaPose(e) {
          return {
            pan: i.degToRad(e?.poseHeading || 0),
            tilt: i.degToRad(e?.posePitch || 0),
            roll: i.degToRad(e?.poseRoll || 0),
          };
        }
        cleanPanoramaOptions(e, t) {
          return t?.isEquirectangular
            ? (f(e.zoom) &&
                !f(t.initialFov) &&
                (e = {
                  ...e,
                  zoom: this.fovToZoomLevel(this.hFovToVFov(t.initialFov)),
                }),
              f(e.position) &&
                !f(t.initialHeading) &&
                !f(t.initialPitch) &&
                (e = {
                  ...e,
                  position: {
                    yaw: g(t.initialHeading),
                    pitch: g(t.initialPitch, !0),
                  },
                }),
              e)
            : e;
        }
      }),
      (Ar = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path fill="currentColor" d="M33.38 33.2a1.96 1.96 0 0 0 1.5-3.23 10.61 10.61 0 0 1 7.18-17.51c.7-.06 1.31-.49 1.61-1.12a13.02 13.02 0 0 1 11.74-7.43c7.14 0 12.96 5.8 12.96 12.9 0 3.07-1.1 6.05-3.1 8.38-.7.82-.61 2.05.21 2.76.83.7 2.07.6 2.78-.22a16.77 16.77 0 0 0 4.04-10.91C72.3 7.54 64.72 0 55.4 0a16.98 16.98 0 0 0-14.79 8.7 14.6 14.6 0 0 0-12.23 14.36c0 3.46 1.25 6.82 3.5 9.45.4.45.94.69 1.5.69m45.74 43.55a22.13 22.13 0 0 1-5.23 12.4c-4 4.55-9.53 6.86-16.42 6.86-12.6 0-20.1-10.8-20.17-10.91a1.82 1.82 0 0 0-.08-.1c-5.3-6.83-14.55-23.82-17.27-28.87-.05-.1 0-.21.02-.23a6.3 6.3 0 0 1 8.24 1.85l9.38 12.59a1.97 1.97 0 0 0 3.54-1.17V25.34a4 4 0 0 1 1.19-2.87 3.32 3.32 0 0 1 2.4-.95c1.88.05 3.4 1.82 3.4 3.94v24.32a1.96 1.96 0 0 0 3.93 0v-33.1a3.5 3.5 0 0 1 7 0v35.39a1.96 1.96 0 0 0 3.93 0v-.44c.05-2.05 1.6-3.7 3.49-3.7 1.93 0 3.5 1.7 3.5 3.82v5.63c0 .24.04.48.13.71l.1.26a1.97 1.97 0 0 0 3.76-.37c.33-1.78 1.77-3.07 3.43-3.07 1.9 0 3.45 1.67 3.5 3.74l-1.77 18.1zM77.39 51c-1.25 0-2.45.32-3.5.9v-.15c0-4.27-3.33-7.74-7.42-7.74-1.26 0-2.45.33-3.5.9V16.69a7.42 7.42 0 0 0-14.85 0v1.86a7 7 0 0 0-3.28-.94 7.21 7.21 0 0 0-5.26 2.07 7.92 7.92 0 0 0-2.38 5.67v37.9l-5.83-7.82a10.2 10.2 0 0 0-13.35-2.92 4.1 4.1 0 0 0-1.53 5.48C20 64.52 28.74 80.45 34.07 87.34c.72 1.04 9.02 12.59 23.4 12.59 7.96 0 14.66-2.84 19.38-8.2a26.06 26.06 0 0 0 6.18-14.6l1.78-18.2v-.2c0-4.26-3.32-7.73-7.42-7.73z"/><!--Created by AomAm from the Noun Project--></svg>
`),
      (jr = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="10 17 79 79"><path fill="currentColor" d="M38.1 29.27c-.24 0-.44.2-.44.45v10.7a.45.45 0 00.9 0v-10.7c0-.25-.2-.45-.45-.45zm10.2 26.66a11.54 11.54 0 01-8.48-6.14.45.45 0 10-.8.41 12.45 12.45 0 009.22 6.62.45.45 0 00.07-.9zm24.55-13.08a23.04 23.04 0 00-22.56-23v7.07l-.01.05a2.83 2.83 0 012.39 2.78v14.03l.09-.02h8.84v-9.22a.45.45 0 11.9 0v9.22h10.35v-.9zm0 27.33V44.66H62.5c-.02 2.01-.52 4-1.47 5.76a.45.45 0 01-.61.18.45.45 0 01-.19-.61 11.54 11.54 0 001.36-5.33h-8.83l-.1-.01a2.83 2.83 0 01-2.83 2.84h-.04-.04a2.83 2.83 0 01-2.83-2.83v-14.9a2.82 2.82 0 012.47-2.8v-7.11a23.04 23.04 0 00-22.57 23v.91h14.72V29.88a8.2 8.2 0 015.02-7.57c.22-.1.5.01.59.24.1.23-.01.5-.24.6a7.3 7.3 0 00-4.47 6.73v13.88h3.9a.45.45 0 110 .9h-3.9v.15a7.32 7.32 0 0011.23 6.17.45.45 0 01.49.76 8.22 8.22 0 01-12.62-6.93v-.15H26.82v25.52a23.04 23.04 0 0023.01 23.01 23.04 23.04 0 0023.02-23.01zm1.8-27.33v27.33A24.85 24.85 0 0149.84 95a24.85 24.85 0 01-24.82-24.82V42.85a24.85 24.85 0 0124.82-24.82 24.85 24.85 0 0124.83 24.82zM57.98 29.88v9.36a.45.45 0 11-.9 0v-9.36a7.28 7.28 0 00-3.4-6.17.45.45 0 01.49-.76 8.18 8.18 0 013.8 6.93z"/><!-- Created by Icon Island from the Noun Project --></svg>
`),
      (Mr = class e {
        constructor() {
          this.$ = e.IDLE;
        }
        is(...e) {
          return e.some((e) => this.$ & e);
        }
        set(e) {
          this.$ = e;
        }
        add(e) {
          this.$ |= e;
        }
        remove(e) {
          this.$ &= ~e;
        }
      }),
      (Mr.IDLE = 0),
      (Mr.CLICK = 1),
      (Mr.MOVING = 2),
      ($ = Mr),
      (Nr = class extends Z {
        constructor(e) {
          (super(e),
            (this.data = {
              startMouseX: 0,
              startMouseY: 0,
              mouseX: 0,
              mouseY: 0,
              pinchDist: 0,
              moveDelta: { yaw: 0, pitch: 0, zoom: 0 },
              accumulatorFactor: 0,
              ctrlKeyDown: !1,
              dblclickData: null,
              dblclickTimeout: null,
              longtouchTimeout: null,
              twofingersTimeout: null,
              ctrlZoomTimeout: null,
            }),
            (this.step = new $()),
            (this.keyHandler = new Wt()),
            (this.resizeObserver = new ResizeObserver(
              Re(() => this.viewer.autoSize(), 50),
            )),
            (this.moveThreshold = Ot * U.pixelRatio));
        }
        init() {
          (window.addEventListener(`keydown`, this, { passive: !1 }),
            window.addEventListener(`keyup`, this),
            this.viewer.container.addEventListener(`mousedown`, this),
            window.addEventListener(`mousemove`, this, { passive: !1 }),
            window.addEventListener(`mouseup`, this),
            this.viewer.container.addEventListener(`touchstart`, this, {
              passive: !1,
            }),
            window.addEventListener(`touchmove`, this, { passive: !1 }),
            window.addEventListener(`touchend`, this, { passive: !1 }),
            this.viewer.container.addEventListener(`wheel`, this, {
              passive: !1,
            }),
            document.addEventListener(`fullscreenchange`, this),
            this.resizeObserver.observe(this.viewer.container),
            this.viewer.addEventListener(D.type, this),
            this.viewer.addEventListener(B.type, this));
        }
        destroy() {
          (window.removeEventListener(`keydown`, this),
            window.removeEventListener(`keyup`, this),
            this.viewer.container.removeEventListener(`mousedown`, this),
            window.removeEventListener(`mousemove`, this),
            window.removeEventListener(`mouseup`, this),
            this.viewer.container.removeEventListener(`touchstart`, this),
            window.removeEventListener(`touchmove`, this),
            window.removeEventListener(`touchend`, this),
            this.viewer.container.removeEventListener(`wheel`, this),
            document.removeEventListener(`fullscreenchange`, this),
            this.resizeObserver.disconnect(),
            this.viewer.removeEventListener(D.type, this),
            this.viewer.removeEventListener(B.type, this),
            clearTimeout(this.data.dblclickTimeout),
            clearTimeout(this.data.longtouchTimeout),
            clearTimeout(this.data.twofingersTimeout),
            clearTimeout(this.data.ctrlZoomTimeout),
            super.destroy());
        }
        handleEvent(e) {
          switch (e.type) {
            case `keydown`:
              this.__onKeyDown(e);
              break;
            case `keyup`:
              this.__onKeyUp();
              break;
            case `mousemove`:
              this.__onMouseMove(e);
              break;
            case `mouseup`:
              this.__onMouseUp(e);
              break;
            case `touchmove`:
              this.__onTouchMove(e);
              break;
            case `touchend`:
              this.__onTouchEnd(e);
              break;
            case `fullscreenchange`:
              this.__onFullscreenChange();
              break;
            case D.type:
              this.__applyMoveDelta();
              break;
            case B.type:
              this.__clearMoveDelta();
          }
          if (!Ae(e, `.` + y))
            switch (e.type) {
              case `mousedown`:
                this.__onMouseDown(e);
                break;
              case `touchstart`:
                this.__onTouchStart(e);
                break;
              case `wheel`:
                this.__onMouseWheel(e);
            }
        }
        __onKeyDown(e) {
          if (
            (this.config.mousewheelCtrlKey &&
              ((this.data.ctrlKeyDown = e.key === x.Control),
              this.data.ctrlKeyDown &&
                (clearTimeout(this.data.ctrlZoomTimeout),
                this.viewer.overlay.hide(b.CTRL_ZOOM))),
            this.viewer.dispatchEvent(new M(e.key, e)) &&
              this.state.keyboardEnabled &&
              this.config.keyboardActions &&
              !this.keyHandler.pending)
          ) {
            for (let [t, n] of Object.entries(this.config.keyboardActions))
              if (Ie(e, t)) {
                if (typeof n == `function`) n(this.viewer, e);
                else {
                  switch (
                    (n !== `ZOOM_IN` &&
                      n !== `ZOOM_OUT` &&
                      this.viewer.stopAll(),
                    n)
                  ) {
                    case `ROTATE_UP`:
                      this.viewer.dynamics.position.roll({ pitch: !1 });
                      break;
                    case `ROTATE_DOWN`:
                      this.viewer.dynamics.position.roll({ pitch: !0 });
                      break;
                    case `ROTATE_RIGHT`:
                      this.viewer.dynamics.position.roll({ yaw: !1 });
                      break;
                    case `ROTATE_LEFT`:
                      this.viewer.dynamics.position.roll({ yaw: !0 });
                      break;
                    case `ZOOM_IN`:
                      this.viewer.dynamics.zoom.roll(!1);
                      break;
                    case `ZOOM_OUT`:
                      this.viewer.dynamics.zoom.roll(!0);
                  }
                  this.keyHandler.down(n);
                }
                e.preventDefault();
                return;
              }
          }
        }
        __onKeyUp() {
          ((this.data.ctrlKeyDown = !1),
            this.state.keyboardEnabled &&
              this.keyHandler.up((e) => {
                e === `ZOOM_IN` || e === `ZOOM_OUT`
                  ? this.viewer.dynamics.zoom.stop()
                  : (this.viewer.dynamics.position.stop(),
                    this.viewer.resetIdleTimer());
              }));
        }
        __onMouseDown(e) {
          (this.step.add($.CLICK),
            (this.data.startMouseX = e.clientX),
            (this.data.startMouseY = e.clientY),
            this.config.mousemove && e.preventDefault());
        }
        __onMouseUp(e) {
          this.step.is($.CLICK, $.MOVING) &&
            this.__stopMove(e.clientX, e.clientY, e, e.button === 2);
        }
        __onMouseMove(e) {
          (this.config.mousemove &&
            this.step.is($.CLICK, $.MOVING) &&
            (e.preventDefault(), this.__doMove(e.clientX, e.clientY)),
            this.__handleObjectsEvents(e));
        }
        __onTouchStart(e) {
          e.touches.length === 1
            ? (this.step.add($.CLICK),
              (this.data.startMouseX = e.touches[0].clientX),
              (this.data.startMouseY = e.touches[0].clientY),
              this.data.longtouchTimeout ||
                (this.data.longtouchTimeout = setTimeout(() => {
                  let t = e.touches[0];
                  (this.__stopMove(t.clientX, t.clientY, e, !0),
                    (this.data.longtouchTimeout = null));
                }, At)))
            : e.touches.length === 2 &&
              (this.step.set($.IDLE),
              this.__cancelLongTouch(),
              this.config.mousemove &&
                (this.__cancelTwoFingersOverlay(),
                this.__startMoveZoom(e),
                e.preventDefault()));
        }
        __onTouchEnd(e) {
          if ((this.__cancelLongTouch(), this.step.is($.CLICK, $.MOVING))) {
            if (
              (e.preventDefault(),
              this.__cancelTwoFingersOverlay(),
              e.touches.length === 1)
            )
              this.__stopMove(this.data.mouseX, this.data.mouseY);
            else if (e.touches.length === 0) {
              let t = e.changedTouches[0];
              this.__stopMove(t.clientX, t.clientY, e);
            }
          }
        }
        __onTouchMove(e) {
          if ((this.__cancelLongTouch(), this.config.mousemove)) {
            if (e.touches.length === 1) {
              if (this.config.touchmoveTwoFingers)
                this.step.is($.CLICK) &&
                  !this.data.twofingersTimeout &&
                  (this.data.twofingersTimeout = setTimeout(() => {
                    this.viewer.overlay.show({
                      id: b.TWO_FINGERS,
                      image: Ar,
                      title: this.config.lang.twoFingers,
                    });
                  }, jt));
              else if (this.step.is($.CLICK, $.MOVING)) {
                e.preventDefault();
                let t = e.touches[0];
                this.__doMove(t.clientX, t.clientY);
              }
            } else (this.__doMoveZoom(e), this.__cancelTwoFingersOverlay());
          }
        }
        __cancelLongTouch() {
          this.data.longtouchTimeout &&
            (clearTimeout(this.data.longtouchTimeout),
            (this.data.longtouchTimeout = null));
        }
        __cancelTwoFingersOverlay() {
          this.config.touchmoveTwoFingers &&
            (this.data.twofingersTimeout &&
              (clearTimeout(this.data.twofingersTimeout),
              (this.data.twofingersTimeout = null)),
            this.viewer.overlay.hide(b.TWO_FINGERS));
        }
        __onMouseWheel(e) {
          if (!this.config.mousewheel || !e.deltaY) return;
          if (this.config.mousewheelCtrlKey && !this.data.ctrlKeyDown) {
            (this.viewer.overlay.show({
              id: b.CTRL_ZOOM,
              image: jr,
              title: this.config.lang.ctrlZoom,
            }),
              clearTimeout(this.data.ctrlZoomTimeout),
              (this.data.ctrlZoomTimeout = setTimeout(
                () => this.viewer.overlay.hide(b.CTRL_ZOOM),
                Mt,
              )));
            return;
          }
          (e.preventDefault(), e.stopPropagation());
          let t = (e.deltaY / Math.abs(e.deltaY)) * 5 * this.config.zoomSpeed;
          t !== 0 && this.viewer.dynamics.zoom.step(-t, 5);
        }
        __onFullscreenChange() {
          let e = this.viewer.isFullscreenEnabled();
          (this.config.keyboard === `fullscreen` &&
            (e
              ? this.viewer.startKeyboardControl()
              : this.viewer.stopKeyboardControl()),
            this.viewer.dispatchEvent(new k(e)));
        }
        __resetMove() {
          (this.step.set($.IDLE),
            (this.data.mouseX = 0),
            (this.data.mouseY = 0),
            (this.data.startMouseX = 0),
            (this.data.startMouseY = 0));
        }
        __startMoveZoom(e) {
          (this.viewer.stopAll(), this.__resetMove());
          let t = Me(e);
          (this.step.set($.MOVING),
            (this.data.accumulatorFactor = this.config.moveInertia),
            ({
              distance: this.data.pinchDist,
              center: { x: this.data.mouseX, y: this.data.mouseY },
            } = t));
        }
        __stopMove(e, t, n, r = !1) {
          (this.step.is($.CLICK) &&
            !this.__moveThresholdReached(e, t) &&
            this.__doClick(e, t, n, r),
            this.config.moveInertia &&
              (this.data.accumulatorFactor = this.config.moveInertia ** 0.5),
            this.__resetMove(),
            this.viewer.resetIdleTimer());
        }
        __doClick(e, t, n, r = !1) {
          let i = this.viewer.container.getBoundingClientRect(),
            a = e - i.left,
            o = t - i.top,
            s = this.viewer.renderer.getIntersections({ x: a, y: o }),
            c = s.find((e) => e.object.userData[v]);
          if (c) {
            let i = this.viewer.dataHelper.vector3ToSphericalCoords(c.point),
              l = {
                rightclick: r,
                originalEvent: n,
                target: ke(n),
                clientX: e,
                clientY: t,
                viewerX: a,
                viewerY: o,
                yaw: i.yaw,
                pitch: i.pitch,
                objects: s.map((e) => e.object).filter((e) => !e.userData[v]),
              };
            try {
              let e = this.viewer.dataHelper.sphericalCoordsToTextureCoords(l);
              Object.assign(l, e);
            } catch {}
            this.data.dblclickTimeout
              ? (Math.abs(this.data.dblclickData.clientX - l.clientX) <
                  this.moveThreshold &&
                  Math.abs(this.data.dblclickData.clientY - l.clientY) <
                    this.moveThreshold &&
                  this.viewer.dispatchEvent(new on(this.data.dblclickData)),
                clearTimeout(this.data.dblclickTimeout),
                (this.data.dblclickTimeout = null),
                (this.data.dblclickData = null))
              : (this.viewer.dispatchEvent(new nn(l)),
                (this.data.dblclickData = Ve(l)),
                (this.data.dblclickTimeout = setTimeout(() => {
                  ((this.data.dblclickTimeout = null),
                    (this.data.dblclickData = null));
                }, kt)));
          }
        }
        __handleObjectsEvents(e) {
          if (
            !He(this.state.objectsObservers) &&
            e.composedPath().includes(this.viewer.container)
          ) {
            let t = je(this.viewer.container),
              n = { x: e.clientX - t.x, y: e.clientY - t.y },
              r = this.viewer.renderer.getIntersections(n),
              i = (t, r, i) => {
                this.viewer.dispatchEvent(new i(e, t, n, r));
              };
            for (let [e, t] of Object.entries(this.state.objectsObservers)) {
              let n = r.find((t) => t.object.userData[e]);
              n
                ? (t &&
                    n.object !== t &&
                    (i(t, e, Hn), (this.state.objectsObservers[e] = null)),
                  t
                    ? i(n.object, e, Wn)
                    : ((this.state.objectsObservers[e] = n.object),
                      i(n.object, e, Bn)))
                : t && (i(t, e, Hn), (this.state.objectsObservers[e] = null));
            }
          }
        }
        __doMove(e, t) {
          if (this.step.is($.CLICK) && this.__moveThresholdReached(e, t))
            (this.viewer.stopAll(),
              this.__resetMove(),
              this.step.set($.MOVING),
              (this.data.mouseX = e),
              (this.data.mouseY = t),
              (this.data.accumulatorFactor = this.config.moveInertia));
          else if (this.step.is($.MOVING)) {
            let n =
                (e - this.data.mouseX) * Math.cos(this.state.roll) -
                (t - this.data.mouseY) * Math.sin(this.state.roll),
              r =
                (t - this.data.mouseY) * Math.cos(this.state.roll) +
                (e - this.data.mouseX) * Math.sin(this.state.roll),
              a = {
                yaw:
                  this.config.moveSpeed *
                  (n / this.state.size.width) *
                  i.degToRad(this.state.hFov),
                pitch:
                  this.config.moveSpeed *
                  (r / this.state.size.height) *
                  i.degToRad(this.state.vFov),
              };
            ((this.data.moveDelta.yaw += a.yaw),
              (this.data.moveDelta.pitch += a.pitch),
              (this.data.mouseX = e),
              (this.data.mouseY = t));
          }
        }
        __moveThresholdReached(e, t) {
          return (
            Math.abs(e - this.data.startMouseX) >= this.moveThreshold ||
            Math.abs(t - this.data.startMouseY) >= this.moveThreshold
          );
        }
        __doMoveZoom(e) {
          if (this.step.is($.MOVING)) {
            e.preventDefault();
            let t = Me(e);
            (this.__doMove(t.center.x, t.center.y),
              (this.data.moveDelta.zoom +=
                this.config.zoomSpeed *
                ((t.distance - this.data.pinchDist) / U.pixelRatio)),
              (this.data.pinchDist = t.distance));
          }
        }
        __applyMoveDelta() {
          let e = 0.001;
          if (
            Math.abs(this.data.moveDelta.yaw) > 0 ||
            Math.abs(this.data.moveDelta.pitch) > 0
          ) {
            let t = this.viewer.getPosition();
            (this.viewer.rotate({
              yaw:
                t.yaw - this.data.moveDelta.yaw * (1 - this.config.moveInertia),
              pitch:
                t.pitch +
                this.data.moveDelta.pitch * (1 - this.config.moveInertia),
            }),
              (this.data.moveDelta.yaw *= this.data.accumulatorFactor),
              (this.data.moveDelta.pitch *= this.data.accumulatorFactor),
              Math.abs(this.data.moveDelta.yaw) <= e &&
                (this.data.moveDelta.yaw = 0),
              Math.abs(this.data.moveDelta.pitch) <= e &&
                (this.data.moveDelta.pitch = 0));
          }
          if (Math.abs(this.data.moveDelta.zoom) > 0) {
            let t = this.viewer.getZoomLevel();
            (this.viewer.zoom(
              t + this.data.moveDelta.zoom * (1 - this.config.moveInertia),
            ),
              (this.data.moveDelta.zoom *= this.config.moveInertia),
              Math.abs(this.data.moveDelta.zoom) <= e &&
                (this.data.moveDelta.zoom = 0));
          }
        }
        __clearMoveDelta() {
          ((this.data.moveDelta.yaw = 0),
            (this.data.moveDelta.pitch = 0),
            (this.data.moveDelta.zoom = 0));
        }
      }),
      (oe.enabled = !1),
      (Pr = new ie()),
      (Fr = new le()),
      (Ir = new ne()),
      (Lr = class extends Z {
        constructor(e) {
          (super(e),
            (this.frustumNeedsUpdate = !0),
            (this.renderer = new me(this.config.rendererParameters)),
            this.renderer.setPixelRatio(U.pixelRatio),
            (this.renderer.outputColorSpace = a),
            (this.renderer.toneMapping = 1),
            (this.renderer.domElement.className = `psv-canvas`),
            (this.renderer.domElement.style.background =
              this.config.canvasBackground),
            (this.scene = new ae()),
            (this.camera = new te(50, 16 / 9, 0.1, 2 * _)),
            (this.camera.matrixAutoUpdate = !1));
          let n = new u(
            new ue(_).scale(-1, 1, 1),
            new t({
              opacity: 0,
              transparent: !0,
              depthTest: !1,
              depthWrite: !1,
            }),
          );
          ((n.userData = { [v]: !0 }),
            this.scene.add(n),
            (this.raycaster = new c()),
            (this.frustum = new ee()),
            (this.container = document.createElement(`div`)),
            (this.container.className = `psv-canvas-container`),
            this.container.appendChild(this.renderer.domElement),
            this.viewer.container.appendChild(this.container),
            this.container.addEventListener(`contextmenu`, (e) =>
              e.preventDefault(),
            ),
            this.viewer.addEventListener(z.type, this),
            this.viewer.addEventListener(V.type, this),
            this.viewer.addEventListener(P.type, this),
            this.viewer.addEventListener(F.type, this),
            this.viewer.addEventListener(O.type, this),
            this.hide());
        }
        get panoramaPose() {
          return this.mesh.rotation;
        }
        get sphereCorrection() {
          return this.meshContainer.rotation;
        }
        init() {
          (this.show(),
            this.renderer.setAnimationLoop((e) => this.__renderLoop(e)));
        }
        destroy() {
          (this.renderer.setAnimationLoop(null),
            this.cleanScene(this.scene),
            this.renderer.dispose(),
            this.viewer.container.removeChild(this.container),
            this.viewer.removeEventListener(z.type, this),
            this.viewer.removeEventListener(V.type, this),
            this.viewer.removeEventListener(P.type, this),
            this.viewer.removeEventListener(F.type, this),
            this.viewer.removeEventListener(O.type, this),
            super.destroy());
        }
        handleEvent(e) {
          switch (e.type) {
            case z.type:
              this.__onSizeUpdated();
              break;
            case V.type:
              this.__onZoomUpdated();
              break;
            case P.type:
              this.__onPositionUpdated();
              break;
            case F.type:
              this.__onPositionUpdated();
              break;
            case O.type:
              (e.containsOptions(`fisheye`) && this.__onPositionUpdated(),
                e.containsOptions(`canvasBackground`) &&
                  (this.renderer.domElement.style.background =
                    this.config.canvasBackground));
          }
        }
        hide() {
          this.container.style.opacity = `0`;
        }
        show() {
          this.container.style.opacity = `1`;
        }
        setCustomRenderer(e) {
          ((this.customRenderer = e ? e(this.renderer) : null),
            this.viewer.needsUpdate());
        }
        __onSizeUpdated() {
          (this.renderer.setSize(this.state.size.width, this.state.size.height),
            (this.camera.aspect = this.state.aspect),
            this.camera.updateProjectionMatrix(),
            this.viewer.needsUpdate(),
            (this.frustumNeedsUpdate = !0));
        }
        __onZoomUpdated() {
          ((this.camera.fov = this.state.vFov),
            this.camera.updateProjectionMatrix(),
            this.viewer.needsUpdate(),
            (this.frustumNeedsUpdate = !0));
        }
        __onPositionUpdated() {
          (this.camera.position.set(0, 0, 0),
            this.camera.lookAt(this.state.direction),
            this.config.fisheye &&
              this.camera.position
                .copy(this.state.direction)
                .multiplyScalar(this.config.fisheye / 2)
                .negate(),
            this.camera.rotateZ(-this.state.roll),
            this.camera.updateMatrix(),
            this.camera.updateMatrixWorld(),
            this.viewer.needsUpdate(),
            (this.frustumNeedsUpdate = !0));
        }
        __renderLoop(e) {
          let t = this.timestamp ? e - this.timestamp : 0;
          ((this.timestamp = e),
            this.viewer.dispatchEvent(new D(e, t)),
            this.viewer.dynamics.update(t),
            (this.state.needsUpdate || this.state.continuousUpdateCount > 0) &&
              ((this.state.needsUpdate = !1),
              (this.customRenderer || this.renderer).render(
                this.scene,
                this.camera,
              ),
              this.viewer.dispatchEvent(new On())));
        }
        setTexture(e) {
          (this.meshContainer ||
            ((this.meshContainer = new re()),
            this.scene.add(this.meshContainer)),
            this.state.textureData &&
              this.viewer.adapter.disposeTexture(this.state.textureData),
            this.mesh &&
              (this.meshContainer.remove(this.mesh),
              this.viewer.adapter.disposeMesh(this.mesh)),
            (this.mesh = this.viewer.adapter.createMesh(e.panoData)),
            this.viewer.adapter.setTexture(this.mesh, e, !1),
            this.meshContainer.add(this.mesh),
            (this.state.textureData = e),
            this.viewer.needsUpdate());
        }
        setPanoramaPose(e, t = this.mesh) {
          let n = this.viewer.dataHelper.cleanPanoramaPose(e);
          t.rotation.set(-n.tilt, n.pan, n.roll, `YXZ`);
        }
        setSphereCorrection(e, t = this.meshContainer) {
          let n = this.viewer.dataHelper.cleanSphereCorrection(e);
          t.rotation.set(n.tilt, n.pan, n.roll, `YXZ`);
        }
        transition(e, t, n) {
          let a = n.effect === `fade` || n.rotation,
            o = !f(t.position),
            s = !f(t.zoom),
            c = new Zt(
              o ? this.viewer.dataHelper.cleanPosition(t.position) : void 0,
              t.zoom,
            );
          this.viewer.dispatchEvent(c);
          let l = new re(),
            u = this.viewer.adapter.createMesh(e.panoData);
          if (
            (this.viewer.adapter.setTexture(u, e, !0),
            this.viewer.adapter.setTextureOpacity(u, 0),
            this.setPanoramaPose(e.panoData, u),
            this.setSphereCorrection(t.sphereCorrection, l),
            o && !n.rotation)
          ) {
            let e = this.viewer.getPosition(),
              t = new r(0, 1, 0);
            l.rotateOnWorldAxis(t, c.position.yaw - e.yaw);
            let n = new r(0, 1, 0)
              .cross(this.camera.getWorldDirection(new r()))
              .normalize();
            l.rotateOnWorldAxis(n, c.position.pitch - e.pitch);
          }
          (l.add(u),
            this.scene.add(l),
            this.renderer.setRenderTarget(new ce()),
            this.renderer.render(this.scene, this.camera),
            this.renderer.setRenderTarget(null));
          let { duration: ee, properties: te } =
              this.viewer.dataHelper.getAnimationProperties(
                n.speed,
                n.rotation ? c.position : null,
                a ? c.zoomLevel : null,
              ),
            ne = new Ht({
              properties: { ...te, opacity: { start: 0, end: 1 } },
              duration: ee,
              easing: `inOutCubic`,
              onTick: (e) => {
                switch (n.effect) {
                  case `fade`:
                    this.viewer.adapter.setTextureOpacity(u, e.opacity);
                    break;
                  case `black`:
                  case `white`:
                    e.opacity < 0.5
                      ? (this.renderer.toneMappingExposure =
                          n.effect === `black`
                            ? i.mapLinear(e.opacity, 0, 0.5, 1, 0)
                            : i.mapLinear(e.opacity, 0, 0.5, 1, 5))
                      : ((this.renderer.toneMappingExposure =
                          n.effect === `black`
                            ? i.mapLinear(e.opacity, 0.5, 1, 0, 1)
                            : i.mapLinear(e.opacity, 0.5, 1, 5, 1)),
                        (this.mesh.visible = !1),
                        this.viewer.adapter.setTextureOpacity(u, 1),
                        s &&
                          !a &&
                          this.viewer.dynamics.zoom.setValue(c.zoomLevel));
                }
                (o &&
                  n.rotation &&
                  this.viewer.dynamics.position.setValue({
                    yaw: e.yaw,
                    pitch: e.pitch,
                  }),
                  s && a && this.viewer.dynamics.zoom.setValue(e.zoom),
                  this.viewer.needsUpdate());
              },
            });
          return (
            ne.then((r) => {
              (l.remove(u),
                this.scene.remove(l),
                r
                  ? (this.viewer.adapter.disposeTexture(this.state.textureData),
                    this.meshContainer.remove(this.mesh),
                    this.viewer.adapter.disposeMesh(this.mesh),
                    (this.mesh = u),
                    this.meshContainer.add(u),
                    (this.state.textureData = e),
                    this.setPanoramaPose(e.panoData),
                    this.setSphereCorrection(t.sphereCorrection),
                    o && !n.rotation && this.viewer.rotate(t.position))
                  : (this.viewer.adapter.disposeTexture(e),
                    this.viewer.adapter.disposeMesh(u)));
            }),
            ne
          );
        }
        getIntersections(e) {
          ((Pr.x = (2 * e.x) / this.state.size.width - 1),
            (Pr.y = (-2 * e.y) / this.state.size.height + 1),
            this.raycaster.setFromCamera(Pr, this.camera));
          let t = this.raycaster
            .intersectObjects(this.scene.children, !0)
            .filter((e) => e.object.visible)
            .filter((e) => e.object.isMesh && !!e.object.userData);
          return (
            this.customRenderer?.getIntersections &&
              t.push(
                ...this.customRenderer.getIntersections(this.raycaster, Pr),
              ),
            t
          );
        }
        isObjectVisible(e) {
          if (!e) return !1;
          if (
            ((this.frustumNeedsUpdate &&=
              (Fr.multiplyMatrices(
                this.camera.projectionMatrix,
                this.camera.matrixWorldInverse,
              ),
              this.frustum.setFromProjectionMatrix(Fr),
              !1)),
            e.isVector3)
          )
            return this.frustum.containsPoint(e);
          if (e.isMesh && e.geometry) {
            let t = e;
            return (
              t.geometry.boundingBox || t.geometry.computeBoundingBox(),
              Ir.copy(t.geometry.boundingBox).applyMatrix4(t.matrixWorld),
              this.frustum.intersectsBox(Ir)
            );
          }
          return e.isObject3D ? this.frustum.intersectsObject(e) : !1;
        }
        addObject(e) {
          this.scene.add(e);
        }
        removeObject(e) {
          this.scene.remove(e);
        }
        cleanScene(e) {
          let t = (e) => {
            (e.map?.dispose(),
              e.uniforms &&
                Object.values(e.uniforms).forEach((e) => {
                  e.value?.dispose?.();
                }),
              e.dispose());
          };
          e.traverse((n) => {
            (n.geometry?.dispose(),
              n.material &&
                (Array.isArray(n.material)
                  ? n.material.forEach((e) => {
                      t(e);
                    })
                  : t(n.material)),
              n instanceof ae || n.dispose?.(),
              n !== e && this.cleanScene(n));
          });
        }
      }),
      (Rr = class extends se {
        constructor() {
          (super(...arguments),
            (this._abortController = new AbortController()));
        }
        abort() {
          return (
            this._abortController.abort(),
            (this._abortController = new AbortController()),
            this
          );
        }
        load(e, t, n, r) {
          let i = this._abortController.signal,
            a = super.load(
              e,
              (e) => {
                (s(), t(e));
              },
              n,
              (e) => {
                if ((s(), i.aborted)) {
                  let e = Error();
                  ((e.name = `AbortError`),
                    (e.message = `The operation was aborted.`),
                    r(e));
                } else r(e);
              },
            );
          function o() {
            a.src = ``;
          }
          function s() {
            i.removeEventListener(`abort`, o, !1);
          }
          return (i.addEventListener(`abort`, o, !1), a);
        }
      }),
      (zr = class extends Z {
        constructor(e) {
          (super(e),
            (this.fileLoader = new fe()),
            this.fileLoader.setResponseType(`blob`),
            (this.imageLoader = new Rr()));
        }
        destroy() {
          (this.abortLoading(), super.destroy());
        }
        abortLoading() {
          (this.fileLoader.abort?.(), this.imageLoader.abort());
        }
        loadFile(e, t, n) {
          let r = X.get(e, n);
          if (r) {
            if (r instanceof Blob) return (t?.(100), Promise.resolve(r));
            X.remove(e, n);
          }
          (this.config.requestHeaders &&
            this.fileLoader.setRequestHeader(this.config.requestHeaders(e)),
            this.fileLoader.setWithCredentials(this.config.withCredentials(e)));
          let i = 0;
          return (
            t?.(i),
            this.fileLoader
              .loadAsync(e, (e) => {
                if (e.lengthComputable) {
                  let n = (e.loaded / e.total) * 100;
                  n > i && ((i = n), t?.(i));
                }
              })
              .then((r) => ((i = 100), t?.(i), X.add(e, n, r), r))
          );
        }
        loadImage(e, t, n) {
          let r = X.get(e, n);
          return r
            ? (t?.(100),
              r instanceof Blob ? this.blobToImage(r) : Promise.resolve(r))
            : !t && !this.config.requestHeaders
              ? (this.imageLoader.setWithCredentials(
                  this.config.withCredentials(e),
                ),
                this.imageLoader.loadAsync(e).then((t) => (X.add(e, n, t), t)))
              : this.loadFile(e, t, n).then((e) => this.blobToImage(e));
        }
        blobToImage(e) {
          return new Promise((t, n) => {
            let r = document.createElement(`img`);
            ((r.onload = () => {
              (URL.revokeObjectURL(r.src), t(r));
            }),
              (r.onerror = n),
              (r.src = URL.createObjectURL(e)));
          });
        }
        preloadPanorama(e) {
          return this.viewer.adapter.supportsPreload(e)
            ? this.viewer.adapter.loadTexture(e, !1)
            : Promise.reject(new C(`Current adapter does not support preload`));
        }
        dispatchProgress(e) {
          (this.viewer.loader.setProgress(e),
            this.viewer.dispatchEvent(new gn(Math.round(e))));
        }
      }),
      (Br = class extends Z {
        constructor(e) {
          (super(e),
            (this.zoom = new T(
              (e) => {
                ((this.viewer.state.vFov =
                  this.viewer.dataHelper.zoomLevelToFov(e)),
                  (this.viewer.state.hFov = this.viewer.dataHelper.vFovToHFov(
                    this.viewer.state.vFov,
                  )),
                  this.viewer.dispatchEvent(new V(e)));
              },
              {
                defaultValue: this.viewer.config.defaultZoomLvl,
                min: 0,
                max: 100,
                wrap: !1,
              },
            )),
            (this.position = new Ut(
              (e) => {
                (this.viewer.dataHelper.sphericalCoordsToVector3(
                  e,
                  this.viewer.state.direction,
                ),
                  this.viewer.dispatchEvent(new P(e)));
              },
              {
                yaw: new T(null, {
                  defaultValue: this.config.defaultYaw,
                  min: 0,
                  max: 2 * Math.PI,
                  wrap: !0,
                }),
                pitch: new T(null, {
                  defaultValue: this.config.defaultPitch,
                  min: -Math.PI / 2,
                  max: Math.PI / 2,
                  wrap: !1,
                }),
              },
            )),
            (this.roll = new T(
              (e) => {
                ((this.viewer.state.roll = e),
                  this.viewer.dispatchEvent(new F(e)));
              },
              { defaultValue: 0, min: -Math.PI, max: Math.PI, wrap: !1 },
            )),
            this.updateSpeeds());
        }
        updateSpeeds() {
          (this.zoom.setSpeed(this.config.zoomSpeed * 50),
            this.position.setSpeed(i.degToRad(this.config.moveSpeed * 50)),
            this.roll.setSpeed(i.degToRad(this.config.moveSpeed * 50)));
        }
        update(e) {
          (this.zoom.update(e), this.position.update(e), this.roll.update(e));
        }
      }),
      (Vr = class {
        constructor() {
          ((this.ready = !1),
            (this.needsUpdate = !1),
            (this.continuousUpdateCount = 0),
            (this.keyboardEnabled = !1),
            (this.direction = new r(0, 0, _)),
            (this.roll = 0),
            (this.vFov = 60),
            (this.hFov = 60),
            (this.aspect = 1),
            (this.animation = null),
            (this.transitionAnimation = null),
            (this.loadingPromise = null),
            (this.idleTime = -1),
            (this.objectsObservers = {}),
            (this.size = { width: 0, height: 0 }));
        }
      }),
      (Hr = class extends Yt {
        constructor(e) {
          if (
            (super(),
            (this.plugins = {}),
            (this.children = []),
            (this.parent = Ce(e.container)),
            !this.parent)
          )
            throw new C(`"container" element not found.`);
          ((this.parent[v] = this),
            (this.container = document.createElement(`div`)),
            this.container.classList.add(`psv-container`),
            this.parent.appendChild(this.container),
            ot(this.parent),
            it(this.container, `core`),
            (this.state = new Vr()),
            (this.config = gr(e)),
            this.__setSize(this.config.size),
            (this.overlay = new Sr(this)));
          try {
            U.load();
          } catch (e) {
            (console.error(e), this.showError(this.config.lang.webglError));
            return;
          }
          (X.init(),
            (this.adapter = new this.config.adapter[0](
              this,
              this.config.adapter[1],
            )),
            (this.renderer = new Lr(this)),
            (this.textureLoader = new zr(this)),
            (this.eventsHandler = new Nr(this)),
            (this.dataHelper = new kr(this)),
            (this.dynamics = new Br(this)),
            this.adapter.init?.(),
            (this.loader = new br(this)),
            (this.navbar = new yr(this)),
            (this.panel = new Tr(this)),
            (this.notification = new xr(this)),
            this.autoSize(),
            this.setCursor(null),
            Ge(U.isTouchEnabled, (e) => {
              we(this.container, `psv--is-touch`, e);
            }),
            this.config.plugins.forEach(([e, t]) => {
              this.plugins[e.id] = new e(this, t);
            }));
          for (let e of Object.values(this.plugins)) e.init?.();
          (this.config.navbar && this.navbar.setButtons(this.config.navbar),
            this.state.loadingPromise ||
              (this.config.panorama
                ? this.setPanorama(this.config.panorama, {
                    sphereCorrection: this.config.sphereCorrection,
                    panoData: this.config.panoData,
                  })
                : this.loader.show()));
        }
        destroy() {
          (this.stopAll(), this.stopKeyboardControl(), this.exitFullscreen());
          for (let [e, t] of Object.entries(this.plugins))
            (t.destroy(), delete this.plugins[e]);
          (this.children.slice().forEach((e) => e.destroy()),
            (this.children.length = 0),
            this.eventsHandler?.destroy(),
            this.renderer?.destroy(),
            this.textureLoader?.destroy(),
            this.dataHelper?.destroy(),
            this.adapter?.destroy(),
            this.dynamics?.destroy(),
            this.parent.removeChild(this.container),
            delete this.parent[v]);
        }
        init() {
          (this.eventsHandler.init(),
            this.renderer.init(),
            this.config.navbar && this.navbar.show(),
            this.config.keyboard === `always` && this.startKeyboardControl(),
            this.resetIdleTimer(),
            (this.state.ready = !0),
            this.dispatchEvent(new I()));
        }
        resetIdleTimer() {
          this.state.idleTime = performance.now();
        }
        disableIdleTimer() {
          this.state.idleTime = -1;
        }
        getPlugin(e) {
          if (typeof e == `string`) return this.plugins[e];
          {
            let t = pt(e);
            return t ? this.plugins[t.id] : null;
          }
        }
        getPosition() {
          return this.dataHelper.cleanPosition(this.dynamics.position.current);
        }
        getZoomLevel() {
          return this.dynamics.zoom.current;
        }
        getSize() {
          return { ...this.state.size };
        }
        isFullscreenEnabled() {
          return Ne(this.parent, U.isIphone);
        }
        needsUpdate() {
          this.state.needsUpdate = !0;
        }
        needsContinuousUpdate(e) {
          e
            ? this.state.continuousUpdateCount++
            : this.state.continuousUpdateCount > 0 &&
              this.state.continuousUpdateCount--;
        }
        autoSize() {
          (this.container.clientWidth !== this.state.size.width ||
            this.container.clientHeight !== this.state.size.height) &&
            ((this.state.size.width = Math.round(this.container.clientWidth)),
            (this.state.size.height = Math.round(this.container.clientHeight)),
            (this.state.aspect =
              this.state.size.width / this.state.size.height),
            (this.state.hFov = this.dataHelper.vFovToHFov(this.state.vFov)),
            this.dispatchEvent(new z(this.getSize())),
            this.navbar.autoSize());
        }
        setPanorama(e, t = {}) {
          (this.textureLoader.abortLoading(),
            this.state.transitionAnimation?.cancel());
          let n = this.dataHelper.getTransitionOptions(t);
          (t.showLoader === void 0 && (t.showLoader = !0),
            t.caption === void 0 && (t.caption = this.config.caption),
            t.description === void 0 &&
              (t.description = this.config.description),
            !t.panoData &&
              typeof this.config.panoData == `function` &&
              (t.panoData = this.config.panoData),
            this.hideError(),
            this.resetIdleTimer(),
            (this.config.panorama = e),
            (this.config.caption = t.caption),
            (this.config.description = t.description),
            (this.config.sphereCorrection = t.sphereCorrection),
            (typeof this.config.panoData != `function` ||
              typeof t.panoData == `function`) &&
              (this.config.panoData = t.panoData));
          let r = (t) => {
            if (Je(t)) return !1;
            if ((this.loader.hide(), (this.state.loadingPromise = null), t))
              throw (
                this.navbar.setCaption(null),
                this.showError(this.config.lang.loadError),
                console.error(t),
                this.dispatchEvent(new xn(e, t)),
                t
              );
            return (this.navbar.setCaption(this.config.caption), !0);
          };
          (this.navbar.setCaption(`<em>${this.config.lang.loading}</em>`),
            (t.showLoader || !this.state.ready) && this.loader.show(),
            this.dispatchEvent(new vn(e)));
          let i = this.adapter
            .loadTexture(this.config.panorama, !0, t.panoData)
            .then((e) => {
              if (e.panorama !== this.config.panorama)
                throw (this.adapter.disposeTexture(e), qe());
              let n = this.dataHelper.cleanPanoramaOptions(t, e.panoData);
              return (
                (!f(n.zoom) || !f(n.position)) && this.stopAll(),
                { textureData: e, cleanOptions: n }
              );
            });
          return (
            !n ||
            !this.state.ready ||
            !this.adapter.supportsTransition(this.config.panorama)
              ? (this.state.loadingPromise = i
                  .then(({ textureData: e, cleanOptions: n }) => {
                    (this.renderer.show(),
                      this.renderer.setTexture(e),
                      this.renderer.setPanoramaPose(e.panoData),
                      this.renderer.setSphereCorrection(t.sphereCorrection),
                      this.state.ready || this.init(),
                      this.dispatchEvent(new N(e)),
                      f(n.zoom) || this.zoom(n.zoom),
                      f(n.position) || this.rotate(n.position));
                  })
                  .then(
                    () => r(),
                    (e) => r(e),
                  ))
              : (this.state.loadingPromise = i
                  .then(
                    ({ textureData: e, cleanOptions: t }) => (
                      this.loader.hide(),
                      this.dispatchEvent(new N(e)),
                      (this.state.transitionAnimation =
                        this.renderer.transition(e, t, n)),
                      this.state.transitionAnimation
                    ),
                  )
                  .then((e) => {
                    if (
                      ((this.state.transitionAnimation = null),
                      this.dispatchEvent(new Cn(e)),
                      !e)
                    )
                      throw qe();
                  })
                  .then(
                    () => r(),
                    (e) => r(e),
                  )),
            this.state.loadingPromise
          );
        }
        setOptions(e) {
          let t = { ...this.config, ...e };
          for (let [n, r] of Object.entries(e)) {
            if (!(n in J)) {
              m(`Unknown option ${n}`);
              continue;
            }
            if (n in mr) {
              m(mr[n]);
              continue;
            }
            switch (
              (n in hr && (r = hr[n](r, { rawConfig: t, defValue: J[n] })),
              (this.config[n] = r),
              n)
            ) {
              case `mousemove`:
                this.state.cursorOverride || this.setCursor(null);
                break;
              case `caption`:
                this.navbar.setCaption(this.config.caption);
                break;
              case `size`:
                this.resize(this.config.size);
                break;
              case `sphereCorrection`:
                this.renderer.setSphereCorrection(this.config.sphereCorrection);
                break;
              case `navbar`:
              case `lang`:
                this.navbar.setButtons(this.config.navbar);
                break;
              case `moveSpeed`:
              case `zoomSpeed`:
                this.dynamics.updateSpeeds();
                break;
              case `minFov`:
              case `maxFov`:
                (this.dynamics.zoom.setValue(
                  this.dataHelper.fovToZoomLevel(this.state.vFov),
                ),
                  this.dispatchEvent(new V(this.getZoomLevel())));
                break;
              case `keyboard`:
                this.config.keyboard === `always`
                  ? this.startKeyboardControl()
                  : this.stopKeyboardControl();
            }
          }
          (this.needsUpdate(), this.dispatchEvent(new O(Object.keys(e))));
        }
        setOption(e, t) {
          this.setOptions({ [e]: t });
        }
        showError(e) {
          this.overlay.show({
            id: b.ERROR,
            image: Dr,
            title: e,
            dismissible: !1,
          });
        }
        hideError() {
          this.overlay.hide(b.ERROR);
        }
        rotate(e) {
          let t = new en(this.dataHelper.cleanPosition(e));
          (this.dispatchEvent(t),
            !t.defaultPrevented && this.dynamics.position.setValue(t.position));
        }
        zoom(e) {
          this.dynamics.zoom.setValue(e);
        }
        zoomIn(e = 1) {
          this.dynamics.zoom.step(e);
        }
        zoomOut(e = 1) {
          this.dynamics.zoom.step(-e);
        }
        animate(e) {
          let t = Ye(e),
            n = !f(e.zoom),
            r = new Zt(t ? this.dataHelper.cleanPosition(e) : void 0, e.zoom);
          if ((this.dispatchEvent(r), r.defaultPrevented)) return;
          this.stopAll();
          let { duration: i, properties: a } =
            this.dataHelper.getAnimationProperties(
              e.speed,
              r.position,
              r.zoomLevel,
            );
          return i
            ? ((this.state.animation = new Ht({
                properties: a,
                duration: i,
                easing: e.easing || `inOutSine`,
                onTick: (e) => {
                  (t &&
                    this.dynamics.position.setValue({
                      yaw: e.yaw,
                      pitch: e.pitch,
                    }),
                    n && this.dynamics.zoom.setValue(e.zoom));
                },
              })),
              this.state.animation.then(() => {
                ((this.state.animation = null), this.resetIdleTimer());
              }),
              this.state.animation)
            : (t && this.rotate(r.position),
              n && this.zoom(r.zoomLevel),
              new Ht(null));
        }
        stopAnimation() {
          return this.state.animation
            ? (this.state.animation.cancel(), this.state.animation)
            : Promise.resolve();
        }
        resize(e) {
          (this.__setSize(e), this.autoSize());
        }
        __setSize(e) {
          [`width`, `height`].forEach((t) => {
            e?.[t] &&
              (/^[0-9.]+$/.test(e[t]) && (e[t] += `px`),
              (this.parent.style[t] = e[t]));
          });
        }
        enterFullscreen() {
          this.isFullscreenEnabled() || Pe(this.parent, U.isIphone);
        }
        exitFullscreen() {
          this.isFullscreenEnabled() && Fe(U.isIphone);
        }
        toggleFullscreen() {
          this.isFullscreenEnabled()
            ? this.exitFullscreen()
            : this.enterFullscreen();
        }
        startKeyboardControl() {
          this.state.keyboardEnabled = !0;
        }
        stopKeyboardControl() {
          this.state.keyboardEnabled = !1;
        }
        createTooltip(e) {
          return new Er(this, e);
        }
        setCursor(e) {
          ((this.state.cursorOverride = e),
            e
              ? (this.container.style.cursor = e)
              : (this.container.style.cursor = this.config.mousemove
                  ? `move`
                  : `default`));
        }
        observeObjects(e) {
          this.state.objectsObservers[e] ||
            (this.state.objectsObservers[e] = null);
        }
        unobserveObjects(e) {
          delete this.state.objectsObservers[e];
        }
        stopAll() {
          return (
            this.dispatchEvent(new B()),
            this.disableIdleTimer(),
            this.stopAnimation()
          );
        }
      }),
      (Ur = `5.14.1`));
  }))();
}
Wr();
export {
  Gn as AbstractAdapter,
  G as AbstractButton,
  W as AbstractComponent,
  pr as AbstractConfigurablePlugin,
  fr as AbstractPlugin,
  _t as CONSTANTS,
  X as Cache,
  J as DEFAULTS,
  Xn as DualFisheyeAdapter,
  Jn as EquirectangularAdapter,
  C as PSVError,
  U as SYSTEM,
  Jt as TypedEvent,
  Ur as VERSION,
  Hr as Viewer,
  qt as events,
  mt as registerButton,
  Ft as utils,
};
//# sourceMappingURL=index.module-9e940567d3f5.js.map
