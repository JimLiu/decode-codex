import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  W as t,
  n,
  t as r,
  u as i,
} from "./CompilerIntrinsics-6c455d02932c.js";
var a = e((e, t) => {
    t.exports = i();
  }),
  o = e((e, t) => {
    ((t.path = `valdi_core/src/Device`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.Device = void 0));
    var i = n().getValdiRuntime(),
      o = a(),
      s = r(),
      c = class {
        constructor(e) {
          this.maker = e;
        }
        get() {
          return (
            this.value === void 0 && (this.value = this.maker()),
            this.value
          );
        }
        invalidate() {
          this.value = void 0;
        }
      },
      l = new c(o.getSystemType),
      u = new c(
        o.getSystemVersion !== null && o.getSystemVersion !== void 0
          ? o.getSystemVersion
          : () => `0`,
      ),
      d = new c(o.getModel),
      f = new c(o.getDisplayWidth),
      p = new c(o.getDisplayHeight),
      m = new c(o.getDisplayScale),
      h = new c(o.getWindowWidth),
      g = new c(o.getWindowHeight),
      _ = new c(o.getDisplayLeftInset),
      v = new c(o.getDisplayRightInset),
      y = new c(o.getDisplayTopInset),
      b = new c(o.getDisplayBottomInset),
      x = new c(
        o.getDeviceLocales !== null && o.getDeviceLocales !== void 0
          ? o.getDeviceLocales
          : () => [],
      ),
      S = new c(
        o.getLocaleUsesMetricSystem !== null &&
        o.getLocaleUsesMetricSystem !== void 0
          ? o.getLocaleUsesMetricSystem
          : () => !1,
      ),
      C = new c(
        o.getTimeZoneName !== null && o.getTimeZoneName !== void 0
          ? o.getTimeZoneName
          : () => `unknown`,
      ),
      w = new c(
        o.isDesktop !== null && o.isDesktop !== void 0 ? o.isDesktop : () => !1,
      ),
      T = new c(o.isWeb !== null && o.isWeb !== void 0 ? o.isWeb : () => !1),
      E = new c(O),
      D = [`ar`, `he`, `fa`, `ur`, `yi`, `ps`, `sd`, `ckb`];
    function O() {
      let e =
        (o.getDeviceLocales === null || o.getDeviceLocales === void 0
          ? void 0
          : (0, o.getDeviceLocales)()) ?? [];
      if (e.length === 0) return !1;
      let t = e[0].split(`-`)[0].toLowerCase();
      return D.includes(t);
    }
    var k = !1,
      A = {},
      j = {};
    ((0, o.observeDisplayInsetChange)(() => {
      (f.invalidate(),
        p.invalidate(),
        h.invalidate(),
        g.invalidate(),
        m.invalidate(),
        _.invalidate(),
        v.invalidate(),
        y.invalidate(),
        b.invalidate());
    }),
      (0, o.observeDarkMode)((e) => {
        k = e;
      }));
    function M(e) {
      return {
        cancel: () => {
          (e.cancel && e.cancel(), (e.cancel = void 0));
        },
      };
    }
    var N;
    (function (e) {
      function t() {
        return l.get() === `android`;
      }
      e.isAndroid = t;
      function n() {
        return l.get() === `ios`;
      }
      e.isIOS = n;
      function r() {
        return w.get();
      }
      e.isDesktop = r;
      function a() {
        return T.get();
      }
      e.isWeb = a;
      function c() {
        return l.get();
      }
      e.getSystemType = c;
      function D(e) {
        o.copyToClipBoard && (0, o.copyToClipBoard)(e);
      }
      e.copyToClipBoard = D;
      function O(e) {
        if (!(e instanceof Uint8Array) || e.byteLength === 0)
          throw TypeError(
            `Clipboard images must contain non-empty encoded image bytes.`,
          );
        if (!(0, s.isVersionAtLeast)(50) || o.copyImageToClipboard === void 0)
          throw Error(
            `The current Valdi host does not support copying images to the clipboard.`,
          );
        (0, o.copyImageToClipboard)(e);
      }
      e.copyImageToClipboard = O;
      function N() {
        return u.get();
      }
      e.getSystemVersion = N;
      function P() {
        return d.get();
      }
      e.getModel = P;
      function F() {
        return f.get();
      }
      e.getDisplayWidth = F;
      function I() {
        return p.get();
      }
      e.getDisplayHeight = I;
      function L() {
        return m.get();
      }
      e.getDisplayScale = L;
      function R() {
        return h.get();
      }
      e.getWindowWidth = R;
      function z() {
        return g.get();
      }
      e.getWindowHeight = z;
      function B() {
        return _.get();
      }
      e.getDisplayLeftInset = B;
      function V() {
        return v.get();
      }
      e.getDisplayRightInset = V;
      function H() {
        return y.get();
      }
      e.getDisplayTopInset = H;
      function U() {
        return b.get();
      }
      e.getDisplayBottomInset = U;
      function W() {
        return x.get();
      }
      e.getDeviceLocales = W;
      function G() {
        return S.get();
      }
      e.getLocaleUsesMetricSystem = G;
      function K() {
        return E.get();
      }
      e.isRTL = K;
      function q() {
        return C.get();
      }
      e.getTimeZoneName = q;
      function J(e) {
        let t = A[e ?? ``];
        return (
          t === void 0 &&
            (o.getTimeZoneRawSecondsFromGMT
              ? (t = (0, o.getTimeZoneRawSecondsFromGMT)(e))
              : (i.isLoggingEnabled &&
                  console.error(
                    `Device.getTimeZoneRawSecondsFromGMT not implemented`,
                  ),
                (t = 0))),
          t
        );
      }
      e.getTimeZoneRawSecondsFromGMT = J;
      function Y(e) {
        let t = j[e ?? ``];
        return (
          t === void 0 &&
            (o.getTimeZoneDstSecondsFromGMT
              ? (t = (0, o.getTimeZoneDstSecondsFromGMT)(e))
              : (i.isLoggingEnabled &&
                  console.error(
                    `Device.getTimeZoneDstSecondsFromGMT not implemented`,
                  ),
                (t = 0))),
          t
        );
      }
      e.getTimeZoneDstSecondsFromGMT = Y;
      function X() {
        return (
          (o.getUptimeMs === null || o.getUptimeMs === void 0
            ? void 0
            : (0, o.getUptimeMs)()) ?? 0
        );
      }
      e.getUptimeMs = X;
      function Z() {
        return k;
      }
      e.isDarkMode = Z;
      function Q(e) {
        return o.observeDisplayInsetChange
          ? M((0, o.observeDisplayInsetChange)(e))
          : (i.isLoggingEnabled &&
              console.error(`Device.observeDisplayInsetChange not implemented`),
            e(),
            { cancel: () => {} });
      }
      e.observeDisplayInsetChange = Q;
      function $(e) {
        return o.observeDisplaySizeChange
          ? M((0, o.observeDisplaySizeChange)(e))
          : (e(), { cancel: () => {} });
      }
      e.observeDisplaySizeChange = $;
      function ee(e) {
        return o.observeDarkMode
          ? M((0, o.observeDarkMode)(e))
          : (i.isLoggingEnabled &&
              console.error(`Device.observeDarkMode not implemented`),
            e(!1),
            { cancel: () => {} });
      }
      e.observeDarkMode = ee;
      function te(e) {
        o.setBackButtonObserver && (0, o.setBackButtonObserver)(e);
      }
      e.setBackButtonObserver = te;
      function ne(e) {
        o.performHapticFeedback && (0, o.performHapticFeedback)(e);
      }
      e.performHapticFeedback = ne;
    })(N || (e.Device = N = {}));
  }),
  s = e((e, t) => {
    ((t.path = `valdi_core/src/localization/Locale`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.Locale = void 0),
      (e.Locale = class e {
        constructor(e, t) {
          ((this.language = e.toLowerCase()), (this.region = t?.toUpperCase()));
        }
        toString() {
          return this.region
            ? `${this.language}-${this.region}`
            : this.language;
        }
        static parse(t) {
          let n = t.split(`-`);
          return new e(n[0], n[1]);
        }
      }));
  }),
  c = e((e, n) => {
    ((n.path = `valdi_core/src/localization/LocaleResolver`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.resolveLocale =
        e.createLocalePreloader =
        e.getCurrentLocales =
        e.setCurrentLocale =
          void 0));
    var r = t(),
      i = o(),
      a = s(),
      c = {
        "es-419": `es`,
        id: `id-ID`,
        in: `id-ID`,
        zh: `zh-Hans`,
        "zh-cn": `zh-Hans`,
        "zh-sg": `zh-Hans`,
        "zh-hans": `zh-Hans`,
        "zh-hans-cn": `zh-Hans`,
        "zh-tw": `zh-Hant`,
        "zh-hant": `zh-Hant`,
        "zh-hant-tw": `zh-Hant`,
        "zh-hant-hk": `zh-HK`,
      },
      l;
    function u(e) {
      l = e === void 0 ? void 0 : a.Locale.parse(e);
    }
    e.setCurrentLocale = u;
    function d() {
      if (l !== void 0) return [l];
      let e = i.Device.getDeviceLocales();
      if (e.length) return e.map(a.Locale.parse);
      if (typeof Intl < `u`) {
        let e = Intl.DateTimeFormat().resolvedOptions().locale;
        return [a.Locale.parse(e)];
      }
      return [];
    }
    e.getCurrentLocales = d;
    function f(e) {
      let t = Object.create(null),
        n = Object.create(null);
      for (let r of Object.keys(e)) {
        let e = r.toLowerCase(),
          i = a.Locale.parse(r).language;
        ((t[e] = r), n[i] === void 0 && (n[i] = r));
      }
      let i = 0;
      return (o) =>
        r.__awaiter(this, void 0, void 0, function* () {
          let r = ++i,
            s = o.replace(/_/g, `-`).toLowerCase(),
            l = a.Locale.parse(s).language,
            d =
              t[s] ||
              t[c[s]?.toLowerCase()] ||
              t[l] ||
              t[c[l]?.toLowerCase()] ||
              n[l] ||
              `en`,
            f = e[d];
          return (f !== void 0 && (yield f()), r === i && u(d), d);
        });
    }
    e.createLocalePreloader = f;
    var p = 1e5;
    function m(e) {
      return e.language === `en`;
    }
    function h(e, t, n) {
      if (e.language === t.language) {
        let r = p * n;
        return e.region === t.region ? r + 3 : r + 2;
      }
      return +!!m(t);
    }
    function g(e, t) {
      let n = -1,
        r = 0,
        i = 0;
      for (let a of t) {
        if (e.length > 0) {
          let t = e.length;
          for (let o of e) {
            let e = h(o, a, t);
            (e > r && ((n = i), (r = e)), t--);
          }
        } else if (m(a)) return i;
        i++;
      }
      return n;
    }
    e.resolveLocale = g;
  });
export { a as i, s as n, o as r, c as t };
//# sourceMappingURL=LocaleResolver-18772a29cc05.js.map
