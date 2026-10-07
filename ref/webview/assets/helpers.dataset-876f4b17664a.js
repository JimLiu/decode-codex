import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return (e + 0.5) | 0;
}
function n(e) {
  return b(t(e * 2.55), 0, 255);
}
function r(e) {
  return b(t(e * 255), 0, 255);
}
function i(e) {
  return b(t(e / 2.55) / 100, 0, 1);
}
function a(e) {
  return b(t(e * 100), 0, 100);
}
function o(e) {
  var t = e.length,
    n;
  return (
    e[0] === `#` &&
      (t === 4 || t === 5
        ? (n = {
            r: 255 & (x[e[1]] * 17),
            g: 255 & (x[e[2]] * 17),
            b: 255 & (x[e[3]] * 17),
            a: t === 5 ? x[e[4]] * 17 : 255,
          })
        : (t === 7 || t === 9) &&
          (n = {
            r: (x[e[1]] << 4) | x[e[2]],
            g: (x[e[3]] << 4) | x[e[4]],
            b: (x[e[5]] << 4) | x[e[6]],
            a: t === 9 ? (x[e[7]] << 4) | x[e[8]] : 255,
          })),
    n
  );
}
function s(e) {
  var t = fe(e) ? ue : de;
  return e ? `#` + t(e.r) + t(e.g) + t(e.b) + pe(e.a, t) : void 0;
}
function c(e, t, n) {
  let r = t * Math.min(n, 1 - n),
    i = (t, i = (t + e / 30) % 12) =>
      n - r * Math.max(Math.min(i - 3, 9 - i, 1), -1);
  return [i(0), i(8), i(4)];
}
function l(e, t, n) {
  let r = (r, i = (r + e / 60) % 6) =>
    n - n * t * Math.max(Math.min(i, 4 - i, 1), 0);
  return [r(5), r(3), r(1)];
}
function u(e, t, n) {
  let r = c(e, 1, 0.5),
    i;
  for (t + n > 1 && ((i = 1 / (t + n)), (t *= i), (n *= i)), i = 0; i < 3; i++)
    ((r[i] *= 1 - t - n), (r[i] += t));
  return r;
}
function d(e, t, n, r, i) {
  return e === i
    ? (t - n) / r + (t < n ? 6 : 0)
    : t === i
      ? (n - e) / r + 2
      : (e - t) / r + 4;
}
function f(e) {
  let t = e.r / 255,
    n = e.g / 255,
    r = e.b / 255,
    i = Math.max(t, n, r),
    a = Math.min(t, n, r),
    o = (i + a) / 2,
    s,
    c,
    l;
  return (
    i !== a &&
      ((l = i - a),
      (c = o > 0.5 ? l / (2 - i - a) : l / (i + a)),
      (s = d(t, n, r, l, i)),
      (s = s * 60 + 0.5)),
    [s | 0, c || 0, o]
  );
}
function p(e, t, n, i) {
  return (Array.isArray(t) ? e(t[0], t[1], t[2]) : e(t, n, i)).map(r);
}
function m(e, t, n) {
  return p(c, e, t, n);
}
function h(e, t, n) {
  return p(u, e, t, n);
}
function g(e, t, n) {
  return p(l, e, t, n);
}
function _(e) {
  return ((e % 360) + 360) % 360;
}
function v(e) {
  let t = me.exec(e),
    i = 255,
    a;
  if (!t) return;
  t[5] !== a && (i = t[6] ? n(+t[5]) : r(+t[5]));
  let o = _(+t[2]),
    s = t[3] / 100,
    c = t[4] / 100;
  return (
    (a =
      t[1] === `hwb` ? h(o, s, c) : t[1] === `hsv` ? g(o, s, c) : m(o, s, c)),
    { r: a[0], g: a[1], b: a[2], a: i }
  );
}
function y(e, t) {
  var n = f(e);
  ((n[0] = _(n[0] + t)), (n = m(n)), (e.r = n[0]), (e.g = n[1]), (e.b = n[2]));
}
function ee(e) {
  if (!e) return;
  let t = f(e),
    n = t[0],
    r = a(t[1]),
    o = a(t[2]);
  return e.a < 255
    ? `hsla(${n}, ${r}%, ${o}%, ${i(e.a)})`
    : `hsl(${n}, ${r}%, ${o}%)`;
}
function te() {
  let e = {},
    t = Object.keys(ge),
    n = Object.keys(he),
    r,
    i,
    a,
    o,
    s;
  for (r = 0; r < t.length; r++) {
    for (o = s = t[r], i = 0; i < n.length; i++)
      ((a = n[i]), (s = s.replace(a, he[a])));
    ((a = parseInt(ge[o], 16)),
      (e[s] = [(a >> 16) & 255, (a >> 8) & 255, a & 255]));
  }
  return e;
}
function ne(e) {
  w || ((w = te()), (w.transparent = [0, 0, 0, 0]));
  let t = w[e.toLowerCase()];
  return t && { r: t[0], g: t[1], b: t[2], a: t.length === 4 ? t[3] : 255 };
}
function re(e) {
  let t = _e.exec(e),
    r = 255,
    i,
    a,
    o;
  if (t) {
    if (t[7] !== i) {
      let e = +t[7];
      r = t[8] ? n(e) : b(e * 255, 0, 255);
    }
    return (
      (i = +t[1]),
      (a = +t[3]),
      (o = +t[5]),
      (i = 255 & (t[2] ? n(i) : b(i, 0, 255))),
      (a = 255 & (t[4] ? n(a) : b(a, 0, 255))),
      (o = 255 & (t[6] ? n(o) : b(o, 0, 255))),
      { r: i, g: a, b: o, a: r }
    );
  }
}
function ie(e) {
  return (
    e &&
    (e.a < 255
      ? `rgba(${e.r}, ${e.g}, ${e.b}, ${i(e.a)})`
      : `rgb(${e.r}, ${e.g}, ${e.b})`)
  );
}
function ae(e, t, n) {
  let a = E(i(e.r)),
    o = E(i(e.g)),
    s = E(i(e.b));
  return {
    r: r(T(a + n * (E(i(t.r)) - a))),
    g: r(T(o + n * (E(i(t.g)) - o))),
    b: r(T(s + n * (E(i(t.b)) - s))),
    a: e.a + n * (t.a - e.a),
  };
}
function oe(e, t, n) {
  if (e) {
    let r = f(e);
    ((r[t] = Math.max(0, Math.min(r[t] + r[t] * n, t === 0 ? 360 : 1))),
      (r = m(r)),
      (e.r = r[0]),
      (e.g = r[1]),
      (e.b = r[2]));
  }
}
function se(e, t) {
  return e && Object.assign(t || {}, e);
}
function ce(e) {
  var t = { r: 0, g: 0, b: 0, a: 255 };
  return (
    Array.isArray(e)
      ? e.length >= 3 &&
        ((t = { r: e[0], g: e[1], b: e[2], a: 255 }),
        e.length > 3 && (t.a = r(e[3])))
      : ((t = se(e, { r: 0, g: 0, b: 0, a: 1 })), (t.a = r(t.a))),
    t
  );
}
function le(e) {
  return e.charAt(0) === `r` ? re(e) : v(e);
}
var b, x, S, ue, de, C, fe, pe, me, he, ge, w, _e, T, E, ve;
function ye() {
  return (ye = e(() => {
    ((b = (e, t, n) => Math.max(Math.min(e, n), t)),
      (x = {
        0: 0,
        1: 1,
        2: 2,
        3: 3,
        4: 4,
        5: 5,
        6: 6,
        7: 7,
        8: 8,
        9: 9,
        A: 10,
        B: 11,
        C: 12,
        D: 13,
        E: 14,
        F: 15,
        a: 10,
        b: 11,
        c: 12,
        d: 13,
        e: 14,
        f: 15,
      }),
      (S = [...`0123456789ABCDEF`]),
      (ue = (e) => S[e & 15]),
      (de = (e) => S[(e & 240) >> 4] + S[e & 15]),
      (C = (e) => (e & 240) >> 4 == (e & 15)),
      (fe = (e) => C(e.r) && C(e.g) && C(e.b) && C(e.a)),
      (pe = (e, t) => (e < 255 ? t(e) : ``)),
      (me =
        /^(hsla?|hwb|hsv)\(\s*([-+.e\d]+)(?:deg)?[\s,]+([-+.e\d]+)%[\s,]+([-+.e\d]+)%(?:[\s,]+([-+.e\d]+)(%)?)?\s*\)$/),
      (he = {
        x: `dark`,
        Z: `light`,
        Y: `re`,
        X: `blu`,
        W: `gr`,
        V: `medium`,
        U: `slate`,
        A: `ee`,
        T: `ol`,
        S: `or`,
        B: `ra`,
        C: `lateg`,
        D: `ights`,
        R: `in`,
        Q: `turquois`,
        E: `hi`,
        P: `ro`,
        O: `al`,
        N: `le`,
        M: `de`,
        L: `yello`,
        F: `en`,
        K: `ch`,
        G: `arks`,
        H: `ea`,
        I: `ightg`,
        J: `wh`,
      }),
      (ge = {
        OiceXe: `f0f8ff`,
        antiquewEte: `faebd7`,
        aqua: `ffff`,
        aquamarRe: `7fffd4`,
        azuY: `f0ffff`,
        beige: `f5f5dc`,
        bisque: `ffe4c4`,
        black: `0`,
        blanKedOmond: `ffebcd`,
        Xe: `ff`,
        XeviTet: `8a2be2`,
        bPwn: `a52a2a`,
        burlywood: `deb887`,
        caMtXe: `5f9ea0`,
        KartYuse: `7fff00`,
        KocTate: `d2691e`,
        cSO: `ff7f50`,
        cSnflowerXe: `6495ed`,
        cSnsilk: `fff8dc`,
        crimson: `dc143c`,
        cyan: `ffff`,
        xXe: `8b`,
        xcyan: `8b8b`,
        xgTMnPd: `b8860b`,
        xWay: `a9a9a9`,
        xgYF: `6400`,
        xgYy: `a9a9a9`,
        xkhaki: `bdb76b`,
        xmagFta: `8b008b`,
        xTivegYF: `556b2f`,
        xSange: `ff8c00`,
        xScEd: `9932cc`,
        xYd: `8b0000`,
        xsOmon: `e9967a`,
        xsHgYF: `8fbc8f`,
        xUXe: `483d8b`,
        xUWay: `2f4f4f`,
        xUgYy: `2f4f4f`,
        xQe: `ced1`,
        xviTet: `9400d3`,
        dAppRk: `ff1493`,
        dApskyXe: `bfff`,
        dimWay: `696969`,
        dimgYy: `696969`,
        dodgerXe: `1e90ff`,
        fiYbrick: `b22222`,
        flSOwEte: `fffaf0`,
        foYstWAn: `228b22`,
        fuKsia: `ff00ff`,
        gaRsbSo: `dcdcdc`,
        ghostwEte: `f8f8ff`,
        gTd: `ffd700`,
        gTMnPd: `daa520`,
        Way: `808080`,
        gYF: `8000`,
        gYFLw: `adff2f`,
        gYy: `808080`,
        honeyMw: `f0fff0`,
        hotpRk: `ff69b4`,
        RdianYd: `cd5c5c`,
        Rdigo: `4b0082`,
        ivSy: `fffff0`,
        khaki: `f0e68c`,
        lavFMr: `e6e6fa`,
        lavFMrXsh: `fff0f5`,
        lawngYF: `7cfc00`,
        NmoncEffon: `fffacd`,
        ZXe: `add8e6`,
        ZcSO: `f08080`,
        Zcyan: `e0ffff`,
        ZgTMnPdLw: `fafad2`,
        ZWay: `d3d3d3`,
        ZgYF: `90ee90`,
        ZgYy: `d3d3d3`,
        ZpRk: `ffb6c1`,
        ZsOmon: `ffa07a`,
        ZsHgYF: `20b2aa`,
        ZskyXe: `87cefa`,
        ZUWay: `778899`,
        ZUgYy: `778899`,
        ZstAlXe: `b0c4de`,
        ZLw: `ffffe0`,
        lime: `ff00`,
        limegYF: `32cd32`,
        lRF: `faf0e6`,
        magFta: `ff00ff`,
        maPon: `800000`,
        VaquamarRe: `66cdaa`,
        VXe: `cd`,
        VScEd: `ba55d3`,
        VpurpN: `9370db`,
        VsHgYF: `3cb371`,
        VUXe: `7b68ee`,
        VsprRggYF: `fa9a`,
        VQe: `48d1cc`,
        VviTetYd: `c71585`,
        midnightXe: `191970`,
        mRtcYam: `f5fffa`,
        mistyPse: `ffe4e1`,
        moccasR: `ffe4b5`,
        navajowEte: `ffdead`,
        navy: `80`,
        Tdlace: `fdf5e6`,
        Tive: `808000`,
        TivedBb: `6b8e23`,
        Sange: `ffa500`,
        SangeYd: `ff4500`,
        ScEd: `da70d6`,
        pOegTMnPd: `eee8aa`,
        pOegYF: `98fb98`,
        pOeQe: `afeeee`,
        pOeviTetYd: `db7093`,
        papayawEp: `ffefd5`,
        pHKpuff: `ffdab9`,
        peru: `cd853f`,
        pRk: `ffc0cb`,
        plum: `dda0dd`,
        powMrXe: `b0e0e6`,
        purpN: `800080`,
        YbeccapurpN: `663399`,
        Yd: `ff0000`,
        Psybrown: `bc8f8f`,
        PyOXe: `4169e1`,
        saddNbPwn: `8b4513`,
        sOmon: `fa8072`,
        sandybPwn: `f4a460`,
        sHgYF: `2e8b57`,
        sHshell: `fff5ee`,
        siFna: `a0522d`,
        silver: `c0c0c0`,
        skyXe: `87ceeb`,
        UXe: `6a5acd`,
        UWay: `708090`,
        UgYy: `708090`,
        snow: `fffafa`,
        sprRggYF: `ff7f`,
        stAlXe: `4682b4`,
        tan: `d2b48c`,
        teO: `8080`,
        tEstN: `d8bfd8`,
        tomato: `ff6347`,
        Qe: `40e0d0`,
        viTet: `ee82ee`,
        JHt: `f5deb3`,
        wEte: `ffffff`,
        wEtesmoke: `f5f5f5`,
        Lw: `ffff00`,
        LwgYF: `9acd32`,
      }),
      (_e =
        /^rgba?\(\s*([-+.\d]+)(%)?[\s,]+([-+.e\d]+)(%)?[\s,]+([-+.e\d]+)(%)?(?:[\s,/]+([-+.e\d]+)(%)?)?\s*\)$/),
      (T = (e) =>
        e <= 0.0031308 ? e * 12.92 : e ** (1 / 2.4) * 1.055 - 0.055),
      (E = (e) => (e <= 0.04045 ? e / 12.92 : ((e + 0.055) / 1.055) ** 2.4)),
      (ve = class e {
        constructor(t) {
          if (t instanceof e) return t;
          let n = typeof t,
            r;
          (n === `object`
            ? (r = ce(t))
            : n === `string` && (r = o(t) || ne(t) || le(t)),
            (this._rgb = r),
            (this._valid = !!r));
        }
        get valid() {
          return this._valid;
        }
        get rgb() {
          var e = se(this._rgb);
          return (e && (e.a = i(e.a)), e);
        }
        set rgb(e) {
          this._rgb = ce(e);
        }
        rgbString() {
          return this._valid ? ie(this._rgb) : void 0;
        }
        hexString() {
          return this._valid ? s(this._rgb) : void 0;
        }
        hslString() {
          return this._valid ? ee(this._rgb) : void 0;
        }
        mix(e, t) {
          if (e) {
            let n = this.rgb,
              r = e.rgb,
              i,
              a = t === i ? 0.5 : t,
              o = 2 * a - 1,
              s = n.a - r.a,
              c = ((o * s === -1 ? o : (o + s) / (1 + o * s)) + 1) / 2;
            ((i = 1 - c),
              (n.r = 255 & (c * n.r + i * r.r + 0.5)),
              (n.g = 255 & (c * n.g + i * r.g + 0.5)),
              (n.b = 255 & (c * n.b + i * r.b + 0.5)),
              (n.a = a * n.a + (1 - a) * r.a),
              (this.rgb = n));
          }
          return this;
        }
        interpolate(e, t) {
          return (e && (this._rgb = ae(this._rgb, e._rgb, t)), this);
        }
        clone() {
          return new e(this.rgb);
        }
        alpha(e) {
          return ((this._rgb.a = r(e)), this);
        }
        clearer(e) {
          let t = this._rgb;
          return ((t.a *= 1 - e), this);
        }
        greyscale() {
          let e = this._rgb;
          return (
            (e.r = e.g = e.b = t(e.r * 0.3 + e.g * 0.59 + e.b * 0.11)),
            this
          );
        }
        opaquer(e) {
          let t = this._rgb;
          return ((t.a *= 1 + e), this);
        }
        negate() {
          let e = this._rgb;
          return (
            (e.r = 255 - e.r),
            (e.g = 255 - e.g),
            (e.b = 255 - e.b),
            this
          );
        }
        lighten(e) {
          return (oe(this._rgb, 2, e), this);
        }
        darken(e) {
          return (oe(this._rgb, 2, -e), this);
        }
        saturate(e) {
          return (oe(this._rgb, 1, e), this);
        }
        desaturate(e) {
          return (oe(this._rgb, 1, -e), this);
        }
        rotate(e) {
          return (y(this._rgb, e), this);
        }
      }));
  }))();
}
function be() {}
function D(e) {
  return e == null;
}
function O(e) {
  if (Array.isArray && Array.isArray(e)) return !0;
  let t = Object.prototype.toString.call(e);
  return t.slice(0, 7) === `[object` && t.slice(-6) === `Array]`;
}
function k(e) {
  return e !== null && Object.prototype.toString.call(e) === `[object Object]`;
}
function xe(e) {
  return (typeof e == `number` || e instanceof Number) && isFinite(+e);
}
function Se(e, t) {
  return xe(e) ? e : t;
}
function A(e, t) {
  return e === void 0 ? t : e;
}
function Ce(e, t, n) {
  if (e && typeof e.call == `function`) return e.apply(n, t);
}
function we(e, t, n, r) {
  let i, a, o;
  if (O(e)) {
    if (((a = e.length), r)) for (i = a - 1; i >= 0; i--) t.call(n, e[i], i);
    else for (i = 0; i < a; i++) t.call(n, e[i], i);
  } else if (k(e))
    for (o = Object.keys(e), a = o.length, i = 0; i < a; i++)
      t.call(n, e[o[i]], o[i]);
}
function Te(e, t) {
  let n, r, i, a;
  if (!e || !t || e.length !== t.length) return !1;
  for (n = 0, r = e.length; n < r; ++n)
    if (
      ((i = e[n]),
      (a = t[n]),
      i.datasetIndex !== a.datasetIndex || i.index !== a.index)
    )
      return !1;
  return !0;
}
function j(e) {
  if (O(e)) return e.map(j);
  if (k(e)) {
    let t = Object.create(null),
      n = Object.keys(e),
      r = n.length,
      i = 0;
    for (; i < r; ++i) t[n[i]] = j(e[n[i]]);
    return t;
  }
  return e;
}
function Ee(e) {
  return [`__proto__`, `prototype`, `constructor`].indexOf(e) === -1;
}
function De(e, t, n, r) {
  if (!Ee(e)) return;
  let i = t[e],
    a = n[e];
  k(i) && k(a) ? M(i, a, r) : (t[e] = j(a));
}
function M(e, t, n) {
  let r = O(t) ? t : [t],
    i = r.length;
  if (!k(e)) return e;
  n ||= {};
  let a = n.merger || De,
    o;
  for (let t = 0; t < i; ++t) {
    if (((o = r[t]), !k(o))) continue;
    let i = Object.keys(o);
    for (let t = 0, r = i.length; t < r; ++t) a(i[t], e, o, n);
  }
  return e;
}
function Oe(e, t) {
  return M(e, t, { merger: ke });
}
function ke(e, t, n) {
  if (!Ee(e)) return;
  let r = t[e],
    i = n[e];
  k(r) && k(i)
    ? Oe(r, i)
    : Object.prototype.hasOwnProperty.call(t, e) || (t[e] = j(i));
}
function Ae(e) {
  let t = e.split(`.`),
    n = [],
    r = ``;
  for (let e of t)
    ((r += e),
      r.endsWith(`\\`) ? (r = r.slice(0, -1) + `.`) : (n.push(r), (r = ``)));
  return n;
}
function je(e) {
  let t = Ae(e);
  return (e) => {
    for (let n of t) {
      if (n === ``) break;
      e &&= e[n];
    }
    return e;
  };
}
function Me(e, t) {
  return (Vn[t] || (Vn[t] = je(t)))(e);
}
function Ne(e) {
  return e.charAt(0).toUpperCase() + e.slice(1);
}
function Pe(e) {
  return e.type === `mouseup` || e.type === `click` || e.type === `contextmenu`;
}
function Fe(e, t, n) {
  return Math.abs(e - t) < n;
}
function Ie(e) {
  let t = Math.round(e);
  e = Fe(e, t, e / 1e3) ? t : e;
  let n = 10 ** Math.floor(q(e)),
    r = e / n;
  return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 5 ? 5 : 10) * n;
}
function Le(e) {
  let t = [],
    n = Math.sqrt(e),
    r = 1;
  for (; r < n; r++) e % r === 0 && (t.push(r), t.push(e / r));
  return (n === (n | 0) && t.push(n), t.sort((e, t) => e - t).pop(), t);
}
function Re(e) {
  return (
    typeof e == `symbol` ||
    (typeof e == `object` &&
      !!e &&
      !(Symbol.toPrimitive in e || `toString` in e || `valueOf` in e))
  );
}
function ze(e) {
  return !Re(e) && !isNaN(parseFloat(e)) && isFinite(e);
}
function Be(e, t) {
  let n = Math.round(e);
  return n - t <= e && n + t >= e;
}
function Ve(e, t, n) {
  let r, i, a;
  for (r = 0, i = e.length; r < i; r++)
    ((a = e[r][n]),
      isNaN(a) || ((t.min = Math.min(t.min, a)), (t.max = Math.max(t.max, a))));
}
function He(e) {
  return (H / 180) * e;
}
function Ue(e) {
  return (180 / H) * e;
}
function We(e) {
  if (!xe(e)) return;
  let t = 1,
    n = 0;
  for (; Math.round(e * t) / t !== e; ) ((t *= 10), n++);
  return n;
}
function Ge(e, t) {
  let n = t.x - e.x,
    r = t.y - e.y,
    i = Math.sqrt(n * n + r * r),
    a = Math.atan2(r, n);
  return (a < -0.5 * H && (a += U), { angle: a, distance: i });
}
function Ke(e, t) {
  return Math.sqrt((t.x - e.x) ** 2 + (t.y - e.y) ** 2);
}
function qe(e, t) {
  return ((e - t + Wn) % U) - H;
}
function N(e) {
  return ((e % U) + U) % U;
}
function Je(e, t, n, r) {
  let i = N(e),
    a = N(t),
    o = N(n),
    s = N(a - i),
    c = N(o - i),
    l = N(i - a),
    u = N(i - o);
  return i === a || i === o || (r && a === o) || (s > c && l < u);
}
function P(e, t, n) {
  return Math.max(t, Math.min(n, e));
}
function Ye(e) {
  return P(e, -32768, 32767);
}
function Xe(e, t, n, r = 1e-6) {
  return e >= Math.min(t, n) - r && e <= Math.max(t, n) + r;
}
function Ze(e, t, n) {
  n ||= (n) => e[n] < t;
  let r = e.length - 1,
    i = 0,
    a;
  for (; r - i > 1; ) ((a = (i + r) >> 1), n(a) ? (i = a) : (r = a));
  return { lo: i, hi: r };
}
function Qe(e, t, n) {
  let r = 0,
    i = e.length;
  for (; r < i && e[r] < t; ) r++;
  for (; i > r && e[i - 1] > n; ) i--;
  return r > 0 || i < e.length ? e.slice(r, i) : e;
}
function $e(e, t) {
  if (e._chartjs) {
    e._chartjs.listeners.push(t);
    return;
  }
  (Object.defineProperty(e, "_chartjs", {
    configurable: !0,
    enumerable: !1,
    value: { listeners: [t] },
  }),
    Yn.forEach((t) => {
      let n = `_onData` + Ne(t),
        r = e[t];
      Object.defineProperty(e, t, {
        configurable: !0,
        enumerable: !1,
        value(...t) {
          let i = r.apply(this, t);
          return (
            e._chartjs.listeners.forEach((e) => {
              typeof e[n] == `function` && e[n](...t);
            }),
            i
          );
        },
      });
    }));
}
function et(e, t) {
  let n = e._chartjs;
  if (!n) return;
  let r = n.listeners,
    i = r.indexOf(t);
  (i !== -1 && r.splice(i, 1),
    !(r.length > 0) &&
      (Yn.forEach((t) => {
        delete e[t];
      }),
      delete e._chartjs));
}
function tt(e) {
  let t = new Set(e);
  return t.size === e.length ? e : Array.from(t);
}
function nt(e, t) {
  let n = [],
    r = !1;
  return function (...i) {
    ((n = i),
      r ||
        ((r = !0),
        Xn.call(window, () => {
          ((r = !1), e.apply(t, n));
        })));
  };
}
function rt(e, t) {
  let n;
  return function (...r) {
    return (
      t ? (clearTimeout(n), (n = setTimeout(e, t, r))) : e.apply(this, r),
      t
    );
  };
}
function it(e, t, n) {
  let r = t.length,
    i = 0,
    a = r;
  if (e._sorted) {
    let { iScale: o, vScale: s, _parsed: c } = e,
      l = e.dataset && e.dataset.options ? e.dataset.options.spanGaps : null,
      u = o.axis,
      { min: d, max: f, minDefined: p, maxDefined: m } = o.getUserBounds();
    if (p) {
      if (
        ((i = Math.min(
          J(c, u, d).lo,
          n ? r : J(t, u, o.getPixelForValue(d)).lo,
        )),
        l)
      ) {
        let e = c
          .slice(0, i + 1)
          .reverse()
          .findIndex((e) => !D(e[s.axis]));
        i -= Math.max(0, e);
      }
      i = P(i, 0, r - 1);
    }
    if (m) {
      let e = Math.max(
        J(c, o.axis, f, !0).hi + 1,
        n ? 0 : J(t, u, o.getPixelForValue(f), !0).hi + 1,
      );
      if (l) {
        let t = c.slice(e - 1).findIndex((e) => !D(e[s.axis]));
        e += Math.max(0, t);
      }
      a = P(e, i, r) - i;
    } else a = r - i;
  }
  return { start: i, count: a };
}
function at(e) {
  let { xScale: t, yScale: n, _scaleRanges: r } = e,
    i = { xmin: t.min, xmax: t.max, ymin: n.min, ymax: n.max };
  if (!r) return ((e._scaleRanges = i), !0);
  let a =
    r.xmin !== t.min ||
    r.xmax !== t.max ||
    r.ymin !== n.min ||
    r.ymax !== n.max;
  return (Object.assign(r, i), a);
}
function ot(e) {
  if (e && typeof e == `object`) {
    let t = e.toString();
    return t === `[object CanvasPattern]` || t === `[object CanvasGradient]`;
  }
  return !1;
}
function st(e) {
  return ot(e) ? e : new ve(e);
}
function ct(e) {
  return ot(e) ? e : new ve(e).saturate(0.5).darken(0.1).hexString();
}
function lt(e) {
  (e.set(`animation`, {
    delay: void 0,
    duration: 1e3,
    easing: `easeOutQuart`,
    fn: void 0,
    from: void 0,
    loop: void 0,
    to: void 0,
    type: void 0,
  }),
    e.describe(`animation`, {
      _fallback: !1,
      _indexable: !1,
      _scriptable: (e) =>
        e !== `onProgress` && e !== `onComplete` && e !== `fn`,
    }),
    e.set(`animations`, {
      colors: { type: `color`, properties: nr },
      numbers: { type: `number`, properties: tr },
    }),
    e.describe(`animations`, { _fallback: `animation` }),
    e.set(`transitions`, {
      active: { animation: { duration: 400 } },
      resize: { animation: { duration: 0 } },
      show: {
        animations: {
          colors: { from: `transparent` },
          visible: { type: `boolean`, duration: 0 },
        },
      },
      hide: {
        animations: {
          colors: { to: `transparent` },
          visible: { type: `boolean`, easing: `linear`, fn: (e) => e | 0 },
        },
      },
    }));
}
function ut(e) {
  e.set(`layout`, {
    autoPadding: !0,
    padding: { top: 0, right: 0, bottom: 0, left: 0 },
  });
}
function dt(e, t) {
  t ||= {};
  let n = e + JSON.stringify(t),
    r = rr.get(n);
  return (r || ((r = new Intl.NumberFormat(e, t)), rr.set(n, r)), r);
}
function ft(e, t, n) {
  return dt(t, n).format(e);
}
function pt(e, t) {
  let n = t.length > 3 ? t[2].value - t[1].value : t[1].value - t[0].value;
  return (
    Math.abs(n) >= 1 && e !== Math.floor(e) && (n = e - Math.floor(e)),
    n
  );
}
function mt(e) {
  (e.set(`scale`, {
    display: !0,
    offset: !1,
    reverse: !1,
    beginAtZero: !1,
    bounds: `ticks`,
    clip: !0,
    grace: 0,
    grid: {
      display: !0,
      lineWidth: 1,
      drawOnChartArea: !0,
      drawTicks: !0,
      tickLength: 8,
      tickWidth: (e, t) => t.lineWidth,
      tickColor: (e, t) => t.color,
      offset: !1,
    },
    border: { display: !0, dash: [], dashOffset: 0, width: 1 },
    title: { display: !1, text: ``, padding: { top: 4, bottom: 4 } },
    ticks: {
      minRotation: 0,
      maxRotation: 50,
      mirror: !1,
      textStrokeWidth: 0,
      textStrokeColor: ``,
      padding: 3,
      display: !0,
      autoSkip: !0,
      autoSkipPadding: 3,
      labelOffset: 0,
      callback: ar.formatters.values,
      minor: {},
      major: {},
      align: `center`,
      crossAlign: `near`,
      showLabelBackdrop: !1,
      backdropColor: `rgba(255, 255, 255, 0.75)`,
      backdropPadding: 2,
    },
  }),
    e.route(`scale.ticks`, `color`, ``, `color`),
    e.route(`scale.grid`, `color`, ``, `borderColor`),
    e.route(`scale.border`, `color`, ``, `borderColor`),
    e.route(`scale.title`, `color`, ``, `color`),
    e.describe(`scale`, {
      _fallback: !1,
      _scriptable: (e) =>
        !e.startsWith(`before`) &&
        !e.startsWith(`after`) &&
        e !== `callback` &&
        e !== `parser`,
      _indexable: (e) =>
        e !== `borderDash` && e !== `tickBorderDash` && e !== `dash`,
    }),
    e.describe(`scales`, { _fallback: `scale` }),
    e.describe(`scale.ticks`, {
      _scriptable: (e) => e !== `backdropPadding` && e !== `callback`,
      _indexable: (e) => e !== `backdropPadding`,
    }));
}
function F(e, t) {
  if (!t) return e;
  let n = t.split(`.`);
  for (let t = 0, r = n.length; t < r; ++t) {
    let r = n[t];
    e = e[r] || (e[r] = Object.create(null));
  }
  return e;
}
function ht(e, t, n) {
  return typeof t == `string` ? M(F(e, t), n) : M(F(e, ``), t);
}
function gt(e) {
  return !e || D(e.size) || D(e.family)
    ? null
    : (e.style ? e.style + ` ` : ``) +
        (e.weight ? e.weight + ` ` : ``) +
        e.size +
        `px ` +
        e.family;
}
function _t(e, t, n, r, i) {
  let a = t[i];
  return (
    a || ((a = t[i] = e.measureText(i).width), n.push(i)),
    a > r && (r = a),
    r
  );
}
function vt(e, t, n, r) {
  r ||= {};
  let i = (r.data = r.data || {}),
    a = (r.garbageCollect = r.garbageCollect || []);
  (r.font !== t &&
    ((i = r.data = {}), (a = r.garbageCollect = []), (r.font = t)),
    e.save(),
    (e.font = t));
  let o = 0,
    s = n.length,
    c,
    l,
    u,
    d,
    f;
  for (c = 0; c < s; c++)
    if (((d = n[c]), d != null && !O(d))) o = _t(e, i, a, o, d);
    else if (O(d))
      for (l = 0, u = d.length; l < u; l++)
        ((f = d[l]), f != null && !O(f) && (o = _t(e, i, a, o, f)));
  e.restore();
  let p = a.length / 2;
  if (p > n.length) {
    for (c = 0; c < p; c++) delete i[a[c]];
    a.splice(0, p);
  }
  return o;
}
function yt(e, t, n) {
  let r = e.currentDevicePixelRatio,
    i = n === 0 ? 0 : Math.max(n / 2, 0.5);
  return Math.round((t - i) * r) / r + i;
}
function bt(e, t) {
  (t || e) &&
    ((t ||= e.getContext(`2d`)),
    t.save(),
    t.resetTransform(),
    t.clearRect(0, 0, e.width, e.height),
    t.restore());
}
function xt(e, t, n, r) {
  St(e, t, n, r, null);
}
function St(e, t, n, r, i) {
  let a,
    o,
    s,
    c,
    l,
    u,
    d,
    f,
    p = t.pointStyle,
    m = t.rotation,
    h = t.radius,
    g = (m || 0) * Gn;
  if (
    p &&
    typeof p == `object` &&
    ((a = p.toString()),
    a === `[object HTMLImageElement]` || a === `[object HTMLCanvasElement]`)
  ) {
    (e.save(),
      e.translate(n, r),
      e.rotate(g),
      e.drawImage(p, -p.width / 2, -p.height / 2, p.width, p.height),
      e.restore());
    return;
  }
  if (!(isNaN(h) || h <= 0)) {
    switch ((e.beginPath(), p)) {
      default:
        (i ? e.ellipse(n, r, i / 2, h, 0, 0, U) : e.arc(n, r, h, 0, U),
          e.closePath());
        break;
      case `triangle`:
        ((u = i ? i / 2 : h),
          e.moveTo(n + Math.sin(g) * u, r - Math.cos(g) * h),
          (g += Kn),
          e.lineTo(n + Math.sin(g) * u, r - Math.cos(g) * h),
          (g += Kn),
          e.lineTo(n + Math.sin(g) * u, r - Math.cos(g) * h),
          e.closePath());
        break;
      case `rectRounded`:
        ((l = h * 0.516),
          (c = h - l),
          (o = Math.cos(g + K) * c),
          (d = Math.cos(g + K) * (i ? i / 2 - l : c)),
          (s = Math.sin(g + K) * c),
          (f = Math.sin(g + K) * (i ? i / 2 - l : c)),
          e.arc(n - d, r - s, l, g - H, g - G),
          e.arc(n + f, r - o, l, g - G, g),
          e.arc(n + d, r + s, l, g, g + G),
          e.arc(n - f, r + o, l, g + G, g + H),
          e.closePath());
        break;
      case `rect`:
        if (!m) {
          ((c = Math.SQRT1_2 * h),
            (u = i ? i / 2 : c),
            e.rect(n - u, r - c, 2 * u, 2 * c));
          break;
        }
        g += K;
      case `rectRot`:
        ((d = Math.cos(g) * (i ? i / 2 : h)),
          (o = Math.cos(g) * h),
          (s = Math.sin(g) * h),
          (f = Math.sin(g) * (i ? i / 2 : h)),
          e.moveTo(n - d, r - s),
          e.lineTo(n + f, r - o),
          e.lineTo(n + d, r + s),
          e.lineTo(n - f, r + o),
          e.closePath());
        break;
      case `crossRot`:
        g += K;
      case `cross`:
        ((d = Math.cos(g) * (i ? i / 2 : h)),
          (o = Math.cos(g) * h),
          (s = Math.sin(g) * h),
          (f = Math.sin(g) * (i ? i / 2 : h)),
          e.moveTo(n - d, r - s),
          e.lineTo(n + d, r + s),
          e.moveTo(n + f, r - o),
          e.lineTo(n - f, r + o));
        break;
      case `star`:
        ((d = Math.cos(g) * (i ? i / 2 : h)),
          (o = Math.cos(g) * h),
          (s = Math.sin(g) * h),
          (f = Math.sin(g) * (i ? i / 2 : h)),
          e.moveTo(n - d, r - s),
          e.lineTo(n + d, r + s),
          e.moveTo(n + f, r - o),
          e.lineTo(n - f, r + o),
          (g += K),
          (d = Math.cos(g) * (i ? i / 2 : h)),
          (o = Math.cos(g) * h),
          (s = Math.sin(g) * h),
          (f = Math.sin(g) * (i ? i / 2 : h)),
          e.moveTo(n - d, r - s),
          e.lineTo(n + d, r + s),
          e.moveTo(n + f, r - o),
          e.lineTo(n - f, r + o));
        break;
      case `line`:
        ((o = i ? i / 2 : Math.cos(g) * h),
          (s = Math.sin(g) * h),
          e.moveTo(n - o, r - s),
          e.lineTo(n + o, r + s));
        break;
      case `dash`:
        (e.moveTo(n, r),
          e.lineTo(n + Math.cos(g) * (i ? i / 2 : h), r + Math.sin(g) * h));
        break;
      case !1:
        e.closePath();
    }
    (e.fill(), t.borderWidth > 0 && e.stroke());
  }
}
function Ct(e, t, n) {
  return (
    (n ||= 0.5),
    !t ||
      (e &&
        e.x > t.left - n &&
        e.x < t.right + n &&
        e.y > t.top - n &&
        e.y < t.bottom + n)
  );
}
function wt(e, t) {
  (e.save(),
    e.beginPath(),
    e.rect(t.left, t.top, t.right - t.left, t.bottom - t.top),
    e.clip());
}
function Tt(e) {
  e.restore();
}
function Et(e, t, n, r, i) {
  if (!t) return e.lineTo(n.x, n.y);
  if (i === `middle`) {
    let r = (t.x + n.x) / 2;
    (e.lineTo(r, t.y), e.lineTo(r, n.y));
  } else (i === `after`) == !!r ? e.lineTo(n.x, t.y) : e.lineTo(t.x, n.y);
  e.lineTo(n.x, n.y);
}
function Dt(e, t, n, r) {
  if (!t) return e.lineTo(n.x, n.y);
  e.bezierCurveTo(
    r ? t.cp1x : t.cp2x,
    r ? t.cp1y : t.cp2y,
    r ? n.cp2x : n.cp1x,
    r ? n.cp2y : n.cp1y,
    n.x,
    n.y,
  );
}
function Ot(e, t) {
  (t.translation && e.translate(t.translation[0], t.translation[1]),
    D(t.rotation) || e.rotate(t.rotation),
    t.color && (e.fillStyle = t.color),
    t.textAlign && (e.textAlign = t.textAlign),
    t.textBaseline && (e.textBaseline = t.textBaseline));
}
function kt(e, t, n, r, i) {
  if (i.strikethrough || i.underline) {
    let a = e.measureText(r),
      o = t - a.actualBoundingBoxLeft,
      s = t + a.actualBoundingBoxRight,
      c = n - a.actualBoundingBoxAscent,
      l = n + a.actualBoundingBoxDescent,
      u = i.strikethrough ? (c + l) / 2 : l;
    ((e.strokeStyle = e.fillStyle),
      e.beginPath(),
      (e.lineWidth = i.decorationWidth || 2),
      e.moveTo(o, u),
      e.lineTo(s, u),
      e.stroke());
  }
}
function At(e, t) {
  let n = e.fillStyle;
  ((e.fillStyle = t.color),
    e.fillRect(t.left, t.top, t.width, t.height),
    (e.fillStyle = n));
}
function jt(e, t, n, r, i, a = {}) {
  let o = O(t) ? t : [t],
    s = a.strokeWidth > 0 && a.strokeColor !== ``,
    c,
    l;
  for (e.save(), e.font = i.string, Ot(e, a), c = 0; c < o.length; ++c)
    ((l = o[c]),
      a.backdrop && At(e, a.backdrop),
      s &&
        (a.strokeColor && (e.strokeStyle = a.strokeColor),
        D(a.strokeWidth) || (e.lineWidth = a.strokeWidth),
        e.strokeText(l, n, r, a.maxWidth)),
      e.fillText(l, n, r, a.maxWidth),
      kt(e, n, r, l, a),
      (r += Number(i.lineHeight)));
  e.restore();
}
function Mt(e, t) {
  let { x: n, y: r, w: i, h: a, radius: o } = t;
  (e.arc(n + o.topLeft, r + o.topLeft, o.topLeft, 1.5 * H, H, !0),
    e.lineTo(n, r + a - o.bottomLeft),
    e.arc(n + o.bottomLeft, r + a - o.bottomLeft, o.bottomLeft, H, G, !0),
    e.lineTo(n + i - o.bottomRight, r + a),
    e.arc(
      n + i - o.bottomRight,
      r + a - o.bottomRight,
      o.bottomRight,
      G,
      0,
      !0,
    ),
    e.lineTo(n + i, r + o.topRight),
    e.arc(n + i - o.topRight, r + o.topRight, o.topRight, 0, -G, !0),
    e.lineTo(n + o.topLeft, r));
}
function Nt(e, t) {
  let n = (`` + e).match(ur);
  if (!n || n[1] === `normal`) return t * 1.2;
  switch (((e = +n[2]), n[3])) {
    case `px`:
      return e;
    case `%`:
      e /= 100;
  }
  return t * e;
}
function Pt(e, t) {
  let n = {},
    r = k(t),
    i = r ? Object.keys(t) : t,
    a = k(e) ? (r ? (n) => A(e[n], e[t[n]]) : (t) => e[t]) : () => e;
  for (let e of i) n[e] = fr(a(e));
  return n;
}
function Ft(e) {
  return Pt(e, { top: `y`, right: `x`, bottom: `y`, left: `x` });
}
function It(e) {
  return Pt(e, [`topLeft`, `topRight`, `bottomLeft`, `bottomRight`]);
}
function Lt(e) {
  let t = Ft(e);
  return ((t.width = t.left + t.right), (t.height = t.top + t.bottom), t);
}
function Rt(e, t) {
  ((e ||= {}), (t ||= lr.font));
  let n = A(e.size, t.size);
  typeof n == `string` && (n = parseInt(n, 10));
  let r = A(e.style, t.style);
  r &&
    !(`` + r).match(dr) &&
    (console.warn(`Invalid font style specified: "` + r + `"`), (r = void 0));
  let i = {
    family: A(e.family, t.family),
    lineHeight: Nt(A(e.lineHeight, t.lineHeight), n),
    size: n,
    style: r,
    weight: A(e.weight, t.weight),
    string: ``,
  };
  return ((i.string = gt(i)), i);
}
function zt(e, t, n, r) {
  let i = !0,
    a,
    o,
    s;
  for (a = 0, o = e.length; a < o; ++a)
    if (
      ((s = e[a]),
      s !== void 0 &&
        (t !== void 0 && typeof s == `function` && ((s = s(t)), (i = !1)),
        n !== void 0 && O(s) && ((s = s[n % s.length]), (i = !1)),
        s !== void 0))
    )
      return (r && !i && (r.cacheable = !1), s);
}
function Bt(e, t, n) {
  let { min: r, max: i } = e,
    a = Bn(t, (i - r) / 2),
    o = (e, t) => (n && e === 0 ? 0 : e + t);
  return { min: o(r, -Math.abs(a)), max: o(i, a) };
}
function Vt(e, t) {
  return Object.assign(Object.create(e), t);
}
function Ht(e, t = [``], n, r, i = () => e[0]) {
  let a = n || e;
  return (
    r === void 0 && (r = en(`_fallback`, e)),
    new Proxy(
      {
        [Symbol.toStringTag]: `Object`,
        _cacheable: !0,
        _scopes: e,
        _rootScopes: a,
        _fallback: r,
        _getTarget: i,
        override: (n) => Ht([n, ...e], t, a, r),
      },
      {
        deleteProperty(t, n) {
          return (delete t[n], delete t._keys, delete e[0][n], !0);
        },
        get(n, r) {
          return Wt(n, r, () => $t(r, t, e, n));
        },
        getOwnPropertyDescriptor(e, t) {
          return Reflect.getOwnPropertyDescriptor(e._scopes[0], t);
        },
        getPrototypeOf() {
          return Reflect.getPrototypeOf(e[0]);
        },
        has(e, t) {
          return tn(e).includes(t);
        },
        ownKeys(e) {
          return tn(e);
        },
        set(e, t, n) {
          let r = (e._storage ||= i());
          return ((e[t] = r[t] = n), delete e._keys, !0);
        },
      },
    )
  );
}
function I(e, t, n, r) {
  let i = {
    _cacheable: !1,
    _proxy: e,
    _context: t,
    _subProxy: n,
    _stack: new Set(),
    _descriptors: Ut(e, r),
    setContext: (t) => I(e, t, n, r),
    override: (i) => I(e.override(i), t, n, r),
  };
  return new Proxy(i, {
    deleteProperty(t, n) {
      return (delete t[n], delete e[n], !0);
    },
    get(e, t, n) {
      return Wt(e, t, () => Gt(e, t, n));
    },
    getOwnPropertyDescriptor(t, n) {
      return t._descriptors.allKeys
        ? Reflect.has(e, n)
          ? { enumerable: !0, configurable: !0 }
          : void 0
        : Reflect.getOwnPropertyDescriptor(e, n);
    },
    getPrototypeOf() {
      return Reflect.getPrototypeOf(e);
    },
    has(t, n) {
      return Reflect.has(e, n);
    },
    ownKeys() {
      return Reflect.ownKeys(e);
    },
    set(t, n, r) {
      return ((e[n] = r), delete t[n], !0);
    },
  });
}
function Ut(e, t = { scriptable: !0, indexable: !0 }) {
  let {
    _scriptable: n = t.scriptable,
    _indexable: r = t.indexable,
    _allKeys: i = t.allKeys,
  } = e;
  return {
    allKeys: i,
    scriptable: n,
    indexable: r,
    isScriptable: V(n) ? n : () => n,
    isIndexable: V(r) ? r : () => r,
  };
}
function Wt(e, t, n) {
  if (Object.prototype.hasOwnProperty.call(e, t) || t === `constructor`)
    return e[t];
  let r = n();
  return ((e[t] = r), r);
}
function Gt(e, t, n) {
  let { _proxy: r, _context: i, _subProxy: a, _descriptors: o } = e,
    s = r[t];
  return (
    V(s) && o.isScriptable(t) && (s = Kt(t, s, e, n)),
    O(s) && s.length && (s = qt(t, s, e, o.isIndexable)),
    mr(t, s) && (s = I(s, i, a && a[t], o)),
    s
  );
}
function Kt(e, t, n, r) {
  let { _proxy: i, _context: a, _subProxy: o, _stack: s } = n;
  if (s.has(e))
    throw Error(`Recursion detected: ` + Array.from(s).join(`->`) + `->` + e);
  s.add(e);
  let c = t(a, o || r);
  return (s.delete(e), mr(e, c) && (c = Xt(i._scopes, i, e, c)), c);
}
function qt(e, t, n, r) {
  let { _proxy: i, _context: a, _subProxy: o, _descriptors: s } = n;
  if (a.index !== void 0 && r(e)) return t[a.index % t.length];
  if (k(t[0])) {
    let n = t,
      r = i._scopes.filter((e) => e !== n);
    t = [];
    for (let c of n) {
      let n = Xt(r, i, e, c);
      t.push(I(n, a, o && o[e], s));
    }
  }
  return t;
}
function Jt(e, t, n) {
  return V(e) ? e(t, n) : e;
}
function Yt(e, t, n, r, i) {
  for (let a of t) {
    let t = hr(n, a);
    if (t) {
      e.add(t);
      let a = Jt(t._fallback, n, i);
      if (a !== void 0 && a !== n && a !== r) return a;
    } else if (t === !1 && r !== void 0 && n !== r) return null;
  }
  return !1;
}
function Xt(e, t, n, r) {
  let i = t._rootScopes,
    a = Jt(t._fallback, n, r),
    o = [...e, ...i],
    s = new Set();
  s.add(r);
  let c = Zt(s, o, n, a || n, r);
  return c === null ||
    (a !== void 0 && a !== n && ((c = Zt(s, o, a, c, r)), c === null))
    ? !1
    : Ht(Array.from(s), [``], i, a, () => Qt(t, n, r));
}
function Zt(e, t, n, r, i) {
  for (; n; ) n = Yt(e, t, n, r, i);
  return n;
}
function Qt(e, t, n) {
  let r = e._getTarget();
  t in r || (r[t] = {});
  let i = r[t];
  return O(i) && k(n) ? n : i || {};
}
function $t(e, t, n, r) {
  let i;
  for (let a of t)
    if (((i = en(pr(a, e), n)), i !== void 0))
      return mr(e, i) ? Xt(n, r, e, i) : i;
}
function en(e, t) {
  for (let n of t) {
    if (!n) continue;
    let t = n[e];
    if (t !== void 0) return t;
  }
}
function tn(e) {
  let t = e._keys;
  return ((t ||= e._keys = nn(e._scopes)), t);
}
function nn(e) {
  let t = new Set();
  for (let n of e)
    for (let e of Object.keys(n).filter((e) => !e.startsWith(`_`))) t.add(e);
  return Array.from(t);
}
function rn(e, t, n, r) {
  let i = e.skip ? t : e,
    a = t,
    o = n.skip ? t : n,
    s = Ke(a, i),
    c = Ke(o, a),
    l = s / (s + c),
    u = c / (s + c);
  ((l = isNaN(l) ? 0 : l), (u = isNaN(u) ? 0 : u));
  let d = r * l,
    f = r * u;
  return {
    previous: { x: a.x - d * (o.x - i.x), y: a.y - d * (o.y - i.y) },
    next: { x: a.x + f * (o.x - i.x), y: a.y + f * (o.y - i.y) },
  };
}
function an(e, t, n) {
  let r = e.length,
    i,
    a,
    o,
    s,
    c,
    l = Z(e, 0);
  for (let u = 0; u < r - 1; ++u)
    if (((c = l), (l = Z(e, u + 1)), c && l)) {
      if (Fe(t[u], 0, gr)) {
        n[u] = n[u + 1] = 0;
        continue;
      }
      ((i = n[u] / t[u]),
        (a = n[u + 1] / t[u]),
        (s = i ** 2 + a ** 2),
        !(s <= 9) &&
          ((o = 3 / Math.sqrt(s)),
          (n[u] = i * o * t[u]),
          (n[u + 1] = a * o * t[u])));
    }
}
function on(e, t, n = `x`) {
  let r = _r(n),
    i = e.length,
    a,
    o,
    s,
    c = Z(e, 0);
  for (let l = 0; l < i; ++l) {
    if (((o = s), (s = c), (c = Z(e, l + 1)), !s)) continue;
    let i = s[n],
      u = s[r];
    (o &&
      ((a = (i - o[n]) / 3),
      (s[`cp1${n}`] = i - a),
      (s[`cp1${r}`] = u - a * t[l])),
      c &&
        ((a = (c[n] - i) / 3),
        (s[`cp2${n}`] = i + a),
        (s[`cp2${r}`] = u + a * t[l])));
  }
}
function sn(e, t = `x`) {
  let n = _r(t),
    r = e.length,
    i = Array(r).fill(0),
    a = Array(r),
    o,
    s,
    c,
    l = Z(e, 0);
  for (o = 0; o < r; ++o)
    if (((s = c), (c = l), (l = Z(e, o + 1)), c)) {
      if (l) {
        let e = l[t] - c[t];
        i[o] = e === 0 ? 0 : (l[n] - c[n]) / e;
      }
      a[o] = s
        ? l
          ? qn(i[o - 1]) === qn(i[o])
            ? (i[o - 1] + i[o]) / 2
            : 0
          : i[o - 1]
        : i[o];
    }
  (an(e, i, a), on(e, a, t));
}
function cn(e, t, n) {
  return Math.max(Math.min(e, n), t);
}
function ln(e, t) {
  let n,
    r,
    i,
    a,
    o,
    s = Ct(e[0], t);
  for (n = 0, r = e.length; n < r; ++n)
    ((o = a),
      (a = s),
      (s = n < r - 1 && Ct(e[n + 1], t)),
      a &&
        ((i = e[n]),
        o &&
          ((i.cp1x = cn(i.cp1x, t.left, t.right)),
          (i.cp1y = cn(i.cp1y, t.top, t.bottom))),
        s &&
          ((i.cp2x = cn(i.cp2x, t.left, t.right)),
          (i.cp2y = cn(i.cp2y, t.top, t.bottom)))));
}
function un(e, t, n, r, i) {
  let a, o, s, c;
  if (
    (t.spanGaps && (e = e.filter((e) => !e.skip)),
    t.cubicInterpolationMode === `monotone`)
  )
    sn(e, i);
  else {
    let n = r ? e[e.length - 1] : e[0];
    for (a = 0, o = e.length; a < o; ++a)
      ((s = e[a]),
        (c = rn(n, s, e[Math.min(a + 1, o - +!r) % o], t.tension)),
        (s.cp1x = c.previous.x),
        (s.cp1y = c.previous.y),
        (s.cp2x = c.next.x),
        (s.cp2y = c.next.y),
        (n = s));
  }
  t.capBezierPoints && ln(e, n);
}
function dn() {
  return typeof window < `u` && typeof document < `u`;
}
function fn(e) {
  let t = e.parentNode;
  return (t && t.toString() === `[object ShadowRoot]` && (t = t.host), t);
}
function L(e, t, n) {
  let r;
  return (
    typeof e == `string`
      ? ((r = parseInt(e, 10)),
        e.indexOf(`%`) !== -1 && (r = (r / 100) * t.parentNode[n]))
      : (r = e),
    r
  );
}
function pn(e, t) {
  return Q(e).getPropertyValue(t);
}
function R(e, t, n) {
  let r = {};
  n = n ? `-` + n : ``;
  for (let i = 0; i < 4; i++) {
    let a = vr[i];
    r[a] = parseFloat(e[t + `-` + a + n]) || 0;
  }
  return ((r.width = r.left + r.right), (r.height = r.top + r.bottom), r);
}
function mn(e, t) {
  let n = e.touches,
    r = n && n.length ? n[0] : e,
    { offsetX: i, offsetY: a } = r,
    o = !1,
    s,
    c;
  if (yr(i, a, e.target)) ((s = i), (c = a));
  else {
    let e = t.getBoundingClientRect();
    ((s = r.clientX - e.left), (c = r.clientY - e.top), (o = !0));
  }
  return { x: s, y: c, box: o };
}
function hn(e, t) {
  if (`native` in e) return e;
  let { canvas: n, currentDevicePixelRatio: r } = t,
    i = Q(n),
    a = i.boxSizing === `border-box`,
    o = R(i, `padding`),
    s = R(i, `border`, `width`),
    { x: c, y: l, box: u } = mn(e, n),
    d = o.left + (u && s.left),
    f = o.top + (u && s.top),
    { width: p, height: m } = t;
  return (
    a && ((p -= o.width + s.width), (m -= o.height + s.height)),
    {
      x: Math.round((((c - d) / p) * n.width) / r),
      y: Math.round((((l - f) / m) * n.height) / r),
    }
  );
}
function gn(e, t, n) {
  let r, i;
  if (t === void 0 || n === void 0) {
    let a = e && fn(e);
    if (!a) ((t = e.clientWidth), (n = e.clientHeight));
    else {
      let e = a.getBoundingClientRect(),
        o = Q(a),
        s = R(o, `border`, `width`),
        c = R(o, `padding`);
      ((t = e.width - c.width - s.width),
        (n = e.height - c.height - s.height),
        (r = L(o.maxWidth, a, `clientWidth`)),
        (i = L(o.maxHeight, a, `clientHeight`)));
    }
  }
  return { width: t, height: n, maxWidth: r || W, maxHeight: i || W };
}
function _n(e, t, n, r) {
  let i = Q(e),
    a = R(i, `margin`),
    o = L(i.maxWidth, e, `clientWidth`) || W,
    s = L(i.maxHeight, e, `clientHeight`) || W,
    c = gn(e, t, n),
    { width: l, height: u } = c;
  if (i.boxSizing === `content-box`) {
    let e = R(i, `border`, `width`),
      t = R(i, `padding`);
    ((l -= t.width + e.width), (u -= t.height + e.height));
  }
  return (
    (l = Math.max(0, l - a.width)),
    (u = Math.max(0, r ? l / r : u - a.height)),
    (l = $(Math.min(l, o, c.maxWidth))),
    (u = $(Math.min(u, s, c.maxHeight))),
    l && !u && (u = $(l / 2)),
    (t !== void 0 || n !== void 0) &&
      r &&
      c.height &&
      u > c.height &&
      ((u = c.height), (l = $(Math.floor(u * r)))),
    { width: l, height: u }
  );
}
function vn(e, t, n) {
  let r = t || 1,
    i = $(e.height * r),
    a = $(e.width * r);
  ((e.height = $(e.height)), (e.width = $(e.width)));
  let o = e.canvas;
  return (
    o.style &&
      (n || (!o.style.height && !o.style.width)) &&
      ((o.style.height = `${e.height}px`), (o.style.width = `${e.width}px`)),
    e.currentDevicePixelRatio !== r || o.height !== i || o.width !== a
      ? ((e.currentDevicePixelRatio = r),
        (o.height = i),
        (o.width = a),
        e.ctx.setTransform(r, 0, 0, r, 0, 0),
        !0)
      : !1
  );
}
function yn(e, t) {
  let n = pn(e, t),
    r = n && n.match(/^(\d+)(\.\d+)?px$/);
  return r ? +r[1] : void 0;
}
function z(e, t, n, r) {
  return { x: e.x + n * (t.x - e.x), y: e.y + n * (t.y - e.y) };
}
function bn(e, t, n, r) {
  return {
    x: e.x + n * (t.x - e.x),
    y:
      r === `middle`
        ? n < 0.5
          ? e.y
          : t.y
        : r === `after`
          ? n < 1
            ? e.y
            : t.y
          : n > 0
            ? t.y
            : e.y,
  };
}
function xn(e, t, n, r) {
  let i = { x: e.cp2x, y: e.cp2y },
    a = { x: t.cp1x, y: t.cp1y },
    o = z(e, i, n),
    s = z(i, a, n),
    c = z(a, t, n);
  return z(z(o, s, n), z(s, c, n), n);
}
function Sn(e, t, n) {
  return e ? xr(t, n) : Sr();
}
function Cn(e, t) {
  let n, r;
  (t === `ltr` || t === `rtl`) &&
    ((n = e.canvas.style),
    (r = [n.getPropertyValue(`direction`), n.getPropertyPriority(`direction`)]),
    n.setProperty(`direction`, t, `important`),
    (e.prevTextDirection = r));
}
function wn(e, t) {
  t !== void 0 &&
    (delete e.prevTextDirection,
    e.canvas.style.setProperty(`direction`, t[0], t[1]));
}
function Tn(e) {
  return e === `angle`
    ? { between: Je, compare: qe, normalize: N }
    : { between: Xe, compare: (e, t) => e - t, normalize: (e) => e };
}
function En({ start: e, end: t, count: n, loop: r, style: i }) {
  return {
    start: e % n,
    end: t % n,
    loop: r && (t - e + 1) % n === 0,
    style: i,
  };
}
function Dn(e, t, n) {
  let { property: r, start: i, end: a } = n,
    { between: o, normalize: s } = Tn(r),
    c = t.length,
    { start: l, end: u, loop: d } = e,
    f,
    p;
  if (d) {
    for (l += c, u += c, f = 0, p = c; f < p && o(s(t[l % c][r]), i, a); ++f)
      (l--, u--);
    ((l %= c), (u %= c));
  }
  return (u < l && (u += c), { start: l, end: u, loop: d, style: e.style });
}
function On(e, t, n) {
  if (!n) return [e];
  let { property: r, start: i, end: a } = n,
    o = t.length,
    { compare: s, between: c, normalize: l } = Tn(r),
    { start: u, end: d, loop: f, style: p } = Dn(e, t, n),
    m = [],
    h = !1,
    g = null,
    _,
    v,
    y,
    ee = () => c(i, y, _) && s(i, y) !== 0,
    te = () => s(a, _) === 0 || c(a, y, _),
    ne = () => h || ee(),
    re = () => !h || te();
  for (let e = u, n = u; e <= d; ++e)
    ((v = t[e % o]),
      !v.skip &&
        ((_ = l(v[r])),
        _ !== y &&
          ((h = c(_, i, a)),
          g === null && ne() && (g = s(_, i) === 0 ? e : n),
          g !== null &&
            re() &&
            (m.push(En({ start: g, end: e, loop: f, count: o, style: p })),
            (g = null)),
          (n = e),
          (y = _))));
  return (
    g !== null && m.push(En({ start: g, end: d, loop: f, count: o, style: p })),
    m
  );
}
function kn(e, t) {
  let n = [],
    r = e.segments;
  for (let i = 0; i < r.length; i++) {
    let a = On(r[i], e.points, t);
    a.length && n.push(...a);
  }
  return n;
}
function An(e, t, n, r) {
  let i = 0,
    a = t - 1;
  if (n && !r) for (; i < t && !e[i].skip; ) i++;
  for (; i < t && e[i].skip; ) i++;
  for (i %= t, n && (a += i); a > i && e[a % t].skip; ) a--;
  return ((a %= t), { start: i, end: a });
}
function jn(e, t, n, r) {
  let i = e.length,
    a = [],
    o = t,
    s = e[t],
    c;
  for (c = t + 1; c <= n; ++c) {
    let n = e[c % i];
    (n.skip || n.stop
      ? s.skip ||
        ((r = !1),
        a.push({ start: t % i, end: (c - 1) % i, loop: r }),
        (t = o = n.stop ? c : null))
      : ((o = c), s.skip && (t = c)),
      (s = n));
  }
  return (o !== null && a.push({ start: t % i, end: o % i, loop: r }), a);
}
function Mn(e, t) {
  let n = e.points,
    r = e.options.spanGaps,
    i = n.length;
  if (!i) return [];
  let a = !!e._loop,
    { start: o, end: s } = An(n, i, a, r);
  return r === !0
    ? Nn(e, [{ start: o, end: s, loop: a }], n, t)
    : Nn(
        e,
        jn(n, o, s < o ? s + i : s, !!e._fullLoop && o === 0 && s === i - 1),
        n,
        t,
      );
}
function Nn(e, t, n, r) {
  return !r || !r.setContext || !n ? t : Pn(e, t, n, r);
}
function Pn(e, t, n, r) {
  let i = e._chart.getContext(),
    a = Fn(e.options),
    {
      _datasetIndex: o,
      options: { spanGaps: s },
    } = e,
    c = n.length,
    l = [],
    u = a,
    d = t[0].start,
    f = d;
  function p(e, t, r, i) {
    let a = s ? -1 : 1;
    if (e !== t) {
      for (e += c; n[e % c].skip; ) e -= a;
      for (; n[t % c].skip; ) t += a;
      e % c !== t % c &&
        (l.push({ start: e % c, end: t % c, loop: r, style: i }),
        (u = i),
        (d = t % c));
    }
  }
  for (let e of t) {
    d = s ? d : e.start;
    let t = n[d % c],
      a;
    for (f = d + 1; f <= e.end; f++) {
      let s = n[f % c];
      ((a = Fn(
        r.setContext(
          Vt(i, {
            type: `segment`,
            p0: t,
            p1: s,
            p0DataIndex: (f - 1) % c,
            p1DataIndex: f % c,
            datasetIndex: o,
          }),
        ),
      )),
        In(a, u) && p(d, f - 1, e.loop, u),
        (t = s),
        (u = a));
    }
    d < f - 1 && p(d, f - 1, e.loop, u);
  }
  return l;
}
function Fn(e) {
  return {
    backgroundColor: e.backgroundColor,
    borderCapStyle: e.borderCapStyle,
    borderDash: e.borderDash,
    borderDashOffset: e.borderDashOffset,
    borderJoinStyle: e.borderJoinStyle,
    borderWidth: e.borderWidth,
    borderColor: e.borderColor,
  };
}
function In(e, t) {
  if (!t) return !1;
  let n = [],
    r = function (e, t) {
      return ot(t) ? (n.includes(t) || n.push(t), n.indexOf(t)) : t;
    };
  return JSON.stringify(e, r) !== JSON.stringify(t, r);
}
function B(e, t, n) {
  return e.options.clip ? e[n] : t[n];
}
function Ln(e, t) {
  let { xScale: n, yScale: r } = e;
  return n && r
    ? {
        left: B(n, t, `left`),
        right: B(n, t, `right`),
        top: B(r, t, `top`),
        bottom: B(r, t, `bottom`),
      }
    : t;
}
function Rn(e, t) {
  let n = t._clip;
  if (n.disabled) return !1;
  let r = Ln(t, e.chartArea);
  return {
    left: n.left === !1 ? 0 : r.left - (n.left === !0 ? 0 : n.left),
    right: n.right === !1 ? e.width : r.right + (n.right === !0 ? 0 : n.right),
    top: n.top === !1 ? 0 : r.top - (n.top === !0 ? 0 : n.top),
    bottom:
      n.bottom === !1 ? e.height : r.bottom + (n.bottom === !0 ? 0 : n.bottom),
  };
}
var zn,
  Bn,
  Vn,
  Hn,
  V,
  Un,
  H,
  U,
  Wn,
  W,
  Gn,
  G,
  K,
  Kn,
  q,
  qn,
  J,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  Y,
  $n,
  er,
  X,
  tr,
  nr,
  rr,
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
  mr,
  hr,
  gr,
  Z,
  _r,
  Q,
  vr,
  yr,
  $,
  br,
  xr,
  Sr;
function Cr() {
  return (Cr = e(() => {
    (ye(),
      (zn = (() => {
        let e = 0;
        return () => e++;
      })()),
      (Bn = (e, t) =>
        typeof e == `string` && e.endsWith(`%`)
          ? (parseFloat(e) / 100) * t
          : +e),
      (Vn = { "": (e) => e, x: (e) => e.x, y: (e) => e.y }),
      (Hn = (e) => e !== void 0),
      (V = (e) => typeof e == `function`),
      (Un = (e, t) => {
        if (e.size !== t.size) return !1;
        for (let n of e) if (!t.has(n)) return !1;
        return !0;
      }),
      (H = Math.PI),
      (U = 2 * H),
      (Wn = U + H),
      (W = 1 / 0),
      (Gn = H / 180),
      (G = H / 2),
      (K = H / 4),
      (Kn = (H * 2) / 3),
      (q = Math.log10),
      (qn = Math.sign),
      (J = (e, t, n, r) =>
        Ze(
          e,
          n,
          r
            ? (r) => {
                let i = e[r][t];
                return i < n || (i === n && e[r + 1][t] === n);
              }
            : (r) => e[r][t] < n,
        )),
      (Jn = (e, t, n) => Ze(e, n, (r) => e[r][t] >= n)),
      (Yn = [`push`, `pop`, `shift`, `splice`, `unshift`]),
      (Xn = (function () {
        return typeof window > `u`
          ? function (e) {
              return e();
            }
          : window.requestAnimationFrame;
      })()),
      (Zn = (e) => (e === `start` ? `left` : e === `end` ? `right` : `center`)),
      (Qn = (e, t, n) => (e === `start` ? t : e === `end` ? n : (t + n) / 2)),
      (Y = (e) => e === 0 || e === 1),
      ($n = (e, t, n) => -(2 ** (10 * --e) * Math.sin(((e - t) * U) / n))),
      (er = (e, t, n) => 2 ** (-10 * e) * Math.sin(((e - t) * U) / n) + 1),
      (X = {
        linear: (e) => e,
        easeInQuad: (e) => e * e,
        easeOutQuad: (e) => -e * (e - 2),
        easeInOutQuad: (e) =>
          (e /= 0.5) < 1 ? 0.5 * e * e : -0.5 * (--e * (e - 2) - 1),
        easeInCubic: (e) => e * e * e,
        easeOutCubic: (e) => --e * e * e + 1,
        easeInOutCubic: (e) =>
          (e /= 0.5) < 1 ? 0.5 * e * e * e : 0.5 * ((e -= 2) * e * e + 2),
        easeInQuart: (e) => e * e * e * e,
        easeOutQuart: (e) => -(--e * e * e * e - 1),
        easeInOutQuart: (e) =>
          (e /= 0.5) < 1
            ? 0.5 * e * e * e * e
            : -0.5 * ((e -= 2) * e * e * e - 2),
        easeInQuint: (e) => e * e * e * e * e,
        easeOutQuint: (e) => --e * e * e * e * e + 1,
        easeInOutQuint: (e) =>
          (e /= 0.5) < 1
            ? 0.5 * e * e * e * e * e
            : 0.5 * ((e -= 2) * e * e * e * e + 2),
        easeInSine: (e) => -Math.cos(e * G) + 1,
        easeOutSine: (e) => Math.sin(e * G),
        easeInOutSine: (e) => -0.5 * (Math.cos(H * e) - 1),
        easeInExpo: (e) => (e === 0 ? 0 : 2 ** (10 * (e - 1))),
        easeOutExpo: (e) => (e === 1 ? 1 : -(2 ** (-10 * e)) + 1),
        easeInOutExpo: (e) =>
          Y(e)
            ? e
            : e < 0.5
              ? 0.5 * 2 ** (10 * (e * 2 - 1))
              : 0.5 * (-(2 ** (-10 * (e * 2 - 1))) + 2),
        easeInCirc: (e) => (e >= 1 ? e : -(Math.sqrt(1 - e * e) - 1)),
        easeOutCirc: (e) => Math.sqrt(1 - --e * e),
        easeInOutCirc: (e) =>
          (e /= 0.5) < 1
            ? -0.5 * (Math.sqrt(1 - e * e) - 1)
            : 0.5 * (Math.sqrt(1 - (e -= 2) * e) + 1),
        easeInElastic: (e) => (Y(e) ? e : $n(e, 0.075, 0.3)),
        easeOutElastic: (e) => (Y(e) ? e : er(e, 0.075, 0.3)),
        easeInOutElastic(e) {
          let t = 0.1125,
            n = 0.45;
          return Y(e)
            ? e
            : e < 0.5
              ? 0.5 * $n(e * 2, t, n)
              : 0.5 + 0.5 * er(e * 2 - 1, t, n);
        },
        easeInBack(e) {
          return e * e * (2.70158 * e - 1.70158);
        },
        easeOutBack(e) {
          return --e * e * (2.70158 * e + 1.70158) + 1;
        },
        easeInOutBack(e) {
          let t = 1.70158;
          return (e /= 0.5) < 1
            ? 0.5 * (e * e * (((t *= 1.525) + 1) * e - t))
            : 0.5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
        },
        easeInBounce: (e) => 1 - X.easeOutBounce(1 - e),
        easeOutBounce(e) {
          let t = 7.5625,
            n = 2.75;
          return e < 1 / n
            ? t * e * e
            : e < 2 / n
              ? t * (e -= 1.5 / n) * e + 0.75
              : e < 2.5 / n
                ? t * (e -= 2.25 / n) * e + 0.9375
                : t * (e -= 2.625 / n) * e + 0.984375;
        },
        easeInOutBounce: (e) =>
          e < 0.5
            ? X.easeInBounce(e * 2) * 0.5
            : X.easeOutBounce(e * 2 - 1) * 0.5 + 0.5,
      }),
      (tr = [`x`, `y`, `borderWidth`, `radius`, `tension`]),
      (nr = [`color`, `borderColor`, `backgroundColor`]),
      (rr = new Map()),
      (ir = {
        values(e) {
          return O(e) ? e : `` + e;
        },
        numeric(e, t, n) {
          if (e === 0) return `0`;
          let r = this.chart.options.locale,
            i,
            a = e;
          if (n.length > 1) {
            let t = Math.max(
              Math.abs(n[0].value),
              Math.abs(n[n.length - 1].value),
            );
            ((t < 1e-4 || t > 0x38d7ea4c68000) && (i = `scientific`),
              (a = pt(e, n)));
          }
          let o = q(Math.abs(a)),
            s = isNaN(o) ? 1 : Math.max(Math.min(-1 * Math.floor(o), 20), 0),
            c = {
              notation: i,
              minimumFractionDigits: s,
              maximumFractionDigits: s,
            };
          return (Object.assign(c, this.options.ticks.format), ft(e, r, c));
        },
        logarithmic(e, t, n) {
          if (e === 0) return `0`;
          let r = n[t].significand || e / 10 ** Math.floor(q(e));
          return [1, 2, 3, 5, 10, 15].includes(r) || t > 0.8 * n.length
            ? ir.numeric.call(this, e, t, n)
            : ``;
        },
      }),
      (ar = { formatters: ir }),
      (or = Object.create(null)),
      (sr = Object.create(null)),
      (cr = class {
        constructor(e, t) {
          ((this.animation = void 0),
            (this.backgroundColor = `rgba(0,0,0,0.1)`),
            (this.borderColor = `rgba(0,0,0,0.1)`),
            (this.color = `#666`),
            (this.datasets = {}),
            (this.devicePixelRatio = (e) =>
              e.chart.platform.getDevicePixelRatio()),
            (this.elements = {}),
            (this.events = [
              `mousemove`,
              `mouseout`,
              `click`,
              `touchstart`,
              `touchmove`,
            ]),
            (this.font = {
              family: `'Helvetica Neue', 'Helvetica', 'Arial', sans-serif`,
              size: 12,
              style: `normal`,
              lineHeight: 1.2,
              weight: null,
            }),
            (this.hover = {}),
            (this.hoverBackgroundColor = (e, t) => ct(t.backgroundColor)),
            (this.hoverBorderColor = (e, t) => ct(t.borderColor)),
            (this.hoverColor = (e, t) => ct(t.color)),
            (this.indexAxis = `x`),
            (this.interaction = {
              mode: `nearest`,
              intersect: !0,
              includeInvisible: !1,
            }),
            (this.maintainAspectRatio = !0),
            (this.onHover = null),
            (this.onClick = null),
            (this.parsing = !0),
            (this.plugins = {}),
            (this.responsive = !0),
            (this.scale = void 0),
            (this.scales = {}),
            (this.showLine = !0),
            (this.drawActiveElementsOnTop = !0),
            this.describe(e),
            this.apply(t));
        }
        set(e, t) {
          return ht(this, e, t);
        }
        get(e) {
          return F(this, e);
        }
        describe(e, t) {
          return ht(sr, e, t);
        }
        override(e, t) {
          return ht(or, e, t);
        }
        route(e, t, n, r) {
          let i = F(this, e),
            a = F(this, n),
            o = `_` + t;
          Object.defineProperties(i, {
            [o]: { value: i[t], writable: !0 },
            [t]: {
              enumerable: !0,
              get() {
                let e = this[o],
                  t = a[r];
                return k(e) ? Object.assign({}, t, e) : A(e, t);
              },
              set(e) {
                this[o] = e;
              },
            },
          });
        }
        apply(e) {
          e.forEach((e) => e(this));
        }
      }),
      (lr = new cr(
        {
          _scriptable: (e) => !e.startsWith(`on`),
          _indexable: (e) => e !== `events`,
          hover: { _fallback: `interaction` },
          interaction: { _scriptable: !1, _indexable: !1 },
        },
        [lt, ut, mt],
      )),
      (ur = /^(normal|(\d+(?:\.\d+)?)(px|em|%)?)$/),
      (dr =
        /^(normal|italic|initial|inherit|unset|(oblique( -?[0-9]?[0-9]deg)?))$/),
      (fr = (e) => +e || 0),
      (pr = (e, t) => (e ? e + Ne(t) : t)),
      (mr = (e, t) =>
        k(t) &&
        e !== `adapters` &&
        (Object.getPrototypeOf(t) === null || t.constructor === Object)),
      (hr = (e, t) =>
        e === !0 ? t : typeof e == `string` ? Me(t, e) : void 0),
      (gr = 2 ** -52 || 1e-14),
      (Z = (e, t) => t < e.length && !e[t].skip && e[t]),
      (_r = (e) => (e === `x` ? `y` : `x`)),
      (Q = (e) => e.ownerDocument.defaultView.getComputedStyle(e, null)),
      (vr = [`top`, `right`, `bottom`, `left`]),
      (yr = (e, t, n) => (e > 0 || t > 0) && (!n || !n.shadowRoot)),
      ($ = (e) => Math.round(e * 10) / 10),
      (br = (function () {
        let e = !1;
        try {
          let t = {
            get passive() {
              return ((e = !0), !1);
            },
          };
          dn() &&
            (window.addEventListener(`test`, null, t),
            window.removeEventListener(`test`, null, t));
        } catch {}
        return e;
      })()),
      (xr = function (e, t) {
        return {
          x(n) {
            return e + e + t - n;
          },
          setWidth(e) {
            t = e;
          },
          textAlign(e) {
            return e === `center` ? e : e === `right` ? `left` : `right`;
          },
          xPlus(e, t) {
            return e - t;
          },
          leftForLtr(e, t) {
            return e - t;
          },
        };
      }),
      (Sr = function () {
        return {
          x(e) {
            return e;
          },
          setWidth(e) {},
          textAlign(e) {
            return e;
          },
          xPlus(e, t) {
            return e + t;
          },
          leftForLtr(e, t) {
            return e;
          },
        };
      }));
  }))();
}
export {
  sr as $,
  Ze as A,
  Me as At,
  Zn as B,
  He as Bt,
  it as C,
  be as Ct,
  Ct as D,
  jt as Dt,
  dn as E,
  yn as Et,
  Jn as F,
  br as Ft,
  Ce as G,
  A as Gt,
  Mt as H,
  zn as Ht,
  at as I,
  nt as It,
  st as J,
  bt as K,
  Ve as L,
  Ue as Lt,
  _t as M,
  vn as Mt,
  N,
  Un as Nt,
  P as O,
  Xn as Ot,
  z as P,
  qn as Pt,
  Hn as Q,
  bn as R,
  Rt,
  fn as S,
  Ie as St,
  Pe as T,
  or as Tt,
  Fe as U,
  Tt as Ut,
  un as V,
  It as Vt,
  Be as W,
  et as Wt,
  rt as X,
  Vt as Y,
  lr as Z,
  We as _,
  k as _t,
  Bt as a,
  ft as at,
  Le as b,
  M as bt,
  Je as c,
  _n as ct,
  Dt as d,
  Cr as dt,
  Ke as et,
  xn as f,
  O as ft,
  Ht as g,
  xe as gt,
  Mn as h,
  ze as ht,
  ar as i,
  Se as it,
  J as j,
  wn as jt,
  vt as k,
  zt as kt,
  tt as l,
  hn as lt,
  Ne as m,
  D as mt,
  H as n,
  we as nt,
  yt as o,
  Ge as ot,
  kn as p,
  V as pt,
  wt as q,
  U as r,
  X as rt,
  Qn as s,
  Rn as st,
  G as t,
  xt as tt,
  I as u,
  Sn as ut,
  Ut as v,
  $e as vt,
  Ye as w,
  Cn as wt,
  Qe as x,
  Oe as xt,
  Te as y,
  q as yt,
  Et as z,
  Lt as zt,
};
//# sourceMappingURL=helpers.dataset-876f4b17664a.js.map
