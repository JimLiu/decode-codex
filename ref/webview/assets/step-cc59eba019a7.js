import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return new r(e, !0);
}
function n(e) {
  return new r(e, !1);
}
var r;
function i() {
  return (i = e(() => {
    r = class {
      constructor(e, t) {
        ((this._context = e), (this._x = t));
      }
      areaStart() {
        this._line = 0;
      }
      areaEnd() {
        this._line = NaN;
      }
      lineStart() {
        this._point = 0;
      }
      lineEnd() {
        ((this._line || (this._line !== 0 && this._point === 1)) &&
          this._context.closePath(),
          (this._line = 1 - this._line));
      }
      point(e, t) {
        switch (((e = +e), (t = +t), this._point)) {
          case 0:
            ((this._point = 1),
              this._line
                ? this._context.lineTo(e, t)
                : this._context.moveTo(e, t));
            break;
          case 1:
            this._point = 2;
          default:
            this._x
              ? this._context.bezierCurveTo(
                  (this._x0 = (this._x0 + e) / 2),
                  this._y0,
                  this._x0,
                  t,
                  e,
                  t,
                )
              : this._context.bezierCurveTo(
                  this._x0,
                  (this._y0 = (this._y0 + t) / 2),
                  e,
                  this._y0,
                  e,
                  t,
                );
        }
        ((this._x0 = e), (this._y0 = t));
      }
    };
  }))();
}
function a() {}
function o() {
  return (o = e(() => {}))();
}
function s(e, t, n) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + n) / 6,
  );
}
function c(e) {
  this._context = e;
}
function l(e) {
  return new c(e);
}
function u() {
  return (u = e(() => {
    c.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = NaN;
      },
      lineStart: function () {
        ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
      },
      lineEnd: function () {
        switch (this._point) {
          case 3:
            s(this, this._x1, this._y1);
          case 2:
            this._context.lineTo(this._x1, this._y1);
        }
        ((this._line || (this._line !== 0 && this._point === 1)) &&
          this._context.closePath(),
          (this._line = 1 - this._line));
      },
      point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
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
            ((this._point = 3),
              this._context.lineTo(
                (5 * this._x0 + this._x1) / 6,
                (5 * this._y0 + this._y1) / 6,
              ));
          default:
            s(this, e, t);
        }
        ((this._x0 = this._x1),
          (this._x1 = e),
          (this._y0 = this._y1),
          (this._y1 = t));
      },
    };
  }))();
}
function d(e) {
  this._context = e;
}
function f(e) {
  return new d(e);
}
function p() {
  return (p = e(() => {
    (u(),
      (d.prototype = {
        areaStart: a,
        areaEnd: a,
        lineStart: function () {
          ((this._x0 =
            this._x1 =
            this._x2 =
            this._x3 =
            this._x4 =
            this._y0 =
            this._y1 =
            this._y2 =
            this._y3 =
            this._y4 =
              NaN),
            (this._point = 0));
        },
        lineEnd: function () {
          switch (this._point) {
            case 1:
              (this._context.moveTo(this._x2, this._y2),
                this._context.closePath());
              break;
            case 2:
              (this._context.moveTo(
                (this._x2 + 2 * this._x3) / 3,
                (this._y2 + 2 * this._y3) / 3,
              ),
                this._context.lineTo(
                  (this._x3 + 2 * this._x2) / 3,
                  (this._y3 + 2 * this._y2) / 3,
                ),
                this._context.closePath());
              break;
            case 3:
              (this.point(this._x2, this._y2),
                this.point(this._x3, this._y3),
                this.point(this._x4, this._y4));
          }
        },
        point: function (e, t) {
          switch (((e = +e), (t = +t), this._point)) {
            case 0:
              ((this._point = 1), (this._x2 = e), (this._y2 = t));
              break;
            case 1:
              ((this._point = 2), (this._x3 = e), (this._y3 = t));
              break;
            case 2:
              ((this._point = 3),
                (this._x4 = e),
                (this._y4 = t),
                this._context.moveTo(
                  (this._x0 + 4 * this._x1 + e) / 6,
                  (this._y0 + 4 * this._y1 + t) / 6,
                ));
              break;
            default:
              s(this, e, t);
          }
          ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t));
        },
      }));
  }))();
}
function m(e) {
  this._context = e;
}
function h(e) {
  return new m(e);
}
function g() {
  return (g = e(() => {
    (u(),
      (m.prototype = {
        areaStart: function () {
          this._line = 0;
        },
        areaEnd: function () {
          this._line = NaN;
        },
        lineStart: function () {
          ((this._x0 = this._x1 = this._y0 = this._y1 = NaN),
            (this._point = 0));
        },
        lineEnd: function () {
          ((this._line || (this._line !== 0 && this._point === 3)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
        },
        point: function (e, t) {
          switch (((e = +e), (t = +t), this._point)) {
            case 0:
              this._point = 1;
              break;
            case 1:
              this._point = 2;
              break;
            case 2:
              this._point = 3;
              var n = (this._x0 + 4 * this._x1 + e) / 6,
                r = (this._y0 + 4 * this._y1 + t) / 6;
              this._line
                ? this._context.lineTo(n, r)
                : this._context.moveTo(n, r);
              break;
            case 3:
              this._point = 4;
            default:
              s(this, e, t);
          }
          ((this._x0 = this._x1),
            (this._x1 = e),
            (this._y0 = this._y1),
            (this._y1 = t));
        },
      }));
  }))();
}
function _(e) {
  this._context = e;
}
function v(e) {
  return new _(e);
}
function y() {
  return (y = e(() => {
    _.prototype = {
      areaStart: a,
      areaEnd: a,
      lineStart: function () {
        this._point = 0;
      },
      lineEnd: function () {
        this._point && this._context.closePath();
      },
      point: function (e, t) {
        ((e = +e),
          (t = +t),
          this._point
            ? this._context.lineTo(e, t)
            : ((this._point = 1), this._context.moveTo(e, t)));
      },
    };
  }))();
}
function b(e) {
  this._context = e;
}
function x(e) {
  var t,
    n = e.length - 1,
    r,
    i = Array(n),
    a = Array(n),
    o = Array(n);
  for (i[0] = 0, a[0] = 2, o[0] = e[0] + 2 * e[1], t = 1; t < n - 1; ++t)
    ((i[t] = 1), (a[t] = 4), (o[t] = 4 * e[t] + 2 * e[t + 1]));
  for (
    i[n - 1] = 2, a[n - 1] = 7, o[n - 1] = 8 * e[n - 1] + e[n], t = 1;
    t < n;
    ++t
  )
    ((r = i[t] / a[t - 1]), (a[t] -= r), (o[t] -= r * o[t - 1]));
  for (i[n - 1] = o[n - 1] / a[n - 1], t = n - 2; t >= 0; --t)
    i[t] = (o[t] - i[t + 1]) / a[t];
  for (a[n - 1] = (e[n] + i[n - 1]) / 2, t = 0; t < n - 1; ++t)
    a[t] = 2 * e[t + 1] - i[t + 1];
  return [i, a];
}
function S(e) {
  return new b(e);
}
function C() {
  return (C = e(() => {
    b.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = NaN;
      },
      lineStart: function () {
        ((this._x = []), (this._y = []));
      },
      lineEnd: function () {
        var e = this._x,
          t = this._y,
          n = e.length;
        if (n) {
          if (
            (this._line
              ? this._context.lineTo(e[0], t[0])
              : this._context.moveTo(e[0], t[0]),
            n === 2)
          )
            this._context.lineTo(e[1], t[1]);
          else
            for (var r = x(e), i = x(t), a = 0, o = 1; o < n; ++a, ++o)
              this._context.bezierCurveTo(
                r[0][a],
                i[0][a],
                r[1][a],
                i[1][a],
                e[o],
                t[o],
              );
        }
        ((this._line || (this._line !== 0 && n === 1)) &&
          this._context.closePath(),
          (this._line = 1 - this._line),
          (this._x = this._y = null));
      },
      point: function (e, t) {
        (this._x.push(+e), this._y.push(+t));
      },
    };
  }))();
}
function w(e, t) {
  ((this._context = e), (this._t = t));
}
function T(e) {
  return new w(e, 0.5);
}
function E(e) {
  return new w(e, 0);
}
function D(e) {
  return new w(e, 1);
}
function O() {
  return (O = e(() => {
    w.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = NaN;
      },
      lineStart: function () {
        ((this._x = this._y = NaN), (this._point = 0));
      },
      lineEnd: function () {
        (0 < this._t &&
          this._t < 1 &&
          this._point === 2 &&
          this._context.lineTo(this._x, this._y),
          (this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
          this._line >= 0 &&
            ((this._t = 1 - this._t), (this._line = 1 - this._line)));
      },
      point: function (e, t) {
        switch (((e = +e), (t = +t), this._point)) {
          case 0:
            ((this._point = 1),
              this._line
                ? this._context.lineTo(e, t)
                : this._context.moveTo(e, t));
            break;
          case 1:
            this._point = 2;
          default:
            if (this._t <= 0)
              (this._context.lineTo(this._x, t), this._context.lineTo(e, t));
            else {
              var n = this._x * (1 - this._t) + e * this._t;
              (this._context.lineTo(n, this._y), this._context.lineTo(n, t));
            }
        }
        ((this._x = e), (this._y = t));
      },
    };
  }))();
}
export {
  a as _,
  C as a,
  i as b,
  v as c,
  f as d,
  p as f,
  o as g,
  u as h,
  T as i,
  h as l,
  l as m,
  D as n,
  S as o,
  c as p,
  E as r,
  y as s,
  O as t,
  g as u,
  t as v,
  n as y,
};
//# sourceMappingURL=step-cc59eba019a7.js.map
