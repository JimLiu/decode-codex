import { t as __commonJSMin } from "./rolldown-runtime-2d059c5e81f4.js";
import { cfn as require_react } from "./app-shared-122c56612a72.js";
var require_lottie = __commonJSMin((exports, module) => {
    typeof document < `u` &&
      typeof navigator < `u` &&
      (function (e, t) {
        typeof exports == `object` && module !== void 0
          ? (module.exports = t())
          : typeof define == `function` && define.amd
            ? define(t)
            : ((e = typeof globalThis < `u` ? globalThis : e || self),
              (e.lottie = t()));
      })(exports, function () {
        var svgNS = `http://www.w3.org/2000/svg`,
          locationHref = ``,
          _useWebWorker = !1,
          initialDefaultFrame = -999999,
          setWebWorker = function (e) {
            _useWebWorker = !!e;
          },
          getWebWorker = function () {
            return _useWebWorker;
          },
          setLocationHref = function (e) {
            locationHref = e;
          },
          getLocationHref = function () {
            return locationHref;
          };
        function createTag(e) {
          return document.createElement(e);
        }
        function extendPrototype(e, t) {
          var n,
            r = e.length,
            i;
          for (n = 0; n < r; n += 1)
            for (var a in ((i = e[n].prototype), i))
              Object.prototype.hasOwnProperty.call(i, a) &&
                (t.prototype[a] = i[a]);
        }
        function getDescriptor(e, t) {
          return Object.getOwnPropertyDescriptor(e, t);
        }
        function createProxyFunction(e) {
          function t() {}
          return ((t.prototype = e), t);
        }
        var audioControllerFactory = (function () {
            function e(e) {
              ((this.audios = []),
                (this.audioFactory = e),
                (this._volume = 1),
                (this._isMuted = !1));
            }
            return (
              (e.prototype = {
                addAudio: function (e) {
                  this.audios.push(e);
                },
                pause: function () {
                  var e,
                    t = this.audios.length;
                  for (e = 0; e < t; e += 1) this.audios[e].pause();
                },
                resume: function () {
                  var e,
                    t = this.audios.length;
                  for (e = 0; e < t; e += 1) this.audios[e].resume();
                },
                setRate: function (e) {
                  var t,
                    n = this.audios.length;
                  for (t = 0; t < n; t += 1) this.audios[t].setRate(e);
                },
                createAudio: function (e) {
                  return this.audioFactory
                    ? this.audioFactory(e)
                    : window.Howl
                      ? new window.Howl({ src: [e] })
                      : {
                          isPlaying: !1,
                          play: function () {
                            this.isPlaying = !0;
                          },
                          seek: function () {
                            this.isPlaying = !1;
                          },
                          playing: function () {},
                          rate: function () {},
                          setVolume: function () {},
                        };
                },
                setAudioFactory: function (e) {
                  this.audioFactory = e;
                },
                setVolume: function (e) {
                  ((this._volume = e), this._updateVolume());
                },
                mute: function () {
                  ((this._isMuted = !0), this._updateVolume());
                },
                unmute: function () {
                  ((this._isMuted = !1), this._updateVolume());
                },
                getVolume: function () {
                  return this._volume;
                },
                _updateVolume: function () {
                  var e,
                    t = this.audios.length;
                  for (e = 0; e < t; e += 1)
                    this.audios[e].volume(this._volume * +!this._isMuted);
                },
              }),
              function () {
                return new e();
              }
            );
          })(),
          createTypedArray = (function () {
            function e(e, t) {
              var n = 0,
                r = [],
                i;
              switch (e) {
                case `int16`:
                case `uint8c`:
                  i = 1;
                  break;
                default:
                  i = 1.1;
              }
              for (n = 0; n < t; n += 1) r.push(i);
              return r;
            }
            function t(t, n) {
              return t === `float32`
                ? new Float32Array(n)
                : t === `int16`
                  ? new Int16Array(n)
                  : t === `uint8c`
                    ? new Uint8ClampedArray(n)
                    : e(t, n);
            }
            return typeof Uint8ClampedArray == `function` &&
              typeof Float32Array == `function`
              ? t
              : e;
          })();
        function createSizedArray(e) {
          return Array.apply(null, { length: e });
        }
        function _typeof$6(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof$6 =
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
            _typeof$6(e)
          );
        }
        var subframeEnabled = !0,
          expressionsPlugin = null,
          expressionsInterfaces = null,
          idPrefix$1 = ``,
          isSafari = /^((?!chrome|android).)*safari/i.test(navigator.userAgent),
          _shouldRoundValues = !1,
          bmPow = Math.pow,
          bmSqrt = Math.sqrt,
          bmFloor = Math.floor,
          bmMax = Math.max,
          bmMin = Math.min,
          BMMath = {};
        (function () {
          var e =
              `abs.acos.acosh.asin.asinh.atan.atanh.atan2.ceil.cbrt.expm1.clz32.cos.cosh.exp.floor.fround.hypot.imul.log.log1p.log2.log10.max.min.pow.random.round.sign.sin.sinh.sqrt.tan.tanh.trunc.E.LN10.LN2.LOG10E.LOG2E.PI.SQRT1_2.SQRT2`.split(
                `.`,
              ),
            t,
            n = e.length;
          for (t = 0; t < n; t += 1) BMMath[e[t]] = Math[e[t]];
        })();
        function ProjectInterface$1() {
          return {};
        }
        ((BMMath.random = Math.random),
          (BMMath.abs = function (e) {
            if (_typeof$6(e) === `object` && e.length) {
              var t = createSizedArray(e.length),
                n,
                r = e.length;
              for (n = 0; n < r; n += 1) t[n] = Math.abs(e[n]);
              return t;
            }
            return Math.abs(e);
          }));
        var defaultCurveSegments = 150,
          degToRads = Math.PI / 180,
          roundCorner = 0.5519;
        function roundValues(e) {
          _shouldRoundValues = !!e;
        }
        function bmRnd(e) {
          return _shouldRoundValues ? Math.round(e) : e;
        }
        function styleDiv(e) {
          ((e.style.position = `absolute`),
            (e.style.top = 0),
            (e.style.left = 0),
            (e.style.display = `block`),
            (e.style.transformOrigin = `0 0`),
            (e.style.webkitTransformOrigin = `0 0`),
            (e.style.backfaceVisibility = `visible`),
            (e.style.webkitBackfaceVisibility = `visible`),
            (e.style.transformStyle = `preserve-3d`),
            (e.style.webkitTransformStyle = `preserve-3d`),
            (e.style.mozTransformStyle = `preserve-3d`));
        }
        function BMEnterFrameEvent(e, t, n, r) {
          ((this.type = e),
            (this.currentTime = t),
            (this.totalTime = n),
            (this.direction = r < 0 ? -1 : 1));
        }
        function BMCompleteEvent(e, t) {
          ((this.type = e), (this.direction = t < 0 ? -1 : 1));
        }
        function BMCompleteLoopEvent(e, t, n, r) {
          ((this.type = e),
            (this.currentLoop = n),
            (this.totalLoops = t),
            (this.direction = r < 0 ? -1 : 1));
        }
        function BMSegmentStartEvent(e, t, n) {
          ((this.type = e), (this.firstFrame = t), (this.totalFrames = n));
        }
        function BMDestroyEvent(e, t) {
          ((this.type = e), (this.target = t));
        }
        function BMRenderFrameErrorEvent(e, t) {
          ((this.type = `renderFrameError`),
            (this.nativeError = e),
            (this.currentTime = t));
        }
        function BMConfigErrorEvent(e) {
          ((this.type = `configError`), (this.nativeError = e));
        }
        function BMAnimationConfigErrorEvent(e, t) {
          ((this.type = e), (this.nativeError = t));
        }
        var createElementID = (function () {
          var e = 0;
          return function () {
            return ((e += 1), idPrefix$1 + `__lottie_element_` + e);
          };
        })();
        function HSVtoRGB(e, t, n) {
          var r,
            i,
            a,
            o = Math.floor(e * 6),
            s = e * 6 - o,
            c = n * (1 - t),
            l = n * (1 - s * t),
            u = n * (1 - (1 - s) * t);
          switch (o % 6) {
            case 0:
              ((r = n), (i = u), (a = c));
              break;
            case 1:
              ((r = l), (i = n), (a = c));
              break;
            case 2:
              ((r = c), (i = n), (a = u));
              break;
            case 3:
              ((r = c), (i = l), (a = n));
              break;
            case 4:
              ((r = u), (i = c), (a = n));
              break;
            case 5:
              ((r = n), (i = c), (a = l));
          }
          return [r, i, a];
        }
        function RGBtoHSV(e, t, n) {
          var r = Math.max(e, t, n),
            i = Math.min(e, t, n),
            a = r - i,
            o,
            s = r === 0 ? 0 : a / r,
            c = r / 255;
          switch (r) {
            case i:
              o = 0;
              break;
            case e:
              ((o = t - n + a * (t < n ? 6 : 0)), (o /= 6 * a));
              break;
            case t:
              ((o = n - e + a * 2), (o /= 6 * a));
              break;
            case n:
              ((o = e - t + a * 4), (o /= 6 * a));
          }
          return [o, s, c];
        }
        function addSaturationToRGB(e, t) {
          var n = RGBtoHSV(e[0] * 255, e[1] * 255, e[2] * 255);
          return (
            (n[1] += t),
            n[1] > 1 ? (n[1] = 1) : n[1] <= 0 && (n[1] = 0),
            HSVtoRGB(n[0], n[1], n[2])
          );
        }
        function addBrightnessToRGB(e, t) {
          var n = RGBtoHSV(e[0] * 255, e[1] * 255, e[2] * 255);
          return (
            (n[2] += t),
            n[2] > 1 ? (n[2] = 1) : n[2] < 0 && (n[2] = 0),
            HSVtoRGB(n[0], n[1], n[2])
          );
        }
        function addHueToRGB(e, t) {
          var n = RGBtoHSV(e[0] * 255, e[1] * 255, e[2] * 255);
          return (
            (n[0] += t / 360),
            n[0] > 1 ? --n[0] : n[0] < 0 && (n[0] += 1),
            HSVtoRGB(n[0], n[1], n[2])
          );
        }
        var rgbToHex = (function () {
            for (var e = [], t = 0, n; t < 256; t += 1)
              ((n = t.toString(16)), (e[t] = n.length === 1 ? `0` + n : n));
            return function (t, n, r) {
              return (
                t < 0 && (t = 0),
                n < 0 && (n = 0),
                r < 0 && (r = 0),
                `#` + e[t] + e[n] + e[r]
              );
            };
          })(),
          setSubframeEnabled = function (e) {
            subframeEnabled = !!e;
          },
          getSubframeEnabled = function () {
            return subframeEnabled;
          },
          setExpressionsPlugin = function (e) {
            expressionsPlugin = e;
          },
          getExpressionsPlugin = function () {
            return expressionsPlugin;
          },
          setExpressionInterfaces = function (e) {
            expressionsInterfaces = e;
          },
          getExpressionInterfaces = function () {
            return expressionsInterfaces;
          },
          setDefaultCurveSegments = function (e) {
            defaultCurveSegments = e;
          },
          getDefaultCurveSegments = function () {
            return defaultCurveSegments;
          },
          setIdPrefix = function (e) {
            idPrefix$1 = e;
          },
          getIdPrefix = function () {
            return idPrefix$1;
          };
        function createNS(e) {
          return document.createElementNS(svgNS, e);
        }
        function _typeof$5(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof$5 =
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
            _typeof$5(e)
          );
        }
        var dataManager = (function () {
            var e = 1,
              t = [],
              n,
              r,
              i = {
                onmessage: function () {},
                postMessage: function (e) {
                  n({ data: e });
                },
              },
              a = {
                postMessage: function (e) {
                  i.onmessage({ data: e });
                },
              };
            function o(e) {
              if (window.Worker && window.Blob && getWebWorker()) {
                var t = new Blob(
                    [`var _workerSelf = self; self.onmessage = `, e.toString()],
                    { type: `text/javascript` },
                  ),
                  r = URL.createObjectURL(t);
                return new Worker(r);
              }
              return ((n = e), i);
            }
            function s() {
              r ||
                ((r = o(function (e) {
                  function t() {
                    function e(t, n) {
                      var o,
                        s,
                        c = t.length,
                        l,
                        u,
                        d,
                        f;
                      for (s = 0; s < c; s += 1)
                        if (((o = t[s]), `ks` in o && !o.completed)) {
                          if (((o.completed = !0), o.hasMask)) {
                            var m = o.masksProperties;
                            for (u = m.length, l = 0; l < u; l += 1)
                              if (m[l].pt.k.i) a(m[l].pt.k);
                              else
                                for (f = m[l].pt.k.length, d = 0; d < f; d += 1)
                                  (m[l].pt.k[d].s && a(m[l].pt.k[d].s[0]),
                                    m[l].pt.k[d].e && a(m[l].pt.k[d].e[0]));
                          }
                          o.ty === 0
                            ? ((o.layers = r(o.refId, n)), e(o.layers, n))
                            : o.ty === 4
                              ? i(o.shapes)
                              : o.ty === 5 && p(o);
                        }
                    }
                    function t(t, n) {
                      if (t) {
                        var i = 0,
                          a = t.length;
                        for (i = 0; i < a; i += 1)
                          t[i].t === 1 &&
                            ((t[i].data.layers = r(t[i].data.refId, n)),
                            e(t[i].data.layers, n));
                      }
                    }
                    function n(e, t) {
                      for (var n = 0, r = t.length; n < r; ) {
                        if (t[n].id === e) return t[n];
                        n += 1;
                      }
                      return null;
                    }
                    function r(e, t) {
                      var r = n(e, t);
                      return r
                        ? r.layers.__used
                          ? JSON.parse(JSON.stringify(r.layers))
                          : ((r.layers.__used = !0), r.layers)
                        : null;
                    }
                    function i(e) {
                      var t,
                        n = e.length,
                        r,
                        o;
                      for (t = n - 1; t >= 0; --t)
                        if (e[t].ty === `sh`) {
                          if (e[t].ks.k.i) a(e[t].ks.k);
                          else
                            for (o = e[t].ks.k.length, r = 0; r < o; r += 1)
                              (e[t].ks.k[r].s && a(e[t].ks.k[r].s[0]),
                                e[t].ks.k[r].e && a(e[t].ks.k[r].e[0]));
                        } else e[t].ty === `gr` && i(e[t].it);
                    }
                    function a(e) {
                      var t,
                        n = e.i.length;
                      for (t = 0; t < n; t += 1)
                        ((e.i[t][0] += e.v[t][0]),
                          (e.i[t][1] += e.v[t][1]),
                          (e.o[t][0] += e.v[t][0]),
                          (e.o[t][1] += e.v[t][1]));
                    }
                    function o(e, t) {
                      var n = t ? t.split(`.`) : [100, 100, 100];
                      return e[0] > n[0]
                        ? !0
                        : n[0] > e[0]
                          ? !1
                          : e[1] > n[1]
                            ? !0
                            : n[1] > e[1]
                              ? !1
                              : e[2] > n[2]
                                ? !0
                                : n[2] > e[2]
                                  ? !1
                                  : null;
                    }
                    var s = (function () {
                        var e = [4, 4, 14];
                        function t(e) {
                          var t = e.t.d;
                          e.t.d = { k: [{ s: t, t: 0 }] };
                        }
                        function n(e) {
                          var n,
                            r = e.length;
                          for (n = 0; n < r; n += 1) e[n].ty === 5 && t(e[n]);
                        }
                        return function (t) {
                          if (o(e, t.v) && (n(t.layers), t.assets)) {
                            var r,
                              i = t.assets.length;
                            for (r = 0; r < i; r += 1)
                              t.assets[r].layers && n(t.assets[r].layers);
                          }
                        };
                      })(),
                      c = (function () {
                        var e = [4, 7, 99];
                        return function (t) {
                          if (t.chars && !o(e, t.v)) {
                            var n,
                              r = t.chars.length;
                            for (n = 0; n < r; n += 1) {
                              var a = t.chars[n];
                              a.data &&
                                a.data.shapes &&
                                (i(a.data.shapes),
                                (a.data.ip = 0),
                                (a.data.op = 99999),
                                (a.data.st = 0),
                                (a.data.sr = 1),
                                (a.data.ks = {
                                  p: { k: [0, 0], a: 0 },
                                  s: { k: [100, 100], a: 0 },
                                  a: { k: [0, 0], a: 0 },
                                  r: { k: 0, a: 0 },
                                  o: { k: 100, a: 0 },
                                }),
                                t.chars[n].t ||
                                  (a.data.shapes.push({ ty: `no` }),
                                  a.data.shapes[0].it.push({
                                    p: { k: [0, 0], a: 0 },
                                    s: { k: [100, 100], a: 0 },
                                    a: { k: [0, 0], a: 0 },
                                    r: { k: 0, a: 0 },
                                    o: { k: 100, a: 0 },
                                    sk: { k: 0, a: 0 },
                                    sa: { k: 0, a: 0 },
                                    ty: `tr`,
                                  })));
                            }
                          }
                        };
                      })(),
                      l = (function () {
                        var e = [5, 7, 15];
                        function t(e) {
                          var t = e.t.p;
                          (typeof t.a == `number` && (t.a = { a: 0, k: t.a }),
                            typeof t.p == `number` && (t.p = { a: 0, k: t.p }),
                            typeof t.r == `number` && (t.r = { a: 0, k: t.r }));
                        }
                        function n(e) {
                          var n,
                            r = e.length;
                          for (n = 0; n < r; n += 1) e[n].ty === 5 && t(e[n]);
                        }
                        return function (t) {
                          if (o(e, t.v) && (n(t.layers), t.assets)) {
                            var r,
                              i = t.assets.length;
                            for (r = 0; r < i; r += 1)
                              t.assets[r].layers && n(t.assets[r].layers);
                          }
                        };
                      })(),
                      u = (function () {
                        var e = [4, 1, 9];
                        function t(e) {
                          var n,
                            r = e.length,
                            i,
                            a;
                          for (n = 0; n < r; n += 1)
                            if (e[n].ty === `gr`) t(e[n].it);
                            else if (e[n].ty === `fl` || e[n].ty === `st`) {
                              if (e[n].c.k && e[n].c.k[0].i)
                                for (a = e[n].c.k.length, i = 0; i < a; i += 1)
                                  (e[n].c.k[i].s &&
                                    ((e[n].c.k[i].s[0] /= 255),
                                    (e[n].c.k[i].s[1] /= 255),
                                    (e[n].c.k[i].s[2] /= 255),
                                    (e[n].c.k[i].s[3] /= 255)),
                                    e[n].c.k[i].e &&
                                      ((e[n].c.k[i].e[0] /= 255),
                                      (e[n].c.k[i].e[1] /= 255),
                                      (e[n].c.k[i].e[2] /= 255),
                                      (e[n].c.k[i].e[3] /= 255)));
                              else
                                ((e[n].c.k[0] /= 255),
                                  (e[n].c.k[1] /= 255),
                                  (e[n].c.k[2] /= 255),
                                  (e[n].c.k[3] /= 255));
                            }
                        }
                        function n(e) {
                          var n,
                            r = e.length;
                          for (n = 0; n < r; n += 1)
                            e[n].ty === 4 && t(e[n].shapes);
                        }
                        return function (t) {
                          if (o(e, t.v) && (n(t.layers), t.assets)) {
                            var r,
                              i = t.assets.length;
                            for (r = 0; r < i; r += 1)
                              t.assets[r].layers && n(t.assets[r].layers);
                          }
                        };
                      })(),
                      d = (function () {
                        var e = [4, 4, 18];
                        function t(e) {
                          var n,
                            r = e.length,
                            i,
                            a;
                          for (n = r - 1; n >= 0; --n)
                            if (e[n].ty === `sh`) {
                              if (e[n].ks.k.i) e[n].ks.k.c = e[n].closed;
                              else
                                for (a = e[n].ks.k.length, i = 0; i < a; i += 1)
                                  (e[n].ks.k[i].s &&
                                    (e[n].ks.k[i].s[0].c = e[n].closed),
                                    e[n].ks.k[i].e &&
                                      (e[n].ks.k[i].e[0].c = e[n].closed));
                            } else e[n].ty === `gr` && t(e[n].it);
                        }
                        function n(e) {
                          var n,
                            r,
                            i = e.length,
                            a,
                            o,
                            s,
                            c;
                          for (r = 0; r < i; r += 1) {
                            if (((n = e[r]), n.hasMask)) {
                              var l = n.masksProperties;
                              for (o = l.length, a = 0; a < o; a += 1)
                                if (l[a].pt.k.i) l[a].pt.k.c = l[a].cl;
                                else
                                  for (
                                    c = l[a].pt.k.length, s = 0;
                                    s < c;
                                    s += 1
                                  )
                                    (l[a].pt.k[s].s &&
                                      (l[a].pt.k[s].s[0].c = l[a].cl),
                                      l[a].pt.k[s].e &&
                                        (l[a].pt.k[s].e[0].c = l[a].cl));
                            }
                            n.ty === 4 && t(n.shapes);
                          }
                        }
                        return function (t) {
                          if (o(e, t.v) && (n(t.layers), t.assets)) {
                            var r,
                              i = t.assets.length;
                            for (r = 0; r < i; r += 1)
                              t.assets[r].layers && n(t.assets[r].layers);
                          }
                        };
                      })();
                    function f(n) {
                      n.__complete ||=
                        (u(n),
                        s(n),
                        c(n),
                        l(n),
                        d(n),
                        e(n.layers, n.assets),
                        t(n.chars, n.assets),
                        !0);
                    }
                    function p(e) {
                      e.t.a.length === 0 && `m` in e.t.p;
                    }
                    var m = {};
                    return (
                      (m.completeData = f),
                      (m.checkColors = u),
                      (m.checkChars = c),
                      (m.checkPathProperties = l),
                      (m.checkShapes = d),
                      (m.completeLayers = e),
                      m
                    );
                  }
                  if (
                    ((a.dataManager ||= t()),
                    (a.assetLoader ||= (function () {
                      function e(e) {
                        var t = e.getResponseHeader(`content-type`);
                        return (t &&
                          e.responseType === `json` &&
                          t.indexOf(`json`) !== -1) ||
                          (e.response && _typeof$5(e.response) === `object`)
                          ? e.response
                          : e.response && typeof e.response == `string`
                            ? JSON.parse(e.response)
                            : e.responseText
                              ? JSON.parse(e.responseText)
                              : null;
                      }
                      function t(t, n, r, i) {
                        var a,
                          o = new XMLHttpRequest();
                        try {
                          o.responseType = `json`;
                        } catch {}
                        o.onreadystatechange = function () {
                          if (o.readyState === 4) {
                            if (o.status === 200) ((a = e(o)), r(a));
                            else
                              try {
                                ((a = e(o)), r(a));
                              } catch (e) {
                                i && i(e);
                              }
                          }
                        };
                        try {
                          o.open([`G`, `E`, `T`].join(``), t, !0);
                        } catch {
                          o.open([`G`, `E`, `T`].join(``), n + `/` + t, !0);
                        }
                        o.send();
                      }
                      return { load: t };
                    })()),
                    e.data.type === `loadAnimation`)
                  )
                    a.assetLoader.load(
                      e.data.path,
                      e.data.fullPath,
                      function (t) {
                        (a.dataManager.completeData(t),
                          a.postMessage({
                            id: e.data.id,
                            payload: t,
                            status: `success`,
                          }));
                      },
                      function () {
                        a.postMessage({ id: e.data.id, status: `error` });
                      },
                    );
                  else if (e.data.type === `complete`) {
                    var n = e.data.animation;
                    (a.dataManager.completeData(n),
                      a.postMessage({
                        id: e.data.id,
                        payload: n,
                        status: `success`,
                      }));
                  } else
                    e.data.type === `loadData` &&
                      a.assetLoader.load(
                        e.data.path,
                        e.data.fullPath,
                        function (t) {
                          a.postMessage({
                            id: e.data.id,
                            payload: t,
                            status: `success`,
                          });
                        },
                        function () {
                          a.postMessage({ id: e.data.id, status: `error` });
                        },
                      );
                })),
                (r.onmessage = function (e) {
                  var n = e.data,
                    r = n.id,
                    i = t[r];
                  ((t[r] = null),
                    n.status === `success`
                      ? i.onComplete(n.payload)
                      : i.onError && i.onError());
                }));
            }
            function c(n, r) {
              e += 1;
              var i = `processId_` + e;
              return ((t[i] = { onComplete: n, onError: r }), i);
            }
            function l(e, t, n) {
              s();
              var i = c(t, n);
              r.postMessage({
                type: `loadAnimation`,
                path: e,
                fullPath: window.location.origin + window.location.pathname,
                id: i,
              });
            }
            function u(e, t, n) {
              s();
              var i = c(t, n);
              r.postMessage({
                type: `loadData`,
                path: e,
                fullPath: window.location.origin + window.location.pathname,
                id: i,
              });
            }
            function d(e, t, n) {
              s();
              var i = c(t, n);
              r.postMessage({ type: `complete`, animation: e, id: i });
            }
            return { loadAnimation: l, loadData: u, completeAnimation: d };
          })(),
          ImagePreloader = (function () {
            var e = (function () {
              var e = createTag(`canvas`);
              ((e.width = 1), (e.height = 1));
              var t = e.getContext(`2d`);
              return (
                (t.fillStyle = `rgba(0,0,0,0)`),
                t.fillRect(0, 0, 1, 1),
                e
              );
            })();
            function t() {
              ((this.loadedAssets += 1),
                this.loadedAssets === this.totalImages &&
                  this.loadedFootagesCount === this.totalFootages &&
                  this.imagesLoadedCb &&
                  this.imagesLoadedCb(null));
            }
            function n() {
              ((this.loadedFootagesCount += 1),
                this.loadedAssets === this.totalImages &&
                  this.loadedFootagesCount === this.totalFootages &&
                  this.imagesLoadedCb &&
                  this.imagesLoadedCb(null));
            }
            function r(e, t, n) {
              var r = ``;
              if (e.e) r = e.p;
              else if (t) {
                var i = e.p;
                (i.indexOf(`images/`) !== -1 && (i = i.split(`/`)[1]),
                  (r = t + i));
              } else ((r = n), (r += e.u ? e.u : ``), (r += e.p));
              return r;
            }
            function i(e) {
              var t = 0,
                n = setInterval(
                  function () {
                    ((e.getBBox().width || t > 500) &&
                      (this._imageLoaded(), clearInterval(n)),
                      (t += 1));
                  }.bind(this),
                  50,
                );
            }
            function a(t) {
              var n = r(t, this.assetsPath, this.path),
                i = createNS(`image`);
              (isSafari
                ? this.testImageLoaded(i)
                : i.addEventListener(`load`, this._imageLoaded, !1),
                i.addEventListener(
                  `error`,
                  function () {
                    ((a.img = e), this._imageLoaded());
                  }.bind(this),
                  !1,
                ),
                i.setAttributeNS(`http://www.w3.org/1999/xlink`, `href`, n),
                this._elementHelper.append
                  ? this._elementHelper.append(i)
                  : this._elementHelper.appendChild(i));
              var a = { img: i, assetData: t };
              return a;
            }
            function o(t) {
              var n = r(t, this.assetsPath, this.path),
                i = createTag(`img`);
              ((i.crossOrigin = `anonymous`),
                i.addEventListener(`load`, this._imageLoaded, !1),
                i.addEventListener(
                  `error`,
                  function () {
                    ((a.img = e), this._imageLoaded());
                  }.bind(this),
                  !1,
                ),
                (i.src = n));
              var a = { img: i, assetData: t };
              return a;
            }
            function s(e) {
              var t = { assetData: e },
                n = r(e, this.assetsPath, this.path);
              return (
                dataManager.loadData(
                  n,
                  function (e) {
                    ((t.img = e), this._footageLoaded());
                  }.bind(this),
                  function () {
                    ((t.img = {}), this._footageLoaded());
                  }.bind(this),
                ),
                t
              );
            }
            function c(e, t) {
              this.imagesLoadedCb = t;
              var n,
                r = e.length;
              for (n = 0; n < r; n += 1)
                e[n].layers ||
                  (!e[n].t || e[n].t === `seq`
                    ? ((this.totalImages += 1),
                      this.images.push(this._createImageData(e[n])))
                    : e[n].t === 3 &&
                      ((this.totalFootages += 1),
                      this.images.push(this.createFootageData(e[n]))));
            }
            function l(e) {
              this.path = e || ``;
            }
            function u(e) {
              this.assetsPath = e || ``;
            }
            function d(e) {
              for (var t = 0, n = this.images.length; t < n; ) {
                if (this.images[t].assetData === e) return this.images[t].img;
                t += 1;
              }
              return null;
            }
            function f() {
              ((this.imagesLoadedCb = null), (this.images.length = 0));
            }
            function p() {
              return this.totalImages === this.loadedAssets;
            }
            function m() {
              return this.totalFootages === this.loadedFootagesCount;
            }
            function h(e, t) {
              e === `svg`
                ? ((this._elementHelper = t),
                  (this._createImageData = this.createImageData.bind(this)))
                : (this._createImageData = this.createImgData.bind(this));
            }
            function g() {
              ((this._imageLoaded = t.bind(this)),
                (this._footageLoaded = n.bind(this)),
                (this.testImageLoaded = i.bind(this)),
                (this.createFootageData = s.bind(this)),
                (this.assetsPath = ``),
                (this.path = ``),
                (this.totalImages = 0),
                (this.totalFootages = 0),
                (this.loadedAssets = 0),
                (this.loadedFootagesCount = 0),
                (this.imagesLoadedCb = null),
                (this.images = []));
            }
            return (
              (g.prototype = {
                loadAssets: c,
                setAssetsPath: u,
                setPath: l,
                loadedImages: p,
                loadedFootages: m,
                destroy: f,
                getAsset: d,
                createImgData: o,
                createImageData: a,
                imageLoaded: t,
                footageLoaded: n,
                setCacheType: h,
              }),
              g
            );
          })();
        function BaseEvent() {}
        BaseEvent.prototype = {
          triggerEvent: function (e, t) {
            if (this._cbs[e])
              for (var n = this._cbs[e], r = 0; r < n.length; r += 1) n[r](t);
          },
          addEventListener: function (e, t) {
            return (
              this._cbs[e] || (this._cbs[e] = []),
              this._cbs[e].push(t),
              function () {
                this.removeEventListener(e, t);
              }.bind(this)
            );
          },
          removeEventListener: function (e, t) {
            if (!t) this._cbs[e] = null;
            else if (this._cbs[e]) {
              for (var n = 0, r = this._cbs[e].length; n < r; )
                (this._cbs[e][n] === t && (this._cbs[e].splice(n, 1), --n, --r),
                  (n += 1));
              this._cbs[e].length || (this._cbs[e] = null);
            }
          },
        };
        var markerParser = (function () {
            function e(e) {
              for (
                var t = e.split(`\r
`),
                  n = {},
                  r,
                  i = 0,
                  a = 0;
                a < t.length;
                a += 1
              )
                ((r = t[a].split(`:`)),
                  r.length === 2 && ((n[r[0]] = r[1].trim()), (i += 1)));
              if (i === 0) throw Error();
              return n;
            }
            return function (t) {
              for (var n = [], r = 0; r < t.length; r += 1) {
                var i = t[r],
                  a = { time: i.tm, duration: i.dr };
                try {
                  a.payload = JSON.parse(t[r].cm);
                } catch {
                  try {
                    a.payload = e(t[r].cm);
                  } catch {
                    a.payload = { name: t[r].cm };
                  }
                }
                n.push(a);
              }
              return n;
            };
          })(),
          ProjectInterface = (function () {
            function e(e) {
              this.compositions.push(e);
            }
            return function () {
              function t(e) {
                for (var t = 0, n = this.compositions.length; t < n; ) {
                  if (
                    this.compositions[t].data &&
                    this.compositions[t].data.nm === e
                  )
                    return (
                      this.compositions[t].prepareFrame &&
                        this.compositions[t].data.xt &&
                        this.compositions[t].prepareFrame(this.currentFrame),
                      this.compositions[t].compInterface
                    );
                  t += 1;
                }
                return null;
              }
              return (
                (t.compositions = []),
                (t.currentFrame = 0),
                (t.registerComposition = e),
                t
              );
            };
          })(),
          renderers = {},
          registerRenderer = function (e, t) {
            renderers[e] = t;
          };
        function getRenderer(e) {
          return renderers[e];
        }
        function getRegisteredRenderer() {
          if (renderers.canvas) return `canvas`;
          for (var e in renderers) if (renderers[e]) return e;
          return ``;
        }
        function _typeof$4(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof$4 =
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
            _typeof$4(e)
          );
        }
        var AnimationItem = function () {
          ((this._cbs = []),
            (this.name = ``),
            (this.path = ``),
            (this.isLoaded = !1),
            (this.currentFrame = 0),
            (this.currentRawFrame = 0),
            (this.firstFrame = 0),
            (this.totalFrames = 0),
            (this.frameRate = 0),
            (this.frameMult = 0),
            (this.playSpeed = 1),
            (this.playDirection = 1),
            (this.playCount = 0),
            (this.animationData = {}),
            (this.assets = []),
            (this.isPaused = !0),
            (this.autoplay = !1),
            (this.loop = !0),
            (this.renderer = null),
            (this.animationID = createElementID()),
            (this.assetsPath = ``),
            (this.timeCompleted = 0),
            (this.segmentPos = 0),
            (this.isSubframeEnabled = getSubframeEnabled()),
            (this.segments = []),
            (this._idle = !0),
            (this._completedLoop = !1),
            (this.projectInterface = ProjectInterface()),
            (this.imagePreloader = new ImagePreloader()),
            (this.audioController = audioControllerFactory()),
            (this.markers = []),
            (this.configAnimation = this.configAnimation.bind(this)),
            (this.onSetupError = this.onSetupError.bind(this)),
            (this.onSegmentComplete = this.onSegmentComplete.bind(this)),
            (this.drawnFrameEvent = new BMEnterFrameEvent(
              `drawnFrame`,
              0,
              0,
              0,
            )),
            (this.expressionsPlugin = getExpressionsPlugin()));
        };
        (extendPrototype([BaseEvent], AnimationItem),
          (AnimationItem.prototype.setParams = function (e) {
            (e.wrapper || e.container) &&
              (this.wrapper = e.wrapper || e.container);
            var t = `svg`;
            e.animType ? (t = e.animType) : e.renderer && (t = e.renderer);
            var n = getRenderer(t);
            ((this.renderer = new n(this, e.rendererSettings)),
              this.imagePreloader.setCacheType(
                t,
                this.renderer.globalData.defs,
              ),
              this.renderer.setProjectInterface(this.projectInterface),
              (this.animType = t),
              (this.loop =
                e.loop === `` ||
                e.loop === null ||
                e.loop === void 0 ||
                e.loop === !0 ||
                (e.loop !== !1 && parseInt(e.loop, 10))),
              (this.autoplay = `autoplay` in e ? e.autoplay : !0),
              (this.name = e.name ? e.name : ``),
              (this.autoloadSegments =
                !Object.prototype.hasOwnProperty.call(e, `autoloadSegments`) ||
                e.autoloadSegments),
              (this.assetsPath = e.assetsPath),
              (this.initialSegment = e.initialSegment),
              e.audioFactory &&
                this.audioController.setAudioFactory(e.audioFactory),
              e.animationData
                ? this.setupAnimation(e.animationData)
                : e.path &&
                  ((this.path =
                    e.path.lastIndexOf(`\\`) === -1
                      ? e.path.substr(0, e.path.lastIndexOf(`/`) + 1)
                      : e.path.substr(0, e.path.lastIndexOf(`\\`) + 1)),
                  (this.fileName = e.path.substr(e.path.lastIndexOf(`/`) + 1)),
                  (this.fileName = this.fileName.substr(
                    0,
                    this.fileName.lastIndexOf(`.json`),
                  )),
                  dataManager.loadAnimation(
                    e.path,
                    this.configAnimation,
                    this.onSetupError,
                  )));
          }),
          (AnimationItem.prototype.onSetupError = function () {
            this.trigger(`data_failed`);
          }),
          (AnimationItem.prototype.setupAnimation = function (e) {
            dataManager.completeAnimation(e, this.configAnimation);
          }),
          (AnimationItem.prototype.setData = function (e, t) {
            t && _typeof$4(t) !== `object` && (t = JSON.parse(t));
            var n = { wrapper: e, animationData: t },
              r = e.attributes;
            ((n.path = r.getNamedItem(`data-animation-path`)
              ? r.getNamedItem(`data-animation-path`).value
              : r.getNamedItem(`data-bm-path`)
                ? r.getNamedItem(`data-bm-path`).value
                : r.getNamedItem(`bm-path`)
                  ? r.getNamedItem(`bm-path`).value
                  : ``),
              (n.animType = r.getNamedItem(`data-anim-type`)
                ? r.getNamedItem(`data-anim-type`).value
                : r.getNamedItem(`data-bm-type`)
                  ? r.getNamedItem(`data-bm-type`).value
                  : r.getNamedItem(`bm-type`)
                    ? r.getNamedItem(`bm-type`).value
                    : r.getNamedItem(`data-bm-renderer`)
                      ? r.getNamedItem(`data-bm-renderer`).value
                      : r.getNamedItem(`bm-renderer`)
                        ? r.getNamedItem(`bm-renderer`).value
                        : getRegisteredRenderer() || `canvas`));
            var i = r.getNamedItem(`data-anim-loop`)
              ? r.getNamedItem(`data-anim-loop`).value
              : r.getNamedItem(`data-bm-loop`)
                ? r.getNamedItem(`data-bm-loop`).value
                : r.getNamedItem(`bm-loop`)
                  ? r.getNamedItem(`bm-loop`).value
                  : ``;
            (i === `false`
              ? (n.loop = !1)
              : i === `true`
                ? (n.loop = !0)
                : i !== `` && (n.loop = parseInt(i, 10)),
              (n.autoplay =
                (r.getNamedItem(`data-anim-autoplay`)
                  ? r.getNamedItem(`data-anim-autoplay`).value
                  : r.getNamedItem(`data-bm-autoplay`)
                    ? r.getNamedItem(`data-bm-autoplay`).value
                    : !r.getNamedItem(`bm-autoplay`) ||
                      r.getNamedItem(`bm-autoplay`).value) !== `false`),
              (n.name = r.getNamedItem(`data-name`)
                ? r.getNamedItem(`data-name`).value
                : r.getNamedItem(`data-bm-name`)
                  ? r.getNamedItem(`data-bm-name`).value
                  : r.getNamedItem(`bm-name`)
                    ? r.getNamedItem(`bm-name`).value
                    : ``),
              (r.getNamedItem(`data-anim-prerender`)
                ? r.getNamedItem(`data-anim-prerender`).value
                : r.getNamedItem(`data-bm-prerender`)
                  ? r.getNamedItem(`data-bm-prerender`).value
                  : r.getNamedItem(`bm-prerender`)
                    ? r.getNamedItem(`bm-prerender`).value
                    : ``) === `false` && (n.prerender = !1),
              n.path ? this.setParams(n) : this.trigger(`destroy`));
          }),
          (AnimationItem.prototype.includeLayers = function (e) {
            e.op > this.animationData.op &&
              ((this.animationData.op = e.op),
              (this.totalFrames = Math.floor(e.op - this.animationData.ip)));
            var t = this.animationData.layers,
              n,
              r = t.length,
              i = e.layers,
              a,
              o = i.length;
            for (a = 0; a < o; a += 1)
              for (n = 0; n < r; ) {
                if (t[n].id === i[a].id) {
                  t[n] = i[a];
                  break;
                }
                n += 1;
              }
            if (
              ((e.chars || e.fonts) &&
                (this.renderer.globalData.fontManager.addChars(e.chars),
                this.renderer.globalData.fontManager.addFonts(
                  e.fonts,
                  this.renderer.globalData.defs,
                )),
              e.assets)
            )
              for (r = e.assets.length, n = 0; n < r; n += 1)
                this.animationData.assets.push(e.assets[n]);
            ((this.animationData.__complete = !1),
              dataManager.completeAnimation(
                this.animationData,
                this.onSegmentComplete,
              ));
          }),
          (AnimationItem.prototype.onSegmentComplete = function (e) {
            this.animationData = e;
            var t = getExpressionsPlugin();
            (t && t.initExpressions(this), this.loadNextSegment());
          }),
          (AnimationItem.prototype.loadNextSegment = function () {
            var e = this.animationData.segments;
            if (!e || e.length === 0 || !this.autoloadSegments) {
              (this.trigger(`data_ready`),
                (this.timeCompleted = this.totalFrames));
              return;
            }
            var t = e.shift();
            this.timeCompleted = t.time * this.frameRate;
            var n = this.path + this.fileName + `_` + this.segmentPos + `.json`;
            ((this.segmentPos += 1),
              dataManager.loadData(
                n,
                this.includeLayers.bind(this),
                function () {
                  this.trigger(`data_failed`);
                }.bind(this),
              ));
          }),
          (AnimationItem.prototype.loadSegments = function () {
            (this.animationData.segments ||
              (this.timeCompleted = this.totalFrames),
              this.loadNextSegment());
          }),
          (AnimationItem.prototype.imagesLoaded = function () {
            (this.trigger(`loaded_images`), this.checkLoaded());
          }),
          (AnimationItem.prototype.preloadImages = function () {
            (this.imagePreloader.setAssetsPath(this.assetsPath),
              this.imagePreloader.setPath(this.path),
              this.imagePreloader.loadAssets(
                this.animationData.assets,
                this.imagesLoaded.bind(this),
              ));
          }),
          (AnimationItem.prototype.configAnimation = function (e) {
            if (this.renderer)
              try {
                ((this.animationData = e),
                  this.initialSegment
                    ? ((this.totalFrames = Math.floor(
                        this.initialSegment[1] - this.initialSegment[0],
                      )),
                      (this.firstFrame = Math.round(this.initialSegment[0])))
                    : ((this.totalFrames = Math.floor(
                        this.animationData.op - this.animationData.ip,
                      )),
                      (this.firstFrame = Math.round(this.animationData.ip))),
                  this.renderer.configAnimation(e),
                  (e.assets ||= []),
                  (this.assets = this.animationData.assets),
                  (this.frameRate = this.animationData.fr),
                  (this.frameMult = this.animationData.fr / 1e3),
                  this.renderer.searchExtraCompositions(e.assets),
                  (this.markers = markerParser(e.markers || [])),
                  this.trigger(`config_ready`),
                  this.preloadImages(),
                  this.loadSegments(),
                  this.updaFrameModifier(),
                  this.waitForFontsLoaded(),
                  this.isPaused && this.audioController.pause());
              } catch (e) {
                this.triggerConfigError(e);
              }
          }),
          (AnimationItem.prototype.waitForFontsLoaded = function () {
            this.renderer &&
              (this.renderer.globalData.fontManager.isLoaded
                ? this.checkLoaded()
                : setTimeout(this.waitForFontsLoaded.bind(this), 20));
          }),
          (AnimationItem.prototype.checkLoaded = function () {
            if (
              !this.isLoaded &&
              this.renderer.globalData.fontManager.isLoaded &&
              (this.imagePreloader.loadedImages() ||
                this.renderer.rendererType !== `canvas`) &&
              this.imagePreloader.loadedFootages()
            ) {
              this.isLoaded = !0;
              var e = getExpressionsPlugin();
              (e && e.initExpressions(this),
                this.renderer.initItems(),
                setTimeout(
                  function () {
                    this.trigger(`DOMLoaded`);
                  }.bind(this),
                  0,
                ),
                this.gotoFrame(),
                this.autoplay && this.play());
            }
          }),
          (AnimationItem.prototype.resize = function (e, t) {
            var n = typeof e == `number` ? e : void 0,
              r = typeof t == `number` ? t : void 0;
            this.renderer.updateContainerSize(n, r);
          }),
          (AnimationItem.prototype.setSubframe = function (e) {
            this.isSubframeEnabled = !!e;
          }),
          (AnimationItem.prototype.gotoFrame = function () {
            ((this.currentFrame = this.isSubframeEnabled
              ? this.currentRawFrame
              : ~~this.currentRawFrame),
              this.timeCompleted !== this.totalFrames &&
                this.currentFrame > this.timeCompleted &&
                (this.currentFrame = this.timeCompleted),
              this.trigger(`enterFrame`),
              this.renderFrame(),
              this.trigger(`drawnFrame`));
          }),
          (AnimationItem.prototype.renderFrame = function () {
            if (this.isLoaded !== !1 && this.renderer)
              try {
                (this.expressionsPlugin && this.expressionsPlugin.resetFrame(),
                  this.renderer.renderFrame(
                    this.currentFrame + this.firstFrame,
                  ));
              } catch (e) {
                this.triggerRenderFrameError(e);
              }
          }),
          (AnimationItem.prototype.play = function (e) {
            (e && this.name !== e) ||
              (this.isPaused === !0 &&
                ((this.isPaused = !1),
                this.trigger(`_play`),
                this.audioController.resume(),
                this._idle && ((this._idle = !1), this.trigger(`_active`))));
          }),
          (AnimationItem.prototype.pause = function (e) {
            (e && this.name !== e) ||
              (this.isPaused === !1 &&
                ((this.isPaused = !0),
                this.trigger(`_pause`),
                (this._idle = !0),
                this.trigger(`_idle`),
                this.audioController.pause()));
          }),
          (AnimationItem.prototype.togglePause = function (e) {
            (e && this.name !== e) ||
              (this.isPaused === !0 ? this.play() : this.pause());
          }),
          (AnimationItem.prototype.stop = function (e) {
            (e && this.name !== e) ||
              (this.pause(),
              (this.playCount = 0),
              (this._completedLoop = !1),
              this.setCurrentRawFrameValue(0));
          }),
          (AnimationItem.prototype.getMarkerData = function (e) {
            for (var t, n = 0; n < this.markers.length; n += 1)
              if (((t = this.markers[n]), t.payload && t.payload.name === e))
                return t;
            return null;
          }),
          (AnimationItem.prototype.goToAndStop = function (e, t, n) {
            if (!(n && this.name !== n)) {
              var r = Number(e);
              if (isNaN(r)) {
                var i = this.getMarkerData(e);
                i && this.goToAndStop(i.time, !0);
              } else
                t
                  ? this.setCurrentRawFrameValue(e)
                  : this.setCurrentRawFrameValue(e * this.frameModifier);
              this.pause();
            }
          }),
          (AnimationItem.prototype.goToAndPlay = function (e, t, n) {
            if (!(n && this.name !== n)) {
              var r = Number(e);
              if (isNaN(r)) {
                var i = this.getMarkerData(e);
                i &&
                  (i.duration
                    ? this.playSegments([i.time, i.time + i.duration], !0)
                    : this.goToAndStop(i.time, !0));
              } else this.goToAndStop(r, t, n);
              this.play();
            }
          }),
          (AnimationItem.prototype.advanceTime = function (e) {
            if (this.isPaused !== !0 && this.isLoaded !== !1) {
              var t = this.currentRawFrame + e * this.frameModifier,
                n = !1;
              (t >= this.totalFrames - 1 && this.frameModifier > 0
                ? !this.loop || this.playCount === this.loop
                  ? this.checkSegments(
                      t > this.totalFrames ? t % this.totalFrames : 0,
                    ) || ((n = !0), (t = this.totalFrames - 1))
                  : t >= this.totalFrames
                    ? ((this.playCount += 1),
                      this.checkSegments(t % this.totalFrames) ||
                        (this.setCurrentRawFrameValue(t % this.totalFrames),
                        (this._completedLoop = !0),
                        this.trigger(`loopComplete`)))
                    : this.setCurrentRawFrameValue(t)
                : t < 0
                  ? this.checkSegments(t % this.totalFrames) ||
                    (this.loop && !(this.playCount-- <= 0 && this.loop !== !0)
                      ? (this.setCurrentRawFrameValue(
                          this.totalFrames + (t % this.totalFrames),
                        ),
                        this._completedLoop
                          ? this.trigger(`loopComplete`)
                          : (this._completedLoop = !0))
                      : ((n = !0), (t = 0)))
                  : this.setCurrentRawFrameValue(t),
                n &&
                  (this.setCurrentRawFrameValue(t),
                  this.pause(),
                  this.trigger(`complete`)));
            }
          }),
          (AnimationItem.prototype.adjustSegment = function (e, t) {
            ((this.playCount = 0),
              e[1] < e[0]
                ? (this.frameModifier > 0 &&
                    (this.playSpeed < 0
                      ? this.setSpeed(-this.playSpeed)
                      : this.setDirection(-1)),
                  (this.totalFrames = e[0] - e[1]),
                  (this.timeCompleted = this.totalFrames),
                  (this.firstFrame = e[1]),
                  this.setCurrentRawFrameValue(this.totalFrames - 0.001 - t))
                : e[1] > e[0] &&
                  (this.frameModifier < 0 &&
                    (this.playSpeed < 0
                      ? this.setSpeed(-this.playSpeed)
                      : this.setDirection(1)),
                  (this.totalFrames = e[1] - e[0]),
                  (this.timeCompleted = this.totalFrames),
                  (this.firstFrame = e[0]),
                  this.setCurrentRawFrameValue(0.001 + t)),
              this.trigger(`segmentStart`));
          }),
          (AnimationItem.prototype.setSegment = function (e, t) {
            var n = -1;
            (this.isPaused &&
              (this.currentRawFrame + this.firstFrame < e
                ? (n = e)
                : this.currentRawFrame + this.firstFrame > t && (n = t - e)),
              (this.firstFrame = e),
              (this.totalFrames = t - e),
              (this.timeCompleted = this.totalFrames),
              n !== -1 && this.goToAndStop(n, !0));
          }),
          (AnimationItem.prototype.playSegments = function (e, t) {
            if (
              (t && (this.segments.length = 0), _typeof$4(e[0]) === `object`)
            ) {
              var n,
                r = e.length;
              for (n = 0; n < r; n += 1) this.segments.push(e[n]);
            } else this.segments.push(e);
            (this.segments.length &&
              t &&
              this.adjustSegment(this.segments.shift(), 0),
              this.isPaused && this.play());
          }),
          (AnimationItem.prototype.resetSegments = function (e) {
            ((this.segments.length = 0),
              this.segments.push([
                this.animationData.ip,
                this.animationData.op,
              ]),
              e && this.checkSegments(0));
          }),
          (AnimationItem.prototype.checkSegments = function (e) {
            return this.segments.length
              ? (this.adjustSegment(this.segments.shift(), e), !0)
              : !1;
          }),
          (AnimationItem.prototype.destroy = function (e) {
            (e && this.name !== e) ||
              !this.renderer ||
              (this.renderer.destroy(),
              this.imagePreloader.destroy(),
              this.trigger(`destroy`),
              (this._cbs = null),
              (this.onEnterFrame = null),
              (this.onLoopComplete = null),
              (this.onComplete = null),
              (this.onSegmentStart = null),
              (this.onDestroy = null),
              (this.renderer = null),
              (this.expressionsPlugin = null),
              (this.imagePreloader = null),
              (this.projectInterface = null));
          }),
          (AnimationItem.prototype.setCurrentRawFrameValue = function (e) {
            ((this.currentRawFrame = e), this.gotoFrame());
          }),
          (AnimationItem.prototype.setSpeed = function (e) {
            ((this.playSpeed = e), this.updaFrameModifier());
          }),
          (AnimationItem.prototype.setDirection = function (e) {
            ((this.playDirection = e < 0 ? -1 : 1), this.updaFrameModifier());
          }),
          (AnimationItem.prototype.setLoop = function (e) {
            this.loop = e;
          }),
          (AnimationItem.prototype.setVolume = function (e, t) {
            (t && this.name !== t) || this.audioController.setVolume(e);
          }),
          (AnimationItem.prototype.getVolume = function () {
            return this.audioController.getVolume();
          }),
          (AnimationItem.prototype.mute = function (e) {
            (e && this.name !== e) || this.audioController.mute();
          }),
          (AnimationItem.prototype.unmute = function (e) {
            (e && this.name !== e) || this.audioController.unmute();
          }),
          (AnimationItem.prototype.updaFrameModifier = function () {
            ((this.frameModifier =
              this.frameMult * this.playSpeed * this.playDirection),
              this.audioController.setRate(
                this.playSpeed * this.playDirection,
              ));
          }),
          (AnimationItem.prototype.getPath = function () {
            return this.path;
          }),
          (AnimationItem.prototype.getAssetsPath = function (e) {
            var t = ``;
            if (e.e) t = e.p;
            else if (this.assetsPath) {
              var n = e.p;
              (n.indexOf(`images/`) !== -1 && (n = n.split(`/`)[1]),
                (t = this.assetsPath + n));
            } else ((t = this.path), (t += e.u ? e.u : ``), (t += e.p));
            return t;
          }),
          (AnimationItem.prototype.getAssetData = function (e) {
            for (var t = 0, n = this.assets.length; t < n; ) {
              if (e === this.assets[t].id) return this.assets[t];
              t += 1;
            }
            return null;
          }),
          (AnimationItem.prototype.hide = function () {
            this.renderer.hide();
          }),
          (AnimationItem.prototype.show = function () {
            this.renderer.show();
          }),
          (AnimationItem.prototype.getDuration = function (e) {
            return e ? this.totalFrames : this.totalFrames / this.frameRate;
          }),
          (AnimationItem.prototype.updateDocumentData = function (e, t, n) {
            try {
              this.renderer.getElementByPath(e).updateDocumentData(t, n);
            } catch {}
          }),
          (AnimationItem.prototype.trigger = function (e) {
            if (this._cbs && this._cbs[e])
              switch (e) {
                case `enterFrame`:
                  this.triggerEvent(
                    e,
                    new BMEnterFrameEvent(
                      e,
                      this.currentFrame,
                      this.totalFrames,
                      this.frameModifier,
                    ),
                  );
                  break;
                case `drawnFrame`:
                  ((this.drawnFrameEvent.currentTime = this.currentFrame),
                    (this.drawnFrameEvent.totalTime = this.totalFrames),
                    (this.drawnFrameEvent.direction = this.frameModifier),
                    this.triggerEvent(e, this.drawnFrameEvent));
                  break;
                case `loopComplete`:
                  this.triggerEvent(
                    e,
                    new BMCompleteLoopEvent(
                      e,
                      this.loop,
                      this.playCount,
                      this.frameMult,
                    ),
                  );
                  break;
                case `complete`:
                  this.triggerEvent(e, new BMCompleteEvent(e, this.frameMult));
                  break;
                case `segmentStart`:
                  this.triggerEvent(
                    e,
                    new BMSegmentStartEvent(
                      e,
                      this.firstFrame,
                      this.totalFrames,
                    ),
                  );
                  break;
                case `destroy`:
                  this.triggerEvent(e, new BMDestroyEvent(e, this));
                  break;
                default:
                  this.triggerEvent(e);
              }
            (e === `enterFrame` &&
              this.onEnterFrame &&
              this.onEnterFrame.call(
                this,
                new BMEnterFrameEvent(
                  e,
                  this.currentFrame,
                  this.totalFrames,
                  this.frameMult,
                ),
              ),
              e === `loopComplete` &&
                this.onLoopComplete &&
                this.onLoopComplete.call(
                  this,
                  new BMCompleteLoopEvent(
                    e,
                    this.loop,
                    this.playCount,
                    this.frameMult,
                  ),
                ),
              e === `complete` &&
                this.onComplete &&
                this.onComplete.call(
                  this,
                  new BMCompleteEvent(e, this.frameMult),
                ),
              e === `segmentStart` &&
                this.onSegmentStart &&
                this.onSegmentStart.call(
                  this,
                  new BMSegmentStartEvent(e, this.firstFrame, this.totalFrames),
                ),
              e === `destroy` &&
                this.onDestroy &&
                this.onDestroy.call(this, new BMDestroyEvent(e, this)));
          }),
          (AnimationItem.prototype.triggerRenderFrameError = function (e) {
            var t = new BMRenderFrameErrorEvent(e, this.currentFrame);
            (this.triggerEvent(`error`, t),
              this.onError && this.onError.call(this, t));
          }),
          (AnimationItem.prototype.triggerConfigError = function (e) {
            var t = new BMConfigErrorEvent(e, this.currentFrame);
            (this.triggerEvent(`error`, t),
              this.onError && this.onError.call(this, t));
          }));
        var animationManager = (function () {
            var e = {},
              t = [],
              n = 0,
              r = 0,
              i = 0,
              a = !0,
              o = !1;
            function s(e) {
              for (var n = 0, i = e.target; n < r; )
                (t[n].animation === i &&
                  (t.splice(n, 1), --n, --r, i.isPaused || d()),
                  (n += 1));
            }
            function c(e, n) {
              if (!e) return null;
              for (var i = 0; i < r; ) {
                if (t[i].elem === e && t[i].elem !== null)
                  return t[i].animation;
                i += 1;
              }
              var a = new AnimationItem();
              return (f(a, e), a.setData(e, n), a);
            }
            function l() {
              var e,
                n = t.length,
                r = [];
              for (e = 0; e < n; e += 1) r.push(t[e].animation);
              return r;
            }
            function u() {
              ((i += 1), E());
            }
            function d() {
              --i;
            }
            function f(e, n) {
              (e.addEventListener(`destroy`, s),
                e.addEventListener(`_active`, u),
                e.addEventListener(`_idle`, d),
                t.push({ elem: n, animation: e }),
                (r += 1));
            }
            function p(e) {
              var t = new AnimationItem();
              return (f(t, null), t.setParams(e), t);
            }
            function m(e, n) {
              for (var i = 0; i < r; i += 1) t[i].animation.setSpeed(e, n);
            }
            function h(e, n) {
              for (var i = 0; i < r; i += 1) t[i].animation.setDirection(e, n);
            }
            function g(e) {
              for (var n = 0; n < r; n += 1) t[n].animation.play(e);
            }
            function _(e) {
              for (var s = e - n, c = 0; c < r; c += 1)
                t[c].animation.advanceTime(s);
              ((n = e), i && !o ? window.requestAnimationFrame(_) : (a = !0));
            }
            function v(e) {
              ((n = e), window.requestAnimationFrame(_));
            }
            function y(e) {
              for (var n = 0; n < r; n += 1) t[n].animation.pause(e);
            }
            function b(e, n, i) {
              for (var a = 0; a < r; a += 1)
                t[a].animation.goToAndStop(e, n, i);
            }
            function x(e) {
              for (var n = 0; n < r; n += 1) t[n].animation.stop(e);
            }
            function S(e) {
              for (var n = 0; n < r; n += 1) t[n].animation.togglePause(e);
            }
            function C(e) {
              for (var n = r - 1; n >= 0; --n) t[n].animation.destroy(e);
            }
            function w(e, t, n) {
              var r = [].concat(
                  [].slice.call(document.getElementsByClassName(`lottie`)),
                  [].slice.call(document.getElementsByClassName(`bodymovin`)),
                ),
                i,
                a = r.length;
              for (i = 0; i < a; i += 1)
                (n && r[i].setAttribute(`data-bm-type`, n), c(r[i], e));
              if (t && a === 0) {
                n ||= `svg`;
                var o = document.getElementsByTagName(`body`)[0];
                o.innerText = ``;
                var s = createTag(`div`);
                ((s.style.width = `100%`),
                  (s.style.height = `100%`),
                  s.setAttribute(`data-bm-type`, n),
                  o.appendChild(s),
                  c(s, e));
              }
            }
            function T() {
              for (var e = 0; e < r; e += 1) t[e].animation.resize();
            }
            function E() {
              !o && i && (a &&= (window.requestAnimationFrame(v), !1));
            }
            function D() {
              o = !0;
            }
            function O() {
              ((o = !1), E());
            }
            function k(e, n) {
              for (var i = 0; i < r; i += 1) t[i].animation.setVolume(e, n);
            }
            function A(e) {
              for (var n = 0; n < r; n += 1) t[n].animation.mute(e);
            }
            function j(e) {
              for (var n = 0; n < r; n += 1) t[n].animation.unmute(e);
            }
            return (
              (e.registerAnimation = c),
              (e.loadAnimation = p),
              (e.setSpeed = m),
              (e.setDirection = h),
              (e.play = g),
              (e.pause = y),
              (e.stop = x),
              (e.togglePause = S),
              (e.searchAnimations = w),
              (e.resize = T),
              (e.goToAndStop = b),
              (e.destroy = C),
              (e.freeze = D),
              (e.unfreeze = O),
              (e.setVolume = k),
              (e.mute = A),
              (e.unmute = j),
              (e.getRegisteredAnimations = l),
              e
            );
          })(),
          BezierFactory = (function () {
            var e = {};
            e.getBezierEasing = n;
            var t = {};
            function n(e, n, r, i, a) {
              var o =
                a ||
                (`bez_` + e + `_` + n + `_` + r + `_` + i).replace(/\./g, `p`);
              if (t[o]) return t[o];
              var s = new _([e, n, r, i]);
              return ((t[o] = s), s);
            }
            var r = 4,
              i = 0.001,
              a = 1e-7,
              o = 10,
              s = 11,
              c = 1 / (s - 1),
              l = typeof Float32Array == `function`;
            function u(e, t) {
              return 1 - 3 * t + 3 * e;
            }
            function d(e, t) {
              return 3 * t - 6 * e;
            }
            function f(e) {
              return 3 * e;
            }
            function p(e, t, n) {
              return ((u(t, n) * e + d(t, n)) * e + f(t)) * e;
            }
            function m(e, t, n) {
              return 3 * u(t, n) * e * e + 2 * d(t, n) * e + f(t);
            }
            function h(e, t, n, r, i) {
              var s,
                c,
                l = 0;
              do
                ((c = t + (n - t) / 2),
                  (s = p(c, r, i) - e),
                  s > 0 ? (n = c) : (t = c));
              while (Math.abs(s) > a && ++l < o);
              return c;
            }
            function g(e, t, n, i) {
              for (var a = 0; a < r; ++a) {
                var o = m(t, n, i);
                if (o === 0) return t;
                var s = p(t, n, i) - e;
                t -= s / o;
              }
              return t;
            }
            function _(e) {
              ((this._p = e),
                (this._mSampleValues = l ? new Float32Array(s) : Array(s)),
                (this._precomputed = !1),
                (this.get = this.get.bind(this)));
            }
            return (
              (_.prototype = {
                get: function (e) {
                  var t = this._p[0],
                    n = this._p[1],
                    r = this._p[2],
                    i = this._p[3];
                  return (
                    this._precomputed || this._precompute(),
                    t === n && r === i
                      ? e
                      : e === 0
                        ? 0
                        : e === 1
                          ? 1
                          : p(this._getTForX(e), n, i)
                  );
                },
                _precompute: function () {
                  var e = this._p[0],
                    t = this._p[1],
                    n = this._p[2],
                    r = this._p[3];
                  ((this._precomputed = !0),
                    (e !== t || n !== r) && this._calcSampleValues());
                },
                _calcSampleValues: function () {
                  for (var e = this._p[0], t = this._p[2], n = 0; n < s; ++n)
                    this._mSampleValues[n] = p(n * c, e, t);
                },
                _getTForX: function (e) {
                  for (
                    var t = this._p[0],
                      n = this._p[2],
                      r = this._mSampleValues,
                      a = 0,
                      o = 1,
                      l = s - 1;
                    o !== l && r[o] <= e;
                    ++o
                  )
                    a += c;
                  --o;
                  var u = (e - r[o]) / (r[o + 1] - r[o]),
                    d = a + u * c,
                    f = m(d, t, n);
                  return f >= i
                    ? g(e, d, t, n)
                    : f === 0
                      ? d
                      : h(e, a, a + c, t, n);
                },
              }),
              e
            );
          })(),
          pooling = (function () {
            function e(e) {
              return e.concat(createSizedArray(e.length));
            }
            return { double: e };
          })(),
          poolFactory = (function () {
            return function (e, t, n) {
              var r = 0,
                i = e,
                a = createSizedArray(i),
                o = { newElement: s, release: c };
              function s() {
                var e;
                return (r ? (--r, (e = a[r])) : (e = t()), e);
              }
              function c(e) {
                (r === i && ((a = pooling.double(a)), (i *= 2)),
                  n && n(e),
                  (a[r] = e),
                  (r += 1));
              }
              return o;
            };
          })(),
          bezierLengthPool = (function () {
            function e() {
              return {
                addedLength: 0,
                percents: createTypedArray(
                  `float32`,
                  getDefaultCurveSegments(),
                ),
                lengths: createTypedArray(`float32`, getDefaultCurveSegments()),
              };
            }
            return poolFactory(8, e);
          })(),
          segmentsLengthPool = (function () {
            function e() {
              return { lengths: [], totalLength: 0 };
            }
            function t(e) {
              var t,
                n = e.lengths.length;
              for (t = 0; t < n; t += 1) bezierLengthPool.release(e.lengths[t]);
              e.lengths.length = 0;
            }
            return poolFactory(8, e, t);
          })();
        function bezFunction() {
          var e = Math;
          function t(e, t, n, r, i, a) {
            var o = e * r + t * i + n * a - i * r - a * e - n * t;
            return o > -0.001 && o < 0.001;
          }
          function n(n, r, i, a, o, s, c, l, u) {
            if (i === 0 && s === 0 && u === 0) return t(n, r, a, o, c, l);
            var d = e.sqrt(e.pow(a - n, 2) + e.pow(o - r, 2) + e.pow(s - i, 2)),
              f = e.sqrt(e.pow(c - n, 2) + e.pow(l - r, 2) + e.pow(u - i, 2)),
              p = e.sqrt(e.pow(c - a, 2) + e.pow(l - o, 2) + e.pow(u - s, 2)),
              m =
                d > f
                  ? d > p
                    ? d - f - p
                    : p - f - d
                  : p > f
                    ? p - f - d
                    : f - d - p;
            return m > -1e-4 && m < 1e-4;
          }
          var r = (function () {
            return function (e, t, n, r) {
              var i = getDefaultCurveSegments(),
                a,
                o,
                s,
                c,
                l,
                u = 0,
                d,
                f = [],
                p = [],
                m = bezierLengthPool.newElement();
              for (s = n.length, a = 0; a < i; a += 1) {
                for (l = a / (i - 1), d = 0, o = 0; o < s; o += 1)
                  ((c =
                    bmPow(1 - l, 3) * e[o] +
                    3 * bmPow(1 - l, 2) * l * n[o] +
                    3 * (1 - l) * bmPow(l, 2) * r[o] +
                    bmPow(l, 3) * t[o]),
                    (f[o] = c),
                    p[o] !== null && (d += bmPow(f[o] - p[o], 2)),
                    (p[o] = f[o]));
                (d && ((d = bmSqrt(d)), (u += d)),
                  (m.percents[a] = l),
                  (m.lengths[a] = u));
              }
              return ((m.addedLength = u), m);
            };
          })();
          function i(e) {
            var t = segmentsLengthPool.newElement(),
              n = e.c,
              i = e.v,
              a = e.o,
              o = e.i,
              s,
              c = e._length,
              l = t.lengths,
              u = 0;
            for (s = 0; s < c - 1; s += 1)
              ((l[s] = r(i[s], i[s + 1], a[s], o[s + 1])),
                (u += l[s].addedLength));
            return (
              n &&
                c &&
                ((l[s] = r(i[s], i[0], a[s], o[0])), (u += l[s].addedLength)),
              (t.totalLength = u),
              t
            );
          }
          function a(e) {
            ((this.segmentLength = 0), (this.points = Array(e)));
          }
          function o(e, t) {
            ((this.partialLength = e), (this.point = t));
          }
          var s = (function () {
            var e = {};
            return function (n, r, i, s) {
              var c = (
                n[0] +
                `_` +
                n[1] +
                `_` +
                r[0] +
                `_` +
                r[1] +
                `_` +
                i[0] +
                `_` +
                i[1] +
                `_` +
                s[0] +
                `_` +
                s[1]
              ).replace(/\./g, `p`);
              if (!e[c]) {
                var l = getDefaultCurveSegments(),
                  u,
                  d,
                  f,
                  p,
                  m,
                  h = 0,
                  g,
                  _,
                  v = null;
                n.length === 2 &&
                  (n[0] !== r[0] || n[1] !== r[1]) &&
                  t(n[0], n[1], r[0], r[1], n[0] + i[0], n[1] + i[1]) &&
                  t(n[0], n[1], r[0], r[1], r[0] + s[0], r[1] + s[1]) &&
                  (l = 2);
                var y = new a(l);
                for (f = i.length, u = 0; u < l; u += 1) {
                  for (
                    _ = createSizedArray(f), m = u / (l - 1), g = 0, d = 0;
                    d < f;
                    d += 1
                  )
                    ((p =
                      bmPow(1 - m, 3) * n[d] +
                      3 * bmPow(1 - m, 2) * m * (n[d] + i[d]) +
                      3 * (1 - m) * bmPow(m, 2) * (r[d] + s[d]) +
                      bmPow(m, 3) * r[d]),
                      (_[d] = p),
                      v !== null && (g += bmPow(_[d] - v[d], 2)));
                  ((g = bmSqrt(g)),
                    (h += g),
                    (y.points[u] = new o(g, _)),
                    (v = _));
                }
                ((y.segmentLength = h), (e[c] = y));
              }
              return e[c];
            };
          })();
          function c(e, t) {
            var n = t.percents,
              r = t.lengths,
              i = n.length,
              a = bmFloor((i - 1) * e),
              o = e * t.addedLength,
              s = 0;
            if (a === i - 1 || a === 0 || o === r[a]) return n[a];
            for (var c = r[a] > o ? -1 : 1, l = !0; l; )
              if (
                (r[a] <= o && r[a + 1] > o
                  ? ((s = (o - r[a]) / (r[a + 1] - r[a])), (l = !1))
                  : (a += c),
                a < 0 || a >= i - 1)
              ) {
                if (a === i - 1) return n[a];
                l = !1;
              }
            return n[a] + (n[a + 1] - n[a]) * s;
          }
          function l(t, n, r, i, a, o) {
            var s = c(a, o),
              l = 1 - s;
            return [
              e.round(
                (l * l * l * t[0] +
                  (s * l * l + l * s * l + l * l * s) * r[0] +
                  (s * s * l + l * s * s + s * l * s) * i[0] +
                  s * s * s * n[0]) *
                  1e3,
              ) / 1e3,
              e.round(
                (l * l * l * t[1] +
                  (s * l * l + l * s * l + l * l * s) * r[1] +
                  (s * s * l + l * s * s + s * l * s) * i[1] +
                  s * s * s * n[1]) *
                  1e3,
              ) / 1e3,
            ];
          }
          var u = createTypedArray(`float32`, 8);
          function d(t, n, r, i, a, o, s) {
            a < 0 ? (a = 0) : a > 1 && (a = 1);
            var l = c(a, s);
            o = o > 1 ? 1 : o;
            var d = c(o, s),
              f,
              p = t.length,
              m = 1 - l,
              h = 1 - d,
              g = m * m * m,
              _ = l * m * m * 3,
              v = l * l * m * 3,
              y = l * l * l,
              b = m * m * h,
              x = l * m * h + m * l * h + m * m * d,
              S = l * l * h + m * l * d + l * m * d,
              C = l * l * d,
              w = m * h * h,
              T = l * h * h + m * d * h + m * h * d,
              E = l * d * h + m * d * d + l * h * d,
              D = l * d * d,
              O = h * h * h,
              k = d * h * h + h * d * h + h * h * d,
              A = d * d * h + h * d * d + d * h * d,
              j = d * d * d;
            for (f = 0; f < p; f += 1)
              ((u[f * 4] =
                e.round((g * t[f] + _ * r[f] + v * i[f] + y * n[f]) * 1e3) /
                1e3),
                (u[f * 4 + 1] =
                  e.round((b * t[f] + x * r[f] + S * i[f] + C * n[f]) * 1e3) /
                  1e3),
                (u[f * 4 + 2] =
                  e.round((w * t[f] + T * r[f] + E * i[f] + D * n[f]) * 1e3) /
                  1e3),
                (u[f * 4 + 3] =
                  e.round((O * t[f] + k * r[f] + A * i[f] + j * n[f]) * 1e3) /
                  1e3));
            return u;
          }
          return {
            getSegmentsLength: i,
            getNewSegment: d,
            getPointInSegment: l,
            buildBezierData: s,
            pointOnLine2D: t,
            pointOnLine3D: n,
          };
        }
        var bez = bezFunction(),
          initFrame = initialDefaultFrame,
          mathAbs = Math.abs;
        function interpolateValue(e, t) {
          var n = this.offsetTime,
            r;
          this.propType === `multidimensional` &&
            (r = createTypedArray(`float32`, this.pv.length));
          for (
            var i = t.lastIndex,
              a = i,
              o = this.keyframes.length - 1,
              s = !0,
              c,
              l,
              u;
            s;

          ) {
            if (
              ((c = this.keyframes[a]),
              (l = this.keyframes[a + 1]),
              a === o - 1 && e >= l.t - n)
            ) {
              (c.h && (c = l), (i = 0));
              break;
            }
            if (l.t - n > e) {
              i = a;
              break;
            }
            a < o - 1 ? (a += 1) : ((i = 0), (s = !1));
          }
          u = this.keyframesMetadata[a] || {};
          var d,
            f,
            p,
            m,
            h,
            g,
            _ = l.t - n,
            v = c.t - n,
            y;
          if (c.to) {
            u.bezierData ||
              (u.bezierData = bez.buildBezierData(c.s, l.s || c.e, c.to, c.ti));
            var b = u.bezierData;
            if (e >= _ || e < v) {
              var x = e >= _ ? b.points.length - 1 : 0;
              for (f = b.points[x].point.length, d = 0; d < f; d += 1)
                r[d] = b.points[x].point[d];
            } else {
              (u.__fnct
                ? (g = u.__fnct)
                : ((g = BezierFactory.getBezierEasing(
                    c.o.x,
                    c.o.y,
                    c.i.x,
                    c.i.y,
                    c.n,
                  ).get),
                  (u.__fnct = g)),
                (p = g((e - v) / (_ - v))));
              var S = b.segmentLength * p,
                C,
                w =
                  t.lastFrame < e && t._lastKeyframeIndex === a
                    ? t._lastAddedLength
                    : 0;
              for (
                h =
                  t.lastFrame < e && t._lastKeyframeIndex === a
                    ? t._lastPoint
                    : 0,
                  s = !0,
                  m = b.points.length;
                s;

              ) {
                if (
                  ((w += b.points[h].partialLength),
                  S === 0 || p === 0 || h === b.points.length - 1)
                ) {
                  for (f = b.points[h].point.length, d = 0; d < f; d += 1)
                    r[d] = b.points[h].point[d];
                  break;
                }
                if (S >= w && S < w + b.points[h + 1].partialLength) {
                  for (
                    C = (S - w) / b.points[h + 1].partialLength,
                      f = b.points[h].point.length,
                      d = 0;
                    d < f;
                    d += 1
                  )
                    r[d] =
                      b.points[h].point[d] +
                      (b.points[h + 1].point[d] - b.points[h].point[d]) * C;
                  break;
                }
                h < m - 1 ? (h += 1) : (s = !1);
              }
              ((t._lastPoint = h),
                (t._lastAddedLength = w - b.points[h].partialLength),
                (t._lastKeyframeIndex = a));
            }
          } else {
            var T, E, D, O, k;
            if (((o = c.s.length), (y = l.s || c.e), this.sh && c.h !== 1)) {
              if (e >= _) ((r[0] = y[0]), (r[1] = y[1]), (r[2] = y[2]));
              else if (e <= v)
                ((r[0] = c.s[0]), (r[1] = c.s[1]), (r[2] = c.s[2]));
              else {
                var A = createQuaternion(c.s),
                  j = createQuaternion(y),
                  M = (e - v) / (_ - v);
                quaternionToEuler(r, slerp(A, j, M));
              }
            } else
              for (a = 0; a < o; a += 1)
                (c.h !== 1 &&
                  (e >= _
                    ? (p = 1)
                    : e < v
                      ? (p = 0)
                      : (c.o.x.constructor === Array
                          ? (u.__fnct || (u.__fnct = []),
                            u.__fnct[a]
                              ? (g = u.__fnct[a])
                              : ((T =
                                  c.o.x[a] === void 0 ? c.o.x[0] : c.o.x[a]),
                                (E = c.o.y[a] === void 0 ? c.o.y[0] : c.o.y[a]),
                                (D = c.i.x[a] === void 0 ? c.i.x[0] : c.i.x[a]),
                                (O = c.i.y[a] === void 0 ? c.i.y[0] : c.i.y[a]),
                                (g = BezierFactory.getBezierEasing(
                                  T,
                                  E,
                                  D,
                                  O,
                                ).get),
                                (u.__fnct[a] = g)))
                          : u.__fnct
                            ? (g = u.__fnct)
                            : ((T = c.o.x),
                              (E = c.o.y),
                              (D = c.i.x),
                              (O = c.i.y),
                              (g = BezierFactory.getBezierEasing(
                                T,
                                E,
                                D,
                                O,
                              ).get),
                              (c.keyframeMetadata = g)),
                        (p = g((e - v) / (_ - v))))),
                  (y = l.s || c.e),
                  (k = c.h === 1 ? c.s[a] : c.s[a] + (y[a] - c.s[a]) * p),
                  this.propType === `multidimensional` ? (r[a] = k) : (r = k));
          }
          return ((t.lastIndex = i), r);
        }
        function slerp(e, t, n) {
          var r = [],
            i = e[0],
            a = e[1],
            o = e[2],
            s = e[3],
            c = t[0],
            l = t[1],
            u = t[2],
            d = t[3],
            f,
            p = i * c + a * l + o * u + s * d,
            m,
            h,
            g;
          return (
            p < 0 && ((p = -p), (c = -c), (l = -l), (u = -u), (d = -d)),
            1 - p > 1e-6
              ? ((f = Math.acos(p)),
                (m = Math.sin(f)),
                (h = Math.sin((1 - n) * f) / m),
                (g = Math.sin(n * f) / m))
              : ((h = 1 - n), (g = n)),
            (r[0] = h * i + g * c),
            (r[1] = h * a + g * l),
            (r[2] = h * o + g * u),
            (r[3] = h * s + g * d),
            r
          );
        }
        function quaternionToEuler(e, t) {
          var n = t[0],
            r = t[1],
            i = t[2],
            a = t[3],
            o = Math.atan2(2 * r * a - 2 * n * i, 1 - 2 * r * r - 2 * i * i),
            s = Math.asin(2 * n * r + 2 * i * a),
            c = Math.atan2(2 * n * a - 2 * r * i, 1 - 2 * n * n - 2 * i * i);
          ((e[0] = o / degToRads),
            (e[1] = s / degToRads),
            (e[2] = c / degToRads));
        }
        function createQuaternion(e) {
          var t = e[0] * degToRads,
            n = e[1] * degToRads,
            r = e[2] * degToRads,
            i = Math.cos(t / 2),
            a = Math.cos(n / 2),
            o = Math.cos(r / 2),
            s = Math.sin(t / 2),
            c = Math.sin(n / 2),
            l = Math.sin(r / 2),
            u = i * a * o - s * c * l;
          return [
            s * c * o + i * a * l,
            s * a * o + i * c * l,
            i * c * o - s * a * l,
            u,
          ];
        }
        function getValueAtCurrentTime() {
          var e = this.comp.renderedFrame - this.offsetTime,
            t = this.keyframes[0].t - this.offsetTime,
            n = this.keyframes[this.keyframes.length - 1].t - this.offsetTime;
          if (
            !(
              e === this._caching.lastFrame ||
              (this._caching.lastFrame !== initFrame &&
                ((this._caching.lastFrame >= n && e >= n) ||
                  (this._caching.lastFrame < t && e < t)))
            )
          ) {
            this._caching.lastFrame >= e &&
              ((this._caching._lastKeyframeIndex = -1),
              (this._caching.lastIndex = 0));
            var r = this.interpolateValue(e, this._caching);
            this.pv = r;
          }
          return ((this._caching.lastFrame = e), this.pv);
        }
        function setVValue(e) {
          var t;
          if (this.propType === `unidimensional`)
            ((t = e * this.mult),
              mathAbs(this.v - t) > 1e-5 && ((this.v = t), (this._mdf = !0)));
          else
            for (var n = 0, r = this.v.length; n < r; )
              ((t = e[n] * this.mult),
                mathAbs(this.v[n] - t) > 1e-5 &&
                  ((this.v[n] = t), (this._mdf = !0)),
                (n += 1));
        }
        function processEffectsSequence() {
          if (
            this.elem.globalData.frameId !== this.frameId &&
            this.effectsSequence.length
          ) {
            if (this.lock) {
              this.setVValue(this.pv);
              return;
            }
            ((this.lock = !0), (this._mdf = this._isFirstFrame));
            var e,
              t = this.effectsSequence.length,
              n = this.kf ? this.pv : this.data.k;
            for (e = 0; e < t; e += 1) n = this.effectsSequence[e](n);
            (this.setVValue(n),
              (this._isFirstFrame = !1),
              (this.lock = !1),
              (this.frameId = this.elem.globalData.frameId));
          }
        }
        function addEffect(e) {
          (this.effectsSequence.push(e),
            this.container.addDynamicProperty(this));
        }
        function ValueProperty(e, t, n, r) {
          ((this.propType = `unidimensional`),
            (this.mult = n || 1),
            (this.data = t),
            (this.v = n ? t.k * n : t.k),
            (this.pv = t.k),
            (this._mdf = !1),
            (this.elem = e),
            (this.container = r),
            (this.comp = e.comp),
            (this.k = !1),
            (this.kf = !1),
            (this.vel = 0),
            (this.effectsSequence = []),
            (this._isFirstFrame = !0),
            (this.getValue = processEffectsSequence),
            (this.setVValue = setVValue),
            (this.addEffect = addEffect));
        }
        function MultiDimensionalProperty(e, t, n, r) {
          ((this.propType = `multidimensional`),
            (this.mult = n || 1),
            (this.data = t),
            (this._mdf = !1),
            (this.elem = e),
            (this.container = r),
            (this.comp = e.comp),
            (this.k = !1),
            (this.kf = !1),
            (this.frameId = -1));
          var i,
            a = t.k.length;
          for (
            this.v = createTypedArray(`float32`, a),
              this.pv = createTypedArray(`float32`, a),
              this.vel = createTypedArray(`float32`, a),
              i = 0;
            i < a;
            i += 1
          )
            ((this.v[i] = t.k[i] * this.mult), (this.pv[i] = t.k[i]));
          ((this._isFirstFrame = !0),
            (this.effectsSequence = []),
            (this.getValue = processEffectsSequence),
            (this.setVValue = setVValue),
            (this.addEffect = addEffect));
        }
        function KeyframedValueProperty(e, t, n, r) {
          ((this.propType = `unidimensional`),
            (this.keyframes = t.k),
            (this.keyframesMetadata = []),
            (this.offsetTime = e.data.st),
            (this.frameId = -1),
            (this._caching = {
              lastFrame: initFrame,
              lastIndex: 0,
              value: 0,
              _lastKeyframeIndex: -1,
            }),
            (this.k = !0),
            (this.kf = !0),
            (this.data = t),
            (this.mult = n || 1),
            (this.elem = e),
            (this.container = r),
            (this.comp = e.comp),
            (this.v = initFrame),
            (this.pv = initFrame),
            (this._isFirstFrame = !0),
            (this.getValue = processEffectsSequence),
            (this.setVValue = setVValue),
            (this.interpolateValue = interpolateValue),
            (this.effectsSequence = [getValueAtCurrentTime.bind(this)]),
            (this.addEffect = addEffect));
        }
        function KeyframedMultidimensionalProperty(e, t, n, r) {
          this.propType = `multidimensional`;
          var i,
            a = t.k.length,
            o,
            s,
            c,
            l;
          for (i = 0; i < a - 1; i += 1)
            t.k[i].to &&
              t.k[i].s &&
              t.k[i + 1] &&
              t.k[i + 1].s &&
              ((o = t.k[i].s),
              (s = t.k[i + 1].s),
              (c = t.k[i].to),
              (l = t.k[i].ti),
              ((o.length === 2 &&
                (o[0] !== s[0] || o[1] !== s[1]) &&
                bez.pointOnLine2D(
                  o[0],
                  o[1],
                  s[0],
                  s[1],
                  o[0] + c[0],
                  o[1] + c[1],
                ) &&
                bez.pointOnLine2D(
                  o[0],
                  o[1],
                  s[0],
                  s[1],
                  s[0] + l[0],
                  s[1] + l[1],
                )) ||
                (o.length === 3 &&
                  (o[0] !== s[0] || o[1] !== s[1] || o[2] !== s[2]) &&
                  bez.pointOnLine3D(
                    o[0],
                    o[1],
                    o[2],
                    s[0],
                    s[1],
                    s[2],
                    o[0] + c[0],
                    o[1] + c[1],
                    o[2] + c[2],
                  ) &&
                  bez.pointOnLine3D(
                    o[0],
                    o[1],
                    o[2],
                    s[0],
                    s[1],
                    s[2],
                    s[0] + l[0],
                    s[1] + l[1],
                    s[2] + l[2],
                  ))) &&
                ((t.k[i].to = null), (t.k[i].ti = null)),
              o[0] === s[0] &&
                o[1] === s[1] &&
                c[0] === 0 &&
                c[1] === 0 &&
                l[0] === 0 &&
                l[1] === 0 &&
                (o.length === 2 ||
                  (o[2] === s[2] && c[2] === 0 && l[2] === 0)) &&
                ((t.k[i].to = null), (t.k[i].ti = null)));
          ((this.effectsSequence = [getValueAtCurrentTime.bind(this)]),
            (this.data = t),
            (this.keyframes = t.k),
            (this.keyframesMetadata = []),
            (this.offsetTime = e.data.st),
            (this.k = !0),
            (this.kf = !0),
            (this._isFirstFrame = !0),
            (this.mult = n || 1),
            (this.elem = e),
            (this.container = r),
            (this.comp = e.comp),
            (this.getValue = processEffectsSequence),
            (this.setVValue = setVValue),
            (this.interpolateValue = interpolateValue),
            (this.frameId = -1));
          var u = t.k[0].s.length;
          for (
            this.v = createTypedArray(`float32`, u),
              this.pv = createTypedArray(`float32`, u),
              i = 0;
            i < u;
            i += 1
          )
            ((this.v[i] = initFrame), (this.pv[i] = initFrame));
          ((this._caching = {
            lastFrame: initFrame,
            lastIndex: 0,
            value: createTypedArray(`float32`, u),
          }),
            (this.addEffect = addEffect));
        }
        var PropertyFactory = (function () {
          function e(e, t, n, r, i) {
            t.sid && (t = e.globalData.slotManager.getProp(t));
            var a;
            if (!t.k.length) a = new ValueProperty(e, t, r, i);
            else if (typeof t.k[0] == `number`)
              a = new MultiDimensionalProperty(e, t, r, i);
            else
              switch (n) {
                case 0:
                  a = new KeyframedValueProperty(e, t, r, i);
                  break;
                case 1:
                  a = new KeyframedMultidimensionalProperty(e, t, r, i);
              }
            return (a.effectsSequence.length && i.addDynamicProperty(a), a);
          }
          return { getProp: e };
        })();
        function DynamicPropertyContainer() {}
        DynamicPropertyContainer.prototype = {
          addDynamicProperty: function (e) {
            this.dynamicProperties.indexOf(e) === -1 &&
              (this.dynamicProperties.push(e),
              this.container.addDynamicProperty(this),
              (this._isAnimated = !0));
          },
          iterateDynamicProperties: function () {
            this._mdf = !1;
            var e,
              t = this.dynamicProperties.length;
            for (e = 0; e < t; e += 1)
              (this.dynamicProperties[e].getValue(),
                this.dynamicProperties[e]._mdf && (this._mdf = !0));
          },
          initDynamicPropertyContainer: function (e) {
            ((this.container = e),
              (this.dynamicProperties = []),
              (this._mdf = !1),
              (this._isAnimated = !1));
          },
        };
        var pointPool = (function () {
          function e() {
            return createTypedArray(`float32`, 2);
          }
          return poolFactory(8, e);
        })();
        function ShapePath() {
          ((this.c = !1),
            (this._length = 0),
            (this._maxLength = 8),
            (this.v = createSizedArray(this._maxLength)),
            (this.o = createSizedArray(this._maxLength)),
            (this.i = createSizedArray(this._maxLength)));
        }
        ((ShapePath.prototype.setPathData = function (e, t) {
          ((this.c = e), this.setLength(t));
          for (var n = 0; n < t; )
            ((this.v[n] = pointPool.newElement()),
              (this.o[n] = pointPool.newElement()),
              (this.i[n] = pointPool.newElement()),
              (n += 1));
        }),
          (ShapePath.prototype.setLength = function (e) {
            for (; this._maxLength < e; ) this.doubleArrayLength();
            this._length = e;
          }),
          (ShapePath.prototype.doubleArrayLength = function () {
            ((this.v = this.v.concat(createSizedArray(this._maxLength))),
              (this.i = this.i.concat(createSizedArray(this._maxLength))),
              (this.o = this.o.concat(createSizedArray(this._maxLength))),
              (this._maxLength *= 2));
          }),
          (ShapePath.prototype.setXYAt = function (e, t, n, r, i) {
            var a;
            switch (
              ((this._length = Math.max(this._length, r + 1)),
              this._length >= this._maxLength && this.doubleArrayLength(),
              n)
            ) {
              case `v`:
                a = this.v;
                break;
              case `i`:
                a = this.i;
                break;
              case `o`:
                a = this.o;
                break;
              default:
                a = [];
            }
            ((!a[r] || (a[r] && !i)) && (a[r] = pointPool.newElement()),
              (a[r][0] = e),
              (a[r][1] = t));
          }),
          (ShapePath.prototype.setTripleAt = function (e, t, n, r, i, a, o, s) {
            (this.setXYAt(e, t, `v`, o, s),
              this.setXYAt(n, r, `o`, o, s),
              this.setXYAt(i, a, `i`, o, s));
          }),
          (ShapePath.prototype.reverse = function () {
            var e = new ShapePath();
            e.setPathData(this.c, this._length);
            var t = this.v,
              n = this.o,
              r = this.i,
              i = 0;
            this.c &&
              (e.setTripleAt(
                t[0][0],
                t[0][1],
                r[0][0],
                r[0][1],
                n[0][0],
                n[0][1],
                0,
                !1,
              ),
              (i = 1));
            for (
              var a = this._length - 1, o = this._length, s = i;
              s < o;
              s += 1
            )
              (e.setTripleAt(
                t[a][0],
                t[a][1],
                r[a][0],
                r[a][1],
                n[a][0],
                n[a][1],
                s,
                !1,
              ),
                --a);
            return e;
          }),
          (ShapePath.prototype.length = function () {
            return this._length;
          }));
        var shapePool = (function () {
          function e() {
            return new ShapePath();
          }
          function t(e) {
            for (var t = e._length, n = 0; n < t; n += 1)
              (pointPool.release(e.v[n]),
                pointPool.release(e.i[n]),
                pointPool.release(e.o[n]),
                (e.v[n] = null),
                (e.i[n] = null),
                (e.o[n] = null));
            ((e._length = 0), (e.c = !1));
          }
          function n(e) {
            var t = r.newElement(),
              n,
              i = e._length === void 0 ? e.v.length : e._length;
            for (t.setLength(i), t.c = e.c, n = 0; n < i; n += 1)
              t.setTripleAt(
                e.v[n][0],
                e.v[n][1],
                e.o[n][0],
                e.o[n][1],
                e.i[n][0],
                e.i[n][1],
                n,
              );
            return t;
          }
          var r = poolFactory(4, e, t);
          return ((r.clone = n), r);
        })();
        function ShapeCollection() {
          ((this._length = 0),
            (this._maxLength = 4),
            (this.shapes = createSizedArray(this._maxLength)));
        }
        ((ShapeCollection.prototype.addShape = function (e) {
          (this._length === this._maxLength &&
            ((this.shapes = this.shapes.concat(
              createSizedArray(this._maxLength),
            )),
            (this._maxLength *= 2)),
            (this.shapes[this._length] = e),
            (this._length += 1));
        }),
          (ShapeCollection.prototype.releaseShapes = function () {
            for (var e = 0; e < this._length; e += 1)
              shapePool.release(this.shapes[e]);
            this._length = 0;
          }));
        var shapeCollectionPool = (function () {
            var e = { newShapeCollection: i, release: a },
              t = 0,
              n = 4,
              r = createSizedArray(n);
            function i() {
              var e;
              return (t ? (--t, (e = r[t])) : (e = new ShapeCollection()), e);
            }
            function a(e) {
              var i,
                a = e._length;
              for (i = 0; i < a; i += 1) shapePool.release(e.shapes[i]);
              ((e._length = 0),
                t === n && ((r = pooling.double(r)), (n *= 2)),
                (r[t] = e),
                (t += 1));
            }
            return e;
          })(),
          ShapePropertyFactory = (function () {
            var e = -999999;
            function t(e, t, n) {
              var r = n.lastIndex,
                i,
                a,
                o,
                s,
                c,
                l,
                u,
                d,
                f,
                p = this.keyframes;
              if (e < p[0].t - this.offsetTime)
                ((i = p[0].s[0]), (o = !0), (r = 0));
              else if (e >= p[p.length - 1].t - this.offsetTime)
                ((i = p[p.length - 1].s
                  ? p[p.length - 1].s[0]
                  : p[p.length - 2].e[0]),
                  (o = !0));
              else {
                for (
                  var m = r, h = p.length - 1, g = !0, _, v, y;
                  g &&
                  ((_ = p[m]), (v = p[m + 1]), !(v.t - this.offsetTime > e));

                )
                  m < h - 1 ? (m += 1) : (g = !1);
                if (
                  ((y = this.keyframesMetadata[m] || {}),
                  (o = _.h === 1),
                  (r = m),
                  !o)
                ) {
                  if (e >= v.t - this.offsetTime) d = 1;
                  else if (e < _.t - this.offsetTime) d = 0;
                  else {
                    var b;
                    (y.__fnct
                      ? (b = y.__fnct)
                      : ((b = BezierFactory.getBezierEasing(
                          _.o.x,
                          _.o.y,
                          _.i.x,
                          _.i.y,
                        ).get),
                        (y.__fnct = b)),
                      (d = b(
                        (e - (_.t - this.offsetTime)) /
                          (v.t - this.offsetTime - (_.t - this.offsetTime)),
                      )));
                  }
                  a = v.s ? v.s[0] : _.e[0];
                }
                i = _.s[0];
              }
              for (
                l = t._length, u = i.i[0].length, n.lastIndex = r, s = 0;
                s < l;
                s += 1
              )
                for (c = 0; c < u; c += 1)
                  ((f = o
                    ? i.i[s][c]
                    : i.i[s][c] + (a.i[s][c] - i.i[s][c]) * d),
                    (t.i[s][c] = f),
                    (f = o
                      ? i.o[s][c]
                      : i.o[s][c] + (a.o[s][c] - i.o[s][c]) * d),
                    (t.o[s][c] = f),
                    (f = o
                      ? i.v[s][c]
                      : i.v[s][c] + (a.v[s][c] - i.v[s][c]) * d),
                    (t.v[s][c] = f));
            }
            function n() {
              var t = this.comp.renderedFrame - this.offsetTime,
                n = this.keyframes[0].t - this.offsetTime,
                r =
                  this.keyframes[this.keyframes.length - 1].t - this.offsetTime,
                i = this._caching.lastFrame;
              return (
                (i !== e && ((i < n && t < n) || (i > r && t > r))) ||
                  ((this._caching.lastIndex =
                    i < t ? this._caching.lastIndex : 0),
                  this.interpolateShape(t, this.pv, this._caching)),
                (this._caching.lastFrame = t),
                this.pv
              );
            }
            function r() {
              this.paths = this.localShapeCollection;
            }
            function i(e, t) {
              if (e._length !== t._length || e.c !== t.c) return !1;
              var n,
                r = e._length;
              for (n = 0; n < r; n += 1)
                if (
                  e.v[n][0] !== t.v[n][0] ||
                  e.v[n][1] !== t.v[n][1] ||
                  e.o[n][0] !== t.o[n][0] ||
                  e.o[n][1] !== t.o[n][1] ||
                  e.i[n][0] !== t.i[n][0] ||
                  e.i[n][1] !== t.i[n][1]
                )
                  return !1;
              return !0;
            }
            function a(e) {
              i(this.v, e) ||
                ((this.v = shapePool.clone(e)),
                this.localShapeCollection.releaseShapes(),
                this.localShapeCollection.addShape(this.v),
                (this._mdf = !0),
                (this.paths = this.localShapeCollection));
            }
            function o() {
              if (this.elem.globalData.frameId !== this.frameId) {
                if (!this.effectsSequence.length) {
                  this._mdf = !1;
                  return;
                }
                if (this.lock) {
                  this.setVValue(this.pv);
                  return;
                }
                ((this.lock = !0), (this._mdf = !1));
                var e = this.kf
                    ? this.pv
                    : this.data.ks
                      ? this.data.ks.k
                      : this.data.pt.k,
                  t,
                  n = this.effectsSequence.length;
                for (t = 0; t < n; t += 1) e = this.effectsSequence[t](e);
                (this.setVValue(e),
                  (this.lock = !1),
                  (this.frameId = this.elem.globalData.frameId));
              }
            }
            function s(e, t, n) {
              ((this.propType = `shape`),
                (this.comp = e.comp),
                (this.container = e),
                (this.elem = e),
                (this.data = t),
                (this.k = !1),
                (this.kf = !1),
                (this._mdf = !1));
              var i = n === 3 ? t.pt.k : t.ks.k;
              ((this.v = shapePool.clone(i)),
                (this.pv = shapePool.clone(this.v)),
                (this.localShapeCollection =
                  shapeCollectionPool.newShapeCollection()),
                (this.paths = this.localShapeCollection),
                this.paths.addShape(this.v),
                (this.reset = r),
                (this.effectsSequence = []));
            }
            function c(e) {
              (this.effectsSequence.push(e),
                this.container.addDynamicProperty(this));
            }
            ((s.prototype.interpolateShape = t),
              (s.prototype.getValue = o),
              (s.prototype.setVValue = a),
              (s.prototype.addEffect = c));
            function l(t, i, a) {
              ((this.propType = `shape`),
                (this.comp = t.comp),
                (this.elem = t),
                (this.container = t),
                (this.offsetTime = t.data.st),
                (this.keyframes = a === 3 ? i.pt.k : i.ks.k),
                (this.keyframesMetadata = []),
                (this.k = !0),
                (this.kf = !0));
              var o = this.keyframes[0].s[0].i.length;
              ((this.v = shapePool.newElement()),
                this.v.setPathData(this.keyframes[0].s[0].c, o),
                (this.pv = shapePool.clone(this.v)),
                (this.localShapeCollection =
                  shapeCollectionPool.newShapeCollection()),
                (this.paths = this.localShapeCollection),
                this.paths.addShape(this.v),
                (this.lastFrame = e),
                (this.reset = r),
                (this._caching = { lastFrame: e, lastIndex: 0 }),
                (this.effectsSequence = [n.bind(this)]));
            }
            ((l.prototype.getValue = o),
              (l.prototype.interpolateShape = t),
              (l.prototype.setVValue = a),
              (l.prototype.addEffect = c));
            var u = (function () {
                var e = roundCorner;
                function t(e, t) {
                  ((this.v = shapePool.newElement()),
                    this.v.setPathData(!0, 4),
                    (this.localShapeCollection =
                      shapeCollectionPool.newShapeCollection()),
                    (this.paths = this.localShapeCollection),
                    this.localShapeCollection.addShape(this.v),
                    (this.d = t.d),
                    (this.elem = e),
                    (this.comp = e.comp),
                    (this.frameId = -1),
                    this.initDynamicPropertyContainer(e),
                    (this.p = PropertyFactory.getProp(e, t.p, 1, 0, this)),
                    (this.s = PropertyFactory.getProp(e, t.s, 1, 0, this)),
                    this.dynamicProperties.length
                      ? (this.k = !0)
                      : ((this.k = !1), this.convertEllToPath()));
                }
                return (
                  (t.prototype = {
                    reset: r,
                    getValue: function () {
                      this.elem.globalData.frameId !== this.frameId &&
                        ((this.frameId = this.elem.globalData.frameId),
                        this.iterateDynamicProperties(),
                        this._mdf && this.convertEllToPath());
                    },
                    convertEllToPath: function () {
                      var t = this.p.v[0],
                        n = this.p.v[1],
                        r = this.s.v[0] / 2,
                        i = this.s.v[1] / 2,
                        a = this.d !== 3,
                        o = this.v;
                      ((o.v[0][0] = t),
                        (o.v[0][1] = n - i),
                        (o.v[1][0] = a ? t + r : t - r),
                        (o.v[1][1] = n),
                        (o.v[2][0] = t),
                        (o.v[2][1] = n + i),
                        (o.v[3][0] = a ? t - r : t + r),
                        (o.v[3][1] = n),
                        (o.i[0][0] = a ? t - r * e : t + r * e),
                        (o.i[0][1] = n - i),
                        (o.i[1][0] = a ? t + r : t - r),
                        (o.i[1][1] = n - i * e),
                        (o.i[2][0] = a ? t + r * e : t - r * e),
                        (o.i[2][1] = n + i),
                        (o.i[3][0] = a ? t - r : t + r),
                        (o.i[3][1] = n + i * e),
                        (o.o[0][0] = a ? t + r * e : t - r * e),
                        (o.o[0][1] = n - i),
                        (o.o[1][0] = a ? t + r : t - r),
                        (o.o[1][1] = n + i * e),
                        (o.o[2][0] = a ? t - r * e : t + r * e),
                        (o.o[2][1] = n + i),
                        (o.o[3][0] = a ? t - r : t + r),
                        (o.o[3][1] = n - i * e));
                    },
                  }),
                  extendPrototype([DynamicPropertyContainer], t),
                  t
                );
              })(),
              d = (function () {
                function e(e, t) {
                  ((this.v = shapePool.newElement()),
                    this.v.setPathData(!0, 0),
                    (this.elem = e),
                    (this.comp = e.comp),
                    (this.data = t),
                    (this.frameId = -1),
                    (this.d = t.d),
                    this.initDynamicPropertyContainer(e),
                    t.sy === 1
                      ? ((this.ir = PropertyFactory.getProp(
                          e,
                          t.ir,
                          0,
                          0,
                          this,
                        )),
                        (this.is = PropertyFactory.getProp(
                          e,
                          t.is,
                          0,
                          0.01,
                          this,
                        )),
                        (this.convertToPath = this.convertStarToPath))
                      : (this.convertToPath = this.convertPolygonToPath),
                    (this.pt = PropertyFactory.getProp(e, t.pt, 0, 0, this)),
                    (this.p = PropertyFactory.getProp(e, t.p, 1, 0, this)),
                    (this.r = PropertyFactory.getProp(
                      e,
                      t.r,
                      0,
                      degToRads,
                      this,
                    )),
                    (this.or = PropertyFactory.getProp(e, t.or, 0, 0, this)),
                    (this.os = PropertyFactory.getProp(e, t.os, 0, 0.01, this)),
                    (this.localShapeCollection =
                      shapeCollectionPool.newShapeCollection()),
                    this.localShapeCollection.addShape(this.v),
                    (this.paths = this.localShapeCollection),
                    this.dynamicProperties.length
                      ? (this.k = !0)
                      : ((this.k = !1), this.convertToPath()));
                }
                return (
                  (e.prototype = {
                    reset: r,
                    getValue: function () {
                      this.elem.globalData.frameId !== this.frameId &&
                        ((this.frameId = this.elem.globalData.frameId),
                        this.iterateDynamicProperties(),
                        this._mdf && this.convertToPath());
                    },
                    convertStarToPath: function () {
                      var e = Math.floor(this.pt.v) * 2,
                        t = (Math.PI * 2) / e,
                        n = !0,
                        r = this.or.v,
                        i = this.ir.v,
                        a = this.os.v,
                        o = this.is.v,
                        s = (2 * Math.PI * r) / (e * 2),
                        c = (2 * Math.PI * i) / (e * 2),
                        l,
                        u,
                        d,
                        f,
                        p = -Math.PI / 2;
                      p += this.r.v;
                      var m = this.data.d === 3 ? -1 : 1;
                      for (this.v._length = 0, l = 0; l < e; l += 1) {
                        ((u = n ? r : i), (d = n ? a : o), (f = n ? s : c));
                        var h = u * Math.cos(p),
                          g = u * Math.sin(p),
                          _ =
                            h === 0 && g === 0
                              ? 0
                              : g / Math.sqrt(h * h + g * g),
                          v =
                            h === 0 && g === 0
                              ? 0
                              : -h / Math.sqrt(h * h + g * g);
                        ((h += +this.p.v[0]),
                          (g += +this.p.v[1]),
                          this.v.setTripleAt(
                            h,
                            g,
                            h - _ * f * d * m,
                            g - v * f * d * m,
                            h + _ * f * d * m,
                            g + v * f * d * m,
                            l,
                            !0,
                          ),
                          (n = !n),
                          (p += t * m));
                      }
                    },
                    convertPolygonToPath: function () {
                      var e = Math.floor(this.pt.v),
                        t = (Math.PI * 2) / e,
                        n = this.or.v,
                        r = this.os.v,
                        i = (2 * Math.PI * n) / (e * 4),
                        a,
                        o = -Math.PI * 0.5,
                        s = this.data.d === 3 ? -1 : 1;
                      for (
                        o += this.r.v, this.v._length = 0, a = 0;
                        a < e;
                        a += 1
                      ) {
                        var c = n * Math.cos(o),
                          l = n * Math.sin(o),
                          u =
                            c === 0 && l === 0
                              ? 0
                              : l / Math.sqrt(c * c + l * l),
                          d =
                            c === 0 && l === 0
                              ? 0
                              : -c / Math.sqrt(c * c + l * l);
                        ((c += +this.p.v[0]),
                          (l += +this.p.v[1]),
                          this.v.setTripleAt(
                            c,
                            l,
                            c - u * i * r * s,
                            l - d * i * r * s,
                            c + u * i * r * s,
                            l + d * i * r * s,
                            a,
                            !0,
                          ),
                          (o += t * s));
                      }
                      ((this.paths.length = 0), (this.paths[0] = this.v));
                    },
                  }),
                  extendPrototype([DynamicPropertyContainer], e),
                  e
                );
              })(),
              f = (function () {
                function e(e, t) {
                  ((this.v = shapePool.newElement()),
                    (this.v.c = !0),
                    (this.localShapeCollection =
                      shapeCollectionPool.newShapeCollection()),
                    this.localShapeCollection.addShape(this.v),
                    (this.paths = this.localShapeCollection),
                    (this.elem = e),
                    (this.comp = e.comp),
                    (this.frameId = -1),
                    (this.d = t.d),
                    this.initDynamicPropertyContainer(e),
                    (this.p = PropertyFactory.getProp(e, t.p, 1, 0, this)),
                    (this.s = PropertyFactory.getProp(e, t.s, 1, 0, this)),
                    (this.r = PropertyFactory.getProp(e, t.r, 0, 0, this)),
                    this.dynamicProperties.length
                      ? (this.k = !0)
                      : ((this.k = !1), this.convertRectToPath()));
                }
                return (
                  (e.prototype = {
                    convertRectToPath: function () {
                      var e = this.p.v[0],
                        t = this.p.v[1],
                        n = this.s.v[0] / 2,
                        r = this.s.v[1] / 2,
                        i = bmMin(n, r, this.r.v),
                        a = i * (1 - roundCorner);
                      ((this.v._length = 0),
                        this.d === 2 || this.d === 1
                          ? (this.v.setTripleAt(
                              e + n,
                              t - r + i,
                              e + n,
                              t - r + i,
                              e + n,
                              t - r + a,
                              0,
                              !0,
                            ),
                            this.v.setTripleAt(
                              e + n,
                              t + r - i,
                              e + n,
                              t + r - a,
                              e + n,
                              t + r - i,
                              1,
                              !0,
                            ),
                            i === 0
                              ? (this.v.setTripleAt(
                                  e - n,
                                  t + r,
                                  e - n + a,
                                  t + r,
                                  e - n,
                                  t + r,
                                  2,
                                ),
                                this.v.setTripleAt(
                                  e - n,
                                  t - r,
                                  e - n,
                                  t - r + a,
                                  e - n,
                                  t - r,
                                  3,
                                ))
                              : (this.v.setTripleAt(
                                  e + n - i,
                                  t + r,
                                  e + n - i,
                                  t + r,
                                  e + n - a,
                                  t + r,
                                  2,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n + i,
                                  t + r,
                                  e - n + a,
                                  t + r,
                                  e - n + i,
                                  t + r,
                                  3,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n,
                                  t + r - i,
                                  e - n,
                                  t + r - i,
                                  e - n,
                                  t + r - a,
                                  4,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n,
                                  t - r + i,
                                  e - n,
                                  t - r + a,
                                  e - n,
                                  t - r + i,
                                  5,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n + i,
                                  t - r,
                                  e - n + i,
                                  t - r,
                                  e - n + a,
                                  t - r,
                                  6,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e + n - i,
                                  t - r,
                                  e + n - a,
                                  t - r,
                                  e + n - i,
                                  t - r,
                                  7,
                                  !0,
                                )))
                          : (this.v.setTripleAt(
                              e + n,
                              t - r + i,
                              e + n,
                              t - r + a,
                              e + n,
                              t - r + i,
                              0,
                              !0,
                            ),
                            i === 0
                              ? (this.v.setTripleAt(
                                  e - n,
                                  t - r,
                                  e - n + a,
                                  t - r,
                                  e - n,
                                  t - r,
                                  1,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n,
                                  t + r,
                                  e - n,
                                  t + r - a,
                                  e - n,
                                  t + r,
                                  2,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e + n,
                                  t + r,
                                  e + n - a,
                                  t + r,
                                  e + n,
                                  t + r,
                                  3,
                                  !0,
                                ))
                              : (this.v.setTripleAt(
                                  e + n - i,
                                  t - r,
                                  e + n - i,
                                  t - r,
                                  e + n - a,
                                  t - r,
                                  1,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n + i,
                                  t - r,
                                  e - n + a,
                                  t - r,
                                  e - n + i,
                                  t - r,
                                  2,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n,
                                  t - r + i,
                                  e - n,
                                  t - r + i,
                                  e - n,
                                  t - r + a,
                                  3,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n,
                                  t + r - i,
                                  e - n,
                                  t + r - a,
                                  e - n,
                                  t + r - i,
                                  4,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e - n + i,
                                  t + r,
                                  e - n + i,
                                  t + r,
                                  e - n + a,
                                  t + r,
                                  5,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e + n - i,
                                  t + r,
                                  e + n - a,
                                  t + r,
                                  e + n - i,
                                  t + r,
                                  6,
                                  !0,
                                ),
                                this.v.setTripleAt(
                                  e + n,
                                  t + r - i,
                                  e + n,
                                  t + r - i,
                                  e + n,
                                  t + r - a,
                                  7,
                                  !0,
                                ))));
                    },
                    getValue: function () {
                      this.elem.globalData.frameId !== this.frameId &&
                        ((this.frameId = this.elem.globalData.frameId),
                        this.iterateDynamicProperties(),
                        this._mdf && this.convertRectToPath());
                    },
                    reset: r,
                  }),
                  extendPrototype([DynamicPropertyContainer], e),
                  e
                );
              })();
            function p(e, t, n) {
              var r;
              return (
                n === 3 || n === 4
                  ? (r = (n === 3 ? t.pt : t.ks).k.length
                      ? new l(e, t, n)
                      : new s(e, t, n))
                  : n === 5
                    ? (r = new f(e, t))
                    : n === 6
                      ? (r = new u(e, t))
                      : n === 7 && (r = new d(e, t)),
                r.k && e.addDynamicProperty(r),
                r
              );
            }
            function m() {
              return s;
            }
            function h() {
              return l;
            }
            var g = {};
            return (
              (g.getShapeProp = p),
              (g.getConstructorFunction = m),
              (g.getKeyframedConstructorFunction = h),
              g
            );
          })(),
          Matrix = (function () {
            var e = Math.cos,
              t = Math.sin,
              n = Math.tan,
              r = Math.round;
            function i() {
              return (
                (this.props[0] = 1),
                (this.props[1] = 0),
                (this.props[2] = 0),
                (this.props[3] = 0),
                (this.props[4] = 0),
                (this.props[5] = 1),
                (this.props[6] = 0),
                (this.props[7] = 0),
                (this.props[8] = 0),
                (this.props[9] = 0),
                (this.props[10] = 1),
                (this.props[11] = 0),
                (this.props[12] = 0),
                (this.props[13] = 0),
                (this.props[14] = 0),
                (this.props[15] = 1),
                this
              );
            }
            function a(n) {
              if (n === 0) return this;
              var r = e(n),
                i = t(n);
              return this._t(r, -i, 0, 0, i, r, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            }
            function o(n) {
              if (n === 0) return this;
              var r = e(n),
                i = t(n);
              return this._t(1, 0, 0, 0, 0, r, -i, 0, 0, i, r, 0, 0, 0, 0, 1);
            }
            function s(n) {
              if (n === 0) return this;
              var r = e(n),
                i = t(n);
              return this._t(r, 0, i, 0, 0, 1, 0, 0, -i, 0, r, 0, 0, 0, 0, 1);
            }
            function c(n) {
              if (n === 0) return this;
              var r = e(n),
                i = t(n);
              return this._t(r, -i, 0, 0, i, r, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            }
            function l(e, t) {
              return this._t(1, t, e, 1, 0, 0);
            }
            function u(e, t) {
              return this.shear(n(e), n(t));
            }
            function d(r, i) {
              var a = e(i),
                o = t(i);
              return this._t(a, o, 0, 0, -o, a, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
                ._t(1, 0, 0, 0, n(r), 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1)
                ._t(a, -o, 0, 0, o, a, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1);
            }
            function f(e, t, n) {
              return (
                !n && n !== 0 && (n = 1),
                e === 1 && t === 1 && n === 1
                  ? this
                  : this._t(e, 0, 0, 0, 0, t, 0, 0, 0, 0, n, 0, 0, 0, 0, 1)
              );
            }
            function p(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
              return (
                (this.props[0] = e),
                (this.props[1] = t),
                (this.props[2] = n),
                (this.props[3] = r),
                (this.props[4] = i),
                (this.props[5] = a),
                (this.props[6] = o),
                (this.props[7] = s),
                (this.props[8] = c),
                (this.props[9] = l),
                (this.props[10] = u),
                (this.props[11] = d),
                (this.props[12] = f),
                (this.props[13] = p),
                (this.props[14] = m),
                (this.props[15] = h),
                this
              );
            }
            function m(e, t, n) {
              return (
                (n ||= 0),
                e !== 0 || t !== 0 || n !== 0
                  ? this._t(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, e, t, n, 1)
                  : this
              );
            }
            function h(e, t, n, r, i, a, o, s, c, l, u, d, f, p, m, h) {
              var g = this.props;
              if (
                e === 1 &&
                t === 0 &&
                n === 0 &&
                r === 0 &&
                i === 0 &&
                a === 1 &&
                o === 0 &&
                s === 0 &&
                c === 0 &&
                l === 0 &&
                u === 1 &&
                d === 0
              )
                return (
                  (g[12] = g[12] * e + g[15] * f),
                  (g[13] = g[13] * a + g[15] * p),
                  (g[14] = g[14] * u + g[15] * m),
                  (g[15] *= h),
                  (this._identityCalculated = !1),
                  this
                );
              var _ = g[0],
                v = g[1],
                y = g[2],
                b = g[3],
                x = g[4],
                S = g[5],
                C = g[6],
                w = g[7],
                T = g[8],
                E = g[9],
                D = g[10],
                O = g[11],
                k = g[12],
                A = g[13],
                j = g[14],
                M = g[15];
              return (
                (g[0] = _ * e + v * i + y * c + b * f),
                (g[1] = _ * t + v * a + y * l + b * p),
                (g[2] = _ * n + v * o + y * u + b * m),
                (g[3] = _ * r + v * s + y * d + b * h),
                (g[4] = x * e + S * i + C * c + w * f),
                (g[5] = x * t + S * a + C * l + w * p),
                (g[6] = x * n + S * o + C * u + w * m),
                (g[7] = x * r + S * s + C * d + w * h),
                (g[8] = T * e + E * i + D * c + O * f),
                (g[9] = T * t + E * a + D * l + O * p),
                (g[10] = T * n + E * o + D * u + O * m),
                (g[11] = T * r + E * s + D * d + O * h),
                (g[12] = k * e + A * i + j * c + M * f),
                (g[13] = k * t + A * a + j * l + M * p),
                (g[14] = k * n + A * o + j * u + M * m),
                (g[15] = k * r + A * s + j * d + M * h),
                (this._identityCalculated = !1),
                this
              );
            }
            function g(e) {
              var t = e.props;
              return this.transform(
                t[0],
                t[1],
                t[2],
                t[3],
                t[4],
                t[5],
                t[6],
                t[7],
                t[8],
                t[9],
                t[10],
                t[11],
                t[12],
                t[13],
                t[14],
                t[15],
              );
            }
            function _() {
              return (
                (this._identityCalculated ||=
                  ((this._identity =
                    this.props[0] === 1 &&
                    this.props[1] === 0 &&
                    this.props[2] === 0 &&
                    this.props[3] === 0 &&
                    this.props[4] === 0 &&
                    this.props[5] === 1 &&
                    this.props[6] === 0 &&
                    this.props[7] === 0 &&
                    this.props[8] === 0 &&
                    this.props[9] === 0 &&
                    this.props[10] === 1 &&
                    this.props[11] === 0 &&
                    this.props[12] === 0 &&
                    this.props[13] === 0 &&
                    this.props[14] === 0 &&
                    this.props[15] === 1),
                  !0)),
                this._identity
              );
            }
            function v(e) {
              for (var t = 0; t < 16; ) {
                if (e.props[t] !== this.props[t]) return !1;
                t += 1;
              }
              return !0;
            }
            function y(e) {
              for (var t = 0; t < 16; t += 1) e.props[t] = this.props[t];
              return e;
            }
            function b(e) {
              for (var t = 0; t < 16; t += 1) this.props[t] = e[t];
            }
            function x(e, t, n) {
              return {
                x:
                  e * this.props[0] +
                  t * this.props[4] +
                  n * this.props[8] +
                  this.props[12],
                y:
                  e * this.props[1] +
                  t * this.props[5] +
                  n * this.props[9] +
                  this.props[13],
                z:
                  e * this.props[2] +
                  t * this.props[6] +
                  n * this.props[10] +
                  this.props[14],
              };
            }
            function S(e, t, n) {
              return (
                e * this.props[0] +
                t * this.props[4] +
                n * this.props[8] +
                this.props[12]
              );
            }
            function C(e, t, n) {
              return (
                e * this.props[1] +
                t * this.props[5] +
                n * this.props[9] +
                this.props[13]
              );
            }
            function w(e, t, n) {
              return (
                e * this.props[2] +
                t * this.props[6] +
                n * this.props[10] +
                this.props[14]
              );
            }
            function T() {
              var e =
                  this.props[0] * this.props[5] - this.props[1] * this.props[4],
                t = this.props[5] / e,
                n = -this.props[1] / e,
                r = -this.props[4] / e,
                i = this.props[0] / e,
                a =
                  (this.props[4] * this.props[13] -
                    this.props[5] * this.props[12]) /
                  e,
                o =
                  -(
                    this.props[0] * this.props[13] -
                    this.props[1] * this.props[12]
                  ) / e,
                s = new Matrix();
              return (
                (s.props[0] = t),
                (s.props[1] = n),
                (s.props[4] = r),
                (s.props[5] = i),
                (s.props[12] = a),
                (s.props[13] = o),
                s
              );
            }
            function E(e) {
              return this.getInverseMatrix().applyToPointArray(
                e[0],
                e[1],
                e[2] || 0,
              );
            }
            function D(e) {
              var t,
                n = e.length,
                r = [];
              for (t = 0; t < n; t += 1) r[t] = E(e[t]);
              return r;
            }
            function O(e, t, n) {
              var r = createTypedArray(`float32`, 6);
              if (this.isIdentity())
                ((r[0] = e[0]),
                  (r[1] = e[1]),
                  (r[2] = t[0]),
                  (r[3] = t[1]),
                  (r[4] = n[0]),
                  (r[5] = n[1]));
              else {
                var i = this.props[0],
                  a = this.props[1],
                  o = this.props[4],
                  s = this.props[5],
                  c = this.props[12],
                  l = this.props[13];
                ((r[0] = e[0] * i + e[1] * o + c),
                  (r[1] = e[0] * a + e[1] * s + l),
                  (r[2] = t[0] * i + t[1] * o + c),
                  (r[3] = t[0] * a + t[1] * s + l),
                  (r[4] = n[0] * i + n[1] * o + c),
                  (r[5] = n[0] * a + n[1] * s + l));
              }
              return r;
            }
            function k(e, t, n) {
              return this.isIdentity()
                ? [e, t, n]
                : [
                    e * this.props[0] +
                      t * this.props[4] +
                      n * this.props[8] +
                      this.props[12],
                    e * this.props[1] +
                      t * this.props[5] +
                      n * this.props[9] +
                      this.props[13],
                    e * this.props[2] +
                      t * this.props[6] +
                      n * this.props[10] +
                      this.props[14],
                  ];
            }
            function A(e, t) {
              if (this.isIdentity()) return e + `,` + t;
              var n = this.props;
              return (
                Math.round((e * n[0] + t * n[4] + n[12]) * 100) / 100 +
                `,` +
                Math.round((e * n[1] + t * n[5] + n[13]) * 100) / 100
              );
            }
            function j() {
              for (
                var e = 0, t = this.props, n = `matrix3d(`, i = 1e4;
                e < 16;

              )
                ((n += r(t[e] * i) / i), (n += e === 15 ? `)` : `,`), (e += 1));
              return n;
            }
            function M(e) {
              var t = 1e4;
              return (e < 1e-6 && e > 0) || (e > -1e-6 && e < 0)
                ? r(e * t) / t
                : e;
            }
            function N() {
              var e = this.props,
                t = M(e[0]),
                n = M(e[1]),
                r = M(e[4]),
                i = M(e[5]),
                a = M(e[12]),
                o = M(e[13]);
              return (
                `matrix(` +
                t +
                `,` +
                n +
                `,` +
                r +
                `,` +
                i +
                `,` +
                a +
                `,` +
                o +
                `)`
              );
            }
            return function () {
              ((this.reset = i),
                (this.rotate = a),
                (this.rotateX = o),
                (this.rotateY = s),
                (this.rotateZ = c),
                (this.skew = u),
                (this.skewFromAxis = d),
                (this.shear = l),
                (this.scale = f),
                (this.setTransform = p),
                (this.translate = m),
                (this.transform = h),
                (this.multiply = g),
                (this.applyToPoint = x),
                (this.applyToX = S),
                (this.applyToY = C),
                (this.applyToZ = w),
                (this.applyToPointArray = k),
                (this.applyToTriplePoints = O),
                (this.applyToPointStringified = A),
                (this.toCSS = j),
                (this.to2dCSS = N),
                (this.clone = y),
                (this.cloneFromProps = b),
                (this.equals = v),
                (this.inversePoints = D),
                (this.inversePoint = E),
                (this.getInverseMatrix = T),
                (this._t = this.transform),
                (this.isIdentity = _),
                (this._identity = !0),
                (this._identityCalculated = !1),
                (this.props = createTypedArray(`float32`, 16)),
                this.reset());
            };
          })();
        function _typeof$3(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof$3 =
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
            _typeof$3(e)
          );
        }
        var lottie = {},
          standalone = `__[STANDALONE]__`,
          animationData = `__[ANIMATIONDATA]__`,
          renderer = ``;
        function setLocation(e) {
          setLocationHref(e);
        }
        function searchAnimations() {
          standalone === !0
            ? animationManager.searchAnimations(
                animationData,
                standalone,
                renderer,
              )
            : animationManager.searchAnimations();
        }
        function setSubframeRendering(e) {
          setSubframeEnabled(e);
        }
        function setPrefix(e) {
          setIdPrefix(e);
        }
        function loadAnimation(e) {
          return (
            standalone === !0 && (e.animationData = JSON.parse(animationData)),
            animationManager.loadAnimation(e)
          );
        }
        function setQuality(e) {
          if (typeof e == `string`)
            switch (e) {
              case `high`:
                setDefaultCurveSegments(200);
                break;
              default:
              case `medium`:
                setDefaultCurveSegments(50);
                break;
              case `low`:
                setDefaultCurveSegments(10);
            }
          else !isNaN(e) && e > 1 && setDefaultCurveSegments(e);
          getDefaultCurveSegments() >= 50 ? roundValues(!1) : roundValues(!0);
        }
        function inBrowser() {
          return typeof navigator < `u`;
        }
        function installPlugin(e, t) {
          e === `expressions` && setExpressionsPlugin(t);
        }
        function getFactory(e) {
          switch (e) {
            case `propertyFactory`:
              return PropertyFactory;
            case `shapePropertyFactory`:
              return ShapePropertyFactory;
            case `matrix`:
              return Matrix;
            default:
              return null;
          }
        }
        ((lottie.play = animationManager.play),
          (lottie.pause = animationManager.pause),
          (lottie.setLocationHref = setLocation),
          (lottie.togglePause = animationManager.togglePause),
          (lottie.setSpeed = animationManager.setSpeed),
          (lottie.setDirection = animationManager.setDirection),
          (lottie.stop = animationManager.stop),
          (lottie.searchAnimations = searchAnimations),
          (lottie.registerAnimation = animationManager.registerAnimation),
          (lottie.loadAnimation = loadAnimation),
          (lottie.setSubframeRendering = setSubframeRendering),
          (lottie.resize = animationManager.resize),
          (lottie.goToAndStop = animationManager.goToAndStop),
          (lottie.destroy = animationManager.destroy),
          (lottie.setQuality = setQuality),
          (lottie.inBrowser = inBrowser),
          (lottie.installPlugin = installPlugin),
          (lottie.freeze = animationManager.freeze),
          (lottie.unfreeze = animationManager.unfreeze),
          (lottie.setVolume = animationManager.setVolume),
          (lottie.mute = animationManager.mute),
          (lottie.unmute = animationManager.unmute),
          (lottie.getRegisteredAnimations =
            animationManager.getRegisteredAnimations),
          (lottie.useWebWorker = setWebWorker),
          (lottie.setIDPrefix = setPrefix),
          (lottie.__getFactory = getFactory),
          (lottie.version = `5.13.0`));
        function checkReady() {
          document.readyState === `complete` &&
            (clearInterval(readyStateCheckInterval), searchAnimations());
        }
        function getQueryVariable(e) {
          for (var t = queryString.split(`&`), n = 0; n < t.length; n += 1) {
            var r = t[n].split(`=`);
            if (decodeURIComponent(r[0]) == e) return decodeURIComponent(r[1]);
          }
          return null;
        }
        var queryString = ``;
        if (standalone) {
          var scripts = document.getElementsByTagName(`script`),
            myScript = scripts[scripts.length - 1] || { src: `` };
          ((queryString = myScript.src
            ? myScript.src.replace(/^[^\?]+\??/, ``)
            : ``),
            (renderer = getQueryVariable(`renderer`)));
        }
        var readyStateCheckInterval = setInterval(checkReady, 100);
        try {
          ((exports === void 0 ? `undefined` : _typeof$3(exports)) !==
            `object` ||
            module === void 0) &&
            !(typeof define == `function` && define.amd) &&
            (window.bodymovin = lottie);
        } catch {}
        var ShapeModifiers = (function () {
          var e = {},
            t = {};
          ((e.registerModifier = n), (e.getModifier = r));
          function n(e, n) {
            t[e] || (t[e] = n);
          }
          function r(e, n, r) {
            return new t[e](n, r);
          }
          return e;
        })();
        function ShapeModifier() {}
        ((ShapeModifier.prototype.initModifierProperties = function () {}),
          (ShapeModifier.prototype.addShapeToModifier = function () {}),
          (ShapeModifier.prototype.addShape = function (e) {
            if (!this.closed) {
              e.sh.container.addDynamicProperty(e.sh);
              var t = {
                shape: e.sh,
                data: e,
                localShapeCollection: shapeCollectionPool.newShapeCollection(),
              };
              (this.shapes.push(t),
                this.addShapeToModifier(t),
                this._isAnimated && e.setAsAnimated());
            }
          }),
          (ShapeModifier.prototype.init = function (e, t) {
            ((this.shapes = []),
              (this.elem = e),
              this.initDynamicPropertyContainer(e),
              this.initModifierProperties(e, t),
              (this.frameId = initialDefaultFrame),
              (this.closed = !1),
              (this.k = !1),
              this.dynamicProperties.length
                ? (this.k = !0)
                : this.getValue(!0));
          }),
          (ShapeModifier.prototype.processKeys = function () {
            this.elem.globalData.frameId !== this.frameId &&
              ((this.frameId = this.elem.globalData.frameId),
              this.iterateDynamicProperties());
          }),
          extendPrototype([DynamicPropertyContainer], ShapeModifier));
        function TrimModifier() {}
        (extendPrototype([ShapeModifier], TrimModifier),
          (TrimModifier.prototype.initModifierProperties = function (e, t) {
            ((this.s = PropertyFactory.getProp(e, t.s, 0, 0.01, this)),
              (this.e = PropertyFactory.getProp(e, t.e, 0, 0.01, this)),
              (this.o = PropertyFactory.getProp(e, t.o, 0, 0, this)),
              (this.sValue = 0),
              (this.eValue = 0),
              (this.getValue = this.processKeys),
              (this.m = t.m),
              (this._isAnimated =
                !!this.s.effectsSequence.length ||
                !!this.e.effectsSequence.length ||
                !!this.o.effectsSequence.length));
          }),
          (TrimModifier.prototype.addShapeToModifier = function (e) {
            e.pathsData = [];
          }),
          (TrimModifier.prototype.calculateShapeEdges = function (
            e,
            t,
            n,
            r,
            i,
          ) {
            var a = [];
            t <= 1
              ? a.push({ s: e, e: t })
              : e >= 1
                ? a.push({ s: e - 1, e: t - 1 })
                : (a.push({ s: e, e: 1 }), a.push({ s: 0, e: t - 1 }));
            var o = [],
              s,
              c = a.length,
              l;
            for (s = 0; s < c; s += 1)
              if (((l = a[s]), !(l.e * i < r || l.s * i > r + n))) {
                var u = l.s * i <= r ? 0 : (l.s * i - r) / n,
                  d = l.e * i >= r + n ? 1 : (l.e * i - r) / n;
                o.push([u, d]);
              }
            return (o.length || o.push([0, 0]), o);
          }),
          (TrimModifier.prototype.releasePathsData = function (e) {
            var t,
              n = e.length;
            for (t = 0; t < n; t += 1) segmentsLengthPool.release(e[t]);
            return ((e.length = 0), e);
          }),
          (TrimModifier.prototype.processShapes = function (e) {
            var t, n;
            if (this._mdf || e) {
              var r = (this.o.v % 360) / 360;
              if (
                (r < 0 && (r += 1),
                (t =
                  this.s.v > 1 ? 1 + r : this.s.v < 0 ? 0 + r : this.s.v + r),
                (n =
                  this.e.v > 1 ? 1 + r : this.e.v < 0 ? 0 + r : this.e.v + r),
                t > n)
              ) {
                var i = t;
                ((t = n), (n = i));
              }
              ((t = Math.round(t * 1e4) * 1e-4),
                (n = Math.round(n * 1e4) * 1e-4),
                (this.sValue = t),
                (this.eValue = n));
            } else ((t = this.sValue), (n = this.eValue));
            var a,
              o,
              s = this.shapes.length,
              c,
              l,
              u,
              d,
              f,
              p = 0;
            if (n === t)
              for (o = 0; o < s; o += 1)
                (this.shapes[o].localShapeCollection.releaseShapes(),
                  (this.shapes[o].shape._mdf = !0),
                  (this.shapes[o].shape.paths =
                    this.shapes[o].localShapeCollection),
                  this._mdf && (this.shapes[o].pathsData.length = 0));
            else if (!((n === 1 && t === 0) || (n === 0 && t === 1))) {
              var m = [],
                h,
                g;
              for (o = 0; o < s; o += 1)
                if (
                  ((h = this.shapes[o]),
                  !h.shape._mdf && !this._mdf && !e && this.m !== 2)
                )
                  h.shape.paths = h.localShapeCollection;
                else {
                  if (
                    ((a = h.shape.paths),
                    (l = a._length),
                    (f = 0),
                    !h.shape._mdf && h.pathsData.length)
                  )
                    f = h.totalShapeLength;
                  else {
                    for (
                      u = this.releasePathsData(h.pathsData), c = 0;
                      c < l;
                      c += 1
                    )
                      ((d = bez.getSegmentsLength(a.shapes[c])),
                        u.push(d),
                        (f += d.totalLength));
                    ((h.totalShapeLength = f), (h.pathsData = u));
                  }
                  ((p += f), (h.shape._mdf = !0));
                }
              var _ = t,
                v = n,
                y = 0,
                b;
              for (o = s - 1; o >= 0; --o)
                if (((h = this.shapes[o]), h.shape._mdf)) {
                  for (
                    g = h.localShapeCollection,
                      g.releaseShapes(),
                      this.m === 2 && s > 1
                        ? ((b = this.calculateShapeEdges(
                            t,
                            n,
                            h.totalShapeLength,
                            y,
                            p,
                          )),
                          (y += h.totalShapeLength))
                        : (b = [[_, v]]),
                      l = b.length,
                      c = 0;
                    c < l;
                    c += 1
                  ) {
                    ((_ = b[c][0]),
                      (v = b[c][1]),
                      (m.length = 0),
                      v <= 1
                        ? m.push({
                            s: h.totalShapeLength * _,
                            e: h.totalShapeLength * v,
                          })
                        : _ >= 1
                          ? m.push({
                              s: h.totalShapeLength * (_ - 1),
                              e: h.totalShapeLength * (v - 1),
                            })
                          : (m.push({
                              s: h.totalShapeLength * _,
                              e: h.totalShapeLength,
                            }),
                            m.push({ s: 0, e: h.totalShapeLength * (v - 1) })));
                    var x = this.addShapes(h, m[0]);
                    if (m[0].s !== m[0].e) {
                      if (m.length > 1) {
                        if (h.shape.paths.shapes[h.shape.paths._length - 1].c) {
                          var S = x.pop();
                          (this.addPaths(x, g),
                            (x = this.addShapes(h, m[1], S)));
                        } else
                          (this.addPaths(x, g), (x = this.addShapes(h, m[1])));
                      }
                      this.addPaths(x, g);
                    }
                  }
                  h.shape.paths = g;
                }
            } else if (this._mdf)
              for (o = 0; o < s; o += 1)
                ((this.shapes[o].pathsData.length = 0),
                  (this.shapes[o].shape._mdf = !0));
          }),
          (TrimModifier.prototype.addPaths = function (e, t) {
            var n,
              r = e.length;
            for (n = 0; n < r; n += 1) t.addShape(e[n]);
          }),
          (TrimModifier.prototype.addSegment = function (e, t, n, r, i, a, o) {
            (i.setXYAt(t[0], t[1], `o`, a),
              i.setXYAt(n[0], n[1], `i`, a + 1),
              o && i.setXYAt(e[0], e[1], `v`, a),
              i.setXYAt(r[0], r[1], `v`, a + 1));
          }),
          (TrimModifier.prototype.addSegmentFromArray = function (e, t, n, r) {
            (t.setXYAt(e[1], e[5], `o`, n),
              t.setXYAt(e[2], e[6], `i`, n + 1),
              r && t.setXYAt(e[0], e[4], `v`, n),
              t.setXYAt(e[3], e[7], `v`, n + 1));
          }),
          (TrimModifier.prototype.addShapes = function (e, t, n) {
            var r = e.pathsData,
              i = e.shape.paths.shapes,
              a,
              o = e.shape.paths._length,
              s,
              c,
              l = 0,
              u,
              d,
              f,
              p,
              m = [],
              h,
              g = !0;
            for (
              n
                ? ((d = n._length), (h = n._length))
                : ((n = shapePool.newElement()), (d = 0), (h = 0)),
                m.push(n),
                a = 0;
              a < o;
              a += 1
            ) {
              for (
                f = r[a].lengths,
                  n.c = i[a].c,
                  c = i[a].c ? f.length : f.length + 1,
                  s = 1;
                s < c;
                s += 1
              )
                if (((u = f[s - 1]), l + u.addedLength < t.s))
                  ((l += u.addedLength), (n.c = !1));
                else if (l > t.e) {
                  n.c = !1;
                  break;
                } else
                  (t.s <= l && t.e >= l + u.addedLength
                    ? (this.addSegment(
                        i[a].v[s - 1],
                        i[a].o[s - 1],
                        i[a].i[s],
                        i[a].v[s],
                        n,
                        d,
                        g,
                      ),
                      (g = !1))
                    : ((p = bez.getNewSegment(
                        i[a].v[s - 1],
                        i[a].v[s],
                        i[a].o[s - 1],
                        i[a].i[s],
                        (t.s - l) / u.addedLength,
                        (t.e - l) / u.addedLength,
                        f[s - 1],
                      )),
                      this.addSegmentFromArray(p, n, d, g),
                      (g = !1),
                      (n.c = !1)),
                    (l += u.addedLength),
                    (d += 1));
              if (i[a].c && f.length) {
                if (((u = f[s - 1]), l <= t.e)) {
                  var _ = f[s - 1].addedLength;
                  t.s <= l && t.e >= l + _
                    ? (this.addSegment(
                        i[a].v[s - 1],
                        i[a].o[s - 1],
                        i[a].i[0],
                        i[a].v[0],
                        n,
                        d,
                        g,
                      ),
                      (g = !1))
                    : ((p = bez.getNewSegment(
                        i[a].v[s - 1],
                        i[a].v[0],
                        i[a].o[s - 1],
                        i[a].i[0],
                        (t.s - l) / _,
                        (t.e - l) / _,
                        f[s - 1],
                      )),
                      this.addSegmentFromArray(p, n, d, g),
                      (g = !1),
                      (n.c = !1));
                } else n.c = !1;
                ((l += u.addedLength), (d += 1));
              }
              if (
                (n._length &&
                  (n.setXYAt(n.v[h][0], n.v[h][1], `i`, h),
                  n.setXYAt(
                    n.v[n._length - 1][0],
                    n.v[n._length - 1][1],
                    `o`,
                    n._length - 1,
                  )),
                l > t.e)
              )
                break;
              a < o - 1 &&
                ((n = shapePool.newElement()), (g = !0), m.push(n), (d = 0));
            }
            return m;
          }));
        function PuckerAndBloatModifier() {}
        (extendPrototype([ShapeModifier], PuckerAndBloatModifier),
          (PuckerAndBloatModifier.prototype.initModifierProperties = function (
            e,
            t,
          ) {
            ((this.getValue = this.processKeys),
              (this.amount = PropertyFactory.getProp(e, t.a, 0, null, this)),
              (this._isAnimated = !!this.amount.effectsSequence.length));
          }),
          (PuckerAndBloatModifier.prototype.processPath = function (e, t) {
            var n = t / 100,
              r = [0, 0],
              i = e._length,
              a = 0;
            for (a = 0; a < i; a += 1)
              ((r[0] += e.v[a][0]), (r[1] += e.v[a][1]));
            ((r[0] /= i), (r[1] /= i));
            var o = shapePool.newElement();
            o.c = e.c;
            var s, c, l, u, d, f;
            for (a = 0; a < i; a += 1)
              ((s = e.v[a][0] + (r[0] - e.v[a][0]) * n),
                (c = e.v[a][1] + (r[1] - e.v[a][1]) * n),
                (l = e.o[a][0] + (r[0] - e.o[a][0]) * -n),
                (u = e.o[a][1] + (r[1] - e.o[a][1]) * -n),
                (d = e.i[a][0] + (r[0] - e.i[a][0]) * -n),
                (f = e.i[a][1] + (r[1] - e.i[a][1]) * -n),
                o.setTripleAt(s, c, l, u, d, f, a));
            return o;
          }),
          (PuckerAndBloatModifier.prototype.processShapes = function (e) {
            var t,
              n,
              r = this.shapes.length,
              i,
              a,
              o = this.amount.v;
            if (o !== 0) {
              var s, c;
              for (n = 0; n < r; n += 1) {
                if (
                  ((s = this.shapes[n]),
                  (c = s.localShapeCollection),
                  s.shape._mdf || this._mdf || e)
                )
                  for (
                    c.releaseShapes(),
                      s.shape._mdf = !0,
                      t = s.shape.paths.shapes,
                      a = s.shape.paths._length,
                      i = 0;
                    i < a;
                    i += 1
                  )
                    c.addShape(this.processPath(t[i], o));
                s.shape.paths = s.localShapeCollection;
              }
            }
            this.dynamicProperties.length || (this._mdf = !1);
          }));
        var TransformPropertyFactory = (function () {
          var e = [0, 0];
          function t(e) {
            var t = this._mdf;
            (this.iterateDynamicProperties(),
              (this._mdf = this._mdf || t),
              this.a && e.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]),
              this.s && e.scale(this.s.v[0], this.s.v[1], this.s.v[2]),
              this.sk && e.skewFromAxis(-this.sk.v, this.sa.v),
              this.r
                ? e.rotate(-this.r.v)
                : e
                    .rotateZ(-this.rz.v)
                    .rotateY(this.ry.v)
                    .rotateX(this.rx.v)
                    .rotateZ(-this.or.v[2])
                    .rotateY(this.or.v[1])
                    .rotateX(this.or.v[0]),
              this.data.p.s
                ? this.data.p.z
                  ? e.translate(this.px.v, this.py.v, -this.pz.v)
                  : e.translate(this.px.v, this.py.v, 0)
                : e.translate(this.p.v[0], this.p.v[1], -this.p.v[2]));
          }
          function n(t) {
            if (this.elem.globalData.frameId !== this.frameId) {
              if (
                ((this._isDirty &&= (this.precalculateMatrix(), !1)),
                this.iterateDynamicProperties(),
                this._mdf || t)
              ) {
                var n;
                if (
                  (this.v.cloneFromProps(this.pre.props),
                  this.appliedTransformations < 1 &&
                    this.v.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]),
                  this.appliedTransformations < 2 &&
                    this.v.scale(this.s.v[0], this.s.v[1], this.s.v[2]),
                  this.sk &&
                    this.appliedTransformations < 3 &&
                    this.v.skewFromAxis(-this.sk.v, this.sa.v),
                  this.r && this.appliedTransformations < 4
                    ? this.v.rotate(-this.r.v)
                    : !this.r &&
                      this.appliedTransformations < 4 &&
                      this.v
                        .rotateZ(-this.rz.v)
                        .rotateY(this.ry.v)
                        .rotateX(this.rx.v)
                        .rotateZ(-this.or.v[2])
                        .rotateY(this.or.v[1])
                        .rotateX(this.or.v[0]),
                  this.autoOriented)
                ) {
                  var r, i;
                  if (
                    ((n = this.elem.globalData.frameRate),
                    this.p && this.p.keyframes && this.p.getValueAtTime)
                  )
                    this.p._caching.lastFrame + this.p.offsetTime <=
                    this.p.keyframes[0].t
                      ? ((r = this.p.getValueAtTime(
                          (this.p.keyframes[0].t + 0.01) / n,
                          0,
                        )),
                        (i = this.p.getValueAtTime(
                          this.p.keyframes[0].t / n,
                          0,
                        )))
                      : this.p._caching.lastFrame + this.p.offsetTime >=
                          this.p.keyframes[this.p.keyframes.length - 1].t
                        ? ((r = this.p.getValueAtTime(
                            this.p.keyframes[this.p.keyframes.length - 1].t / n,
                            0,
                          )),
                          (i = this.p.getValueAtTime(
                            (this.p.keyframes[this.p.keyframes.length - 1].t -
                              0.05) /
                              n,
                            0,
                          )))
                        : ((r = this.p.pv),
                          (i = this.p.getValueAtTime(
                            (this.p._caching.lastFrame +
                              this.p.offsetTime -
                              0.01) /
                              n,
                            this.p.offsetTime,
                          )));
                  else if (
                    this.px &&
                    this.px.keyframes &&
                    this.py.keyframes &&
                    this.px.getValueAtTime &&
                    this.py.getValueAtTime
                  ) {
                    ((r = []), (i = []));
                    var a = this.px,
                      o = this.py;
                    a._caching.lastFrame + a.offsetTime <= a.keyframes[0].t
                      ? ((r[0] = a.getValueAtTime(
                          (a.keyframes[0].t + 0.01) / n,
                          0,
                        )),
                        (r[1] = o.getValueAtTime(
                          (o.keyframes[0].t + 0.01) / n,
                          0,
                        )),
                        (i[0] = a.getValueAtTime(a.keyframes[0].t / n, 0)),
                        (i[1] = o.getValueAtTime(o.keyframes[0].t / n, 0)))
                      : a._caching.lastFrame + a.offsetTime >=
                          a.keyframes[a.keyframes.length - 1].t
                        ? ((r[0] = a.getValueAtTime(
                            a.keyframes[a.keyframes.length - 1].t / n,
                            0,
                          )),
                          (r[1] = o.getValueAtTime(
                            o.keyframes[o.keyframes.length - 1].t / n,
                            0,
                          )),
                          (i[0] = a.getValueAtTime(
                            (a.keyframes[a.keyframes.length - 1].t - 0.01) / n,
                            0,
                          )),
                          (i[1] = o.getValueAtTime(
                            (o.keyframes[o.keyframes.length - 1].t - 0.01) / n,
                            0,
                          )))
                        : ((r = [a.pv, o.pv]),
                          (i[0] = a.getValueAtTime(
                            (a._caching.lastFrame + a.offsetTime - 0.01) / n,
                            a.offsetTime,
                          )),
                          (i[1] = o.getValueAtTime(
                            (o._caching.lastFrame + o.offsetTime - 0.01) / n,
                            o.offsetTime,
                          )));
                  } else ((i = e), (r = i));
                  this.v.rotate(-Math.atan2(r[1] - i[1], r[0] - i[0]));
                }
                this.data.p && this.data.p.s
                  ? this.data.p.z
                    ? this.v.translate(this.px.v, this.py.v, -this.pz.v)
                    : this.v.translate(this.px.v, this.py.v, 0)
                  : this.v.translate(this.p.v[0], this.p.v[1], -this.p.v[2]);
              }
              this.frameId = this.elem.globalData.frameId;
            }
          }
          function r() {
            if (
              ((this.appliedTransformations = 0),
              this.pre.reset(),
              !this.a.effectsSequence.length)
            )
              (this.pre.translate(-this.a.v[0], -this.a.v[1], this.a.v[2]),
                (this.appliedTransformations = 1));
            else return;
            if (!this.s.effectsSequence.length)
              (this.pre.scale(this.s.v[0], this.s.v[1], this.s.v[2]),
                (this.appliedTransformations = 2));
            else return;
            if (this.sk) {
              if (
                !this.sk.effectsSequence.length &&
                !this.sa.effectsSequence.length
              )
                (this.pre.skewFromAxis(-this.sk.v, this.sa.v),
                  (this.appliedTransformations = 3));
              else return;
            }
            this.r
              ? this.r.effectsSequence.length ||
                (this.pre.rotate(-this.r.v), (this.appliedTransformations = 4))
              : !this.rz.effectsSequence.length &&
                !this.ry.effectsSequence.length &&
                !this.rx.effectsSequence.length &&
                !this.or.effectsSequence.length &&
                (this.pre
                  .rotateZ(-this.rz.v)
                  .rotateY(this.ry.v)
                  .rotateX(this.rx.v)
                  .rotateZ(-this.or.v[2])
                  .rotateY(this.or.v[1])
                  .rotateX(this.or.v[0]),
                (this.appliedTransformations = 4));
          }
          function i() {}
          function a(e) {
            (this._addDynamicProperty(e),
              this.elem.addDynamicProperty(e),
              (this._isDirty = !0));
          }
          function o(e, t, n) {
            if (
              ((this.elem = e),
              (this.frameId = -1),
              (this.propType = `transform`),
              (this.data = t),
              (this.v = new Matrix()),
              (this.pre = new Matrix()),
              (this.appliedTransformations = 0),
              this.initDynamicPropertyContainer(n || e),
              t.p && t.p.s
                ? ((this.px = PropertyFactory.getProp(e, t.p.x, 0, 0, this)),
                  (this.py = PropertyFactory.getProp(e, t.p.y, 0, 0, this)),
                  t.p.z &&
                    (this.pz = PropertyFactory.getProp(e, t.p.z, 0, 0, this)))
                : (this.p = PropertyFactory.getProp(
                    e,
                    t.p || { k: [0, 0, 0] },
                    1,
                    0,
                    this,
                  )),
              t.rx)
            ) {
              if (
                ((this.rx = PropertyFactory.getProp(
                  e,
                  t.rx,
                  0,
                  degToRads,
                  this,
                )),
                (this.ry = PropertyFactory.getProp(
                  e,
                  t.ry,
                  0,
                  degToRads,
                  this,
                )),
                (this.rz = PropertyFactory.getProp(
                  e,
                  t.rz,
                  0,
                  degToRads,
                  this,
                )),
                t.or.k[0].ti)
              ) {
                var r,
                  i = t.or.k.length;
                for (r = 0; r < i; r += 1)
                  ((t.or.k[r].to = null), (t.or.k[r].ti = null));
              }
              ((this.or = PropertyFactory.getProp(e, t.or, 1, degToRads, this)),
                (this.or.sh = !0));
            } else
              this.r = PropertyFactory.getProp(
                e,
                t.r || { k: 0 },
                0,
                degToRads,
                this,
              );
            (t.sk &&
              ((this.sk = PropertyFactory.getProp(e, t.sk, 0, degToRads, this)),
              (this.sa = PropertyFactory.getProp(e, t.sa, 0, degToRads, this))),
              (this.a = PropertyFactory.getProp(
                e,
                t.a || { k: [0, 0, 0] },
                1,
                0,
                this,
              )),
              (this.s = PropertyFactory.getProp(
                e,
                t.s || { k: [100, 100, 100] },
                1,
                0.01,
                this,
              )),
              (this.o = t.o
                ? PropertyFactory.getProp(e, t.o, 0, 0.01, e)
                : { _mdf: !1, v: 1 }),
              (this._isDirty = !0),
              this.dynamicProperties.length || this.getValue(!0));
          }
          ((o.prototype = {
            applyToMatrix: t,
            getValue: n,
            precalculateMatrix: r,
            autoOrient: i,
          }),
            extendPrototype([DynamicPropertyContainer], o),
            (o.prototype.addDynamicProperty = a),
            (o.prototype._addDynamicProperty =
              DynamicPropertyContainer.prototype.addDynamicProperty));
          function s(e, t, n) {
            return new o(e, t, n);
          }
          return { getTransformProperty: s };
        })();
        function RepeaterModifier() {}
        (extendPrototype([ShapeModifier], RepeaterModifier),
          (RepeaterModifier.prototype.initModifierProperties = function (e, t) {
            ((this.getValue = this.processKeys),
              (this.c = PropertyFactory.getProp(e, t.c, 0, null, this)),
              (this.o = PropertyFactory.getProp(e, t.o, 0, null, this)),
              (this.tr = TransformPropertyFactory.getTransformProperty(
                e,
                t.tr,
                this,
              )),
              (this.so = PropertyFactory.getProp(e, t.tr.so, 0, 0.01, this)),
              (this.eo = PropertyFactory.getProp(e, t.tr.eo, 0, 0.01, this)),
              (this.data = t),
              this.dynamicProperties.length || this.getValue(!0),
              (this._isAnimated = !!this.dynamicProperties.length),
              (this.pMatrix = new Matrix()),
              (this.rMatrix = new Matrix()),
              (this.sMatrix = new Matrix()),
              (this.tMatrix = new Matrix()),
              (this.matrix = new Matrix()));
          }),
          (RepeaterModifier.prototype.applyTransforms = function (
            e,
            t,
            n,
            r,
            i,
            a,
          ) {
            var o = a ? -1 : 1,
              s = r.s.v[0] + (1 - r.s.v[0]) * (1 - i),
              c = r.s.v[1] + (1 - r.s.v[1]) * (1 - i);
            (e.translate(r.p.v[0] * o * i, r.p.v[1] * o * i, r.p.v[2]),
              t.translate(-r.a.v[0], -r.a.v[1], r.a.v[2]),
              t.rotate(-r.r.v * o * i),
              t.translate(r.a.v[0], r.a.v[1], r.a.v[2]),
              n.translate(-r.a.v[0], -r.a.v[1], r.a.v[2]),
              n.scale(a ? 1 / s : s, a ? 1 / c : c),
              n.translate(r.a.v[0], r.a.v[1], r.a.v[2]));
          }),
          (RepeaterModifier.prototype.init = function (e, t, n, r) {
            for (
              this.elem = e,
                this.arr = t,
                this.pos = n,
                this.elemsData = r,
                this._currentCopies = 0,
                this._elements = [],
                this._groups = [],
                this.frameId = -1,
                this.initDynamicPropertyContainer(e),
                this.initModifierProperties(e, t[n]);
              n > 0;

            )
              (--n, this._elements.unshift(t[n]));
            this.dynamicProperties.length ? (this.k = !0) : this.getValue(!0);
          }),
          (RepeaterModifier.prototype.resetElements = function (e) {
            var t,
              n = e.length;
            for (t = 0; t < n; t += 1)
              ((e[t]._processed = !1),
                e[t].ty === `gr` && this.resetElements(e[t].it));
          }),
          (RepeaterModifier.prototype.cloneElements = function (e) {
            var t = JSON.parse(JSON.stringify(e));
            return (this.resetElements(t), t);
          }),
          (RepeaterModifier.prototype.changeGroupRender = function (e, t) {
            var n,
              r = e.length;
            for (n = 0; n < r; n += 1)
              ((e[n]._render = t),
                e[n].ty === `gr` && this.changeGroupRender(e[n].it, t));
          }),
          (RepeaterModifier.prototype.processShapes = function (e) {
            var t,
              n,
              r,
              i,
              a,
              o = !1;
            if (this._mdf || e) {
              var s = Math.ceil(this.c.v);
              if (this._groups.length < s) {
                for (; this._groups.length < s; ) {
                  var c = { it: this.cloneElements(this._elements), ty: `gr` };
                  (c.it.push({
                    a: { a: 0, ix: 1, k: [0, 0] },
                    nm: `Transform`,
                    o: { a: 0, ix: 7, k: 100 },
                    p: { a: 0, ix: 2, k: [0, 0] },
                    r: {
                      a: 1,
                      ix: 6,
                      k: [
                        { s: 0, e: 0, t: 0 },
                        { s: 0, e: 0, t: 1 },
                      ],
                    },
                    s: { a: 0, ix: 3, k: [100, 100] },
                    sa: { a: 0, ix: 5, k: 0 },
                    sk: { a: 0, ix: 4, k: 0 },
                    ty: `tr`,
                  }),
                    this.arr.splice(0, 0, c),
                    this._groups.splice(0, 0, c),
                    (this._currentCopies += 1));
                }
                (this.elem.reloadShapes(), (o = !0));
              }
              a = 0;
              var l;
              for (r = 0; r <= this._groups.length - 1; r += 1) {
                if (
                  ((l = a < s),
                  (this._groups[r]._render = l),
                  this.changeGroupRender(this._groups[r].it, l),
                  !l)
                ) {
                  var u = this.elemsData[r].it,
                    d = u[u.length - 1];
                  d.transform.op.v === 0
                    ? (d.transform.op._mdf = !1)
                    : ((d.transform.op._mdf = !0), (d.transform.op.v = 0));
                }
                a += 1;
              }
              this._currentCopies = s;
              var f = this.o.v,
                p = f % 1,
                m = f > 0 ? Math.floor(f) : Math.ceil(f),
                h = this.pMatrix.props,
                g = this.rMatrix.props,
                _ = this.sMatrix.props;
              (this.pMatrix.reset(),
                this.rMatrix.reset(),
                this.sMatrix.reset(),
                this.tMatrix.reset(),
                this.matrix.reset());
              var v = 0;
              if (f > 0) {
                for (; v < m; )
                  (this.applyTransforms(
                    this.pMatrix,
                    this.rMatrix,
                    this.sMatrix,
                    this.tr,
                    1,
                    !1,
                  ),
                    (v += 1));
                p &&
                  (this.applyTransforms(
                    this.pMatrix,
                    this.rMatrix,
                    this.sMatrix,
                    this.tr,
                    p,
                    !1,
                  ),
                  (v += p));
              } else if (f < 0) {
                for (; v > m; )
                  (this.applyTransforms(
                    this.pMatrix,
                    this.rMatrix,
                    this.sMatrix,
                    this.tr,
                    1,
                    !0,
                  ),
                    --v);
                p &&
                  (this.applyTransforms(
                    this.pMatrix,
                    this.rMatrix,
                    this.sMatrix,
                    this.tr,
                    -p,
                    !0,
                  ),
                  (v -= p));
              }
              ((r = this.data.m === 1 ? 0 : this._currentCopies - 1),
                (i = this.data.m === 1 ? 1 : -1),
                (a = this._currentCopies));
              for (var y, b; a; ) {
                if (
                  ((t = this.elemsData[r].it),
                  (n = t[t.length - 1].transform.mProps.v.props),
                  (b = n.length),
                  (t[t.length - 1].transform.mProps._mdf = !0),
                  (t[t.length - 1].transform.op._mdf = !0),
                  (t[t.length - 1].transform.op.v =
                    this._currentCopies === 1
                      ? this.so.v
                      : this.so.v +
                        (this.eo.v - this.so.v) *
                          (r / (this._currentCopies - 1))),
                  v !== 0)
                ) {
                  for (
                    ((r !== 0 && i === 1) ||
                      (r !== this._currentCopies - 1 && i === -1)) &&
                      this.applyTransforms(
                        this.pMatrix,
                        this.rMatrix,
                        this.sMatrix,
                        this.tr,
                        1,
                        !1,
                      ),
                      this.matrix.transform(
                        g[0],
                        g[1],
                        g[2],
                        g[3],
                        g[4],
                        g[5],
                        g[6],
                        g[7],
                        g[8],
                        g[9],
                        g[10],
                        g[11],
                        g[12],
                        g[13],
                        g[14],
                        g[15],
                      ),
                      this.matrix.transform(
                        _[0],
                        _[1],
                        _[2],
                        _[3],
                        _[4],
                        _[5],
                        _[6],
                        _[7],
                        _[8],
                        _[9],
                        _[10],
                        _[11],
                        _[12],
                        _[13],
                        _[14],
                        _[15],
                      ),
                      this.matrix.transform(
                        h[0],
                        h[1],
                        h[2],
                        h[3],
                        h[4],
                        h[5],
                        h[6],
                        h[7],
                        h[8],
                        h[9],
                        h[10],
                        h[11],
                        h[12],
                        h[13],
                        h[14],
                        h[15],
                      ),
                      y = 0;
                    y < b;
                    y += 1
                  )
                    n[y] = this.matrix.props[y];
                  this.matrix.reset();
                } else
                  for (this.matrix.reset(), y = 0; y < b; y += 1)
                    n[y] = this.matrix.props[y];
                ((v += 1), --a, (r += i));
              }
            } else
              for (a = this._currentCopies, r = 0, i = 1; a; )
                ((t = this.elemsData[r].it),
                  (n = t[t.length - 1].transform.mProps.v.props),
                  (t[t.length - 1].transform.mProps._mdf = !1),
                  (t[t.length - 1].transform.op._mdf = !1),
                  --a,
                  (r += i));
            return o;
          }),
          (RepeaterModifier.prototype.addShape = function () {}));
        function RoundCornersModifier() {}
        (extendPrototype([ShapeModifier], RoundCornersModifier),
          (RoundCornersModifier.prototype.initModifierProperties = function (
            e,
            t,
          ) {
            ((this.getValue = this.processKeys),
              (this.rd = PropertyFactory.getProp(e, t.r, 0, null, this)),
              (this._isAnimated = !!this.rd.effectsSequence.length));
          }),
          (RoundCornersModifier.prototype.processPath = function (e, t) {
            var n = shapePool.newElement();
            n.c = e.c;
            var r,
              i = e._length,
              a,
              o,
              s,
              c,
              l,
              u,
              d = 0,
              f,
              p,
              m,
              h,
              g,
              _;
            for (r = 0; r < i; r += 1)
              ((a = e.v[r]),
                (s = e.o[r]),
                (o = e.i[r]),
                a[0] === s[0] && a[1] === s[1] && a[0] === o[0] && a[1] === o[1]
                  ? (r === 0 || r === i - 1) && !e.c
                    ? (n.setTripleAt(a[0], a[1], s[0], s[1], o[0], o[1], d),
                      (d += 1))
                    : ((c = r === 0 ? e.v[i - 1] : e.v[r - 1]),
                      (l = Math.sqrt((a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2)),
                      (u = l ? Math.min(l / 2, t) / l : 0),
                      (g = a[0] + (c[0] - a[0]) * u),
                      (f = g),
                      (_ = a[1] - (a[1] - c[1]) * u),
                      (p = _),
                      (m = f - (f - a[0]) * roundCorner),
                      (h = p - (p - a[1]) * roundCorner),
                      n.setTripleAt(f, p, m, h, g, _, d),
                      (d += 1),
                      (c = r === i - 1 ? e.v[0] : e.v[r + 1]),
                      (l = Math.sqrt((a[0] - c[0]) ** 2 + (a[1] - c[1]) ** 2)),
                      (u = l ? Math.min(l / 2, t) / l : 0),
                      (m = a[0] + (c[0] - a[0]) * u),
                      (f = m),
                      (h = a[1] + (c[1] - a[1]) * u),
                      (p = h),
                      (g = f - (f - a[0]) * roundCorner),
                      (_ = p - (p - a[1]) * roundCorner),
                      n.setTripleAt(f, p, m, h, g, _, d),
                      (d += 1))
                  : (n.setTripleAt(
                      e.v[r][0],
                      e.v[r][1],
                      e.o[r][0],
                      e.o[r][1],
                      e.i[r][0],
                      e.i[r][1],
                      d,
                    ),
                    (d += 1)));
            return n;
          }),
          (RoundCornersModifier.prototype.processShapes = function (e) {
            var t,
              n,
              r = this.shapes.length,
              i,
              a,
              o = this.rd.v;
            if (o !== 0) {
              var s, c;
              for (n = 0; n < r; n += 1) {
                if (
                  ((s = this.shapes[n]),
                  (c = s.localShapeCollection),
                  s.shape._mdf || this._mdf || e)
                )
                  for (
                    c.releaseShapes(),
                      s.shape._mdf = !0,
                      t = s.shape.paths.shapes,
                      a = s.shape.paths._length,
                      i = 0;
                    i < a;
                    i += 1
                  )
                    c.addShape(this.processPath(t[i], o));
                s.shape.paths = s.localShapeCollection;
              }
            }
            this.dynamicProperties.length || (this._mdf = !1);
          }));
        function floatEqual(e, t) {
          return Math.abs(e - t) * 1e5 <= Math.min(Math.abs(e), Math.abs(t));
        }
        function floatZero(e) {
          return Math.abs(e) <= 1e-5;
        }
        function lerp(e, t, n) {
          return e * (1 - n) + t * n;
        }
        function lerpPoint(e, t, n) {
          return [lerp(e[0], t[0], n), lerp(e[1], t[1], n)];
        }
        function quadRoots(e, t, n) {
          if (e === 0) return [];
          var r = t * t - 4 * e * n;
          if (r < 0) return [];
          var i = -t / (2 * e);
          if (r === 0) return [i];
          var a = Math.sqrt(r) / (2 * e);
          return [i - a, i + a];
        }
        function polynomialCoefficients(e, t, n, r) {
          return [
            -e + 3 * t - 3 * n + r,
            3 * e - 6 * t + 3 * n,
            -3 * e + 3 * t,
            e,
          ];
        }
        function singlePoint(e) {
          return new PolynomialBezier(e, e, e, e, !1);
        }
        function PolynomialBezier(e, t, n, r, i) {
          (i && pointEqual(e, t) && (t = lerpPoint(e, r, 1 / 3)),
            i && pointEqual(n, r) && (n = lerpPoint(e, r, 2 / 3)));
          var a = polynomialCoefficients(e[0], t[0], n[0], r[0]),
            o = polynomialCoefficients(e[1], t[1], n[1], r[1]);
          ((this.a = [a[0], o[0]]),
            (this.b = [a[1], o[1]]),
            (this.c = [a[2], o[2]]),
            (this.d = [a[3], o[3]]),
            (this.points = [e, t, n, r]));
        }
        ((PolynomialBezier.prototype.point = function (e) {
          return [
            ((this.a[0] * e + this.b[0]) * e + this.c[0]) * e + this.d[0],
            ((this.a[1] * e + this.b[1]) * e + this.c[1]) * e + this.d[1],
          ];
        }),
          (PolynomialBezier.prototype.derivative = function (e) {
            return [
              (3 * e * this.a[0] + 2 * this.b[0]) * e + this.c[0],
              (3 * e * this.a[1] + 2 * this.b[1]) * e + this.c[1],
            ];
          }),
          (PolynomialBezier.prototype.tangentAngle = function (e) {
            var t = this.derivative(e);
            return Math.atan2(t[1], t[0]);
          }),
          (PolynomialBezier.prototype.normalAngle = function (e) {
            var t = this.derivative(e);
            return Math.atan2(t[0], t[1]);
          }),
          (PolynomialBezier.prototype.inflectionPoints = function () {
            var e = this.a[1] * this.b[0] - this.a[0] * this.b[1];
            if (floatZero(e)) return [];
            var t =
                (-0.5 * (this.a[1] * this.c[0] - this.a[0] * this.c[1])) / e,
              n =
                t * t -
                ((1 / 3) * (this.b[1] * this.c[0] - this.b[0] * this.c[1])) / e;
            if (n < 0) return [];
            var r = Math.sqrt(n);
            return floatZero(r)
              ? r > 0 && r < 1
                ? [t]
                : []
              : [t - r, t + r].filter(function (e) {
                  return e > 0 && e < 1;
                });
          }),
          (PolynomialBezier.prototype.split = function (e) {
            if (e <= 0) return [singlePoint(this.points[0]), this];
            if (e >= 1)
              return [this, singlePoint(this.points[this.points.length - 1])];
            var t = lerpPoint(this.points[0], this.points[1], e),
              n = lerpPoint(this.points[1], this.points[2], e),
              r = lerpPoint(this.points[2], this.points[3], e),
              i = lerpPoint(t, n, e),
              a = lerpPoint(n, r, e),
              o = lerpPoint(i, a, e);
            return [
              new PolynomialBezier(this.points[0], t, i, o, !0),
              new PolynomialBezier(o, a, r, this.points[3], !0),
            ];
          }));
        function extrema(e, t) {
          var n = e.points[0][t],
            r = e.points[e.points.length - 1][t];
          if (n > r) {
            var i = r;
            ((r = n), (n = i));
          }
          for (
            var a = quadRoots(3 * e.a[t], 2 * e.b[t], e.c[t]), o = 0;
            o < a.length;
            o += 1
          )
            if (a[o] > 0 && a[o] < 1) {
              var s = e.point(a[o])[t];
              s < n ? (n = s) : s > r && (r = s);
            }
          return { min: n, max: r };
        }
        ((PolynomialBezier.prototype.bounds = function () {
          return { x: extrema(this, 0), y: extrema(this, 1) };
        }),
          (PolynomialBezier.prototype.boundingBox = function () {
            var e = this.bounds();
            return {
              left: e.x.min,
              right: e.x.max,
              top: e.y.min,
              bottom: e.y.max,
              width: e.x.max - e.x.min,
              height: e.y.max - e.y.min,
              cx: (e.x.max + e.x.min) / 2,
              cy: (e.y.max + e.y.min) / 2,
            };
          }));
        function intersectData(e, t, n) {
          var r = e.boundingBox();
          return {
            cx: r.cx,
            cy: r.cy,
            width: r.width,
            height: r.height,
            bez: e,
            t: (t + n) / 2,
            t1: t,
            t2: n,
          };
        }
        function splitData(e) {
          var t = e.bez.split(0.5);
          return [
            intersectData(t[0], e.t1, e.t),
            intersectData(t[1], e.t, e.t2),
          ];
        }
        function boxIntersect(e, t) {
          return (
            Math.abs(e.cx - t.cx) * 2 < e.width + t.width &&
            Math.abs(e.cy - t.cy) * 2 < e.height + t.height
          );
        }
        function intersectsImpl(e, t, n, r, i, a) {
          if (boxIntersect(e, t)) {
            if (
              n >= a ||
              (e.width <= r && e.height <= r && t.width <= r && t.height <= r)
            ) {
              i.push([e.t, t.t]);
              return;
            }
            var o = splitData(e),
              s = splitData(t);
            (intersectsImpl(o[0], s[0], n + 1, r, i, a),
              intersectsImpl(o[0], s[1], n + 1, r, i, a),
              intersectsImpl(o[1], s[0], n + 1, r, i, a),
              intersectsImpl(o[1], s[1], n + 1, r, i, a));
          }
        }
        ((PolynomialBezier.prototype.intersections = function (e, t, n) {
          (t === void 0 && (t = 2), n === void 0 && (n = 7));
          var r = [];
          return (
            intersectsImpl(
              intersectData(this, 0, 1),
              intersectData(e, 0, 1),
              0,
              t,
              r,
              n,
            ),
            r
          );
        }),
          (PolynomialBezier.shapeSegment = function (e, t) {
            var n = (t + 1) % e.length();
            return new PolynomialBezier(e.v[t], e.o[t], e.i[n], e.v[n], !0);
          }),
          (PolynomialBezier.shapeSegmentInverted = function (e, t) {
            var n = (t + 1) % e.length();
            return new PolynomialBezier(e.v[n], e.i[n], e.o[t], e.v[t], !0);
          }));
        function crossProduct(e, t) {
          return [
            e[1] * t[2] - e[2] * t[1],
            e[2] * t[0] - e[0] * t[2],
            e[0] * t[1] - e[1] * t[0],
          ];
        }
        function lineIntersection(e, t, n, r) {
          var i = [e[0], e[1], 1],
            a = [t[0], t[1], 1],
            o = [n[0], n[1], 1],
            s = [r[0], r[1], 1],
            c = crossProduct(crossProduct(i, a), crossProduct(o, s));
          return floatZero(c[2]) ? null : [c[0] / c[2], c[1] / c[2]];
        }
        function polarOffset(e, t, n) {
          return [e[0] + Math.cos(t) * n, e[1] - Math.sin(t) * n];
        }
        function pointDistance(e, t) {
          return Math.hypot(e[0] - t[0], e[1] - t[1]);
        }
        function pointEqual(e, t) {
          return floatEqual(e[0], t[0]) && floatEqual(e[1], t[1]);
        }
        function ZigZagModifier() {}
        (extendPrototype([ShapeModifier], ZigZagModifier),
          (ZigZagModifier.prototype.initModifierProperties = function (e, t) {
            ((this.getValue = this.processKeys),
              (this.amplitude = PropertyFactory.getProp(e, t.s, 0, null, this)),
              (this.frequency = PropertyFactory.getProp(e, t.r, 0, null, this)),
              (this.pointsType = PropertyFactory.getProp(
                e,
                t.pt,
                0,
                null,
                this,
              )),
              (this._isAnimated =
                this.amplitude.effectsSequence.length !== 0 ||
                this.frequency.effectsSequence.length !== 0 ||
                this.pointsType.effectsSequence.length !== 0));
          }));
        function setPoint(e, t, n, r, i, a, o) {
          var s = n - Math.PI / 2,
            c = n + Math.PI / 2,
            l = t[0] + Math.cos(n) * r * i,
            u = t[1] - Math.sin(n) * r * i;
          e.setTripleAt(
            l,
            u,
            l + Math.cos(s) * a,
            u - Math.sin(s) * a,
            l + Math.cos(c) * o,
            u - Math.sin(c) * o,
            e.length(),
          );
        }
        function getPerpendicularVector(e, t) {
          var n = [t[0] - e[0], t[1] - e[1]],
            r = -Math.PI * 0.5;
          return [
            Math.cos(r) * n[0] - Math.sin(r) * n[1],
            Math.sin(r) * n[0] + Math.cos(r) * n[1],
          ];
        }
        function getProjectingAngle(e, t) {
          var n = t === 0 ? e.length() - 1 : t - 1,
            r = (t + 1) % e.length(),
            i = e.v[n],
            a = e.v[r],
            o = getPerpendicularVector(i, a);
          return Math.atan2(0, 1) - Math.atan2(o[1], o[0]);
        }
        function zigZagCorner(e, t, n, r, i, a, o) {
          var s = getProjectingAngle(t, n),
            c = t.v[n % t._length],
            l = t.v[n === 0 ? t._length - 1 : n - 1],
            u = t.v[(n + 1) % t._length],
            d =
              a === 2 ? Math.sqrt((c[0] - l[0]) ** 2 + (c[1] - l[1]) ** 2) : 0,
            f =
              a === 2 ? Math.sqrt((c[0] - u[0]) ** 2 + (c[1] - u[1]) ** 2) : 0;
          setPoint(
            e,
            t.v[n % t._length],
            s,
            o,
            r,
            f / ((i + 1) * 2),
            d / ((i + 1) * 2),
            a,
          );
        }
        function zigZagSegment(e, t, n, r, i, a) {
          for (var o = 0; o < r; o += 1) {
            var s = (o + 1) / (r + 1),
              c =
                i === 2
                  ? Math.sqrt(
                      (t.points[3][0] - t.points[0][0]) ** 2 +
                        (t.points[3][1] - t.points[0][1]) ** 2,
                    )
                  : 0,
              l = t.normalAngle(s);
            (setPoint(
              e,
              t.point(s),
              l,
              a,
              n,
              c / ((r + 1) * 2),
              c / ((r + 1) * 2),
              i,
            ),
              (a = -a));
          }
          return a;
        }
        ((ZigZagModifier.prototype.processPath = function (e, t, n, r) {
          var i = e._length,
            a = shapePool.newElement();
          if (((a.c = e.c), e.c || --i, i === 0)) return a;
          var o = -1,
            s = PolynomialBezier.shapeSegment(e, 0);
          zigZagCorner(a, e, 0, t, n, r, o);
          for (var c = 0; c < i; c += 1)
            ((o = zigZagSegment(a, s, t, n, r, -o)),
              (s =
                c === i - 1 && !e.c
                  ? null
                  : PolynomialBezier.shapeSegment(e, (c + 1) % i)),
              zigZagCorner(a, e, c + 1, t, n, r, o));
          return a;
        }),
          (ZigZagModifier.prototype.processShapes = function (e) {
            var t,
              n,
              r = this.shapes.length,
              i,
              a,
              o = this.amplitude.v,
              s = Math.max(0, Math.round(this.frequency.v)),
              c = this.pointsType.v;
            if (o !== 0) {
              var l, u;
              for (n = 0; n < r; n += 1) {
                if (
                  ((l = this.shapes[n]),
                  (u = l.localShapeCollection),
                  l.shape._mdf || this._mdf || e)
                )
                  for (
                    u.releaseShapes(),
                      l.shape._mdf = !0,
                      t = l.shape.paths.shapes,
                      a = l.shape.paths._length,
                      i = 0;
                    i < a;
                    i += 1
                  )
                    u.addShape(this.processPath(t[i], o, s, c));
                l.shape.paths = l.localShapeCollection;
              }
            }
            this.dynamicProperties.length || (this._mdf = !1);
          }));
        function linearOffset(e, t, n) {
          var r = Math.atan2(t[0] - e[0], t[1] - e[1]);
          return [polarOffset(e, r, n), polarOffset(t, r, n)];
        }
        function offsetSegment(e, t) {
          var n,
            r,
            i,
            a,
            o,
            s,
            c = linearOffset(e.points[0], e.points[1], t);
          ((n = c[0]),
            (r = c[1]),
            (c = linearOffset(e.points[1], e.points[2], t)),
            (i = c[0]),
            (a = c[1]),
            (c = linearOffset(e.points[2], e.points[3], t)),
            (o = c[0]),
            (s = c[1]));
          var l = lineIntersection(n, r, i, a);
          l === null && (l = r);
          var u = lineIntersection(o, s, i, a);
          return (u === null && (u = o), new PolynomialBezier(n, l, u, s));
        }
        function joinLines(e, t, n, r, i) {
          var a = t.points[3],
            o = n.points[0];
          if (r === 3 || pointEqual(a, o)) return a;
          if (r === 2) {
            var s = -t.tangentAngle(1),
              c = -n.tangentAngle(0) + Math.PI,
              l = lineIntersection(
                a,
                polarOffset(a, s + Math.PI / 2, 100),
                o,
                polarOffset(o, s + Math.PI / 2, 100),
              ),
              u = l ? pointDistance(l, a) : pointDistance(a, o) / 2,
              d = polarOffset(a, s, 2 * u * roundCorner);
            return (
              e.setXYAt(d[0], d[1], `o`, e.length() - 1),
              (d = polarOffset(o, c, 2 * u * roundCorner)),
              e.setTripleAt(o[0], o[1], o[0], o[1], d[0], d[1], e.length()),
              o
            );
          }
          var f = lineIntersection(
            pointEqual(a, t.points[2]) ? t.points[0] : t.points[2],
            a,
            o,
            pointEqual(o, n.points[1]) ? n.points[3] : n.points[1],
          );
          return f && pointDistance(f, a) < i
            ? (e.setTripleAt(f[0], f[1], f[0], f[1], f[0], f[1], e.length()), f)
            : a;
        }
        function getIntersection(e, t) {
          var n = e.intersections(t);
          return (
            n.length && floatEqual(n[0][0], 1) && n.shift(),
            n.length ? n[0] : null
          );
        }
        function pruneSegmentIntersection(e, t) {
          var n = e.slice(),
            r = t.slice(),
            i = getIntersection(e[e.length - 1], t[0]);
          return (
            i &&
              ((n[e.length - 1] = e[e.length - 1].split(i[0])[0]),
              (r[0] = t[0].split(i[1])[1])),
            e.length > 1 &&
            t.length > 1 &&
            ((i = getIntersection(e[0], t[t.length - 1])), i)
              ? [[e[0].split(i[0])[0]], [t[t.length - 1].split(i[1])[1]]]
              : [n, r]
          );
        }
        function pruneIntersections(e) {
          for (var t, n = 1; n < e.length; n += 1)
            ((t = pruneSegmentIntersection(e[n - 1], e[n])),
              (e[n - 1] = t[0]),
              (e[n] = t[1]));
          return (
            e.length > 1 &&
              ((t = pruneSegmentIntersection(e[e.length - 1], e[0])),
              (e[e.length - 1] = t[0]),
              (e[0] = t[1])),
            e
          );
        }
        function offsetSegmentSplit(e, t) {
          var n = e.inflectionPoints(),
            r,
            i,
            a,
            o;
          if (n.length === 0) return [offsetSegment(e, t)];
          if (n.length === 1 || floatEqual(n[1], 1))
            return (
              (a = e.split(n[0])),
              (r = a[0]),
              (i = a[1]),
              [offsetSegment(r, t), offsetSegment(i, t)]
            );
          ((a = e.split(n[0])), (r = a[0]));
          var s = (n[1] - n[0]) / (1 - n[0]);
          return (
            (a = a[1].split(s)),
            (o = a[0]),
            (i = a[1]),
            [offsetSegment(r, t), offsetSegment(o, t), offsetSegment(i, t)]
          );
        }
        function OffsetPathModifier() {}
        (extendPrototype([ShapeModifier], OffsetPathModifier),
          (OffsetPathModifier.prototype.initModifierProperties = function (
            e,
            t,
          ) {
            ((this.getValue = this.processKeys),
              (this.amount = PropertyFactory.getProp(e, t.a, 0, null, this)),
              (this.miterLimit = PropertyFactory.getProp(
                e,
                t.ml,
                0,
                null,
                this,
              )),
              (this.lineJoin = t.lj),
              (this._isAnimated = this.amount.effectsSequence.length !== 0));
          }),
          (OffsetPathModifier.prototype.processPath = function (e, t, n, r) {
            var i = shapePool.newElement();
            i.c = e.c;
            var a = e.length();
            e.c || --a;
            var o,
              s,
              c,
              l = [];
            for (o = 0; o < a; o += 1)
              ((c = PolynomialBezier.shapeSegment(e, o)),
                l.push(offsetSegmentSplit(c, t)));
            if (!e.c)
              for (o = a - 1; o >= 0; --o)
                ((c = PolynomialBezier.shapeSegmentInverted(e, o)),
                  l.push(offsetSegmentSplit(c, t)));
            l = pruneIntersections(l);
            var u = null,
              d = null;
            for (o = 0; o < l.length; o += 1) {
              var f = l[o];
              for (
                d && (u = joinLines(i, d, f[0], n, r)),
                  d = f[f.length - 1],
                  s = 0;
                s < f.length;
                s += 1
              )
                ((c = f[s]),
                  u && pointEqual(c.points[0], u)
                    ? i.setXYAt(
                        c.points[1][0],
                        c.points[1][1],
                        `o`,
                        i.length() - 1,
                      )
                    : i.setTripleAt(
                        c.points[0][0],
                        c.points[0][1],
                        c.points[1][0],
                        c.points[1][1],
                        c.points[0][0],
                        c.points[0][1],
                        i.length(),
                      ),
                  i.setTripleAt(
                    c.points[3][0],
                    c.points[3][1],
                    c.points[3][0],
                    c.points[3][1],
                    c.points[2][0],
                    c.points[2][1],
                    i.length(),
                  ),
                  (u = c.points[3]));
            }
            return (l.length && joinLines(i, d, l[0][0], n, r), i);
          }),
          (OffsetPathModifier.prototype.processShapes = function (e) {
            var t,
              n,
              r = this.shapes.length,
              i,
              a,
              o = this.amount.v,
              s = this.miterLimit.v,
              c = this.lineJoin;
            if (o !== 0) {
              var l, u;
              for (n = 0; n < r; n += 1) {
                if (
                  ((l = this.shapes[n]),
                  (u = l.localShapeCollection),
                  l.shape._mdf || this._mdf || e)
                )
                  for (
                    u.releaseShapes(),
                      l.shape._mdf = !0,
                      t = l.shape.paths.shapes,
                      a = l.shape.paths._length,
                      i = 0;
                    i < a;
                    i += 1
                  )
                    u.addShape(this.processPath(t[i], o, c, s));
                l.shape.paths = l.localShapeCollection;
              }
            }
            this.dynamicProperties.length || (this._mdf = !1);
          }));
        function getFontProperties(e) {
          for (
            var t = e.fStyle ? e.fStyle.split(` `) : [],
              n = `normal`,
              r = `normal`,
              i = t.length,
              a,
              o = 0;
            o < i;
            o += 1
          )
            switch (((a = t[o].toLowerCase()), a)) {
              case `italic`:
                r = `italic`;
                break;
              case `bold`:
                n = `700`;
                break;
              case `black`:
                n = `900`;
                break;
              case `medium`:
                n = `500`;
                break;
              case `regular`:
              case `normal`:
                n = `400`;
                break;
              case `light`:
              case `thin`:
                n = `200`;
            }
          return { style: r, weight: e.fWeight || n };
        }
        var FontManager = (function () {
          var e = 5e3,
            t = { w: 0, size: 0, shapes: [], data: { shapes: [] } },
            n = [];
          n = n.concat([
            2304, 2305, 2306, 2307, 2362, 2363, 2364, 2364, 2366, 2367, 2368,
            2369, 2370, 2371, 2372, 2373, 2374, 2375, 2376, 2377, 2378, 2379,
            2380, 2381, 2382, 2383, 2387, 2388, 2389, 2390, 2391, 2402, 2403,
          ]);
          var r = 127988,
            i = 917631,
            a = 917601,
            o = 917626,
            s = 65039,
            c = 8205,
            l = 127462,
            u = 127487,
            d = [`d83cdffb`, `d83cdffc`, `d83cdffd`, `d83cdffe`, `d83cdfff`];
          function f(e) {
            var t = e.split(`,`),
              n,
              r = t.length,
              i = [];
            for (n = 0; n < r; n += 1)
              t[n] !== `sans-serif` && t[n] !== `monospace` && i.push(t[n]);
            return i.join(`,`);
          }
          function p(e, t) {
            var n = createTag(`span`);
            (n.setAttribute(`aria-hidden`, !0), (n.style.fontFamily = t));
            var r = createTag(`span`);
            ((r.innerText = `giItT1WQy@!-/#`),
              (n.style.position = `absolute`),
              (n.style.left = `-10000px`),
              (n.style.top = `-10000px`),
              (n.style.fontSize = `300px`),
              (n.style.fontVariant = `normal`),
              (n.style.fontStyle = `normal`),
              (n.style.fontWeight = `normal`),
              (n.style.letterSpacing = `0`),
              n.appendChild(r),
              document.body.appendChild(n));
            var i = r.offsetWidth;
            return (
              (r.style.fontFamily = f(e) + `, ` + t),
              { node: r, w: i, parent: n }
            );
          }
          function m() {
            var e,
              t = this.fonts.length,
              n,
              r,
              i = t;
            for (e = 0; e < t; e += 1)
              this.fonts[e].loaded
                ? --i
                : this.fonts[e].fOrigin === `n` || this.fonts[e].origin === 0
                  ? (this.fonts[e].loaded = !0)
                  : ((n = this.fonts[e].monoCase.node),
                    (r = this.fonts[e].monoCase.w),
                    n.offsetWidth === r
                      ? ((n = this.fonts[e].sansCase.node),
                        (r = this.fonts[e].sansCase.w),
                        n.offsetWidth !== r &&
                          (--i, (this.fonts[e].loaded = !0)))
                      : (--i, (this.fonts[e].loaded = !0)),
                    this.fonts[e].loaded &&
                      (this.fonts[e].sansCase.parent.parentNode.removeChild(
                        this.fonts[e].sansCase.parent,
                      ),
                      this.fonts[e].monoCase.parent.parentNode.removeChild(
                        this.fonts[e].monoCase.parent,
                      )));
            i !== 0 && Date.now() - this.initTime < 5e3
              ? setTimeout(this.checkLoadedFontsBinded, 20)
              : setTimeout(this.setIsLoadedBinded, 10);
          }
          function h(e, t) {
            var n = document.body && t ? `svg` : `canvas`,
              r,
              i = getFontProperties(e);
            if (n === `svg`) {
              var a = createNS(`text`);
              ((a.style.fontSize = `100px`),
                a.setAttribute(`font-family`, e.fFamily),
                a.setAttribute(`font-style`, i.style),
                a.setAttribute(`font-weight`, i.weight),
                (a.textContent = `1`),
                e.fClass
                  ? ((a.style.fontFamily = `inherit`),
                    a.setAttribute(`class`, e.fClass))
                  : (a.style.fontFamily = e.fFamily),
                t.appendChild(a),
                (r = a));
            } else {
              var o = new OffscreenCanvas(500, 500).getContext(`2d`);
              ((o.font = i.style + ` ` + i.weight + ` 100px ` + e.fFamily),
                (r = o));
            }
            function s(e) {
              return n === `svg`
                ? ((r.textContent = e), r.getComputedTextLength())
                : r.measureText(e).width;
            }
            return { measureText: s };
          }
          function g(e, t) {
            if (!e) {
              this.isLoaded = !0;
              return;
            }
            if (this.chars) {
              ((this.isLoaded = !0), (this.fonts = e.list));
              return;
            }
            if (!document.body) {
              ((this.isLoaded = !0),
                e.list.forEach(function (e) {
                  ((e.helper = h(e)), (e.cache = {}));
                }),
                (this.fonts = e.list));
              return;
            }
            var n = e.list,
              r,
              i = n.length,
              a = i;
            for (r = 0; r < i; r += 1) {
              var o = !0,
                s,
                c;
              if (
                ((n[r].loaded = !1),
                (n[r].monoCase = p(n[r].fFamily, `monospace`)),
                (n[r].sansCase = p(n[r].fFamily, `sans-serif`)),
                !n[r].fPath)
              )
                ((n[r].loaded = !0), --a);
              else if (n[r].fOrigin === `p` || n[r].origin === 3) {
                if (
                  ((s = document.querySelectorAll(
                    `style[f-forigin="p"][f-family="` +
                      n[r].fFamily +
                      `"], style[f-origin="3"][f-family="` +
                      n[r].fFamily +
                      `"]`,
                  )),
                  s.length > 0 && (o = !1),
                  o)
                ) {
                  var l = createTag(`style`);
                  (l.setAttribute(`f-forigin`, n[r].fOrigin),
                    l.setAttribute(`f-origin`, n[r].origin),
                    l.setAttribute(`f-family`, n[r].fFamily),
                    (l.type = `text/css`),
                    (l.innerText =
                      `@font-face {font-family: ` +
                      n[r].fFamily +
                      `; font-style: normal; src: url('` +
                      n[r].fPath +
                      `');}`),
                    t.appendChild(l));
                }
              } else if (n[r].fOrigin === `g` || n[r].origin === 1) {
                for (
                  s = document.querySelectorAll(
                    `link[f-forigin="g"], link[f-origin="1"]`,
                  ),
                    c = 0;
                  c < s.length;
                  c += 1
                )
                  s[c].href.indexOf(n[r].fPath) !== -1 && (o = !1);
                if (o) {
                  var u = createTag(`link`);
                  (u.setAttribute(`f-forigin`, n[r].fOrigin),
                    u.setAttribute(`f-origin`, n[r].origin),
                    (u.type = `text/css`),
                    (u.rel = `stylesheet`),
                    (u.href = n[r].fPath),
                    document.body.appendChild(u));
                }
              } else if (n[r].fOrigin === `t` || n[r].origin === 2) {
                for (
                  s = document.querySelectorAll(
                    `script[f-forigin="t"], script[f-origin="2"]`,
                  ),
                    c = 0;
                  c < s.length;
                  c += 1
                )
                  n[r].fPath === s[c].src && (o = !1);
                if (o) {
                  var d = createTag(`link`);
                  (d.setAttribute(`f-forigin`, n[r].fOrigin),
                    d.setAttribute(`f-origin`, n[r].origin),
                    d.setAttribute(`rel`, `stylesheet`),
                    d.setAttribute(`href`, n[r].fPath),
                    t.appendChild(d));
                }
              }
              ((n[r].helper = h(n[r], t)),
                (n[r].cache = {}),
                this.fonts.push(n[r]));
            }
            a === 0
              ? (this.isLoaded = !0)
              : setTimeout(this.checkLoadedFonts.bind(this), 100);
          }
          function _(e) {
            if (e) {
              this.chars ||= [];
              var t,
                n = e.length,
                r,
                i = this.chars.length,
                a;
              for (t = 0; t < n; t += 1) {
                for (r = 0, a = !1; r < i; )
                  (this.chars[r].style === e[t].style &&
                    this.chars[r].fFamily === e[t].fFamily &&
                    this.chars[r].ch === e[t].ch &&
                    (a = !0),
                    (r += 1));
                a || (this.chars.push(e[t]), (i += 1));
              }
            }
          }
          function v(e, n, r) {
            for (var i = 0, a = this.chars.length; i < a; ) {
              if (
                this.chars[i].ch === e &&
                this.chars[i].style === n &&
                this.chars[i].fFamily === r
              )
                return this.chars[i];
              i += 1;
            }
            return (
              ((typeof e == `string` && e.charCodeAt(0) !== 13) || !e) &&
                console &&
                console.warn &&
                !this._warned &&
                ((this._warned = !0),
                console.warn(
                  `Missing character from exported characters list: `,
                  e,
                  n,
                  r,
                )),
              t
            );
          }
          function y(e, t, n) {
            var r = this.getFontByName(t),
              i = e;
            if (!r.cache[i]) {
              var a = r.helper;
              if (e === ` `) {
                var o = a.measureText(`|` + e + `|`),
                  s = a.measureText(`||`);
                r.cache[i] = (o - s) / 100;
              } else r.cache[i] = a.measureText(e) / 100;
            }
            return r.cache[i] * n;
          }
          function b(e) {
            for (var t = 0, n = this.fonts.length; t < n; ) {
              if (this.fonts[t].fName === e) return this.fonts[t];
              t += 1;
            }
            return this.fonts[0];
          }
          function x(e) {
            var t = 0,
              n = e.charCodeAt(0);
            if (n >= 55296 && n <= 56319) {
              var r = e.charCodeAt(1);
              r >= 56320 &&
                r <= 57343 &&
                (t = (n - 55296) * 1024 + r - 56320 + 65536);
            }
            return t;
          }
          function S(e, t) {
            var n = e.toString(16) + t.toString(16);
            return d.indexOf(n) !== -1;
          }
          function C(e) {
            return e === c;
          }
          function w(e) {
            return e === s;
          }
          function T(e) {
            var t = x(e);
            return t >= l && t <= u;
          }
          function E(e) {
            return T(e.substr(0, 2)) && T(e.substr(2, 2));
          }
          function D(e) {
            return n.indexOf(e) !== -1;
          }
          function O(e, t) {
            var n = x(e.substr(t, 2));
            if (n !== r) return !1;
            var s = 0;
            for (t += 2; s < 5; ) {
              if (((n = x(e.substr(t, 2))), n < a || n > o)) return !1;
              ((s += 1), (t += 2));
            }
            return x(e.substr(t, 2)) === i;
          }
          function k() {
            this.isLoaded = !0;
          }
          var A = function () {
            ((this.fonts = []),
              (this.chars = null),
              (this.typekitLoaded = 0),
              (this.isLoaded = !1),
              (this._warned = !1),
              (this.initTime = Date.now()),
              (this.setIsLoadedBinded = this.setIsLoaded.bind(this)),
              (this.checkLoadedFontsBinded = this.checkLoadedFonts.bind(this)));
          };
          return (
            (A.isModifier = S),
            (A.isZeroWidthJoiner = C),
            (A.isFlagEmoji = E),
            (A.isRegionalCode = T),
            (A.isCombinedCharacter = D),
            (A.isRegionalFlag = O),
            (A.isVariationSelector = w),
            (A.BLACK_FLAG_CODE_POINT = r),
            (A.prototype = {
              addChars: _,
              addFonts: g,
              getCharData: v,
              getFontByName: b,
              measureText: y,
              checkLoadedFonts: m,
              setIsLoaded: k,
            }),
            A
          );
        })();
        function SlotManager(e) {
          this.animationData = e;
        }
        SlotManager.prototype.getProp = function (e) {
          return this.animationData.slots && this.animationData.slots[e.sid]
            ? Object.assign(e, this.animationData.slots[e.sid].p)
            : e;
        };
        function slotFactory(e) {
          return new SlotManager(e);
        }
        function RenderableElement() {}
        RenderableElement.prototype = {
          initRenderable: function () {
            ((this.isInRange = !1),
              (this.hidden = !1),
              (this.isTransparent = !1),
              (this.renderableComponents = []));
          },
          addRenderableComponent: function (e) {
            this.renderableComponents.indexOf(e) === -1 &&
              this.renderableComponents.push(e);
          },
          removeRenderableComponent: function (e) {
            this.renderableComponents.indexOf(e) !== -1 &&
              this.renderableComponents.splice(
                this.renderableComponents.indexOf(e),
                1,
              );
          },
          prepareRenderableFrame: function (e) {
            this.checkLayerLimits(e);
          },
          checkTransparency: function () {
            this.finalTransform.mProp.o.v <= 0
              ? !this.isTransparent &&
                this.globalData.renderConfig.hideOnTransparent &&
                ((this.isTransparent = !0), this.hide())
              : this.isTransparent && ((this.isTransparent = !1), this.show());
          },
          checkLayerLimits: function (e) {
            this.data.ip - this.data.st <= e && this.data.op - this.data.st > e
              ? this.isInRange !== !0 &&
                ((this.globalData._mdf = !0),
                (this._mdf = !0),
                (this.isInRange = !0),
                this.show())
              : this.isInRange !== !1 &&
                ((this.globalData._mdf = !0),
                (this.isInRange = !1),
                this.hide());
          },
          renderRenderable: function () {
            var e,
              t = this.renderableComponents.length;
            for (e = 0; e < t; e += 1)
              this.renderableComponents[e].renderFrame(this._isFirstFrame);
          },
          sourceRectAtTime: function () {
            return { top: 0, left: 0, width: 100, height: 100 };
          },
          getLayerSize: function () {
            return this.data.ty === 5
              ? { w: this.data.textData.width, h: this.data.textData.height }
              : { w: this.data.width, h: this.data.height };
          },
        };
        var getBlendMode = (function () {
          var e = {
            0: `source-over`,
            1: `multiply`,
            2: `screen`,
            3: `overlay`,
            4: `darken`,
            5: `lighten`,
            6: `color-dodge`,
            7: `color-burn`,
            8: `hard-light`,
            9: `soft-light`,
            10: `difference`,
            11: `exclusion`,
            12: `hue`,
            13: `saturation`,
            14: `color`,
            15: `luminosity`,
          };
          return function (t) {
            return e[t] || ``;
          };
        })();
        function SliderEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 0, 0, n);
        }
        function AngleEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 0, 0, n);
        }
        function ColorEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 1, 0, n);
        }
        function PointEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 1, 0, n);
        }
        function LayerIndexEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 0, 0, n);
        }
        function MaskIndexEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 0, 0, n);
        }
        function CheckboxEffect(e, t, n) {
          this.p = PropertyFactory.getProp(t, e.v, 0, 0, n);
        }
        function NoValueEffect() {
          this.p = {};
        }
        function EffectsManager(e, t) {
          var n = e.ef || [];
          this.effectElements = [];
          var r,
            i = n.length,
            a;
          for (r = 0; r < i; r += 1)
            ((a = new GroupEffect(n[r], t)), this.effectElements.push(a));
        }
        function GroupEffect(e, t) {
          this.init(e, t);
        }
        (extendPrototype([DynamicPropertyContainer], GroupEffect),
          (GroupEffect.prototype.getValue =
            GroupEffect.prototype.iterateDynamicProperties),
          (GroupEffect.prototype.init = function (e, t) {
            ((this.data = e),
              (this.effectElements = []),
              this.initDynamicPropertyContainer(t));
            var n,
              r = this.data.ef.length,
              i,
              a = this.data.ef;
            for (n = 0; n < r; n += 1) {
              switch (((i = null), a[n].ty)) {
                case 0:
                  i = new SliderEffect(a[n], t, this);
                  break;
                case 1:
                  i = new AngleEffect(a[n], t, this);
                  break;
                case 2:
                  i = new ColorEffect(a[n], t, this);
                  break;
                case 3:
                  i = new PointEffect(a[n], t, this);
                  break;
                case 4:
                case 7:
                  i = new CheckboxEffect(a[n], t, this);
                  break;
                case 10:
                  i = new LayerIndexEffect(a[n], t, this);
                  break;
                case 11:
                  i = new MaskIndexEffect(a[n], t, this);
                  break;
                case 5:
                  i = new EffectsManager(a[n], t, this);
                  break;
                default:
                  i = new NoValueEffect(a[n], t, this);
              }
              i && this.effectElements.push(i);
            }
          }));
        function BaseElement() {}
        BaseElement.prototype = {
          checkMasks: function () {
            if (!this.data.hasMask) return !1;
            for (var e = 0, t = this.data.masksProperties.length; e < t; ) {
              if (
                this.data.masksProperties[e].mode !== `n` &&
                this.data.masksProperties[e].cl !== !1
              )
                return !0;
              e += 1;
            }
            return !1;
          },
          initExpressions: function () {
            var e = getExpressionInterfaces();
            if (e) {
              var t = e(`layer`),
                n = e(`effects`),
                r = e(`shape`),
                i = e(`text`),
                a = e(`comp`);
              ((this.layerInterface = t(this)),
                this.data.hasMask &&
                  this.maskManager &&
                  this.layerInterface.registerMaskInterface(this.maskManager));
              var o = n.createEffectsInterface(this, this.layerInterface);
              (this.layerInterface.registerEffectsInterface(o),
                this.data.ty === 0 || this.data.xt
                  ? (this.compInterface = a(this))
                  : this.data.ty === 4
                    ? ((this.layerInterface.shapeInterface = r(
                        this.shapesData,
                        this.itemsData,
                        this.layerInterface,
                      )),
                      (this.layerInterface.content =
                        this.layerInterface.shapeInterface))
                    : this.data.ty === 5 &&
                      ((this.layerInterface.textInterface = i(this)),
                      (this.layerInterface.text =
                        this.layerInterface.textInterface)));
            }
          },
          setBlendMode: function () {
            var e = getBlendMode(this.data.bm),
              t = this.baseElement || this.layerElement;
            t.style[`mix-blend-mode`] = e;
          },
          initBaseData: function (e, t, n) {
            ((this.globalData = t),
              (this.comp = n),
              (this.data = e),
              (this.layerId = createElementID()),
              this.data.sr || (this.data.sr = 1),
              (this.effectsManager = new EffectsManager(
                this.data,
                this,
                this.dynamicProperties,
              )));
          },
          getType: function () {
            return this.type;
          },
          sourceRectAtTime: function () {},
        };
        function FrameElement() {}
        FrameElement.prototype = {
          initFrame: function () {
            ((this._isFirstFrame = !1),
              (this.dynamicProperties = []),
              (this._mdf = !1));
          },
          prepareProperties: function (e, t) {
            var n,
              r = this.dynamicProperties.length;
            for (n = 0; n < r; n += 1)
              (t ||
                (this._isParent &&
                  this.dynamicProperties[n].propType === `transform`)) &&
                (this.dynamicProperties[n].getValue(),
                this.dynamicProperties[n]._mdf &&
                  ((this.globalData._mdf = !0), (this._mdf = !0)));
          },
          addDynamicProperty: function (e) {
            this.dynamicProperties.indexOf(e) === -1 &&
              this.dynamicProperties.push(e);
          },
        };
        function FootageElement(e, t, n) {
          (this.initFrame(),
            this.initRenderable(),
            (this.assetData = t.getAssetData(e.refId)),
            (this.footageData = t.imageLoader.getAsset(this.assetData)),
            this.initBaseData(e, t, n));
        }
        ((FootageElement.prototype.prepareFrame = function () {}),
          extendPrototype(
            [RenderableElement, BaseElement, FrameElement],
            FootageElement,
          ),
          (FootageElement.prototype.getBaseElement = function () {
            return null;
          }),
          (FootageElement.prototype.renderFrame = function () {}),
          (FootageElement.prototype.destroy = function () {}),
          (FootageElement.prototype.initExpressions = function () {
            var e = getExpressionInterfaces();
            if (e) {
              var t = e(`footage`);
              this.layerInterface = t(this);
            }
          }),
          (FootageElement.prototype.getFootageData = function () {
            return this.footageData;
          }));
        function AudioElement(e, t, n) {
          (this.initFrame(),
            this.initRenderable(),
            (this.assetData = t.getAssetData(e.refId)),
            this.initBaseData(e, t, n),
            (this._isPlaying = !1),
            (this._canPlay = !1));
          var r = this.globalData.getAssetsPath(this.assetData);
          ((this.audio = this.globalData.audioController.createAudio(r)),
            (this._currentTime = 0),
            this.globalData.audioController.addAudio(this),
            (this._volumeMultiplier = 1),
            (this._volume = 1),
            (this._previousVolume = null),
            (this.tm = e.tm
              ? PropertyFactory.getProp(this, e.tm, 0, t.frameRate, this)
              : { _placeholder: !0 }),
            (this.lv = PropertyFactory.getProp(
              this,
              e.au && e.au.lv ? e.au.lv : { k: [100] },
              1,
              0.01,
              this,
            )));
        }
        ((AudioElement.prototype.prepareFrame = function (e) {
          if (
            (this.prepareRenderableFrame(e, !0),
            this.prepareProperties(e, !0),
            this.tm._placeholder)
          )
            this._currentTime = e / this.data.sr;
          else {
            var t = this.tm.v;
            this._currentTime = t;
          }
          this._volume = this.lv.v[0];
          var n = this._volume * this._volumeMultiplier;
          this._previousVolume !== n &&
            ((this._previousVolume = n), this.audio.volume(n));
        }),
          extendPrototype(
            [RenderableElement, BaseElement, FrameElement],
            AudioElement,
          ),
          (AudioElement.prototype.renderFrame = function () {
            this.isInRange &&
              this._canPlay &&
              (this._isPlaying
                ? (!this.audio.playing() ||
                    Math.abs(
                      this._currentTime / this.globalData.frameRate -
                        this.audio.seek(),
                    ) > 0.1) &&
                  this.audio.seek(this._currentTime / this.globalData.frameRate)
                : (this.audio.play(),
                  this.audio.seek(
                    this._currentTime / this.globalData.frameRate,
                  ),
                  (this._isPlaying = !0)));
          }),
          (AudioElement.prototype.show = function () {}),
          (AudioElement.prototype.hide = function () {
            (this.audio.pause(), (this._isPlaying = !1));
          }),
          (AudioElement.prototype.pause = function () {
            (this.audio.pause(), (this._isPlaying = !1), (this._canPlay = !1));
          }),
          (AudioElement.prototype.resume = function () {
            this._canPlay = !0;
          }),
          (AudioElement.prototype.setRate = function (e) {
            this.audio.rate(e);
          }),
          (AudioElement.prototype.volume = function (e) {
            ((this._volumeMultiplier = e),
              (this._previousVolume = e * this._volume),
              this.audio.volume(this._previousVolume));
          }),
          (AudioElement.prototype.getBaseElement = function () {
            return null;
          }),
          (AudioElement.prototype.destroy = function () {}),
          (AudioElement.prototype.sourceRectAtTime = function () {}),
          (AudioElement.prototype.initExpressions = function () {}));
        function BaseRenderer() {}
        ((BaseRenderer.prototype.checkLayers = function (e) {
          var t,
            n = this.layers.length,
            r;
          for (this.completeLayers = !0, t = n - 1; t >= 0; --t)
            (this.elements[t] ||
              ((r = this.layers[t]),
              r.ip - r.st <= e - this.layers[t].st &&
                r.op - r.st > e - this.layers[t].st &&
                this.buildItem(t)),
              (this.completeLayers = this.elements[t]
                ? this.completeLayers
                : !1));
          this.checkPendingElements();
        }),
          (BaseRenderer.prototype.createItem = function (e) {
            switch (e.ty) {
              case 2:
                return this.createImage(e);
              case 0:
                return this.createComp(e);
              case 1:
                return this.createSolid(e);
              case 3:
                return this.createNull(e);
              case 4:
                return this.createShape(e);
              case 5:
                return this.createText(e);
              case 6:
                return this.createAudio(e);
              case 13:
                return this.createCamera(e);
              case 15:
                return this.createFootage(e);
              default:
                return this.createNull(e);
            }
          }),
          (BaseRenderer.prototype.createCamera = function () {
            throw Error(`You're using a 3d camera. Try the html renderer.`);
          }),
          (BaseRenderer.prototype.createAudio = function (e) {
            return new AudioElement(e, this.globalData, this);
          }),
          (BaseRenderer.prototype.createFootage = function (e) {
            return new FootageElement(e, this.globalData, this);
          }),
          (BaseRenderer.prototype.buildAllItems = function () {
            var e,
              t = this.layers.length;
            for (e = 0; e < t; e += 1) this.buildItem(e);
            this.checkPendingElements();
          }),
          (BaseRenderer.prototype.includeLayers = function (e) {
            this.completeLayers = !1;
            var t,
              n = e.length,
              r,
              i = this.layers.length;
            for (t = 0; t < n; t += 1)
              for (r = 0; r < i; ) {
                if (this.layers[r].id === e[t].id) {
                  this.layers[r] = e[t];
                  break;
                }
                r += 1;
              }
          }),
          (BaseRenderer.prototype.setProjectInterface = function (e) {
            this.globalData.projectInterface = e;
          }),
          (BaseRenderer.prototype.initItems = function () {
            this.globalData.progressiveLoad || this.buildAllItems();
          }),
          (BaseRenderer.prototype.buildElementParenting = function (e, t, n) {
            for (
              var r = this.elements, i = this.layers, a = 0, o = i.length;
              a < o;

            )
              (i[a].ind == t &&
                (!r[a] || r[a] === !0
                  ? (this.buildItem(a), this.addPendingElement(e))
                  : (n.push(r[a]),
                    r[a].setAsParent(),
                    i[a].parent === void 0
                      ? e.setHierarchy(n)
                      : this.buildElementParenting(e, i[a].parent, n))),
                (a += 1));
          }),
          (BaseRenderer.prototype.addPendingElement = function (e) {
            this.pendingElements.push(e);
          }),
          (BaseRenderer.prototype.searchExtraCompositions = function (e) {
            var t,
              n = e.length;
            for (t = 0; t < n; t += 1)
              if (e[t].xt) {
                var r = this.createComp(e[t]);
                (r.initExpressions(),
                  this.globalData.projectInterface.registerComposition(r));
              }
          }),
          (BaseRenderer.prototype.getElementById = function (e) {
            var t,
              n = this.elements.length;
            for (t = 0; t < n; t += 1)
              if (this.elements[t].data.ind === e) return this.elements[t];
            return null;
          }),
          (BaseRenderer.prototype.getElementByPath = function (e) {
            var t = e.shift(),
              n;
            if (typeof t == `number`) n = this.elements[t];
            else {
              var r,
                i = this.elements.length;
              for (r = 0; r < i; r += 1)
                if (this.elements[r].data.nm === t) {
                  n = this.elements[r];
                  break;
                }
            }
            return e.length === 0 ? n : n.getElementByPath(e);
          }),
          (BaseRenderer.prototype.setupGlobalData = function (e, t) {
            ((this.globalData.fontManager = new FontManager()),
              (this.globalData.slotManager = slotFactory(e)),
              this.globalData.fontManager.addChars(e.chars),
              this.globalData.fontManager.addFonts(e.fonts, t),
              (this.globalData.getAssetData =
                this.animationItem.getAssetData.bind(this.animationItem)),
              (this.globalData.getAssetsPath =
                this.animationItem.getAssetsPath.bind(this.animationItem)),
              (this.globalData.imageLoader = this.animationItem.imagePreloader),
              (this.globalData.audioController =
                this.animationItem.audioController),
              (this.globalData.frameId = 0),
              (this.globalData.frameRate = e.fr),
              (this.globalData.nm = e.nm),
              (this.globalData.compSize = { w: e.w, h: e.h }));
          }));
        var effectTypes = { TRANSFORM_EFFECT: `transformEFfect` };
        function TransformElement() {}
        TransformElement.prototype = {
          initTransform: function () {
            var e = new Matrix();
            ((this.finalTransform = {
              mProp: this.data.ks
                ? TransformPropertyFactory.getTransformProperty(
                    this,
                    this.data.ks,
                    this,
                  )
                : { o: 0 },
              _matMdf: !1,
              _localMatMdf: !1,
              _opMdf: !1,
              mat: e,
              localMat: e,
              localOpacity: 1,
            }),
              this.data.ao && (this.finalTransform.mProp.autoOriented = !0),
              this.data.ty);
          },
          renderTransform: function () {
            if (
              ((this.finalTransform._opMdf =
                this.finalTransform.mProp.o._mdf || this._isFirstFrame),
              (this.finalTransform._matMdf =
                this.finalTransform.mProp._mdf || this._isFirstFrame),
              this.hierarchy)
            ) {
              var e,
                t = this.finalTransform.mat,
                n = 0,
                r = this.hierarchy.length;
              if (!this.finalTransform._matMdf)
                for (; n < r; ) {
                  if (this.hierarchy[n].finalTransform.mProp._mdf) {
                    this.finalTransform._matMdf = !0;
                    break;
                  }
                  n += 1;
                }
              if (this.finalTransform._matMdf)
                for (
                  e = this.finalTransform.mProp.v.props,
                    t.cloneFromProps(e),
                    n = 0;
                  n < r;
                  n += 1
                )
                  t.multiply(this.hierarchy[n].finalTransform.mProp.v);
            }
            ((!this.localTransforms || this.finalTransform._matMdf) &&
              (this.finalTransform._localMatMdf = this.finalTransform._matMdf),
              this.finalTransform._opMdf &&
                (this.finalTransform.localOpacity =
                  this.finalTransform.mProp.o.v));
          },
          renderLocalTransform: function () {
            if (this.localTransforms) {
              var e = 0,
                t = this.localTransforms.length;
              if (
                ((this.finalTransform._localMatMdf =
                  this.finalTransform._matMdf),
                !this.finalTransform._localMatMdf ||
                  !this.finalTransform._opMdf)
              )
                for (; e < t; )
                  (this.localTransforms[e]._mdf &&
                    (this.finalTransform._localMatMdf = !0),
                    this.localTransforms[e]._opMdf &&
                      !this.finalTransform._opMdf &&
                      ((this.finalTransform.localOpacity =
                        this.finalTransform.mProp.o.v),
                      (this.finalTransform._opMdf = !0)),
                    (e += 1));
              if (this.finalTransform._localMatMdf) {
                var n = this.finalTransform.localMat;
                for (
                  this.localTransforms[0].matrix.clone(n), e = 1;
                  e < t;
                  e += 1
                ) {
                  var r = this.localTransforms[e].matrix;
                  n.multiply(r);
                }
                n.multiply(this.finalTransform.mat);
              }
              if (this.finalTransform._opMdf) {
                var i = this.finalTransform.localOpacity;
                for (e = 0; e < t; e += 1)
                  i *= this.localTransforms[e].opacity * 0.01;
                this.finalTransform.localOpacity = i;
              }
            }
          },
          searchEffectTransforms: function () {
            if (this.renderableEffectsManager) {
              var e = this.renderableEffectsManager.getEffects(
                effectTypes.TRANSFORM_EFFECT,
              );
              if (e.length) {
                ((this.localTransforms = []),
                  (this.finalTransform.localMat = new Matrix()));
                var t = 0,
                  n = e.length;
                for (t = 0; t < n; t += 1) this.localTransforms.push(e[t]);
              }
            }
          },
          globalToLocal: function (e) {
            var t = [];
            t.push(this.finalTransform);
            for (var n = !0, r = this.comp; n; )
              r.finalTransform
                ? (r.data.hasMask && t.splice(0, 0, r.finalTransform),
                  (r = r.comp))
                : (n = !1);
            var i,
              a = t.length,
              o;
            for (i = 0; i < a; i += 1)
              ((o = t[i].mat.applyToPointArray(0, 0, 0)),
                (e = [e[0] - o[0], e[1] - o[1], 0]));
            return e;
          },
          mHelper: new Matrix(),
        };
        function MaskElement(e, t, n) {
          ((this.data = e),
            (this.element = t),
            (this.globalData = n),
            (this.storedData = []),
            (this.masksProperties = this.data.masksProperties || []),
            (this.maskElement = null));
          var r = this.globalData.defs,
            i,
            a = this.masksProperties ? this.masksProperties.length : 0;
          ((this.viewData = createSizedArray(a)), (this.solidPath = ``));
          var o,
            s = this.masksProperties,
            c = 0,
            l = [],
            u,
            d,
            f = createElementID(),
            p,
            m,
            h,
            g,
            _ = `clipPath`,
            v = `clip-path`;
          for (i = 0; i < a; i += 1)
            if (
              (((s[i].mode !== `a` && s[i].mode !== `n`) ||
                s[i].inv ||
                s[i].o.k !== 100 ||
                s[i].o.x) &&
                ((_ = `mask`), (v = `mask`)),
              (s[i].mode === `s` || s[i].mode === `i`) && c === 0
                ? ((p = createNS(`rect`)),
                  p.setAttribute(`fill`, `#ffffff`),
                  p.setAttribute(`width`, this.element.comp.data.w || 0),
                  p.setAttribute(`height`, this.element.comp.data.h || 0),
                  l.push(p))
                : (p = null),
              (o = createNS(`path`)),
              s[i].mode === `n`)
            )
              ((this.viewData[i] = {
                op: PropertyFactory.getProp(
                  this.element,
                  s[i].o,
                  0,
                  0.01,
                  this.element,
                ),
                prop: ShapePropertyFactory.getShapeProp(this.element, s[i], 3),
                elem: o,
                lastPath: ``,
              }),
                r.appendChild(o));
            else {
              ((c += 1),
                o.setAttribute(
                  `fill`,
                  s[i].mode === `s` ? `#000000` : `#ffffff`,
                ),
                o.setAttribute(`clip-rule`, `nonzero`));
              var y;
              if (
                (s[i].x.k === 0
                  ? ((h = null), (g = null))
                  : ((_ = `mask`),
                    (v = `mask`),
                    (g = PropertyFactory.getProp(
                      this.element,
                      s[i].x,
                      0,
                      null,
                      this.element,
                    )),
                    (y = createElementID()),
                    (m = createNS(`filter`)),
                    m.setAttribute(`id`, y),
                    (h = createNS(`feMorphology`)),
                    h.setAttribute(`operator`, `erode`),
                    h.setAttribute(`in`, `SourceGraphic`),
                    h.setAttribute(`radius`, `0`),
                    m.appendChild(h),
                    r.appendChild(m),
                    o.setAttribute(
                      `stroke`,
                      s[i].mode === `s` ? `#000000` : `#ffffff`,
                    )),
                (this.storedData[i] = {
                  elem: o,
                  x: g,
                  expan: h,
                  lastPath: ``,
                  lastOperator: ``,
                  filterId: y,
                  lastRadius: 0,
                }),
                s[i].mode === `i`)
              ) {
                d = l.length;
                var b = createNS(`g`);
                for (u = 0; u < d; u += 1) b.appendChild(l[u]);
                var x = createNS(`mask`);
                (x.setAttribute(`mask-type`, `alpha`),
                  x.setAttribute(`id`, f + `_` + c),
                  x.appendChild(o),
                  r.appendChild(x),
                  b.setAttribute(
                    `mask`,
                    `url(` + getLocationHref() + `#` + f + `_` + c + `)`,
                  ),
                  (l.length = 0),
                  l.push(b));
              } else l.push(o);
              (s[i].inv &&
                !this.solidPath &&
                (this.solidPath = this.createLayerSolidPath()),
                (this.viewData[i] = {
                  elem: o,
                  lastPath: ``,
                  op: PropertyFactory.getProp(
                    this.element,
                    s[i].o,
                    0,
                    0.01,
                    this.element,
                  ),
                  prop: ShapePropertyFactory.getShapeProp(
                    this.element,
                    s[i],
                    3,
                  ),
                  invRect: p,
                }),
                this.viewData[i].prop.k ||
                  this.drawPath(
                    s[i],
                    this.viewData[i].prop.v,
                    this.viewData[i],
                  ));
            }
          for (
            this.maskElement = createNS(_), a = l.length, i = 0;
            i < a;
            i += 1
          )
            this.maskElement.appendChild(l[i]);
          (c > 0 &&
            (this.maskElement.setAttribute(`id`, f),
            this.element.maskedElement.setAttribute(
              v,
              `url(` + getLocationHref() + `#` + f + `)`,
            ),
            r.appendChild(this.maskElement)),
            this.viewData.length && this.element.addRenderableComponent(this));
        }
        ((MaskElement.prototype.getMaskProperty = function (e) {
          return this.viewData[e].prop;
        }),
          (MaskElement.prototype.renderFrame = function (e) {
            var t = this.element.finalTransform.mat,
              n,
              r = this.masksProperties.length;
            for (n = 0; n < r; n += 1)
              if (
                ((this.viewData[n].prop._mdf || e) &&
                  this.drawPath(
                    this.masksProperties[n],
                    this.viewData[n].prop.v,
                    this.viewData[n],
                  ),
                (this.viewData[n].op._mdf || e) &&
                  this.viewData[n].elem.setAttribute(
                    `fill-opacity`,
                    this.viewData[n].op.v,
                  ),
                this.masksProperties[n].mode !== `n` &&
                  (this.viewData[n].invRect &&
                    (this.element.finalTransform.mProp._mdf || e) &&
                    this.viewData[n].invRect.setAttribute(
                      `transform`,
                      t.getInverseMatrix().to2dCSS(),
                    ),
                  this.storedData[n].x && (this.storedData[n].x._mdf || e)))
              ) {
                var i = this.storedData[n].expan;
                this.storedData[n].x.v < 0
                  ? (this.storedData[n].lastOperator !== `erode` &&
                      ((this.storedData[n].lastOperator = `erode`),
                      this.storedData[n].elem.setAttribute(
                        `filter`,
                        `url(` +
                          getLocationHref() +
                          `#` +
                          this.storedData[n].filterId +
                          `)`,
                      )),
                    i.setAttribute(`radius`, -this.storedData[n].x.v))
                  : (this.storedData[n].lastOperator !== `dilate` &&
                      ((this.storedData[n].lastOperator = `dilate`),
                      this.storedData[n].elem.setAttribute(`filter`, null)),
                    this.storedData[n].elem.setAttribute(
                      `stroke-width`,
                      this.storedData[n].x.v * 2,
                    ));
              }
          }),
          (MaskElement.prototype.getMaskelement = function () {
            return this.maskElement;
          }),
          (MaskElement.prototype.createLayerSolidPath = function () {
            var e = `M0,0 `;
            return (
              (e += ` h` + this.globalData.compSize.w),
              (e += ` v` + this.globalData.compSize.h),
              (e += ` h-` + this.globalData.compSize.w),
              (e += ` v-` + this.globalData.compSize.h + ` `),
              e
            );
          }),
          (MaskElement.prototype.drawPath = function (e, t, n) {
            var r = ` M` + t.v[0][0] + `,` + t.v[0][1],
              i,
              a = t._length;
            for (i = 1; i < a; i += 1)
              r +=
                ` C` +
                t.o[i - 1][0] +
                `,` +
                t.o[i - 1][1] +
                ` ` +
                t.i[i][0] +
                `,` +
                t.i[i][1] +
                ` ` +
                t.v[i][0] +
                `,` +
                t.v[i][1];
            if (
              (t.c &&
                a > 1 &&
                (r +=
                  ` C` +
                  t.o[i - 1][0] +
                  `,` +
                  t.o[i - 1][1] +
                  ` ` +
                  t.i[0][0] +
                  `,` +
                  t.i[0][1] +
                  ` ` +
                  t.v[0][0] +
                  `,` +
                  t.v[0][1]),
              n.lastPath !== r)
            ) {
              var o = ``;
              (n.elem &&
                (t.c && (o = e.inv ? this.solidPath + r : r),
                n.elem.setAttribute(`d`, o)),
                (n.lastPath = r));
            }
          }),
          (MaskElement.prototype.destroy = function () {
            ((this.element = null),
              (this.globalData = null),
              (this.maskElement = null),
              (this.data = null),
              (this.masksProperties = null));
          }));
        var filtersFactory = (function () {
            var e = {};
            ((e.createFilter = t), (e.createAlphaToLuminanceFilter = n));
            function t(e, t) {
              var n = createNS(`filter`);
              return (
                n.setAttribute(`id`, e),
                t !== !0 &&
                  (n.setAttribute(`filterUnits`, `objectBoundingBox`),
                  n.setAttribute(`x`, `0%`),
                  n.setAttribute(`y`, `0%`),
                  n.setAttribute(`width`, `100%`),
                  n.setAttribute(`height`, `100%`)),
                n
              );
            }
            function n() {
              var e = createNS(`feColorMatrix`);
              return (
                e.setAttribute(`type`, `matrix`),
                e.setAttribute(`color-interpolation-filters`, `sRGB`),
                e.setAttribute(
                  `values`,
                  `0 0 0 1 0  0 0 0 1 0  0 0 0 1 0  0 0 0 1 1`,
                ),
                e
              );
            }
            return e;
          })(),
          featureSupport = (function () {
            var e = {
              maskType: !0,
              svgLumaHidden: !0,
              offscreenCanvas: typeof OffscreenCanvas < `u`,
            };
            return (
              (/MSIE 10/i.test(navigator.userAgent) ||
                /MSIE 9/i.test(navigator.userAgent) ||
                /rv:11.0/i.test(navigator.userAgent) ||
                /Edge\/\d./i.test(navigator.userAgent)) &&
                (e.maskType = !1),
              /firefox/i.test(navigator.userAgent) && (e.svgLumaHidden = !1),
              e
            );
          })(),
          registeredEffects$1 = {},
          idPrefix = `filter_result_`;
        function SVGEffects(e) {
          var t,
            n = `SourceGraphic`,
            r = e.data.ef ? e.data.ef.length : 0,
            i = createElementID(),
            a = filtersFactory.createFilter(i, !0),
            o = 0;
          this.filters = [];
          var s;
          for (t = 0; t < r; t += 1) {
            s = null;
            var c = e.data.ef[t].ty;
            if (registeredEffects$1[c]) {
              var l = registeredEffects$1[c].effect;
              ((s = new l(
                a,
                e.effectsManager.effectElements[t],
                e,
                idPrefix + o,
                n,
              )),
                (n = idPrefix + o),
                registeredEffects$1[c].countsAsEffect && (o += 1));
            }
            s && this.filters.push(s);
          }
          (o &&
            (e.globalData.defs.appendChild(a),
            e.layerElement.setAttribute(
              `filter`,
              `url(` + getLocationHref() + `#` + i + `)`,
            )),
            this.filters.length && e.addRenderableComponent(this));
        }
        ((SVGEffects.prototype.renderFrame = function (e) {
          var t,
            n = this.filters.length;
          for (t = 0; t < n; t += 1) this.filters[t].renderFrame(e);
        }),
          (SVGEffects.prototype.getEffects = function (e) {
            var t,
              n = this.filters.length,
              r = [];
            for (t = 0; t < n; t += 1)
              this.filters[t].type === e && r.push(this.filters[t]);
            return r;
          }));
        function registerEffect$1(e, t, n) {
          registeredEffects$1[e] = { effect: t, countsAsEffect: n };
        }
        function SVGBaseElement() {}
        SVGBaseElement.prototype = {
          initRendererElement: function () {
            this.layerElement = createNS(`g`);
          },
          createContainerElements: function () {
            ((this.matteElement = createNS(`g`)),
              (this.transformedElement = this.layerElement),
              (this.maskedElement = this.layerElement),
              (this._sizeChanged = !1));
            var e = null;
            if (this.data.td) {
              this.matteMasks = {};
              var t = createNS(`g`);
              (t.setAttribute(`id`, this.layerId),
                t.appendChild(this.layerElement),
                (e = t),
                this.globalData.defs.appendChild(t));
            } else
              this.data.tt
                ? (this.matteElement.appendChild(this.layerElement),
                  (e = this.matteElement),
                  (this.baseElement = this.matteElement))
                : (this.baseElement = this.layerElement);
            if (
              (this.data.ln &&
                this.layerElement.setAttribute(`id`, this.data.ln),
              this.data.cl &&
                this.layerElement.setAttribute(`class`, this.data.cl),
              this.data.ty === 0 && !this.data.hd)
            ) {
              var n = createNS(`clipPath`),
                r = createNS(`path`);
              r.setAttribute(
                `d`,
                `M0,0 L` +
                  this.data.w +
                  `,0 L` +
                  this.data.w +
                  `,` +
                  this.data.h +
                  ` L0,` +
                  this.data.h +
                  `z`,
              );
              var i = createElementID();
              if (
                (n.setAttribute(`id`, i),
                n.appendChild(r),
                this.globalData.defs.appendChild(n),
                this.checkMasks())
              ) {
                var a = createNS(`g`);
                (a.setAttribute(
                  `clip-path`,
                  `url(` + getLocationHref() + `#` + i + `)`,
                ),
                  a.appendChild(this.layerElement),
                  (this.transformedElement = a),
                  e
                    ? e.appendChild(this.transformedElement)
                    : (this.baseElement = this.transformedElement));
              } else
                this.layerElement.setAttribute(
                  `clip-path`,
                  `url(` + getLocationHref() + `#` + i + `)`,
                );
            }
            this.data.bm !== 0 && this.setBlendMode();
          },
          renderElement: function () {
            (this.finalTransform._localMatMdf &&
              this.transformedElement.setAttribute(
                `transform`,
                this.finalTransform.localMat.to2dCSS(),
              ),
              this.finalTransform._opMdf &&
                this.transformedElement.setAttribute(
                  `opacity`,
                  this.finalTransform.localOpacity,
                ));
          },
          destroyBaseElement: function () {
            ((this.layerElement = null),
              (this.matteElement = null),
              this.maskManager.destroy());
          },
          getBaseElement: function () {
            return this.data.hd ? null : this.baseElement;
          },
          createRenderableComponents: function () {
            ((this.maskManager = new MaskElement(
              this.data,
              this,
              this.globalData,
            )),
              (this.renderableEffectsManager = new SVGEffects(this)),
              this.searchEffectTransforms());
          },
          getMatte: function (e) {
            if (((this.matteMasks ||= {}), !this.matteMasks[e])) {
              var t = this.layerId + `_` + e,
                n,
                r,
                i,
                a;
              if (e === 1 || e === 3) {
                var o = createNS(`mask`);
                (o.setAttribute(`id`, t),
                  o.setAttribute(`mask-type`, e === 3 ? `luminance` : `alpha`),
                  (i = createNS(`use`)),
                  i.setAttributeNS(
                    `http://www.w3.org/1999/xlink`,
                    `href`,
                    `#` + this.layerId,
                  ),
                  o.appendChild(i),
                  this.globalData.defs.appendChild(o),
                  !featureSupport.maskType &&
                    e === 1 &&
                    (o.setAttribute(`mask-type`, `luminance`),
                    (n = createElementID()),
                    (r = filtersFactory.createFilter(n)),
                    this.globalData.defs.appendChild(r),
                    r.appendChild(
                      filtersFactory.createAlphaToLuminanceFilter(),
                    ),
                    (a = createNS(`g`)),
                    a.appendChild(i),
                    o.appendChild(a),
                    a.setAttribute(
                      `filter`,
                      `url(` + getLocationHref() + `#` + n + `)`,
                    )));
              } else if (e === 2) {
                var s = createNS(`mask`);
                (s.setAttribute(`id`, t), s.setAttribute(`mask-type`, `alpha`));
                var c = createNS(`g`);
                (s.appendChild(c),
                  (n = createElementID()),
                  (r = filtersFactory.createFilter(n)));
                var l = createNS(`feComponentTransfer`);
                (l.setAttribute(`in`, `SourceGraphic`), r.appendChild(l));
                var u = createNS(`feFuncA`);
                (u.setAttribute(`type`, `table`),
                  u.setAttribute(`tableValues`, `1.0 0.0`),
                  l.appendChild(u),
                  this.globalData.defs.appendChild(r));
                var d = createNS(`rect`);
                (d.setAttribute(`width`, this.comp.data.w),
                  d.setAttribute(`height`, this.comp.data.h),
                  d.setAttribute(`x`, `0`),
                  d.setAttribute(`y`, `0`),
                  d.setAttribute(`fill`, `#ffffff`),
                  d.setAttribute(`opacity`, `0`),
                  c.setAttribute(
                    `filter`,
                    `url(` + getLocationHref() + `#` + n + `)`,
                  ),
                  c.appendChild(d),
                  (i = createNS(`use`)),
                  i.setAttributeNS(
                    `http://www.w3.org/1999/xlink`,
                    `href`,
                    `#` + this.layerId,
                  ),
                  c.appendChild(i),
                  featureSupport.maskType ||
                    (s.setAttribute(`mask-type`, `luminance`),
                    r.appendChild(
                      filtersFactory.createAlphaToLuminanceFilter(),
                    ),
                    (a = createNS(`g`)),
                    c.appendChild(d),
                    a.appendChild(this.layerElement),
                    c.appendChild(a)),
                  this.globalData.defs.appendChild(s));
              }
              this.matteMasks[e] = t;
            }
            return this.matteMasks[e];
          },
          setMatte: function (e) {
            this.matteElement &&
              this.matteElement.setAttribute(
                `mask`,
                `url(` + getLocationHref() + `#` + e + `)`,
              );
          },
        };
        function HierarchyElement() {}
        HierarchyElement.prototype = {
          initHierarchy: function () {
            ((this.hierarchy = []),
              (this._isParent = !1),
              this.checkParenting());
          },
          setHierarchy: function (e) {
            this.hierarchy = e;
          },
          setAsParent: function () {
            this._isParent = !0;
          },
          checkParenting: function () {
            this.data.parent !== void 0 &&
              this.comp.buildElementParenting(this, this.data.parent, []);
          },
        };
        function RenderableDOMElement() {}
        (function () {
          extendPrototype(
            [
              RenderableElement,
              createProxyFunction({
                initElement: function (e, t, n) {
                  (this.initFrame(),
                    this.initBaseData(e, t, n),
                    this.initTransform(e, t, n),
                    this.initHierarchy(),
                    this.initRenderable(),
                    this.initRendererElement(),
                    this.createContainerElements(),
                    this.createRenderableComponents(),
                    this.createContent(),
                    this.hide());
                },
                hide: function () {
                  if (!this.hidden && (!this.isInRange || this.isTransparent)) {
                    var e = this.baseElement || this.layerElement;
                    ((e.style.display = `none`), (this.hidden = !0));
                  }
                },
                show: function () {
                  if (this.isInRange && !this.isTransparent) {
                    if (!this.data.hd) {
                      var e = this.baseElement || this.layerElement;
                      e.style.display = `block`;
                    }
                    ((this.hidden = !1), (this._isFirstFrame = !0));
                  }
                },
                renderFrame: function () {
                  this.data.hd ||
                    this.hidden ||
                    (this.renderTransform(),
                    this.renderRenderable(),
                    this.renderLocalTransform(),
                    this.renderElement(),
                    this.renderInnerContent(),
                    (this._isFirstFrame &&= !1));
                },
                renderInnerContent: function () {},
                prepareFrame: function (e) {
                  ((this._mdf = !1),
                    this.prepareRenderableFrame(e),
                    this.prepareProperties(e, this.isInRange),
                    this.checkTransparency());
                },
                destroy: function () {
                  ((this.innerElem = null), this.destroyBaseElement());
                },
              }),
            ],
            RenderableDOMElement,
          );
        })();
        function IImageElement(e, t, n) {
          ((this.assetData = t.getAssetData(e.refId)),
            this.assetData &&
              this.assetData.sid &&
              (this.assetData = t.slotManager.getProp(this.assetData)),
            this.initElement(e, t, n),
            (this.sourceRect = {
              top: 0,
              left: 0,
              width: this.assetData.w,
              height: this.assetData.h,
            }));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            SVGBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableDOMElement,
          ],
          IImageElement,
        ),
          (IImageElement.prototype.createContent = function () {
            var e = this.globalData.getAssetsPath(this.assetData);
            ((this.innerElem = createNS(`image`)),
              this.innerElem.setAttribute(`width`, this.assetData.w + `px`),
              this.innerElem.setAttribute(`height`, this.assetData.h + `px`),
              this.innerElem.setAttribute(
                `preserveAspectRatio`,
                this.assetData.pr ||
                  this.globalData.renderConfig.imagePreserveAspectRatio,
              ),
              this.innerElem.setAttributeNS(
                `http://www.w3.org/1999/xlink`,
                `href`,
                e,
              ),
              this.layerElement.appendChild(this.innerElem));
          }),
          (IImageElement.prototype.sourceRectAtTime = function () {
            return this.sourceRect;
          }));
        function ProcessedElement(e, t) {
          ((this.elem = e), (this.pos = t));
        }
        function IShapeElement() {}
        IShapeElement.prototype = {
          addShapeToModifiers: function (e) {
            var t,
              n = this.shapeModifiers.length;
            for (t = 0; t < n; t += 1) this.shapeModifiers[t].addShape(e);
          },
          isShapeInAnimatedModifiers: function (e) {
            for (var t = 0, n = this.shapeModifiers.length; t < n; )
              if (this.shapeModifiers[t].isAnimatedWithShape(e)) return !0;
            return !1;
          },
          renderModifiers: function () {
            if (this.shapeModifiers.length) {
              var e,
                t = this.shapes.length;
              for (e = 0; e < t; e += 1) this.shapes[e].sh.reset();
              t = this.shapeModifiers.length;
              var n;
              for (
                e = t - 1;
                e >= 0 &&
                ((n = this.shapeModifiers[e].processShapes(this._isFirstFrame)),
                !n);
                --e
              );
            }
          },
          searchProcessedElement: function (e) {
            for (var t = this.processedElements, n = 0, r = t.length; n < r; ) {
              if (t[n].elem === e) return t[n].pos;
              n += 1;
            }
            return 0;
          },
          addProcessedElement: function (e, t) {
            for (var n = this.processedElements, r = n.length; r; )
              if ((--r, n[r].elem === e)) {
                n[r].pos = t;
                return;
              }
            n.push(new ProcessedElement(e, t));
          },
          prepareFrame: function (e) {
            (this.prepareRenderableFrame(e),
              this.prepareProperties(e, this.isInRange));
          },
        };
        var lineCapEnum = { 1: `butt`, 2: `round`, 3: `square` },
          lineJoinEnum = { 1: `miter`, 2: `round`, 3: `bevel` };
        function SVGShapeData(e, t, n) {
          ((this.caches = []),
            (this.styles = []),
            (this.transformers = e),
            (this.lStr = ``),
            (this.sh = n),
            (this.lvl = t),
            (this._isAnimated = !!n.k));
          for (var r = 0, i = e.length; r < i; ) {
            if (e[r].mProps.dynamicProperties.length) {
              this._isAnimated = !0;
              break;
            }
            r += 1;
          }
        }
        SVGShapeData.prototype.setAsAnimated = function () {
          this._isAnimated = !0;
        };
        function SVGStyleData(e, t) {
          ((this.data = e),
            (this.type = e.ty),
            (this.d = ``),
            (this.lvl = t),
            (this._mdf = !1),
            (this.closed = e.hd === !0),
            (this.pElem = createNS(`path`)),
            (this.msElem = null));
        }
        SVGStyleData.prototype.reset = function () {
          ((this.d = ``), (this._mdf = !1));
        };
        function DashProperty(e, t, n, r) {
          ((this.elem = e),
            (this.frameId = -1),
            (this.dataProps = createSizedArray(t.length)),
            (this.renderer = n),
            (this.k = !1),
            (this.dashStr = ``),
            (this.dashArray = createTypedArray(
              `float32`,
              t.length ? t.length - 1 : 0,
            )),
            (this.dashoffset = createTypedArray(`float32`, 1)),
            this.initDynamicPropertyContainer(r));
          var i,
            a = t.length || 0,
            o;
          for (i = 0; i < a; i += 1)
            ((o = PropertyFactory.getProp(e, t[i].v, 0, 0, this)),
              (this.k = o.k || this.k),
              (this.dataProps[i] = { n: t[i].n, p: o }));
          (this.k || this.getValue(!0), (this._isAnimated = this.k));
        }
        ((DashProperty.prototype.getValue = function (e) {
          if (
            (this.elem.globalData.frameId !== this.frameId || e) &&
            ((this.frameId = this.elem.globalData.frameId),
            this.iterateDynamicProperties(),
            (this._mdf = this._mdf || e),
            this._mdf)
          ) {
            var t = 0,
              n = this.dataProps.length;
            for (
              this.renderer === `svg` && (this.dashStr = ``), t = 0;
              t < n;
              t += 1
            )
              this.dataProps[t].n === `o`
                ? (this.dashoffset[0] = this.dataProps[t].p.v)
                : this.renderer === `svg`
                  ? (this.dashStr += ` ` + this.dataProps[t].p.v)
                  : (this.dashArray[t] = this.dataProps[t].p.v);
          }
        }),
          extendPrototype([DynamicPropertyContainer], DashProperty));
        function SVGStrokeStyleData(e, t, n) {
          (this.initDynamicPropertyContainer(e),
            (this.getValue = this.iterateDynamicProperties),
            (this.o = PropertyFactory.getProp(e, t.o, 0, 0.01, this)),
            (this.w = PropertyFactory.getProp(e, t.w, 0, null, this)),
            (this.d = new DashProperty(e, t.d || {}, `svg`, this)),
            (this.c = PropertyFactory.getProp(e, t.c, 1, 255, this)),
            (this.style = n),
            (this._isAnimated = !!this._isAnimated));
        }
        extendPrototype([DynamicPropertyContainer], SVGStrokeStyleData);
        function SVGFillStyleData(e, t, n) {
          (this.initDynamicPropertyContainer(e),
            (this.getValue = this.iterateDynamicProperties),
            (this.o = PropertyFactory.getProp(e, t.o, 0, 0.01, this)),
            (this.c = PropertyFactory.getProp(e, t.c, 1, 255, this)),
            (this.style = n));
        }
        extendPrototype([DynamicPropertyContainer], SVGFillStyleData);
        function SVGNoStyleData(e, t, n) {
          (this.initDynamicPropertyContainer(e),
            (this.getValue = this.iterateDynamicProperties),
            (this.style = n));
        }
        extendPrototype([DynamicPropertyContainer], SVGNoStyleData);
        function GradientProperty(e, t, n) {
          ((this.data = t), (this.c = createTypedArray(`uint8c`, t.p * 4)));
          var r = t.k.k[0].s
            ? t.k.k[0].s.length - t.p * 4
            : t.k.k.length - t.p * 4;
          ((this.o = createTypedArray(`float32`, r)),
            (this._cmdf = !1),
            (this._omdf = !1),
            (this._collapsable = this.checkCollapsable()),
            (this._hasOpacity = r),
            this.initDynamicPropertyContainer(n),
            (this.prop = PropertyFactory.getProp(e, t.k, 1, null, this)),
            (this.k = this.prop.k),
            this.getValue(!0));
        }
        ((GradientProperty.prototype.comparePoints = function (e, t) {
          for (var n = 0, r = this.o.length / 2, i; n < r; ) {
            if (((i = Math.abs(e[n * 4] - e[t * 4 + n * 2])), i > 0.01))
              return !1;
            n += 1;
          }
          return !0;
        }),
          (GradientProperty.prototype.checkCollapsable = function () {
            if (this.o.length / 2 != this.c.length / 4) return !1;
            if (this.data.k.k[0].s)
              for (var e = 0, t = this.data.k.k.length; e < t; ) {
                if (!this.comparePoints(this.data.k.k[e].s, this.data.p))
                  return !1;
                e += 1;
              }
            else if (!this.comparePoints(this.data.k.k, this.data.p)) return !1;
            return !0;
          }),
          (GradientProperty.prototype.getValue = function (e) {
            if (
              (this.prop.getValue(),
              (this._mdf = !1),
              (this._cmdf = !1),
              (this._omdf = !1),
              this.prop._mdf || e)
            ) {
              var t,
                n = this.data.p * 4,
                r,
                i;
              for (t = 0; t < n; t += 1)
                ((r = t % 4 == 0 ? 100 : 255),
                  (i = Math.round(this.prop.v[t] * r)),
                  this.c[t] !== i && ((this.c[t] = i), (this._cmdf = !e)));
              if (this.o.length)
                for (n = this.prop.v.length, t = this.data.p * 4; t < n; t += 1)
                  ((r = t % 2 == 0 ? 100 : 1),
                    (i =
                      t % 2 == 0
                        ? Math.round(this.prop.v[t] * 100)
                        : this.prop.v[t]),
                    this.o[t - this.data.p * 4] !== i &&
                      ((this.o[t - this.data.p * 4] = i), (this._omdf = !e)));
              this._mdf = !e;
            }
          }),
          extendPrototype([DynamicPropertyContainer], GradientProperty));
        function SVGGradientFillStyleData(e, t, n) {
          (this.initDynamicPropertyContainer(e),
            (this.getValue = this.iterateDynamicProperties),
            this.initGradientData(e, t, n));
        }
        ((SVGGradientFillStyleData.prototype.initGradientData = function (
          e,
          t,
          n,
        ) {
          ((this.o = PropertyFactory.getProp(e, t.o, 0, 0.01, this)),
            (this.s = PropertyFactory.getProp(e, t.s, 1, null, this)),
            (this.e = PropertyFactory.getProp(e, t.e, 1, null, this)),
            (this.h = PropertyFactory.getProp(
              e,
              t.h || { k: 0 },
              0,
              0.01,
              this,
            )),
            (this.a = PropertyFactory.getProp(
              e,
              t.a || { k: 0 },
              0,
              degToRads,
              this,
            )),
            (this.g = new GradientProperty(e, t.g, this)),
            (this.style = n),
            (this.stops = []),
            this.setGradientData(n.pElem, t),
            this.setGradientOpacity(t, n),
            (this._isAnimated = !!this._isAnimated));
        }),
          (SVGGradientFillStyleData.prototype.setGradientData = function (
            e,
            t,
          ) {
            var n = createElementID(),
              r = createNS(t.t === 1 ? `linearGradient` : `radialGradient`);
            (r.setAttribute(`id`, n),
              r.setAttribute(`spreadMethod`, `pad`),
              r.setAttribute(`gradientUnits`, `userSpaceOnUse`));
            var i = [],
              a,
              o,
              s = t.g.p * 4;
            for (o = 0; o < s; o += 4)
              ((a = createNS(`stop`)), r.appendChild(a), i.push(a));
            (e.setAttribute(
              t.ty === `gf` ? `fill` : `stroke`,
              `url(` + getLocationHref() + `#` + n + `)`,
            ),
              (this.gf = r),
              (this.cst = i));
          }),
          (SVGGradientFillStyleData.prototype.setGradientOpacity = function (
            e,
            t,
          ) {
            if (this.g._hasOpacity && !this.g._collapsable) {
              var n,
                r,
                i,
                a = createNS(`mask`),
                o = createNS(`path`);
              a.appendChild(o);
              var s = createElementID(),
                c = createElementID();
              a.setAttribute(`id`, c);
              var l = createNS(e.t === 1 ? `linearGradient` : `radialGradient`);
              (l.setAttribute(`id`, s),
                l.setAttribute(`spreadMethod`, `pad`),
                l.setAttribute(`gradientUnits`, `userSpaceOnUse`),
                (i = e.g.k.k[0].s ? e.g.k.k[0].s.length : e.g.k.k.length));
              var u = this.stops;
              for (r = e.g.p * 4; r < i; r += 2)
                ((n = createNS(`stop`)),
                  n.setAttribute(`stop-color`, `rgb(255,255,255)`),
                  l.appendChild(n),
                  u.push(n));
              (o.setAttribute(
                e.ty === `gf` ? `fill` : `stroke`,
                `url(` + getLocationHref() + `#` + s + `)`,
              ),
                e.ty === `gs` &&
                  (o.setAttribute(`stroke-linecap`, lineCapEnum[e.lc || 2]),
                  o.setAttribute(`stroke-linejoin`, lineJoinEnum[e.lj || 2]),
                  e.lj === 1 && o.setAttribute(`stroke-miterlimit`, e.ml)),
                (this.of = l),
                (this.ms = a),
                (this.ost = u),
                (this.maskId = c),
                (t.msElem = o));
            }
          }),
          extendPrototype(
            [DynamicPropertyContainer],
            SVGGradientFillStyleData,
          ));
        function SVGGradientStrokeStyleData(e, t, n) {
          (this.initDynamicPropertyContainer(e),
            (this.getValue = this.iterateDynamicProperties),
            (this.w = PropertyFactory.getProp(e, t.w, 0, null, this)),
            (this.d = new DashProperty(e, t.d || {}, `svg`, this)),
            this.initGradientData(e, t, n),
            (this._isAnimated = !!this._isAnimated));
        }
        extendPrototype(
          [SVGGradientFillStyleData, DynamicPropertyContainer],
          SVGGradientStrokeStyleData,
        );
        function ShapeGroupData() {
          ((this.it = []), (this.prevViewData = []), (this.gr = createNS(`g`)));
        }
        function SVGTransformData(e, t, n) {
          ((this.transform = { mProps: e, op: t, container: n }),
            (this.elements = []),
            (this._isAnimated =
              this.transform.mProps.dynamicProperties.length ||
              this.transform.op.effectsSequence.length));
        }
        var buildShapeString = function (e, t, n, r) {
            if (t === 0) return ``;
            var i = e.o,
              a = e.i,
              o = e.v,
              s,
              c = ` M` + r.applyToPointStringified(o[0][0], o[0][1]);
            for (s = 1; s < t; s += 1)
              c +=
                ` C` +
                r.applyToPointStringified(i[s - 1][0], i[s - 1][1]) +
                ` ` +
                r.applyToPointStringified(a[s][0], a[s][1]) +
                ` ` +
                r.applyToPointStringified(o[s][0], o[s][1]);
            return (
              n &&
                t &&
                ((c +=
                  ` C` +
                  r.applyToPointStringified(i[s - 1][0], i[s - 1][1]) +
                  ` ` +
                  r.applyToPointStringified(a[0][0], a[0][1]) +
                  ` ` +
                  r.applyToPointStringified(o[0][0], o[0][1])),
                (c += `z`)),
              c
            );
          },
          SVGElementsRenderer = (function () {
            var e = new Matrix(),
              t = new Matrix(),
              n = { createRenderFunction: r };
            function r(e) {
              switch (e.ty) {
                case `fl`:
                  return s;
                case `gf`:
                  return l;
                case `gs`:
                  return c;
                case `st`:
                  return u;
                case `sh`:
                case `el`:
                case `rc`:
                case `sr`:
                  return o;
                case `tr`:
                  return i;
                case `no`:
                  return a;
                default:
                  return null;
              }
            }
            function i(e, t, n) {
              ((n || t.transform.op._mdf) &&
                t.transform.container.setAttribute(`opacity`, t.transform.op.v),
                (n || t.transform.mProps._mdf) &&
                  t.transform.container.setAttribute(
                    `transform`,
                    t.transform.mProps.v.to2dCSS(),
                  ));
            }
            function a() {}
            function o(n, r, i) {
              var a,
                o,
                s,
                c,
                l,
                u,
                d = r.styles.length,
                f = r.lvl,
                p,
                m,
                h,
                g;
              for (u = 0; u < d; u += 1) {
                if (((c = r.sh._mdf || i), r.styles[u].lvl < f)) {
                  for (
                    m = t.reset(),
                      h = f - r.styles[u].lvl,
                      g = r.transformers.length - 1;
                    !c && h > 0;

                  )
                    ((c = r.transformers[g].mProps._mdf || c), --h, --g);
                  if (c)
                    for (
                      h = f - r.styles[u].lvl, g = r.transformers.length - 1;
                      h > 0;

                    )
                      (m.multiply(r.transformers[g].mProps.v), --h, --g);
                } else m = e;
                if (((p = r.sh.paths), (o = p._length), c)) {
                  for (s = ``, a = 0; a < o; a += 1)
                    ((l = p.shapes[a]),
                      l &&
                        l._length &&
                        (s += buildShapeString(l, l._length, l.c, m)));
                  r.caches[u] = s;
                } else s = r.caches[u];
                ((r.styles[u].d += n.hd === !0 ? `` : s),
                  (r.styles[u]._mdf = c || r.styles[u]._mdf));
              }
            }
            function s(e, t, n) {
              var r = t.style;
              ((t.c._mdf || n) &&
                r.pElem.setAttribute(
                  `fill`,
                  `rgb(` +
                    bmFloor(t.c.v[0]) +
                    `,` +
                    bmFloor(t.c.v[1]) +
                    `,` +
                    bmFloor(t.c.v[2]) +
                    `)`,
                ),
                (t.o._mdf || n) && r.pElem.setAttribute(`fill-opacity`, t.o.v));
            }
            function c(e, t, n) {
              (l(e, t, n), u(e, t, n));
            }
            function l(e, t, n) {
              var r = t.gf,
                i = t.g._hasOpacity,
                a = t.s.v,
                o = t.e.v;
              if (t.o._mdf || n) {
                var s = e.ty === `gf` ? `fill-opacity` : `stroke-opacity`;
                t.style.pElem.setAttribute(s, t.o.v);
              }
              if (t.s._mdf || n) {
                var c = e.t === 1 ? `x1` : `cx`,
                  l = c === `x1` ? `y1` : `cy`;
                (r.setAttribute(c, a[0]),
                  r.setAttribute(l, a[1]),
                  i &&
                    !t.g._collapsable &&
                    (t.of.setAttribute(c, a[0]), t.of.setAttribute(l, a[1])));
              }
              var u, d, f, p;
              if (t.g._cmdf || n) {
                u = t.cst;
                var m = t.g.c;
                for (f = u.length, d = 0; d < f; d += 1)
                  ((p = u[d]),
                    p.setAttribute(`offset`, m[d * 4] + `%`),
                    p.setAttribute(
                      `stop-color`,
                      `rgb(` +
                        m[d * 4 + 1] +
                        `,` +
                        m[d * 4 + 2] +
                        `,` +
                        m[d * 4 + 3] +
                        `)`,
                    ));
              }
              if (i && (t.g._omdf || n)) {
                var h = t.g.o;
                for (
                  u = t.g._collapsable ? t.cst : t.ost, f = u.length, d = 0;
                  d < f;
                  d += 1
                )
                  ((p = u[d]),
                    t.g._collapsable ||
                      p.setAttribute(`offset`, h[d * 2] + `%`),
                    p.setAttribute(`stop-opacity`, h[d * 2 + 1]));
              }
              if (e.t === 1)
                (t.e._mdf || n) &&
                  (r.setAttribute(`x2`, o[0]),
                  r.setAttribute(`y2`, o[1]),
                  i &&
                    !t.g._collapsable &&
                    (t.of.setAttribute(`x2`, o[0]),
                    t.of.setAttribute(`y2`, o[1])));
              else {
                var g;
                if (
                  ((t.s._mdf || t.e._mdf || n) &&
                    ((g = Math.sqrt((a[0] - o[0]) ** 2 + (a[1] - o[1]) ** 2)),
                    r.setAttribute(`r`, g),
                    i && !t.g._collapsable && t.of.setAttribute(`r`, g)),
                  t.s._mdf || t.e._mdf || t.h._mdf || t.a._mdf || n)
                ) {
                  g ||= Math.sqrt((a[0] - o[0]) ** 2 + (a[1] - o[1]) ** 2);
                  var _ = Math.atan2(o[1] - a[1], o[0] - a[0]),
                    v = t.h.v;
                  v >= 1 ? (v = 0.99) : v <= -1 && (v = -0.99);
                  var y = g * v,
                    b = Math.cos(_ + t.a.v) * y + a[0],
                    x = Math.sin(_ + t.a.v) * y + a[1];
                  (r.setAttribute(`fx`, b),
                    r.setAttribute(`fy`, x),
                    i &&
                      !t.g._collapsable &&
                      (t.of.setAttribute(`fx`, b), t.of.setAttribute(`fy`, x)));
                }
              }
            }
            function u(e, t, n) {
              var r = t.style,
                i = t.d;
              (i &&
                (i._mdf || n) &&
                i.dashStr &&
                (r.pElem.setAttribute(`stroke-dasharray`, i.dashStr),
                r.pElem.setAttribute(`stroke-dashoffset`, i.dashoffset[0])),
                t.c &&
                  (t.c._mdf || n) &&
                  r.pElem.setAttribute(
                    `stroke`,
                    `rgb(` +
                      bmFloor(t.c.v[0]) +
                      `,` +
                      bmFloor(t.c.v[1]) +
                      `,` +
                      bmFloor(t.c.v[2]) +
                      `)`,
                  ),
                (t.o._mdf || n) &&
                  r.pElem.setAttribute(`stroke-opacity`, t.o.v),
                (t.w._mdf || n) &&
                  (r.pElem.setAttribute(`stroke-width`, t.w.v),
                  r.msElem && r.msElem.setAttribute(`stroke-width`, t.w.v)));
            }
            return n;
          })();
        function SVGShapeElement(e, t, n) {
          ((this.shapes = []),
            (this.shapesData = e.shapes),
            (this.stylesList = []),
            (this.shapeModifiers = []),
            (this.itemsData = []),
            (this.processedElements = []),
            (this.animatedContents = []),
            this.initElement(e, t, n),
            (this.prevViewData = []));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            SVGBaseElement,
            IShapeElement,
            HierarchyElement,
            FrameElement,
            RenderableDOMElement,
          ],
          SVGShapeElement,
        ),
          (SVGShapeElement.prototype.initSecondaryElement = function () {}),
          (SVGShapeElement.prototype.identityMatrix = new Matrix()),
          (SVGShapeElement.prototype.buildExpressionInterface = function () {}),
          (SVGShapeElement.prototype.createContent = function () {
            (this.searchShapes(
              this.shapesData,
              this.itemsData,
              this.prevViewData,
              this.layerElement,
              0,
              [],
              !0,
            ),
              this.filterUniqueShapes());
          }),
          (SVGShapeElement.prototype.filterUniqueShapes = function () {
            var e,
              t = this.shapes.length,
              n,
              r,
              i = this.stylesList.length,
              a,
              o = [],
              s = !1;
            for (r = 0; r < i; r += 1) {
              for (
                a = this.stylesList[r], s = !1, o.length = 0, e = 0;
                e < t;
                e += 1
              )
                ((n = this.shapes[e]),
                  n.styles.indexOf(a) !== -1 &&
                    (o.push(n), (s = n._isAnimated || s)));
              o.length > 1 && s && this.setShapesAsAnimated(o);
            }
          }),
          (SVGShapeElement.prototype.setShapesAsAnimated = function (e) {
            var t,
              n = e.length;
            for (t = 0; t < n; t += 1) e[t].setAsAnimated();
          }),
          (SVGShapeElement.prototype.createStyleElement = function (e, t) {
            var n,
              r = new SVGStyleData(e, t),
              i = r.pElem;
            return (
              e.ty === `st`
                ? (n = new SVGStrokeStyleData(this, e, r))
                : e.ty === `fl`
                  ? (n = new SVGFillStyleData(this, e, r))
                  : e.ty === `gf` || e.ty === `gs`
                    ? ((n = new (
                        e.ty === `gf`
                          ? SVGGradientFillStyleData
                          : SVGGradientStrokeStyleData
                      )(this, e, r)),
                      this.globalData.defs.appendChild(n.gf),
                      n.maskId &&
                        (this.globalData.defs.appendChild(n.ms),
                        this.globalData.defs.appendChild(n.of),
                        i.setAttribute(
                          `mask`,
                          `url(` + getLocationHref() + `#` + n.maskId + `)`,
                        )))
                    : e.ty === `no` && (n = new SVGNoStyleData(this, e, r)),
              (e.ty === `st` || e.ty === `gs`) &&
                (i.setAttribute(`stroke-linecap`, lineCapEnum[e.lc || 2]),
                i.setAttribute(`stroke-linejoin`, lineJoinEnum[e.lj || 2]),
                i.setAttribute(`fill-opacity`, `0`),
                e.lj === 1 && i.setAttribute(`stroke-miterlimit`, e.ml)),
              e.r === 2 && i.setAttribute(`fill-rule`, `evenodd`),
              e.ln && i.setAttribute(`id`, e.ln),
              e.cl && i.setAttribute(`class`, e.cl),
              e.bm && (i.style[`mix-blend-mode`] = getBlendMode(e.bm)),
              this.stylesList.push(r),
              this.addToAnimatedContents(e, n),
              n
            );
          }),
          (SVGShapeElement.prototype.createGroupElement = function (e) {
            var t = new ShapeGroupData();
            return (
              e.ln && t.gr.setAttribute(`id`, e.ln),
              e.cl && t.gr.setAttribute(`class`, e.cl),
              e.bm && (t.gr.style[`mix-blend-mode`] = getBlendMode(e.bm)),
              t
            );
          }),
          (SVGShapeElement.prototype.createTransformElement = function (e, t) {
            var n = TransformPropertyFactory.getTransformProperty(
                this,
                e,
                this,
              ),
              r = new SVGTransformData(n, n.o, t);
            return (this.addToAnimatedContents(e, r), r);
          }),
          (SVGShapeElement.prototype.createShapeElement = function (e, t, n) {
            var r = 4;
            e.ty === `rc`
              ? (r = 5)
              : e.ty === `el`
                ? (r = 6)
                : e.ty === `sr` && (r = 7);
            var i = new SVGShapeData(
              t,
              n,
              ShapePropertyFactory.getShapeProp(this, e, r, this),
            );
            return (
              this.shapes.push(i),
              this.addShapeToModifiers(i),
              this.addToAnimatedContents(e, i),
              i
            );
          }),
          (SVGShapeElement.prototype.addToAnimatedContents = function (e, t) {
            for (var n = 0, r = this.animatedContents.length; n < r; ) {
              if (this.animatedContents[n].element === t) return;
              n += 1;
            }
            this.animatedContents.push({
              fn: SVGElementsRenderer.createRenderFunction(e),
              element: t,
              data: e,
            });
          }),
          (SVGShapeElement.prototype.setElementStyles = function (e) {
            var t = e.styles,
              n,
              r = this.stylesList.length;
            for (n = 0; n < r; n += 1)
              t.indexOf(this.stylesList[n]) === -1 &&
                !this.stylesList[n].closed &&
                t.push(this.stylesList[n]);
          }),
          (SVGShapeElement.prototype.reloadShapes = function () {
            this._isFirstFrame = !0;
            var e,
              t = this.itemsData.length;
            for (e = 0; e < t; e += 1) this.prevViewData[e] = this.itemsData[e];
            for (
              this.searchShapes(
                this.shapesData,
                this.itemsData,
                this.prevViewData,
                this.layerElement,
                0,
                [],
                !0,
              ),
                this.filterUniqueShapes(),
                t = this.dynamicProperties.length,
                e = 0;
              e < t;
              e += 1
            )
              this.dynamicProperties[e].getValue();
            this.renderModifiers();
          }),
          (SVGShapeElement.prototype.searchShapes = function (
            e,
            t,
            n,
            r,
            i,
            a,
            o,
          ) {
            var s = [].concat(a),
              c,
              l = e.length - 1,
              u,
              d,
              f = [],
              p = [],
              m,
              h,
              g;
            for (c = l; c >= 0; --c) {
              if (
                ((g = this.searchProcessedElement(e[c])),
                g ? (t[c] = n[g - 1]) : (e[c]._render = o),
                e[c].ty === `fl` ||
                  e[c].ty === `st` ||
                  e[c].ty === `gf` ||
                  e[c].ty === `gs` ||
                  e[c].ty === `no`)
              )
                (g
                  ? (t[c].style.closed = e[c].hd)
                  : (t[c] = this.createStyleElement(e[c], i)),
                  e[c]._render &&
                    t[c].style.pElem.parentNode !== r &&
                    r.appendChild(t[c].style.pElem),
                  f.push(t[c].style));
              else if (e[c].ty === `gr`) {
                if (!g) t[c] = this.createGroupElement(e[c]);
                else
                  for (d = t[c].it.length, u = 0; u < d; u += 1)
                    t[c].prevViewData[u] = t[c].it[u];
                (this.searchShapes(
                  e[c].it,
                  t[c].it,
                  t[c].prevViewData,
                  t[c].gr,
                  i + 1,
                  s,
                  o,
                ),
                  e[c]._render &&
                    t[c].gr.parentNode !== r &&
                    r.appendChild(t[c].gr));
              } else
                e[c].ty === `tr`
                  ? (g || (t[c] = this.createTransformElement(e[c], r)),
                    (m = t[c].transform),
                    s.push(m))
                  : e[c].ty === `sh` ||
                      e[c].ty === `rc` ||
                      e[c].ty === `el` ||
                      e[c].ty === `sr`
                    ? (g || (t[c] = this.createShapeElement(e[c], s, i)),
                      this.setElementStyles(t[c]))
                    : e[c].ty === `tm` ||
                        e[c].ty === `rd` ||
                        e[c].ty === `ms` ||
                        e[c].ty === `pb` ||
                        e[c].ty === `zz` ||
                        e[c].ty === `op`
                      ? (g
                          ? ((h = t[c]), (h.closed = !1))
                          : ((h = ShapeModifiers.getModifier(e[c].ty)),
                            h.init(this, e[c]),
                            (t[c] = h),
                            this.shapeModifiers.push(h)),
                        p.push(h))
                      : e[c].ty === `rp` &&
                        (g
                          ? ((h = t[c]), (h.closed = !0))
                          : ((h = ShapeModifiers.getModifier(e[c].ty)),
                            (t[c] = h),
                            h.init(this, e, c, t),
                            this.shapeModifiers.push(h),
                            (o = !1)),
                        p.push(h));
              this.addProcessedElement(e[c], c + 1);
            }
            for (l = f.length, c = 0; c < l; c += 1) f[c].closed = !0;
            for (l = p.length, c = 0; c < l; c += 1) p[c].closed = !0;
          }),
          (SVGShapeElement.prototype.renderInnerContent = function () {
            this.renderModifiers();
            var e,
              t = this.stylesList.length;
            for (e = 0; e < t; e += 1) this.stylesList[e].reset();
            for (this.renderShape(), e = 0; e < t; e += 1)
              (this.stylesList[e]._mdf || this._isFirstFrame) &&
                (this.stylesList[e].msElem &&
                  (this.stylesList[e].msElem.setAttribute(
                    `d`,
                    this.stylesList[e].d,
                  ),
                  (this.stylesList[e].d = `M0 0` + this.stylesList[e].d)),
                this.stylesList[e].pElem.setAttribute(
                  `d`,
                  this.stylesList[e].d || `M0 0`,
                ));
          }),
          (SVGShapeElement.prototype.renderShape = function () {
            var e,
              t = this.animatedContents.length,
              n;
            for (e = 0; e < t; e += 1)
              ((n = this.animatedContents[e]),
                (this._isFirstFrame || n.element._isAnimated) &&
                  n.data !== !0 &&
                  n.fn(n.data, n.element, this._isFirstFrame));
          }),
          (SVGShapeElement.prototype.destroy = function () {
            (this.destroyBaseElement(),
              (this.shapesData = null),
              (this.itemsData = null));
          }));
        function LetterProps(e, t, n, r, i, a) {
          ((this.o = e),
            (this.sw = t),
            (this.sc = n),
            (this.fc = r),
            (this.m = i),
            (this.p = a),
            (this._mdf = { o: !0, sw: !!t, sc: !!n, fc: !!r, m: !0, p: !0 }));
        }
        LetterProps.prototype.update = function (e, t, n, r, i, a) {
          ((this._mdf.o = !1),
            (this._mdf.sw = !1),
            (this._mdf.sc = !1),
            (this._mdf.fc = !1),
            (this._mdf.m = !1),
            (this._mdf.p = !1));
          var o = !1;
          return (
            this.o !== e && ((this.o = e), (this._mdf.o = !0), (o = !0)),
            this.sw !== t && ((this.sw = t), (this._mdf.sw = !0), (o = !0)),
            this.sc !== n && ((this.sc = n), (this._mdf.sc = !0), (o = !0)),
            this.fc !== r && ((this.fc = r), (this._mdf.fc = !0), (o = !0)),
            this.m !== i && ((this.m = i), (this._mdf.m = !0), (o = !0)),
            a.length &&
              (this.p[0] !== a[0] ||
                this.p[1] !== a[1] ||
                this.p[4] !== a[4] ||
                this.p[5] !== a[5] ||
                this.p[12] !== a[12] ||
                this.p[13] !== a[13]) &&
              ((this.p = a), (this._mdf.p = !0), (o = !0)),
            o
          );
        };
        function TextProperty(e, t) {
          ((this._frameId = initialDefaultFrame),
            (this.pv = ``),
            (this.v = ``),
            (this.kf = !1),
            (this._isFirstFrame = !0),
            (this._mdf = !1),
            t.d && t.d.sid && (t.d = e.globalData.slotManager.getProp(t.d)),
            (this.data = t),
            (this.elem = e),
            (this.comp = this.elem.comp),
            (this.keysIndex = 0),
            (this.canResize = !1),
            (this.minimumFontSize = 1),
            (this.effectsSequence = []),
            (this.currentData = {
              ascent: 0,
              boxWidth: this.defaultBoxWidth,
              f: ``,
              fStyle: ``,
              fWeight: ``,
              fc: ``,
              j: ``,
              justifyOffset: ``,
              l: [],
              lh: 0,
              lineWidths: [],
              ls: ``,
              of: ``,
              s: ``,
              sc: ``,
              sw: 0,
              t: 0,
              tr: 0,
              sz: 0,
              ps: null,
              fillColorAnim: !1,
              strokeColorAnim: !1,
              strokeWidthAnim: !1,
              yOffset: 0,
              finalSize: 0,
              finalText: [],
              finalLineHeight: 0,
              __complete: !1,
            }),
            this.copyData(this.currentData, this.data.d.k[0].s),
            this.searchProperty() || this.completeTextData(this.currentData));
        }
        ((TextProperty.prototype.defaultBoxWidth = [0, 0]),
          (TextProperty.prototype.copyData = function (e, t) {
            for (var n in t)
              Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
            return e;
          }),
          (TextProperty.prototype.setCurrentData = function (e) {
            (e.__complete || this.completeTextData(e),
              (this.currentData = e),
              (this.currentData.boxWidth =
                this.currentData.boxWidth || this.defaultBoxWidth),
              (this._mdf = !0));
          }),
          (TextProperty.prototype.searchProperty = function () {
            return this.searchKeyframes();
          }),
          (TextProperty.prototype.searchKeyframes = function () {
            return (
              (this.kf = this.data.d.k.length > 1),
              this.kf && this.addEffect(this.getKeyframeValue.bind(this)),
              this.kf
            );
          }),
          (TextProperty.prototype.addEffect = function (e) {
            (this.effectsSequence.push(e), this.elem.addDynamicProperty(this));
          }),
          (TextProperty.prototype.getValue = function (e) {
            if (
              (this.elem.globalData.frameId !== this.frameId &&
                this.effectsSequence.length) ||
              e
            ) {
              this.currentData.t = this.data.d.k[this.keysIndex].s.t;
              var t = this.currentData,
                n = this.keysIndex;
              if (this.lock) {
                this.setCurrentData(this.currentData);
                return;
              }
              ((this.lock = !0), (this._mdf = !1));
              var r,
                i = this.effectsSequence.length,
                a = e || this.data.d.k[this.keysIndex].s;
              for (r = 0; r < i; r += 1)
                a =
                  n === this.keysIndex
                    ? this.effectsSequence[r](this.currentData, a.t)
                    : this.effectsSequence[r](a, a.t);
              (t !== a && this.setCurrentData(a),
                (this.v = this.currentData),
                (this.pv = this.v),
                (this.lock = !1),
                (this.frameId = this.elem.globalData.frameId));
            }
          }),
          (TextProperty.prototype.getKeyframeValue = function () {
            for (
              var e = this.data.d.k,
                t = this.elem.comp.renderedFrame,
                n = 0,
                r = e.length;
              n <= r - 1 && !(n === r - 1 || e[n + 1].t > t);

            )
              n += 1;
            return (
              this.keysIndex !== n && (this.keysIndex = n),
              this.data.d.k[this.keysIndex].s
            );
          }),
          (TextProperty.prototype.buildFinalText = function (e) {
            for (
              var t = [], n = 0, r = e.length, i, a, o = !1, s = !1, c = ``;
              n < r;

            )
              ((o = s),
                (s = !1),
                (i = e.charCodeAt(n)),
                (c = e.charAt(n)),
                FontManager.isCombinedCharacter(i)
                  ? (o = !0)
                  : i >= 55296 && i <= 56319
                    ? FontManager.isRegionalFlag(e, n)
                      ? (c = e.substr(n, 14))
                      : ((a = e.charCodeAt(n + 1)),
                        a >= 56320 &&
                          a <= 57343 &&
                          (FontManager.isModifier(i, a)
                            ? ((c = e.substr(n, 2)), (o = !0))
                            : (c = FontManager.isFlagEmoji(e.substr(n, 4))
                                ? e.substr(n, 4)
                                : e.substr(n, 2))))
                    : i > 56319
                      ? ((a = e.charCodeAt(n + 1)),
                        FontManager.isVariationSelector(i) && (o = !0))
                      : FontManager.isZeroWidthJoiner(i) &&
                        ((o = !0), (s = !0)),
                o ? ((t[t.length - 1] += c), (o = !1)) : t.push(c),
                (n += c.length));
            return t;
          }),
          (TextProperty.prototype.completeTextData = function (e) {
            e.__complete = !0;
            var t = this.elem.globalData.fontManager,
              n = this.data,
              r = [],
              i,
              a,
              o,
              s = 0,
              c,
              l = n.m.g,
              u = 0,
              d = 0,
              f = 0,
              p = [],
              m = 0,
              h = 0,
              g,
              _,
              v = t.getFontByName(e.f),
              y,
              b = 0,
              x = getFontProperties(v);
            ((e.fWeight = x.weight),
              (e.fStyle = x.style),
              (e.finalSize = e.s),
              (e.finalText = this.buildFinalText(e.t)),
              (a = e.finalText.length),
              (e.finalLineHeight = e.lh));
            var S = (e.tr / 1e3) * e.finalSize,
              C;
            if (e.sz)
              for (var w = !0, T = e.sz[0], E = e.sz[1], D, O; w; ) {
                ((O = this.buildFinalText(e.t)),
                  (D = 0),
                  (m = 0),
                  (a = O.length),
                  (S = (e.tr / 1e3) * e.finalSize));
                var k = -1;
                for (i = 0; i < a; i += 1)
                  ((C = O[i].charCodeAt(0)),
                    (o = !1),
                    O[i] === ` `
                      ? (k = i)
                      : (C === 13 || C === 3) &&
                        ((m = 0),
                        (o = !0),
                        (D += e.finalLineHeight || e.finalSize * 1.2)),
                    t.chars
                      ? ((y = t.getCharData(O[i], v.fStyle, v.fFamily)),
                        (b = o ? 0 : (y.w * e.finalSize) / 100))
                      : (b = t.measureText(O[i], e.f, e.finalSize)),
                    m + b > T && O[i] !== ` `
                      ? (k === -1 ? (a += 1) : (i = k),
                        (D += e.finalLineHeight || e.finalSize * 1.2),
                        O.splice(i, +(k === i), `\r`),
                        (k = -1),
                        (m = 0))
                      : ((m += b), (m += S)));
                ((D += (v.ascent * e.finalSize) / 100),
                  this.canResize && e.finalSize > this.minimumFontSize && E < D
                    ? (--e.finalSize,
                      (e.finalLineHeight = (e.finalSize * e.lh) / e.s))
                    : ((e.finalText = O), (a = e.finalText.length), (w = !1)));
              }
            ((m = -S), (b = 0));
            var A = 0,
              j;
            for (i = 0; i < a; i += 1)
              if (
                ((o = !1),
                (j = e.finalText[i]),
                (C = j.charCodeAt(0)),
                C === 13 || C === 3
                  ? ((A = 0),
                    p.push(m),
                    (h = m > h ? m : h),
                    (m = -2 * S),
                    (c = ``),
                    (o = !0),
                    (f += 1))
                  : (c = j),
                t.chars
                  ? ((y = t.getCharData(
                      j,
                      v.fStyle,
                      t.getFontByName(e.f).fFamily,
                    )),
                    (b = o ? 0 : (y.w * e.finalSize) / 100))
                  : (b = t.measureText(c, e.f, e.finalSize)),
                j === ` ` ? (A += b + S) : ((m += b + S + A), (A = 0)),
                r.push({
                  l: b,
                  an: b,
                  add: u,
                  n: o,
                  anIndexes: [],
                  val: c,
                  line: f,
                  animatorJustifyOffset: 0,
                }),
                l == 2)
              ) {
                if (((u += b), c === `` || c === ` ` || i === a - 1)) {
                  for ((c === `` || c === ` `) && (u -= b); d <= i; )
                    ((r[d].an = u), (r[d].ind = s), (r[d].extra = b), (d += 1));
                  ((s += 1), (u = 0));
                }
              } else if (l == 3) {
                if (((u += b), c === `` || i === a - 1)) {
                  for (c === `` && (u -= b); d <= i; )
                    ((r[d].an = u), (r[d].ind = s), (r[d].extra = b), (d += 1));
                  ((u = 0), (s += 1));
                }
              } else ((r[s].ind = s), (r[s].extra = 0), (s += 1));
            if (((e.l = r), (h = m > h ? m : h), p.push(m), e.sz))
              ((e.boxWidth = e.sz[0]), (e.justifyOffset = 0));
            else
              switch (((e.boxWidth = h), e.j)) {
                case 1:
                  e.justifyOffset = -e.boxWidth;
                  break;
                case 2:
                  e.justifyOffset = -e.boxWidth / 2;
                  break;
                default:
                  e.justifyOffset = 0;
              }
            e.lineWidths = p;
            var M = n.a,
              N,
              P;
            _ = M.length;
            var F,
              I,
              L = [];
            for (g = 0; g < _; g += 1) {
              for (
                N = M[g],
                  N.a.sc && (e.strokeColorAnim = !0),
                  N.a.sw && (e.strokeWidthAnim = !0),
                  (N.a.fc || N.a.fh || N.a.fs || N.a.fb) &&
                    (e.fillColorAnim = !0),
                  I = 0,
                  F = N.s.b,
                  i = 0;
                i < a;
                i += 1
              )
                ((P = r[i]),
                  (P.anIndexes[g] = I),
                  ((F == 1 && P.val !== ``) ||
                    (F == 2 && P.val !== `` && P.val !== ` `) ||
                    (F == 3 && (P.n || P.val == ` ` || i == a - 1)) ||
                    (F == 4 && (P.n || i == a - 1))) &&
                    (N.s.rn === 1 && L.push(I), (I += 1)));
              n.a[g].s.totalChars = I;
              var R = -1,
                z;
              if (N.s.rn === 1)
                for (i = 0; i < a; i += 1)
                  ((P = r[i]),
                    R != P.anIndexes[g] &&
                      ((R = P.anIndexes[g]),
                      (z = L.splice(
                        Math.floor(Math.random() * L.length),
                        1,
                      )[0])),
                    (P.anIndexes[g] = z));
            }
            ((e.yOffset = e.finalLineHeight || e.finalSize * 1.2),
              (e.ls = e.ls || 0),
              (e.ascent = (v.ascent * e.finalSize) / 100));
          }),
          (TextProperty.prototype.updateDocumentData = function (e, t) {
            t = t === void 0 ? this.keysIndex : t;
            var n = this.copyData({}, this.data.d.k[t].s);
            ((n = this.copyData(n, e)),
              (this.data.d.k[t].s = n),
              this.recalculate(t),
              this.setCurrentData(n),
              this.elem.addDynamicProperty(this));
          }),
          (TextProperty.prototype.recalculate = function (e) {
            var t = this.data.d.k[e].s;
            ((t.__complete = !1),
              (this.keysIndex = 0),
              (this._isFirstFrame = !0),
              this.getValue(t));
          }),
          (TextProperty.prototype.canResizeFont = function (e) {
            ((this.canResize = e),
              this.recalculate(this.keysIndex),
              this.elem.addDynamicProperty(this));
          }),
          (TextProperty.prototype.setMinimumFontSize = function (e) {
            ((this.minimumFontSize = Math.floor(e) || 1),
              this.recalculate(this.keysIndex),
              this.elem.addDynamicProperty(this));
          }));
        var TextSelectorProp = (function () {
          var e = Math.max,
            t = Math.min,
            n = Math.floor;
          function r(e, t) {
            ((this._currentTextLength = -1),
              (this.k = !1),
              (this.data = t),
              (this.elem = e),
              (this.comp = e.comp),
              (this.finalS = 0),
              (this.finalE = 0),
              this.initDynamicPropertyContainer(e),
              (this.s = PropertyFactory.getProp(
                e,
                t.s || { k: 0 },
                0,
                0,
                this,
              )),
              (this.e =
                `e` in t
                  ? PropertyFactory.getProp(e, t.e, 0, 0, this)
                  : { v: 100 }),
              (this.o = PropertyFactory.getProp(
                e,
                t.o || { k: 0 },
                0,
                0,
                this,
              )),
              (this.xe = PropertyFactory.getProp(
                e,
                t.xe || { k: 0 },
                0,
                0,
                this,
              )),
              (this.ne = PropertyFactory.getProp(
                e,
                t.ne || { k: 0 },
                0,
                0,
                this,
              )),
              (this.sm = PropertyFactory.getProp(
                e,
                t.sm || { k: 100 },
                0,
                0,
                this,
              )),
              (this.a = PropertyFactory.getProp(e, t.a, 0, 0.01, this)),
              this.dynamicProperties.length || this.getValue());
          }
          ((r.prototype = {
            getMult: function (r) {
              this._currentTextLength !==
                this.elem.textProperty.currentData.l.length && this.getValue();
              var i = 0,
                a = 0,
                o = 1,
                s = 1;
              (this.ne.v > 0 ? (i = this.ne.v / 100) : (a = -this.ne.v / 100),
                this.xe.v > 0
                  ? (o = 1 - this.xe.v / 100)
                  : (s = 1 + this.xe.v / 100));
              var c = BezierFactory.getBezierEasing(i, a, o, s).get,
                l = 0,
                u = this.finalS,
                d = this.finalE,
                f = this.data.sh;
              if (f === 2)
                ((l =
                  d === u
                    ? +(r >= d)
                    : e(0, t(0.5 / (d - u) + (r - u) / (d - u), 1))),
                  (l = c(l)));
              else if (f === 3)
                ((l =
                  d === u
                    ? r >= d
                      ? 0
                      : 1
                    : 1 - e(0, t(0.5 / (d - u) + (r - u) / (d - u), 1))),
                  (l = c(l)));
              else if (f === 4)
                (d === u
                  ? (l = 0)
                  : ((l = e(0, t(0.5 / (d - u) + (r - u) / (d - u), 1))),
                    l < 0.5 ? (l *= 2) : (l = 1 - 2 * (l - 0.5))),
                  (l = c(l)));
              else if (f === 5) {
                if (d === u) l = 0;
                else {
                  var p = d - u;
                  r = t(e(0, r + 0.5 - u), d - u);
                  var m = -p / 2 + r,
                    h = p / 2;
                  l = Math.sqrt(1 - (m * m) / (h * h));
                }
                l = c(l);
              } else
                f === 6
                  ? (d === u
                      ? (l = 0)
                      : ((r = t(e(0, r + 0.5 - u), d - u)),
                        (l =
                          (1 +
                            Math.cos(Math.PI + (Math.PI * 2 * r) / (d - u))) /
                          2)),
                    (l = c(l)))
                  : (r >= n(u) &&
                      (l =
                        r - u < 0
                          ? e(0, t(t(d, 1) - (u - r), 1))
                          : e(0, t(d - r, 1))),
                    (l = c(l)));
              if (this.sm.v !== 100) {
                var g = this.sm.v * 0.01;
                g === 0 && (g = 1e-8);
                var _ = 0.5 - g * 0.5;
                l < _ ? (l = 0) : ((l = (l - _) / g), l > 1 && (l = 1));
              }
              return l * this.a.v;
            },
            getValue: function (e) {
              (this.iterateDynamicProperties(),
                (this._mdf = e || this._mdf),
                (this._currentTextLength =
                  this.elem.textProperty.currentData.l.length || 0),
                e && this.data.r === 2 && (this.e.v = this._currentTextLength));
              var t = this.data.r === 2 ? 1 : 100 / this.data.totalChars,
                n = this.o.v / t,
                r = this.s.v / t + n,
                i = this.e.v / t + n;
              if (r > i) {
                var a = r;
                ((r = i), (i = a));
              }
              ((this.finalS = r), (this.finalE = i));
            },
          }),
            extendPrototype([DynamicPropertyContainer], r));
          function i(e, t, n) {
            return new r(e, t, n);
          }
          return { getTextSelectorProp: i };
        })();
        function TextAnimatorDataProperty(e, t, n) {
          var r = { propType: !1 },
            i = PropertyFactory.getProp,
            a = t.a;
          ((this.a = {
            r: a.r ? i(e, a.r, 0, degToRads, n) : r,
            rx: a.rx ? i(e, a.rx, 0, degToRads, n) : r,
            ry: a.ry ? i(e, a.ry, 0, degToRads, n) : r,
            sk: a.sk ? i(e, a.sk, 0, degToRads, n) : r,
            sa: a.sa ? i(e, a.sa, 0, degToRads, n) : r,
            s: a.s ? i(e, a.s, 1, 0.01, n) : r,
            a: a.a ? i(e, a.a, 1, 0, n) : r,
            o: a.o ? i(e, a.o, 0, 0.01, n) : r,
            p: a.p ? i(e, a.p, 1, 0, n) : r,
            sw: a.sw ? i(e, a.sw, 0, 0, n) : r,
            sc: a.sc ? i(e, a.sc, 1, 0, n) : r,
            fc: a.fc ? i(e, a.fc, 1, 0, n) : r,
            fh: a.fh ? i(e, a.fh, 0, 0, n) : r,
            fs: a.fs ? i(e, a.fs, 0, 0.01, n) : r,
            fb: a.fb ? i(e, a.fb, 0, 0.01, n) : r,
            t: a.t ? i(e, a.t, 0, 0, n) : r,
          }),
            (this.s = TextSelectorProp.getTextSelectorProp(e, t.s, n)),
            (this.s.t = t.s.t));
        }
        function TextAnimatorProperty(e, t, n) {
          ((this._isFirstFrame = !0),
            (this._hasMaskedPath = !1),
            (this._frameId = -1),
            (this._textData = e),
            (this._renderType = t),
            (this._elem = n),
            (this._animatorsData = createSizedArray(this._textData.a.length)),
            (this._pathData = {}),
            (this._moreOptions = { alignment: {} }),
            (this.renderedLetters = []),
            (this.lettersChangedFlag = !1),
            this.initDynamicPropertyContainer(n));
        }
        ((TextAnimatorProperty.prototype.searchProperties = function () {
          var e,
            t = this._textData.a.length,
            n,
            r = PropertyFactory.getProp;
          for (e = 0; e < t; e += 1)
            ((n = this._textData.a[e]),
              (this._animatorsData[e] = new TextAnimatorDataProperty(
                this._elem,
                n,
                this,
              )));
          (this._textData.p && `m` in this._textData.p
            ? ((this._pathData = {
                a: r(this._elem, this._textData.p.a, 0, 0, this),
                f: r(this._elem, this._textData.p.f, 0, 0, this),
                l: r(this._elem, this._textData.p.l, 0, 0, this),
                r: r(this._elem, this._textData.p.r, 0, 0, this),
                p: r(this._elem, this._textData.p.p, 0, 0, this),
                m: this._elem.maskManager.getMaskProperty(this._textData.p.m),
              }),
              (this._hasMaskedPath = !0))
            : (this._hasMaskedPath = !1),
            (this._moreOptions.alignment = r(
              this._elem,
              this._textData.m.a,
              1,
              0,
              this,
            )));
        }),
          (TextAnimatorProperty.prototype.getMeasures = function (e, t) {
            if (
              ((this.lettersChangedFlag = t),
              this._mdf ||
                this._isFirstFrame ||
                t ||
                (this._hasMaskedPath && this._pathData.m._mdf))
            ) {
              this._isFirstFrame = !1;
              var n = this._moreOptions.alignment.v,
                r = this._animatorsData,
                i = this._textData,
                a = this.mHelper,
                o = this._renderType,
                s = this.renderedLetters.length,
                c,
                l,
                u,
                d,
                f = e.l,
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
                D;
              if (this._hasMaskedPath) {
                if (
                  ((D = this._pathData.m),
                  !this._pathData.n || this._pathData._mdf)
                ) {
                  var O = D.v;
                  (this._pathData.r.v && (O = O.reverse()),
                    (p = { tLength: 0, segments: [] }),
                    (d = O._length - 1));
                  var k;
                  for (w = 0, u = 0; u < d; u += 1)
                    ((k = bez.buildBezierData(
                      O.v[u],
                      O.v[u + 1],
                      [O.o[u][0] - O.v[u][0], O.o[u][1] - O.v[u][1]],
                      [
                        O.i[u + 1][0] - O.v[u + 1][0],
                        O.i[u + 1][1] - O.v[u + 1][1],
                      ],
                    )),
                      (p.tLength += k.segmentLength),
                      p.segments.push(k),
                      (w += k.segmentLength));
                  ((u = d),
                    D.v.c &&
                      ((k = bez.buildBezierData(
                        O.v[u],
                        O.v[0],
                        [O.o[u][0] - O.v[u][0], O.o[u][1] - O.v[u][1]],
                        [O.i[0][0] - O.v[0][0], O.i[0][1] - O.v[0][1]],
                      )),
                      (p.tLength += k.segmentLength),
                      p.segments.push(k),
                      (w += k.segmentLength)),
                    (this._pathData.pi = p));
                }
                if (
                  ((p = this._pathData.pi),
                  (m = this._pathData.f.v),
                  (y = 0),
                  (v = 1),
                  (g = 0),
                  (_ = !0),
                  (S = p.segments),
                  m < 0 && D.v.c)
                )
                  for (
                    p.tLength < Math.abs(m) && (m = -Math.abs(m) % p.tLength),
                      y = S.length - 1,
                      x = S[y].points,
                      v = x.length - 1;
                    m < 0;

                  )
                    ((m += x[v].partialLength),
                      --v,
                      v < 0 && (--y, (x = S[y].points), (v = x.length - 1)));
                ((x = S[y].points),
                  (b = x[v - 1]),
                  (h = x[v]),
                  (C = h.partialLength));
              }
              ((d = f.length), (c = 0), (l = 0));
              var A = e.finalSize * 1.2 * 0.714,
                j = !0,
                M,
                N,
                P,
                F = r.length,
                I,
                L,
                R = -1,
                z,
                B,
                ee,
                te = m,
                ne = y,
                re = v,
                ie = -1,
                V,
                H,
                U,
                W,
                G,
                K,
                ae,
                q,
                J = ``,
                Y = this.defaultPropsArray,
                X;
              if (e.j === 2 || e.j === 1) {
                var Z = 0,
                  oe = 0,
                  se = e.j === 2 ? -0.5 : -1,
                  Q = 0,
                  ce = !0;
                for (u = 0; u < d; u += 1)
                  if (f[u].n) {
                    for (Z && (Z += oe); Q < u; )
                      ((f[Q].animatorJustifyOffset = Z), (Q += 1));
                    ((Z = 0), (ce = !0));
                  } else {
                    for (P = 0; P < F; P += 1)
                      ((M = r[P].a),
                        M.t.propType &&
                          (ce && e.j === 2 && (oe += M.t.v * se),
                          (N = r[P].s),
                          (L = N.getMult(
                            f[u].anIndexes[P],
                            i.a[P].s.totalChars,
                          )),
                          L.length
                            ? (Z += M.t.v * L[0] * se)
                            : (Z += M.t.v * L * se)));
                    ce = !1;
                  }
                for (Z && (Z += oe); Q < u; )
                  ((f[Q].animatorJustifyOffset = Z), (Q += 1));
              }
              for (u = 0; u < d; u += 1) {
                if ((a.reset(), (V = 1), f[u].n))
                  ((c = 0),
                    (l += e.yOffset),
                    (l += +!!j),
                    (m = te),
                    (j = !1),
                    this._hasMaskedPath &&
                      ((y = ne),
                      (v = re),
                      (x = S[y].points),
                      (b = x[v - 1]),
                      (h = x[v]),
                      (C = h.partialLength),
                      (g = 0)),
                    (J = ``),
                    (q = ``),
                    (K = ``),
                    (X = ``),
                    (Y = this.defaultPropsArray));
                else {
                  if (this._hasMaskedPath) {
                    if (ie !== f[u].line) {
                      switch (e.j) {
                        case 1:
                          m += w - e.lineWidths[f[u].line];
                          break;
                        case 2:
                          m += (w - e.lineWidths[f[u].line]) / 2;
                      }
                      ie = f[u].line;
                    }
                    (R !== f[u].ind &&
                      (f[R] && (m += f[R].extra),
                      (m += f[u].an / 2),
                      (R = f[u].ind)),
                      (m += n[0] * f[u].an * 0.005));
                    var $ = 0;
                    for (P = 0; P < F; P += 1)
                      ((M = r[P].a),
                        M.p.propType &&
                          ((N = r[P].s),
                          (L = N.getMult(
                            f[u].anIndexes[P],
                            i.a[P].s.totalChars,
                          )),
                          L.length
                            ? ($ += M.p.v[0] * L[0])
                            : ($ += M.p.v[0] * L)),
                        M.a.propType &&
                          ((N = r[P].s),
                          (L = N.getMult(
                            f[u].anIndexes[P],
                            i.a[P].s.totalChars,
                          )),
                          L.length
                            ? ($ += M.a.v[0] * L[0])
                            : ($ += M.a.v[0] * L)));
                    for (
                      _ = !0,
                        this._pathData.a.v &&
                          ((m =
                            f[0].an * 0.5 +
                            ((w -
                              this._pathData.f.v -
                              f[0].an * 0.5 -
                              f[f.length - 1].an * 0.5) *
                              R) /
                              (d - 1)),
                          (m += this._pathData.f.v));
                      _;

                    )
                      g + C >= m + $ || !x
                        ? ((T = (m + $ - g) / h.partialLength),
                          (B = b.point[0] + (h.point[0] - b.point[0]) * T),
                          (ee = b.point[1] + (h.point[1] - b.point[1]) * T),
                          a.translate(
                            -n[0] * f[u].an * 0.005,
                            -(n[1] * A) * 0.01,
                          ),
                          (_ = !1))
                        : x &&
                          ((g += h.partialLength),
                          (v += 1),
                          v >= x.length &&
                            ((v = 0),
                            (y += 1),
                            S[y]
                              ? (x = S[y].points)
                              : D.v.c
                                ? ((v = 0), (y = 0), (x = S[y].points))
                                : ((g -= h.partialLength), (x = null))),
                          x && ((b = h), (h = x[v]), (C = h.partialLength)));
                    ((z = f[u].an / 2 - f[u].add), a.translate(-z, 0, 0));
                  } else
                    ((z = f[u].an / 2 - f[u].add),
                      a.translate(-z, 0, 0),
                      a.translate(
                        -n[0] * f[u].an * 0.005,
                        -n[1] * A * 0.01,
                        0,
                      ));
                  for (P = 0; P < F; P += 1)
                    ((M = r[P].a),
                      M.t.propType &&
                        ((N = r[P].s),
                        (L = N.getMult(f[u].anIndexes[P], i.a[P].s.totalChars)),
                        (c !== 0 || e.j !== 0) &&
                          (this._hasMaskedPath
                            ? L.length
                              ? (m += M.t.v * L[0])
                              : (m += M.t.v * L)
                            : L.length
                              ? (c += M.t.v * L[0])
                              : (c += M.t.v * L))));
                  for (
                    e.strokeWidthAnim && (U = e.sw || 0),
                      e.strokeColorAnim &&
                        (H = e.sc ? [e.sc[0], e.sc[1], e.sc[2]] : [0, 0, 0]),
                      e.fillColorAnim &&
                        e.fc &&
                        (W = [e.fc[0], e.fc[1], e.fc[2]]),
                      P = 0;
                    P < F;
                    P += 1
                  )
                    ((M = r[P].a),
                      M.a.propType &&
                        ((N = r[P].s),
                        (L = N.getMult(f[u].anIndexes[P], i.a[P].s.totalChars)),
                        L.length
                          ? a.translate(
                              -M.a.v[0] * L[0],
                              -M.a.v[1] * L[1],
                              M.a.v[2] * L[2],
                            )
                          : a.translate(
                              -M.a.v[0] * L,
                              -M.a.v[1] * L,
                              M.a.v[2] * L,
                            )));
                  for (P = 0; P < F; P += 1)
                    ((M = r[P].a),
                      M.s.propType &&
                        ((N = r[P].s),
                        (L = N.getMult(f[u].anIndexes[P], i.a[P].s.totalChars)),
                        L.length
                          ? a.scale(
                              1 + (M.s.v[0] - 1) * L[0],
                              1 + (M.s.v[1] - 1) * L[1],
                              1,
                            )
                          : a.scale(
                              1 + (M.s.v[0] - 1) * L,
                              1 + (M.s.v[1] - 1) * L,
                              1,
                            )));
                  for (P = 0; P < F; P += 1) {
                    if (
                      ((M = r[P].a),
                      (N = r[P].s),
                      (L = N.getMult(f[u].anIndexes[P], i.a[P].s.totalChars)),
                      M.sk.propType &&
                        (L.length
                          ? a.skewFromAxis(-M.sk.v * L[0], M.sa.v * L[1])
                          : a.skewFromAxis(-M.sk.v * L, M.sa.v * L)),
                      M.r.propType &&
                        (L.length
                          ? a.rotateZ(-M.r.v * L[2])
                          : a.rotateZ(-M.r.v * L)),
                      M.ry.propType &&
                        (L.length
                          ? a.rotateY(M.ry.v * L[1])
                          : a.rotateY(M.ry.v * L)),
                      M.rx.propType &&
                        (L.length
                          ? a.rotateX(M.rx.v * L[0])
                          : a.rotateX(M.rx.v * L)),
                      M.o.propType &&
                        (L.length
                          ? (V += (M.o.v * L[0] - V) * L[0])
                          : (V += (M.o.v * L - V) * L)),
                      e.strokeWidthAnim &&
                        M.sw.propType &&
                        (L.length ? (U += M.sw.v * L[0]) : (U += M.sw.v * L)),
                      e.strokeColorAnim && M.sc.propType)
                    )
                      for (G = 0; G < 3; G += 1)
                        L.length
                          ? (H[G] += (M.sc.v[G] - H[G]) * L[0])
                          : (H[G] += (M.sc.v[G] - H[G]) * L);
                    if (e.fillColorAnim && e.fc) {
                      if (M.fc.propType)
                        for (G = 0; G < 3; G += 1)
                          L.length
                            ? (W[G] += (M.fc.v[G] - W[G]) * L[0])
                            : (W[G] += (M.fc.v[G] - W[G]) * L);
                      (M.fh.propType &&
                        (W = L.length
                          ? addHueToRGB(W, M.fh.v * L[0])
                          : addHueToRGB(W, M.fh.v * L)),
                        M.fs.propType &&
                          (W = L.length
                            ? addSaturationToRGB(W, M.fs.v * L[0])
                            : addSaturationToRGB(W, M.fs.v * L)),
                        M.fb.propType &&
                          (W = L.length
                            ? addBrightnessToRGB(W, M.fb.v * L[0])
                            : addBrightnessToRGB(W, M.fb.v * L)));
                    }
                  }
                  for (P = 0; P < F; P += 1)
                    ((M = r[P].a),
                      M.p.propType &&
                        ((N = r[P].s),
                        (L = N.getMult(f[u].anIndexes[P], i.a[P].s.totalChars)),
                        this._hasMaskedPath
                          ? L.length
                            ? a.translate(0, M.p.v[1] * L[0], -M.p.v[2] * L[1])
                            : a.translate(0, M.p.v[1] * L, -M.p.v[2] * L)
                          : L.length
                            ? a.translate(
                                M.p.v[0] * L[0],
                                M.p.v[1] * L[1],
                                -M.p.v[2] * L[2],
                              )
                            : a.translate(
                                M.p.v[0] * L,
                                M.p.v[1] * L,
                                -M.p.v[2] * L,
                              )));
                  if (
                    (e.strokeWidthAnim && (K = U < 0 ? 0 : U),
                    e.strokeColorAnim &&
                      (ae =
                        `rgb(` +
                        Math.round(H[0] * 255) +
                        `,` +
                        Math.round(H[1] * 255) +
                        `,` +
                        Math.round(H[2] * 255) +
                        `)`),
                    e.fillColorAnim &&
                      e.fc &&
                      (q =
                        `rgb(` +
                        Math.round(W[0] * 255) +
                        `,` +
                        Math.round(W[1] * 255) +
                        `,` +
                        Math.round(W[2] * 255) +
                        `)`),
                    this._hasMaskedPath)
                  ) {
                    if (
                      (a.translate(0, -e.ls),
                      a.translate(0, n[1] * A * 0.01 + l, 0),
                      this._pathData.p.v)
                    ) {
                      E = (h.point[1] - b.point[1]) / (h.point[0] - b.point[0]);
                      var le = (Math.atan(E) * 180) / Math.PI;
                      (h.point[0] < b.point[0] && (le += 180),
                        a.rotate((-le * Math.PI) / 180));
                    }
                    (a.translate(B, ee, 0),
                      (m -= n[0] * f[u].an * 0.005),
                      f[u + 1] &&
                        R !== f[u + 1].ind &&
                        ((m += f[u].an / 2),
                        (m += e.tr * 0.001 * e.finalSize)));
                  } else {
                    switch (
                      (a.translate(c, l, 0),
                      e.ps && a.translate(e.ps[0], e.ps[1] + e.ascent, 0),
                      e.j)
                    ) {
                      case 1:
                        a.translate(
                          f[u].animatorJustifyOffset +
                            e.justifyOffset +
                            (e.boxWidth - e.lineWidths[f[u].line]),
                          0,
                          0,
                        );
                        break;
                      case 2:
                        a.translate(
                          f[u].animatorJustifyOffset +
                            e.justifyOffset +
                            (e.boxWidth - e.lineWidths[f[u].line]) / 2,
                          0,
                          0,
                        );
                    }
                    (a.translate(0, -e.ls),
                      a.translate(z, 0, 0),
                      a.translate(n[0] * f[u].an * 0.005, n[1] * A * 0.01, 0),
                      (c += f[u].l + e.tr * 0.001 * e.finalSize));
                  }
                  (o === `html`
                    ? (J = a.toCSS())
                    : o === `svg`
                      ? (J = a.to2dCSS())
                      : (Y = [
                          a.props[0],
                          a.props[1],
                          a.props[2],
                          a.props[3],
                          a.props[4],
                          a.props[5],
                          a.props[6],
                          a.props[7],
                          a.props[8],
                          a.props[9],
                          a.props[10],
                          a.props[11],
                          a.props[12],
                          a.props[13],
                          a.props[14],
                          a.props[15],
                        ]),
                    (X = V));
                }
                s <= u
                  ? ((I = new LetterProps(X, K, ae, q, J, Y)),
                    this.renderedLetters.push(I),
                    (s += 1),
                    (this.lettersChangedFlag = !0))
                  : ((I = this.renderedLetters[u]),
                    (this.lettersChangedFlag =
                      I.update(X, K, ae, q, J, Y) || this.lettersChangedFlag));
              }
            }
          }),
          (TextAnimatorProperty.prototype.getValue = function () {
            this._elem.globalData.frameId !== this._frameId &&
              ((this._frameId = this._elem.globalData.frameId),
              this.iterateDynamicProperties());
          }),
          (TextAnimatorProperty.prototype.mHelper = new Matrix()),
          (TextAnimatorProperty.prototype.defaultPropsArray = []),
          extendPrototype([DynamicPropertyContainer], TextAnimatorProperty));
        function ITextElement() {}
        ((ITextElement.prototype.initElement = function (e, t, n) {
          ((this.lettersChangedFlag = !0),
            this.initFrame(),
            this.initBaseData(e, t, n),
            (this.textProperty = new TextProperty(
              this,
              e.t,
              this.dynamicProperties,
            )),
            (this.textAnimator = new TextAnimatorProperty(
              e.t,
              this.renderType,
              this,
            )),
            this.initTransform(e, t, n),
            this.initHierarchy(),
            this.initRenderable(),
            this.initRendererElement(),
            this.createContainerElements(),
            this.createRenderableComponents(),
            this.createContent(),
            this.hide(),
            this.textAnimator.searchProperties(this.dynamicProperties));
        }),
          (ITextElement.prototype.prepareFrame = function (e) {
            ((this._mdf = !1),
              this.prepareRenderableFrame(e),
              this.prepareProperties(e, this.isInRange));
          }),
          (ITextElement.prototype.createPathShape = function (e, t) {
            var n,
              r = t.length,
              i,
              a = ``;
            for (n = 0; n < r; n += 1)
              t[n].ty === `sh` &&
                ((i = t[n].ks.k),
                (a += buildShapeString(i, i.i.length, !0, e)));
            return a;
          }),
          (ITextElement.prototype.updateDocumentData = function (e, t) {
            this.textProperty.updateDocumentData(e, t);
          }),
          (ITextElement.prototype.canResizeFont = function (e) {
            this.textProperty.canResizeFont(e);
          }),
          (ITextElement.prototype.setMinimumFontSize = function (e) {
            this.textProperty.setMinimumFontSize(e);
          }),
          (ITextElement.prototype.applyTextPropertiesToMatrix = function (
            e,
            t,
            n,
            r,
            i,
          ) {
            switch (
              (e.ps && t.translate(e.ps[0], e.ps[1] + e.ascent, 0),
              t.translate(0, -e.ls, 0),
              e.j)
            ) {
              case 1:
                t.translate(
                  e.justifyOffset + (e.boxWidth - e.lineWidths[n]),
                  0,
                  0,
                );
                break;
              case 2:
                t.translate(
                  e.justifyOffset + (e.boxWidth - e.lineWidths[n]) / 2,
                  0,
                  0,
                );
            }
            t.translate(r, i, 0);
          }),
          (ITextElement.prototype.buildColor = function (e) {
            return (
              `rgb(` +
              Math.round(e[0] * 255) +
              `,` +
              Math.round(e[1] * 255) +
              `,` +
              Math.round(e[2] * 255) +
              `)`
            );
          }),
          (ITextElement.prototype.emptyProp = new LetterProps()),
          (ITextElement.prototype.destroy = function () {}),
          (ITextElement.prototype.validateText = function () {
            (this.textProperty._mdf || this.textProperty._isFirstFrame) &&
              (this.buildNewText(),
              (this.textProperty._isFirstFrame = !1),
              (this.textProperty._mdf = !1));
          }));
        var emptyShapeData = { shapes: [] };
        function SVGTextLottieElement(e, t, n) {
          ((this.textSpans = []),
            (this.renderType = `svg`),
            this.initElement(e, t, n));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            SVGBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableDOMElement,
            ITextElement,
          ],
          SVGTextLottieElement,
        ),
          (SVGTextLottieElement.prototype.createContent = function () {
            this.data.singleShape &&
              !this.globalData.fontManager.chars &&
              (this.textContainer = createNS(`text`));
          }),
          (SVGTextLottieElement.prototype.buildTextContents = function (e) {
            for (var t = 0, n = e.length, r = [], i = ``; t < n; )
              (e[t] === `\r` || e[t] === ``
                ? (r.push(i), (i = ``))
                : (i += e[t]),
                (t += 1));
            return (r.push(i), r);
          }),
          (SVGTextLottieElement.prototype.buildShapeData = function (e, t) {
            if (e.shapes && e.shapes.length) {
              var n = e.shapes[0];
              if (n.it) {
                var r = n.it[n.it.length - 1];
                r.s && ((r.s.k[0] = t), (r.s.k[1] = t));
              }
            }
            return e;
          }),
          (SVGTextLottieElement.prototype.buildNewText = function () {
            this.addDynamicProperty(this);
            var e,
              t,
              n = this.textProperty.currentData;
            ((this.renderedLetters = createSizedArray(n ? n.l.length : 0)),
              n.fc
                ? this.layerElement.setAttribute(`fill`, this.buildColor(n.fc))
                : this.layerElement.setAttribute(`fill`, `rgba(0,0,0,0)`),
              n.sc &&
                (this.layerElement.setAttribute(
                  `stroke`,
                  this.buildColor(n.sc),
                ),
                this.layerElement.setAttribute(`stroke-width`, n.sw)),
              this.layerElement.setAttribute(`font-size`, n.finalSize));
            var r = this.globalData.fontManager.getFontByName(n.f);
            if (r.fClass) this.layerElement.setAttribute(`class`, r.fClass);
            else {
              this.layerElement.setAttribute(`font-family`, r.fFamily);
              var i = n.fWeight,
                a = n.fStyle;
              (this.layerElement.setAttribute(`font-style`, a),
                this.layerElement.setAttribute(`font-weight`, i));
            }
            this.layerElement.setAttribute(`aria-label`, n.t);
            var o = n.l || [],
              s = !!this.globalData.fontManager.chars;
            t = o.length;
            var c,
              l = this.mHelper,
              u = ``,
              d = this.data.singleShape,
              f = 0,
              p = 0,
              m = !0,
              h = n.tr * 0.001 * n.finalSize;
            if (d && !s && !n.sz) {
              var g = this.textContainer,
                _ = `start`;
              switch (n.j) {
                case 1:
                  _ = `end`;
                  break;
                case 2:
                  _ = `middle`;
                  break;
                default:
                  _ = `start`;
              }
              (g.setAttribute(`text-anchor`, _),
                g.setAttribute(`letter-spacing`, h));
              var v = this.buildTextContents(n.finalText);
              for (
                t = v.length, p = n.ps ? n.ps[1] + n.ascent : 0, e = 0;
                e < t;
                e += 1
              )
                ((c = this.textSpans[e].span || createNS(`tspan`)),
                  (c.textContent = v[e]),
                  c.setAttribute(`x`, 0),
                  c.setAttribute(`y`, p),
                  (c.style.display = `inherit`),
                  g.appendChild(c),
                  this.textSpans[e] ||
                    (this.textSpans[e] = { span: null, glyph: null }),
                  (this.textSpans[e].span = c),
                  (p += n.finalLineHeight));
              this.layerElement.appendChild(g);
            } else {
              var y = this.textSpans.length,
                b;
              for (e = 0; e < t; e += 1) {
                if (
                  (this.textSpans[e] ||
                    (this.textSpans[e] = {
                      span: null,
                      childSpan: null,
                      glyph: null,
                    }),
                  !s || !d || e === 0)
                ) {
                  if (
                    ((c =
                      y > e
                        ? this.textSpans[e].span
                        : createNS(s ? `g` : `text`)),
                    y <= e)
                  ) {
                    if (
                      (c.setAttribute(`stroke-linecap`, `butt`),
                      c.setAttribute(`stroke-linejoin`, `round`),
                      c.setAttribute(`stroke-miterlimit`, `4`),
                      (this.textSpans[e].span = c),
                      s)
                    ) {
                      var x = createNS(`g`);
                      (c.appendChild(x), (this.textSpans[e].childSpan = x));
                    }
                    ((this.textSpans[e].span = c),
                      this.layerElement.appendChild(c));
                  }
                  c.style.display = `inherit`;
                }
                if (
                  (l.reset(),
                  d &&
                    (o[e].n &&
                      ((f = -h), (p += n.yOffset), (p += +!!m), (m = !1)),
                    this.applyTextPropertiesToMatrix(n, l, o[e].line, f, p),
                    (f += o[e].l || 0),
                    (f += h)),
                  s)
                ) {
                  b = this.globalData.fontManager.getCharData(
                    n.finalText[e],
                    r.fStyle,
                    this.globalData.fontManager.getFontByName(n.f).fFamily,
                  );
                  var S;
                  if (b.t === 1)
                    S = new SVGCompElement(b.data, this.globalData, this);
                  else {
                    var C = emptyShapeData;
                    (b.data &&
                      b.data.shapes &&
                      (C = this.buildShapeData(b.data, n.finalSize)),
                      (S = new SVGShapeElement(C, this.globalData, this)));
                  }
                  if (this.textSpans[e].glyph) {
                    var w = this.textSpans[e].glyph;
                    (this.textSpans[e].childSpan.removeChild(w.layerElement),
                      w.destroy());
                  }
                  ((this.textSpans[e].glyph = S),
                    (S._debug = !0),
                    S.prepareFrame(0),
                    S.renderFrame(),
                    this.textSpans[e].childSpan.appendChild(S.layerElement),
                    b.t === 1 &&
                      this.textSpans[e].childSpan.setAttribute(
                        `transform`,
                        `scale(` +
                          n.finalSize / 100 +
                          `,` +
                          n.finalSize / 100 +
                          `)`,
                      ));
                } else
                  (d &&
                    c.setAttribute(
                      `transform`,
                      `translate(` + l.props[12] + `,` + l.props[13] + `)`,
                    ),
                    (c.textContent = o[e].val),
                    c.setAttributeNS(
                      `http://www.w3.org/XML/1998/namespace`,
                      `xml:space`,
                      `preserve`,
                    ));
              }
              d && c && c.setAttribute(`d`, u);
            }
            for (; e < this.textSpans.length; )
              ((this.textSpans[e].span.style.display = `none`), (e += 1));
            this._sizeChanged = !0;
          }),
          (SVGTextLottieElement.prototype.sourceRectAtTime = function () {
            if (
              (this.prepareFrame(this.comp.renderedFrame - this.data.st),
              this.renderInnerContent(),
              this._sizeChanged)
            ) {
              this._sizeChanged = !1;
              var e = this.layerElement.getBBox();
              this.bbox = {
                top: e.y,
                left: e.x,
                width: e.width,
                height: e.height,
              };
            }
            return this.bbox;
          }),
          (SVGTextLottieElement.prototype.getValue = function () {
            var e,
              t = this.textSpans.length,
              n;
            for (
              this.renderedFrame = this.comp.renderedFrame, e = 0;
              e < t;
              e += 1
            )
              ((n = this.textSpans[e].glyph),
                n &&
                  (n.prepareFrame(this.comp.renderedFrame - this.data.st),
                  n._mdf && (this._mdf = !0)));
          }),
          (SVGTextLottieElement.prototype.renderInnerContent = function () {
            if (
              (this.validateText(),
              (!this.data.singleShape || this._mdf) &&
                (this.textAnimator.getMeasures(
                  this.textProperty.currentData,
                  this.lettersChangedFlag,
                ),
                this.lettersChangedFlag ||
                  this.textAnimator.lettersChangedFlag))
            ) {
              this._sizeChanged = !0;
              var e,
                t,
                n = this.textAnimator.renderedLetters,
                r = this.textProperty.currentData.l;
              t = r.length;
              var i, a, o;
              for (e = 0; e < t; e += 1)
                r[e].n ||
                  ((i = n[e]),
                  (a = this.textSpans[e].span),
                  (o = this.textSpans[e].glyph),
                  o && o.renderFrame(),
                  i._mdf.m && a.setAttribute(`transform`, i.m),
                  i._mdf.o && a.setAttribute(`opacity`, i.o),
                  i._mdf.sw && a.setAttribute(`stroke-width`, i.sw),
                  i._mdf.sc && a.setAttribute(`stroke`, i.sc),
                  i._mdf.fc && a.setAttribute(`fill`, i.fc));
            }
          }));
        function ISolidElement(e, t, n) {
          this.initElement(e, t, n);
        }
        (extendPrototype([IImageElement], ISolidElement),
          (ISolidElement.prototype.createContent = function () {
            var e = createNS(`rect`);
            (e.setAttribute(`width`, this.data.sw),
              e.setAttribute(`height`, this.data.sh),
              e.setAttribute(`fill`, this.data.sc),
              this.layerElement.appendChild(e));
          }));
        function NullElement(e, t, n) {
          (this.initFrame(),
            this.initBaseData(e, t, n),
            this.initFrame(),
            this.initTransform(e, t, n),
            this.initHierarchy());
        }
        ((NullElement.prototype.prepareFrame = function (e) {
          this.prepareProperties(e, !0);
        }),
          (NullElement.prototype.renderFrame = function () {}),
          (NullElement.prototype.getBaseElement = function () {
            return null;
          }),
          (NullElement.prototype.destroy = function () {}),
          (NullElement.prototype.sourceRectAtTime = function () {}),
          (NullElement.prototype.hide = function () {}),
          extendPrototype(
            [BaseElement, TransformElement, HierarchyElement, FrameElement],
            NullElement,
          ));
        function SVGRendererBase() {}
        (extendPrototype([BaseRenderer], SVGRendererBase),
          (SVGRendererBase.prototype.createNull = function (e) {
            return new NullElement(e, this.globalData, this);
          }),
          (SVGRendererBase.prototype.createShape = function (e) {
            return new SVGShapeElement(e, this.globalData, this);
          }),
          (SVGRendererBase.prototype.createText = function (e) {
            return new SVGTextLottieElement(e, this.globalData, this);
          }),
          (SVGRendererBase.prototype.createImage = function (e) {
            return new IImageElement(e, this.globalData, this);
          }),
          (SVGRendererBase.prototype.createSolid = function (e) {
            return new ISolidElement(e, this.globalData, this);
          }),
          (SVGRendererBase.prototype.configAnimation = function (e) {
            (this.svgElement.setAttribute(
              `xmlns`,
              `http://www.w3.org/2000/svg`,
            ),
              this.svgElement.setAttribute(
                `xmlns:xlink`,
                `http://www.w3.org/1999/xlink`,
              ),
              this.renderConfig.viewBoxSize
                ? this.svgElement.setAttribute(
                    `viewBox`,
                    this.renderConfig.viewBoxSize,
                  )
                : this.svgElement.setAttribute(
                    `viewBox`,
                    `0 0 ` + e.w + ` ` + e.h,
                  ),
              this.renderConfig.viewBoxOnly ||
                (this.svgElement.setAttribute(`width`, e.w),
                this.svgElement.setAttribute(`height`, e.h),
                (this.svgElement.style.width = `100%`),
                (this.svgElement.style.height = `100%`),
                (this.svgElement.style.transform = `translate3d(0,0,0)`),
                (this.svgElement.style.contentVisibility =
                  this.renderConfig.contentVisibility)),
              this.renderConfig.width &&
                this.svgElement.setAttribute(`width`, this.renderConfig.width),
              this.renderConfig.height &&
                this.svgElement.setAttribute(
                  `height`,
                  this.renderConfig.height,
                ),
              this.renderConfig.className &&
                this.svgElement.setAttribute(
                  `class`,
                  this.renderConfig.className,
                ),
              this.renderConfig.id &&
                this.svgElement.setAttribute(`id`, this.renderConfig.id),
              this.renderConfig.focusable !== void 0 &&
                this.svgElement.setAttribute(
                  `focusable`,
                  this.renderConfig.focusable,
                ),
              this.svgElement.setAttribute(
                `preserveAspectRatio`,
                this.renderConfig.preserveAspectRatio,
              ),
              this.animationItem.wrapper.appendChild(this.svgElement));
            var t = this.globalData.defs;
            (this.setupGlobalData(e, t),
              (this.globalData.progressiveLoad =
                this.renderConfig.progressiveLoad),
              (this.data = e));
            var n = createNS(`clipPath`),
              r = createNS(`rect`);
            (r.setAttribute(`width`, e.w),
              r.setAttribute(`height`, e.h),
              r.setAttribute(`x`, 0),
              r.setAttribute(`y`, 0));
            var i = createElementID();
            (n.setAttribute(`id`, i),
              n.appendChild(r),
              this.layerElement.setAttribute(
                `clip-path`,
                `url(` + getLocationHref() + `#` + i + `)`,
              ),
              t.appendChild(n),
              (this.layers = e.layers),
              (this.elements = createSizedArray(e.layers.length)));
          }),
          (SVGRendererBase.prototype.destroy = function () {
            (this.animationItem.wrapper &&
              (this.animationItem.wrapper.innerText = ``),
              (this.layerElement = null),
              (this.globalData.defs = null));
            var e,
              t = this.layers ? this.layers.length : 0;
            for (e = 0; e < t; e += 1)
              this.elements[e] &&
                this.elements[e].destroy &&
                this.elements[e].destroy();
            ((this.elements.length = 0),
              (this.destroyed = !0),
              (this.animationItem = null));
          }),
          (SVGRendererBase.prototype.updateContainerSize = function () {}),
          (SVGRendererBase.prototype.findIndexByInd = function (e) {
            var t = 0,
              n = this.layers.length;
            for (t = 0; t < n; t += 1) if (this.layers[t].ind === e) return t;
            return -1;
          }),
          (SVGRendererBase.prototype.buildItem = function (e) {
            var t = this.elements;
            if (!(t[e] || this.layers[e].ty === 99)) {
              t[e] = !0;
              var n = this.createItem(this.layers[e]);
              if (
                ((t[e] = n),
                getExpressionsPlugin() &&
                  (this.layers[e].ty === 0 &&
                    this.globalData.projectInterface.registerComposition(n),
                  n.initExpressions()),
                this.appendElementInPos(n, e),
                this.layers[e].tt)
              ) {
                var r =
                  `tp` in this.layers[e]
                    ? this.findIndexByInd(this.layers[e].tp)
                    : e - 1;
                if (r === -1) return;
                if (!this.elements[r] || this.elements[r] === !0)
                  (this.buildItem(r), this.addPendingElement(n));
                else {
                  var i = t[r].getMatte(this.layers[e].tt);
                  n.setMatte(i);
                }
              }
            }
          }),
          (SVGRendererBase.prototype.checkPendingElements = function () {
            for (; this.pendingElements.length; ) {
              var e = this.pendingElements.pop();
              if ((e.checkParenting(), e.data.tt))
                for (var t = 0, n = this.elements.length; t < n; ) {
                  if (this.elements[t] === e) {
                    var r =
                        `tp` in e.data ? this.findIndexByInd(e.data.tp) : t - 1,
                      i = this.elements[r].getMatte(this.layers[t].tt);
                    e.setMatte(i);
                    break;
                  }
                  t += 1;
                }
            }
          }),
          (SVGRendererBase.prototype.renderFrame = function (e) {
            if (!(this.renderedFrame === e || this.destroyed)) {
              (e === null ? (e = this.renderedFrame) : (this.renderedFrame = e),
                (this.globalData.frameNum = e),
                (this.globalData.frameId += 1),
                (this.globalData.projectInterface.currentFrame = e),
                (this.globalData._mdf = !1));
              var t,
                n = this.layers.length;
              for (
                this.completeLayers || this.checkLayers(e), t = n - 1;
                t >= 0;
                --t
              )
                (this.completeLayers || this.elements[t]) &&
                  this.elements[t].prepareFrame(e - this.layers[t].st);
              if (this.globalData._mdf)
                for (t = 0; t < n; t += 1)
                  (this.completeLayers || this.elements[t]) &&
                    this.elements[t].renderFrame();
            }
          }),
          (SVGRendererBase.prototype.appendElementInPos = function (e, t) {
            var n = e.getBaseElement();
            if (n) {
              for (var r = 0, i; r < t; )
                (this.elements[r] &&
                  this.elements[r] !== !0 &&
                  this.elements[r].getBaseElement() &&
                  (i = this.elements[r].getBaseElement()),
                  (r += 1));
              i
                ? this.layerElement.insertBefore(n, i)
                : this.layerElement.appendChild(n);
            }
          }),
          (SVGRendererBase.prototype.hide = function () {
            this.layerElement.style.display = `none`;
          }),
          (SVGRendererBase.prototype.show = function () {
            this.layerElement.style.display = `block`;
          }));
        function ICompElement() {}
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            HierarchyElement,
            FrameElement,
            RenderableDOMElement,
          ],
          ICompElement,
        ),
          (ICompElement.prototype.initElement = function (e, t, n) {
            (this.initFrame(),
              this.initBaseData(e, t, n),
              this.initTransform(e, t, n),
              this.initRenderable(),
              this.initHierarchy(),
              this.initRendererElement(),
              this.createContainerElements(),
              this.createRenderableComponents(),
              (this.data.xt || !t.progressiveLoad) && this.buildAllItems(),
              this.hide());
          }),
          (ICompElement.prototype.prepareFrame = function (e) {
            if (
              ((this._mdf = !1),
              this.prepareRenderableFrame(e),
              this.prepareProperties(e, this.isInRange),
              this.isInRange || this.data.xt)
            ) {
              if (this.tm._placeholder) this.renderedFrame = e / this.data.sr;
              else {
                var t = this.tm.v;
                (t === this.data.op && (t = this.data.op - 1),
                  (this.renderedFrame = t));
              }
              var n,
                r = this.elements.length;
              for (
                this.completeLayers || this.checkLayers(this.renderedFrame),
                  n = r - 1;
                n >= 0;
                --n
              )
                (this.completeLayers || this.elements[n]) &&
                  (this.elements[n].prepareFrame(
                    this.renderedFrame - this.layers[n].st,
                  ),
                  this.elements[n]._mdf && (this._mdf = !0));
            }
          }),
          (ICompElement.prototype.renderInnerContent = function () {
            var e,
              t = this.layers.length;
            for (e = 0; e < t; e += 1)
              (this.completeLayers || this.elements[e]) &&
                this.elements[e].renderFrame();
          }),
          (ICompElement.prototype.setElements = function (e) {
            this.elements = e;
          }),
          (ICompElement.prototype.getElements = function () {
            return this.elements;
          }),
          (ICompElement.prototype.destroyElements = function () {
            var e,
              t = this.layers.length;
            for (e = 0; e < t; e += 1)
              this.elements[e] && this.elements[e].destroy();
          }),
          (ICompElement.prototype.destroy = function () {
            (this.destroyElements(), this.destroyBaseElement());
          }));
        function SVGCompElement(e, t, n) {
          ((this.layers = e.layers),
            (this.supports3d = !0),
            (this.completeLayers = !1),
            (this.pendingElements = []),
            (this.elements = this.layers
              ? createSizedArray(this.layers.length)
              : []),
            this.initElement(e, t, n),
            (this.tm = e.tm
              ? PropertyFactory.getProp(this, e.tm, 0, t.frameRate, this)
              : { _placeholder: !0 }));
        }
        (extendPrototype(
          [SVGRendererBase, ICompElement, SVGBaseElement],
          SVGCompElement,
        ),
          (SVGCompElement.prototype.createComp = function (e) {
            return new SVGCompElement(e, this.globalData, this);
          }));
        function SVGRenderer(e, t) {
          ((this.animationItem = e),
            (this.layers = null),
            (this.renderedFrame = -1),
            (this.svgElement = createNS(`svg`)));
          var n = ``;
          if (t && t.title) {
            var r = createNS(`title`),
              i = createElementID();
            (r.setAttribute(`id`, i),
              (r.textContent = t.title),
              this.svgElement.appendChild(r),
              (n += i));
          }
          if (t && t.description) {
            var a = createNS(`desc`),
              o = createElementID();
            (a.setAttribute(`id`, o),
              (a.textContent = t.description),
              this.svgElement.appendChild(a),
              (n += ` ` + o));
          }
          n && this.svgElement.setAttribute(`aria-labelledby`, n);
          var s = createNS(`defs`);
          this.svgElement.appendChild(s);
          var c = createNS(`g`);
          (this.svgElement.appendChild(c),
            (this.layerElement = c),
            (this.renderConfig = {
              preserveAspectRatio:
                (t && t.preserveAspectRatio) || `xMidYMid meet`,
              imagePreserveAspectRatio:
                (t && t.imagePreserveAspectRatio) || `xMidYMid slice`,
              contentVisibility: (t && t.contentVisibility) || `visible`,
              progressiveLoad: (t && t.progressiveLoad) || !1,
              hideOnTransparent: !(t && t.hideOnTransparent === !1),
              viewBoxOnly: (t && t.viewBoxOnly) || !1,
              viewBoxSize: (t && t.viewBoxSize) || !1,
              className: (t && t.className) || ``,
              id: (t && t.id) || ``,
              focusable: t && t.focusable,
              filterSize: {
                width: (t && t.filterSize && t.filterSize.width) || `100%`,
                height: (t && t.filterSize && t.filterSize.height) || `100%`,
                x: (t && t.filterSize && t.filterSize.x) || `0%`,
                y: (t && t.filterSize && t.filterSize.y) || `0%`,
              },
              width: t && t.width,
              height: t && t.height,
              runExpressions:
                !t || t.runExpressions === void 0 || t.runExpressions,
            }),
            (this.globalData = {
              _mdf: !1,
              frameNum: -1,
              defs: s,
              renderConfig: this.renderConfig,
            }),
            (this.elements = []),
            (this.pendingElements = []),
            (this.destroyed = !1),
            (this.rendererType = `svg`));
        }
        (extendPrototype([SVGRendererBase], SVGRenderer),
          (SVGRenderer.prototype.createComp = function (e) {
            return new SVGCompElement(e, this.globalData, this);
          }));
        function ShapeTransformManager() {
          ((this.sequences = {}),
            (this.sequenceList = []),
            (this.transform_key_count = 0));
        }
        ShapeTransformManager.prototype = {
          addTransformSequence: function (e) {
            var t,
              n = e.length,
              r = `_`;
            for (t = 0; t < n; t += 1) r += e[t].transform.key + `_`;
            var i = this.sequences[r];
            return (
              i ||
                ((i = {
                  transforms: [].concat(e),
                  finalTransform: new Matrix(),
                  _mdf: !1,
                }),
                (this.sequences[r] = i),
                this.sequenceList.push(i)),
              i
            );
          },
          processSequence: function (e, t) {
            for (var n = 0, r = e.transforms.length, i = t; n < r && !t; ) {
              if (e.transforms[n].transform.mProps._mdf) {
                i = !0;
                break;
              }
              n += 1;
            }
            if (i)
              for (e.finalTransform.reset(), n = r - 1; n >= 0; --n)
                e.finalTransform.multiply(e.transforms[n].transform.mProps.v);
            e._mdf = i;
          },
          processSequences: function (e) {
            var t,
              n = this.sequenceList.length;
            for (t = 0; t < n; t += 1)
              this.processSequence(this.sequenceList[t], e);
          },
          getNewKey: function () {
            return (
              (this.transform_key_count += 1),
              `_` + this.transform_key_count
            );
          },
        };
        var lumaLoader = function () {
          var e = `__lottie_element_luma_buffer`,
            t = null,
            n = null,
            r = null;
          function i() {
            var t = createNS(`svg`),
              n = createNS(`filter`),
              r = createNS(`feColorMatrix`);
            return (
              n.setAttribute(`id`, e),
              r.setAttribute(`type`, `matrix`),
              r.setAttribute(`color-interpolation-filters`, `sRGB`),
              r.setAttribute(
                `values`,
                `0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0, 0.3, 0.3, 0.3, 0, 0`,
              ),
              n.appendChild(r),
              t.appendChild(n),
              t.setAttribute(`id`, e + `_svg`),
              featureSupport.svgLumaHidden && (t.style.display = `none`),
              t
            );
          }
          function a() {
            t ||
              ((r = i()),
              document.body.appendChild(r),
              (t = createTag(`canvas`)),
              (n = t.getContext(`2d`)),
              (n.filter = `url(#` + e + `)`),
              (n.fillStyle = `rgba(0,0,0,0)`),
              n.fillRect(0, 0, 1, 1));
          }
          function o(r) {
            return (
              t || a(),
              (t.width = r.width),
              (t.height = r.height),
              (n.filter = `url(#` + e + `)`),
              t
            );
          }
          return { load: a, get: o };
        };
        function createCanvas(e, t) {
          if (featureSupport.offscreenCanvas) return new OffscreenCanvas(e, t);
          var n = createTag(`canvas`);
          return ((n.width = e), (n.height = t), n);
        }
        var assetLoader = (function () {
            return {
              loadLumaCanvas: lumaLoader.load,
              getLumaCanvas: lumaLoader.get,
              createCanvas,
            };
          })(),
          registeredEffects = {};
        function CVEffects(e) {
          var t,
            n = e.data.ef ? e.data.ef.length : 0;
          this.filters = [];
          var r;
          for (t = 0; t < n; t += 1) {
            r = null;
            var i = e.data.ef[t].ty;
            if (registeredEffects[i]) {
              var a = registeredEffects[i].effect;
              r = new a(e.effectsManager.effectElements[t], e);
            }
            r && this.filters.push(r);
          }
          this.filters.length && e.addRenderableComponent(this);
        }
        ((CVEffects.prototype.renderFrame = function (e) {
          var t,
            n = this.filters.length;
          for (t = 0; t < n; t += 1) this.filters[t].renderFrame(e);
        }),
          (CVEffects.prototype.getEffects = function (e) {
            var t,
              n = this.filters.length,
              r = [];
            for (t = 0; t < n; t += 1)
              this.filters[t].type === e && r.push(this.filters[t]);
            return r;
          }));
        function registerEffect(e, t) {
          registeredEffects[e] = { effect: t };
        }
        function CVMaskElement(e, t) {
          ((this.data = e),
            (this.element = t),
            (this.masksProperties = this.data.masksProperties || []),
            (this.viewData = createSizedArray(this.masksProperties.length)));
          var n,
            r = this.masksProperties.length,
            i = !1;
          for (n = 0; n < r; n += 1)
            (this.masksProperties[n].mode !== `n` && (i = !0),
              (this.viewData[n] = ShapePropertyFactory.getShapeProp(
                this.element,
                this.masksProperties[n],
                3,
              )));
          ((this.hasMasks = i), i && this.element.addRenderableComponent(this));
        }
        ((CVMaskElement.prototype.renderFrame = function () {
          if (this.hasMasks) {
            var e = this.element.finalTransform.mat,
              t = this.element.canvasContext,
              n,
              r = this.masksProperties.length,
              i,
              a,
              o;
            for (t.beginPath(), n = 0; n < r; n += 1)
              if (this.masksProperties[n].mode !== `n`) {
                (this.masksProperties[n].inv &&
                  (t.moveTo(0, 0),
                  t.lineTo(this.element.globalData.compSize.w, 0),
                  t.lineTo(
                    this.element.globalData.compSize.w,
                    this.element.globalData.compSize.h,
                  ),
                  t.lineTo(0, this.element.globalData.compSize.h),
                  t.lineTo(0, 0)),
                  (o = this.viewData[n].v),
                  (i = e.applyToPointArray(o.v[0][0], o.v[0][1], 0)),
                  t.moveTo(i[0], i[1]));
                var s,
                  c = o._length;
                for (s = 1; s < c; s += 1)
                  ((a = e.applyToTriplePoints(o.o[s - 1], o.i[s], o.v[s])),
                    t.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]));
                ((a = e.applyToTriplePoints(o.o[s - 1], o.i[0], o.v[0])),
                  t.bezierCurveTo(a[0], a[1], a[2], a[3], a[4], a[5]));
              }
            (this.element.globalData.renderer.save(!0), t.clip());
          }
        }),
          (CVMaskElement.prototype.getMaskProperty =
            MaskElement.prototype.getMaskProperty),
          (CVMaskElement.prototype.destroy = function () {
            this.element = null;
          }));
        function CVBaseElement() {}
        var operationsMap = {
          1: `source-in`,
          2: `source-out`,
          3: `source-in`,
          4: `source-out`,
        };
        ((CVBaseElement.prototype = {
          createElements: function () {},
          initRendererElement: function () {},
          createContainerElements: function () {
            if (this.data.tt >= 1) {
              this.buffers = [];
              var e = this.globalData.canvasContext,
                t = assetLoader.createCanvas(e.canvas.width, e.canvas.height);
              this.buffers.push(t);
              var n = assetLoader.createCanvas(e.canvas.width, e.canvas.height);
              (this.buffers.push(n),
                this.data.tt >= 3 &&
                  !document._isProxy &&
                  assetLoader.loadLumaCanvas());
            }
            ((this.canvasContext = this.globalData.canvasContext),
              (this.transformCanvas = this.globalData.transformCanvas),
              (this.renderableEffectsManager = new CVEffects(this)),
              this.searchEffectTransforms());
          },
          createContent: function () {},
          setBlendMode: function () {
            var e = this.globalData;
            if (e.blendMode !== this.data.bm) {
              e.blendMode = this.data.bm;
              var t = getBlendMode(this.data.bm);
              e.canvasContext.globalCompositeOperation = t;
            }
          },
          createRenderableComponents: function () {
            ((this.maskManager = new CVMaskElement(this.data, this)),
              (this.transformEffects = this.renderableEffectsManager.getEffects(
                effectTypes.TRANSFORM_EFFECT,
              )));
          },
          hideElement: function () {
            !this.hidden &&
              (!this.isInRange || this.isTransparent) &&
              (this.hidden = !0);
          },
          showElement: function () {
            this.isInRange &&
              !this.isTransparent &&
              ((this.hidden = !1),
              (this._isFirstFrame = !0),
              (this.maskManager._isFirstFrame = !0));
          },
          clearCanvas: function (e) {
            e.clearRect(
              this.transformCanvas.tx,
              this.transformCanvas.ty,
              this.transformCanvas.w * this.transformCanvas.sx,
              this.transformCanvas.h * this.transformCanvas.sy,
            );
          },
          prepareLayer: function () {
            if (this.data.tt >= 1) {
              var e = this.buffers[0].getContext(`2d`);
              (this.clearCanvas(e),
                e.drawImage(this.canvasContext.canvas, 0, 0),
                (this.currentTransform = this.canvasContext.getTransform()),
                this.canvasContext.setTransform(1, 0, 0, 1, 0, 0),
                this.clearCanvas(this.canvasContext),
                this.canvasContext.setTransform(this.currentTransform));
            }
          },
          exitLayer: function () {
            if (this.data.tt >= 1) {
              var e = this.buffers[1],
                t = e.getContext(`2d`);
              if (
                (this.clearCanvas(t),
                t.drawImage(this.canvasContext.canvas, 0, 0),
                this.canvasContext.setTransform(1, 0, 0, 1, 0, 0),
                this.clearCanvas(this.canvasContext),
                this.canvasContext.setTransform(this.currentTransform),
                this.comp
                  .getElementById(
                    `tp` in this.data ? this.data.tp : this.data.ind - 1,
                  )
                  .renderFrame(!0),
                this.canvasContext.setTransform(1, 0, 0, 1, 0, 0),
                this.data.tt >= 3 && !document._isProxy)
              ) {
                var n = assetLoader.getLumaCanvas(this.canvasContext.canvas);
                (n.getContext(`2d`).drawImage(this.canvasContext.canvas, 0, 0),
                  this.clearCanvas(this.canvasContext),
                  this.canvasContext.drawImage(n, 0, 0));
              }
              ((this.canvasContext.globalCompositeOperation =
                operationsMap[this.data.tt]),
                this.canvasContext.drawImage(e, 0, 0),
                (this.canvasContext.globalCompositeOperation = `destination-over`),
                this.canvasContext.drawImage(this.buffers[0], 0, 0),
                this.canvasContext.setTransform(this.currentTransform),
                (this.canvasContext.globalCompositeOperation = `source-over`));
            }
          },
          renderFrame: function (e) {
            if (!(this.hidden || this.data.hd) && (this.data.td !== 1 || e)) {
              (this.renderTransform(),
                this.renderRenderable(),
                this.renderLocalTransform(),
                this.setBlendMode());
              var t = this.data.ty === 0;
              (this.prepareLayer(),
                this.globalData.renderer.save(t),
                this.globalData.renderer.ctxTransform(
                  this.finalTransform.localMat.props,
                ),
                this.globalData.renderer.ctxOpacity(
                  this.finalTransform.localOpacity,
                ),
                this.renderInnerContent(),
                this.globalData.renderer.restore(t),
                this.exitLayer(),
                this.maskManager.hasMasks &&
                  this.globalData.renderer.restore(!0),
                (this._isFirstFrame &&= !1));
            }
          },
          destroy: function () {
            ((this.canvasContext = null),
              (this.data = null),
              (this.globalData = null),
              this.maskManager.destroy());
          },
          mHelper: new Matrix(),
        }),
          (CVBaseElement.prototype.hide = CVBaseElement.prototype.hideElement),
          (CVBaseElement.prototype.show = CVBaseElement.prototype.showElement));
        function CVShapeData(e, t, n, r) {
          ((this.styledShapes = []), (this.tr = [0, 0, 0, 0, 0, 0]));
          var i = 4;
          (t.ty === `rc`
            ? (i = 5)
            : t.ty === `el`
              ? (i = 6)
              : t.ty === `sr` && (i = 7),
            (this.sh = ShapePropertyFactory.getShapeProp(e, t, i, e)));
          var a,
            o = n.length,
            s;
          for (a = 0; a < o; a += 1)
            n[a].closed ||
              ((s = {
                transforms: r.addTransformSequence(n[a].transforms),
                trNodes: [],
              }),
              this.styledShapes.push(s),
              n[a].elements.push(s));
        }
        CVShapeData.prototype.setAsAnimated =
          SVGShapeData.prototype.setAsAnimated;
        function CVShapeElement(e, t, n) {
          ((this.shapes = []),
            (this.shapesData = e.shapes),
            (this.stylesList = []),
            (this.itemsData = []),
            (this.prevViewData = []),
            (this.shapeModifiers = []),
            (this.processedElements = []),
            (this.transformsManager = new ShapeTransformManager()),
            this.initElement(e, t, n));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            CVBaseElement,
            IShapeElement,
            HierarchyElement,
            FrameElement,
            RenderableElement,
          ],
          CVShapeElement,
        ),
          (CVShapeElement.prototype.initElement =
            RenderableDOMElement.prototype.initElement),
          (CVShapeElement.prototype.transformHelper = {
            opacity: 1,
            _opMdf: !1,
          }),
          (CVShapeElement.prototype.dashResetter = []),
          (CVShapeElement.prototype.createContent = function () {
            this.searchShapes(
              this.shapesData,
              this.itemsData,
              this.prevViewData,
              !0,
              [],
            );
          }),
          (CVShapeElement.prototype.createStyleElement = function (e, t) {
            var n = {
                data: e,
                type: e.ty,
                preTransforms: this.transformsManager.addTransformSequence(t),
                transforms: [],
                elements: [],
                closed: e.hd === !0,
              },
              r = {};
            return (
              e.ty === `fl` || e.ty === `st`
                ? ((r.c = PropertyFactory.getProp(this, e.c, 1, 255, this)),
                  r.c.k ||
                    (n.co =
                      `rgb(` +
                      bmFloor(r.c.v[0]) +
                      `,` +
                      bmFloor(r.c.v[1]) +
                      `,` +
                      bmFloor(r.c.v[2]) +
                      `)`))
                : (e.ty === `gf` || e.ty === `gs`) &&
                  ((r.s = PropertyFactory.getProp(this, e.s, 1, null, this)),
                  (r.e = PropertyFactory.getProp(this, e.e, 1, null, this)),
                  (r.h = PropertyFactory.getProp(
                    this,
                    e.h || { k: 0 },
                    0,
                    0.01,
                    this,
                  )),
                  (r.a = PropertyFactory.getProp(
                    this,
                    e.a || { k: 0 },
                    0,
                    degToRads,
                    this,
                  )),
                  (r.g = new GradientProperty(this, e.g, this))),
              (r.o = PropertyFactory.getProp(this, e.o, 0, 0.01, this)),
              e.ty === `st` || e.ty === `gs`
                ? ((n.lc = lineCapEnum[e.lc || 2]),
                  (n.lj = lineJoinEnum[e.lj || 2]),
                  e.lj == 1 && (n.ml = e.ml),
                  (r.w = PropertyFactory.getProp(this, e.w, 0, null, this)),
                  r.w.k || (n.wi = r.w.v),
                  e.d &&
                    ((r.d = new DashProperty(this, e.d, `canvas`, this)),
                    r.d.k ||
                      ((n.da = r.d.dashArray), (n.do = r.d.dashoffset[0]))))
                : (n.r = e.r === 2 ? `evenodd` : `nonzero`),
              this.stylesList.push(n),
              (r.style = n),
              r
            );
          }),
          (CVShapeElement.prototype.createGroupElement = function () {
            return { it: [], prevViewData: [] };
          }),
          (CVShapeElement.prototype.createTransformElement = function (e) {
            return {
              transform: {
                opacity: 1,
                _opMdf: !1,
                key: this.transformsManager.getNewKey(),
                op: PropertyFactory.getProp(this, e.o, 0, 0.01, this),
                mProps: TransformPropertyFactory.getTransformProperty(
                  this,
                  e,
                  this,
                ),
              },
            };
          }),
          (CVShapeElement.prototype.createShapeElement = function (e) {
            var t = new CVShapeData(
              this,
              e,
              this.stylesList,
              this.transformsManager,
            );
            return (this.shapes.push(t), this.addShapeToModifiers(t), t);
          }),
          (CVShapeElement.prototype.reloadShapes = function () {
            this._isFirstFrame = !0;
            var e,
              t = this.itemsData.length;
            for (e = 0; e < t; e += 1) this.prevViewData[e] = this.itemsData[e];
            for (
              this.searchShapes(
                this.shapesData,
                this.itemsData,
                this.prevViewData,
                !0,
                [],
              ),
                t = this.dynamicProperties.length,
                e = 0;
              e < t;
              e += 1
            )
              this.dynamicProperties[e].getValue();
            (this.renderModifiers(),
              this.transformsManager.processSequences(this._isFirstFrame));
          }),
          (CVShapeElement.prototype.addTransformToStyleList = function (e) {
            var t,
              n = this.stylesList.length;
            for (t = 0; t < n; t += 1)
              this.stylesList[t].closed ||
                this.stylesList[t].transforms.push(e);
          }),
          (CVShapeElement.prototype.removeTransformFromStyleList = function () {
            var e,
              t = this.stylesList.length;
            for (e = 0; e < t; e += 1)
              this.stylesList[e].closed || this.stylesList[e].transforms.pop();
          }),
          (CVShapeElement.prototype.closeStyles = function (e) {
            var t,
              n = e.length;
            for (t = 0; t < n; t += 1) e[t].closed = !0;
          }),
          (CVShapeElement.prototype.searchShapes = function (e, t, n, r, i) {
            var a,
              o = e.length - 1,
              s,
              c,
              l = [],
              u = [],
              d,
              f,
              p,
              m = [].concat(i);
            for (a = o; a >= 0; --a) {
              if (
                ((d = this.searchProcessedElement(e[a])),
                d ? (t[a] = n[d - 1]) : (e[a]._shouldRender = r),
                e[a].ty === `fl` ||
                  e[a].ty === `st` ||
                  e[a].ty === `gf` ||
                  e[a].ty === `gs`)
              )
                (d
                  ? (t[a].style.closed = !1)
                  : (t[a] = this.createStyleElement(e[a], m)),
                  l.push(t[a].style));
              else if (e[a].ty === `gr`) {
                if (!d) t[a] = this.createGroupElement(e[a]);
                else
                  for (c = t[a].it.length, s = 0; s < c; s += 1)
                    t[a].prevViewData[s] = t[a].it[s];
                this.searchShapes(e[a].it, t[a].it, t[a].prevViewData, r, m);
              } else
                e[a].ty === `tr`
                  ? (d || ((p = this.createTransformElement(e[a])), (t[a] = p)),
                    m.push(t[a]),
                    this.addTransformToStyleList(t[a]))
                  : e[a].ty === `sh` ||
                      e[a].ty === `rc` ||
                      e[a].ty === `el` ||
                      e[a].ty === `sr`
                    ? d || (t[a] = this.createShapeElement(e[a]))
                    : e[a].ty === `tm` ||
                        e[a].ty === `rd` ||
                        e[a].ty === `pb` ||
                        e[a].ty === `zz` ||
                        e[a].ty === `op`
                      ? (d
                          ? ((f = t[a]), (f.closed = !1))
                          : ((f = ShapeModifiers.getModifier(e[a].ty)),
                            f.init(this, e[a]),
                            (t[a] = f),
                            this.shapeModifiers.push(f)),
                        u.push(f))
                      : e[a].ty === `rp` &&
                        (d
                          ? ((f = t[a]), (f.closed = !0))
                          : ((f = ShapeModifiers.getModifier(e[a].ty)),
                            (t[a] = f),
                            f.init(this, e, a, t),
                            this.shapeModifiers.push(f),
                            (r = !1)),
                        u.push(f));
              this.addProcessedElement(e[a], a + 1);
            }
            for (
              this.removeTransformFromStyleList(),
                this.closeStyles(l),
                o = u.length,
                a = 0;
              a < o;
              a += 1
            )
              u[a].closed = !0;
          }),
          (CVShapeElement.prototype.renderInnerContent = function () {
            ((this.transformHelper.opacity = 1),
              (this.transformHelper._opMdf = !1),
              this.renderModifiers(),
              this.transformsManager.processSequences(this._isFirstFrame),
              this.renderShape(
                this.transformHelper,
                this.shapesData,
                this.itemsData,
                !0,
              ));
          }),
          (CVShapeElement.prototype.renderShapeTransform = function (e, t) {
            (e._opMdf || t.op._mdf || this._isFirstFrame) &&
              ((t.opacity = e.opacity), (t.opacity *= t.op.v), (t._opMdf = !0));
          }),
          (CVShapeElement.prototype.drawLayer = function () {
            var e,
              t = this.stylesList.length,
              n,
              r,
              i,
              a,
              o,
              s,
              c = this.globalData.renderer,
              l = this.globalData.canvasContext,
              u,
              d;
            for (e = 0; e < t; e += 1)
              if (
                ((d = this.stylesList[e]),
                (u = d.type),
                ((u !== `st` && u !== `gs`) || d.wi !== 0) &&
                  d.data._shouldRender &&
                  d.coOp !== 0 &&
                  this.globalData.currentGlobalAlpha !== 0)
              ) {
                for (
                  c.save(),
                    o = d.elements,
                    u === `st` || u === `gs`
                      ? (c.ctxStrokeStyle(u === `st` ? d.co : d.grd),
                        c.ctxLineWidth(d.wi),
                        c.ctxLineCap(d.lc),
                        c.ctxLineJoin(d.lj),
                        c.ctxMiterLimit(d.ml || 0))
                      : c.ctxFillStyle(u === `fl` ? d.co : d.grd),
                    c.ctxOpacity(d.coOp),
                    u !== `st` && u !== `gs` && l.beginPath(),
                    c.ctxTransform(d.preTransforms.finalTransform.props),
                    r = o.length,
                    n = 0;
                  n < r;
                  n += 1
                ) {
                  for (
                    (u === `st` || u === `gs`) &&
                      (l.beginPath(),
                      d.da && (l.setLineDash(d.da), (l.lineDashOffset = d.do))),
                      s = o[n].trNodes,
                      a = s.length,
                      i = 0;
                    i < a;
                    i += 1
                  )
                    s[i].t === `m`
                      ? l.moveTo(s[i].p[0], s[i].p[1])
                      : s[i].t === `c`
                        ? l.bezierCurveTo(
                            s[i].pts[0],
                            s[i].pts[1],
                            s[i].pts[2],
                            s[i].pts[3],
                            s[i].pts[4],
                            s[i].pts[5],
                          )
                        : l.closePath();
                  (u === `st` || u === `gs`) &&
                    (c.ctxStroke(), d.da && l.setLineDash(this.dashResetter));
                }
                (u !== `st` &&
                  u !== `gs` &&
                  this.globalData.renderer.ctxFill(d.r),
                  c.restore());
              }
          }),
          (CVShapeElement.prototype.renderShape = function (e, t, n, r) {
            var i,
              a = t.length - 1,
              o = e;
            for (i = a; i >= 0; --i)
              t[i].ty === `tr`
                ? ((o = n[i].transform), this.renderShapeTransform(e, o))
                : t[i].ty === `sh` ||
                    t[i].ty === `el` ||
                    t[i].ty === `rc` ||
                    t[i].ty === `sr`
                  ? this.renderPath(t[i], n[i])
                  : t[i].ty === `fl`
                    ? this.renderFill(t[i], n[i], o)
                    : t[i].ty === `st`
                      ? this.renderStroke(t[i], n[i], o)
                      : t[i].ty === `gf` || t[i].ty === `gs`
                        ? this.renderGradientFill(t[i], n[i], o)
                        : t[i].ty === `gr`
                          ? this.renderShape(o, t[i].it, n[i].it)
                          : t[i].ty;
            r && this.drawLayer();
          }),
          (CVShapeElement.prototype.renderStyledShape = function (e, t) {
            if (this._isFirstFrame || t._mdf || e.transforms._mdf) {
              var n = e.trNodes,
                r = t.paths,
                i,
                a,
                o,
                s = r._length;
              n.length = 0;
              var c = e.transforms.finalTransform;
              for (o = 0; o < s; o += 1) {
                var l = r.shapes[o];
                if (l && l.v) {
                  for (a = l._length, i = 1; i < a; i += 1)
                    (i === 1 &&
                      n.push({
                        t: `m`,
                        p: c.applyToPointArray(l.v[0][0], l.v[0][1], 0),
                      }),
                      n.push({
                        t: `c`,
                        pts: c.applyToTriplePoints(l.o[i - 1], l.i[i], l.v[i]),
                      }));
                  (a === 1 &&
                    n.push({
                      t: `m`,
                      p: c.applyToPointArray(l.v[0][0], l.v[0][1], 0),
                    }),
                    l.c &&
                      a &&
                      (n.push({
                        t: `c`,
                        pts: c.applyToTriplePoints(l.o[i - 1], l.i[0], l.v[0]),
                      }),
                      n.push({ t: `z` })));
                }
              }
              e.trNodes = n;
            }
          }),
          (CVShapeElement.prototype.renderPath = function (e, t) {
            if (e.hd !== !0 && e._shouldRender) {
              var n,
                r = t.styledShapes.length;
              for (n = 0; n < r; n += 1)
                this.renderStyledShape(t.styledShapes[n], t.sh);
            }
          }),
          (CVShapeElement.prototype.renderFill = function (e, t, n) {
            var r = t.style;
            ((t.c._mdf || this._isFirstFrame) &&
              (r.co =
                `rgb(` +
                bmFloor(t.c.v[0]) +
                `,` +
                bmFloor(t.c.v[1]) +
                `,` +
                bmFloor(t.c.v[2]) +
                `)`),
              (t.o._mdf || n._opMdf || this._isFirstFrame) &&
                (r.coOp = t.o.v * n.opacity));
          }),
          (CVShapeElement.prototype.renderGradientFill = function (e, t, n) {
            var r = t.style,
              i;
            if (
              !r.grd ||
              t.g._mdf ||
              t.s._mdf ||
              t.e._mdf ||
              (e.t !== 1 && (t.h._mdf || t.a._mdf))
            ) {
              var a = this.globalData.canvasContext,
                o = t.s.v,
                s = t.e.v;
              if (e.t === 1) i = a.createLinearGradient(o[0], o[1], s[0], s[1]);
              else {
                var c = Math.sqrt((o[0] - s[0]) ** 2 + (o[1] - s[1]) ** 2),
                  l = Math.atan2(s[1] - o[1], s[0] - o[0]),
                  u = t.h.v;
                u >= 1 ? (u = 0.99) : u <= -1 && (u = -0.99);
                var d = c * u,
                  f = Math.cos(l + t.a.v) * d + o[0],
                  p = Math.sin(l + t.a.v) * d + o[1];
                i = a.createRadialGradient(f, p, 0, o[0], o[1], c);
              }
              var m,
                h = e.g.p,
                g = t.g.c,
                _ = 1;
              for (m = 0; m < h; m += 1)
                (t.g._hasOpacity && t.g._collapsable && (_ = t.g.o[m * 2 + 1]),
                  i.addColorStop(
                    g[m * 4] / 100,
                    `rgba(` +
                      g[m * 4 + 1] +
                      `,` +
                      g[m * 4 + 2] +
                      `,` +
                      g[m * 4 + 3] +
                      `,` +
                      _ +
                      `)`,
                  ));
              r.grd = i;
            }
            r.coOp = t.o.v * n.opacity;
          }),
          (CVShapeElement.prototype.renderStroke = function (e, t, n) {
            var r = t.style,
              i = t.d;
            (i &&
              (i._mdf || this._isFirstFrame) &&
              ((r.da = i.dashArray), (r.do = i.dashoffset[0])),
              (t.c._mdf || this._isFirstFrame) &&
                (r.co =
                  `rgb(` +
                  bmFloor(t.c.v[0]) +
                  `,` +
                  bmFloor(t.c.v[1]) +
                  `,` +
                  bmFloor(t.c.v[2]) +
                  `)`),
              (t.o._mdf || n._opMdf || this._isFirstFrame) &&
                (r.coOp = t.o.v * n.opacity),
              (t.w._mdf || this._isFirstFrame) && (r.wi = t.w.v));
          }),
          (CVShapeElement.prototype.destroy = function () {
            ((this.shapesData = null),
              (this.globalData = null),
              (this.canvasContext = null),
              (this.stylesList.length = 0),
              (this.itemsData.length = 0));
          }));
        function CVTextElement(e, t, n) {
          ((this.textSpans = []),
            (this.yOffset = 0),
            (this.fillColorAnim = !1),
            (this.strokeColorAnim = !1),
            (this.strokeWidthAnim = !1),
            (this.stroke = !1),
            (this.fill = !1),
            (this.justifyOffset = 0),
            (this.currentRender = null),
            (this.renderType = `canvas`),
            (this.values = {
              fill: `rgba(0,0,0,0)`,
              stroke: `rgba(0,0,0,0)`,
              sWidth: 0,
              fValue: ``,
            }),
            this.initElement(e, t, n));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            CVBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableElement,
            ITextElement,
          ],
          CVTextElement,
        ),
          (CVTextElement.prototype.tHelper =
            createTag(`canvas`).getContext(`2d`)),
          (CVTextElement.prototype.buildNewText = function () {
            var e = this.textProperty.currentData;
            this.renderedLetters = createSizedArray(e.l ? e.l.length : 0);
            var t = !1;
            (e.fc
              ? ((t = !0), (this.values.fill = this.buildColor(e.fc)))
              : (this.values.fill = `rgba(0,0,0,0)`),
              (this.fill = t));
            var n = !1;
            e.sc &&
              ((n = !0),
              (this.values.stroke = this.buildColor(e.sc)),
              (this.values.sWidth = e.sw));
            var r = this.globalData.fontManager.getFontByName(e.f),
              i,
              a,
              o = e.l,
              s = this.mHelper;
            ((this.stroke = n),
              (this.values.fValue =
                e.finalSize +
                `px ` +
                this.globalData.fontManager.getFontByName(e.f).fFamily),
              (a = e.finalText.length));
            var c,
              l,
              u,
              d,
              f,
              p,
              m,
              h,
              g,
              _,
              v = this.data.singleShape,
              y = e.tr * 0.001 * e.finalSize,
              b = 0,
              x = 0,
              S = !0,
              C = 0;
            for (i = 0; i < a; i += 1) {
              ((c = this.globalData.fontManager.getCharData(
                e.finalText[i],
                r.fStyle,
                this.globalData.fontManager.getFontByName(e.f).fFamily,
              )),
                (l = (c && c.data) || {}),
                s.reset(),
                v &&
                  o[i].n &&
                  ((b = -y), (x += e.yOffset), (x += +!!S), (S = !1)),
                (f = l.shapes ? l.shapes[0].it : []),
                (m = f.length),
                s.scale(e.finalSize / 100, e.finalSize / 100),
                v && this.applyTextPropertiesToMatrix(e, s, o[i].line, b, x),
                (g = createSizedArray(m - 1)));
              var w = 0;
              for (p = 0; p < m; p += 1)
                if (f[p].ty === `sh`) {
                  for (
                    d = f[p].ks.k.i.length, h = f[p].ks.k, _ = [], u = 1;
                    u < d;
                    u += 1
                  )
                    (u === 1 &&
                      _.push(
                        s.applyToX(h.v[0][0], h.v[0][1], 0),
                        s.applyToY(h.v[0][0], h.v[0][1], 0),
                      ),
                      _.push(
                        s.applyToX(h.o[u - 1][0], h.o[u - 1][1], 0),
                        s.applyToY(h.o[u - 1][0], h.o[u - 1][1], 0),
                        s.applyToX(h.i[u][0], h.i[u][1], 0),
                        s.applyToY(h.i[u][0], h.i[u][1], 0),
                        s.applyToX(h.v[u][0], h.v[u][1], 0),
                        s.applyToY(h.v[u][0], h.v[u][1], 0),
                      ));
                  (_.push(
                    s.applyToX(h.o[u - 1][0], h.o[u - 1][1], 0),
                    s.applyToY(h.o[u - 1][0], h.o[u - 1][1], 0),
                    s.applyToX(h.i[0][0], h.i[0][1], 0),
                    s.applyToY(h.i[0][0], h.i[0][1], 0),
                    s.applyToX(h.v[0][0], h.v[0][1], 0),
                    s.applyToY(h.v[0][0], h.v[0][1], 0),
                  ),
                    (g[w] = _),
                    (w += 1));
                }
              (v && ((b += o[i].l), (b += y)),
                this.textSpans[C]
                  ? (this.textSpans[C].elem = g)
                  : (this.textSpans[C] = { elem: g }),
                (C += 1));
            }
          }),
          (CVTextElement.prototype.renderInnerContent = function () {
            this.validateText();
            var e = this.canvasContext;
            ((e.font = this.values.fValue),
              this.globalData.renderer.ctxLineCap(`butt`),
              this.globalData.renderer.ctxLineJoin(`miter`),
              this.globalData.renderer.ctxMiterLimit(4),
              this.data.singleShape ||
                this.textAnimator.getMeasures(
                  this.textProperty.currentData,
                  this.lettersChangedFlag,
                ));
            var t,
              n,
              r,
              i,
              a,
              o,
              s = this.textAnimator.renderedLetters,
              c = this.textProperty.currentData.l;
            n = c.length;
            var l,
              u = null,
              d = null,
              f = null,
              p,
              m,
              h = this.globalData.renderer;
            for (t = 0; t < n; t += 1)
              if (!c[t].n) {
                if (
                  ((l = s[t]),
                  l && (h.save(), h.ctxTransform(l.p), h.ctxOpacity(l.o)),
                  this.fill)
                ) {
                  for (
                    l && l.fc
                      ? u !== l.fc && (h.ctxFillStyle(l.fc), (u = l.fc))
                      : u !== this.values.fill &&
                        ((u = this.values.fill),
                        h.ctxFillStyle(this.values.fill)),
                      p = this.textSpans[t].elem,
                      i = p.length,
                      this.globalData.canvasContext.beginPath(),
                      r = 0;
                    r < i;
                    r += 1
                  )
                    for (
                      m = p[r],
                        o = m.length,
                        this.globalData.canvasContext.moveTo(m[0], m[1]),
                        a = 2;
                      a < o;
                      a += 6
                    )
                      this.globalData.canvasContext.bezierCurveTo(
                        m[a],
                        m[a + 1],
                        m[a + 2],
                        m[a + 3],
                        m[a + 4],
                        m[a + 5],
                      );
                  (this.globalData.canvasContext.closePath(), h.ctxFill());
                }
                if (this.stroke) {
                  for (
                    l && l.sw
                      ? f !== l.sw && ((f = l.sw), h.ctxLineWidth(l.sw))
                      : f !== this.values.sWidth &&
                        ((f = this.values.sWidth),
                        h.ctxLineWidth(this.values.sWidth)),
                      l && l.sc
                        ? d !== l.sc && ((d = l.sc), h.ctxStrokeStyle(l.sc))
                        : d !== this.values.stroke &&
                          ((d = this.values.stroke),
                          h.ctxStrokeStyle(this.values.stroke)),
                      p = this.textSpans[t].elem,
                      i = p.length,
                      this.globalData.canvasContext.beginPath(),
                      r = 0;
                    r < i;
                    r += 1
                  )
                    for (
                      m = p[r],
                        o = m.length,
                        this.globalData.canvasContext.moveTo(m[0], m[1]),
                        a = 2;
                      a < o;
                      a += 6
                    )
                      this.globalData.canvasContext.bezierCurveTo(
                        m[a],
                        m[a + 1],
                        m[a + 2],
                        m[a + 3],
                        m[a + 4],
                        m[a + 5],
                      );
                  (this.globalData.canvasContext.closePath(), h.ctxStroke());
                }
                l && this.globalData.renderer.restore();
              }
          }));
        function CVImageElement(e, t, n) {
          ((this.assetData = t.getAssetData(e.refId)),
            (this.img = t.imageLoader.getAsset(this.assetData)),
            this.initElement(e, t, n));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            CVBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableElement,
          ],
          CVImageElement,
        ),
          (CVImageElement.prototype.initElement =
            SVGShapeElement.prototype.initElement),
          (CVImageElement.prototype.prepareFrame =
            IImageElement.prototype.prepareFrame),
          (CVImageElement.prototype.createContent = function () {
            if (
              this.img.width &&
              (this.assetData.w !== this.img.width ||
                this.assetData.h !== this.img.height)
            ) {
              var e = createTag(`canvas`);
              ((e.width = this.assetData.w), (e.height = this.assetData.h));
              var t = e.getContext(`2d`),
                n = this.img.width,
                r = this.img.height,
                i = n / r,
                a = this.assetData.w / this.assetData.h,
                o,
                s,
                c =
                  this.assetData.pr ||
                  this.globalData.renderConfig.imagePreserveAspectRatio;
              ((i > a && c === `xMidYMid slice`) ||
              (i < a && c !== `xMidYMid slice`)
                ? ((s = r), (o = s * a))
                : ((o = n), (s = o / a)),
                t.drawImage(
                  this.img,
                  (n - o) / 2,
                  (r - s) / 2,
                  o,
                  s,
                  0,
                  0,
                  this.assetData.w,
                  this.assetData.h,
                ),
                (this.img = e));
            }
          }),
          (CVImageElement.prototype.renderInnerContent = function () {
            this.canvasContext.drawImage(this.img, 0, 0);
          }),
          (CVImageElement.prototype.destroy = function () {
            this.img = null;
          }));
        function CVSolidElement(e, t, n) {
          this.initElement(e, t, n);
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            CVBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableElement,
          ],
          CVSolidElement,
        ),
          (CVSolidElement.prototype.initElement =
            SVGShapeElement.prototype.initElement),
          (CVSolidElement.prototype.prepareFrame =
            IImageElement.prototype.prepareFrame),
          (CVSolidElement.prototype.renderInnerContent = function () {
            (this.globalData.renderer.ctxFillStyle(this.data.sc),
              this.globalData.renderer.ctxFillRect(
                0,
                0,
                this.data.sw,
                this.data.sh,
              ));
          }));
        function CanvasRendererBase() {}
        (extendPrototype([BaseRenderer], CanvasRendererBase),
          (CanvasRendererBase.prototype.createShape = function (e) {
            return new CVShapeElement(e, this.globalData, this);
          }),
          (CanvasRendererBase.prototype.createText = function (e) {
            return new CVTextElement(e, this.globalData, this);
          }),
          (CanvasRendererBase.prototype.createImage = function (e) {
            return new CVImageElement(e, this.globalData, this);
          }),
          (CanvasRendererBase.prototype.createSolid = function (e) {
            return new CVSolidElement(e, this.globalData, this);
          }),
          (CanvasRendererBase.prototype.createNull =
            SVGRenderer.prototype.createNull),
          (CanvasRendererBase.prototype.ctxTransform = function (e) {
            (e[0] !== 1 ||
              e[1] !== 0 ||
              e[4] !== 0 ||
              e[5] !== 1 ||
              e[12] !== 0 ||
              e[13] !== 0) &&
              this.canvasContext.transform(
                e[0],
                e[1],
                e[4],
                e[5],
                e[12],
                e[13],
              );
          }),
          (CanvasRendererBase.prototype.ctxOpacity = function (e) {
            this.canvasContext.globalAlpha *= e < 0 ? 0 : e;
          }),
          (CanvasRendererBase.prototype.ctxFillStyle = function (e) {
            this.canvasContext.fillStyle = e;
          }),
          (CanvasRendererBase.prototype.ctxStrokeStyle = function (e) {
            this.canvasContext.strokeStyle = e;
          }),
          (CanvasRendererBase.prototype.ctxLineWidth = function (e) {
            this.canvasContext.lineWidth = e;
          }),
          (CanvasRendererBase.prototype.ctxLineCap = function (e) {
            this.canvasContext.lineCap = e;
          }),
          (CanvasRendererBase.prototype.ctxLineJoin = function (e) {
            this.canvasContext.lineJoin = e;
          }),
          (CanvasRendererBase.prototype.ctxMiterLimit = function (e) {
            this.canvasContext.miterLimit = e;
          }),
          (CanvasRendererBase.prototype.ctxFill = function (e) {
            this.canvasContext.fill(e);
          }),
          (CanvasRendererBase.prototype.ctxFillRect = function (e, t, n, r) {
            this.canvasContext.fillRect(e, t, n, r);
          }),
          (CanvasRendererBase.prototype.ctxStroke = function () {
            this.canvasContext.stroke();
          }),
          (CanvasRendererBase.prototype.reset = function () {
            if (!this.renderConfig.clearCanvas) {
              this.canvasContext.restore();
              return;
            }
            this.contextData.reset();
          }),
          (CanvasRendererBase.prototype.save = function () {
            this.canvasContext.save();
          }),
          (CanvasRendererBase.prototype.restore = function (e) {
            if (!this.renderConfig.clearCanvas) {
              this.canvasContext.restore();
              return;
            }
            (e && (this.globalData.blendMode = `source-over`),
              this.contextData.restore(e));
          }),
          (CanvasRendererBase.prototype.configAnimation = function (e) {
            if (this.animationItem.wrapper) {
              this.animationItem.container = createTag(`canvas`);
              var t = this.animationItem.container.style;
              ((t.width = `100%`), (t.height = `100%`));
              var n = `0px 0px 0px`;
              ((t.transformOrigin = n),
                (t.mozTransformOrigin = n),
                (t.webkitTransformOrigin = n),
                (t[`-webkit-transform`] = n),
                (t.contentVisibility = this.renderConfig.contentVisibility),
                this.animationItem.wrapper.appendChild(
                  this.animationItem.container,
                ),
                (this.canvasContext =
                  this.animationItem.container.getContext(`2d`)),
                this.renderConfig.className &&
                  this.animationItem.container.setAttribute(
                    `class`,
                    this.renderConfig.className,
                  ),
                this.renderConfig.id &&
                  this.animationItem.container.setAttribute(
                    `id`,
                    this.renderConfig.id,
                  ));
            } else this.canvasContext = this.renderConfig.context;
            (this.contextData.setContext(this.canvasContext),
              (this.data = e),
              (this.layers = e.layers),
              (this.transformCanvas = {
                w: e.w,
                h: e.h,
                sx: 0,
                sy: 0,
                tx: 0,
                ty: 0,
              }),
              this.setupGlobalData(e, document.body),
              (this.globalData.canvasContext = this.canvasContext),
              (this.globalData.renderer = this),
              (this.globalData.isDashed = !1),
              (this.globalData.progressiveLoad =
                this.renderConfig.progressiveLoad),
              (this.globalData.transformCanvas = this.transformCanvas),
              (this.elements = createSizedArray(e.layers.length)),
              this.updateContainerSize());
          }),
          (CanvasRendererBase.prototype.updateContainerSize = function (e, t) {
            this.reset();
            var n, r;
            e
              ? ((n = e),
                (r = t),
                (this.canvasContext.canvas.width = n),
                (this.canvasContext.canvas.height = r))
              : (this.animationItem.wrapper && this.animationItem.container
                  ? ((n = this.animationItem.wrapper.offsetWidth),
                    (r = this.animationItem.wrapper.offsetHeight))
                  : ((n = this.canvasContext.canvas.width),
                    (r = this.canvasContext.canvas.height)),
                (this.canvasContext.canvas.width = n * this.renderConfig.dpr),
                (this.canvasContext.canvas.height = r * this.renderConfig.dpr));
            var i, a;
            if (
              this.renderConfig.preserveAspectRatio.indexOf(`meet`) !== -1 ||
              this.renderConfig.preserveAspectRatio.indexOf(`slice`) !== -1
            ) {
              var o = this.renderConfig.preserveAspectRatio.split(` `),
                s = o[1] || `meet`,
                c = o[0] || `xMidYMid`,
                l = c.substr(0, 4),
                u = c.substr(4);
              ((i = n / r),
                (a = this.transformCanvas.w / this.transformCanvas.h),
                (a > i && s === `meet`) || (a < i && s === `slice`)
                  ? ((this.transformCanvas.sx =
                      n / (this.transformCanvas.w / this.renderConfig.dpr)),
                    (this.transformCanvas.sy =
                      n / (this.transformCanvas.w / this.renderConfig.dpr)))
                  : ((this.transformCanvas.sx =
                      r / (this.transformCanvas.h / this.renderConfig.dpr)),
                    (this.transformCanvas.sy =
                      r / (this.transformCanvas.h / this.renderConfig.dpr))),
                l === `xMid` &&
                ((a < i && s === `meet`) || (a > i && s === `slice`))
                  ? (this.transformCanvas.tx =
                      ((n -
                        this.transformCanvas.w * (r / this.transformCanvas.h)) /
                        2) *
                      this.renderConfig.dpr)
                  : l === `xMax` &&
                      ((a < i && s === `meet`) || (a > i && s === `slice`))
                    ? (this.transformCanvas.tx =
                        (n -
                          this.transformCanvas.w *
                            (r / this.transformCanvas.h)) *
                        this.renderConfig.dpr)
                    : (this.transformCanvas.tx = 0),
                u === `YMid` &&
                ((a > i && s === `meet`) || (a < i && s === `slice`))
                  ? (this.transformCanvas.ty =
                      ((r -
                        this.transformCanvas.h * (n / this.transformCanvas.w)) /
                        2) *
                      this.renderConfig.dpr)
                  : u === `YMax` &&
                      ((a > i && s === `meet`) || (a < i && s === `slice`))
                    ? (this.transformCanvas.ty =
                        (r -
                          this.transformCanvas.h *
                            (n / this.transformCanvas.w)) *
                        this.renderConfig.dpr)
                    : (this.transformCanvas.ty = 0));
            } else
              this.renderConfig.preserveAspectRatio === `none`
                ? ((this.transformCanvas.sx =
                    n / (this.transformCanvas.w / this.renderConfig.dpr)),
                  (this.transformCanvas.sy =
                    r / (this.transformCanvas.h / this.renderConfig.dpr)),
                  (this.transformCanvas.tx = 0),
                  (this.transformCanvas.ty = 0))
                : ((this.transformCanvas.sx = this.renderConfig.dpr),
                  (this.transformCanvas.sy = this.renderConfig.dpr),
                  (this.transformCanvas.tx = 0),
                  (this.transformCanvas.ty = 0));
            ((this.transformCanvas.props = [
              this.transformCanvas.sx,
              0,
              0,
              0,
              0,
              this.transformCanvas.sy,
              0,
              0,
              0,
              0,
              1,
              0,
              this.transformCanvas.tx,
              this.transformCanvas.ty,
              0,
              1,
            ]),
              this.ctxTransform(this.transformCanvas.props),
              this.canvasContext.beginPath(),
              this.canvasContext.rect(
                0,
                0,
                this.transformCanvas.w,
                this.transformCanvas.h,
              ),
              this.canvasContext.closePath(),
              this.canvasContext.clip(),
              this.renderFrame(this.renderedFrame, !0));
          }),
          (CanvasRendererBase.prototype.destroy = function () {
            this.renderConfig.clearCanvas &&
              this.animationItem.wrapper &&
              (this.animationItem.wrapper.innerText = ``);
            for (
              var e = (this.layers ? this.layers.length : 0) - 1;
              e >= 0;
              --e
            )
              this.elements[e] &&
                this.elements[e].destroy &&
                this.elements[e].destroy();
            ((this.elements.length = 0),
              (this.globalData.canvasContext = null),
              (this.animationItem.container = null),
              (this.destroyed = !0));
          }),
          (CanvasRendererBase.prototype.renderFrame = function (e, t) {
            if (
              !(
                (this.renderedFrame === e &&
                  this.renderConfig.clearCanvas === !0 &&
                  !t) ||
                this.destroyed ||
                e === -1
              )
            ) {
              ((this.renderedFrame = e),
                (this.globalData.frameNum =
                  e - this.animationItem._isFirstFrame),
                (this.globalData.frameId += 1),
                (this.globalData._mdf = !this.renderConfig.clearCanvas || t),
                (this.globalData.projectInterface.currentFrame = e));
              var n,
                r = this.layers.length;
              for (
                this.completeLayers || this.checkLayers(e), n = r - 1;
                n >= 0;
                --n
              )
                (this.completeLayers || this.elements[n]) &&
                  this.elements[n].prepareFrame(e - this.layers[n].st);
              if (this.globalData._mdf) {
                for (
                  this.renderConfig.clearCanvas === !0
                    ? this.canvasContext.clearRect(
                        0,
                        0,
                        this.transformCanvas.w,
                        this.transformCanvas.h,
                      )
                    : this.save(),
                    n = r - 1;
                  n >= 0;
                  --n
                )
                  (this.completeLayers || this.elements[n]) &&
                    this.elements[n].renderFrame();
                this.renderConfig.clearCanvas !== !0 && this.restore();
              }
            }
          }),
          (CanvasRendererBase.prototype.buildItem = function (e) {
            var t = this.elements;
            if (!(t[e] || this.layers[e].ty === 99)) {
              var n = this.createItem(this.layers[e], this, this.globalData);
              ((t[e] = n), n.initExpressions());
            }
          }),
          (CanvasRendererBase.prototype.checkPendingElements = function () {
            for (; this.pendingElements.length; )
              this.pendingElements.pop().checkParenting();
          }),
          (CanvasRendererBase.prototype.hide = function () {
            this.animationItem.container.style.display = `none`;
          }),
          (CanvasRendererBase.prototype.show = function () {
            this.animationItem.container.style.display = `block`;
          }));
        function CanvasContext() {
          ((this.opacity = -1),
            (this.transform = createTypedArray(`float32`, 16)),
            (this.fillStyle = ``),
            (this.strokeStyle = ``),
            (this.lineWidth = ``),
            (this.lineCap = ``),
            (this.lineJoin = ``),
            (this.miterLimit = ``),
            (this.id = Math.random()));
        }
        function CVContextData() {
          ((this.stack = []), (this.cArrPos = 0), (this.cTr = new Matrix()));
          var e,
            t = 15;
          for (e = 0; e < t; e += 1) {
            var n = new CanvasContext();
            this.stack[e] = n;
          }
          ((this._length = t),
            (this.nativeContext = null),
            (this.transformMat = new Matrix()),
            (this.currentOpacity = 1),
            (this.currentFillStyle = ``),
            (this.appliedFillStyle = ``),
            (this.currentStrokeStyle = ``),
            (this.appliedStrokeStyle = ``),
            (this.currentLineWidth = ``),
            (this.appliedLineWidth = ``),
            (this.currentLineCap = ``),
            (this.appliedLineCap = ``),
            (this.currentLineJoin = ``),
            (this.appliedLineJoin = ``),
            (this.appliedMiterLimit = ``),
            (this.currentMiterLimit = ``));
        }
        ((CVContextData.prototype.duplicate = function () {
          var e = this._length * 2,
            t = 0;
          for (t = this._length; t < e; t += 1)
            this.stack[t] = new CanvasContext();
          this._length = e;
        }),
          (CVContextData.prototype.reset = function () {
            ((this.cArrPos = 0),
              this.cTr.reset(),
              (this.stack[this.cArrPos].opacity = 1));
          }),
          (CVContextData.prototype.restore = function (e) {
            --this.cArrPos;
            var t = this.stack[this.cArrPos],
              n = t.transform,
              r,
              i = this.cTr.props;
            for (r = 0; r < 16; r += 1) i[r] = n[r];
            if (e) {
              this.nativeContext.restore();
              var a = this.stack[this.cArrPos + 1];
              ((this.appliedFillStyle = a.fillStyle),
                (this.appliedStrokeStyle = a.strokeStyle),
                (this.appliedLineWidth = a.lineWidth),
                (this.appliedLineCap = a.lineCap),
                (this.appliedLineJoin = a.lineJoin),
                (this.appliedMiterLimit = a.miterLimit));
            }
            (this.nativeContext.setTransform(
              n[0],
              n[1],
              n[4],
              n[5],
              n[12],
              n[13],
            ),
              (e || (t.opacity !== -1 && this.currentOpacity !== t.opacity)) &&
                ((this.nativeContext.globalAlpha = t.opacity),
                (this.currentOpacity = t.opacity)),
              (this.currentFillStyle = t.fillStyle),
              (this.currentStrokeStyle = t.strokeStyle),
              (this.currentLineWidth = t.lineWidth),
              (this.currentLineCap = t.lineCap),
              (this.currentLineJoin = t.lineJoin),
              (this.currentMiterLimit = t.miterLimit));
          }),
          (CVContextData.prototype.save = function (e) {
            e && this.nativeContext.save();
            var t = this.cTr.props;
            this._length <= this.cArrPos && this.duplicate();
            for (var n = this.stack[this.cArrPos], r = 0; r < 16; r += 1)
              n.transform[r] = t[r];
            this.cArrPos += 1;
            var i = this.stack[this.cArrPos];
            ((i.opacity = n.opacity),
              (i.fillStyle = n.fillStyle),
              (i.strokeStyle = n.strokeStyle),
              (i.lineWidth = n.lineWidth),
              (i.lineCap = n.lineCap),
              (i.lineJoin = n.lineJoin),
              (i.miterLimit = n.miterLimit));
          }),
          (CVContextData.prototype.setOpacity = function (e) {
            this.stack[this.cArrPos].opacity = e;
          }),
          (CVContextData.prototype.setContext = function (e) {
            this.nativeContext = e;
          }),
          (CVContextData.prototype.fillStyle = function (e) {
            this.stack[this.cArrPos].fillStyle !== e &&
              ((this.currentFillStyle = e),
              (this.stack[this.cArrPos].fillStyle = e));
          }),
          (CVContextData.prototype.strokeStyle = function (e) {
            this.stack[this.cArrPos].strokeStyle !== e &&
              ((this.currentStrokeStyle = e),
              (this.stack[this.cArrPos].strokeStyle = e));
          }),
          (CVContextData.prototype.lineWidth = function (e) {
            this.stack[this.cArrPos].lineWidth !== e &&
              ((this.currentLineWidth = e),
              (this.stack[this.cArrPos].lineWidth = e));
          }),
          (CVContextData.prototype.lineCap = function (e) {
            this.stack[this.cArrPos].lineCap !== e &&
              ((this.currentLineCap = e),
              (this.stack[this.cArrPos].lineCap = e));
          }),
          (CVContextData.prototype.lineJoin = function (e) {
            this.stack[this.cArrPos].lineJoin !== e &&
              ((this.currentLineJoin = e),
              (this.stack[this.cArrPos].lineJoin = e));
          }),
          (CVContextData.prototype.miterLimit = function (e) {
            this.stack[this.cArrPos].miterLimit !== e &&
              ((this.currentMiterLimit = e),
              (this.stack[this.cArrPos].miterLimit = e));
          }),
          (CVContextData.prototype.transform = function (e) {
            this.transformMat.cloneFromProps(e);
            var t = this.cTr;
            (this.transformMat.multiply(t),
              t.cloneFromProps(this.transformMat.props));
            var n = t.props;
            this.nativeContext.setTransform(
              n[0],
              n[1],
              n[4],
              n[5],
              n[12],
              n[13],
            );
          }),
          (CVContextData.prototype.opacity = function (e) {
            var t = this.stack[this.cArrPos].opacity;
            ((t *= e < 0 ? 0 : e),
              this.stack[this.cArrPos].opacity !== t &&
                (this.currentOpacity !== e &&
                  ((this.nativeContext.globalAlpha = e),
                  (this.currentOpacity = e)),
                (this.stack[this.cArrPos].opacity = t)));
          }),
          (CVContextData.prototype.fill = function (e) {
            (this.appliedFillStyle !== this.currentFillStyle &&
              ((this.appliedFillStyle = this.currentFillStyle),
              (this.nativeContext.fillStyle = this.appliedFillStyle)),
              this.nativeContext.fill(e));
          }),
          (CVContextData.prototype.fillRect = function (e, t, n, r) {
            (this.appliedFillStyle !== this.currentFillStyle &&
              ((this.appliedFillStyle = this.currentFillStyle),
              (this.nativeContext.fillStyle = this.appliedFillStyle)),
              this.nativeContext.fillRect(e, t, n, r));
          }),
          (CVContextData.prototype.stroke = function () {
            (this.appliedStrokeStyle !== this.currentStrokeStyle &&
              ((this.appliedStrokeStyle = this.currentStrokeStyle),
              (this.nativeContext.strokeStyle = this.appliedStrokeStyle)),
              this.appliedLineWidth !== this.currentLineWidth &&
                ((this.appliedLineWidth = this.currentLineWidth),
                (this.nativeContext.lineWidth = this.appliedLineWidth)),
              this.appliedLineCap !== this.currentLineCap &&
                ((this.appliedLineCap = this.currentLineCap),
                (this.nativeContext.lineCap = this.appliedLineCap)),
              this.appliedLineJoin !== this.currentLineJoin &&
                ((this.appliedLineJoin = this.currentLineJoin),
                (this.nativeContext.lineJoin = this.appliedLineJoin)),
              this.appliedMiterLimit !== this.currentMiterLimit &&
                ((this.appliedMiterLimit = this.currentMiterLimit),
                (this.nativeContext.miterLimit = this.appliedMiterLimit)),
              this.nativeContext.stroke());
          }));
        function CVCompElement(e, t, n) {
          ((this.completeLayers = !1),
            (this.layers = e.layers),
            (this.pendingElements = []),
            (this.elements = createSizedArray(this.layers.length)),
            this.initElement(e, t, n),
            (this.tm = e.tm
              ? PropertyFactory.getProp(this, e.tm, 0, t.frameRate, this)
              : { _placeholder: !0 }));
        }
        (extendPrototype(
          [CanvasRendererBase, ICompElement, CVBaseElement],
          CVCompElement,
        ),
          (CVCompElement.prototype.renderInnerContent = function () {
            var e = this.canvasContext;
            (e.beginPath(),
              e.moveTo(0, 0),
              e.lineTo(this.data.w, 0),
              e.lineTo(this.data.w, this.data.h),
              e.lineTo(0, this.data.h),
              e.lineTo(0, 0),
              e.clip());
            for (var t = this.layers.length - 1; t >= 0; --t)
              (this.completeLayers || this.elements[t]) &&
                this.elements[t].renderFrame();
          }),
          (CVCompElement.prototype.destroy = function () {
            for (var e = this.layers.length - 1; e >= 0; --e)
              this.elements[e] && this.elements[e].destroy();
            ((this.layers = null), (this.elements = null));
          }),
          (CVCompElement.prototype.createComp = function (e) {
            return new CVCompElement(e, this.globalData, this);
          }));
        function CanvasRenderer(e, t) {
          ((this.animationItem = e),
            (this.renderConfig = {
              clearCanvas: t && t.clearCanvas !== void 0 ? t.clearCanvas : !0,
              context: (t && t.context) || null,
              progressiveLoad: (t && t.progressiveLoad) || !1,
              preserveAspectRatio:
                (t && t.preserveAspectRatio) || `xMidYMid meet`,
              imagePreserveAspectRatio:
                (t && t.imagePreserveAspectRatio) || `xMidYMid slice`,
              contentVisibility: (t && t.contentVisibility) || `visible`,
              className: (t && t.className) || ``,
              id: (t && t.id) || ``,
              runExpressions:
                !t || t.runExpressions === void 0 || t.runExpressions,
            }),
            (this.renderConfig.dpr = (t && t.dpr) || 1),
            this.animationItem.wrapper &&
              (this.renderConfig.dpr =
                (t && t.dpr) || window.devicePixelRatio || 1),
            (this.renderedFrame = -1),
            (this.globalData = {
              frameNum: -1,
              _mdf: !1,
              renderConfig: this.renderConfig,
              currentGlobalAlpha: -1,
            }),
            (this.contextData = new CVContextData()),
            (this.elements = []),
            (this.pendingElements = []),
            (this.transformMat = new Matrix()),
            (this.completeLayers = !1),
            (this.rendererType = `canvas`),
            this.renderConfig.clearCanvas &&
              ((this.ctxTransform = this.contextData.transform.bind(
                this.contextData,
              )),
              (this.ctxOpacity = this.contextData.opacity.bind(
                this.contextData,
              )),
              (this.ctxFillStyle = this.contextData.fillStyle.bind(
                this.contextData,
              )),
              (this.ctxStrokeStyle = this.contextData.strokeStyle.bind(
                this.contextData,
              )),
              (this.ctxLineWidth = this.contextData.lineWidth.bind(
                this.contextData,
              )),
              (this.ctxLineCap = this.contextData.lineCap.bind(
                this.contextData,
              )),
              (this.ctxLineJoin = this.contextData.lineJoin.bind(
                this.contextData,
              )),
              (this.ctxMiterLimit = this.contextData.miterLimit.bind(
                this.contextData,
              )),
              (this.ctxFill = this.contextData.fill.bind(this.contextData)),
              (this.ctxFillRect = this.contextData.fillRect.bind(
                this.contextData,
              )),
              (this.ctxStroke = this.contextData.stroke.bind(this.contextData)),
              (this.save = this.contextData.save.bind(this.contextData))));
        }
        (extendPrototype([CanvasRendererBase], CanvasRenderer),
          (CanvasRenderer.prototype.createComp = function (e) {
            return new CVCompElement(e, this.globalData, this);
          }));
        function HBaseElement() {}
        ((HBaseElement.prototype = {
          checkBlendMode: function () {},
          initRendererElement: function () {
            ((this.baseElement = createTag(this.data.tg || `div`)),
              this.data.hasMask
                ? ((this.svgElement = createNS(`svg`)),
                  (this.layerElement = createNS(`g`)),
                  (this.maskedElement = this.layerElement),
                  this.svgElement.appendChild(this.layerElement),
                  this.baseElement.appendChild(this.svgElement))
                : (this.layerElement = this.baseElement),
              styleDiv(this.baseElement));
          },
          createContainerElements: function () {
            ((this.renderableEffectsManager = new CVEffects(this)),
              (this.transformedElement = this.baseElement),
              (this.maskedElement = this.layerElement),
              this.data.ln &&
                this.layerElement.setAttribute(`id`, this.data.ln),
              this.data.cl &&
                this.layerElement.setAttribute(`class`, this.data.cl),
              this.data.bm !== 0 && this.setBlendMode());
          },
          renderElement: function () {
            var e = this.transformedElement
              ? this.transformedElement.style
              : {};
            if (this.finalTransform._matMdf) {
              var t = this.finalTransform.mat.toCSS();
              ((e.transform = t), (e.webkitTransform = t));
            }
            this.finalTransform._opMdf &&
              (e.opacity = this.finalTransform.mProp.o.v);
          },
          renderFrame: function () {
            this.data.hd ||
              this.hidden ||
              (this.renderTransform(),
              this.renderRenderable(),
              this.renderElement(),
              this.renderInnerContent(),
              (this._isFirstFrame &&= !1));
          },
          destroy: function () {
            ((this.layerElement = null),
              (this.transformedElement = null),
              (this.matteElement &&= null),
              (this.maskManager &&= (this.maskManager.destroy(), null)));
          },
          createRenderableComponents: function () {
            this.maskManager = new MaskElement(
              this.data,
              this,
              this.globalData,
            );
          },
          addEffects: function () {},
          setMatte: function () {},
        }),
          (HBaseElement.prototype.getBaseElement =
            SVGBaseElement.prototype.getBaseElement),
          (HBaseElement.prototype.destroyBaseElement =
            HBaseElement.prototype.destroy),
          (HBaseElement.prototype.buildElementParenting =
            BaseRenderer.prototype.buildElementParenting));
        function HSolidElement(e, t, n) {
          this.initElement(e, t, n);
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            HBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableDOMElement,
          ],
          HSolidElement,
        ),
          (HSolidElement.prototype.createContent = function () {
            var e;
            (this.data.hasMask
              ? ((e = createNS(`rect`)),
                e.setAttribute(`width`, this.data.sw),
                e.setAttribute(`height`, this.data.sh),
                e.setAttribute(`fill`, this.data.sc),
                this.svgElement.setAttribute(`width`, this.data.sw),
                this.svgElement.setAttribute(`height`, this.data.sh))
              : ((e = createTag(`div`)),
                (e.style.width = this.data.sw + `px`),
                (e.style.height = this.data.sh + `px`),
                (e.style.backgroundColor = this.data.sc)),
              this.layerElement.appendChild(e));
          }));
        function HShapeElement(e, t, n) {
          ((this.shapes = []),
            (this.shapesData = e.shapes),
            (this.stylesList = []),
            (this.shapeModifiers = []),
            (this.itemsData = []),
            (this.processedElements = []),
            (this.animatedContents = []),
            (this.shapesContainer = createNS(`g`)),
            this.initElement(e, t, n),
            (this.prevViewData = []),
            (this.currentBBox = { x: 999999, y: -999999, h: 0, w: 0 }));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            HSolidElement,
            SVGShapeElement,
            HBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableElement,
          ],
          HShapeElement,
        ),
          (HShapeElement.prototype._renderShapeFrame =
            HShapeElement.prototype.renderInnerContent),
          (HShapeElement.prototype.createContent = function () {
            var e;
            if (((this.baseElement.style.fontSize = 0), this.data.hasMask))
              (this.layerElement.appendChild(this.shapesContainer),
                (e = this.svgElement));
            else {
              e = createNS(`svg`);
              var t = this.comp.data
                ? this.comp.data
                : this.globalData.compSize;
              (e.setAttribute(`width`, t.w),
                e.setAttribute(`height`, t.h),
                e.appendChild(this.shapesContainer),
                this.layerElement.appendChild(e));
            }
            (this.searchShapes(
              this.shapesData,
              this.itemsData,
              this.prevViewData,
              this.shapesContainer,
              0,
              [],
              !0,
            ),
              this.filterUniqueShapes(),
              (this.shapeCont = e));
          }),
          (HShapeElement.prototype.getTransformedPoint = function (e, t) {
            var n,
              r = e.length;
            for (n = 0; n < r; n += 1)
              t = e[n].mProps.v.applyToPointArray(t[0], t[1], 0);
            return t;
          }),
          (HShapeElement.prototype.calculateShapeBoundingBox = function (e, t) {
            var n = e.sh.v,
              r = e.transformers,
              i,
              a = n._length,
              o,
              s,
              c,
              l;
            if (!(a <= 1)) {
              for (i = 0; i < a - 1; i += 1)
                ((o = this.getTransformedPoint(r, n.v[i])),
                  (s = this.getTransformedPoint(r, n.o[i])),
                  (c = this.getTransformedPoint(r, n.i[i + 1])),
                  (l = this.getTransformedPoint(r, n.v[i + 1])),
                  this.checkBounds(o, s, c, l, t));
              n.c &&
                ((o = this.getTransformedPoint(r, n.v[i])),
                (s = this.getTransformedPoint(r, n.o[i])),
                (c = this.getTransformedPoint(r, n.i[0])),
                (l = this.getTransformedPoint(r, n.v[0])),
                this.checkBounds(o, s, c, l, t));
            }
          }),
          (HShapeElement.prototype.checkBounds = function (e, t, n, r, i) {
            this.getBoundsOfCurve(e, t, n, r);
            var a = this.shapeBoundingBox;
            ((i.x = bmMin(a.left, i.x)),
              (i.xMax = bmMax(a.right, i.xMax)),
              (i.y = bmMin(a.top, i.y)),
              (i.yMax = bmMax(a.bottom, i.yMax)));
          }),
          (HShapeElement.prototype.shapeBoundingBox = {
            left: 0,
            right: 0,
            top: 0,
            bottom: 0,
          }),
          (HShapeElement.prototype.tempBoundingBox = {
            x: 0,
            xMax: 0,
            y: 0,
            yMax: 0,
            width: 0,
            height: 0,
          }),
          (HShapeElement.prototype.getBoundsOfCurve = function (e, t, n, r) {
            for (
              var i = [
                  [e[0], r[0]],
                  [e[1], r[1]],
                ],
                a,
                o,
                s,
                c,
                l,
                u,
                d,
                f = 0;
              f < 2;
              ++f
            )
              ((o = 6 * e[f] - 12 * t[f] + 6 * n[f]),
                (a = -3 * e[f] + 9 * t[f] - 9 * n[f] + 3 * r[f]),
                (s = 3 * t[f] - 3 * e[f]),
                (o |= 0),
                (a |= 0),
                (s |= 0),
                (a === 0 && o === 0) ||
                  (a === 0
                    ? ((c = -s / o),
                      c > 0 &&
                        c < 1 &&
                        i[f].push(this.calculateF(c, e, t, n, r, f)))
                    : ((l = o * o - 4 * s * a),
                      l >= 0 &&
                        ((u = (-o + bmSqrt(l)) / (2 * a)),
                        u > 0 &&
                          u < 1 &&
                          i[f].push(this.calculateF(u, e, t, n, r, f)),
                        (d = (-o - bmSqrt(l)) / (2 * a)),
                        d > 0 &&
                          d < 1 &&
                          i[f].push(this.calculateF(d, e, t, n, r, f))))));
            ((this.shapeBoundingBox.left = bmMin.apply(null, i[0])),
              (this.shapeBoundingBox.top = bmMin.apply(null, i[1])),
              (this.shapeBoundingBox.right = bmMax.apply(null, i[0])),
              (this.shapeBoundingBox.bottom = bmMax.apply(null, i[1])));
          }),
          (HShapeElement.prototype.calculateF = function (e, t, n, r, i, a) {
            return (
              bmPow(1 - e, 3) * t[a] +
              3 * bmPow(1 - e, 2) * e * n[a] +
              3 * (1 - e) * bmPow(e, 2) * r[a] +
              bmPow(e, 3) * i[a]
            );
          }),
          (HShapeElement.prototype.calculateBoundingBox = function (e, t) {
            var n,
              r = e.length;
            for (n = 0; n < r; n += 1)
              e[n] && e[n].sh
                ? this.calculateShapeBoundingBox(e[n], t)
                : e[n] && e[n].it
                  ? this.calculateBoundingBox(e[n].it, t)
                  : e[n] &&
                    e[n].style &&
                    e[n].w &&
                    this.expandStrokeBoundingBox(e[n].w, t);
          }),
          (HShapeElement.prototype.expandStrokeBoundingBox = function (e, t) {
            var n = 0;
            if (e.keyframes) {
              for (var r = 0; r < e.keyframes.length; r += 1) {
                var i = e.keyframes[r].s;
                i > n && (n = i);
              }
              n *= e.mult;
            } else n = e.v * e.mult;
            ((t.x -= n), (t.xMax += n), (t.y -= n), (t.yMax += n));
          }),
          (HShapeElement.prototype.currentBoxContains = function (e) {
            return (
              this.currentBBox.x <= e.x &&
              this.currentBBox.y <= e.y &&
              this.currentBBox.width + this.currentBBox.x >= e.x + e.width &&
              this.currentBBox.height + this.currentBBox.y >= e.y + e.height
            );
          }),
          (HShapeElement.prototype.renderInnerContent = function () {
            if (
              (this._renderShapeFrame(),
              !this.hidden && (this._isFirstFrame || this._mdf))
            ) {
              var e = this.tempBoundingBox,
                t = 999999;
              if (
                ((e.x = t),
                (e.xMax = -t),
                (e.y = t),
                (e.yMax = -t),
                this.calculateBoundingBox(this.itemsData, e),
                (e.width = e.xMax < e.x ? 0 : e.xMax - e.x),
                (e.height = e.yMax < e.y ? 0 : e.yMax - e.y),
                this.currentBoxContains(e))
              )
                return;
              var n = !1;
              if (
                (this.currentBBox.w !== e.width &&
                  ((this.currentBBox.w = e.width),
                  this.shapeCont.setAttribute(`width`, e.width),
                  (n = !0)),
                this.currentBBox.h !== e.height &&
                  ((this.currentBBox.h = e.height),
                  this.shapeCont.setAttribute(`height`, e.height),
                  (n = !0)),
                n || this.currentBBox.x !== e.x || this.currentBBox.y !== e.y)
              ) {
                ((this.currentBBox.w = e.width),
                  (this.currentBBox.h = e.height),
                  (this.currentBBox.x = e.x),
                  (this.currentBBox.y = e.y),
                  this.shapeCont.setAttribute(
                    `viewBox`,
                    this.currentBBox.x +
                      ` ` +
                      this.currentBBox.y +
                      ` ` +
                      this.currentBBox.w +
                      ` ` +
                      this.currentBBox.h,
                  ));
                var r = this.shapeCont.style,
                  i =
                    `translate(` +
                    this.currentBBox.x +
                    `px,` +
                    this.currentBBox.y +
                    `px)`;
                ((r.transform = i), (r.webkitTransform = i));
              }
            }
          }));
        function HTextElement(e, t, n) {
          ((this.textSpans = []),
            (this.textPaths = []),
            (this.currentBBox = { x: 999999, y: -999999, h: 0, w: 0 }),
            (this.renderType = `svg`),
            (this.isMasked = !1),
            this.initElement(e, t, n));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            HBaseElement,
            HierarchyElement,
            FrameElement,
            RenderableDOMElement,
            ITextElement,
          ],
          HTextElement,
        ),
          (HTextElement.prototype.createContent = function () {
            if (((this.isMasked = this.checkMasks()), this.isMasked)) {
              ((this.renderType = `svg`),
                (this.compW = this.comp.data.w),
                (this.compH = this.comp.data.h),
                this.svgElement.setAttribute(`width`, this.compW),
                this.svgElement.setAttribute(`height`, this.compH));
              var e = createNS(`g`);
              (this.maskedElement.appendChild(e), (this.innerElem = e));
            } else
              ((this.renderType = `html`),
                (this.innerElem = this.layerElement));
            this.checkParenting();
          }),
          (HTextElement.prototype.buildNewText = function () {
            var e = this.textProperty.currentData;
            this.renderedLetters = createSizedArray(e.l ? e.l.length : 0);
            var t = this.innerElem.style,
              n = e.fc ? this.buildColor(e.fc) : `rgba(0,0,0,0)`;
            ((t.fill = n),
              (t.color = n),
              e.sc &&
                ((t.stroke = this.buildColor(e.sc)),
                (t.strokeWidth = e.sw + `px`)));
            var r = this.globalData.fontManager.getFontByName(e.f);
            if (!this.globalData.fontManager.chars) {
              if (
                ((t.fontSize = e.finalSize + `px`),
                (t.lineHeight = e.finalSize + `px`),
                r.fClass)
              )
                this.innerElem.className = r.fClass;
              else {
                t.fontFamily = r.fFamily;
                var i = e.fWeight;
                ((t.fontStyle = e.fStyle), (t.fontWeight = i));
              }
            }
            var a,
              o,
              s = e.l;
            o = s.length;
            var c,
              l,
              u,
              d = this.mHelper,
              f,
              p = ``,
              m = 0;
            for (a = 0; a < o; a += 1) {
              if (
                (this.globalData.fontManager.chars
                  ? (this.textPaths[m]
                      ? (c = this.textPaths[m])
                      : ((c = createNS(`path`)),
                        c.setAttribute(`stroke-linecap`, lineCapEnum[1]),
                        c.setAttribute(`stroke-linejoin`, lineJoinEnum[2]),
                        c.setAttribute(`stroke-miterlimit`, `4`)),
                    this.isMasked ||
                      (this.textSpans[m]
                        ? ((l = this.textSpans[m]), (u = l.children[0]))
                        : ((l = createTag(`div`)),
                          (l.style.lineHeight = 0),
                          (u = createNS(`svg`)),
                          u.appendChild(c),
                          styleDiv(l))))
                  : this.isMasked
                    ? (c = this.textPaths[m]
                        ? this.textPaths[m]
                        : createNS(`text`))
                    : this.textSpans[m]
                      ? ((l = this.textSpans[m]), (c = this.textPaths[m]))
                      : ((l = createTag(`span`)),
                        styleDiv(l),
                        (c = createTag(`span`)),
                        styleDiv(c),
                        l.appendChild(c)),
                this.globalData.fontManager.chars)
              ) {
                var h = this.globalData.fontManager.getCharData(
                    e.finalText[a],
                    r.fStyle,
                    this.globalData.fontManager.getFontByName(e.f).fFamily,
                  ),
                  g = h ? h.data : null;
                if (
                  (d.reset(),
                  g &&
                    g.shapes &&
                    g.shapes.length &&
                    ((f = g.shapes[0].it),
                    d.scale(e.finalSize / 100, e.finalSize / 100),
                    (p = this.createPathShape(d, f)),
                    c.setAttribute(`d`, p)),
                  this.isMasked)
                )
                  this.innerElem.appendChild(c);
                else {
                  if ((this.innerElem.appendChild(l), g && g.shapes)) {
                    document.body.appendChild(u);
                    var _ = u.getBBox();
                    (u.setAttribute(`width`, _.width + 2),
                      u.setAttribute(`height`, _.height + 2),
                      u.setAttribute(
                        `viewBox`,
                        _.x -
                          1 +
                          ` ` +
                          (_.y - 1) +
                          ` ` +
                          (_.width + 2) +
                          ` ` +
                          (_.height + 2),
                      ));
                    var v = u.style,
                      y = `translate(` + (_.x - 1) + `px,` + (_.y - 1) + `px)`;
                    ((v.transform = y),
                      (v.webkitTransform = y),
                      (s[a].yOffset = _.y - 1));
                  } else
                    (u.setAttribute(`width`, 1), u.setAttribute(`height`, 1));
                  l.appendChild(u);
                }
              } else if (
                ((c.textContent = s[a].val),
                c.setAttributeNS(
                  `http://www.w3.org/XML/1998/namespace`,
                  `xml:space`,
                  `preserve`,
                ),
                this.isMasked)
              )
                this.innerElem.appendChild(c);
              else {
                this.innerElem.appendChild(l);
                var b = c.style,
                  x = `translate3d(0,` + -e.finalSize / 1.2 + `px,0)`;
                ((b.transform = x), (b.webkitTransform = x));
              }
              (this.isMasked
                ? (this.textSpans[m] = c)
                : (this.textSpans[m] = l),
                (this.textSpans[m].style.display = `block`),
                (this.textPaths[m] = c),
                (m += 1));
            }
            for (; m < this.textSpans.length; )
              ((this.textSpans[m].style.display = `none`), (m += 1));
          }),
          (HTextElement.prototype.renderInnerContent = function () {
            this.validateText();
            var e;
            if (this.data.singleShape) {
              if (!this._isFirstFrame && !this.lettersChangedFlag) return;
              if (this.isMasked && this.finalTransform._matMdf) {
                (this.svgElement.setAttribute(
                  `viewBox`,
                  -this.finalTransform.mProp.p.v[0] +
                    ` ` +
                    -this.finalTransform.mProp.p.v[1] +
                    ` ` +
                    this.compW +
                    ` ` +
                    this.compH,
                ),
                  (e = this.svgElement.style));
                var t =
                  `translate(` +
                  -this.finalTransform.mProp.p.v[0] +
                  `px,` +
                  -this.finalTransform.mProp.p.v[1] +
                  `px)`;
                ((e.transform = t), (e.webkitTransform = t));
              }
            }
            if (
              (this.textAnimator.getMeasures(
                this.textProperty.currentData,
                this.lettersChangedFlag,
              ),
              this.lettersChangedFlag || this.textAnimator.lettersChangedFlag)
            ) {
              var n,
                r,
                i = 0,
                a = this.textAnimator.renderedLetters,
                o = this.textProperty.currentData.l;
              r = o.length;
              var s, c, l;
              for (n = 0; n < r; n += 1)
                o[n].n
                  ? (i += 1)
                  : ((c = this.textSpans[n]),
                    (l = this.textPaths[n]),
                    (s = a[i]),
                    (i += 1),
                    s._mdf.m &&
                      (this.isMasked
                        ? c.setAttribute(`transform`, s.m)
                        : ((c.style.webkitTransform = s.m),
                          (c.style.transform = s.m))),
                    (c.style.opacity = s.o),
                    s.sw && s._mdf.sw && l.setAttribute(`stroke-width`, s.sw),
                    s.sc && s._mdf.sc && l.setAttribute(`stroke`, s.sc),
                    s.fc &&
                      s._mdf.fc &&
                      (l.setAttribute(`fill`, s.fc), (l.style.color = s.fc)));
              if (
                this.innerElem.getBBox &&
                !this.hidden &&
                (this._isFirstFrame || this._mdf)
              ) {
                var u = this.innerElem.getBBox();
                (this.currentBBox.w !== u.width &&
                  ((this.currentBBox.w = u.width),
                  this.svgElement.setAttribute(`width`, u.width)),
                  this.currentBBox.h !== u.height &&
                    ((this.currentBBox.h = u.height),
                    this.svgElement.setAttribute(`height`, u.height)));
                var d = 1;
                if (
                  this.currentBBox.w !== u.width + d * 2 ||
                  this.currentBBox.h !== u.height + d * 2 ||
                  this.currentBBox.x !== u.x - d ||
                  this.currentBBox.y !== u.y - d
                ) {
                  ((this.currentBBox.w = u.width + d * 2),
                    (this.currentBBox.h = u.height + d * 2),
                    (this.currentBBox.x = u.x - d),
                    (this.currentBBox.y = u.y - d),
                    this.svgElement.setAttribute(
                      `viewBox`,
                      this.currentBBox.x +
                        ` ` +
                        this.currentBBox.y +
                        ` ` +
                        this.currentBBox.w +
                        ` ` +
                        this.currentBBox.h,
                    ),
                    (e = this.svgElement.style));
                  var f =
                    `translate(` +
                    this.currentBBox.x +
                    `px,` +
                    this.currentBBox.y +
                    `px)`;
                  ((e.transform = f), (e.webkitTransform = f));
                }
              }
            }
          }));
        function HCameraElement(e, t, n) {
          (this.initFrame(), this.initBaseData(e, t, n), this.initHierarchy());
          var r = PropertyFactory.getProp;
          if (
            ((this.pe = r(this, e.pe, 0, 0, this)),
            e.ks.p.s
              ? ((this.px = r(this, e.ks.p.x, 1, 0, this)),
                (this.py = r(this, e.ks.p.y, 1, 0, this)),
                (this.pz = r(this, e.ks.p.z, 1, 0, this)))
              : (this.p = r(this, e.ks.p, 1, 0, this)),
            e.ks.a && (this.a = r(this, e.ks.a, 1, 0, this)),
            e.ks.or.k.length && e.ks.or.k[0].to)
          ) {
            var i,
              a = e.ks.or.k.length;
            for (i = 0; i < a; i += 1)
              ((e.ks.or.k[i].to = null), (e.ks.or.k[i].ti = null));
          }
          ((this.or = r(this, e.ks.or, 1, degToRads, this)),
            (this.or.sh = !0),
            (this.rx = r(this, e.ks.rx, 0, degToRads, this)),
            (this.ry = r(this, e.ks.ry, 0, degToRads, this)),
            (this.rz = r(this, e.ks.rz, 0, degToRads, this)),
            (this.mat = new Matrix()),
            (this._prevMat = new Matrix()),
            (this._isFirstFrame = !0),
            (this.finalTransform = { mProp: this }));
        }
        (extendPrototype(
          [BaseElement, FrameElement, HierarchyElement],
          HCameraElement,
        ),
          (HCameraElement.prototype.setup = function () {
            var e,
              t = this.comp.threeDElements.length,
              n,
              r,
              i;
            for (e = 0; e < t; e += 1)
              if (((n = this.comp.threeDElements[e]), n.type === `3d`)) {
                ((r = n.perspectiveElem.style), (i = n.container.style));
                var a = this.pe.v + `px`,
                  o = `0px 0px 0px`,
                  s = `matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)`;
                ((r.perspective = a),
                  (r.webkitPerspective = a),
                  (i.transformOrigin = o),
                  (i.mozTransformOrigin = o),
                  (i.webkitTransformOrigin = o),
                  (r.transform = s),
                  (r.webkitTransform = s));
              }
          }),
          (HCameraElement.prototype.createElements = function () {}),
          (HCameraElement.prototype.hide = function () {}),
          (HCameraElement.prototype.renderFrame = function () {
            var e = this._isFirstFrame,
              t,
              n;
            if (this.hierarchy)
              for (n = this.hierarchy.length, t = 0; t < n; t += 1)
                e = this.hierarchy[t].finalTransform.mProp._mdf || e;
            if (
              e ||
              this.pe._mdf ||
              (this.p && this.p._mdf) ||
              (this.px && (this.px._mdf || this.py._mdf || this.pz._mdf)) ||
              this.rx._mdf ||
              this.ry._mdf ||
              this.rz._mdf ||
              this.or._mdf ||
              (this.a && this.a._mdf)
            ) {
              if ((this.mat.reset(), this.hierarchy))
                for (n = this.hierarchy.length - 1, t = n; t >= 0; --t) {
                  var r = this.hierarchy[t].finalTransform.mProp;
                  (this.mat.translate(-r.p.v[0], -r.p.v[1], r.p.v[2]),
                    this.mat
                      .rotateX(-r.or.v[0])
                      .rotateY(-r.or.v[1])
                      .rotateZ(r.or.v[2]),
                    this.mat.rotateX(-r.rx.v).rotateY(-r.ry.v).rotateZ(r.rz.v),
                    this.mat.scale(1 / r.s.v[0], 1 / r.s.v[1], 1 / r.s.v[2]),
                    this.mat.translate(r.a.v[0], r.a.v[1], r.a.v[2]));
                }
              if (
                (this.p
                  ? this.mat.translate(-this.p.v[0], -this.p.v[1], this.p.v[2])
                  : this.mat.translate(-this.px.v, -this.py.v, this.pz.v),
                this.a)
              ) {
                var i = this.p
                    ? [
                        this.p.v[0] - this.a.v[0],
                        this.p.v[1] - this.a.v[1],
                        this.p.v[2] - this.a.v[2],
                      ]
                    : [
                        this.px.v - this.a.v[0],
                        this.py.v - this.a.v[1],
                        this.pz.v - this.a.v[2],
                      ],
                  a = Math.sqrt(i[0] ** 2 + i[1] ** 2 + i[2] ** 2),
                  o = [i[0] / a, i[1] / a, i[2] / a],
                  s = Math.sqrt(o[2] * o[2] + o[0] * o[0]),
                  c = Math.atan2(o[1], s),
                  l = Math.atan2(o[0], -o[2]);
                this.mat.rotateY(l).rotateX(-c);
              }
              (this.mat
                .rotateX(-this.rx.v)
                .rotateY(-this.ry.v)
                .rotateZ(this.rz.v),
                this.mat
                  .rotateX(-this.or.v[0])
                  .rotateY(-this.or.v[1])
                  .rotateZ(this.or.v[2]),
                this.mat.translate(
                  this.globalData.compSize.w / 2,
                  this.globalData.compSize.h / 2,
                  0,
                ),
                this.mat.translate(0, 0, this.pe.v));
              var u = !this._prevMat.equals(this.mat);
              if ((u || this.pe._mdf) && this.comp.threeDElements) {
                n = this.comp.threeDElements.length;
                var d, f, p;
                for (t = 0; t < n; t += 1)
                  if (((d = this.comp.threeDElements[t]), d.type === `3d`)) {
                    if (u) {
                      var m = this.mat.toCSS();
                      ((p = d.container.style),
                        (p.transform = m),
                        (p.webkitTransform = m));
                    }
                    this.pe._mdf &&
                      ((f = d.perspectiveElem.style),
                      (f.perspective = this.pe.v + `px`),
                      (f.webkitPerspective = this.pe.v + `px`));
                  }
                this.mat.clone(this._prevMat);
              }
            }
            this._isFirstFrame = !1;
          }),
          (HCameraElement.prototype.prepareFrame = function (e) {
            this.prepareProperties(e, !0);
          }),
          (HCameraElement.prototype.destroy = function () {}),
          (HCameraElement.prototype.getBaseElement = function () {
            return null;
          }));
        function HImageElement(e, t, n) {
          ((this.assetData = t.getAssetData(e.refId)),
            this.initElement(e, t, n));
        }
        (extendPrototype(
          [
            BaseElement,
            TransformElement,
            HBaseElement,
            HSolidElement,
            HierarchyElement,
            FrameElement,
            RenderableElement,
          ],
          HImageElement,
        ),
          (HImageElement.prototype.createContent = function () {
            var e = this.globalData.getAssetsPath(this.assetData),
              t = new Image();
            (this.data.hasMask
              ? ((this.imageElem = createNS(`image`)),
                this.imageElem.setAttribute(`width`, this.assetData.w + `px`),
                this.imageElem.setAttribute(`height`, this.assetData.h + `px`),
                this.imageElem.setAttributeNS(
                  `http://www.w3.org/1999/xlink`,
                  `href`,
                  e,
                ),
                this.layerElement.appendChild(this.imageElem),
                this.baseElement.setAttribute(`width`, this.assetData.w),
                this.baseElement.setAttribute(`height`, this.assetData.h))
              : this.layerElement.appendChild(t),
              (t.crossOrigin = `anonymous`),
              (t.src = e),
              this.data.ln &&
                this.baseElement.setAttribute(`id`, this.data.ln));
          }));
        function HybridRendererBase(e, t) {
          ((this.animationItem = e),
            (this.layers = null),
            (this.renderedFrame = -1),
            (this.renderConfig = {
              className: (t && t.className) || ``,
              imagePreserveAspectRatio:
                (t && t.imagePreserveAspectRatio) || `xMidYMid slice`,
              hideOnTransparent: !(t && t.hideOnTransparent === !1),
              filterSize: {
                width: (t && t.filterSize && t.filterSize.width) || `400%`,
                height: (t && t.filterSize && t.filterSize.height) || `400%`,
                x: (t && t.filterSize && t.filterSize.x) || `-100%`,
                y: (t && t.filterSize && t.filterSize.y) || `-100%`,
              },
            }),
            (this.globalData = {
              _mdf: !1,
              frameNum: -1,
              renderConfig: this.renderConfig,
            }),
            (this.pendingElements = []),
            (this.elements = []),
            (this.threeDElements = []),
            (this.destroyed = !1),
            (this.camera = null),
            (this.supports3d = !0),
            (this.rendererType = `html`));
        }
        (extendPrototype([BaseRenderer], HybridRendererBase),
          (HybridRendererBase.prototype.buildItem =
            SVGRenderer.prototype.buildItem),
          (HybridRendererBase.prototype.checkPendingElements = function () {
            for (; this.pendingElements.length; )
              this.pendingElements.pop().checkParenting();
          }),
          (HybridRendererBase.prototype.appendElementInPos = function (e, t) {
            var n = e.getBaseElement();
            if (n) {
              var r = this.layers[t];
              if (!r.ddd || !this.supports3d) {
                if (this.threeDElements) this.addTo3dContainer(n, t);
                else {
                  for (var i = 0, a, o, s; i < t; )
                    (this.elements[i] &&
                      this.elements[i] !== !0 &&
                      this.elements[i].getBaseElement &&
                      ((o = this.elements[i]),
                      (s = this.layers[i].ddd
                        ? this.getThreeDContainerByPos(i)
                        : o.getBaseElement()),
                      (a = s || a)),
                      (i += 1));
                  a
                    ? (!r.ddd || !this.supports3d) &&
                      this.layerElement.insertBefore(n, a)
                    : (!r.ddd || !this.supports3d) &&
                      this.layerElement.appendChild(n);
                }
              } else this.addTo3dContainer(n, t);
            }
          }),
          (HybridRendererBase.prototype.createShape = function (e) {
            return this.supports3d
              ? new HShapeElement(e, this.globalData, this)
              : new SVGShapeElement(e, this.globalData, this);
          }),
          (HybridRendererBase.prototype.createText = function (e) {
            return this.supports3d
              ? new HTextElement(e, this.globalData, this)
              : new SVGTextLottieElement(e, this.globalData, this);
          }),
          (HybridRendererBase.prototype.createCamera = function (e) {
            return (
              (this.camera = new HCameraElement(e, this.globalData, this)),
              this.camera
            );
          }),
          (HybridRendererBase.prototype.createImage = function (e) {
            return this.supports3d
              ? new HImageElement(e, this.globalData, this)
              : new IImageElement(e, this.globalData, this);
          }),
          (HybridRendererBase.prototype.createSolid = function (e) {
            return this.supports3d
              ? new HSolidElement(e, this.globalData, this)
              : new ISolidElement(e, this.globalData, this);
          }),
          (HybridRendererBase.prototype.createNull =
            SVGRenderer.prototype.createNull),
          (HybridRendererBase.prototype.getThreeDContainerByPos = function (e) {
            for (var t = 0, n = this.threeDElements.length; t < n; ) {
              if (
                this.threeDElements[t].startPos <= e &&
                this.threeDElements[t].endPos >= e
              )
                return this.threeDElements[t].perspectiveElem;
              t += 1;
            }
            return null;
          }),
          (HybridRendererBase.prototype.createThreeDContainer = function (
            e,
            t,
          ) {
            var n = createTag(`div`),
              r,
              i;
            styleDiv(n);
            var a = createTag(`div`);
            if ((styleDiv(a), t === `3d`)) {
              ((r = n.style),
                (r.width = this.globalData.compSize.w + `px`),
                (r.height = this.globalData.compSize.h + `px`));
              var o = `50% 50%`;
              ((r.webkitTransformOrigin = o),
                (r.mozTransformOrigin = o),
                (r.transformOrigin = o),
                (i = a.style));
              var s = `matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)`;
              ((i.transform = s), (i.webkitTransform = s));
            }
            n.appendChild(a);
            var c = {
              container: a,
              perspectiveElem: n,
              startPos: e,
              endPos: e,
              type: t,
            };
            return (this.threeDElements.push(c), c);
          }),
          (HybridRendererBase.prototype.build3dContainers = function () {
            var e,
              t = this.layers.length,
              n,
              r = ``;
            for (e = 0; e < t; e += 1)
              this.layers[e].ddd && this.layers[e].ty !== 3
                ? (r !== `3d` &&
                    ((r = `3d`), (n = this.createThreeDContainer(e, `3d`))),
                  (n.endPos = Math.max(n.endPos, e)))
                : (r !== `2d` &&
                    ((r = `2d`), (n = this.createThreeDContainer(e, `2d`))),
                  (n.endPos = Math.max(n.endPos, e)));
            for (t = this.threeDElements.length, e = t - 1; e >= 0; --e)
              this.resizerElem.appendChild(
                this.threeDElements[e].perspectiveElem,
              );
          }),
          (HybridRendererBase.prototype.addTo3dContainer = function (e, t) {
            for (var n = 0, r = this.threeDElements.length; n < r; ) {
              if (t <= this.threeDElements[n].endPos) {
                for (var i = this.threeDElements[n].startPos, a; i < t; )
                  (this.elements[i] &&
                    this.elements[i].getBaseElement &&
                    (a = this.elements[i].getBaseElement()),
                    (i += 1));
                a
                  ? this.threeDElements[n].container.insertBefore(e, a)
                  : this.threeDElements[n].container.appendChild(e);
                break;
              }
              n += 1;
            }
          }),
          (HybridRendererBase.prototype.configAnimation = function (e) {
            var t = createTag(`div`),
              n = this.animationItem.wrapper,
              r = t.style;
            ((r.width = e.w + `px`),
              (r.height = e.h + `px`),
              (this.resizerElem = t),
              styleDiv(t),
              (r.transformStyle = `flat`),
              (r.mozTransformStyle = `flat`),
              (r.webkitTransformStyle = `flat`),
              this.renderConfig.className &&
                t.setAttribute(`class`, this.renderConfig.className),
              n.appendChild(t),
              (r.overflow = `hidden`));
            var i = createNS(`svg`);
            (i.setAttribute(`width`, `1`),
              i.setAttribute(`height`, `1`),
              styleDiv(i),
              this.resizerElem.appendChild(i));
            var a = createNS(`defs`);
            (i.appendChild(a),
              (this.data = e),
              this.setupGlobalData(e, i),
              (this.globalData.defs = a),
              (this.layers = e.layers),
              (this.layerElement = this.resizerElem),
              this.build3dContainers(),
              this.updateContainerSize());
          }),
          (HybridRendererBase.prototype.destroy = function () {
            (this.animationItem.wrapper &&
              (this.animationItem.wrapper.innerText = ``),
              (this.animationItem.container = null),
              (this.globalData.defs = null));
            var e,
              t = this.layers ? this.layers.length : 0;
            for (e = 0; e < t; e += 1)
              this.elements[e] &&
                this.elements[e].destroy &&
                this.elements[e].destroy();
            ((this.elements.length = 0),
              (this.destroyed = !0),
              (this.animationItem = null));
          }),
          (HybridRendererBase.prototype.updateContainerSize = function () {
            var e = this.animationItem.wrapper.offsetWidth,
              t = this.animationItem.wrapper.offsetHeight,
              n = e / t,
              r = this.globalData.compSize.w / this.globalData.compSize.h,
              i,
              a,
              o,
              s;
            r > n
              ? ((i = e / this.globalData.compSize.w),
                (a = e / this.globalData.compSize.w),
                (o = 0),
                (s =
                  (t -
                    this.globalData.compSize.h *
                      (e / this.globalData.compSize.w)) /
                  2))
              : ((i = t / this.globalData.compSize.h),
                (a = t / this.globalData.compSize.h),
                (o =
                  (e -
                    this.globalData.compSize.w *
                      (t / this.globalData.compSize.h)) /
                  2),
                (s = 0));
            var c = this.resizerElem.style;
            ((c.webkitTransform =
              `matrix3d(` +
              i +
              `,0,0,0,0,` +
              a +
              `,0,0,0,0,1,0,` +
              o +
              `,` +
              s +
              `,0,1)`),
              (c.transform = c.webkitTransform));
          }),
          (HybridRendererBase.prototype.renderFrame =
            SVGRenderer.prototype.renderFrame),
          (HybridRendererBase.prototype.hide = function () {
            this.resizerElem.style.display = `none`;
          }),
          (HybridRendererBase.prototype.show = function () {
            this.resizerElem.style.display = `block`;
          }),
          (HybridRendererBase.prototype.initItems = function () {
            if ((this.buildAllItems(), this.camera)) this.camera.setup();
            else {
              var e = this.globalData.compSize.w,
                t = this.globalData.compSize.h,
                n,
                r = this.threeDElements.length;
              for (n = 0; n < r; n += 1) {
                var i = this.threeDElements[n].perspectiveElem.style;
                ((i.webkitPerspective = Math.sqrt(e ** 2 + t ** 2) + `px`),
                  (i.perspective = i.webkitPerspective));
              }
            }
          }),
          (HybridRendererBase.prototype.searchExtraCompositions = function (e) {
            var t,
              n = e.length,
              r = createTag(`div`);
            for (t = 0; t < n; t += 1)
              if (e[t].xt) {
                var i = this.createComp(e[t], r, this.globalData.comp, null);
                (i.initExpressions(),
                  this.globalData.projectInterface.registerComposition(i));
              }
          }));
        function HCompElement(e, t, n) {
          ((this.layers = e.layers),
            (this.supports3d = !e.hasMask),
            (this.completeLayers = !1),
            (this.pendingElements = []),
            (this.elements = this.layers
              ? createSizedArray(this.layers.length)
              : []),
            this.initElement(e, t, n),
            (this.tm = e.tm
              ? PropertyFactory.getProp(this, e.tm, 0, t.frameRate, this)
              : { _placeholder: !0 }));
        }
        (extendPrototype(
          [HybridRendererBase, ICompElement, HBaseElement],
          HCompElement,
        ),
          (HCompElement.prototype._createBaseContainerElements =
            HCompElement.prototype.createContainerElements),
          (HCompElement.prototype.createContainerElements = function () {
            (this._createBaseContainerElements(),
              this.data.hasMask
                ? (this.svgElement.setAttribute(`width`, this.data.w),
                  this.svgElement.setAttribute(`height`, this.data.h),
                  (this.transformedElement = this.baseElement))
                : (this.transformedElement = this.layerElement));
          }),
          (HCompElement.prototype.addTo3dContainer = function (e, t) {
            for (var n = 0, r; n < t; )
              (this.elements[n] &&
                this.elements[n].getBaseElement &&
                (r = this.elements[n].getBaseElement()),
                (n += 1));
            r
              ? this.layerElement.insertBefore(e, r)
              : this.layerElement.appendChild(e);
          }),
          (HCompElement.prototype.createComp = function (e) {
            return this.supports3d
              ? new HCompElement(e, this.globalData, this)
              : new SVGCompElement(e, this.globalData, this);
          }));
        function HybridRenderer(e, t) {
          ((this.animationItem = e),
            (this.layers = null),
            (this.renderedFrame = -1),
            (this.renderConfig = {
              className: (t && t.className) || ``,
              imagePreserveAspectRatio:
                (t && t.imagePreserveAspectRatio) || `xMidYMid slice`,
              hideOnTransparent: !(t && t.hideOnTransparent === !1),
              filterSize: {
                width: (t && t.filterSize && t.filterSize.width) || `400%`,
                height: (t && t.filterSize && t.filterSize.height) || `400%`,
                x: (t && t.filterSize && t.filterSize.x) || `-100%`,
                y: (t && t.filterSize && t.filterSize.y) || `-100%`,
              },
              runExpressions:
                !t || t.runExpressions === void 0 || t.runExpressions,
            }),
            (this.globalData = {
              _mdf: !1,
              frameNum: -1,
              renderConfig: this.renderConfig,
            }),
            (this.pendingElements = []),
            (this.elements = []),
            (this.threeDElements = []),
            (this.destroyed = !1),
            (this.camera = null),
            (this.supports3d = !0),
            (this.rendererType = `html`));
        }
        (extendPrototype([HybridRendererBase], HybridRenderer),
          (HybridRenderer.prototype.createComp = function (e) {
            return this.supports3d
              ? new HCompElement(e, this.globalData, this)
              : new SVGCompElement(e, this.globalData, this);
          }));
        var CompExpressionInterface = (function () {
          return function (e) {
            function t(t) {
              for (var n = 0, r = e.layers.length; n < r; ) {
                if (e.layers[n].nm === t || e.layers[n].ind === t)
                  return e.elements[n].layerInterface;
                n += 1;
              }
              return null;
            }
            return (
              Object.defineProperty(t, "_name", { value: e.data.nm }),
              (t.layer = t),
              (t.pixelAspect = 1),
              (t.height = e.data.h || e.globalData.compSize.h),
              (t.width = e.data.w || e.globalData.compSize.w),
              (t.pixelAspect = 1),
              (t.frameDuration = 1 / e.globalData.frameRate),
              (t.displayStartTime = 0),
              (t.numLayers = e.layers.length),
              t
            );
          };
        })();
        function _typeof$2(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof$2 =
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
            _typeof$2(e)
          );
        }
        function seedRandom(e, t) {
          var n = this,
            r = 256,
            i = 6,
            a = 52,
            o = `random`,
            s = t.pow(r, i),
            c = t.pow(2, a),
            l = c * 2,
            u = r - 1,
            d;
          function f(n, a, u) {
            var d = [];
            a = a === !0 ? { entropy: !0 } : a || {};
            var f = g(h(a.entropy ? [n, v(e)] : n === null ? _() : n, 3), d),
              y = new p(d),
              b = function () {
                for (var e = y.g(i), t = s, n = 0; e < c; )
                  ((e = (e + n) * r), (t *= r), (n = y.g(1)));
                for (; e >= l; ) ((e /= 2), (t /= 2), (n >>>= 1));
                return (e + n) / t;
              };
            return (
              (b.int32 = function () {
                return y.g(4) | 0;
              }),
              (b.quick = function () {
                return y.g(4) / 4294967296;
              }),
              (b.double = b),
              g(v(y.S), e),
              (
                a.pass ||
                u ||
                function (e, n, r, i) {
                  return (
                    i &&
                      (i.S && m(i, y),
                      (e.state = function () {
                        return m(y, {});
                      })),
                    r ? ((t[o] = e), n) : e
                  );
                }
              )(b, f, `global` in a ? a.global : this == t, a.state)
            );
          }
          t[`seed` + o] = f;
          function p(e) {
            var t,
              n = e.length,
              i = this,
              a = 0,
              o = (i.i = i.j = 0),
              s = (i.S = []);
            for (n || (e = [n++]); a < r; ) s[a] = a++;
            for (a = 0; a < r; a++)
              ((s[a] = s[(o = u & (o + e[a % n] + (t = s[a])))]), (s[o] = t));
            i.g = function (e) {
              for (var t, n = 0, a = i.i, o = i.j, s = i.S; e--; )
                ((t = s[(a = u & (a + 1))]),
                  (n =
                    n * r +
                    s[u & ((s[a] = s[(o = u & (o + t))]) + (s[o] = t))]));
              return ((i.i = a), (i.j = o), n);
            };
          }
          function m(e, t) {
            return ((t.i = e.i), (t.j = e.j), (t.S = e.S.slice()), t);
          }
          function h(e, t) {
            var n = [],
              r = _typeof$2(e),
              i;
            if (t && r == `object`)
              for (i in e)
                try {
                  n.push(h(e[i], t - 1));
                } catch {}
            return n.length ? n : r == `string` ? e : e + `\0`;
          }
          function g(e, t) {
            for (var n = e + ``, r, i = 0; i < n.length; )
              t[u & i] = u & ((r ^= t[u & i] * 19) + n.charCodeAt(i++));
            return v(t);
          }
          function _() {
            try {
              if (d) return v(d.randomBytes(r));
              var t = new Uint8Array(r);
              return ((n.crypto || n.msCrypto).getRandomValues(t), v(t));
            } catch {
              var i = n.navigator,
                a = i && i.plugins;
              return [+new Date(), n, a, n.screen, v(e)];
            }
          }
          function v(e) {
            return String.fromCharCode.apply(0, e);
          }
          g(t.random(), e);
        }
        function initialize$2(e) {
          seedRandom([], e);
        }
        var propTypes = { SHAPE: `shape` };
        function _typeof$1(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof$1 =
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
            _typeof$1(e)
          );
        }
        var ExpressionManager = (function () {
            var ob = {},
              Math = BMMath,
              window = null,
              document = null,
              XMLHttpRequest = null,
              fetch = null,
              frames = null,
              _lottieGlobal = {};
            initialize$2(BMMath);
            function resetFrame() {
              _lottieGlobal = {};
            }
            function $bm_isInstanceOfArray(e) {
              return e.constructor === Array || e.constructor === Float32Array;
            }
            function isNumerable(e, t) {
              return (
                e === `number` ||
                t instanceof Number ||
                e === `boolean` ||
                e === `string`
              );
            }
            function $bm_neg(e) {
              var t = _typeof$1(e);
              if (t === `number` || e instanceof Number || t === `boolean`)
                return -e;
              if ($bm_isInstanceOfArray(e)) {
                var n,
                  r = e.length,
                  i = [];
                for (n = 0; n < r; n += 1) i[n] = -e[n];
                return i;
              }
              return e.propType ? e.v : -e;
            }
            var easeInBez = BezierFactory.getBezierEasing(
                0.333,
                0,
                0.833,
                0.833,
                `easeIn`,
              ).get,
              easeOutBez = BezierFactory.getBezierEasing(
                0.167,
                0.167,
                0.667,
                1,
                `easeOut`,
              ).get,
              easeInOutBez = BezierFactory.getBezierEasing(
                0.33,
                0,
                0.667,
                1,
                `easeInOut`,
              ).get;
            function sum(e, t) {
              var n = _typeof$1(e),
                r = _typeof$1(t);
              if (
                (isNumerable(n, e) && isNumerable(r, t)) ||
                n === `string` ||
                r === `string`
              )
                return e + t;
              if ($bm_isInstanceOfArray(e) && isNumerable(r, t))
                return ((e = e.slice(0)), (e[0] += t), e);
              if (isNumerable(n, e) && $bm_isInstanceOfArray(t))
                return ((t = t.slice(0)), (t[0] = e + t[0]), t);
              if ($bm_isInstanceOfArray(e) && $bm_isInstanceOfArray(t)) {
                for (
                  var i = 0, a = e.length, o = t.length, s = [];
                  i < a || i < o;

                )
                  ((typeof e[i] == `number` || e[i] instanceof Number) &&
                  (typeof t[i] == `number` || t[i] instanceof Number)
                    ? (s[i] = e[i] + t[i])
                    : (s[i] = t[i] === void 0 ? e[i] : e[i] || t[i]),
                    (i += 1));
                return s;
              }
              return 0;
            }
            var add = sum;
            function sub(e, t) {
              var n = _typeof$1(e),
                r = _typeof$1(t);
              if (isNumerable(n, e) && isNumerable(r, t))
                return (
                  n === `string` && (e = parseInt(e, 10)),
                  r === `string` && (t = parseInt(t, 10)),
                  e - t
                );
              if ($bm_isInstanceOfArray(e) && isNumerable(r, t))
                return ((e = e.slice(0)), (e[0] -= t), e);
              if (isNumerable(n, e) && $bm_isInstanceOfArray(t))
                return ((t = t.slice(0)), (t[0] = e - t[0]), t);
              if ($bm_isInstanceOfArray(e) && $bm_isInstanceOfArray(t)) {
                for (
                  var i = 0, a = e.length, o = t.length, s = [];
                  i < a || i < o;

                )
                  ((typeof e[i] == `number` || e[i] instanceof Number) &&
                  (typeof t[i] == `number` || t[i] instanceof Number)
                    ? (s[i] = e[i] - t[i])
                    : (s[i] = t[i] === void 0 ? e[i] : e[i] || t[i]),
                    (i += 1));
                return s;
              }
              return 0;
            }
            function mul(e, t) {
              var n = _typeof$1(e),
                r = _typeof$1(t),
                i;
              if (isNumerable(n, e) && isNumerable(r, t)) return e * t;
              var a, o;
              if ($bm_isInstanceOfArray(e) && isNumerable(r, t)) {
                for (
                  o = e.length, i = createTypedArray(`float32`, o), a = 0;
                  a < o;
                  a += 1
                )
                  i[a] = e[a] * t;
                return i;
              }
              if (isNumerable(n, e) && $bm_isInstanceOfArray(t)) {
                for (
                  o = t.length, i = createTypedArray(`float32`, o), a = 0;
                  a < o;
                  a += 1
                )
                  i[a] = e * t[a];
                return i;
              }
              return 0;
            }
            function div(e, t) {
              var n = _typeof$1(e),
                r = _typeof$1(t),
                i;
              if (isNumerable(n, e) && isNumerable(r, t)) return e / t;
              var a, o;
              if ($bm_isInstanceOfArray(e) && isNumerable(r, t)) {
                for (
                  o = e.length, i = createTypedArray(`float32`, o), a = 0;
                  a < o;
                  a += 1
                )
                  i[a] = e[a] / t;
                return i;
              }
              if (isNumerable(n, e) && $bm_isInstanceOfArray(t)) {
                for (
                  o = t.length, i = createTypedArray(`float32`, o), a = 0;
                  a < o;
                  a += 1
                )
                  i[a] = e / t[a];
                return i;
              }
              return 0;
            }
            function mod(e, t) {
              return (
                typeof e == `string` && (e = parseInt(e, 10)),
                typeof t == `string` && (t = parseInt(t, 10)),
                e % t
              );
            }
            var $bm_sum = sum,
              $bm_sub = sub,
              $bm_mul = mul,
              $bm_div = div,
              $bm_mod = mod;
            function clamp(e, t, n) {
              if (t > n) {
                var r = n;
                ((n = t), (t = r));
              }
              return Math.min(Math.max(e, t), n);
            }
            function radiansToDegrees(e) {
              return e / degToRads;
            }
            var radians_to_degrees = radiansToDegrees;
            function degreesToRadians(e) {
              return e * degToRads;
            }
            var degrees_to_radians = radiansToDegrees,
              helperLengthArray = [0, 0, 0, 0, 0, 0];
            function length(e, t) {
              if (typeof e == `number` || e instanceof Number)
                return ((t ||= 0), Math.abs(e - t));
              t ||= helperLengthArray;
              var n,
                r = Math.min(e.length, t.length),
                i = 0;
              for (n = 0; n < r; n += 1) i += Math.pow(t[n] - e[n], 2);
              return Math.sqrt(i);
            }
            function normalize(e) {
              return div(e, length(e));
            }
            function rgbToHsl(e) {
              var t = e[0],
                n = e[1],
                r = e[2],
                i = Math.max(t, n, r),
                a = Math.min(t, n, r),
                o,
                s,
                c = (i + a) / 2;
              if (i === a) ((o = 0), (s = 0));
              else {
                var l = i - a;
                switch (((s = c > 0.5 ? l / (2 - i - a) : l / (i + a)), i)) {
                  case t:
                    o = (n - r) / l + (n < r ? 6 : 0);
                    break;
                  case n:
                    o = (r - t) / l + 2;
                    break;
                  case r:
                    o = (t - n) / l + 4;
                }
                o /= 6;
              }
              return [o, s, c, e[3]];
            }
            function hue2rgb(e, t, n) {
              return (
                n < 0 && (n += 1),
                n > 1 && --n,
                n < 1 / 6
                  ? e + (t - e) * 6 * n
                  : n < 1 / 2
                    ? t
                    : n < 2 / 3
                      ? e + (t - e) * (2 / 3 - n) * 6
                      : e
              );
            }
            function hslToRgb(e) {
              var t = e[0],
                n = e[1],
                r = e[2],
                i,
                a,
                o;
              if (n === 0) ((i = r), (o = r), (a = r));
              else {
                var s = r < 0.5 ? r * (1 + n) : r + n - r * n,
                  c = 2 * r - s;
                ((i = hue2rgb(c, s, t + 1 / 3)),
                  (a = hue2rgb(c, s, t)),
                  (o = hue2rgb(c, s, t - 1 / 3)));
              }
              return [i, a, o, e[3]];
            }
            function linear(e, t, n, r, i) {
              if (
                ((r === void 0 || i === void 0) &&
                  ((r = t), (i = n), (t = 0), (n = 1)),
                n < t)
              ) {
                var a = n;
                ((n = t), (t = a));
              }
              if (e <= t) return r;
              if (e >= n) return i;
              var o = n === t ? 0 : (e - t) / (n - t);
              if (!r.length) return r + (i - r) * o;
              var s,
                c = r.length,
                l = createTypedArray(`float32`, c);
              for (s = 0; s < c; s += 1) l[s] = r[s] + (i[s] - r[s]) * o;
              return l;
            }
            function random(e, t) {
              if (
                (t === void 0 &&
                  (e === void 0 ? ((e = 0), (t = 1)) : ((t = e), (e = void 0))),
                t.length)
              ) {
                var n,
                  r = t.length;
                e ||= createTypedArray(`float32`, r);
                var i = createTypedArray(`float32`, r),
                  a = BMMath.random();
                for (n = 0; n < r; n += 1) i[n] = e[n] + a * (t[n] - e[n]);
                return i;
              }
              e === void 0 && (e = 0);
              var o = BMMath.random();
              return e + o * (t - e);
            }
            function createPath(e, t, n, r) {
              var i,
                a = e.length,
                o = shapePool.newElement();
              o.setPathData(!!r, a);
              var s = [0, 0],
                c,
                l;
              for (i = 0; i < a; i += 1)
                ((c = t && t[i] ? t[i] : s),
                  (l = n && n[i] ? n[i] : s),
                  o.setTripleAt(
                    e[i][0],
                    e[i][1],
                    l[0] + e[i][0],
                    l[1] + e[i][1],
                    c[0] + e[i][0],
                    c[1] + e[i][1],
                    i,
                    !0,
                  ));
              return o;
            }
            function initiateExpression(elem, data, property) {
              function noOp(e) {
                return e;
              }
              if (!elem.globalData.renderConfig.runExpressions) return noOp;
              var val = data.x,
                needsVelocity = /velocity(?![\w\d])/.test(val),
                _needsRandom = val.indexOf(`random`) !== -1,
                elemType = elem.data.ty,
                transform,
                $bm_transform,
                content,
                effect,
                thisProperty = property;
              ((thisProperty._name = elem.data.nm),
                (thisProperty.valueAtTime = thisProperty.getValueAtTime),
                Object.defineProperty(thisProperty, "value", {
                  get: function () {
                    return thisProperty.v;
                  },
                }),
                (elem.comp.frameDuration = 1 / elem.comp.globalData.frameRate),
                (elem.comp.displayStartTime = 0));
              var inPoint = elem.data.ip / elem.comp.globalData.frameRate,
                outPoint = elem.data.op / elem.comp.globalData.frameRate,
                width = elem.data.sw ? elem.data.sw : 0,
                height = elem.data.sh ? elem.data.sh : 0,
                name = elem.data.nm,
                loopIn,
                loop_in,
                loopOut,
                loop_out,
                smooth,
                toWorld,
                fromWorld,
                fromComp,
                toComp,
                fromCompToSurface,
                position,
                rotation,
                anchorPoint,
                scale,
                thisLayer,
                thisComp,
                mask,
                valueAtTime,
                velocityAtTime,
                scoped_bm_rt,
                expression_function = eval(
                  `[function _expression_function(){` +
                    val +
                    `;scoped_bm_rt=$bm_rt}]`,
                )[0],
                numKeys = property.kf ? data.k.length : 0,
                active = !this.data || this.data.hd !== !0,
                wiggle = function (e, t) {
                  var n,
                    r,
                    i = this.pv.length ? this.pv.length : 1,
                    a = createTypedArray(`float32`, i);
                  e = 5;
                  var o = Math.floor(time * e);
                  for (n = 0, r = 0; n < o; ) {
                    for (r = 0; r < i; r += 1)
                      a[r] += -t + t * 2 * BMMath.random();
                    n += 1;
                  }
                  var s = time * e,
                    c = s - Math.floor(s),
                    l = createTypedArray(`float32`, i);
                  if (i > 1) {
                    for (r = 0; r < i; r += 1)
                      l[r] =
                        this.pv[r] + a[r] + (-t + t * 2 * BMMath.random()) * c;
                    return l;
                  }
                  return this.pv + a[0] + (-t + t * 2 * BMMath.random()) * c;
                }.bind(this);
              (thisProperty.loopIn &&
                ((loopIn = thisProperty.loopIn.bind(thisProperty)),
                (loop_in = loopIn)),
                thisProperty.loopOut &&
                  ((loopOut = thisProperty.loopOut.bind(thisProperty)),
                  (loop_out = loopOut)),
                thisProperty.smooth &&
                  (smooth = thisProperty.smooth.bind(thisProperty)));
              function loopInDuration(e, t) {
                return loopIn(e, t, !0);
              }
              function loopOutDuration(e, t) {
                return loopOut(e, t, !0);
              }
              (this.getValueAtTime &&
                (valueAtTime = this.getValueAtTime.bind(this)),
                this.getVelocityAtTime &&
                  (velocityAtTime = this.getVelocityAtTime.bind(this)));
              var comp = elem.comp.globalData.projectInterface.bind(
                elem.comp.globalData.projectInterface,
              );
              function lookAt(e, t) {
                var n = [t[0] - e[0], t[1] - e[1], t[2] - e[2]],
                  r =
                    Math.atan2(n[0], Math.sqrt(n[1] * n[1] + n[2] * n[2])) /
                    degToRads;
                return [-Math.atan2(n[1], n[2]) / degToRads, r, 0];
              }
              function easeOut(e, t, n, r, i) {
                return applyEase(easeOutBez, e, t, n, r, i);
              }
              function easeIn(e, t, n, r, i) {
                return applyEase(easeInBez, e, t, n, r, i);
              }
              function ease(e, t, n, r, i) {
                return applyEase(easeInOutBez, e, t, n, r, i);
              }
              function applyEase(e, t, n, r, i, a) {
                (i === void 0 ? ((i = n), (a = r)) : (t = (t - n) / (r - n)),
                  t > 1 ? (t = 1) : t < 0 && (t = 0));
                var o = e(t);
                if ($bm_isInstanceOfArray(i)) {
                  var s,
                    c = i.length,
                    l = createTypedArray(`float32`, c);
                  for (s = 0; s < c; s += 1) l[s] = (a[s] - i[s]) * o + i[s];
                  return l;
                }
                return (a - i) * o + i;
              }
              function nearestKey(e) {
                var t,
                  n = data.k.length,
                  r,
                  i;
                if (!data.k.length || typeof data.k[0] == `number`)
                  ((r = 0), (i = 0));
                else if (
                  ((r = -1),
                  (e *= elem.comp.globalData.frameRate),
                  e < data.k[0].t)
                )
                  ((r = 1), (i = data.k[0].t));
                else {
                  for (t = 0; t < n - 1; t += 1)
                    if (e === data.k[t].t) {
                      ((r = t + 1), (i = data.k[t].t));
                      break;
                    } else if (e > data.k[t].t && e < data.k[t + 1].t) {
                      e - data.k[t].t > data.k[t + 1].t - e
                        ? ((r = t + 2), (i = data.k[t + 1].t))
                        : ((r = t + 1), (i = data.k[t].t));
                      break;
                    }
                  r === -1 && ((r = t + 1), (i = data.k[t].t));
                }
                var a = {};
                return (
                  (a.index = r),
                  (a.time = i / elem.comp.globalData.frameRate),
                  a
                );
              }
              function key(e) {
                var t, n, r;
                if (!data.k.length || typeof data.k[0] == `number`)
                  throw Error(`The property has no keyframe at index ` + e);
                (--e,
                  (t = {
                    time: data.k[e].t / elem.comp.globalData.frameRate,
                    value: [],
                  }));
                var i = Object.prototype.hasOwnProperty.call(data.k[e], `s`)
                  ? data.k[e].s
                  : data.k[e - 1].e;
                for (r = i.length, n = 0; n < r; n += 1)
                  ((t[n] = i[n]), (t.value[n] = i[n]));
                return t;
              }
              function framesToTime(e, t) {
                return ((t ||= elem.comp.globalData.frameRate), e / t);
              }
              function timeToFrames(e, t) {
                return (
                  !e && e !== 0 && (e = time),
                  (t ||= elem.comp.globalData.frameRate),
                  e * t
                );
              }
              function seedRandom(e) {
                BMMath.seedrandom(randSeed + e);
              }
              function sourceRectAtTime() {
                return elem.sourceRectAtTime();
              }
              function substring(e, t) {
                return typeof value == `string`
                  ? t === void 0
                    ? value.substring(e)
                    : value.substring(e, t)
                  : ``;
              }
              function substr(e, t) {
                return typeof value == `string`
                  ? t === void 0
                    ? value.substr(e)
                    : value.substr(e, t)
                  : ``;
              }
              function posterizeTime(e) {
                ((time = e === 0 ? 0 : Math.floor(time * e) / e),
                  (value = valueAtTime(time)));
              }
              var time,
                velocity,
                value,
                text,
                textIndex,
                textTotal,
                selectorValue,
                index = elem.data.ind,
                hasParent = !!(elem.hierarchy && elem.hierarchy.length),
                parent,
                randSeed = Math.floor(Math.random() * 1e6),
                globalData = elem.globalData;
              function executeExpression(e) {
                return (
                  (value = e),
                  this.frameExpressionId === elem.globalData.frameId &&
                  this.propType !== `textSelector`
                    ? value
                    : (this.propType === `textSelector` &&
                        ((textIndex = this.textIndex),
                        (textTotal = this.textTotal),
                        (selectorValue = this.selectorValue)),
                      thisLayer ||
                        ((text = elem.layerInterface.text),
                        (thisLayer = elem.layerInterface),
                        (thisComp = elem.comp.compInterface),
                        (toWorld = thisLayer.toWorld.bind(thisLayer)),
                        (fromWorld = thisLayer.fromWorld.bind(thisLayer)),
                        (fromComp = thisLayer.fromComp.bind(thisLayer)),
                        (toComp = thisLayer.toComp.bind(thisLayer)),
                        (mask = thisLayer.mask
                          ? thisLayer.mask.bind(thisLayer)
                          : null),
                        (fromCompToSurface = fromComp)),
                      transform ||
                        ((transform =
                          elem.layerInterface(`ADBE Transform Group`)),
                        ($bm_transform = transform),
                        transform && (anchorPoint = transform.anchorPoint)),
                      elemType === 4 &&
                        !content &&
                        (content = thisLayer(`ADBE Root Vectors Group`)),
                      (effect ||= thisLayer(4)),
                      (hasParent = !!(elem.hierarchy && elem.hierarchy.length)),
                      hasParent &&
                        !parent &&
                        (parent = elem.hierarchy[0].layerInterface),
                      (time =
                        this.comp.renderedFrame /
                        this.comp.globalData.frameRate),
                      _needsRandom && seedRandom(randSeed + time),
                      needsVelocity && (velocity = velocityAtTime(time)),
                      expression_function(),
                      (this.frameExpressionId = elem.globalData.frameId),
                      (scoped_bm_rt =
                        scoped_bm_rt.propType === propTypes.SHAPE
                          ? scoped_bm_rt.v
                          : scoped_bm_rt),
                      scoped_bm_rt)
                );
              }
              return (
                (executeExpression.__preventDeadCodeRemoval = [
                  $bm_transform,
                  anchorPoint,
                  time,
                  velocity,
                  inPoint,
                  outPoint,
                  width,
                  height,
                  name,
                  loop_in,
                  loop_out,
                  smooth,
                  toComp,
                  fromCompToSurface,
                  toWorld,
                  fromWorld,
                  mask,
                  position,
                  rotation,
                  scale,
                  thisComp,
                  numKeys,
                  active,
                  wiggle,
                  loopInDuration,
                  loopOutDuration,
                  comp,
                  lookAt,
                  easeOut,
                  easeIn,
                  ease,
                  nearestKey,
                  key,
                  text,
                  textIndex,
                  textTotal,
                  selectorValue,
                  framesToTime,
                  timeToFrames,
                  sourceRectAtTime,
                  substring,
                  substr,
                  posterizeTime,
                  index,
                  globalData,
                ]),
                executeExpression
              );
            }
            return (
              (ob.initiateExpression = initiateExpression),
              (ob.__preventDeadCodeRemoval = [
                window,
                document,
                XMLHttpRequest,
                fetch,
                frames,
                $bm_neg,
                add,
                $bm_sum,
                $bm_sub,
                $bm_mul,
                $bm_div,
                $bm_mod,
                clamp,
                radians_to_degrees,
                degreesToRadians,
                degrees_to_radians,
                normalize,
                rgbToHsl,
                hslToRgb,
                linear,
                random,
                createPath,
                _lottieGlobal,
              ]),
              (ob.resetFrame = resetFrame),
              ob
            );
          })(),
          Expressions = (function () {
            var e = {};
            ((e.initExpressions = t),
              (e.resetFrame = ExpressionManager.resetFrame));
            function t(e) {
              var t = 0,
                n = [];
              function r() {
                t += 1;
              }
              function i() {
                (--t, t === 0 && o());
              }
              function a(e) {
                n.indexOf(e) === -1 && n.push(e);
              }
              function o() {
                var e,
                  t = n.length;
                for (e = 0; e < t; e += 1) n[e].release();
                n.length = 0;
              }
              ((e.renderer.compInterface = CompExpressionInterface(e.renderer)),
                e.renderer.globalData.projectInterface.registerComposition(
                  e.renderer,
                ),
                (e.renderer.globalData.pushExpression = r),
                (e.renderer.globalData.popExpression = i),
                (e.renderer.globalData.registerExpressionProperty = a));
            }
            return e;
          })(),
          MaskManagerInterface = (function () {
            function e(e, t) {
              ((this._mask = e), (this._data = t));
            }
            return (
              Object.defineProperty(e.prototype, "maskPath", {
                get: function () {
                  return (
                    this._mask.prop.k && this._mask.prop.getValue(),
                    this._mask.prop
                  );
                },
              }),
              Object.defineProperty(e.prototype, "maskOpacity", {
                get: function () {
                  return (
                    this._mask.op.k && this._mask.op.getValue(),
                    this._mask.op.v * 100
                  );
                },
              }),
              function (t) {
                var n = createSizedArray(t.viewData.length),
                  r,
                  i = t.viewData.length;
                for (r = 0; r < i; r += 1)
                  n[r] = new e(t.viewData[r], t.masksProperties[r]);
                return function (e) {
                  for (r = 0; r < i; ) {
                    if (t.masksProperties[r].nm === e) return n[r];
                    r += 1;
                  }
                  return null;
                };
              }
            );
          })(),
          ExpressionPropertyInterface = (function () {
            var e = { pv: 0, v: 0, mult: 1 },
              t = { pv: [0, 0, 0], v: [0, 0, 0], mult: 1 };
            function n(e, t, n) {
              (Object.defineProperty(e, "velocity", {
                get: function () {
                  return t.getVelocityAtTime(t.comp.currentFrame);
                },
              }),
                (e.numKeys = t.keyframes ? t.keyframes.length : 0),
                (e.key = function (r) {
                  if (!e.numKeys) return 0;
                  var i = ``;
                  i =
                    `s` in t.keyframes[r - 1]
                      ? t.keyframes[r - 1].s
                      : `e` in t.keyframes[r - 2]
                        ? t.keyframes[r - 2].e
                        : t.keyframes[r - 2].s;
                  var a =
                    n === `unidimensional`
                      ? new Number(i)
                      : Object.assign({}, i);
                  return (
                    (a.time =
                      t.keyframes[r - 1].t / t.elem.comp.globalData.frameRate),
                    (a.value = n === `unidimensional` ? i[0] : i),
                    a
                  );
                }),
                (e.valueAtTime = t.getValueAtTime),
                (e.speedAtTime = t.getSpeedAtTime),
                (e.velocityAtTime = t.getVelocityAtTime),
                (e.propertyGroup = t.propertyGroup));
            }
            function r(t) {
              (!t || !(`pv` in t)) && (t = e);
              var r = 1 / t.mult,
                i = t.pv * r,
                a = new Number(i);
              return (
                (a.value = i),
                n(a, t, `unidimensional`),
                function () {
                  return (
                    t.k && t.getValue(),
                    (i = t.v * r),
                    a.value !== i &&
                      ((a = new Number(i)),
                      (a.value = i),
                      (a[0] = i),
                      n(a, t, `unidimensional`)),
                    a
                  );
                }
              );
            }
            function i(e) {
              (!e || !(`pv` in e)) && (e = t);
              var r = 1 / e.mult,
                i = (e.data && e.data.l) || e.pv.length,
                a = createTypedArray(`float32`, i),
                o = createTypedArray(`float32`, i);
              return (
                (a.value = o),
                n(a, e, `multidimensional`),
                function () {
                  e.k && e.getValue();
                  for (var t = 0; t < i; t += 1)
                    ((o[t] = e.v[t] * r), (a[t] = o[t]));
                  return a;
                }
              );
            }
            function a() {
              return e;
            }
            return function (e) {
              return e ? (e.propType === `unidimensional` ? r(e) : i(e)) : a;
            };
          })(),
          TransformExpressionInterface = (function () {
            return function (e) {
              function t(e) {
                switch (e) {
                  case `scale`:
                  case `Scale`:
                  case `ADBE Scale`:
                  case 6:
                    return t.scale;
                  case `rotation`:
                  case `Rotation`:
                  case `ADBE Rotation`:
                  case `ADBE Rotate Z`:
                  case 10:
                    return t.rotation;
                  case `ADBE Rotate X`:
                    return t.xRotation;
                  case `ADBE Rotate Y`:
                    return t.yRotation;
                  case `position`:
                  case `Position`:
                  case `ADBE Position`:
                  case 2:
                    return t.position;
                  case `ADBE Position_0`:
                    return t.xPosition;
                  case `ADBE Position_1`:
                    return t.yPosition;
                  case `ADBE Position_2`:
                    return t.zPosition;
                  case `anchorPoint`:
                  case `AnchorPoint`:
                  case `Anchor Point`:
                  case `ADBE AnchorPoint`:
                  case 1:
                    return t.anchorPoint;
                  case `opacity`:
                  case `Opacity`:
                  case 11:
                    return t.opacity;
                  default:
                    return null;
                }
              }
              (Object.defineProperty(t, "rotation", {
                get: ExpressionPropertyInterface(e.r || e.rz),
              }),
                Object.defineProperty(t, "zRotation", {
                  get: ExpressionPropertyInterface(e.rz || e.r),
                }),
                Object.defineProperty(t, "xRotation", {
                  get: ExpressionPropertyInterface(e.rx),
                }),
                Object.defineProperty(t, "yRotation", {
                  get: ExpressionPropertyInterface(e.ry),
                }),
                Object.defineProperty(t, "scale", {
                  get: ExpressionPropertyInterface(e.s),
                }));
              var n, r, i, a;
              return (
                e.p
                  ? (a = ExpressionPropertyInterface(e.p))
                  : ((n = ExpressionPropertyInterface(e.px)),
                    (r = ExpressionPropertyInterface(e.py)),
                    e.pz && (i = ExpressionPropertyInterface(e.pz))),
                Object.defineProperty(t, "position", {
                  get: function () {
                    return e.p ? a() : [n(), r(), i ? i() : 0];
                  },
                }),
                Object.defineProperty(t, "xPosition", {
                  get: ExpressionPropertyInterface(e.px),
                }),
                Object.defineProperty(t, "yPosition", {
                  get: ExpressionPropertyInterface(e.py),
                }),
                Object.defineProperty(t, "zPosition", {
                  get: ExpressionPropertyInterface(e.pz),
                }),
                Object.defineProperty(t, "anchorPoint", {
                  get: ExpressionPropertyInterface(e.a),
                }),
                Object.defineProperty(t, "opacity", {
                  get: ExpressionPropertyInterface(e.o),
                }),
                Object.defineProperty(t, "skew", {
                  get: ExpressionPropertyInterface(e.sk),
                }),
                Object.defineProperty(t, "skewAxis", {
                  get: ExpressionPropertyInterface(e.sa),
                }),
                Object.defineProperty(t, "orientation", {
                  get: ExpressionPropertyInterface(e.or),
                }),
                t
              );
            };
          })(),
          LayerExpressionInterface = (function () {
            function e(e) {
              var t = new Matrix();
              return (
                e === void 0
                  ? this._elem.finalTransform.mProp.applyToMatrix(t)
                  : this._elem.finalTransform.mProp.getValueAtTime(e).clone(t),
                t
              );
            }
            function t(e, t) {
              var n = this.getMatrix(t);
              return (
                (n.props[12] = 0),
                (n.props[13] = 0),
                (n.props[14] = 0),
                this.applyPoint(n, e)
              );
            }
            function n(e, t) {
              var n = this.getMatrix(t);
              return this.applyPoint(n, e);
            }
            function r(e, t) {
              var n = this.getMatrix(t);
              return (
                (n.props[12] = 0),
                (n.props[13] = 0),
                (n.props[14] = 0),
                this.invertPoint(n, e)
              );
            }
            function i(e, t) {
              var n = this.getMatrix(t);
              return this.invertPoint(n, e);
            }
            function a(e, t) {
              if (this._elem.hierarchy && this._elem.hierarchy.length) {
                var n,
                  r = this._elem.hierarchy.length;
                for (n = 0; n < r; n += 1)
                  this._elem.hierarchy[n].finalTransform.mProp.applyToMatrix(e);
              }
              return e.applyToPointArray(t[0], t[1], t[2] || 0);
            }
            function o(e, t) {
              if (this._elem.hierarchy && this._elem.hierarchy.length) {
                var n,
                  r = this._elem.hierarchy.length;
                for (n = 0; n < r; n += 1)
                  this._elem.hierarchy[n].finalTransform.mProp.applyToMatrix(e);
              }
              return e.inversePoint(t);
            }
            function s(e) {
              var t = new Matrix();
              if (
                (t.reset(),
                this._elem.finalTransform.mProp.applyToMatrix(t),
                this._elem.hierarchy && this._elem.hierarchy.length)
              ) {
                var n,
                  r = this._elem.hierarchy.length;
                for (n = 0; n < r; n += 1)
                  this._elem.hierarchy[n].finalTransform.mProp.applyToMatrix(t);
                return t.inversePoint(e);
              }
              return t.inversePoint(e);
            }
            function c() {
              return [1, 1, 1, 1];
            }
            return function (l) {
              var u;
              function d(e) {
                p.mask = new MaskManagerInterface(e, l);
              }
              function f(e) {
                p.effect = e;
              }
              function p(e) {
                switch (e) {
                  case `ADBE Root Vectors Group`:
                  case `Contents`:
                  case 2:
                    return p.shapeInterface;
                  case 1:
                  case 6:
                  case `Transform`:
                  case `transform`:
                  case `ADBE Transform Group`:
                    return u;
                  case 4:
                  case `ADBE Effect Parade`:
                  case `effects`:
                  case `Effects`:
                    return p.effect;
                  case `ADBE Text Properties`:
                    return p.textInterface;
                  default:
                    return null;
                }
              }
              ((p.getMatrix = e),
                (p.invertPoint = o),
                (p.applyPoint = a),
                (p.toWorld = n),
                (p.toWorldVec = t),
                (p.fromWorld = i),
                (p.fromWorldVec = r),
                (p.toComp = n),
                (p.fromComp = s),
                (p.sampleImage = c),
                (p.sourceRectAtTime = l.sourceRectAtTime.bind(l)),
                (p._elem = l),
                (u = TransformExpressionInterface(l.finalTransform.mProp)));
              var m = getDescriptor(u, `anchorPoint`);
              return (
                Object.defineProperties(p, {
                  hasParent: {
                    get: function () {
                      return l.hierarchy.length;
                    },
                  },
                  parent: {
                    get: function () {
                      return l.hierarchy[0].layerInterface;
                    },
                  },
                  rotation: getDescriptor(u, `rotation`),
                  scale: getDescriptor(u, `scale`),
                  position: getDescriptor(u, `position`),
                  opacity: getDescriptor(u, `opacity`),
                  anchorPoint: m,
                  anchor_point: m,
                  transform: {
                    get: function () {
                      return u;
                    },
                  },
                  active: {
                    get: function () {
                      return l.isInRange;
                    },
                  },
                }),
                (p.startTime = l.data.st),
                (p.index = l.data.ind),
                (p.source = l.data.refId),
                (p.height = l.data.ty === 0 ? l.data.h : 100),
                (p.width = l.data.ty === 0 ? l.data.w : 100),
                (p.inPoint = l.data.ip / l.comp.globalData.frameRate),
                (p.outPoint = l.data.op / l.comp.globalData.frameRate),
                (p._name = l.data.nm),
                (p.registerMaskInterface = d),
                (p.registerEffectsInterface = f),
                p
              );
            };
          })(),
          propertyGroupFactory = (function () {
            return function (e, t) {
              return function (n) {
                return ((n = n === void 0 ? 1 : n), n <= 0 ? e : t(n - 1));
              };
            };
          })(),
          PropertyInterface = (function () {
            return function (e, t) {
              var n = { _name: e };
              function r(e) {
                return ((e = e === void 0 ? 1 : e), e <= 0 ? n : t(e - 1));
              }
              return r;
            };
          })(),
          EffectsExpressionInterface = (function () {
            var e = { createEffectsInterface: t };
            function t(e, t) {
              if (e.effectsManager) {
                var r = [],
                  i = e.data.ef,
                  a,
                  o = e.effectsManager.effectElements.length;
                for (a = 0; a < o; a += 1)
                  r.push(n(i[a], e.effectsManager.effectElements[a], t, e));
                var s = e.data.ef || [],
                  c = function (e) {
                    for (a = 0, o = s.length; a < o; ) {
                      if (e === s[a].nm || e === s[a].mn || e === s[a].ix)
                        return r[a];
                      a += 1;
                    }
                    return null;
                  };
                return (
                  Object.defineProperty(c, "numProperties", {
                    get: function () {
                      return s.length;
                    },
                  }),
                  c
                );
              }
              return null;
            }
            function n(e, t, i, a) {
              function o(t) {
                for (var n = e.ef, r = 0, i = n.length; r < i; ) {
                  if (t === n[r].nm || t === n[r].mn || t === n[r].ix)
                    return n[r].ty === 5 ? c[r] : c[r]();
                  r += 1;
                }
                throw Error();
              }
              var s = propertyGroupFactory(o, i),
                c = [],
                l,
                u = e.ef.length;
              for (l = 0; l < u; l += 1)
                e.ef[l].ty === 5
                  ? c.push(
                      n(
                        e.ef[l],
                        t.effectElements[l],
                        t.effectElements[l].propertyGroup,
                        a,
                      ),
                    )
                  : c.push(r(t.effectElements[l], e.ef[l].ty, a, s));
              return (
                e.mn === `ADBE Color Control` &&
                  Object.defineProperty(o, "color", {
                    get: function () {
                      return c[0]();
                    },
                  }),
                Object.defineProperties(o, {
                  numProperties: {
                    get: function () {
                      return e.np;
                    },
                  },
                  _name: { value: e.nm },
                  propertyGroup: { value: s },
                }),
                (o.enabled = e.en !== 0),
                (o.active = o.enabled),
                o
              );
            }
            function r(e, t, n, r) {
              var i = ExpressionPropertyInterface(e.p);
              function a() {
                return t === 10 ? n.comp.compInterface(e.p.v) : i();
              }
              return (
                e.p.setGroupProperty &&
                  e.p.setGroupProperty(PropertyInterface(``, r)),
                a
              );
            }
            return e;
          })(),
          ShapePathInterface = (function () {
            return function (e, t, n) {
              var r = t.sh;
              function i(e) {
                return e === `Shape` ||
                  e === `shape` ||
                  e === `Path` ||
                  e === `path` ||
                  e === `ADBE Vector Shape` ||
                  e === 2
                  ? i.path
                  : null;
              }
              var a = propertyGroupFactory(i, n);
              return (
                r.setGroupProperty(PropertyInterface(`Path`, a)),
                Object.defineProperties(i, {
                  path: {
                    get: function () {
                      return (r.k && r.getValue(), r);
                    },
                  },
                  shape: {
                    get: function () {
                      return (r.k && r.getValue(), r);
                    },
                  },
                  _name: { value: e.nm },
                  ix: { value: e.ix },
                  propertyIndex: { value: e.ix },
                  mn: { value: e.mn },
                  propertyGroup: { value: n },
                }),
                i
              );
            };
          })(),
          ShapeExpressionInterface = (function () {
            function e(e, t, c) {
              var m = [],
                h,
                g = e ? e.length : 0;
              for (h = 0; h < g; h += 1)
                e[h].ty === `gr`
                  ? m.push(n(e[h], t[h], c))
                  : e[h].ty === `fl`
                    ? m.push(r(e[h], t[h], c))
                    : e[h].ty === `st`
                      ? m.push(o(e[h], t[h], c))
                      : e[h].ty === `tm`
                        ? m.push(s(e[h], t[h], c))
                        : e[h].ty === `tr` ||
                          (e[h].ty === `el`
                            ? m.push(l(e[h], t[h], c))
                            : e[h].ty === `sr`
                              ? m.push(u(e[h], t[h], c))
                              : e[h].ty === `sh`
                                ? m.push(ShapePathInterface(e[h], t[h], c))
                                : e[h].ty === `rc`
                                  ? m.push(d(e[h], t[h], c))
                                  : e[h].ty === `rd`
                                    ? m.push(f(e[h], t[h], c))
                                    : e[h].ty === `rp`
                                      ? m.push(p(e[h], t[h], c))
                                      : e[h].ty === `gf`
                                        ? m.push(i(e[h], t[h], c))
                                        : m.push(a(e[h], t[h], c)));
              return m;
            }
            function t(t, n, r) {
              var i,
                a = function (e) {
                  for (var t = 0, n = i.length; t < n; ) {
                    if (
                      i[t]._name === e ||
                      i[t].mn === e ||
                      i[t].propertyIndex === e ||
                      i[t].ix === e ||
                      i[t].ind === e
                    )
                      return i[t];
                    t += 1;
                  }
                  return typeof e == `number` ? i[e - 1] : null;
                };
              return (
                (a.propertyGroup = propertyGroupFactory(a, r)),
                (i = e(t.it, n.it, a.propertyGroup)),
                (a.numProperties = i.length),
                (a.transform = c(
                  t.it[t.it.length - 1],
                  n.it[n.it.length - 1],
                  a.propertyGroup,
                )),
                (a.propertyIndex = t.cix),
                (a._name = t.nm),
                a
              );
            }
            function n(e, n, r) {
              var i = function (e) {
                switch (e) {
                  case `ADBE Vectors Group`:
                  case `Contents`:
                  case 2:
                    return i.content;
                  default:
                    return i.transform;
                }
              };
              i.propertyGroup = propertyGroupFactory(i, r);
              var a = t(e, n, i.propertyGroup),
                o = c(
                  e.it[e.it.length - 1],
                  n.it[n.it.length - 1],
                  i.propertyGroup,
                );
              return (
                (i.content = a),
                (i.transform = o),
                Object.defineProperty(i, "_name", {
                  get: function () {
                    return e.nm;
                  },
                }),
                (i.numProperties = e.np),
                (i.propertyIndex = e.ix),
                (i.nm = e.nm),
                (i.mn = e.mn),
                i
              );
            }
            function r(e, t, n) {
              function r(e) {
                return e === `Color` || e === `color`
                  ? r.color
                  : e === `Opacity` || e === `opacity`
                    ? r.opacity
                    : null;
              }
              return (
                Object.defineProperties(r, {
                  color: { get: ExpressionPropertyInterface(t.c) },
                  opacity: { get: ExpressionPropertyInterface(t.o) },
                  _name: { value: e.nm },
                  mn: { value: e.mn },
                }),
                t.c.setGroupProperty(PropertyInterface(`Color`, n)),
                t.o.setGroupProperty(PropertyInterface(`Opacity`, n)),
                r
              );
            }
            function i(e, t, n) {
              function r(e) {
                return e === `Start Point` || e === `start point`
                  ? r.startPoint
                  : e === `End Point` || e === `end point`
                    ? r.endPoint
                    : e === `Opacity` || e === `opacity`
                      ? r.opacity
                      : null;
              }
              return (
                Object.defineProperties(r, {
                  startPoint: { get: ExpressionPropertyInterface(t.s) },
                  endPoint: { get: ExpressionPropertyInterface(t.e) },
                  opacity: { get: ExpressionPropertyInterface(t.o) },
                  type: {
                    get: function () {
                      return `a`;
                    },
                  },
                  _name: { value: e.nm },
                  mn: { value: e.mn },
                }),
                t.s.setGroupProperty(PropertyInterface(`Start Point`, n)),
                t.e.setGroupProperty(PropertyInterface(`End Point`, n)),
                t.o.setGroupProperty(PropertyInterface(`Opacity`, n)),
                r
              );
            }
            function a() {
              function e() {
                return null;
              }
              return e;
            }
            function o(e, t, n) {
              var r = propertyGroupFactory(l, n),
                i = propertyGroupFactory(c, r);
              function a(n) {
                Object.defineProperty(c, e.d[n].nm, {
                  get: ExpressionPropertyInterface(t.d.dataProps[n].p),
                });
              }
              var o,
                s = e.d ? e.d.length : 0,
                c = {};
              for (o = 0; o < s; o += 1)
                (a(o), t.d.dataProps[o].p.setGroupProperty(i));
              function l(e) {
                return e === `Color` || e === `color`
                  ? l.color
                  : e === `Opacity` || e === `opacity`
                    ? l.opacity
                    : e === `Stroke Width` || e === `stroke width`
                      ? l.strokeWidth
                      : null;
              }
              return (
                Object.defineProperties(l, {
                  color: { get: ExpressionPropertyInterface(t.c) },
                  opacity: { get: ExpressionPropertyInterface(t.o) },
                  strokeWidth: { get: ExpressionPropertyInterface(t.w) },
                  dash: {
                    get: function () {
                      return c;
                    },
                  },
                  _name: { value: e.nm },
                  mn: { value: e.mn },
                }),
                t.c.setGroupProperty(PropertyInterface(`Color`, r)),
                t.o.setGroupProperty(PropertyInterface(`Opacity`, r)),
                t.w.setGroupProperty(PropertyInterface(`Stroke Width`, r)),
                l
              );
            }
            function s(e, t, n) {
              function r(t) {
                return t === e.e.ix || t === `End` || t === `end`
                  ? r.end
                  : t === e.s.ix
                    ? r.start
                    : t === e.o.ix
                      ? r.offset
                      : null;
              }
              var i = propertyGroupFactory(r, n);
              return (
                (r.propertyIndex = e.ix),
                t.s.setGroupProperty(PropertyInterface(`Start`, i)),
                t.e.setGroupProperty(PropertyInterface(`End`, i)),
                t.o.setGroupProperty(PropertyInterface(`Offset`, i)),
                (r.propertyIndex = e.ix),
                (r.propertyGroup = n),
                Object.defineProperties(r, {
                  start: { get: ExpressionPropertyInterface(t.s) },
                  end: { get: ExpressionPropertyInterface(t.e) },
                  offset: { get: ExpressionPropertyInterface(t.o) },
                  _name: { value: e.nm },
                }),
                (r.mn = e.mn),
                r
              );
            }
            function c(e, t, n) {
              function r(t) {
                return e.a.ix === t || t === `Anchor Point`
                  ? r.anchorPoint
                  : e.o.ix === t || t === `Opacity`
                    ? r.opacity
                    : e.p.ix === t || t === `Position`
                      ? r.position
                      : e.r.ix === t ||
                          t === `Rotation` ||
                          t === `ADBE Vector Rotation`
                        ? r.rotation
                        : e.s.ix === t || t === `Scale`
                          ? r.scale
                          : (e.sk && e.sk.ix === t) || t === `Skew`
                            ? r.skew
                            : (e.sa && e.sa.ix === t) || t === `Skew Axis`
                              ? r.skewAxis
                              : null;
              }
              var i = propertyGroupFactory(r, n);
              return (
                t.transform.mProps.o.setGroupProperty(
                  PropertyInterface(`Opacity`, i),
                ),
                t.transform.mProps.p.setGroupProperty(
                  PropertyInterface(`Position`, i),
                ),
                t.transform.mProps.a.setGroupProperty(
                  PropertyInterface(`Anchor Point`, i),
                ),
                t.transform.mProps.s.setGroupProperty(
                  PropertyInterface(`Scale`, i),
                ),
                t.transform.mProps.r.setGroupProperty(
                  PropertyInterface(`Rotation`, i),
                ),
                t.transform.mProps.sk &&
                  (t.transform.mProps.sk.setGroupProperty(
                    PropertyInterface(`Skew`, i),
                  ),
                  t.transform.mProps.sa.setGroupProperty(
                    PropertyInterface(`Skew Angle`, i),
                  )),
                t.transform.op.setGroupProperty(
                  PropertyInterface(`Opacity`, i),
                ),
                Object.defineProperties(r, {
                  opacity: {
                    get: ExpressionPropertyInterface(t.transform.mProps.o),
                  },
                  position: {
                    get: ExpressionPropertyInterface(t.transform.mProps.p),
                  },
                  anchorPoint: {
                    get: ExpressionPropertyInterface(t.transform.mProps.a),
                  },
                  scale: {
                    get: ExpressionPropertyInterface(t.transform.mProps.s),
                  },
                  rotation: {
                    get: ExpressionPropertyInterface(t.transform.mProps.r),
                  },
                  skew: {
                    get: ExpressionPropertyInterface(t.transform.mProps.sk),
                  },
                  skewAxis: {
                    get: ExpressionPropertyInterface(t.transform.mProps.sa),
                  },
                  _name: { value: e.nm },
                }),
                (r.ty = `tr`),
                (r.mn = e.mn),
                (r.propertyGroup = n),
                r
              );
            }
            function l(e, t, n) {
              function r(t) {
                return e.p.ix === t ? r.position : e.s.ix === t ? r.size : null;
              }
              var i = propertyGroupFactory(r, n);
              r.propertyIndex = e.ix;
              var a = t.sh.ty === `tm` ? t.sh.prop : t.sh;
              return (
                a.s.setGroupProperty(PropertyInterface(`Size`, i)),
                a.p.setGroupProperty(PropertyInterface(`Position`, i)),
                Object.defineProperties(r, {
                  size: { get: ExpressionPropertyInterface(a.s) },
                  position: { get: ExpressionPropertyInterface(a.p) },
                  _name: { value: e.nm },
                }),
                (r.mn = e.mn),
                r
              );
            }
            function u(e, t, n) {
              function r(t) {
                return e.p.ix === t
                  ? r.position
                  : e.r.ix === t
                    ? r.rotation
                    : e.pt.ix === t
                      ? r.points
                      : e.or.ix === t || t === `ADBE Vector Star Outer Radius`
                        ? r.outerRadius
                        : e.os.ix === t
                          ? r.outerRoundness
                          : e.ir &&
                              (e.ir.ix === t ||
                                t === `ADBE Vector Star Inner Radius`)
                            ? r.innerRadius
                            : e.is && e.is.ix === t
                              ? r.innerRoundness
                              : null;
              }
              var i = propertyGroupFactory(r, n),
                a = t.sh.ty === `tm` ? t.sh.prop : t.sh;
              return (
                (r.propertyIndex = e.ix),
                a.or.setGroupProperty(PropertyInterface(`Outer Radius`, i)),
                a.os.setGroupProperty(PropertyInterface(`Outer Roundness`, i)),
                a.pt.setGroupProperty(PropertyInterface(`Points`, i)),
                a.p.setGroupProperty(PropertyInterface(`Position`, i)),
                a.r.setGroupProperty(PropertyInterface(`Rotation`, i)),
                e.ir &&
                  (a.ir.setGroupProperty(PropertyInterface(`Inner Radius`, i)),
                  a.is.setGroupProperty(
                    PropertyInterface(`Inner Roundness`, i),
                  )),
                Object.defineProperties(r, {
                  position: { get: ExpressionPropertyInterface(a.p) },
                  rotation: { get: ExpressionPropertyInterface(a.r) },
                  points: { get: ExpressionPropertyInterface(a.pt) },
                  outerRadius: { get: ExpressionPropertyInterface(a.or) },
                  outerRoundness: { get: ExpressionPropertyInterface(a.os) },
                  innerRadius: { get: ExpressionPropertyInterface(a.ir) },
                  innerRoundness: { get: ExpressionPropertyInterface(a.is) },
                  _name: { value: e.nm },
                }),
                (r.mn = e.mn),
                r
              );
            }
            function d(e, t, n) {
              function r(t) {
                return e.p.ix === t
                  ? r.position
                  : e.r.ix === t
                    ? r.roundness
                    : e.s.ix === t ||
                        t === `Size` ||
                        t === `ADBE Vector Rect Size`
                      ? r.size
                      : null;
              }
              var i = propertyGroupFactory(r, n),
                a = t.sh.ty === `tm` ? t.sh.prop : t.sh;
              return (
                (r.propertyIndex = e.ix),
                a.p.setGroupProperty(PropertyInterface(`Position`, i)),
                a.s.setGroupProperty(PropertyInterface(`Size`, i)),
                a.r.setGroupProperty(PropertyInterface(`Rotation`, i)),
                Object.defineProperties(r, {
                  position: { get: ExpressionPropertyInterface(a.p) },
                  roundness: { get: ExpressionPropertyInterface(a.r) },
                  size: { get: ExpressionPropertyInterface(a.s) },
                  _name: { value: e.nm },
                }),
                (r.mn = e.mn),
                r
              );
            }
            function f(e, t, n) {
              function r(t) {
                return e.r.ix === t || t === `Round Corners 1`
                  ? r.radius
                  : null;
              }
              var i = propertyGroupFactory(r, n),
                a = t;
              return (
                (r.propertyIndex = e.ix),
                a.rd.setGroupProperty(PropertyInterface(`Radius`, i)),
                Object.defineProperties(r, {
                  radius: { get: ExpressionPropertyInterface(a.rd) },
                  _name: { value: e.nm },
                }),
                (r.mn = e.mn),
                r
              );
            }
            function p(e, t, n) {
              function r(t) {
                return e.c.ix === t || t === `Copies`
                  ? r.copies
                  : e.o.ix === t || t === `Offset`
                    ? r.offset
                    : null;
              }
              var i = propertyGroupFactory(r, n),
                a = t;
              return (
                (r.propertyIndex = e.ix),
                a.c.setGroupProperty(PropertyInterface(`Copies`, i)),
                a.o.setGroupProperty(PropertyInterface(`Offset`, i)),
                Object.defineProperties(r, {
                  copies: { get: ExpressionPropertyInterface(a.c) },
                  offset: { get: ExpressionPropertyInterface(a.o) },
                  _name: { value: e.nm },
                }),
                (r.mn = e.mn),
                r
              );
            }
            return function (t, n, r) {
              var i;
              function a(e) {
                if (typeof e == `number`)
                  return ((e = e === void 0 ? 1 : e), e === 0 ? r : i[e - 1]);
                for (var t = 0, n = i.length; t < n; ) {
                  if (i[t]._name === e) return i[t];
                  t += 1;
                }
                return null;
              }
              function o() {
                return r;
              }
              return (
                (a.propertyGroup = propertyGroupFactory(a, o)),
                (i = e(t, n, a.propertyGroup)),
                (a.numProperties = i.length),
                (a._name = `Contents`),
                a
              );
            };
          })(),
          TextExpressionInterface = (function () {
            return function (e) {
              var t;
              function n(e) {
                switch (e) {
                  case `ADBE Text Document`:
                    return n.sourceText;
                  default:
                    return null;
                }
              }
              return (
                Object.defineProperty(n, "sourceText", {
                  get: function () {
                    e.textProperty.getValue();
                    var n = e.textProperty.currentData.t;
                    return (
                      (!t || n !== t.value) &&
                        ((t = new String(n)),
                        (t.value = n || new String(n)),
                        Object.defineProperty(t, "style", {
                          get: function () {
                            return { fillColor: e.textProperty.currentData.fc };
                          },
                        })),
                      t
                    );
                  },
                }),
                n
              );
            };
          })();
        function _typeof(e) {
          "@babel/helpers - typeof";
          return (
            (_typeof =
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
            _typeof(e)
          );
        }
        var FootageInterface = (function () {
            var e = function (e) {
                var t = ``,
                  n = e.getFootageData();
                function r() {
                  return ((t = ``), (n = e.getFootageData()), i);
                }
                function i(e) {
                  if (n[e])
                    return (
                      (t = e),
                      (n = n[e]),
                      _typeof(n) === `object` ? i : n
                    );
                  var r = e.indexOf(t);
                  if (r !== -1) {
                    var a = parseInt(e.substr(r + t.length), 10);
                    return ((n = n[a]), _typeof(n) === `object` ? i : n);
                  }
                  return ``;
                }
                return r;
              },
              t = function (t) {
                function n(e) {
                  return e === `Outline` ? n.outlineInterface() : null;
                }
                return ((n._name = `Outline`), (n.outlineInterface = e(t)), n);
              };
            return function (e) {
              function n(e) {
                return e === `Data` ? n.dataInterface : null;
              }
              return ((n._name = `Data`), (n.dataInterface = t(e)), n);
            };
          })(),
          interfaces = {
            layer: LayerExpressionInterface,
            effects: EffectsExpressionInterface,
            comp: CompExpressionInterface,
            shape: ShapeExpressionInterface,
            text: TextExpressionInterface,
            footage: FootageInterface,
          };
        function getInterface(e) {
          return interfaces[e] || null;
        }
        var expressionHelpers = (function () {
          function e(e, t, n) {
            t.x &&
              ((n.k = !0),
              (n.x = !0),
              (n.initiateExpression = ExpressionManager.initiateExpression),
              n.effectsSequence.push(n.initiateExpression(e, t, n).bind(n)));
          }
          function t(e) {
            return (
              (e *= this.elem.globalData.frameRate),
              (e -= this.offsetTime),
              e !== this._cachingAtTime.lastFrame &&
                ((this._cachingAtTime.lastIndex =
                  this._cachingAtTime.lastFrame < e
                    ? this._cachingAtTime.lastIndex
                    : 0),
                (this._cachingAtTime.value = this.interpolateValue(
                  e,
                  this._cachingAtTime,
                )),
                (this._cachingAtTime.lastFrame = e)),
              this._cachingAtTime.value
            );
          }
          function n(e) {
            var t = -0.01,
              n = this.getValueAtTime(e),
              r = this.getValueAtTime(e + t),
              i = 0;
            if (n.length) {
              for (var a = 0; a < n.length; a += 1) i += (r[a] - n[a]) ** 2;
              i = Math.sqrt(i) * 100;
            } else i = 0;
            return i;
          }
          function r(e) {
            if (this.vel !== void 0) return this.vel;
            var t = -0.001,
              n = this.getValueAtTime(e),
              r = this.getValueAtTime(e + t),
              i;
            if (n.length) {
              i = createTypedArray(`float32`, n.length);
              for (var a = 0; a < n.length; a += 1) i[a] = (r[a] - n[a]) / t;
            } else i = (r - n) / t;
            return i;
          }
          function i() {
            return this.pv;
          }
          function a(e) {
            this.propertyGroup = e;
          }
          return {
            searchExpressions: e,
            getSpeedAtTime: n,
            getVelocityAtTime: r,
            getValueAtTime: t,
            getStaticValueAtTime: i,
            setGroupProperty: a,
          };
        })();
        function addPropertyDecorator() {
          function e(e, t, n) {
            if (!this.k || !this.keyframes) return this.pv;
            e = e ? e.toLowerCase() : ``;
            var r = this.comp.renderedFrame,
              i = this.keyframes,
              a = i[i.length - 1].t;
            if (r <= a) return this.pv;
            var o, s;
            n
              ? ((o = t
                  ? Math.abs(a - this.elem.comp.globalData.frameRate * t)
                  : Math.max(0, a - this.elem.data.ip)),
                (s = a - o))
              : ((!t || t > i.length - 1) && (t = i.length - 1),
                (s = i[i.length - 1 - t].t),
                (o = a - s));
            var c, l, u;
            if (e === `pingpong`) {
              if (Math.floor((r - s) / o) % 2 != 0)
                return this.getValueAtTime(
                  (o - ((r - s) % o) + s) / this.comp.globalData.frameRate,
                  0,
                );
            } else if (e === `offset`) {
              var d = this.getValueAtTime(
                  s / this.comp.globalData.frameRate,
                  0,
                ),
                f = this.getValueAtTime(a / this.comp.globalData.frameRate, 0),
                p = this.getValueAtTime(
                  (((r - s) % o) + s) / this.comp.globalData.frameRate,
                  0,
                ),
                m = Math.floor((r - s) / o);
              if (this.pv.length) {
                for (u = Array(d.length), l = u.length, c = 0; c < l; c += 1)
                  u[c] = (f[c] - d[c]) * m + p[c];
                return u;
              }
              return (f - d) * m + p;
            } else if (e === `continue`) {
              var h = this.getValueAtTime(
                  a / this.comp.globalData.frameRate,
                  0,
                ),
                g = this.getValueAtTime(
                  (a - 0.001) / this.comp.globalData.frameRate,
                  0,
                );
              if (this.pv.length) {
                for (u = Array(h.length), l = u.length, c = 0; c < l; c += 1)
                  u[c] =
                    h[c] +
                    ((h[c] - g[c]) *
                      ((r - a) / this.comp.globalData.frameRate)) /
                      5e-4;
                return u;
              }
              return h + (h - g) * ((r - a) / 0.001);
            }
            return this.getValueAtTime(
              (((r - s) % o) + s) / this.comp.globalData.frameRate,
              0,
            );
          }
          function t(e, t, n) {
            if (!this.k) return this.pv;
            e = e ? e.toLowerCase() : ``;
            var r = this.comp.renderedFrame,
              i = this.keyframes,
              a = i[0].t;
            if (r >= a) return this.pv;
            var o, s;
            n
              ? ((o = t
                  ? Math.abs(this.elem.comp.globalData.frameRate * t)
                  : Math.max(0, this.elem.data.op - a)),
                (s = a + o))
              : ((!t || t > i.length - 1) && (t = i.length - 1),
                (s = i[t].t),
                (o = s - a));
            var c, l, u;
            if (e === `pingpong`) {
              if (Math.floor((a - r) / o) % 2 == 0)
                return this.getValueAtTime(
                  (((a - r) % o) + a) / this.comp.globalData.frameRate,
                  0,
                );
            } else if (e === `offset`) {
              var d = this.getValueAtTime(
                  a / this.comp.globalData.frameRate,
                  0,
                ),
                f = this.getValueAtTime(s / this.comp.globalData.frameRate, 0),
                p = this.getValueAtTime(
                  (o - ((a - r) % o) + a) / this.comp.globalData.frameRate,
                  0,
                ),
                m = Math.floor((a - r) / o) + 1;
              if (this.pv.length) {
                for (u = Array(d.length), l = u.length, c = 0; c < l; c += 1)
                  u[c] = p[c] - (f[c] - d[c]) * m;
                return u;
              }
              return p - (f - d) * m;
            } else if (e === `continue`) {
              var h = this.getValueAtTime(
                  a / this.comp.globalData.frameRate,
                  0,
                ),
                g = this.getValueAtTime(
                  (a + 0.001) / this.comp.globalData.frameRate,
                  0,
                );
              if (this.pv.length) {
                for (u = Array(h.length), l = u.length, c = 0; c < l; c += 1)
                  u[c] = h[c] + ((h[c] - g[c]) * (a - r)) / 0.001;
                return u;
              }
              return h + ((h - g) * (a - r)) / 0.001;
            }
            return this.getValueAtTime(
              (o - (((a - r) % o) + a)) / this.comp.globalData.frameRate,
              0,
            );
          }
          function n(e, t) {
            if (
              !this.k ||
              ((e = (e || 0.4) * 0.5), (t = Math.floor(t || 5)), t <= 1)
            )
              return this.pv;
            for (
              var n = this.comp.renderedFrame / this.comp.globalData.frameRate,
                r = n - e,
                i = n + e,
                a = t > 1 ? (i - r) / (t - 1) : 1,
                o = 0,
                s = 0,
                c = this.pv.length
                  ? createTypedArray(`float32`, this.pv.length)
                  : 0,
                l;
              o < t;

            ) {
              if (((l = this.getValueAtTime(r + o * a)), this.pv.length))
                for (s = 0; s < this.pv.length; s += 1) c[s] += l[s];
              else c += l;
              o += 1;
            }
            if (this.pv.length)
              for (s = 0; s < this.pv.length; s += 1) c[s] /= t;
            else c /= t;
            return c;
          }
          function r(e) {
            this._transformCachingAtTime ||= { v: new Matrix() };
            var t = this._transformCachingAtTime.v;
            if (
              (t.cloneFromProps(this.pre.props),
              this.appliedTransformations < 1)
            ) {
              var n = this.a.getValueAtTime(e);
              t.translate(
                -n[0] * this.a.mult,
                -n[1] * this.a.mult,
                n[2] * this.a.mult,
              );
            }
            if (this.appliedTransformations < 2) {
              var r = this.s.getValueAtTime(e);
              t.scale(
                r[0] * this.s.mult,
                r[1] * this.s.mult,
                r[2] * this.s.mult,
              );
            }
            if (this.sk && this.appliedTransformations < 3) {
              var i = this.sk.getValueAtTime(e),
                a = this.sa.getValueAtTime(e);
              t.skewFromAxis(-i * this.sk.mult, a * this.sa.mult);
            }
            if (this.r && this.appliedTransformations < 4) {
              var o = this.r.getValueAtTime(e);
              t.rotate(-o * this.r.mult);
            } else if (!this.r && this.appliedTransformations < 4) {
              var s = this.rz.getValueAtTime(e),
                c = this.ry.getValueAtTime(e),
                l = this.rx.getValueAtTime(e),
                u = this.or.getValueAtTime(e);
              t.rotateZ(-s * this.rz.mult)
                .rotateY(c * this.ry.mult)
                .rotateX(l * this.rx.mult)
                .rotateZ(-u[2] * this.or.mult)
                .rotateY(u[1] * this.or.mult)
                .rotateX(u[0] * this.or.mult);
            }
            if (this.data.p && this.data.p.s) {
              var d = this.px.getValueAtTime(e),
                f = this.py.getValueAtTime(e);
              if (this.data.p.z) {
                var p = this.pz.getValueAtTime(e);
                t.translate(
                  d * this.px.mult,
                  f * this.py.mult,
                  -p * this.pz.mult,
                );
              } else t.translate(d * this.px.mult, f * this.py.mult, 0);
            } else {
              var m = this.p.getValueAtTime(e);
              t.translate(
                m[0] * this.p.mult,
                m[1] * this.p.mult,
                -m[2] * this.p.mult,
              );
            }
            return t;
          }
          function i() {
            return this.v.clone(new Matrix());
          }
          var a = TransformPropertyFactory.getTransformProperty;
          TransformPropertyFactory.getTransformProperty = function (e, t, n) {
            var o = a(e, t, n);
            return (
              (o.getValueAtTime = o.dynamicProperties.length
                ? r.bind(o)
                : i.bind(o)),
              (o.setGroupProperty = expressionHelpers.setGroupProperty),
              o
            );
          };
          var o = PropertyFactory.getProp;
          PropertyFactory.getProp = function (r, i, a, s, c) {
            var l = o(r, i, a, s, c);
            ((l.getValueAtTime = l.kf
              ? expressionHelpers.getValueAtTime.bind(l)
              : expressionHelpers.getStaticValueAtTime.bind(l)),
              (l.setGroupProperty = expressionHelpers.setGroupProperty),
              (l.loopOut = e),
              (l.loopIn = t),
              (l.smooth = n),
              (l.getVelocityAtTime =
                expressionHelpers.getVelocityAtTime.bind(l)),
              (l.getSpeedAtTime = expressionHelpers.getSpeedAtTime.bind(l)),
              (l.numKeys = i.a === 1 ? i.k.length : 0),
              (l.propertyIndex = i.ix));
            var u = 0;
            return (
              a !== 0 &&
                (u = createTypedArray(
                  `float32`,
                  i.a === 1 ? i.k[0].s.length : i.k.length,
                )),
              (l._cachingAtTime = {
                lastFrame: initialDefaultFrame,
                lastIndex: 0,
                value: u,
              }),
              expressionHelpers.searchExpressions(r, i, l),
              l.k && c.addDynamicProperty(l),
              l
            );
          };
          function s(e) {
            return (
              (this._cachingAtTime ||= {
                shapeValue: shapePool.clone(this.pv),
                lastIndex: 0,
                lastTime: initialDefaultFrame,
              }),
              (e *= this.elem.globalData.frameRate),
              (e -= this.offsetTime),
              e !== this._cachingAtTime.lastTime &&
                ((this._cachingAtTime.lastIndex =
                  this._cachingAtTime.lastTime < e
                    ? this._caching.lastIndex
                    : 0),
                (this._cachingAtTime.lastTime = e),
                this.interpolateShape(
                  e,
                  this._cachingAtTime.shapeValue,
                  this._cachingAtTime,
                )),
              this._cachingAtTime.shapeValue
            );
          }
          var c = ShapePropertyFactory.getConstructorFunction(),
            l = ShapePropertyFactory.getKeyframedConstructorFunction();
          function u() {}
          ((u.prototype = {
            vertices: function (e, t) {
              this.k && this.getValue();
              var n = this.v;
              t !== void 0 && (n = this.getValueAtTime(t, 0));
              var r,
                i = n._length,
                a = n[e],
                o = n.v,
                s = createSizedArray(i);
              for (r = 0; r < i; r += 1)
                e === `i` || e === `o`
                  ? (s[r] = [a[r][0] - o[r][0], a[r][1] - o[r][1]])
                  : (s[r] = [a[r][0], a[r][1]]);
              return s;
            },
            points: function (e) {
              return this.vertices(`v`, e);
            },
            inTangents: function (e) {
              return this.vertices(`i`, e);
            },
            outTangents: function (e) {
              return this.vertices(`o`, e);
            },
            isClosed: function () {
              return this.v.c;
            },
            pointOnPath: function (e, t) {
              var n = this.v;
              (t !== void 0 && (n = this.getValueAtTime(t, 0)),
                (this._segmentsLength ||= bez.getSegmentsLength(n)));
              for (
                var r = this._segmentsLength,
                  i = r.lengths,
                  a = r.totalLength * e,
                  o = 0,
                  s = i.length,
                  c = 0,
                  l;
                o < s;

              ) {
                if (c + i[o].addedLength > a) {
                  var u = o,
                    d = n.c && o === s - 1 ? 0 : o + 1,
                    f = (a - c) / i[o].addedLength;
                  l = bez.getPointInSegment(
                    n.v[u],
                    n.v[d],
                    n.o[u],
                    n.i[d],
                    f,
                    i[o],
                  );
                  break;
                }
                ((c += i[o].addedLength), (o += 1));
              }
              return (
                (l ||= n.c
                  ? [n.v[0][0], n.v[0][1]]
                  : [n.v[n._length - 1][0], n.v[n._length - 1][1]]),
                l
              );
            },
            vectorOnPath: function (e, t, n) {
              e == 1 ? (e = this.v.c) : e == 0 && (e = 0.999);
              var r = this.pointOnPath(e, t),
                i = this.pointOnPath(e + 0.001, t),
                a = i[0] - r[0],
                o = i[1] - r[1],
                s = Math.sqrt(a ** 2 + o ** 2);
              return s === 0
                ? [0, 0]
                : n === `tangent`
                  ? [a / s, o / s]
                  : [-o / s, a / s];
            },
            tangentOnPath: function (e, t) {
              return this.vectorOnPath(e, t, `tangent`);
            },
            normalOnPath: function (e, t) {
              return this.vectorOnPath(e, t, `normal`);
            },
            setGroupProperty: expressionHelpers.setGroupProperty,
            getValueAtTime: expressionHelpers.getStaticValueAtTime,
          }),
            extendPrototype([u], c),
            extendPrototype([u], l),
            (l.prototype.getValueAtTime = s),
            (l.prototype.initiateExpression =
              ExpressionManager.initiateExpression));
          var d = ShapePropertyFactory.getShapeProp;
          ShapePropertyFactory.getShapeProp = function (e, t, n, r, i) {
            var a = d(e, t, n, r, i);
            return (
              (a.propertyIndex = t.ix),
              (a.lock = !1),
              n === 3
                ? expressionHelpers.searchExpressions(e, t.pt, a)
                : n === 4 && expressionHelpers.searchExpressions(e, t.ks, a),
              a.k && e.addDynamicProperty(a),
              a
            );
          };
        }
        function initialize$1() {
          addPropertyDecorator();
        }
        function addDecorator() {
          function e() {
            return this.data.d.x
              ? ((this.calculateExpression =
                  ExpressionManager.initiateExpression.bind(this)(
                    this.elem,
                    this.data.d,
                    this,
                  )),
                this.addEffect(this.getExpressionValue.bind(this)),
                !0)
              : null;
          }
          ((TextProperty.prototype.getExpressionValue = function (e, t) {
            var n = this.calculateExpression(t);
            if (e.t !== n) {
              var r = {};
              return (
                this.copyData(r, e),
                (r.t = n.toString()),
                (r.__complete = !1),
                r
              );
            }
            return e;
          }),
            (TextProperty.prototype.searchProperty = function () {
              var e = this.searchKeyframes(),
                t = this.searchExpressions();
              return ((this.kf = e || t), this.kf);
            }),
            (TextProperty.prototype.searchExpressions = e));
        }
        function initialize() {
          addDecorator();
        }
        function SVGComposableEffect() {}
        SVGComposableEffect.prototype = {
          createMergeNode: function (e, t) {
            var n = createNS(`feMerge`);
            n.setAttribute(`result`, e);
            for (var r, i = 0; i < t.length; i += 1)
              ((r = createNS(`feMergeNode`)),
                r.setAttribute(`in`, t[i]),
                n.appendChild(r),
                n.appendChild(r));
            return n;
          },
        };
        var linearFilterValue = `0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0`;
        function SVGTintFilter(e, t, n, r, i) {
          this.filterManager = t;
          var a = createNS(`feColorMatrix`);
          (a.setAttribute(`type`, `matrix`),
            a.setAttribute(`color-interpolation-filters`, `linearRGB`),
            a.setAttribute(`values`, linearFilterValue + ` 1 0`),
            (this.linearFilter = a),
            a.setAttribute(`result`, r + `_tint_1`),
            e.appendChild(a),
            (a = createNS(`feColorMatrix`)),
            a.setAttribute(`type`, `matrix`),
            a.setAttribute(`color-interpolation-filters`, `sRGB`),
            a.setAttribute(`values`, `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0`),
            a.setAttribute(`result`, r + `_tint_2`),
            e.appendChild(a),
            (this.matrixFilter = a));
          var o = this.createMergeNode(r, [i, r + `_tint_1`, r + `_tint_2`]);
          e.appendChild(o);
        }
        (extendPrototype([SVGComposableEffect], SVGTintFilter),
          (SVGTintFilter.prototype.renderFrame = function (e) {
            if (e || this.filterManager._mdf) {
              var t = this.filterManager.effectElements[0].p.v,
                n = this.filterManager.effectElements[1].p.v,
                r = this.filterManager.effectElements[2].p.v / 100;
              (this.linearFilter.setAttribute(
                `values`,
                linearFilterValue + ` ` + r + ` 0`,
              ),
                this.matrixFilter.setAttribute(
                  `values`,
                  n[0] -
                    t[0] +
                    ` 0 0 0 ` +
                    t[0] +
                    ` ` +
                    (n[1] - t[1]) +
                    ` 0 0 0 ` +
                    t[1] +
                    ` ` +
                    (n[2] - t[2]) +
                    ` 0 0 0 ` +
                    t[2] +
                    ` 0 0 0 1 0`,
                ));
            }
          }));
        function SVGFillFilter(e, t, n, r) {
          this.filterManager = t;
          var i = createNS(`feColorMatrix`);
          (i.setAttribute(`type`, `matrix`),
            i.setAttribute(`color-interpolation-filters`, `sRGB`),
            i.setAttribute(`values`, `1 0 0 0 0 0 1 0 0 0 0 0 1 0 0 0 0 0 1 0`),
            i.setAttribute(`result`, r),
            e.appendChild(i),
            (this.matrixFilter = i));
        }
        SVGFillFilter.prototype.renderFrame = function (e) {
          if (e || this.filterManager._mdf) {
            var t = this.filterManager.effectElements[2].p.v,
              n = this.filterManager.effectElements[6].p.v;
            this.matrixFilter.setAttribute(
              `values`,
              `0 0 0 0 ` +
                t[0] +
                ` 0 0 0 0 ` +
                t[1] +
                ` 0 0 0 0 ` +
                t[2] +
                ` 0 0 0 ` +
                n +
                ` 0`,
            );
          }
        };
        function SVGStrokeEffect(e, t, n) {
          ((this.initialized = !1),
            (this.filterManager = t),
            (this.elem = n),
            (this.paths = []));
        }
        ((SVGStrokeEffect.prototype.initialize = function () {
          var e =
              this.elem.layerElement.children ||
              this.elem.layerElement.childNodes,
            t,
            n,
            r,
            i;
          for (
            this.filterManager.effectElements[1].p.v === 1
              ? ((i = this.elem.maskManager.masksProperties.length), (r = 0))
              : ((r = this.filterManager.effectElements[0].p.v - 1),
                (i = r + 1)),
              n = createNS(`g`),
              n.setAttribute(`fill`, `none`),
              n.setAttribute(`stroke-linecap`, `round`),
              n.setAttribute(`stroke-dashoffset`, 1);
            r < i;
            r += 1
          )
            ((t = createNS(`path`)),
              n.appendChild(t),
              this.paths.push({ p: t, m: r }));
          if (this.filterManager.effectElements[10].p.v === 3) {
            var a = createNS(`mask`),
              o = createElementID();
            (a.setAttribute(`id`, o),
              a.setAttribute(`mask-type`, `alpha`),
              a.appendChild(n),
              this.elem.globalData.defs.appendChild(a));
            var s = createNS(`g`);
            for (
              s.setAttribute(
                `mask`,
                `url(` + getLocationHref() + `#` + o + `)`,
              );
              e[0];

            )
              s.appendChild(e[0]);
            (this.elem.layerElement.appendChild(s),
              (this.masker = a),
              n.setAttribute(`stroke`, `#fff`));
          } else if (
            this.filterManager.effectElements[10].p.v === 1 ||
            this.filterManager.effectElements[10].p.v === 2
          ) {
            if (this.filterManager.effectElements[10].p.v === 2)
              for (
                e =
                  this.elem.layerElement.children ||
                  this.elem.layerElement.childNodes;
                e.length;

              )
                this.elem.layerElement.removeChild(e[0]);
            (this.elem.layerElement.appendChild(n),
              this.elem.layerElement.removeAttribute(`mask`),
              n.setAttribute(`stroke`, `#fff`));
          }
          ((this.initialized = !0), (this.pathMasker = n));
        }),
          (SVGStrokeEffect.prototype.renderFrame = function (e) {
            this.initialized || this.initialize();
            var t,
              n = this.paths.length,
              r,
              i;
            for (t = 0; t < n; t += 1)
              if (
                this.paths[t].m !== -1 &&
                ((r = this.elem.maskManager.viewData[this.paths[t].m]),
                (i = this.paths[t].p),
                (e || this.filterManager._mdf || r.prop._mdf) &&
                  i.setAttribute(`d`, r.lastPath),
                e ||
                  this.filterManager.effectElements[9].p._mdf ||
                  this.filterManager.effectElements[4].p._mdf ||
                  this.filterManager.effectElements[7].p._mdf ||
                  this.filterManager.effectElements[8].p._mdf ||
                  r.prop._mdf)
              ) {
                var a;
                if (
                  this.filterManager.effectElements[7].p.v !== 0 ||
                  this.filterManager.effectElements[8].p.v !== 100
                ) {
                  var o =
                      Math.min(
                        this.filterManager.effectElements[7].p.v,
                        this.filterManager.effectElements[8].p.v,
                      ) * 0.01,
                    s =
                      Math.max(
                        this.filterManager.effectElements[7].p.v,
                        this.filterManager.effectElements[8].p.v,
                      ) * 0.01,
                    c = i.getTotalLength();
                  a = `0 0 0 ` + c * o + ` `;
                  for (
                    var l = c * (s - o),
                      u =
                        1 +
                        this.filterManager.effectElements[4].p.v *
                          2 *
                          this.filterManager.effectElements[9].p.v *
                          0.01,
                      d = Math.floor(l / u),
                      f = 0;
                    f < d;
                    f += 1
                  )
                    a +=
                      `1 ` +
                      this.filterManager.effectElements[4].p.v *
                        2 *
                        this.filterManager.effectElements[9].p.v *
                        0.01 +
                      ` `;
                  a += `0 ` + c * 10 + ` 0 0`;
                } else
                  a =
                    `1 ` +
                    this.filterManager.effectElements[4].p.v *
                      2 *
                      this.filterManager.effectElements[9].p.v *
                      0.01;
                i.setAttribute(`stroke-dasharray`, a);
              }
            if (
              ((e || this.filterManager.effectElements[4].p._mdf) &&
                this.pathMasker.setAttribute(
                  `stroke-width`,
                  this.filterManager.effectElements[4].p.v * 2,
                ),
              (e || this.filterManager.effectElements[6].p._mdf) &&
                this.pathMasker.setAttribute(
                  `opacity`,
                  this.filterManager.effectElements[6].p.v,
                ),
              (this.filterManager.effectElements[10].p.v === 1 ||
                this.filterManager.effectElements[10].p.v === 2) &&
                (e || this.filterManager.effectElements[3].p._mdf))
            ) {
              var p = this.filterManager.effectElements[3].p.v;
              this.pathMasker.setAttribute(
                `stroke`,
                `rgb(` +
                  bmFloor(p[0] * 255) +
                  `,` +
                  bmFloor(p[1] * 255) +
                  `,` +
                  bmFloor(p[2] * 255) +
                  `)`,
              );
            }
          }));
        function SVGTritoneFilter(e, t, n, r) {
          this.filterManager = t;
          var i = createNS(`feColorMatrix`);
          (i.setAttribute(`type`, `matrix`),
            i.setAttribute(`color-interpolation-filters`, `linearRGB`),
            i.setAttribute(
              `values`,
              `0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0.3333 0.3333 0.3333 0 0 0 0 0 1 0`,
            ),
            e.appendChild(i));
          var a = createNS(`feComponentTransfer`);
          (a.setAttribute(`color-interpolation-filters`, `sRGB`),
            a.setAttribute(`result`, r),
            (this.matrixFilter = a));
          var o = createNS(`feFuncR`);
          (o.setAttribute(`type`, `table`),
            a.appendChild(o),
            (this.feFuncR = o));
          var s = createNS(`feFuncG`);
          (s.setAttribute(`type`, `table`),
            a.appendChild(s),
            (this.feFuncG = s));
          var c = createNS(`feFuncB`);
          (c.setAttribute(`type`, `table`),
            a.appendChild(c),
            (this.feFuncB = c),
            e.appendChild(a));
        }
        SVGTritoneFilter.prototype.renderFrame = function (e) {
          if (e || this.filterManager._mdf) {
            var t = this.filterManager.effectElements[0].p.v,
              n = this.filterManager.effectElements[1].p.v,
              r = this.filterManager.effectElements[2].p.v,
              i = r[0] + ` ` + n[0] + ` ` + t[0],
              a = r[1] + ` ` + n[1] + ` ` + t[1],
              o = r[2] + ` ` + n[2] + ` ` + t[2];
            (this.feFuncR.setAttribute(`tableValues`, i),
              this.feFuncG.setAttribute(`tableValues`, a),
              this.feFuncB.setAttribute(`tableValues`, o));
          }
        };
        function SVGProLevelsFilter(e, t, n, r) {
          this.filterManager = t;
          var i = this.filterManager.effectElements,
            a = createNS(`feComponentTransfer`);
          ((i[10].p.k ||
            i[10].p.v !== 0 ||
            i[11].p.k ||
            i[11].p.v !== 1 ||
            i[12].p.k ||
            i[12].p.v !== 1 ||
            i[13].p.k ||
            i[13].p.v !== 0 ||
            i[14].p.k ||
            i[14].p.v !== 1) &&
            (this.feFuncR = this.createFeFunc(`feFuncR`, a)),
            (i[17].p.k ||
              i[17].p.v !== 0 ||
              i[18].p.k ||
              i[18].p.v !== 1 ||
              i[19].p.k ||
              i[19].p.v !== 1 ||
              i[20].p.k ||
              i[20].p.v !== 0 ||
              i[21].p.k ||
              i[21].p.v !== 1) &&
              (this.feFuncG = this.createFeFunc(`feFuncG`, a)),
            (i[24].p.k ||
              i[24].p.v !== 0 ||
              i[25].p.k ||
              i[25].p.v !== 1 ||
              i[26].p.k ||
              i[26].p.v !== 1 ||
              i[27].p.k ||
              i[27].p.v !== 0 ||
              i[28].p.k ||
              i[28].p.v !== 1) &&
              (this.feFuncB = this.createFeFunc(`feFuncB`, a)),
            (i[31].p.k ||
              i[31].p.v !== 0 ||
              i[32].p.k ||
              i[32].p.v !== 1 ||
              i[33].p.k ||
              i[33].p.v !== 1 ||
              i[34].p.k ||
              i[34].p.v !== 0 ||
              i[35].p.k ||
              i[35].p.v !== 1) &&
              (this.feFuncA = this.createFeFunc(`feFuncA`, a)),
            (this.feFuncR || this.feFuncG || this.feFuncB || this.feFuncA) &&
              (a.setAttribute(`color-interpolation-filters`, `sRGB`),
              e.appendChild(a)),
            (i[3].p.k ||
              i[3].p.v !== 0 ||
              i[4].p.k ||
              i[4].p.v !== 1 ||
              i[5].p.k ||
              i[5].p.v !== 1 ||
              i[6].p.k ||
              i[6].p.v !== 0 ||
              i[7].p.k ||
              i[7].p.v !== 1) &&
              ((a = createNS(`feComponentTransfer`)),
              a.setAttribute(`color-interpolation-filters`, `sRGB`),
              a.setAttribute(`result`, r),
              e.appendChild(a),
              (this.feFuncRComposed = this.createFeFunc(`feFuncR`, a)),
              (this.feFuncGComposed = this.createFeFunc(`feFuncG`, a)),
              (this.feFuncBComposed = this.createFeFunc(`feFuncB`, a))));
        }
        ((SVGProLevelsFilter.prototype.createFeFunc = function (e, t) {
          var n = createNS(e);
          return (n.setAttribute(`type`, `table`), t.appendChild(n), n);
        }),
          (SVGProLevelsFilter.prototype.getTableValue = function (
            e,
            t,
            n,
            r,
            i,
          ) {
            for (
              var a = 0,
                o = 256,
                s,
                c = Math.min(e, t),
                l = Math.max(e, t),
                u = Array.call(null, { length: o }),
                d,
                f = 0,
                p = i - r,
                m = t - e;
              a <= 256;

            )
              ((s = a / 256),
                (d =
                  s <= c
                    ? m < 0
                      ? i
                      : r
                    : s >= l
                      ? m < 0
                        ? r
                        : i
                      : r + p * ((s - e) / m) ** (1 / n)),
                (u[f] = d),
                (f += 1),
                (a += 256 / (o - 1)));
            return u.join(` `);
          }),
          (SVGProLevelsFilter.prototype.renderFrame = function (e) {
            if (e || this.filterManager._mdf) {
              var t,
                n = this.filterManager.effectElements;
              (this.feFuncRComposed &&
                (e ||
                  n[3].p._mdf ||
                  n[4].p._mdf ||
                  n[5].p._mdf ||
                  n[6].p._mdf ||
                  n[7].p._mdf) &&
                ((t = this.getTableValue(
                  n[3].p.v,
                  n[4].p.v,
                  n[5].p.v,
                  n[6].p.v,
                  n[7].p.v,
                )),
                this.feFuncRComposed.setAttribute(`tableValues`, t),
                this.feFuncGComposed.setAttribute(`tableValues`, t),
                this.feFuncBComposed.setAttribute(`tableValues`, t)),
                this.feFuncR &&
                  (e ||
                    n[10].p._mdf ||
                    n[11].p._mdf ||
                    n[12].p._mdf ||
                    n[13].p._mdf ||
                    n[14].p._mdf) &&
                  ((t = this.getTableValue(
                    n[10].p.v,
                    n[11].p.v,
                    n[12].p.v,
                    n[13].p.v,
                    n[14].p.v,
                  )),
                  this.feFuncR.setAttribute(`tableValues`, t)),
                this.feFuncG &&
                  (e ||
                    n[17].p._mdf ||
                    n[18].p._mdf ||
                    n[19].p._mdf ||
                    n[20].p._mdf ||
                    n[21].p._mdf) &&
                  ((t = this.getTableValue(
                    n[17].p.v,
                    n[18].p.v,
                    n[19].p.v,
                    n[20].p.v,
                    n[21].p.v,
                  )),
                  this.feFuncG.setAttribute(`tableValues`, t)),
                this.feFuncB &&
                  (e ||
                    n[24].p._mdf ||
                    n[25].p._mdf ||
                    n[26].p._mdf ||
                    n[27].p._mdf ||
                    n[28].p._mdf) &&
                  ((t = this.getTableValue(
                    n[24].p.v,
                    n[25].p.v,
                    n[26].p.v,
                    n[27].p.v,
                    n[28].p.v,
                  )),
                  this.feFuncB.setAttribute(`tableValues`, t)),
                this.feFuncA &&
                  (e ||
                    n[31].p._mdf ||
                    n[32].p._mdf ||
                    n[33].p._mdf ||
                    n[34].p._mdf ||
                    n[35].p._mdf) &&
                  ((t = this.getTableValue(
                    n[31].p.v,
                    n[32].p.v,
                    n[33].p.v,
                    n[34].p.v,
                    n[35].p.v,
                  )),
                  this.feFuncA.setAttribute(`tableValues`, t)));
            }
          }));
        function SVGDropShadowEffect(e, t, n, r, i) {
          var a = t.container.globalData.renderConfig.filterSize,
            o = t.data.fs || a;
          (e.setAttribute(`x`, o.x || a.x),
            e.setAttribute(`y`, o.y || a.y),
            e.setAttribute(`width`, o.width || a.width),
            e.setAttribute(`height`, o.height || a.height),
            (this.filterManager = t));
          var s = createNS(`feGaussianBlur`);
          (s.setAttribute(`in`, `SourceAlpha`),
            s.setAttribute(`result`, r + `_drop_shadow_1`),
            s.setAttribute(`stdDeviation`, `0`),
            (this.feGaussianBlur = s),
            e.appendChild(s));
          var c = createNS(`feOffset`);
          (c.setAttribute(`dx`, `25`),
            c.setAttribute(`dy`, `0`),
            c.setAttribute(`in`, r + `_drop_shadow_1`),
            c.setAttribute(`result`, r + `_drop_shadow_2`),
            (this.feOffset = c),
            e.appendChild(c));
          var l = createNS(`feFlood`);
          (l.setAttribute(`flood-color`, `#00ff00`),
            l.setAttribute(`flood-opacity`, `1`),
            l.setAttribute(`result`, r + `_drop_shadow_3`),
            (this.feFlood = l),
            e.appendChild(l));
          var u = createNS(`feComposite`);
          (u.setAttribute(`in`, r + `_drop_shadow_3`),
            u.setAttribute(`in2`, r + `_drop_shadow_2`),
            u.setAttribute(`operator`, `in`),
            u.setAttribute(`result`, r + `_drop_shadow_4`),
            e.appendChild(u));
          var d = this.createMergeNode(r, [r + `_drop_shadow_4`, i]);
          e.appendChild(d);
        }
        (extendPrototype([SVGComposableEffect], SVGDropShadowEffect),
          (SVGDropShadowEffect.prototype.renderFrame = function (e) {
            if (e || this.filterManager._mdf) {
              if (
                ((e || this.filterManager.effectElements[4].p._mdf) &&
                  this.feGaussianBlur.setAttribute(
                    `stdDeviation`,
                    this.filterManager.effectElements[4].p.v / 4,
                  ),
                e || this.filterManager.effectElements[0].p._mdf)
              ) {
                var t = this.filterManager.effectElements[0].p.v;
                this.feFlood.setAttribute(
                  `flood-color`,
                  rgbToHex(
                    Math.round(t[0] * 255),
                    Math.round(t[1] * 255),
                    Math.round(t[2] * 255),
                  ),
                );
              }
              if (
                ((e || this.filterManager.effectElements[1].p._mdf) &&
                  this.feFlood.setAttribute(
                    `flood-opacity`,
                    this.filterManager.effectElements[1].p.v / 255,
                  ),
                e ||
                  this.filterManager.effectElements[2].p._mdf ||
                  this.filterManager.effectElements[3].p._mdf)
              ) {
                var n = this.filterManager.effectElements[3].p.v,
                  r =
                    (this.filterManager.effectElements[2].p.v - 90) * degToRads,
                  i = n * Math.cos(r),
                  a = n * Math.sin(r);
                (this.feOffset.setAttribute(`dx`, i),
                  this.feOffset.setAttribute(`dy`, a));
              }
            }
          }));
        var _svgMatteSymbols = [];
        function SVGMatte3Effect(e, t, n) {
          ((this.initialized = !1),
            (this.filterManager = t),
            (this.filterElem = e),
            (this.elem = n),
            (n.matteElement = createNS(`g`)),
            n.matteElement.appendChild(n.layerElement),
            n.matteElement.appendChild(n.transformedElement),
            (n.baseElement = n.matteElement));
        }
        ((SVGMatte3Effect.prototype.findSymbol = function (e) {
          for (var t = 0, n = _svgMatteSymbols.length; t < n; ) {
            if (_svgMatteSymbols[t] === e) return _svgMatteSymbols[t];
            t += 1;
          }
          return null;
        }),
          (SVGMatte3Effect.prototype.replaceInParent = function (e, t) {
            var n = e.layerElement.parentNode;
            if (n) {
              for (
                var r = n.children, i = 0, a = r.length;
                i < a && r[i] !== e.layerElement;

              )
                i += 1;
              var o;
              i <= a - 2 && (o = r[i + 1]);
              var s = createNS(`use`);
              (s.setAttribute(`href`, `#` + t),
                o ? n.insertBefore(s, o) : n.appendChild(s));
            }
          }),
          (SVGMatte3Effect.prototype.setElementAsMask = function (e, t) {
            if (!this.findSymbol(t)) {
              var n = createElementID(),
                r = createNS(`mask`);
              (r.setAttribute(`id`, t.layerId),
                r.setAttribute(`mask-type`, `alpha`),
                _svgMatteSymbols.push(t));
              var i = e.globalData.defs;
              i.appendChild(r);
              var a = createNS(`symbol`);
              (a.setAttribute(`id`, n),
                this.replaceInParent(t, n),
                a.appendChild(t.layerElement),
                i.appendChild(a));
              var o = createNS(`use`);
              (o.setAttribute(`href`, `#` + n),
                r.appendChild(o),
                (t.data.hd = !1),
                t.show());
            }
            e.setMatte(t.layerId);
          }),
          (SVGMatte3Effect.prototype.initialize = function () {
            for (
              var e = this.filterManager.effectElements[0].p.v,
                t = this.elem.comp.elements,
                n = 0,
                r = t.length;
              n < r;

            )
              (t[n] &&
                t[n].data.ind === e &&
                this.setElementAsMask(this.elem, t[n]),
                (n += 1));
            this.initialized = !0;
          }),
          (SVGMatte3Effect.prototype.renderFrame = function () {
            this.initialized || this.initialize();
          }));
        function SVGGaussianBlurEffect(e, t, n, r) {
          (e.setAttribute(`x`, `-100%`),
            e.setAttribute(`y`, `-100%`),
            e.setAttribute(`width`, `300%`),
            e.setAttribute(`height`, `300%`),
            (this.filterManager = t));
          var i = createNS(`feGaussianBlur`);
          (i.setAttribute(`result`, r),
            e.appendChild(i),
            (this.feGaussianBlur = i));
        }
        SVGGaussianBlurEffect.prototype.renderFrame = function (e) {
          if (e || this.filterManager._mdf) {
            var t = this.filterManager.effectElements[0].p.v * 0.3,
              n = this.filterManager.effectElements[1].p.v,
              r = n == 3 ? 0 : t,
              i = n == 2 ? 0 : t;
            this.feGaussianBlur.setAttribute(`stdDeviation`, r + ` ` + i);
            var a =
              this.filterManager.effectElements[2].p.v == 1
                ? `wrap`
                : `duplicate`;
            this.feGaussianBlur.setAttribute(`edgeMode`, a);
          }
        };
        function TransformEffect() {}
        ((TransformEffect.prototype.init = function (e) {
          ((this.effectsManager = e),
            (this.type = effectTypes.TRANSFORM_EFFECT),
            (this.matrix = new Matrix()),
            (this.opacity = -1),
            (this._mdf = !1),
            (this._opMdf = !1));
        }),
          (TransformEffect.prototype.renderFrame = function (e) {
            if (
              ((this._opMdf = !1),
              (this._mdf = !1),
              e || this.effectsManager._mdf)
            ) {
              var t = this.effectsManager.effectElements,
                n = t[0].p.v,
                r = t[1].p.v,
                i = t[2].p.v === 1,
                a = t[3].p.v,
                o = i ? a : t[4].p.v,
                s = t[5].p.v,
                c = t[6].p.v,
                l = t[7].p.v;
              (this.matrix.reset(),
                this.matrix.translate(-n[0], -n[1], n[2]),
                this.matrix.scale(o * 0.01, a * 0.01, 1),
                this.matrix.rotate(-l * degToRads),
                this.matrix.skewFromAxis(-s * degToRads, (c + 90) * degToRads),
                this.matrix.translate(r[0], r[1], 0),
                (this._mdf = !0),
                this.opacity !== t[8].p.v &&
                  ((this.opacity = t[8].p.v), (this._opMdf = !0)));
            }
          }));
        function SVGTransformEffect(e, t) {
          this.init(t);
        }
        extendPrototype([TransformEffect], SVGTransformEffect);
        function CVTransformEffect(e) {
          this.init(e);
        }
        return (
          extendPrototype([TransformEffect], CVTransformEffect),
          registerRenderer(`canvas`, CanvasRenderer),
          registerRenderer(`html`, HybridRenderer),
          registerRenderer(`svg`, SVGRenderer),
          ShapeModifiers.registerModifier(`tm`, TrimModifier),
          ShapeModifiers.registerModifier(`pb`, PuckerAndBloatModifier),
          ShapeModifiers.registerModifier(`rp`, RepeaterModifier),
          ShapeModifiers.registerModifier(`rd`, RoundCornersModifier),
          ShapeModifiers.registerModifier(`zz`, ZigZagModifier),
          ShapeModifiers.registerModifier(`op`, OffsetPathModifier),
          setExpressionsPlugin(Expressions),
          setExpressionInterfaces(getInterface),
          initialize$1(),
          initialize(),
          registerEffect$1(20, SVGTintFilter, !0),
          registerEffect$1(21, SVGFillFilter, !0),
          registerEffect$1(22, SVGStrokeEffect, !1),
          registerEffect$1(23, SVGTritoneFilter, !0),
          registerEffect$1(24, SVGProLevelsFilter, !0),
          registerEffect$1(25, SVGDropShadowEffect, !0),
          registerEffect$1(28, SVGMatte3Effect, !1),
          registerEffect$1(29, SVGGaussianBlurEffect, !0),
          registerEffect$1(35, SVGTransformEffect, !1),
          registerEffect(35, CVTransformEffect),
          lottie
        );
      });
  }),
  require_index_umd = __commonJSMin((e, t) => {
    (function (n, r) {
      typeof e == `object` && t !== void 0
        ? r(e, require_lottie(), require_react())
        : typeof define == `function` && define.amd
          ? define([`exports`, `lottie-web`, `react`], r)
          : ((n = typeof globalThis < `u` ? globalThis : n || self),
            r((n[`lottie-react`] = {}), n.Lottie, n.React));
    })(e, function (e, t, n) {
      function r(e) {
        return e && typeof e == `object` && `default` in e ? e : { default: e };
      }
      var i = r(t),
        a = r(n);
      function o(e, t) {
        (t == null || t > e.length) && (t = e.length);
        for (var n = 0, r = Array(t); n < t; n++) r[n] = e[n];
        return r;
      }
      function s(e) {
        if (Array.isArray(e)) return e;
      }
      function c(e, t, n) {
        return (
          (t = _(t)) in e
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
        var n =
          e == null
            ? null
            : (typeof Symbol < `u` && e[Symbol.iterator]) || e[`@@iterator`];
        if (n != null) {
          var r,
            i,
            a,
            o,
            s = [],
            c = !0,
            l = !1;
          try {
            if (((a = (n = n.call(e)).next), t === 0)) {
              if (Object(n) !== n) return;
              c = !1;
            } else
              for (
                ;
                !(c = (r = a.call(n)).done) &&
                (s.push(r.value), s.length !== t);
                c = !0
              );
          } catch (e) {
            ((l = !0), (i = e));
          } finally {
            try {
              if (!c && n.return != null && ((o = n.return()), Object(o) !== o))
                return;
            } finally {
              if (l) throw i;
            }
          }
          return s;
        }
      }
      function u() {
        throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
      }
      function d(e, t) {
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
      function f(e) {
        for (var t = 1; t < arguments.length; t++) {
          var n = arguments[t] == null ? {} : arguments[t];
          t % 2
            ? d(Object(n), !0).forEach(function (t) {
                c(e, t, n[t]);
              })
            : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n))
              : d(Object(n)).forEach(function (t) {
                  Object.defineProperty(
                    e,
                    t,
                    Object.getOwnPropertyDescriptor(n, t),
                  );
                });
        }
        return e;
      }
      function p(e, t) {
        if (e == null) return {};
        var n,
          r,
          i = m(e, t);
        if (Object.getOwnPropertySymbols) {
          var a = Object.getOwnPropertySymbols(e);
          for (r = 0; r < a.length; r++)
            ((n = a[r]),
              t.includes(n) ||
                ({}.propertyIsEnumerable.call(e, n) && (i[n] = e[n])));
        }
        return i;
      }
      function m(e, t) {
        if (e == null) return {};
        var n = {};
        for (var r in e)
          if ({}.hasOwnProperty.call(e, r)) {
            if (t.includes(r)) continue;
            n[r] = e[r];
          }
        return n;
      }
      function h(e, t) {
        return s(e) || l(e, t) || v(e, t) || u();
      }
      function g(e, t) {
        if (typeof e != `object` || !e) return e;
        var n = e[Symbol.toPrimitive];
        if (n !== void 0) {
          var r = n.call(e, t || `default`);
          if (typeof r != `object`) return r;
          throw TypeError(`@@toPrimitive must return a primitive value.`);
        }
        return (t === `string` ? String : Number)(e);
      }
      function _(e) {
        var t = g(e, `string`);
        return typeof t == `symbol` ? t : t + ``;
      }
      function v(e, t) {
        if (e) {
          if (typeof e == `string`) return o(e, t);
          var n = {}.toString.call(e).slice(8, -1);
          return (
            n === `Object` && e.constructor && (n = e.constructor.name),
            n === `Map` || n === `Set`
              ? Array.from(e)
              : n === `Arguments` ||
                  /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)
                ? o(e, t)
                : void 0
          );
        }
      }
      var y = [
          `animationData`,
          `loop`,
          `autoplay`,
          `initialSegment`,
          `onComplete`,
          `onLoopComplete`,
          `onEnterFrame`,
          `onSegmentStart`,
          `onConfigReady`,
          `onDataReady`,
          `onDataFailed`,
          `onLoadedImages`,
          `onDOMLoaded`,
          `onDestroy`,
          `lottieRef`,
          `renderer`,
          `name`,
          `assetsPath`,
          `rendererSettings`,
        ],
        b = function (e, t) {
          var r = e.animationData,
            o = e.loop,
            s = e.autoplay,
            c = e.initialSegment,
            l = e.onComplete,
            u = e.onLoopComplete,
            d = e.onEnterFrame,
            m = e.onSegmentStart,
            g = e.onConfigReady,
            _ = e.onDataReady,
            v = e.onDataFailed,
            b = e.onLoadedImages,
            x = e.onDOMLoaded,
            S = e.onDestroy;
          (e.lottieRef, e.renderer, e.name, e.assetsPath, e.rendererSettings);
          var C = p(e, y),
            w = h(n.useState(!1), 2),
            T = w[0],
            E = w[1],
            D = n.useRef(),
            O = n.useRef(null),
            k = function () {
              var e;
              (e = D.current) == null || e.play();
            },
            A = function () {
              var e;
              (e = D.current) == null || e.stop();
            },
            j = function () {
              var e;
              (e = D.current) == null || e.pause();
            },
            M = function (e) {
              var t;
              (t = D.current) == null || t.setSpeed(e);
            },
            N = function (e, t) {
              var n;
              (n = D.current) == null || n.goToAndPlay(e, t);
            },
            P = function (e, t) {
              var n;
              (n = D.current) == null || n.goToAndStop(e, t);
            },
            F = function (e) {
              var t;
              (t = D.current) == null || t.setDirection(e);
            },
            I = function (e, t) {
              var n;
              (n = D.current) == null || n.playSegments(e, t);
            },
            L = function (e) {
              var t;
              (t = D.current) == null || t.setSubframe(e);
            },
            R = function (e) {
              var t;
              return D.current?.getDuration(e);
            },
            z = function () {
              var e;
              ((e = D.current) == null || e.destroy(), (D.current = void 0));
            },
            B = function () {
              var t =
                  arguments.length > 0 && arguments[0] !== void 0
                    ? arguments[0]
                    : {},
                n;
              if (O.current) {
                (n = D.current) == null || n.destroy();
                var r = f(f(f({}, e), t), {}, { container: O.current });
                return (
                  (D.current = i.default.loadAnimation(r)),
                  E(!!D.current),
                  function () {
                    var e;
                    ((e = D.current) == null || e.destroy(),
                      (D.current = void 0));
                  }
                );
              }
            };
          return (
            n.useEffect(
              function () {
                var e = B();
                return function () {
                  return e?.();
                };
              },
              [r, o],
            ),
            n.useEffect(
              function () {
                D.current && (D.current.autoplay = !!s);
              },
              [s],
            ),
            n.useEffect(
              function () {
                if (D.current) {
                  if (!c) {
                    D.current.resetSegments(!0);
                    return;
                  }
                  Array.isArray(c) &&
                    c.length &&
                    ((D.current.currentRawFrame < c[0] ||
                      D.current.currentRawFrame > c[1]) &&
                      (D.current.currentRawFrame = c[0]),
                    D.current.setSegment(c[0], c[1]));
                }
              },
              [c],
            ),
            n.useEffect(
              function () {
                var e = [
                  { name: `complete`, handler: l },
                  { name: `loopComplete`, handler: u },
                  { name: `enterFrame`, handler: d },
                  { name: `segmentStart`, handler: m },
                  { name: `config_ready`, handler: g },
                  { name: `data_ready`, handler: _ },
                  { name: `data_failed`, handler: v },
                  { name: `loaded_images`, handler: b },
                  { name: `DOMLoaded`, handler: x },
                  { name: `destroy`, handler: S },
                ].filter(function (e) {
                  return e.handler != null;
                });
                if (e.length) {
                  var t = e.map(function (e) {
                    var t;
                    return (
                      (t = D.current) == null ||
                        t.addEventListener(e.name, e.handler),
                      function () {
                        var t;
                        (t = D.current) == null ||
                          t.removeEventListener(e.name, e.handler);
                      }
                    );
                  });
                  return function () {
                    t.forEach(function (e) {
                      return e();
                    });
                  };
                }
              },
              [l, u, d, m, g, _, v, b, x, S],
            ),
            {
              View: a.default.createElement(`div`, f({ style: t, ref: O }, C)),
              play: k,
              stop: A,
              pause: j,
              setSpeed: M,
              goToAndStop: P,
              goToAndPlay: N,
              setDirection: F,
              playSegments: I,
              setSubframe: L,
              getDuration: R,
              destroy: z,
              animationContainerRef: O,
              animationLoaded: T,
              animationItem: D.current,
            }
          );
        };
      function x(e) {
        var t = e.getBoundingClientRect(),
          n = t.top,
          r = t.height;
        return (window.innerHeight - n) / (window.innerHeight + r);
      }
      function S(e, t, n) {
        var r = e.getBoundingClientRect(),
          i = r.top,
          a = r.left,
          o = r.width,
          s = r.height;
        return { x: (t - a) / o, y: (n - i) / s };
      }
      var C = function (e) {
          var t = e.wrapperRef,
            r = e.animationItem,
            i = e.mode,
            a = e.actions;
          n.useEffect(
            function () {
              var e = t.current;
              if (e && r && a.length) {
                r.stop();
                var n = function () {
                    var t = null,
                      n = function () {
                        var n = x(e),
                          i = a.find(function (e) {
                            var t = e.visibility;
                            return t && n >= t[0] && n <= t[1];
                          });
                        if (i) {
                          if (
                            i.type === `seek` &&
                            i.visibility &&
                            i.frames.length === 2
                          ) {
                            var o =
                              i.frames[0] +
                              Math.ceil(
                                ((n - i.visibility[0]) /
                                  (i.visibility[1] - i.visibility[0])) *
                                  i.frames[1],
                              );
                            r.goToAndStop(o - r.firstFrame - 1, !0);
                          }
                          (i.type === `loop` &&
                            (t === null
                              ? (r.playSegments(i.frames, !0), (t = i.frames))
                              : t === i.frames
                                ? r.isPaused &&
                                  (r.playSegments(i.frames, !0), (t = i.frames))
                                : (r.playSegments(i.frames, !0),
                                  (t = i.frames))),
                            i.type === `play` &&
                              r.isPaused &&
                              (r.resetSegments(!0), r.play()),
                            i.type === `stop` &&
                              r.goToAndStop(
                                i.frames[0] - r.firstFrame - 1,
                                !0,
                              ));
                        }
                      };
                    return (
                      document.addEventListener(`scroll`, n),
                      function () {
                        document.removeEventListener(`scroll`, n);
                      }
                    );
                  },
                  o = function () {
                    var t = function (t, n) {
                        var i = t,
                          o = n;
                        if (i !== -1 && o !== -1) {
                          var s = S(e, i, o);
                          ((i = s.x), (o = s.y));
                        }
                        var c = a.find(function (e) {
                          var t = e.position;
                          return t && Array.isArray(t.x) && Array.isArray(t.y)
                            ? i >= t.x[0] &&
                                i <= t.x[1] &&
                                o >= t.y[0] &&
                                o <= t.y[1]
                            : t && !Number.isNaN(t.x) && !Number.isNaN(t.y)
                              ? i === t.x && o === t.y
                              : !1;
                        });
                        if (c) {
                          if (
                            c.type === `seek` &&
                            c.position &&
                            Array.isArray(c.position.x) &&
                            Array.isArray(c.position.y) &&
                            c.frames.length === 2
                          ) {
                            var l =
                                (i - c.position.x[0]) /
                                (c.position.x[1] - c.position.x[0]),
                              u =
                                (o - c.position.y[0]) /
                                (c.position.y[1] - c.position.y[0]);
                            (r.playSegments(c.frames, !0),
                              r.goToAndStop(
                                Math.ceil(
                                  ((l + u) / 2) * (c.frames[1] - c.frames[0]),
                                ),
                                !0,
                              ));
                          }
                          (c.type === `loop` && r.playSegments(c.frames, !0),
                            c.type === `play` &&
                              (r.isPaused && r.resetSegments(!1),
                              r.playSegments(c.frames)),
                            c.type === `stop` &&
                              r.goToAndStop(c.frames[0], !0));
                        }
                      },
                      n = function (e) {
                        t(e.clientX, e.clientY);
                      },
                      i = function () {
                        t(-1, -1);
                      };
                    return (
                      e.addEventListener(`mousemove`, n),
                      e.addEventListener(`mouseout`, i),
                      function () {
                        (e.removeEventListener(`mousemove`, n),
                          e.removeEventListener(`mouseout`, i));
                      }
                    );
                  };
                switch (i) {
                  case `scroll`:
                    return n();
                  case `cursor`:
                    return o();
                }
              }
            },
            [i, r],
          );
        },
        w = function (e) {
          var t = e.actions,
            n = e.mode,
            r = e.lottieObj,
            i = r.animationItem,
            a = r.View,
            o = r.animationContainerRef;
          return (
            C({ actions: t, animationItem: i, mode: n, wrapperRef: o }),
            a
          );
        },
        T = [`style`, `interactivity`];
      (Object.defineProperty(e, "LottiePlayer", {
        enumerable: !0,
        get: function () {
          return i.default;
        },
      }),
        (e.default = function (e) {
          var t,
            r,
            i,
            a = e.style,
            o = e.interactivity,
            s = b(p(e, T), a),
            c = s.View,
            l = s.play,
            u = s.stop,
            d = s.pause,
            f = s.setSpeed,
            m = s.goToAndStop,
            h = s.goToAndPlay,
            g = s.setDirection,
            _ = s.playSegments,
            v = s.setSubframe,
            y = s.getDuration,
            x = s.destroy,
            S = s.animationContainerRef,
            C = s.animationLoaded,
            E = s.animationItem;
          return (
            n.useEffect(
              function () {
                e.lottieRef &&
                  (e.lottieRef.current = {
                    play: l,
                    stop: u,
                    pause: d,
                    setSpeed: f,
                    goToAndPlay: h,
                    goToAndStop: m,
                    setDirection: g,
                    playSegments: _,
                    setSubframe: v,
                    getDuration: y,
                    destroy: x,
                    animationContainerRef: S,
                    animationLoaded: C,
                    animationItem: E,
                  });
              },
              [e.lottieRef?.current],
            ),
            w({
              lottieObj: {
                View: c,
                play: l,
                stop: u,
                pause: d,
                setSpeed: f,
                goToAndStop: m,
                goToAndPlay: h,
                setDirection: g,
                playSegments: _,
                setSubframe: v,
                getDuration: y,
                destroy: x,
                animationContainerRef: S,
                animationLoaded: C,
                animationItem: E,
              },
              actions: o?.actions ?? [],
              mode: o?.mode ?? `scroll`,
            })
          );
        }),
        (e.useLottie = b),
        (e.useLottieInteractivity = w),
        Object.defineProperty(e, "__esModule", { value: !0 }));
    });
  });
export { require_index_umd as t };
//# sourceMappingURL=index.umd-4cc76b117d45.js.map
