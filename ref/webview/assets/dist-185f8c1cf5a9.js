import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as n } from "./app-shared-122c56612a72.js";
function r() {
  return (r =
    Object.assign ||
    function (e) {
      for (var t = 1; t < arguments.length; t++) {
        var n = arguments[t];
        for (var r in n)
          Object.prototype.hasOwnProperty.call(n, r) && (e[r] = n[r]);
      }
      return e;
    }).apply(this, arguments);
}
function i(e, t) {
  if (e == null) return {};
  var n,
    r,
    i = {},
    a = Object.keys(e);
  for (r = 0; r < a.length; r++) t.indexOf((n = a[r])) >= 0 || (i[n] = e[n]);
  return i;
}
function a(e) {
  var t = (0, s.useRef)(e),
    n = (0, s.useRef)(function (e) {
      t.current && t.current(e);
    });
  return ((t.current = e), n.current);
}
function o(e, t, n, r) {
  var i = a(n),
    o = a(r),
    c = (0, s.useState)(function () {
      return e.toHsva(t);
    }),
    l = c[0],
    u = c[1],
    d = (0, s.useRef)({ color: t, hsva: l }),
    f = (0, s.useRef)(!1);
  return (
    (0, s.useEffect)(
      function () {
        if (!e.equal(t, d.current.color)) {
          var n = e.toHsva(t);
          ((d.current = { hsva: n, color: t }), u(n), (f.current = !1));
        }
      },
      [t, e],
    ),
    (0, s.useEffect)(
      function () {
        var t;
        O(l, d.current.hsva) ||
          e.equal((t = e.fromHsva(l)), d.current.color) ||
          ((d.current = { hsva: l, color: t }), i(t), (f.current = !0));
      },
      [l, e, i],
    ),
    [
      l,
      (0, s.useCallback)(function (e) {
        u(function (t) {
          return Object.assign({}, t, e);
        });
      }, []),
      (0, s.useCallback)(
        function () {
          f.current && ((f.current = !1), o(d.current.color));
        },
        [o],
      ),
    ]
  );
}
var s,
  c,
  l,
  u,
  d,
  f,
  p,
  m,
  h,
  g,
  _,
  v,
  y,
  b,
  x,
  S,
  C,
  w,
  T,
  E,
  D,
  O,
  k,
  A,
  j,
  M,
  N,
  P,
  F,
  I;
function L() {
  return (L = e(() => {
    ((s = t(n(), 1)),
      (c = function (e, t, n) {
        return (
          t === void 0 && (t = 0),
          n === void 0 && (n = 1),
          e > n ? n : e < t ? t : e
        );
      }),
      (l = function (e) {
        return `touches` in e;
      }),
      (u = function (e) {
        return (e && e.ownerDocument.defaultView) || self;
      }),
      (d = function (e, t, n) {
        var r = e.getBoundingClientRect(),
          i = l(t)
            ? (function (e, t) {
                for (var n = 0; n < e.length; n++)
                  if (e[n].identifier === t) return e[n];
                return e[0];
              })(t.touches, n)
            : t;
        return {
          left: c((i.pageX - (r.left + u(e).pageXOffset)) / r.width),
          top: c((i.pageY - (r.top + u(e).pageYOffset)) / r.height),
        };
      }),
      (f = function (e) {
        !l(e) && e.preventDefault();
      }),
      (p = s.memo(function (e) {
        var t = e.onMove,
          n = e.onKey,
          o = e.onEnd,
          c = i(e, [`onMove`, `onKey`, `onEnd`]),
          p = (0, s.useRef)(null),
          m = a(t),
          h = a(n),
          g = a(o),
          _ = (0, s.useRef)(null),
          v = (0, s.useRef)(!1),
          y = (0, s.useMemo)(
            function () {
              var e = function (e) {
                  (f(e),
                    (l(e) ? e.touches.length > 0 : e.buttons > 0) && p.current
                      ? m(d(p.current, e, _.current))
                      : (n(!1), g()));
                },
                t = function () {
                  (n(!1), g());
                };
              function n(n) {
                var r = v.current,
                  i = u(p.current),
                  a = n ? i.addEventListener : i.removeEventListener;
                (a(r ? `touchmove` : `mousemove`, e),
                  a(r ? `touchend` : `mouseup`, t));
              }
              return [
                function (e) {
                  var t = e.nativeEvent,
                    r = p.current;
                  if (
                    r &&
                    (f(t),
                    !(function (e, t) {
                      return t && !l(e);
                    })(t, v.current) && r)
                  ) {
                    if (l(t)) {
                      v.current = !0;
                      var i = t.changedTouches || [];
                      i.length && (_.current = i[0].identifier);
                    }
                    (r.focus(), m(d(r, t, _.current)), n(!0));
                  }
                },
                function (e) {
                  var t = e.which || e.keyCode;
                  t < 37 ||
                    t > 40 ||
                    (e.preventDefault(),
                    h({
                      left: t === 39 ? 0.05 : t === 37 ? -0.05 : 0,
                      top: t === 40 ? 0.05 : t === 38 ? -0.05 : 0,
                    }));
                },
                function (e) {
                  var t = e.which || e.keyCode;
                  t >= 37 && t <= 40 && g();
                },
                n,
              ];
            },
            [h, m, g],
          ),
          b = y[0],
          x = y[1],
          S = y[2],
          C = y[3];
        return (
          (0, s.useEffect)(
            function () {
              return C;
            },
            [C],
          ),
          s.createElement(
            `div`,
            r({}, c, {
              onTouchStart: b,
              onMouseDown: b,
              className: `react-colorful__interactive`,
              ref: p,
              onKeyDown: x,
              onKeyUp: S,
              tabIndex: 0,
              role: `slider`,
            }),
          )
        );
      })),
      (m = function (e) {
        return e.filter(Boolean).join(` `);
      }),
      (h = function (e) {
        var t = e.color,
          n = e.left,
          r = e.top,
          i = r === void 0 ? 0.5 : r,
          a = m([`react-colorful__pointer`, e.className]);
        return s.createElement(
          `div`,
          { className: a, style: { top: 100 * i + `%`, left: 100 * n + `%` } },
          s.createElement(`div`, {
            className: `react-colorful__pointer-fill`,
            style: { backgroundColor: t },
          }),
        );
      }),
      (g = function (e, t, n) {
        return (
          t === void 0 && (t = 0),
          n === void 0 && (n = 10 ** t),
          Math.round(n * e) / n
        );
      }),
      360 / (2 * Math.PI),
      (_ = function (e) {
        return T(v(e));
      }),
      (v = function (e) {
        return (
          e[0] === `#` && (e = e.substring(1)),
          e.length < 6
            ? {
                r: parseInt(e[0] + e[0], 16),
                g: parseInt(e[1] + e[1], 16),
                b: parseInt(e[2] + e[2], 16),
                a: e.length === 4 ? g(parseInt(e[3] + e[3], 16) / 255, 2) : 1,
              }
            : {
                r: parseInt(e.substring(0, 2), 16),
                g: parseInt(e.substring(2, 4), 16),
                b: parseInt(e.substring(4, 6), 16),
                a:
                  e.length === 8
                    ? g(parseInt(e.substring(6, 8), 16) / 255, 2)
                    : 1,
              }
        );
      }),
      (y = function (e) {
        return w(S(e));
      }),
      (b = function (e) {
        var t = e.s,
          n = e.v,
          r = e.a,
          i = ((200 - t) * n) / 100;
        return {
          h: g(e.h),
          s: g(
            i > 0 && i < 200
              ? ((t * n) / 100 / (i <= 100 ? i : 200 - i)) * 100
              : 0,
          ),
          l: g(i / 2),
          a: g(r, 2),
        };
      }),
      (x = function (e) {
        var t = b(e);
        return `hsl(` + t.h + `, ` + t.s + `%, ` + t.l + `%)`;
      }),
      (S = function (e) {
        var t = e.h,
          n = e.s,
          r = e.v,
          i = e.a;
        ((t = (t / 360) * 6), (n /= 100), (r /= 100));
        var a = Math.floor(t),
          o = r * (1 - n),
          s = r * (1 - (t - a) * n),
          c = r * (1 - (1 - t + a) * n),
          l = a % 6;
        return {
          r: g(255 * [r, s, o, o, c, r][l]),
          g: g(255 * [c, r, r, s, o, o][l]),
          b: g(255 * [o, o, c, r, r, s][l]),
          a: g(i, 2),
        };
      }),
      (C = function (e) {
        var t = e.toString(16);
        return t.length < 2 ? `0` + t : t;
      }),
      (w = function (e) {
        var t = e.r,
          n = e.g,
          r = e.b,
          i = e.a,
          a = i < 1 ? C(g(255 * i)) : ``;
        return `#` + C(t) + C(n) + C(r) + a;
      }),
      (T = function (e) {
        var t = e.r,
          n = e.g,
          r = e.b,
          i = e.a,
          a = Math.max(t, n, r),
          o = a - Math.min(t, n, r),
          s = o
            ? a === t
              ? (n - r) / o
              : a === n
                ? 2 + (r - t) / o
                : 4 + (t - n) / o
            : 0;
        return {
          h: g(60 * (s < 0 ? s + 6 : s)),
          s: g(a ? (o / a) * 100 : 0),
          v: g((a / 255) * 100),
          a: i,
        };
      }),
      (E = s.memo(function (e) {
        var t = e.hue,
          n = e.onChange,
          r = e.onChangeEnd,
          i = m([`react-colorful__hue`, e.className]);
        return s.createElement(
          `div`,
          { className: i },
          s.createElement(
            p,
            {
              onMove: function (e) {
                n({ h: 360 * e.left });
              },
              onKey: function (e) {
                n({ h: c(t + 360 * e.left, 0, 360) });
              },
              onEnd: r,
              "aria-label": `Hue`,
              "aria-valuenow": g(t),
              "aria-valuemax": `360`,
              "aria-valuemin": `0`,
            },
            s.createElement(h, {
              className: `react-colorful__hue-pointer`,
              left: t / 360,
              color: x({ h: t, s: 100, v: 100, a: 1 }),
            }),
          ),
        );
      })),
      (D = s.memo(function (e) {
        var t = e.hsva,
          n = e.onChange,
          r = e.onChangeEnd,
          i = { backgroundColor: x({ h: t.h, s: 100, v: 100, a: 1 }) };
        return s.createElement(
          `div`,
          { className: `react-colorful__saturation`, style: i },
          s.createElement(
            p,
            {
              onMove: function (e) {
                n({ s: 100 * e.left, v: 100 - 100 * e.top });
              },
              onKey: function (e) {
                n({
                  s: c(t.s + 100 * e.left, 0, 100),
                  v: c(t.v - 100 * e.top, 0, 100),
                });
              },
              onEnd: r,
              "aria-label": `Color`,
              "aria-valuetext":
                `Saturation ` + g(t.s) + `%, Brightness ` + g(t.v) + `%`,
            },
            s.createElement(h, {
              className: `react-colorful__saturation-pointer`,
              top: 1 - t.v / 100,
              left: t.s / 100,
              color: x(t),
            }),
          ),
        );
      })),
      (O = function (e, t) {
        if (e === t) return !0;
        for (var n in e) if (e[n] !== t[n]) return !1;
        return !0;
      }),
      (k = function (e, t) {
        return e.toLowerCase() === t.toLowerCase() || O(v(e), v(t));
      }),
      (A = typeof window < `u` ? s.useLayoutEffect : s.useEffect),
      (j = function () {
        return typeof __webpack_nonce__ < `u` ? __webpack_nonce__ : void 0;
      }),
      (M = new WeakMap()),
      (N = function (e) {
        A(function () {
          var t = e.current;
          if (typeof document < `u` && t) {
            var n = t.getRootNode ? t.getRootNode() : t.ownerDocument,
              r = n && (`head` in n || `host` in n) ? n : t.ownerDocument;
            if (!M.has(r)) {
              var i = `head` in r ? r.head : r,
                a = (i.ownerDocument || document).createElement(`style`);
              a.innerHTML = `.react-colorful{position:relative;display:flex;flex-direction:column;width:200px;height:200px;-webkit-user-select:none;-moz-user-select:none;-ms-user-select:none;user-select:none;cursor:default}.react-colorful__saturation{position:relative;flex-grow:1;border-color:transparent;border-bottom:12px solid #000;border-radius:8px 8px 0 0;background-image:linear-gradient(0deg,#000,transparent),linear-gradient(90deg,#fff,hsla(0,0%,100%,0))}.react-colorful__alpha-gradient,.react-colorful__pointer-fill{content:"";position:absolute;left:0;top:0;right:0;bottom:0;pointer-events:none;border-radius:inherit}.react-colorful__alpha-gradient,.react-colorful__saturation{box-shadow:inset 0 0 0 1px rgba(0,0,0,.05)}.react-colorful__alpha,.react-colorful__hue{position:relative;height:24px}.react-colorful__hue{background:linear-gradient(90deg,red 0,#ff0 17%,#0f0 33%,#0ff 50%,#00f 67%,#f0f 83%,red)}.react-colorful__last-control{border-radius:0 0 8px 8px}.react-colorful__interactive{position:absolute;left:0;top:0;right:0;bottom:0;border-radius:inherit;outline:none;touch-action:none}.react-colorful__pointer{position:absolute;z-index:1;box-sizing:border-box;width:28px;height:28px;transform:translate(-50%,-50%);background-color:#fff;border:2px solid #fff;border-radius:50%;box-shadow:0 2px 4px rgba(0,0,0,.2)}.react-colorful__interactive:focus .react-colorful__pointer{transform:translate(-50%,-50%) scale(1.1)}.react-colorful__alpha,.react-colorful__alpha-pointer{background-color:#fff;background-image:url('data:image/svg+xml;charset=utf-8,<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill-opacity=".05"><path d="M8 0h8v8H8zM0 8h8v8H0z"/></svg>')}.react-colorful__saturation-pointer{z-index:3}.react-colorful__hue-pointer{z-index:2}`;
              var o = j();
              (o && a.setAttribute(`nonce`, o), M.set(r, a), i.appendChild(a));
            }
          }
        }, []);
      }),
      (P = function (e) {
        var t = e.className,
          n = e.colorModel,
          a = e.color,
          c = a === void 0 ? n.defaultColor : a,
          l = e.onChange,
          u = e.onChangeEnd,
          d = i(e, [
            `className`,
            `colorModel`,
            `color`,
            `onChange`,
            `onChangeEnd`,
          ]),
          f = (0, s.useRef)(null);
        N(f);
        var p = o(n, c, l, u),
          h = p[0],
          g = p[1],
          _ = p[2],
          v = m([`react-colorful`, t]);
        return s.createElement(
          `div`,
          r({}, d, { ref: f, className: v }),
          s.createElement(D, { hsva: h, onChange: g, onChangeEnd: _ }),
          s.createElement(E, {
            hue: h.h,
            onChange: g,
            onChangeEnd: _,
            className: `react-colorful__last-control`,
          }),
        );
      }),
      (F = {
        defaultColor: `000`,
        toHsva: _,
        fromHsva: function (e) {
          return y({ h: e.h, s: e.s, v: e.v, a: 1 });
        },
        equal: k,
      }),
      (I = function (e) {
        return s.createElement(P, r({}, e, { colorModel: F }));
      }));
  }))();
}
export { L as n, I as t };
//# sourceMappingURL=dist-185f8c1cf5a9.js.map
