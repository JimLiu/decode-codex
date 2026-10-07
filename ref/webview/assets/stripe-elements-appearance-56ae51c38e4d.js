import { n as e, t } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as n } from "./app-shared-122c56612a72.js";
import { t as r } from "./prop-types-1ebacf647ac7.js";
var i = t((e) => {
  var t = n(),
    i = r();
  function a(e, t) {
    var n = Object.keys(e);
    if (Object.getOwnPropertySymbols) {
      var r = Object.getOwnPropertySymbols(e);
      (t &&
        (r = r.filter(function (t) {
          return Object.getOwnPropertyDescriptor(e, t).enumerable;
        })),
        n.push.apply(n, r));
    }
    return n;
  }
  function o(e) {
    for (var t = 1; t < arguments.length; t++) {
      var n = arguments[t] == null ? {} : arguments[t];
      t % 2
        ? a(Object(n), !0).forEach(function (t) {
            c(e, t, n[t]);
          })
        : Object.getOwnPropertyDescriptors
          ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
          : a(Object(n)).forEach(function (t) {
              Object.defineProperty(
                e,
                t,
                Object.getOwnPropertyDescriptor(n, t),
              );
            });
    }
    return e;
  }
  function s(e) {
    "@babel/helpers - typeof";
    return (
      (s =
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
      s(e)
    );
  }
  function c(e, t, n) {
    return (
      t in e
        ? Object.defineProperty(e, t, {
            value: n,
            enumerable: !0,
            configurable: !0,
            writable: !0,
          })
        : (e[t] = n),
      e
    );
  }
  function l(e, t) {
    if (e == null) return {};
    for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++)
      ((i = r[a]), !(t.indexOf(i) >= 0) && (n[i] = e[i]));
    return n;
  }
  function u(e, t) {
    if (e == null) return {};
    var n = l(e, t),
      r,
      i;
    if (Object.getOwnPropertySymbols) {
      var a = Object.getOwnPropertySymbols(e);
      for (i = 0; i < a.length; i++)
        ((r = a[i]),
          !(t.indexOf(r) >= 0) &&
            Object.prototype.propertyIsEnumerable.call(e, r) &&
            (n[r] = e[r]));
    }
    return n;
  }
  function d(e, t) {
    return f(e) || p(e, t) || m(e, t) || g();
  }
  function f(e) {
    if (Array.isArray(e)) return e;
  }
  function p(e, t) {
    var n =
      e && ((typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`]);
    if (n != null) {
      var r = [],
        i = !0,
        a = !1,
        o,
        s;
      try {
        for (
          n = n.call(e);
          !(i = (o = n.next()).done) &&
          (r.push(o.value), !(t && r.length === t));
          i = !0
        );
      } catch (e) {
        ((a = !0), (s = e));
      } finally {
        try {
          !i && n.return != null && n.return();
        } finally {
          if (a) throw s;
        }
      }
      return r;
    }
  }
  function m(e, t) {
    if (e) {
      if (typeof e == `string`) return h(e, t);
      var n = Object.prototype.toString.call(e).slice(8, -1);
      if (
        (n === `Object` && e.constructor && (n = e.constructor.name),
        n === `Map` || n === `Set`)
      )
        return Array.from(e);
      if (
        n === `Arguments` ||
        /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
      )
        return h(e, t);
    }
  }
  function h(e, t) {
    (t == null || t > e.length) && (t = e.length);
    for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
    return r;
  }
  function g() {
    throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
  }
  var _ = function (e, n, r) {
      var i = !!r,
        a = t.useRef(r);
      (t.useEffect(
        function () {
          a.current = r;
        },
        [r],
      ),
        t.useEffect(
          function () {
            if (!i || !e) return function () {};
            var t = function () {
              a.current && a.current.apply(a, arguments);
            };
            return (
              e.on(n, t),
              function () {
                e.off(n, t);
              }
            );
          },
          [i, n, e, a],
        ));
    },
    v = function (e) {
      var n = t.useRef(e);
      return (
        t.useEffect(
          function () {
            n.current = e;
          },
          [e],
        ),
        n.current
      );
    },
    y = function (e) {
      return e !== null && s(e) === `object`;
    },
    b = function (e) {
      return y(e) && typeof e.then == `function`;
    },
    x = function (e) {
      return (
        y(e) &&
        typeof e.elements == `function` &&
        typeof e.createToken == `function` &&
        typeof e.createPaymentMethod == `function` &&
        typeof e.confirmCardPayment == `function`
      );
    },
    S = `[object Object]`,
    C = function e(t, n) {
      if (!y(t) || !y(n)) return t === n;
      var r = Array.isArray(t);
      if (r !== Array.isArray(n)) return !1;
      var i = Object.prototype.toString.call(t) === S;
      if (i !== (Object.prototype.toString.call(n) === S)) return !1;
      if (!i && !r) return t === n;
      var a = Object.keys(t),
        o = Object.keys(n);
      if (a.length !== o.length) return !1;
      for (var s = {}, c = 0; c < a.length; c += 1) s[a[c]] = !0;
      for (var l = 0; l < o.length; l += 1) s[o[l]] = !0;
      var u = Object.keys(s);
      if (u.length !== a.length) return !1;
      var d = t,
        f = n;
      return u.every(function (t) {
        return e(d[t], f[t]);
      });
    },
    w = function (e, t, n) {
      return y(e)
        ? Object.keys(e).reduce(function (r, i) {
            var a = !y(t) || !C(e[i], t[i]);
            return n.includes(i)
              ? (a &&
                  console.warn(
                    `Unsupported prop change: options.${i} is not a mutable property.`,
                  ),
                r)
              : a
                ? o(o({}, r || {}), {}, c({}, i, e[i]))
                : r;
          }, null)
        : null;
    },
    T =
      "Invalid prop `stripe` supplied to `Elements`. We recommend using the `loadStripe` utility from `@stripe/stripe-js`. See https://stripe.com/docs/stripe-js/react#elements-props-stripe for details.",
    E = function (e) {
      var t =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : T;
      if (e === null || x(e)) return e;
      throw Error(t);
    },
    D = function (e) {
      var t =
        arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : T;
      if (b(e))
        return {
          tag: `async`,
          stripePromise: Promise.resolve(e).then(function (e) {
            return E(e, t);
          }),
        };
      var n = E(e, t);
      return n === null ? { tag: `empty` } : { tag: `sync`, stripe: n };
    },
    O = function (e) {
      e &&
        e._registerWrapper &&
        e.registerAppInfo &&
        (e._registerWrapper({ name: `react-stripe-js`, version: `3.11.0` }),
        e.registerAppInfo({
          name: `react-stripe-js`,
          version: `3.11.0`,
          url: `https://stripe.com/docs/stripe-js/react`,
        }));
    },
    k = t.createContext(null);
  k.displayName = `ElementsContext`;
  var A = function (e, t) {
      if (!e)
        throw Error(
          `Could not find Elements context; You need to wrap the part of your app that ${t} in an <Elements> provider.`,
        );
      return e;
    },
    j = function (e) {
      var n = e.stripe,
        r = e.options,
        i = e.children,
        a = t.useMemo(
          function () {
            return D(n);
          },
          [n],
        ),
        o = d(
          t.useState(function () {
            return {
              stripe: a.tag === `sync` ? a.stripe : null,
              elements: a.tag === `sync` ? a.stripe.elements(r) : null,
            };
          }),
          2,
        ),
        s = o[0],
        c = o[1];
      t.useEffect(
        function () {
          var e = !0,
            t = function (e) {
              c(function (t) {
                return t.stripe ? t : { stripe: e, elements: e.elements(r) };
              });
            };
          return (
            a.tag === `async` && !s.stripe
              ? a.stripePromise.then(function (n) {
                  n && e && t(n);
                })
              : a.tag === `sync` && !s.stripe && t(a.stripe),
            function () {
              e = !1;
            }
          );
        },
        [a, s, r],
      );
      var l = v(n);
      t.useEffect(
        function () {
          l !== null &&
            l !== n &&
            console.warn(
              "Unsupported prop change on Elements: You cannot change the `stripe` prop after setting it.",
            );
        },
        [l, n],
      );
      var u = v(r);
      return (
        t.useEffect(
          function () {
            if (s.elements) {
              var e = w(r, u, [`clientSecret`, `fonts`]);
              e && s.elements.update(e);
            }
          },
          [r, u, s.elements],
        ),
        t.useEffect(
          function () {
            O(s.stripe);
          },
          [s.stripe],
        ),
        t.createElement(k.Provider, { value: s }, i)
      );
    };
  j.propTypes = { stripe: i.any, options: i.object };
  var M = function (e) {
      return A(t.useContext(k), e);
    },
    N = function () {
      return M(`calls useElements()`).elements;
    };
  i.func.isRequired;
  var P = t.createContext(null);
  P.displayName = `CheckoutSdkContext`;
  var F = function (e, t) {
      if (!e)
        throw Error(
          `Could not find CheckoutProvider context; You need to wrap the part of your app that ${t} in an <CheckoutProvider> provider.`,
        );
      return e;
    },
    I = t.createContext(null);
  ((I.displayName = `CheckoutContext`),
    i.any,
    i.shape({ fetchClientSecret: i.func.isRequired, elementsOptions: i.object })
      .isRequired);
  var L = function (e) {
      var n = t.useContext(P),
        r = t.useContext(k);
      if (n && r)
        throw Error(
          `You cannot wrap the part of your app that ${e} in both <CheckoutProvider> and <Elements> providers.`,
        );
      return n ? F(n, e) : A(r, e);
    },
    R = [`mode`],
    z = function (e) {
      return e.charAt(0).toUpperCase() + e.slice(1);
    },
    B = function (e, n) {
      var r = `${z(e)}Element`,
        a = n
          ? function (e) {
              L(`mounts <${r}>`);
              var n = e.id,
                i = e.className;
              return t.createElement(`div`, { id: n, className: i });
            }
          : function (n) {
              var i = n.id,
                a = n.className,
                o = n.options,
                s = o === void 0 ? {} : o,
                c = n.onBlur,
                l = n.onFocus,
                f = n.onReady,
                p = n.onChange,
                m = n.onEscape,
                h = n.onClick,
                g = n.onLoadError,
                y = n.onLoaderStart,
                b = n.onNetworksChange,
                x = n.onConfirm,
                S = n.onCancel,
                C = n.onShippingAddressChange,
                T = n.onShippingRateChange,
                E = n.onSavedPaymentMethodRemove,
                D = n.onSavedPaymentMethodUpdate,
                O = L(`mounts <${r}>`),
                k = `elements` in O ? O.elements : null,
                A = `checkoutSdk` in O ? O.checkoutSdk : null,
                j = d(t.useState(null), 2),
                M = j[0],
                N = j[1],
                P = t.useRef(null),
                F = t.useRef(null);
              (_(M, `blur`, c),
                _(M, `focus`, l),
                _(M, `escape`, m),
                _(M, `click`, h),
                _(M, `loaderror`, g),
                _(M, `loaderstart`, y),
                _(M, `networkschange`, b),
                _(M, `confirm`, x),
                _(M, `cancel`, S),
                _(M, `shippingaddresschange`, C),
                _(M, `shippingratechange`, T),
                _(M, `savedpaymentmethodremove`, E),
                _(M, `savedpaymentmethodupdate`, D),
                _(M, `change`, p));
              var I;
              (f &&
                (I =
                  e === `expressCheckout`
                    ? f
                    : function () {
                        f(M);
                      }),
                _(M, `ready`, I),
                t.useLayoutEffect(
                  function () {
                    if (P.current === null && F.current !== null && (k || A)) {
                      var t = null;
                      if (A)
                        switch (e) {
                          case `payment`:
                            t = A.createPaymentElement(s);
                            break;
                          case `address`:
                            if (`mode` in s) {
                              var n = s.mode,
                                i = u(s, R);
                              if (n === `shipping`)
                                t = A.createShippingAddressElement(i);
                              else if (n === `billing`)
                                t = A.createBillingAddressElement(i);
                              else
                                throw Error(
                                  `Invalid options.mode. mode must be 'billing' or 'shipping'.`,
                                );
                            } else
                              throw Error(
                                `You must supply options.mode. mode must be 'billing' or 'shipping'.`,
                              );
                            break;
                          case `expressCheckout`:
                            t = A.createExpressCheckoutElement(s);
                            break;
                          case `linkSignup`:
                            t = A.createLinkSignupElement(s);
                            break;
                          case `currencySelector`:
                            t = A.createCurrencySelectorElement();
                            break;
                          case `taxId`:
                            t = A.createTaxIdElement(s);
                            break;
                          default:
                            throw Error(
                              `Invalid Element type ${r}. You must use either the <PaymentElement />, <AddressElement options={{mode: 'shipping'}} />, <AddressElement options={{mode: 'billing'}} />, or <ExpressCheckoutElement />.`,
                            );
                        }
                      else k && (t = k.create(e, s));
                      ((P.current = t), N(t), t && t.mount(F.current));
                    }
                  },
                  [k, A, s],
                ));
              var z = v(s);
              return (
                t.useEffect(
                  function () {
                    if (P.current) {
                      var e = w(s, z, [`paymentRequest`]);
                      e && `update` in P.current && P.current.update(e);
                    }
                  },
                  [s, z],
                ),
                t.useLayoutEffect(function () {
                  return function () {
                    if (P.current && typeof P.current.destroy == `function`)
                      try {
                        (P.current.destroy(), (P.current = null));
                      } catch {}
                  };
                }, []),
                t.createElement(`div`, { id: i, className: a, ref: F })
              );
            };
      return (
        (a.propTypes = {
          id: i.string,
          className: i.string,
          onChange: i.func,
          onBlur: i.func,
          onFocus: i.func,
          onReady: i.func,
          onEscape: i.func,
          onClick: i.func,
          onLoadError: i.func,
          onLoaderStart: i.func,
          onNetworksChange: i.func,
          onConfirm: i.func,
          onCancel: i.func,
          onShippingAddressChange: i.func,
          onShippingRateChange: i.func,
          onSavedPaymentMethodRemove: i.func,
          onSavedPaymentMethodUpdate: i.func,
          options: i.object,
        }),
        (a.displayName = r),
        (a.__elementType = e),
        a
      );
    },
    V = typeof window > `u`,
    H = t.createContext(null);
  H.displayName = `EmbeddedCheckoutProviderContext`;
  var U = function () {
    return L(`calls useStripe()`).stripe;
  };
  (B(`auBankAccount`, V),
    B(`card`, V),
    B(`cardNumber`, V),
    B(`cardExpiry`, V),
    B(`cardCvc`, V),
    B(`fpxBank`, V),
    B(`iban`, V),
    B(`idealBank`, V),
    B(`p24Bank`, V),
    B(`epsBank`, V));
  var W = B(`payment`, V),
    G = B(`expressCheckout`, V);
  (B(`currencySelector`, V),
    B(`paymentRequestButton`, V),
    B(`linkAuthentication`, V),
    B(`linkSignup`, V));
  var K = B(`address`, V);
  (B(`shippingAddress`, V),
    B(`paymentMethodMessaging`, V),
    B(`affirmMessage`, V),
    B(`afterpayClearpayMessage`, V),
    B(`taxId`, V),
    (e.AddressElement = K),
    (e.Elements = j),
    (e.ExpressCheckoutElement = G),
    (e.PaymentElement = W),
    (e.useElements = N),
    (e.useStripe = U));
});
function a(e, t) {
  let n = o({ isDarkMode: e });
  return (
    (n.rules = {
      ...n.rules,
      ".Input": {
        ...n.rules?.[`.Input`],
        border: `1px solid ${e ? `rgba(255, 255, 255, 0.2)` : `rgba(0, 0, 0, 0.15)`}`,
      },
      ".Input--invalid:focus": { ...n.rules?.[`.Input--invalid`] },
    }),
    t == null
      ? n
      : {
          ...n,
          variables: {
            ...n.variables,
            colorBackground: t.colorBackground ?? n.variables?.colorBackground,
            colorPrimary: t.colorPrimary ?? n.variables?.colorPrimary,
            colorText: t.colorText ?? n.variables?.colorText,
            colorTextPlaceholder:
              t.colorTextPlaceholder ?? n.variables?.colorTextPlaceholder,
            colorDanger: t.colorDanger ?? n.variables?.colorDanger,
            fontFamily: t.fontFamily ?? n.variables?.fontFamily,
          },
          rules: {
            ...n.rules,
            ".Input": {
              ...n.rules?.[`.Input`],
              backgroundColor: `var(--colorBackground)`,
              color: `var(--colorText)`,
            },
            ".Input:focus": {
              borderColor: `var(--colorPrimary)`,
              boxShadow: `0 0 0 1px var(--colorPrimary)`,
            },
            ".Input--invalid, .Input--invalid:focus": {
              borderColor: `var(--colorDanger)`,
              boxShadow: `0 0 0 1px var(--colorDanger)`,
            },
            ".CodeInput": { border: `1px solid var(--colorPrimary)` },
            ".Error": { ...n.rules?.[`.Error`], color: `var(--colorDanger)` },
            ".Label": {
              ...n.rules?.[`.Label`],
              color: `var(--colorTextPlaceholder)`,
            },
            ".Block": {
              ...n.rules?.[`.Block`],
              backgroundColor: `var(--colorBackground)`,
            },
            ".Block:focus": {
              borderColor: `var(--colorPrimary)`,
              boxShadow: `0 0 0 1px var(--colorPrimary)`,
            },
            ".Tab": {
              ...n.rules?.[`.Tab`],
              backgroundColor: `var(--colorBackground)`,
              color: `var(--colorText)`,
            },
            ".Tab:hover": { color: `var(--colorText)` },
            ".Tab--selected": {
              ...n.rules?.[`.Tab--selected`],
              backgroundColor: `var(--colorBackground)`,
              color: `var(--colorText)`,
              borderColor: `var(--colorPrimary)`,
            },
            ".Tab:focus": { boxShadow: `0 0 0 1px var(--colorPrimary)` },
            ".Tab--selected:focus": {
              boxShadow: `0 0 0 1px var(--colorPrimary)`,
            },
            ".TabIcon": { color: `var(--colorText)` },
            ".Tab--selected .TabIcon": { color: `var(--colorText)` },
          },
        }
  );
}
function o({
  compact: e = !1,
  isDarkMode: t,
  enableLightInputExperiment: n = !1,
  shouldUsePaypalPromoStyle: r = !1,
  shouldUseWalletStyle: i = !1,
  shouldUseStandaloneCreditStyle: a = !1,
  shouldUseStripeTabSelectedState: o = !1,
}) {
  let s = !t && a,
    c = e && !a,
    l = !t && !s && n,
    u = {
      theme: `stripe`,
      labels: c ? `above` : `floating`,
      variables: {
        colorBackground: t ? `#303030` : `#ffffff`,
        colorDanger: `#e02e2a`,
        colorPrimary: t ? `#ffffff` : `#0d0d0d`,
        colorPrimaryText: t ? `#303030` : `#ffffff`,
        colorText: t ? `#ffffff` : s ? `#30313d` : `#101828`,
        colorTextPlaceholder: t ? `#afafaf` : l || s ? `#8f8f8f` : `#667085`,
        fontFamily: s
          ? `-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`
          : `"Inter", "Inter var", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif`,
        ...(c
          ? {
              fontSizeBase: `14px`,
              gridColumnSpacing: `16px`,
              gridRowSpacing: `16px`,
              labelSpacing: `4px`,
            }
          : { gridColumnSpacing: `8px`, gridRowSpacing: `12px` }),
        ...(s
          ? {
              fontLineHeight: `21px`,
              fontSizeBase: `16px`,
              fontWeightNormal: `400`,
              fontWeightMedium: `510`,
              fontWeightBold: `590`,
            }
          : {}),
        borderRadius: `16px`,
        spacingUnit: `0`,
      },
      rules: {
        ".Input": {
          backgroundColor: t ? `#303030` : l || s ? `#ffffff` : `#f7f7f7`,
          border: l || s ? `1px solid rgba(13, 13, 13, 0.1)` : `none`,
          boxShadow: `none`,
          ...(l ? { color: `#0D0D0D` } : s ? { color: `#30313d` } : {}),
          borderRadius: s ? `12px` : c ? `8px` : `16px`,
          padding: c ? `12px` : `16px`,
          ...(c ? { lineHeight: `20px` } : {}),
          ...(s
            ? {
                fontSize: `16px`,
                fontWeight: `400`,
                letterSpacing: `-0.31px`,
                lineHeight: `21px`,
              }
            : {}),
          transition: `border-color 0.15s ease, box-shadow 0.15s ease`,
        },
        ".Input:focus": {
          borderColor: t ? `#ffffff` : `#0d0d0d`,
          boxShadow: t ? `0 0 0 1px #ffffff` : `0 0 0 1px #0d0d0d`,
        },
        ".Input--invalid": {
          borderColor: `#df1b41`,
          boxShadow: `0 0 0 1px rgba(223, 27, 65, 0.12)`,
        },
        ".CodeInput": { border: `1px solid ${t ? `#ffffff` : `#0d0d0d`}` },
        ".Error": { color: `#e02e2a`, fontWeight: `500` },
        ".Tab": {
          backgroundColor: o
            ? t
              ? `#414141`
              : `#f3f3f3`
            : t
              ? `#303030`
              : `#f7f7f7`,
          border: o ? `1px solid transparent` : `none`,
          borderRadius: `16px`,
          color: o ? (t ? `#cdcdcd` : `#5d5d5d`) : t ? `#ffffff` : `#5d5d5d`,
          padding: c ? `12px 16px` : `16px`,
          fontWeight: s || o ? `590` : `500`,
          display: `flex`,
          fontSize: `16px`,
          ...(s ? { letterSpacing: `-0.4px`, lineHeight: `26px` } : {}),
          transition: o
            ? `background-color 0.15s ease, border-color 0.15s ease, box-shadow 0.15s ease, color 0.15s ease`
            : `background-color 0.15s ease, border-color 0.15s ease, color 0.15s ease`,
          flexDirection: `row`,
        },
        ".Tab:hover": { color: t ? `#ffffff` : `#0d0d0d` },
        ".Tab:focus": o
          ? {
              border: `2px solid ${t ? `#ffffff` : `#0d0d0d`}`,
              boxShadow: `none`,
              ...(t ? { color: `#cdcdcd` } : {}),
            }
          : { boxShadow: t ? `0 0 0 1px #ffffff` : `0 0 0 1px #0d0d0d` },
        ...(o
          ? {
              ".Tab:active": {
                border: `1px solid ${t ? `rgba(255, 255, 255, 0.15)` : `rgba(13, 13, 13, 0.1)`}`,
                color: t ? `#ffffff` : `#0d0d0d`,
              },
            }
          : {}),
        ".Tab--selected": {
          borderColor: o
            ? t
              ? `#afafaf`
              : `#8f8f8f`
            : t
              ? `#000000`
              : `#ffffff`,
          color: t ? `#ffffff` : o ? `#0d0d0d` : `#262626`,
          border: `2px solid ${o ? (t ? `#afafaf` : `#8f8f8f`) : `#e3e3e3`}`,
          backgroundColor: t ? (o ? `#212121` : `#303030`) : `#ffffff`,
          boxShadow: o
            ? s
              ? `0px 4px 8px rgba(0, 0, 0, 0.05)`
              : `0px 4px 16px rgba(0, 0, 0, 0.05)`
            : `0px 1px 1px rgba(0, 0, 0, 0.03), 0px 3px 6px rgba(18, 42, 66, 0.02)`,
        },
        ".Tab--selected:focus": o
          ? {
              border: `2px solid ${t ? `#ffffff` : `#0d0d0d`}`,
              boxShadow: `0px 4px 16px rgba(0, 0, 0, 0.05)`,
              ...(t ? { color: `#ffffff` } : {}),
            }
          : { boxShadow: t ? `0 0 0 1px #ffffff` : `0 0 0 1px #0d0d0d` },
        ".TabIcon": { color: t ? `#ffffff` : `#000000` },
        ".Tab--selected .TabIcon": { color: t ? `#ffffff` : `#000000` },
        ".Block": {
          backgroundColor: t ? `#303030` : `#f7f7f7`,
          border: `none`,
          borderRadius: `16px`,
          boxShadow: `none`,
          padding: `16px`,
        },
        ".Block:focus": {
          borderColor: t ? `#ffffff` : `#0d0d0d`,
          boxShadow: t ? `0 0 0 1px #ffffff` : `0 0 0 1px #0d0d0d`,
        },
        ".Label": {
          color: c
            ? t
              ? `#ffffff`
              : `#0d0d0d`
            : t
              ? `#afafaf`
              : s
                ? `#5d5d5d`
                : `#667085`,
          fontWeight: s ? `400` : `500`,
          ...(c ? { fontSize: `1rem`, marginBottom: `4px` } : {}),
          ...(s
            ? { fontSize: `16px`, letterSpacing: `-0.31px`, lineHeight: `21px` }
            : {}),
        },
      },
    };
  if (!r && !i) return u;
  let d = t ? `#303030` : `#ffffff`,
    f = t ? `rgba(255, 255, 255, 0.15)` : `rgba(13, 13, 13, 0.1)`,
    p = t ? `#ffffff` : `#0d0d0d`,
    m = t ? `#afafaf` : `#8f8f8f`,
    h = {
      backgroundColor: d,
      border: `1px solid ${f}`,
      borderRadius: `12px`,
      color: p,
      padding: `10px 16px`,
    };
  return {
    ...u,
    ...(i ? { labels: `floating` } : {}),
    variables: {
      ...u.variables,
      borderRadius: `12px`,
      colorText: p,
      colorTextPlaceholder: m,
      fontSizeBase: `16px`,
      ...(i ? { gridColumnSpacing: `12px`, fontLineHeight: `1.125` } : {}),
    },
    rules: {
      ...u.rules,
      ".Input": {
        ...u.rules?.[`.Input`],
        ...h,
        ...(i ? { padding: `8px 16px` } : {}),
      },
      ".Tab": {
        ...u.rules?.[`.Tab`],
        ...(i
          ? {
              flexDirection: `column`,
              alignItems: `flex-start`,
              borderRadius: `12px`,
            }
          : h),
      },
      ".Tab--selected": {
        ...u.rules?.[`.Tab--selected`],
        ...(i ? {} : { ...h, borderColor: f }),
      },
      ".Block": { ...u.rules?.[`.Block`], ...h },
      ".Label": { ...u.rules?.[`.Label`], color: m },
    },
  };
}
function s() {
  return (s = e(() => {}))();
}
export { i, o as n, s as r, a as t };
//# sourceMappingURL=stripe-elements-appearance-56ae51c38e4d.js.map
