import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t = e((e, t) => {
  (function (e, n, r, i) {
    var a = [``, `webkit`, `Moz`, `MS`, `ms`, `o`],
      o = n.createElement(`div`),
      s = `function`,
      c = Math.round,
      l = Math.abs,
      u = Date.now;
    function d(e, t, n) {
      return setTimeout(re(e, n), t);
    }
    function f(e, t, n) {
      return Array.isArray(e) ? (p(e, n[t], n), !0) : !1;
    }
    function p(e, t, n) {
      var r;
      if (e) {
        if (e.forEach) e.forEach(t, n);
        else if (e.length !== i)
          for (r = 0; r < e.length; ) (t.call(n, e[r], r, e), r++);
        else for (r in e) e.hasOwnProperty(r) && t.call(n, e[r], r, e);
      }
    }
    function ee(t, n, r) {
      var i =
        `DEPRECATED METHOD: ` +
        n +
        `
` +
        r +
        ` AT 
`;
      return function () {
        var n = Error(`get-stack-trace`),
          r =
            n && n.stack
              ? n.stack
                  .replace(/^[^\(]+?[\n$]/gm, ``)
                  .replace(/^\s+at\s+/gm, ``)
                  .replace(/^Object.<anonymous>\s*\(/gm, `{anonymous}()@`)
              : `Unknown Stack Trace`,
          a = e.console && (e.console.warn || e.console.log);
        return (a && a.call(e.console, i, r), t.apply(this, arguments));
      };
    }
    var m =
        typeof Object.assign == `function`
          ? Object.assign
          : function (e) {
              if (e === i || e === null)
                throw TypeError(`Cannot convert undefined or null to object`);
              for (var t = Object(e), n = 1; n < arguments.length; n++) {
                var r = arguments[n];
                if (r !== i && r !== null)
                  for (var a in r) r.hasOwnProperty(a) && (t[a] = r[a]);
              }
              return t;
            },
      te = ee(
        function (e, t, n) {
          for (var r = Object.keys(t), a = 0; a < r.length; )
            ((!n || (n && e[r[a]] === i)) && (e[r[a]] = t[r[a]]), a++);
          return e;
        },
        `extend`,
        "Use `assign`.",
      ),
      ne = ee(
        function (e, t) {
          return te(e, t, !0);
        },
        `merge`,
        "Use `assign`.",
      );
    function h(e, t, n) {
      var r = t.prototype,
        i = (e.prototype = Object.create(r));
      ((i.constructor = e), (i._super = r), n && m(i, n));
    }
    function re(e, t) {
      return function () {
        return e.apply(t, arguments);
      };
    }
    function ie(e, t) {
      return typeof e == s ? e.apply((t && t[0]) || i, t) : e;
    }
    function ae(e, t) {
      return e === i ? t : e;
    }
    function g(e, t, n) {
      p(se(t), function (t) {
        e.addEventListener(t, n, !1);
      });
    }
    function _(e, t, n) {
      p(se(t), function (t) {
        e.removeEventListener(t, n, !1);
      });
    }
    function oe(e, t) {
      for (; e; ) {
        if (e == t) return !0;
        e = e.parentNode;
      }
      return !1;
    }
    function v(e, t) {
      return e.indexOf(t) > -1;
    }
    function se(e) {
      return e.trim().split(/\s+/g);
    }
    function y(e, t, n) {
      if (e.indexOf && !n) return e.indexOf(t);
      for (var r = 0; r < e.length; ) {
        if ((n && e[r][n] == t) || (!n && e[r] === t)) return r;
        r++;
      }
      return -1;
    }
    function b(e) {
      return Array.prototype.slice.call(e, 0);
    }
    function ce(e, t, n) {
      for (var r = [], i = [], a = 0; a < e.length; ) {
        var o = t ? e[a][t] : e[a];
        (y(i, o) < 0 && r.push(e[a]), (i[a] = o), a++);
      }
      return (
        n &&
          (r = t
            ? r.sort(function (e, n) {
                return e[t] > n[t];
              })
            : r.sort()),
        r
      );
    }
    function le(e, t) {
      for (
        var n, r, o = t[0].toUpperCase() + t.slice(1), s = 0;
        s < a.length;

      ) {
        if (((n = a[s]), (r = n ? n + o : t), r in e)) return r;
        s++;
      }
      return i;
    }
    var ue = 1;
    function de() {
      return ue++;
    }
    function fe(t) {
      var n = t.ownerDocument || t;
      return n.defaultView || n.parentWindow || e;
    }
    var pe = /mobile|tablet|ip(ad|hone|od)|android/i,
      me = `ontouchstart` in e,
      he = le(e, `PointerEvent`) !== i,
      ge = me && pe.test(navigator.userAgent),
      x = `touch`,
      _e = `pen`,
      ve = `mouse`,
      ye = `kinect`,
      be = 25,
      S = 1,
      C = 2,
      w = 4,
      T = 8,
      E = 1,
      D = 2,
      O = 4,
      k = 8,
      A = 16,
      j = D | O,
      M = k | A,
      xe = j | M,
      Se = [`x`, `y`],
      N = [`clientX`, `clientY`];
    function P(e, t) {
      var n = this;
      ((this.manager = e),
        (this.callback = t),
        (this.element = e.element),
        (this.target = e.options.inputTarget),
        (this.domHandler = function (t) {
          ie(e.options.enable, [e]) && n.handler(t);
        }),
        this.init());
    }
    P.prototype = {
      handler: function () {},
      init: function () {
        (this.evEl && g(this.element, this.evEl, this.domHandler),
          this.evTarget && g(this.target, this.evTarget, this.domHandler),
          this.evWin && g(fe(this.element), this.evWin, this.domHandler));
      },
      destroy: function () {
        (this.evEl && _(this.element, this.evEl, this.domHandler),
          this.evTarget && _(this.target, this.evTarget, this.domHandler),
          this.evWin && _(fe(this.element), this.evWin, this.domHandler));
      },
    };
    function Ce(e) {
      return new (e.options.inputClass || (he ? He : ge ? L : me ? $e : I))(
        e,
        we,
      );
    }
    function we(e, t, n) {
      var r = n.pointers.length,
        i = n.changedPointers.length,
        a = t & S && r - i === 0,
        o = t & (w | T) && r - i === 0;
      ((n.isFirst = !!a),
        (n.isFinal = !!o),
        a && (e.session = {}),
        (n.eventType = t),
        Te(e, n),
        e.emit(`hammer.input`, n),
        e.recognize(n),
        (e.session.prevInput = n));
    }
    function Te(e, t) {
      var n = e.session,
        r = t.pointers,
        i = r.length;
      ((n.firstInput ||= Oe(t)),
        i > 1 && !n.firstMultiple
          ? (n.firstMultiple = Oe(t))
          : i === 1 && (n.firstMultiple = !1));
      var a = n.firstInput,
        o = n.firstMultiple,
        s = o ? o.center : a.center,
        c = (t.center = ke(r));
      ((t.timeStamp = u()),
        (t.deltaTime = t.timeStamp - a.timeStamp),
        (t.angle = Me(s, c)),
        (t.distance = F(s, c)),
        Ee(n, t),
        (t.offsetDirection = je(t.deltaX, t.deltaY)));
      var d = Ae(t.deltaTime, t.deltaX, t.deltaY);
      ((t.overallVelocityX = d.x),
        (t.overallVelocityY = d.y),
        (t.overallVelocity = l(d.x) > l(d.y) ? d.x : d.y),
        (t.scale = o ? Pe(o.pointers, r) : 1),
        (t.rotation = o ? Ne(o.pointers, r) : 0),
        (t.maxPointers = n.prevInput
          ? t.pointers.length > n.prevInput.maxPointers
            ? t.pointers.length
            : n.prevInput.maxPointers
          : t.pointers.length),
        De(n, t));
      var f = e.element;
      (oe(t.srcEvent.target, f) && (f = t.srcEvent.target), (t.target = f));
    }
    function Ee(e, t) {
      var n = t.center,
        r = e.offsetDelta || {},
        i = e.prevDelta || {},
        a = e.prevInput || {};
      ((t.eventType === S || a.eventType === w) &&
        ((i = e.prevDelta = { x: a.deltaX || 0, y: a.deltaY || 0 }),
        (r = e.offsetDelta = { x: n.x, y: n.y })),
        (t.deltaX = i.x + (n.x - r.x)),
        (t.deltaY = i.y + (n.y - r.y)));
    }
    function De(e, t) {
      var n = e.lastInterval || t,
        r = t.timeStamp - n.timeStamp,
        a,
        o,
        s,
        c;
      if (t.eventType != T && (r > be || n.velocity === i)) {
        var u = t.deltaX - n.deltaX,
          d = t.deltaY - n.deltaY,
          f = Ae(r, u, d);
        ((o = f.x),
          (s = f.y),
          (a = l(f.x) > l(f.y) ? f.x : f.y),
          (c = je(u, d)),
          (e.lastInterval = t));
      } else
        ((a = n.velocity),
          (o = n.velocityX),
          (s = n.velocityY),
          (c = n.direction));
      ((t.velocity = a),
        (t.velocityX = o),
        (t.velocityY = s),
        (t.direction = c));
    }
    function Oe(e) {
      for (var t = [], n = 0; n < e.pointers.length; )
        ((t[n] = {
          clientX: c(e.pointers[n].clientX),
          clientY: c(e.pointers[n].clientY),
        }),
          n++);
      return {
        timeStamp: u(),
        pointers: t,
        center: ke(t),
        deltaX: e.deltaX,
        deltaY: e.deltaY,
      };
    }
    function ke(e) {
      var t = e.length;
      if (t === 1) return { x: c(e[0].clientX), y: c(e[0].clientY) };
      for (var n = 0, r = 0, i = 0; i < t; )
        ((n += e[i].clientX), (r += e[i].clientY), i++);
      return { x: c(n / t), y: c(r / t) };
    }
    function Ae(e, t, n) {
      return { x: t / e || 0, y: n / e || 0 };
    }
    function je(e, t) {
      return e === t ? E : l(e) >= l(t) ? (e < 0 ? D : O) : t < 0 ? k : A;
    }
    function F(e, t, n) {
      n ||= Se;
      var r = t[n[0]] - e[n[0]],
        i = t[n[1]] - e[n[1]];
      return Math.sqrt(r * r + i * i);
    }
    function Me(e, t, n) {
      n ||= Se;
      var r = t[n[0]] - e[n[0]],
        i = t[n[1]] - e[n[1]];
      return (Math.atan2(i, r) * 180) / Math.PI;
    }
    function Ne(e, t) {
      return Me(t[1], t[0], N) + Me(e[1], e[0], N);
    }
    function Pe(e, t) {
      return F(t[0], t[1], N) / F(e[0], e[1], N);
    }
    var Fe = { mousedown: S, mousemove: C, mouseup: w },
      Ie = `mousedown`,
      Le = `mousemove mouseup`;
    function I() {
      ((this.evEl = Ie),
        (this.evWin = Le),
        (this.pressed = !1),
        P.apply(this, arguments));
    }
    h(I, P, {
      handler: function (e) {
        var t = Fe[e.type];
        (t & S && e.button === 0 && (this.pressed = !0),
          t & C && e.which !== 1 && (t = w),
          this.pressed &&
            (t & w && (this.pressed = !1),
            this.callback(this.manager, t, {
              pointers: [e],
              changedPointers: [e],
              pointerType: ve,
              srcEvent: e,
            })));
      },
    });
    var Re = {
        pointerdown: S,
        pointermove: C,
        pointerup: w,
        pointercancel: T,
        pointerout: T,
      },
      ze = { 2: x, 3: _e, 4: ve, 5: ye },
      Be = `pointerdown`,
      Ve = `pointermove pointerup pointercancel`;
    e.MSPointerEvent &&
      !e.PointerEvent &&
      ((Be = `MSPointerDown`),
      (Ve = `MSPointerMove MSPointerUp MSPointerCancel`));
    function He() {
      ((this.evEl = Be),
        (this.evWin = Ve),
        P.apply(this, arguments),
        (this.store = this.manager.session.pointerEvents = []));
    }
    h(He, P, {
      handler: function (e) {
        var t = this.store,
          n = !1,
          r = Re[e.type.toLowerCase().replace(`ms`, ``)],
          i = ze[e.pointerType] || e.pointerType,
          a = i == x,
          o = y(t, e.pointerId, `pointerId`);
        (r & S && (e.button === 0 || a)
          ? o < 0 && (t.push(e), (o = t.length - 1))
          : r & (w | T) && (n = !0),
          !(o < 0) &&
            ((t[o] = e),
            this.callback(this.manager, r, {
              pointers: t,
              changedPointers: [e],
              pointerType: i,
              srcEvent: e,
            }),
            n && t.splice(o, 1)));
      },
    });
    var Ue = { touchstart: S, touchmove: C, touchend: w, touchcancel: T },
      We = `touchstart`,
      Ge = `touchstart touchmove touchend touchcancel`;
    function Ke() {
      ((this.evTarget = We),
        (this.evWin = Ge),
        (this.started = !1),
        P.apply(this, arguments));
    }
    h(Ke, P, {
      handler: function (e) {
        var t = Ue[e.type];
        if ((t === S && (this.started = !0), this.started)) {
          var n = qe.call(this, e, t);
          (t & (w | T) &&
            n[0].length - n[1].length === 0 &&
            (this.started = !1),
            this.callback(this.manager, t, {
              pointers: n[0],
              changedPointers: n[1],
              pointerType: x,
              srcEvent: e,
            }));
        }
      },
    });
    function qe(e, t) {
      var n = b(e.touches),
        r = b(e.changedTouches);
      return (t & (w | T) && (n = ce(n.concat(r), `identifier`, !0)), [n, r]);
    }
    var Je = { touchstart: S, touchmove: C, touchend: w, touchcancel: T },
      Ye = `touchstart touchmove touchend touchcancel`;
    function L() {
      ((this.evTarget = Ye), (this.targetIds = {}), P.apply(this, arguments));
    }
    h(L, P, {
      handler: function (e) {
        var t = Je[e.type],
          n = Xe.call(this, e, t);
        n &&
          this.callback(this.manager, t, {
            pointers: n[0],
            changedPointers: n[1],
            pointerType: x,
            srcEvent: e,
          });
      },
    });
    function Xe(e, t) {
      var n = b(e.touches),
        r = this.targetIds;
      if (t & (S | C) && n.length === 1)
        return ((r[n[0].identifier] = !0), [n, n]);
      var i,
        a,
        o = b(e.changedTouches),
        s = [],
        c = this.target;
      if (
        ((a = n.filter(function (e) {
          return oe(e.target, c);
        })),
        t === S)
      )
        for (i = 0; i < a.length; ) ((r[a[i].identifier] = !0), i++);
      for (i = 0; i < o.length; )
        (r[o[i].identifier] && s.push(o[i]),
          t & (w | T) && delete r[o[i].identifier],
          i++);
      if (s.length) return [ce(a.concat(s), `identifier`, !0), s];
    }
    var Ze = 2500,
      Qe = 25;
    function $e() {
      P.apply(this, arguments);
      var e = re(this.handler, this);
      ((this.touch = new L(this.manager, e)),
        (this.mouse = new I(this.manager, e)),
        (this.primaryTouch = null),
        (this.lastTouches = []));
    }
    h($e, P, {
      handler: function (e, t, n) {
        var r = n.pointerType == x,
          i = n.pointerType == ve;
        if (
          !(i && n.sourceCapabilities && n.sourceCapabilities.firesTouchEvents)
        ) {
          if (r) et.call(this, t, n);
          else if (i && nt.call(this, n)) return;
          this.callback(e, t, n);
        }
      },
      destroy: function () {
        (this.touch.destroy(), this.mouse.destroy());
      },
    });
    function et(e, t) {
      e & S
        ? ((this.primaryTouch = t.changedPointers[0].identifier),
          tt.call(this, t))
        : e & (w | T) && tt.call(this, t);
    }
    function tt(e) {
      var t = e.changedPointers[0];
      if (t.identifier === this.primaryTouch) {
        var n = { x: t.clientX, y: t.clientY };
        this.lastTouches.push(n);
        var r = this.lastTouches;
        setTimeout(function () {
          var e = r.indexOf(n);
          e > -1 && r.splice(e, 1);
        }, Ze);
      }
    }
    function nt(e) {
      for (
        var t = e.srcEvent.clientX, n = e.srcEvent.clientY, r = 0;
        r < this.lastTouches.length;
        r++
      ) {
        var i = this.lastTouches[r],
          a = Math.abs(t - i.x),
          o = Math.abs(n - i.y);
        if (a <= Qe && o <= Qe) return !0;
      }
      return !1;
    }
    var rt = le(o.style, `touchAction`),
      it = rt !== i,
      at = `compute`,
      ot = `auto`,
      st = `manipulation`,
      R = `none`,
      z = `pan-x`,
      B = `pan-y`,
      V = ut();
    function ct(e, t) {
      ((this.manager = e), this.set(t));
    }
    ct.prototype = {
      set: function (e) {
        (e == at && (e = this.compute()),
          it &&
            this.manager.element.style &&
            V[e] &&
            (this.manager.element.style[rt] = e),
          (this.actions = e.toLowerCase().trim()));
      },
      update: function () {
        this.set(this.manager.options.touchAction);
      },
      compute: function () {
        var e = [];
        return (
          p(this.manager.recognizers, function (t) {
            ie(t.options.enable, [t]) && (e = e.concat(t.getTouchAction()));
          }),
          lt(e.join(` `))
        );
      },
      preventDefaults: function (e) {
        var t = e.srcEvent,
          n = e.offsetDirection;
        if (this.manager.session.prevented) {
          t.preventDefault();
          return;
        }
        var r = this.actions,
          i = v(r, R) && !V[R],
          a = v(r, B) && !V[B],
          o = v(r, z) && !V[z];
        if (i) {
          var s = e.pointers.length === 1,
            c = e.distance < 2,
            l = e.deltaTime < 250;
          if (s && c && l) return;
        }
        if (!(o && a) && (i || (a && n & j) || (o && n & M)))
          return this.preventSrc(t);
      },
      preventSrc: function (e) {
        ((this.manager.session.prevented = !0), e.preventDefault());
      },
    };
    function lt(e) {
      if (v(e, R)) return R;
      var t = v(e, z),
        n = v(e, B);
      return t && n ? R : t || n ? (t ? z : B) : v(e, st) ? st : ot;
    }
    function ut() {
      if (!it) return !1;
      var t = {},
        n = e.CSS && e.CSS.supports;
      return (
        [
          `auto`,
          `manipulation`,
          `pan-y`,
          `pan-x`,
          `pan-x pan-y`,
          `none`,
        ].forEach(function (r) {
          t[r] = !n || e.CSS.supports(`touch-action`, r);
        }),
        t
      );
    }
    var H = 1,
      U = 2,
      W = 4,
      G = 8,
      K = G,
      q = 16,
      J = 32;
    function Y(e) {
      ((this.options = m({}, this.defaults, e || {})),
        (this.id = de()),
        (this.manager = null),
        (this.options.enable = ae(this.options.enable, !0)),
        (this.state = H),
        (this.simultaneous = {}),
        (this.requireFail = []));
    }
    Y.prototype = {
      defaults: {},
      set: function (e) {
        return (
          m(this.options, e),
          this.manager && this.manager.touchAction.update(),
          this
        );
      },
      recognizeWith: function (e) {
        if (f(e, `recognizeWith`, this)) return this;
        var t = this.simultaneous;
        return (
          (e = X(e, this)),
          t[e.id] || ((t[e.id] = e), e.recognizeWith(this)),
          this
        );
      },
      dropRecognizeWith: function (e) {
        return f(e, `dropRecognizeWith`, this)
          ? this
          : ((e = X(e, this)), delete this.simultaneous[e.id], this);
      },
      requireFailure: function (e) {
        if (f(e, `requireFailure`, this)) return this;
        var t = this.requireFail;
        return (
          (e = X(e, this)),
          y(t, e) === -1 && (t.push(e), e.requireFailure(this)),
          this
        );
      },
      dropRequireFailure: function (e) {
        if (f(e, `dropRequireFailure`, this)) return this;
        e = X(e, this);
        var t = y(this.requireFail, e);
        return (t > -1 && this.requireFail.splice(t, 1), this);
      },
      hasRequireFailures: function () {
        return this.requireFail.length > 0;
      },
      canRecognizeWith: function (e) {
        return !!this.simultaneous[e.id];
      },
      emit: function (e) {
        var t = this,
          n = this.state;
        function r(n) {
          t.manager.emit(n, e);
        }
        (n < G && r(t.options.event + dt(n)),
          r(t.options.event),
          e.additionalEvent && r(e.additionalEvent),
          n >= G && r(t.options.event + dt(n)));
      },
      tryEmit: function (e) {
        if (this.canEmit()) return this.emit(e);
        this.state = J;
      },
      canEmit: function () {
        for (var e = 0; e < this.requireFail.length; ) {
          if (!(this.requireFail[e].state & (J | H))) return !1;
          e++;
        }
        return !0;
      },
      recognize: function (e) {
        var t = m({}, e);
        if (!ie(this.options.enable, [this, t])) {
          (this.reset(), (this.state = J));
          return;
        }
        (this.state & (K | q | J) && (this.state = H),
          (this.state = this.process(t)),
          this.state & (U | W | G | q) && this.tryEmit(t));
      },
      process: function (e) {},
      getTouchAction: function () {},
      reset: function () {},
    };
    function dt(e) {
      return e & q
        ? `cancel`
        : e & G
          ? `end`
          : e & W
            ? `move`
            : e & U
              ? `start`
              : ``;
    }
    function ft(e) {
      return e == A
        ? `down`
        : e == k
          ? `up`
          : e == D
            ? `left`
            : e == O
              ? `right`
              : ``;
    }
    function X(e, t) {
      var n = t.manager;
      return n ? n.get(e) : e;
    }
    function Z() {
      Y.apply(this, arguments);
    }
    h(Z, Y, {
      defaults: { pointers: 1 },
      attrTest: function (e) {
        var t = this.options.pointers;
        return t === 0 || e.pointers.length === t;
      },
      process: function (e) {
        var t = this.state,
          n = e.eventType,
          r = t & (U | W),
          i = this.attrTest(e);
        return r && (n & T || !i)
          ? t | q
          : r || i
            ? n & w
              ? t | G
              : t & U
                ? t | W
                : U
            : J;
      },
    });
    function Q() {
      (Z.apply(this, arguments), (this.pX = null), (this.pY = null));
    }
    h(Q, Z, {
      defaults: { event: `pan`, threshold: 10, pointers: 1, direction: xe },
      getTouchAction: function () {
        var e = this.options.direction,
          t = [];
        return (e & j && t.push(B), e & M && t.push(z), t);
      },
      directionTest: function (e) {
        var t = this.options,
          n = !0,
          r = e.distance,
          i = e.direction,
          a = e.deltaX,
          o = e.deltaY;
        return (
          i & t.direction ||
            (t.direction & j
              ? ((i = a === 0 ? E : a < 0 ? D : O),
                (n = a != this.pX),
                (r = Math.abs(e.deltaX)))
              : ((i = o === 0 ? E : o < 0 ? k : A),
                (n = o != this.pY),
                (r = Math.abs(e.deltaY)))),
          (e.direction = i),
          n && r > t.threshold && i & t.direction
        );
      },
      attrTest: function (e) {
        return (
          Z.prototype.attrTest.call(this, e) &&
          (this.state & U || (!(this.state & U) && this.directionTest(e)))
        );
      },
      emit: function (e) {
        ((this.pX = e.deltaX), (this.pY = e.deltaY));
        var t = ft(e.direction);
        (t && (e.additionalEvent = this.options.event + t),
          this._super.emit.call(this, e));
      },
    });
    function pt() {
      Z.apply(this, arguments);
    }
    h(pt, Z, {
      defaults: { event: `pinch`, threshold: 0, pointers: 2 },
      getTouchAction: function () {
        return [R];
      },
      attrTest: function (e) {
        return (
          this._super.attrTest.call(this, e) &&
          (Math.abs(e.scale - 1) > this.options.threshold || this.state & U)
        );
      },
      emit: function (e) {
        if (e.scale !== 1) {
          var t = e.scale < 1 ? `in` : `out`;
          e.additionalEvent = this.options.event + t;
        }
        this._super.emit.call(this, e);
      },
    });
    function mt() {
      (Y.apply(this, arguments), (this._timer = null), (this._input = null));
    }
    h(mt, Y, {
      defaults: { event: `press`, pointers: 1, time: 251, threshold: 9 },
      getTouchAction: function () {
        return [ot];
      },
      process: function (e) {
        var t = this.options,
          n = e.pointers.length === t.pointers,
          r = e.distance < t.threshold,
          i = e.deltaTime > t.time;
        if (((this._input = e), !r || !n || (e.eventType & (w | T) && !i)))
          this.reset();
        else if (e.eventType & S)
          (this.reset(),
            (this._timer = d(
              function () {
                ((this.state = K), this.tryEmit());
              },
              t.time,
              this,
            )));
        else if (e.eventType & w) return K;
        return J;
      },
      reset: function () {
        clearTimeout(this._timer);
      },
      emit: function (e) {
        this.state === K &&
          (e && e.eventType & w
            ? this.manager.emit(this.options.event + `up`, e)
            : ((this._input.timeStamp = u()),
              this.manager.emit(this.options.event, this._input)));
      },
    });
    function ht() {
      Z.apply(this, arguments);
    }
    h(ht, Z, {
      defaults: { event: `rotate`, threshold: 0, pointers: 2 },
      getTouchAction: function () {
        return [R];
      },
      attrTest: function (e) {
        return (
          this._super.attrTest.call(this, e) &&
          (Math.abs(e.rotation) > this.options.threshold || this.state & U)
        );
      },
    });
    function gt() {
      Z.apply(this, arguments);
    }
    h(gt, Z, {
      defaults: {
        event: `swipe`,
        threshold: 10,
        velocity: 0.3,
        direction: j | M,
        pointers: 1,
      },
      getTouchAction: function () {
        return Q.prototype.getTouchAction.call(this);
      },
      attrTest: function (e) {
        var t = this.options.direction,
          n;
        return (
          t & (j | M)
            ? (n = e.overallVelocity)
            : t & j
              ? (n = e.overallVelocityX)
              : t & M && (n = e.overallVelocityY),
          this._super.attrTest.call(this, e) &&
            t & e.offsetDirection &&
            e.distance > this.options.threshold &&
            e.maxPointers == this.options.pointers &&
            l(n) > this.options.velocity &&
            e.eventType & w
        );
      },
      emit: function (e) {
        var t = ft(e.offsetDirection);
        (t && this.manager.emit(this.options.event + t, e),
          this.manager.emit(this.options.event, e));
      },
    });
    function _t() {
      (Y.apply(this, arguments),
        (this.pTime = !1),
        (this.pCenter = !1),
        (this._timer = null),
        (this._input = null),
        (this.count = 0));
    }
    h(_t, Y, {
      defaults: {
        event: `tap`,
        pointers: 1,
        taps: 1,
        interval: 300,
        time: 250,
        threshold: 9,
        posThreshold: 10,
      },
      getTouchAction: function () {
        return [st];
      },
      process: function (e) {
        var t = this.options,
          n = e.pointers.length === t.pointers,
          r = e.distance < t.threshold,
          i = e.deltaTime < t.time;
        if ((this.reset(), e.eventType & S && this.count === 0))
          return this.failTimeout();
        if (r && i && n) {
          if (e.eventType != w) return this.failTimeout();
          var a = !this.pTime || e.timeStamp - this.pTime < t.interval,
            o = !this.pCenter || F(this.pCenter, e.center) < t.posThreshold;
          if (
            ((this.pTime = e.timeStamp),
            (this.pCenter = e.center),
            !o || !a ? (this.count = 1) : (this.count += 1),
            (this._input = e),
            this.count % t.taps === 0)
          )
            return this.hasRequireFailures()
              ? ((this._timer = d(
                  function () {
                    ((this.state = K), this.tryEmit());
                  },
                  t.interval,
                  this,
                )),
                U)
              : K;
        }
        return J;
      },
      failTimeout: function () {
        return (
          (this._timer = d(
            function () {
              this.state = J;
            },
            this.options.interval,
            this,
          )),
          J
        );
      },
      reset: function () {
        clearTimeout(this._timer);
      },
      emit: function () {
        this.state == K &&
          ((this._input.tapCount = this.count),
          this.manager.emit(this.options.event, this._input));
      },
    });
    function $(e, t) {
      return (
        (t ||= {}),
        (t.recognizers = ae(t.recognizers, $.defaults.preset)),
        new bt(e, t)
      );
    }
    (($.VERSION = `2.0.7`),
      ($.defaults = {
        domEvents: !1,
        touchAction: at,
        enable: !0,
        inputTarget: null,
        inputClass: null,
        preset: [
          [ht, { enable: !1 }],
          [pt, { enable: !1 }, [`rotate`]],
          [gt, { direction: j }],
          [Q, { direction: j }, [`swipe`]],
          [_t],
          [_t, { event: `doubletap`, taps: 2 }, [`tap`]],
          [mt],
        ],
        cssProps: {
          userSelect: `none`,
          touchSelect: `none`,
          touchCallout: `none`,
          contentZooming: `none`,
          userDrag: `none`,
          tapHighlightColor: `rgba(0,0,0,0)`,
        },
      }));
    var vt = 1,
      yt = 2;
    function bt(e, t) {
      ((this.options = m({}, $.defaults, t || {})),
        (this.options.inputTarget = this.options.inputTarget || e),
        (this.handlers = {}),
        (this.session = {}),
        (this.recognizers = []),
        (this.oldCssProps = {}),
        (this.element = e),
        (this.input = Ce(this)),
        (this.touchAction = new ct(this, this.options.touchAction)),
        xt(this, !0),
        p(
          this.options.recognizers,
          function (e) {
            var t = this.add(new e[0](e[1]));
            (e[2] && t.recognizeWith(e[2]), e[3] && t.requireFailure(e[3]));
          },
          this,
        ));
    }
    bt.prototype = {
      set: function (e) {
        return (
          m(this.options, e),
          e.touchAction && this.touchAction.update(),
          e.inputTarget &&
            (this.input.destroy(),
            (this.input.target = e.inputTarget),
            this.input.init()),
          this
        );
      },
      stop: function (e) {
        this.session.stopped = e ? yt : vt;
      },
      recognize: function (e) {
        var t = this.session;
        if (!t.stopped) {
          this.touchAction.preventDefaults(e);
          var n,
            r = this.recognizers,
            i = t.curRecognizer;
          (!i || (i && i.state & K)) && (i = t.curRecognizer = null);
          for (var a = 0; a < r.length; )
            ((n = r[a]),
              t.stopped !== yt && (!i || n == i || n.canRecognizeWith(i))
                ? n.recognize(e)
                : n.reset(),
              !i && n.state & (U | W | G) && (i = t.curRecognizer = n),
              a++);
        }
      },
      get: function (e) {
        if (e instanceof Y) return e;
        for (var t = this.recognizers, n = 0; n < t.length; n++)
          if (t[n].options.event == e) return t[n];
        return null;
      },
      add: function (e) {
        if (f(e, `add`, this)) return this;
        var t = this.get(e.options.event);
        return (
          t && this.remove(t),
          this.recognizers.push(e),
          (e.manager = this),
          this.touchAction.update(),
          e
        );
      },
      remove: function (e) {
        if (f(e, `remove`, this)) return this;
        if (((e = this.get(e)), e)) {
          var t = this.recognizers,
            n = y(t, e);
          n !== -1 && (t.splice(n, 1), this.touchAction.update());
        }
        return this;
      },
      on: function (e, t) {
        if (e !== i && t !== i) {
          var n = this.handlers;
          return (
            p(se(e), function (e) {
              ((n[e] = n[e] || []), n[e].push(t));
            }),
            this
          );
        }
      },
      off: function (e, t) {
        if (e !== i) {
          var n = this.handlers;
          return (
            p(se(e), function (e) {
              t ? n[e] && n[e].splice(y(n[e], t), 1) : delete n[e];
            }),
            this
          );
        }
      },
      emit: function (e, t) {
        this.options.domEvents && St(e, t);
        var n = this.handlers[e] && this.handlers[e].slice();
        if (n && n.length) {
          ((t.type = e),
            (t.preventDefault = function () {
              t.srcEvent.preventDefault();
            }));
          for (var r = 0; r < n.length; ) (n[r](t), r++);
        }
      },
      destroy: function () {
        (this.element && xt(this, !1),
          (this.handlers = {}),
          (this.session = {}),
          this.input.destroy(),
          (this.element = null));
      },
    };
    function xt(e, t) {
      var n = e.element;
      if (n.style) {
        var r;
        (p(e.options.cssProps, function (i, a) {
          ((r = le(n.style, a)),
            t
              ? ((e.oldCssProps[r] = n.style[r]), (n.style[r] = i))
              : (n.style[r] = e.oldCssProps[r] || ``));
        }),
          t || (e.oldCssProps = {}));
      }
    }
    function St(e, t) {
      var r = n.createEvent(`Event`);
      (r.initEvent(e, !0, !0), (r.gesture = t), t.target.dispatchEvent(r));
    }
    m($, {
      INPUT_START: S,
      INPUT_MOVE: C,
      INPUT_END: w,
      INPUT_CANCEL: T,
      STATE_POSSIBLE: H,
      STATE_BEGAN: U,
      STATE_CHANGED: W,
      STATE_ENDED: G,
      STATE_RECOGNIZED: K,
      STATE_CANCELLED: q,
      STATE_FAILED: J,
      DIRECTION_NONE: E,
      DIRECTION_LEFT: D,
      DIRECTION_RIGHT: O,
      DIRECTION_UP: k,
      DIRECTION_DOWN: A,
      DIRECTION_HORIZONTAL: j,
      DIRECTION_VERTICAL: M,
      DIRECTION_ALL: xe,
      Manager: bt,
      Input: P,
      TouchAction: ct,
      TouchInput: L,
      MouseInput: I,
      PointerEventInput: He,
      TouchMouseInput: $e,
      SingleTouchInput: Ke,
      Recognizer: Y,
      AttrRecognizer: Z,
      Tap: _t,
      Pan: Q,
      Swipe: gt,
      Pinch: pt,
      Rotate: ht,
      Press: mt,
      on: g,
      off: _,
      each: p,
      merge: ne,
      extend: te,
      assign: m,
      inherit: h,
      bindFn: re,
      prefixed: le,
    });
    var Ct = e === void 0 ? (typeof self < `u` ? self : {}) : e;
    ((Ct.Hammer = $),
      typeof define == `function` && define.amd
        ? define(function () {
            return $;
          })
        : t !== void 0 && t.exports
          ? (t.exports = $)
          : (e[r] = $));
  })(window, document, `Hammer`);
});
export { t };
//# sourceMappingURL=hammer-af276e28ba3d.js.map
