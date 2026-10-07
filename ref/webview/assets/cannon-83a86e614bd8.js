import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e, t) {
  if (!(e instanceof t)) throw TypeError(`Cannot call a class as a function`);
}
function n(e, t) {
  for (var n = 0; n < t.length; n++) {
    var r = t[n];
    ((r.enumerable = r.enumerable || !1),
      (r.configurable = !0),
      `value` in r && (r.writable = !0),
      Object.defineProperty(e, a(r.key), r));
  }
}
function r(e, t, r) {
  return (
    t && n(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function i(e, t) {
  if (typeof e != `object` || !e) return e;
  var n = e[Symbol.toPrimitive];
  if (n !== void 0) {
    var r = n.call(e, t);
    if (typeof r != `object`) return r;
    throw TypeError(`@@toPrimitive must return a primitive value.`);
  }
  return String(e);
}
function a(e) {
  var t = i(e, `string`);
  return typeof t == `symbol` ? t : t + ``;
}
function o(e) {
  return +e.replace(/px/, ``);
}
function s(e) {
  var t = window.devicePixelRatio,
    n = getComputedStyle(e),
    r = o(n.getPropertyValue(`width`)),
    i = o(n.getPropertyValue(`height`));
  (e.setAttribute(`width`, (r * t).toString()),
    e.setAttribute(`height`, (i * t).toString()));
}
function c(e, t) {
  var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
    r = Math.random() * (t - e) + e;
  return Math.floor(r * 10 ** n) / 10 ** n;
}
function l(e) {
  return e[c(0, e.length)];
}
function u(e) {
  return Math.log(e) / Math.log(1920);
}
function d() {
  var e = document.createElement(`canvas`);
  return (
    (e.style.position = `fixed`),
    (e.style.width = `100%`),
    (e.style.height = `100%`),
    (e.style.top = `0`),
    (e.style.left = `0`),
    (e.style.zIndex = `1000`),
    (e.style.pointerEvents = `none`),
    document.body.appendChild(e),
    e
  );
}
function f(e) {
  var t = e.confettiRadius,
    n = t === void 0 ? C : t,
    r = e.confettiNumber,
    i = r === void 0 ? e.confettiesNumber || (e.emojis ? I : F) : r,
    a = e.confettiColors,
    o = a === void 0 ? L : a,
    s = e.emojis,
    c = s === void 0 ? e.emojies || [] : s,
    l = e.emojiSize,
    u = l === void 0 ? w : l,
    d = e.confettiDispatchPosition,
    f = d === void 0 ? null : d;
  return (
    e.emojies &&
      console.error(
        `emojies argument is deprecated, please use emojis instead`,
      ),
    e.confettiesNumber &&
      console.error(
        `confettiesNumber argument is deprecated, please use confettiNumber instead`,
      ),
    {
      confettiRadius: n,
      confettiNumber: i,
      confettiColors: o,
      emojis: c,
      emojiSize: u,
      confettiDispatchPosition: f,
    }
  );
}
function p(e) {
  return (e * Math.PI) / 180;
}
function m() {
  return p(c(M, j));
}
function h() {
  return p(c(-15, -82));
}
function g() {
  return p(c(-150, N));
}
function _() {
  return c(0, 0.2, 3);
}
function v() {
  return c(-0.2, 0, 3);
}
var y, b, x, S, C, w, T, E, D, O, k, A, j, M, N, P, F, I, L, R, z, B;
function V() {
  return (V = e(() => {
    ((y = 0.00125),
      (b = 5e-4),
      (x = 9e-4),
      (S = 1e-5),
      (C = 6),
      (w = 80),
      (T = 0.9),
      (E = 1.7),
      (D = 0.2),
      (O = 0.6),
      (k = 0.03),
      (A = 0.07),
      (j = 15),
      (M = 82),
      (N = 150),
      (P = 100),
      (F = 250),
      (I = 40),
      (L = [
        `#fcf403`,
        `#62fc03`,
        `#f4fc03`,
        `#03e7fc`,
        `#03fca5`,
        `#a503fc`,
        `#fc03ad`,
        `#fc03c2`,
      ]),
      (R = (function () {
        function e(n) {
          t(this, e);
          var r = n.initialPosition,
            i = n.confettiRadius,
            a = n.confettiColors,
            o = n.emojis,
            s = n.emojiSize,
            d = n.canvasWidth,
            f = n.initialFlightAngle,
            p = n.rotationAngle,
            m = n.shouldHideConfettiInShiftedPosition,
            h = m !== void 0 && m,
            g = c(T, E, 3) * u(d);
          ((this.confettiSpeed = { x: g, y: g }),
            (this.finalConfettiSpeedX = c(D, O, 3)),
            (this.rotationSpeed = o.length ? 0.01 : c(k, A, 3) * u(d)),
            (this.dragForceCoefficient = c(b, x, 6)),
            (this.radius = { x: i, y: i }),
            (this.initialRadius = i),
            (this.rotationAngle = p),
            (this.emojiSize = s),
            (this.emojiRotationAngle = c(0, 2 * Math.PI)),
            (this.radiusYUpdateDirection = `down`),
            (this.cos = Math.cos(f)),
            (this.sin = Math.sin(f)));
          var _ = c(-150, 0);
          ((this.positionOffset = { x: _ * this.sin, y: _ * this.cos }),
            (this.distanceTravelled = { x: 0, y: 0 }));
          var v = {
            x: r.x + this.positionOffset.x,
            y: r.y - this.positionOffset.y,
          };
          ((this.currentPosition = Object.assign({}, v)),
            (this.initialPosition = Object.assign({}, v)),
            (this.color = o.length ? null : l(a)),
            (this.emoji = o.length ? l(o) : null),
            (this.createdAt = new Date().getTime()),
            (this.isVisible = !h));
        }
        return r(e, [
          {
            key: `draw`,
            value: function (e) {
              var t = this.currentPosition,
                n = this.radius,
                r = this.color,
                i = this.emoji,
                a = this.rotationAngle,
                o = this.emojiRotationAngle,
                s = this.emojiSize;
              if (this.isVisible) {
                var c = window.devicePixelRatio;
                r
                  ? ((e.fillStyle = r),
                    e.beginPath(),
                    e.ellipse(
                      t.x * c,
                      t.y * c,
                      n.x * c,
                      n.y * c,
                      a,
                      0,
                      2 * Math.PI,
                    ),
                    e.fill())
                  : i &&
                    ((e.font = `${s}px serif`),
                    e.save(),
                    e.translate(c * t.x, c * t.y),
                    e.rotate(o),
                    (e.textAlign = `center`),
                    e.fillText(i, 0, 0),
                    e.restore());
              }
            },
          },
          {
            key: `updatePosition`,
            value: function (e, t) {
              var n = this.confettiSpeed,
                r = this.dragForceCoefficient,
                i = this.finalConfettiSpeedX,
                a = this.radiusYUpdateDirection,
                o = this.rotationSpeed,
                s = this.createdAt;
              n.x > i && (this.confettiSpeed.x -= r * e);
              var c = this.currentPosition.y,
                l = t - s;
              this.currentPosition.y =
                this.initialPosition.y - n.y * this.cos * l + (y * l ** 2) / 2;
              var u = { x: n.x * this.sin * e, y: this.currentPosition.y - c };
              if (
                ((this.currentPosition.x += u.x),
                (this.distanceTravelled.x += Math.abs(u.x)),
                (this.distanceTravelled.y += Math.abs(u.y)),
                this.distanceTravelled.x >= Math.abs(this.positionOffset.x) &&
                  this.distanceTravelled.y >= Math.abs(this.positionOffset.y) &&
                  (this.isVisible = !0),
                (this.rotationSpeed -= this.emoji ? 1e-4 : S * e),
                this.rotationSpeed < 0 && (this.rotationSpeed = 0),
                this.emoji)
              ) {
                this.emojiRotationAngle +=
                  (this.rotationSpeed * e) % (2 * Math.PI);
                return;
              }
              a === `down`
                ? ((this.radius.y -= e * o),
                  this.radius.y <= 0 &&
                    ((this.radius.y = 0), (this.radiusYUpdateDirection = `up`)))
                : ((this.radius.y += e * o),
                  this.radius.y >= this.initialRadius &&
                    ((this.radius.y = this.initialRadius),
                    (this.radiusYUpdateDirection = `down`)));
            },
          },
          {
            key: `getIsVisibleOnCanvas`,
            value: function (e) {
              return this.currentPosition.y < e + P;
            },
          },
        ]);
      })()),
      (z = (function () {
        function e(n) {
          var r = this;
          (t(this, e),
            (this.canvasContext = n),
            (this.shapes = []),
            (this.promise = new Promise(function (e) {
              return (r.resolvePromise = e);
            })));
        }
        return r(e, [
          {
            key: `getBatchCompletePromise`,
            value: function () {
              return this.promise;
            },
          },
          {
            key: `addShapes`,
            value: function () {
              var e;
              (e = this.shapes).push.apply(e, arguments);
            },
          },
          {
            key: `complete`,
            value: function () {
              var e;
              return (
                !this.shapes.length &&
                ((e = this.resolvePromise) == null || e.call(this), !0)
              );
            },
          },
          {
            key: `processShapes`,
            value: function (e, t, n) {
              var r = this,
                i = e.timeDelta,
                a = e.currentTime;
              this.shapes = this.shapes.filter(function (e) {
                return (
                  e.updatePosition(i, a),
                  e.draw(r.canvasContext),
                  !n || e.getIsVisibleOnCanvas(t)
                );
              });
            },
          },
        ]);
      })()),
      (B = (function () {
        function e() {
          var n =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
          (t(this, e),
            (this.activeConfettiBatches = []),
            (this.canvas = n.canvas || d()),
            (this.canvasContext = this.canvas.getContext(`2d`)),
            (this.requestAnimationFrameRequested = !1),
            (this.lastUpdated = new Date().getTime()),
            (this.iterationIndex = 0),
            (this.loop = this.loop.bind(this)),
            requestAnimationFrame(this.loop));
        }
        return r(e, [
          {
            key: `loop`,
            value: function () {
              ((this.requestAnimationFrameRequested = !1), s(this.canvas));
              var e = new Date().getTime(),
                t = e - this.lastUpdated,
                n = this.canvas.offsetHeight,
                r = this.iterationIndex % 10 == 0;
              ((this.activeConfettiBatches = this.activeConfettiBatches.filter(
                function (i) {
                  return (
                    i.processShapes({ timeDelta: t, currentTime: e }, n, r),
                    !r || !i.complete()
                  );
                },
              )),
                this.iterationIndex++,
                this.queueAnimationFrameIfNeeded(e));
            },
          },
          {
            key: `queueAnimationFrameIfNeeded`,
            value: function (e) {
              this.requestAnimationFrameRequested ||
                this.activeConfettiBatches.length < 1 ||
                ((this.requestAnimationFrameRequested = !0),
                (this.lastUpdated = e || new Date().getTime()),
                requestAnimationFrame(this.loop));
            },
          },
          {
            key: `addConfettiAtPosition`,
            value: function () {
              for (
                var e = f(
                    arguments.length > 0 && arguments[0] !== void 0
                      ? arguments[0]
                      : {},
                  ),
                  t = e.confettiRadius,
                  n = e.confettiNumber,
                  r = e.confettiColors,
                  i = e.emojis,
                  a = e.emojiSize,
                  o = e.confettiDispatchPosition,
                  s = this.canvas.getBoundingClientRect().width,
                  c = new z(this.canvasContext),
                  l = 0;
                l < n;
                l++
              ) {
                var u = new R({
                  initialPosition: o,
                  confettiRadius: t,
                  confettiColors: r,
                  confettiNumber: n,
                  emojis: i,
                  emojiSize: a,
                  canvasWidth: s,
                  rotationAngle: _(),
                  initialFlightAngle: g(),
                  shouldHideConfettiInShiftedPosition: !0,
                });
                c.addShapes(u);
              }
              return (
                this.activeConfettiBatches.push(c),
                this.queueAnimationFrameIfNeeded(),
                c.getBatchCompletePromise()
              );
            },
          },
          {
            key: `addConfetti`,
            value: function () {
              for (
                var e = f(
                    arguments.length > 0 && arguments[0] !== void 0
                      ? arguments[0]
                      : {},
                  ),
                  t = e.confettiRadius,
                  n = e.confettiNumber,
                  r = e.confettiColors,
                  i = e.emojis,
                  a = e.emojiSize,
                  o = this.canvas.getBoundingClientRect(),
                  s = o.width,
                  c = (o.height * 5) / 7,
                  l = { x: 0, y: c },
                  u = { x: s, y: c },
                  d = new z(this.canvasContext),
                  p = 0;
                p < n / 2;
                p++
              ) {
                var g = new R({
                    initialPosition: l,
                    confettiRadius: t,
                    confettiColors: r,
                    confettiNumber: n,
                    emojis: i,
                    emojiSize: a,
                    canvasWidth: s,
                    rotationAngle: _(),
                    initialFlightAngle: m(),
                  }),
                  y = new R({
                    initialPosition: u,
                    confettiRadius: t,
                    confettiColors: r,
                    confettiNumber: n,
                    emojis: i,
                    emojiSize: a,
                    canvasWidth: s,
                    rotationAngle: v(),
                    initialFlightAngle: h(),
                  });
                d.addShapes(y, g);
              }
              return (
                this.activeConfettiBatches.push(d),
                this.queueAnimationFrameIfNeeded(),
                d.getBatchCompletePromise()
              );
            },
          },
          {
            key: `clearCanvas`,
            value: function () {
              this.activeConfettiBatches = [];
            },
          },
          {
            key: `destroyCanvas`,
            value: function () {
              this.canvas.remove();
            },
          },
        ]);
      })()));
  }))();
}
function H({ emojis: e = U } = {}) {
  G?.();
  let t = document.documentElement.dataset.reducedMotion;
  if (
    t == null
      ? window.matchMedia(`(prefers-reduced-motion: reduce)`).matches
      : t === `true`
  )
    return { fired: !1, reason: `reduced-motion` };
  if (document.visibilityState !== `visible`)
    return { fired: !1, reason: `window-not-visible` };
  let n = document.createElement(`canvas`);
  if (n.getContext(`2d`) == null)
    return { fired: !1, reason: `canvas-unavailable` };
  ((n.className = `pointer-events-none fixed inset-0 z-(--max-app-overlay-z-index) size-full`),
    n.setAttribute(`aria-hidden`, `true`),
    (n.inert = !0),
    document.body.append(n));
  let r = new B({ canvas: n }),
    i = window.setTimeout(a, 3500);
  function a() {
    ((G = void 0), window.clearTimeout(i), r.clearCanvas(), r.destroyCanvas());
  }
  return (
    (G = a),
    r.addConfetti({
      confettiNumber: 200,
      confettiRadius: 6,
      confettiColors: W,
    }),
    e.length > 0 &&
      r.addConfetti({
        confettiNumber: 50,
        emojis: e,
        emojiSize: 72 * window.devicePixelRatio,
      }),
    { fired: !0 }
  );
}
var U, W, G;
function K() {
  return (K = e(() => {
    (V(),
      (U = [`🦄`, `✨`, `🎉`, `🚀`]),
      (W = [
        `#FF1E56`,
        `#FF8230`,
        `#FFCF32`,
        `#37D672`,
        `#28BCD9`,
        `#4885F7`,
        `#A95DEC`,
        `#F65AAA`,
      ]));
  }))();
}
K();
export { H as fireConfettiCannon };
//# sourceMappingURL=cannon-83a86e614bd8.js.map
