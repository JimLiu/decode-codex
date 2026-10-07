import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  "@babel/helpers - typeof";
  return (
    (t =
      typeof Symbol == `function` && typeof Symbol.iterator == `symbol`
        ? function (e) {
            return typeof e;
          }
        : function (e) {
            return e &&
              typeof Symbol == `function` &&
              e.constructor === Symbol &&
              e !== Symbol.prototype
              ? `symbol`
              : typeof e;
          }),
    t(e)
  );
}
var n, r, i, a, o, s, c, l, u, d, f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((n = `basil`),
      (r = function (e) {
        return e === 3 ? `v3` : e;
      }),
      (i = `https://js.stripe.com`),
      (a = `${i}/${n}/stripe.js`),
      (o = /^https:\/\/js\.stripe\.com\/v3\/?(\?.*)?$/),
      (s = /^https:\/\/js\.stripe\.com\/(v3|[a-z]+)\/stripe\.js(\?.*)?$/),
      (c = `loadStripe.setLoadParameters was called but an existing Stripe.js script already exists in the document; existing script parameters will be used`),
      (l = function (e) {
        return o.test(e) || s.test(e);
      }),
      (u = function () {
        for (
          var e = document.querySelectorAll(`script[src^="${i}"]`), t = 0;
          t < e.length;
          t++
        ) {
          var n = e[t];
          if (l(n.src)) return n;
        }
        return null;
      }),
      (d = function (e) {
        var t =
            e && !e.advancedFraudSignals ? `?advancedFraudSignals=false` : ``,
          n = document.createElement(`script`);
        n.src = `${a}${t}`;
        var r = document.head || document.body;
        if (!r)
          throw Error(
            `Expected document.body not to be null. Stripe.js requires a <body> element.`,
          );
        return (r.appendChild(n), n);
      }),
      (f = function (e, t) {
        e &&
          e._registerWrapper &&
          e._registerWrapper({
            name: `stripe-js`,
            version: `7.10.0`,
            startTime: t,
          });
      }),
      (p = null),
      (m = null),
      (h = null),
      (g = function (e) {
        return function (t) {
          e(Error(`Failed to load Stripe.js`, { cause: t }));
        };
      }),
      (_ = function (e, t) {
        return function () {
          window.Stripe
            ? e(window.Stripe)
            : t(Error(`Stripe.js not available`));
        };
      }),
      (v = function (e) {
        return p === null
          ? ((p = new Promise(function (t, n) {
              if (typeof window > `u` || typeof document > `u`) {
                t(null);
                return;
              }
              if ((window.Stripe && e && console.warn(c), window.Stripe)) {
                t(window.Stripe);
                return;
              }
              try {
                var r = u();
                if (r && e) console.warn(c);
                else if (!r) r = d(e);
                else if (r && h !== null && m !== null) {
                  var i;
                  (r.removeEventListener(`load`, h),
                    r.removeEventListener(`error`, m),
                    (i = r.parentNode) == null || i.removeChild(r),
                    (r = d(e)));
                }
                ((h = _(t, n)),
                  (m = g(n)),
                  r.addEventListener(`load`, h),
                  r.addEventListener(`error`, m));
              } catch (e) {
                n(e);
                return;
              }
            })),
            p.catch(function (e) {
              return ((p = null), Promise.reject(e));
            }))
          : p;
      }),
      (y = function (e, t, i) {
        if (e === null) return null;
        var a = t[0].match(/^pk_test/),
          o = r(e.version),
          s = n;
        a &&
          o !== s &&
          console.warn(
            `Stripe.js@${o} was loaded on the page, but @stripe/stripe-js@7.10.0 expected Stripe.js@${s}. This may result in unexpected behavior. For more information, see https://docs.stripe.com/sdks/stripejs-versioning`,
          );
        var c = e.apply(void 0, t);
        return (f(c, i), c);
      }),
      (b = function (e) {
        var n = `invalid load parameters; expected object of shape

    {advancedFraudSignals: boolean}

but received

    ${JSON.stringify(e)}
`;
        if (e === null || t(e) !== `object`) throw Error(n);
        if (
          Object.keys(e).length === 1 &&
          typeof e.advancedFraudSignals == `boolean`
        )
          return e;
        throw Error(n);
      }),
      (S = !1),
      (C = function () {
        var e = [...arguments];
        S = !0;
        var t = Date.now();
        return v(x).then(function (n) {
          return y(n, e, t);
        });
      }),
      (C.setLoadParameters = function (e) {
        if (S && x) {
          var t = b(e);
          if (
            Object.keys(t).reduce(function (t, n) {
              return t && e[n] === x?.[n];
            }, !0)
          )
            return;
        }
        if (S)
          throw Error(
            `You cannot change load parameters after calling loadStripe`,
          );
        x = b(e);
      }));
  }))();
}
function T() {
  return (T = e(() => {
    w();
  }))();
}
export { w as n, C as r, T as t };
//# sourceMappingURL=pure-98fbcd3a7769.js.map
