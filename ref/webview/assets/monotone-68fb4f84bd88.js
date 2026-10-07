import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return e < 0 ? -1 : 1;
}
function n(e, n, r) {
  var i = e._x1 - e._x0,
    a = n - e._x1,
    o = (e._y1 - e._y0) / (i || (a < 0 && -0)),
    s = (r - e._y1) / (a || (i < 0 && -0)),
    c = (o * a + s * i) / (i + a);
  return (
    (t(o) + t(s)) * Math.min(Math.abs(o), Math.abs(s), 0.5 * Math.abs(c)) || 0
  );
}
function r(e, t) {
  var n = e._x1 - e._x0;
  return n ? ((3 * (e._y1 - e._y0)) / n - t) / 2 : t;
}
function i(e, t, n) {
  var r = e._x0,
    i = e._y0,
    a = e._x1,
    o = e._y1,
    s = (a - r) / 3;
  e._context.bezierCurveTo(r + s, i + s * t, a - s, o - s * n, a, o);
}
function a(e) {
  this._context = e;
}
function o(e) {
  this._context = new s(e);
}
function s(e) {
  this._context = e;
}
function c(e) {
  return new a(e);
}
function l(e) {
  return new o(e);
}
function u() {
  return (u = e(() => {
    ((a.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = NaN;
      },
      lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN),
          (this._point = 0));
      },
      lineEnd: function () {
        switch (this._point) {
          case 2:
            this._context.lineTo(this._x1, this._y1);
            break;
          case 3:
            i(this, this._t0, r(this, this._t0));
        }
        ((this._line || (this._line !== 0 && this._point === 1)) &&
          this._context.closePath(),
          (this._line = 1 - this._line));
      },
      point: function (e, t) {
        var a = NaN;
        if (((e = +e), (t = +t), e !== this._x1 || t !== this._y1)) {
          switch (this._point) {
            case 0:
              ((this._point = 1),
                this._line
                  ? this._context.lineTo(e, t)
                  : this._context.moveTo(e, t));
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              ((this._point = 3), i(this, r(this, (a = n(this, e, t))), a));
              break;
            default:
              i(this, this._t0, (a = n(this, e, t)));
          }
          ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t),
            (this._t0 = a));
        }
      },
    }),
      ((o.prototype = Object.create(a.prototype)).point = function (e, t) {
        a.prototype.point.call(this, t, e);
      }),
      (s.prototype = {
        moveTo: function (e, t) {
          this._context.moveTo(t, e);
        },
        closePath: function () {
          this._context.closePath();
        },
        lineTo: function (e, t) {
          this._context.lineTo(t, e);
        },
        bezierCurveTo: function (e, t, n, r, i, a) {
          this._context.bezierCurveTo(t, e, r, n, a, i);
        },
      }));
  }))();
}
export { c as n, l as r, u as t };
//# sourceMappingURL=monotone-68fb4f84bd88.js.map
