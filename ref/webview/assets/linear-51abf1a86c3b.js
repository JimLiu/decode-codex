import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  this._context = e;
}
function n(e) {
  return new t(e);
}
function r() {
  return (r = e(() => {
    t.prototype = {
      areaStart: function () {
        this._line = 0;
      },
      areaEnd: function () {
        this._line = NaN;
      },
      lineStart: function () {
        this._point = 0;
      },
      lineEnd: function () {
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
          default:
            this._context.lineTo(e, t);
        }
      },
    };
  }))();
}
export { n, r as t };
//# sourceMappingURL=linear-51abf1a86c3b.js.map
