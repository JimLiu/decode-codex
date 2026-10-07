import { n as e, t } from "./rolldown-runtime-2d059c5e81f4.js";
import { eyn as n, tyn as r } from "./app-initial-69cd8dbddec5.js";
var i = t((e, t) => {
    (function (n, r) {
      typeof e == `object` && typeof t == `object`
        ? (t.exports = r())
        : typeof define == `function` && define.amd
          ? define([], r)
          : typeof e == `object`
            ? (e.FitAddon = r())
            : (n.FitAddon = r());
    })(self, () =>
      (() => {
        var e = {};
        return (
          (() => {
            var t = e;
            (Object.defineProperty(t, "__esModule", { value: !0 }),
              (t.FitAddon = void 0),
              (t.FitAddon = class {
                activate(e) {
                  this._terminal = e;
                }
                dispose() {}
                fit() {
                  let e = this.proposeDimensions();
                  if (!e || !this._terminal || isNaN(e.cols) || isNaN(e.rows))
                    return;
                  let t = this._terminal._core;
                  (this._terminal.rows === e.rows &&
                    this._terminal.cols === e.cols) ||
                    (t._renderService.clear(),
                    this._terminal.resize(e.cols, e.rows));
                }
                proposeDimensions() {
                  if (
                    !this._terminal ||
                    !this._terminal.element ||
                    !this._terminal.element.parentElement
                  )
                    return;
                  let e = this._terminal._core,
                    t = e._renderService.dimensions;
                  if (t.css.cell.width === 0 || t.css.cell.height === 0) return;
                  let n =
                      this._terminal.options.scrollback === 0
                        ? 0
                        : e.viewport.scrollBarWidth,
                    r = window.getComputedStyle(
                      this._terminal.element.parentElement,
                    ),
                    i = parseInt(r.getPropertyValue(`height`)),
                    a = Math.max(0, parseInt(r.getPropertyValue(`width`))),
                    o = window.getComputedStyle(this._terminal.element),
                    s =
                      i -
                      (parseInt(o.getPropertyValue(`padding-top`)) +
                        parseInt(o.getPropertyValue(`padding-bottom`))),
                    c =
                      a -
                      (parseInt(o.getPropertyValue(`padding-right`)) +
                        parseInt(o.getPropertyValue(`padding-left`))) -
                      n;
                  return {
                    cols: Math.max(2, Math.floor(c / t.css.cell.width)),
                    rows: Math.max(1, Math.floor(s / t.css.cell.height)),
                  };
                }
              }));
          })(),
          e
        );
      })(),
    );
  }),
  a = t((e, t) => {
    (function (n, r) {
      typeof e == `object` && typeof t == `object`
        ? (t.exports = r())
        : typeof define == `function` && define.amd
          ? define([], r)
          : typeof e == `object`
            ? (e.WebLinksAddon = r())
            : (n.WebLinksAddon = r());
    })(self, () =>
      (() => {
        var e = {
            6: (e, t) => {
              function n(e) {
                try {
                  let t = new URL(e),
                    n =
                      t.password && t.username
                        ? `${t.protocol}//${t.username}:${t.password}@${t.host}`
                        : t.username
                          ? `${t.protocol}//${t.username}@${t.host}`
                          : `${t.protocol}//${t.host}`;
                  return e
                    .toLocaleLowerCase()
                    .startsWith(n.toLocaleLowerCase());
                } catch {
                  return !1;
                }
              }
              (Object.defineProperty(t, "__esModule", { value: !0 }),
                (t.LinkComputer = t.WebLinkProvider = void 0),
                (t.WebLinkProvider = class {
                  constructor(e, t, n, r = {}) {
                    ((this._terminal = e),
                      (this._regex = t),
                      (this._handler = n),
                      (this._options = r));
                  }
                  provideLinks(e, t) {
                    let n = r.computeLink(
                      e,
                      this._regex,
                      this._terminal,
                      this._handler,
                    );
                    t(this._addCallbacks(n));
                  }
                  _addCallbacks(e) {
                    return e.map(
                      (e) => (
                        (e.leave = this._options.leave),
                        (e.hover = (t, n) => {
                          if (this._options.hover) {
                            let { range: r } = e;
                            this._options.hover(t, n, r);
                          }
                        }),
                        e
                      ),
                    );
                  }
                }));
              class r {
                static computeLink(e, t, i, a) {
                  let o = new RegExp(t.source, (t.flags || ``) + `g`),
                    [s, c] = r._getWindowedLineStrings(e - 1, i),
                    l = s.join(``),
                    u,
                    d = [];
                  for (; (u = o.exec(l)); ) {
                    let e = u[0];
                    if (!n(e)) continue;
                    let [t, o] = r._mapStrIdx(i, c, 0, u.index),
                      [s, l] = r._mapStrIdx(i, t, o, e.length);
                    if (t === -1 || o === -1 || s === -1 || l === -1) continue;
                    let f = {
                      start: { x: o + 1, y: t + 1 },
                      end: { x: l, y: s + 1 },
                    };
                    d.push({ range: f, text: e, activate: a });
                  }
                  return d;
                }
                static _getWindowedLineStrings(e, t) {
                  let n,
                    r = e,
                    i = e,
                    a = 0,
                    o = ``,
                    s = [];
                  if ((n = t.buffer.active.getLine(e))) {
                    let e = n.translateToString(!0);
                    if (n.isWrapped && e[0] !== ` `) {
                      for (
                        a = 0;
                        (n = t.buffer.active.getLine(--r)) &&
                        a < 2048 &&
                        ((o = n.translateToString(!0)),
                        (a += o.length),
                        s.push(o),
                        n.isWrapped && o.indexOf(` `) === -1);

                      );
                      s.reverse();
                    }
                    for (
                      s.push(e), a = 0;
                      (n = t.buffer.active.getLine(++i)) &&
                      n.isWrapped &&
                      a < 2048 &&
                      ((o = n.translateToString(!0)),
                      (a += o.length),
                      s.push(o),
                      o.indexOf(` `) === -1);

                    );
                  }
                  return [s, r];
                }
                static _mapStrIdx(e, t, n, r) {
                  let i = e.buffer.active,
                    a = i.getNullCell(),
                    o = n;
                  for (; r; ) {
                    let e = i.getLine(t);
                    if (!e) return [-1, -1];
                    for (let n = o; n < e.length; ++n) {
                      e.getCell(n, a);
                      let o = a.getChars();
                      if (
                        a.getWidth() &&
                        ((r -= o.length || 1), n === e.length - 1 && o === ``)
                      ) {
                        let e = i.getLine(t + 1);
                        e &&
                          e.isWrapped &&
                          (e.getCell(0, a), a.getWidth() === 2 && (r += 1));
                      }
                      if (r < 0) return [t, n];
                    }
                    (t++, (o = 0));
                  }
                  return [t, o];
                }
              }
              t.LinkComputer = r;
            },
          },
          t = {};
        function n(r) {
          var i = t[r];
          if (i !== void 0) return i.exports;
          var a = (t[r] = { exports: {} });
          return (e[r](a, a.exports, n), a.exports);
        }
        var r = {};
        return (
          (() => {
            var e = r;
            (Object.defineProperty(e, "__esModule", { value: !0 }),
              (e.WebLinksAddon = void 0));
            let t = n(6),
              i =
                /(https?|HTTPS?):[/]{2}[^\s"'!*(){}|\\\^<>`]*[^\s"':,.!?{}|\\\^~\[\]`()<>]/;
            function a(e, t) {
              let n = window.open();
              if (n) {
                try {
                  n.opener = null;
                } catch {}
                n.location.href = t;
              } else
                console.warn(
                  `Opening link blocked as opener could not be cleared`,
                );
            }
            e.WebLinksAddon = class {
              constructor(e = a, t = {}) {
                ((this._handler = e), (this._options = t));
              }
              activate(e) {
                this._terminal = e;
                let n = this._options,
                  r = n.urlRegex || i;
                this._linkProvider = this._terminal.registerLinkProvider(
                  new t.WebLinkProvider(this._terminal, r, this._handler, n),
                );
              }
              dispose() {
                this._linkProvider?.dispose();
              }
            };
          })(),
          r
        );
      })(),
    );
  });
function o() {
  return (o = e(() => {}))();
}
function s(e, t, n) {
  t && r({ event: e, href: t, hostId: n, initiator: `terminal_link_click` });
}
function c() {
  return (c = e(() => {
    n();
  }))();
}
function l(e, t) {
  let n = e._core,
    r = n?._coreBrowserService;
  r?._screenDprMonitor != null && r.register(r._screenDprMonitor);
  let i = n?._mouseService;
  if (i == null) return () => {};
  let a = i.getCoords,
    o = i.getMouseReportCoords,
    s = (e, n) => {
      let r = t();
      return r === 1 ? e : u(e, n.getBoundingClientRect(), r);
    },
    c = n?._selectionService,
    l = c?._getMouseEventScrollAmount,
    d = c?._screenElement;
  return (
    (i.getCoords = (e, t, n, r, o) => a.call(i, s(e, t), t, n, r, o)),
    (i.getMouseReportCoords = (e, t) => o.call(i, s(e, t), t)),
    c != null &&
      l != null &&
      d != null &&
      (c._getMouseEventScrollAmount = (e) => l.call(c, s(e, d))),
    () => {
      ((i.getCoords = a),
        (i.getMouseReportCoords = o),
        c != null && l != null && (c._getMouseEventScrollAmount = l));
    }
  );
}
function u(e, t, n) {
  return n === 1
    ? e
    : {
        clientX: t.left + (e.clientX - t.left) / n,
        clientY: t.top + (e.clientY - t.top) / n,
      };
}
function d() {
  return (d = e(() => {}))();
}
export { o as a, s as i, l as n, a as o, c as r, i as s, d as t };
//# sourceMappingURL=xterm-window-zoom-ba964acdd8b5.js.map
