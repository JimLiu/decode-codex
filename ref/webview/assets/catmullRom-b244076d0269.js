import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { c as t } from "./math-de3a0e0db4e2.js";
function n(e, t, n) {
  e._context.bezierCurveTo(
    e._x1 + e._k * (e._x2 - e._x0),
    e._y1 + e._k * (e._y2 - e._y0),
    e._x2 + e._k * (e._x1 - t),
    e._y2 + e._k * (e._y1 - n),
    e._x2,
    e._y2,
  );
}
function r(e, t) {
  ((this._context = e), (this._k = (1 - t) / 6));
}
var i;
function a() {
  return (a = e(() => {
    ((r.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = NaN;
      },
      lineStart: function () {
        ((this._x0 =
          this._x1 =
          this._x2 =
          this._y0 =
          this._y1 =
          this._y2 =
            NaN),
          (this._point = 0));
      },
      lineEnd: function () {
        switch (this._point) {
          case 2:
            this._context.lineTo(this._x2, this._y2);
            break;
          case 3:
            n(this, this._x1, this._y1);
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
            ((this._point = 2), (this._x1 = e), (this._y1 = t));
            break;
          case 2:
            this._point = 3;
          default:
            n(this, e, t);
        }
        ((this._x0 = this._x1),
          (this._x1 = this._x2),
          (this._x2 = e),
          (this._y0 = this._y1),
          (this._y1 = this._y2),
          (this._y2 = t));
      },
    }),
      (i = (function e(t) {
        function n(e) {
          return new r(e, t);
        }
        return (
          (n.tension = function (t) {
            return e(+t);
          }),
          n
        );
      })(0)));
  }))();
}
function o(e, t, n) {
  var r = e._x1,
    i = e._y1,
    a = e._x2,
    o = e._y2;
  if (e._l01_a > 1e-12) {
    var s = 2 * e._l01_2a + 3 * e._l01_a * e._l12_a + e._l12_2a,
      c = 3 * e._l01_a * (e._l01_a + e._l12_a);
    ((r = (r * s - e._x0 * e._l12_2a + e._x2 * e._l01_2a) / c),
      (i = (i * s - e._y0 * e._l12_2a + e._y2 * e._l01_2a) / c));
  }
  if (e._l23_a > 1e-12) {
    var l = 2 * e._l23_2a + 3 * e._l23_a * e._l12_a + e._l12_2a,
      u = 3 * e._l23_a * (e._l23_a + e._l12_a);
    ((a = (a * l + e._x1 * e._l23_2a - t * e._l12_2a) / u),
      (o = (o * l + e._y1 * e._l23_2a - n * e._l12_2a) / u));
  }
  e._context.bezierCurveTo(r, i, a, o, e._x2, e._y2);
}
function s(e, t) {
  ((this._context = e), (this._alpha = t));
}
var c;
function l() {
  return (l = e(() => {
    (t(),
      a(),
      (s.prototype = {
        areaStart: function () {
          this._line = 0;
        },
        areaEnd: function () {
          this._line = NaN;
        },
        lineStart: function () {
          ((this._x0 =
            this._x1 =
            this._x2 =
            this._y0 =
            this._y1 =
            this._y2 =
              NaN),
            (this._l01_a =
              this._l12_a =
              this._l23_a =
              this._l01_2a =
              this._l12_2a =
              this._l23_2a =
              this._point =
                0));
        },
        lineEnd: function () {
          switch (this._point) {
            case 2:
              this._context.lineTo(this._x2, this._y2);
              break;
            case 3:
              this.point(this._x2, this._y2);
          }
          ((this._line || (this._line !== 0 && this._point === 1)) &&
            this._context.closePath(),
            (this._line = 1 - this._line));
        },
        point: function (e, t) {
          if (((e = +e), (t = +t), this._point)) {
            var n = this._x2 - e,
              r = this._y2 - t;
            this._l23_a = Math.sqrt(
              (this._l23_2a = (n * n + r * r) ** +this._alpha),
            );
          }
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
              this._point = 3;
            default:
              o(this, e, t);
          }
          ((this._l01_a = this._l12_a),
            (this._l12_a = this._l23_a),
            (this._l01_2a = this._l12_2a),
            (this._l12_2a = this._l23_2a),
            (this._x0 = this._x1),
            (this._x1 = this._x2),
            (this._x2 = e),
            (this._y0 = this._y1),
            (this._y1 = this._y2),
            (this._y2 = t));
        },
      }),
      (c = (function e(t) {
        function n(e) {
          return t ? new s(e, t) : new r(e, 0);
        }
        return (
          (n.alpha = function (t) {
            return e(+t);
          }),
          n
        );
      })(0.5)));
  }))();
}
export { a, i, l as n, n as o, o as r, c as t };
//# sourceMappingURL=catmullRom-b244076d0269.js.map
