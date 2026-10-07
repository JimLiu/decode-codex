import { n as e, t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $k as n,
  CEt as r,
  DG as i,
  ME as a,
  Nin as o,
  OG as s,
  Oin as c,
  PE as l,
  _Yt as u,
  cfn as d,
  dE as f,
  eA as p,
  eln as m,
  gJt as h,
  gYt as g,
  hJt as _,
  jEt as v,
  pE as y,
  sfn as b,
  vYt as x,
  yZt as S,
} from "./app-shared-122c56612a72.js";
import {
  Fqt as C,
  Hft as ee,
  Mqt as w,
  Nqt as T,
  Uft as E,
  Vft as te,
  _p as ne,
  e1t as D,
  hp as O,
  jqt as k,
  n1t as A,
  t1t as re,
} from "./app-initial-69cd8dbddec5.js";
import { l as j, t as M } from "./theme-font-family-483011cfdef9.js";
import { n as ie, t as ae } from "./theme-font-face-loader-3c3ae53e2c00.js";
import {
  a as N,
  l as oe,
  n as se,
  o as ce,
  r as le,
  u as ue,
} from "./xterm-display-helpers-7a5eb92e7007.js";
import { n as de, t as fe } from "./renderer-780f9391e3f7.js";
import {
  i as pe,
  n as me,
  o as P,
  r as he,
  s as ge,
} from "./xterm-window-zoom-ba964acdd8b5.js";
import "./terminal-panel-c0ca9a862516.js";
var F = t((e, t) => {
  (function (n, r) {
    typeof e == `object` && typeof t == `object`
      ? (t.exports = r())
      : typeof define == `function` && define.amd
        ? define([], r)
        : typeof e == `object`
          ? (e.ClipboardAddon = r())
          : (n.ClipboardAddon = r());
  })(self, () =>
    (() => {
      var e = {
          575: function (e, t, n) {
            (typeof self < `u` ||
              typeof window < `u` ||
              (n.g !== void 0 && n.g),
              (e.exports = (function () {
                var e,
                  t = `3.7.7`,
                  n = t,
                  r = typeof Buffer == `function`,
                  i =
                    typeof TextDecoder == `function`
                      ? new TextDecoder()
                      : void 0,
                  a =
                    typeof TextEncoder == `function`
                      ? new TextEncoder()
                      : void 0,
                  o = Array.prototype.slice.call(
                    `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=`,
                  ),
                  s =
                    ((e = {}),
                    o.forEach(function (t, n) {
                      return (e[t] = n);
                    }),
                    e),
                  c =
                    /^(?:[A-Za-z\d+\/]{4})*?(?:[A-Za-z\d+\/]{2}(?:==)?|[A-Za-z\d+\/]{3}=?)?$/,
                  l = String.fromCharCode.bind(String),
                  u =
                    typeof Uint8Array.from == `function`
                      ? Uint8Array.from.bind(Uint8Array)
                      : function (e) {
                          return new Uint8Array(
                            Array.prototype.slice.call(e, 0),
                          );
                        },
                  d = function (e) {
                    return e.replace(/=/g, ``).replace(/[+\/]/g, function (e) {
                      return e == `+` ? `-` : `_`;
                    });
                  },
                  f = function (e) {
                    return e.replace(/[^A-Za-z0-9\+\/]/g, ``);
                  },
                  p = function (e) {
                    for (
                      var t, n, r, i, a = ``, s = e.length % 3, c = 0;
                      c < e.length;

                    ) {
                      if (
                        (n = e.charCodeAt(c++)) > 255 ||
                        (r = e.charCodeAt(c++)) > 255 ||
                        (i = e.charCodeAt(c++)) > 255
                      )
                        throw TypeError(`invalid character found`);
                      a +=
                        o[((t = (n << 16) | (r << 8) | i) >> 18) & 63] +
                        o[(t >> 12) & 63] +
                        o[(t >> 6) & 63] +
                        o[63 & t];
                    }
                    return s ? a.slice(0, s - 3) + `===`.substring(s) : a;
                  },
                  m =
                    typeof btoa == `function`
                      ? function (e) {
                          return btoa(e);
                        }
                      : r
                        ? function (e) {
                            return Buffer.from(e, `binary`).toString(`base64`);
                          }
                        : p,
                  h = r
                    ? function (e) {
                        return Buffer.from(e).toString(`base64`);
                      }
                    : function (e) {
                        for (var t = [], n = 0, r = e.length; n < r; n += 4096)
                          t.push(l.apply(null, e.subarray(n, n + 4096)));
                        return m(t.join(``));
                      },
                  g = function (e, t) {
                    return (t === void 0 && (t = !1), t ? d(h(e)) : h(e));
                  },
                  _ = function (e) {
                    if (e.length < 2)
                      return (t = e.charCodeAt(0)) < 128
                        ? e
                        : t < 2048
                          ? l(192 | (t >>> 6)) + l(128 | (63 & t))
                          : l(224 | ((t >>> 12) & 15)) +
                            l(128 | ((t >>> 6) & 63)) +
                            l(128 | (63 & t));
                    var t =
                      65536 +
                      1024 * (e.charCodeAt(0) - 55296) +
                      (e.charCodeAt(1) - 56320);
                    return (
                      l(240 | ((t >>> 18) & 7)) +
                      l(128 | ((t >>> 12) & 63)) +
                      l(128 | ((t >>> 6) & 63)) +
                      l(128 | (63 & t))
                    );
                  },
                  v = /[\uD800-\uDBFF][\uDC00-\uDFFFF]|[^\x00-\x7F]/g,
                  y = function (e) {
                    return e.replace(v, _);
                  },
                  b = r
                    ? function (e) {
                        return Buffer.from(e, `utf8`).toString(`base64`);
                      }
                    : a
                      ? function (e) {
                          return h(a.encode(e));
                        }
                      : function (e) {
                          return m(y(e));
                        },
                  x = function (e, t) {
                    return (t === void 0 && (t = !1), t ? d(b(e)) : b(e));
                  },
                  S = function (e) {
                    return x(e, !0);
                  },
                  C =
                    /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g,
                  ee = function (e) {
                    switch (e.length) {
                      case 4:
                        var t =
                          (((7 & e.charCodeAt(0)) << 18) |
                            ((63 & e.charCodeAt(1)) << 12) |
                            ((63 & e.charCodeAt(2)) << 6) |
                            (63 & e.charCodeAt(3))) -
                          65536;
                        return l(55296 + (t >>> 10)) + l(56320 + (1023 & t));
                      case 3:
                        return l(
                          ((15 & e.charCodeAt(0)) << 12) |
                            ((63 & e.charCodeAt(1)) << 6) |
                            (63 & e.charCodeAt(2)),
                        );
                      default:
                        return l(
                          ((31 & e.charCodeAt(0)) << 6) |
                            (63 & e.charCodeAt(1)),
                        );
                    }
                  },
                  w = function (e) {
                    return e.replace(C, ee);
                  },
                  T = function (e) {
                    if (((e = e.replace(/\s+/g, ``)), !c.test(e)))
                      throw TypeError(`malformed base64.`);
                    e += `==`.slice(2 - (3 & e.length));
                    for (var t, n, r, i = ``, a = 0; a < e.length; )
                      ((t =
                        (s[e.charAt(a++)] << 18) |
                        (s[e.charAt(a++)] << 12) |
                        ((n = s[e.charAt(a++)]) << 6) |
                        (r = s[e.charAt(a++)])),
                        (i +=
                          n === 64
                            ? l((t >> 16) & 255)
                            : r === 64
                              ? l((t >> 16) & 255, (t >> 8) & 255)
                              : l((t >> 16) & 255, (t >> 8) & 255, 255 & t)));
                    return i;
                  },
                  E =
                    typeof atob == `function`
                      ? function (e) {
                          return atob(f(e));
                        }
                      : r
                        ? function (e) {
                            return Buffer.from(e, `base64`).toString(`binary`);
                          }
                        : T,
                  te = r
                    ? function (e) {
                        return u(Buffer.from(e, `base64`));
                      }
                    : function (e) {
                        return u(
                          E(e)
                            .split(``)
                            .map(function (e) {
                              return e.charCodeAt(0);
                            }),
                        );
                      },
                  ne = function (e) {
                    return te(O(e));
                  },
                  D = r
                    ? function (e) {
                        return Buffer.from(e, `base64`).toString(`utf8`);
                      }
                    : i
                      ? function (e) {
                          return i.decode(te(e));
                        }
                      : function (e) {
                          return w(E(e));
                        },
                  O = function (e) {
                    return f(
                      e.replace(/[-_]/g, function (e) {
                        return e == `-` ? `+` : `/`;
                      }),
                    );
                  },
                  k = function (e) {
                    return D(O(e));
                  },
                  A = function (e) {
                    return {
                      value: e,
                      enumerable: !1,
                      writable: !0,
                      configurable: !0,
                    };
                  },
                  re = function () {
                    var e = function (e, t) {
                      return Object.defineProperty(String.prototype, e, A(t));
                    };
                    (e(`fromBase64`, function () {
                      return k(this);
                    }),
                      e(`toBase64`, function (e) {
                        return x(this, e);
                      }),
                      e(`toBase64URI`, function () {
                        return x(this, !0);
                      }),
                      e(`toBase64URL`, function () {
                        return x(this, !0);
                      }),
                      e(`toUint8Array`, function () {
                        return ne(this);
                      }));
                  },
                  j = function () {
                    var e = function (e, t) {
                      return Object.defineProperty(
                        Uint8Array.prototype,
                        e,
                        A(t),
                      );
                    };
                    (e(`toBase64`, function (e) {
                      return g(this, e);
                    }),
                      e(`toBase64URI`, function () {
                        return g(this, !0);
                      }),
                      e(`toBase64URL`, function () {
                        return g(this, !0);
                      }));
                  },
                  M = {
                    version: t,
                    VERSION: n,
                    atob: E,
                    atobPolyfill: T,
                    btoa: m,
                    btoaPolyfill: p,
                    fromBase64: k,
                    toBase64: x,
                    encode: x,
                    encodeURI: S,
                    encodeURL: S,
                    utob: y,
                    btou: w,
                    decode: k,
                    isValid: function (e) {
                      if (typeof e != `string`) return !1;
                      var t = e.replace(/\s+/g, ``).replace(/={0,2}$/, ``);
                      return (
                        !/[^\s0-9a-zA-Z\+/]/.test(t) ||
                        !/[^\s0-9a-zA-Z\-_]/.test(t)
                      );
                    },
                    fromUint8Array: g,
                    toUint8Array: ne,
                    extendString: re,
                    extendUint8Array: j,
                    extendBuiltins: function () {
                      (re(), j());
                    },
                    Base64: {},
                  };
                return (
                  Object.keys(M).forEach(function (e) {
                    return (M.Base64[e] = M[e]);
                  }),
                  M
                );
              })()));
          },
        },
        t = {};
      function n(r) {
        var i = t[r];
        if (i !== void 0) return i.exports;
        var a = (t[r] = { exports: {} });
        return (e[r].call(a.exports, a, a.exports, n), a.exports);
      }
      n.g = (function () {
        if (typeof globalThis == `object`) return globalThis;
        try {
          return this || Function(`return this`)();
        } catch {
          if (typeof window == `object`) return window;
        }
      })();
      var r = {};
      return (
        (() => {
          var e = r;
          (Object.defineProperty(e, "__esModule", { value: !0 }),
            (e.Base64 =
              e.BrowserClipboardProvider =
              e.ClipboardAddon =
                void 0));
          let t = n(575);
          e.ClipboardAddon = class {
            constructor(e = new a(), t = new i()) {
              ((this._base64 = e), (this._provider = t));
            }
            activate(e) {
              ((this._terminal = e),
                (this._disposable = e.parser.registerOscHandler(52, (e) =>
                  this._setOrReportClipboard(e),
                )));
            }
            dispose() {
              return this._disposable?.dispose();
            }
            _readText(e, t) {
              let n = this._base64.encodeText(t);
              this._terminal?.input(`]52;${e};${n}`, !1);
            }
            _setOrReportClipboard(e) {
              let t = e.split(`;`);
              if (t.length < 2) return !0;
              let n = t[0],
                r = t[1];
              if (r === `?`) {
                let e = this._provider.readText(n);
                return e instanceof Promise
                  ? e.then((e) => (this._readText(n, e), !0))
                  : (this._readText(n, e), !0);
              }
              let i = ``;
              try {
                i = this._base64.decodeText(r);
              } catch {}
              let a = this._provider.writeText(n, i);
              return !(a instanceof Promise) || a.then(() => !0);
            }
          };
          class i {
            async readText(e) {
              return e === `c`
                ? navigator.clipboard.readText()
                : Promise.resolve(``);
            }
            async writeText(e, t) {
              return e === `c`
                ? navigator.clipboard.writeText(t)
                : Promise.resolve();
            }
          }
          e.BrowserClipboardProvider = i;
          class a {
            encodeText(e) {
              return t.Base64.encode(e);
            }
            decodeText(e) {
              let n = t.Base64.decode(e);
              return t.Base64.isValid(e) && t.Base64.encode(n) === e ? n : ``;
            }
          }
          e.Base64 = a;
        })(),
        r
      );
    })(),
  );
});
function _e(e) {
  let t = (0, ve.c)(7),
    { onRetry: n } = e,
    r;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, I.jsx)(o, {
        id: `terminal.error.retry`,
        defaultMessage: `Reload`,
        description: `Button label that reloads rendering the terminal after a crash`,
      })),
      (t[0] = r))
    : (r = t[0]);
  let i;
  t[1] === n
    ? (i = t[2])
    : ((i = (0, I.jsx)(a, { color: `secondary`, onClick: n, children: r })),
      (t[1] = n),
      (t[2] = i));
  let s, c;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, I.jsx)(o, {
        id: `terminal.error.description`,
        defaultMessage: `Try reloading the terminal to continue`,
        description: `Description shown in the terminal panel when the embedded terminal crashes`,
      })),
      (c = (0, I.jsx)(o, {
        id: `terminal.error.title`,
        defaultMessage: `The terminal encountered an error`,
        description: `Title shown in the terminal panel when the embedded terminal crashes`,
      })),
      (t[3] = s),
      (t[4] = c))
    : ((s = t[3]), (c = t[4]));
  let l;
  return (
    t[5] === i
      ? (l = t[6])
      : ((l = (0, I.jsx)(k, {
          actions: i,
          className: `h-full bg-surface`,
          description: s,
          title: c,
        })),
        (t[5] = i),
        (t[6] = l)),
    l
  );
}
var ve, I;
function L() {
  return (L = e(() => {
    ((ve = b()), c(), l(), w(), (I = m()));
  }))();
}
function ye({
  clipboard: e,
  event: t,
  onNewTerminalTab: n,
  onPaste: r,
  pasteOnCtrlV: i = !1,
  sendText: a,
  term: o,
}) {
  if (t.type !== `keydown`) return !0;
  if (n != null && U(t, [`t`])) return (R(t), n(), !1);
  if (e != null) {
    if (z(t, o.hasSelection())) {
      R(t);
      let n = o.getSelection();
      return (n.length > 0 && e.writeText(n).catch(() => void 0), !1);
    }
    if (B(t, i))
      return (
        R(t),
        e
          .readText()
          .then((e) => {
            e.length > 0 && (r?.(), o.paste(e));
          })
          .catch(() => void 0),
        !1
      );
  }
  let s = be(t);
  return s == null || (R(t), a(s), !1);
}
function R(e) {
  (e.preventDefault(), e.stopPropagation());
}
function z(e, t) {
  return (t && H(e, `c`)) || V(e, `c`) || xe(e, { ctrlKey: !0, shiftKey: !1 });
}
function B(e, t) {
  return (t && H(e, `v`)) || V(e, `v`) || xe(e, { ctrlKey: !1, shiftKey: !0 });
}
function be(e) {
  return U(e, [`ArrowLeft`, `ArrowUp`])
    ? W
    : U(e, [`ArrowRight`, `ArrowDown`])
      ? G
      : U(e, [`Backspace`])
        ? q
        : U(e, [`Delete`])
          ? K
          : null;
}
function V(e, t) {
  return (
    e.ctrlKey &&
    e.shiftKey &&
    !e.altKey &&
    !e.metaKey &&
    e.key.toLowerCase() === t
  );
}
function H(e, t) {
  return (
    e.ctrlKey &&
    !e.shiftKey &&
    !e.altKey &&
    !e.metaKey &&
    e.key.toLowerCase() === t
  );
}
function xe(e, t) {
  return (
    e.ctrlKey === t.ctrlKey &&
    e.shiftKey === t.shiftKey &&
    !e.altKey &&
    !e.metaKey &&
    e.key.toLowerCase() === `insert`
  );
}
function U(e, t) {
  return (
    e.metaKey && !e.altKey && !e.ctrlKey && !e.shiftKey && t.includes(e.key)
  );
}
var W, G, K, q;
function J() {
  return (J = e(() => {
    ((W = ``), (G = ``), (K = `\v`), (q = ``));
  }))();
}
function Se(e, t, n, r = !1) {
  (t.fit(), h.resize(n, e.cols, e.rows, r));
}
function Ce(e) {
  let t = (0, Ee.c)(5),
    { conversationId: n, sessionId: r } = e,
    i = r ?? n,
    a;
  t[0] === e
    ? (a = t[1])
    : ((a = (0, X.jsx)(Te, { ...e })), (t[0] = e), (t[1] = a));
  let o;
  return (
    t[2] !== i || t[3] !== a
      ? ((o = (0, X.jsx)(
          T,
          { name: `TerminalPanel`, fallback: we, children: a },
          i,
        )),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function we(e) {
  return (0, X.jsx)(_e, {
    onRetry: () => {
      e.resetError();
    },
  });
}
function Te(e) {
  let t = (0, Ee.c)(67),
    {
      conversationId: r,
      conversationTitle: i,
      hostId: a,
      environmentId: o,
      cwd: c,
      workspaceRoot: l,
      sessionId: d,
      initialPromptHint: f,
      loadingOverlay: p,
      onKeyEvent: m,
      onNewTerminalTab: g,
    } = e,
    { platform: _ } = s(),
    b = u(),
    x = y(),
    C = re(),
    w = A(C),
    T = _ !== `macOS`,
    E = v(S.lightChromeTheme),
    D = v(S.darkChromeTheme),
    O = v(S.codeFontSize),
    k,
    j,
    ae;
  t[0] !== D || t[1] !== E || t[2] !== w
    ? ((k = w === `light` ? ee(E, `light`) : ee(D, `dark`)),
      (j =
        k.fonts.codeFace != null && M(k.fonts.code, k.fonts.codeFace)
          ? k.fonts.codeFace
          : void 0),
      (ae = le(k.fonts)),
      (t[0] = D),
      (t[1] = E),
      (t[2] = w),
      (t[3] = k),
      (t[4] = j),
      (t[5] = ae))
    : ((k = t[3]), (j = t[4]), (ae = t[5]));
  let N = ae,
    ue = (0, Y.useRef)(null),
    de = (0, Y.useRef)(null),
    P = (0, Y.useRef)(null),
    he = (0, Y.useRef)(null),
    ge = (0, Y.useRef)(null),
    F = (0, Y.useRef)(!1),
    _e = (0, Y.useRef)(N),
    ve = (0, Y.useRef)(O),
    I = (0, Y.useRef)(x),
    L,
    R;
  (t[6] === N
    ? ((L = t[7]), (R = t[8]))
    : ((L = () => {
        _e.current = N;
      }),
      (R = [N]),
      (t[6] = N),
      (t[7] = L),
      (t[8] = R)),
    (0, Y.useEffect)(L, R));
  let z, B;
  (t[9] === O
    ? ((z = t[10]), (B = t[11]))
    : ((z = () => {
        ve.current = O;
      }),
      (B = [O]),
      (t[9] = O),
      (t[10] = z),
      (t[11] = B)),
    (0, Y.useEffect)(z, B));
  let be, V;
  (t[12] === x
    ? ((be = t[13]), (V = t[14]))
    : ((be = () => {
        I.current = x;
      }),
      (V = [x]),
      (t[12] = x),
      (t[13] = be),
      (t[14] = V)),
    (0, Y.useLayoutEffect)(be, V));
  let H;
  t[15] === i ? (H = t[16]) : ((H = () => i), (t[15] = i), (t[16] = H));
  let xe = (0, Y.useEffectEvent)(H),
    U,
    W;
  (t[17] !== k || t[18] !== w
    ? ((W = () => {
        let e = ue.current;
        e && te(e, k, w);
      }),
      (U = [k, w]),
      (t[17] = k),
      (t[18] = w),
      (t[19] = U),
      (t[20] = W))
    : ((U = t[19]), (W = t[20])),
    (0, Y.useLayoutEffect)(W, U));
  let G;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = () => {
        let e = P.current,
          t = ue.current;
        e &&
          t &&
          ((e.options.theme = oe(t)), e.rows > 0 && e.refresh(0, e.rows - 1));
      }),
      (t[21] = G))
    : (G = t[21]);
  let K;
  (t[22] !== k || t[23] !== w
    ? ((K = [k, w]), (t[22] = k), (t[23] = w), (t[24] = K))
    : (K = t[24]),
    (0, Y.useEffect)(G, K));
  let q;
  t[25] !== r ||
  t[26] !== c ||
  t[27] !== o ||
  t[28] !== xe ||
  t[29] !== a ||
  t[30] !== m ||
  t[31] !== g ||
  t[32] !== _ ||
  t[33] !== b ||
  t[34] !== d ||
  t[35] !== T ||
  t[36] !== l
    ? ((q = () => {
        let e = de.current,
          t = ue.current;
        if (!e || !t) return;
        let i = xe(),
          s =
            d ??
            h.create({
              conversationId: r,
              conversationTitle: i,
              hostId: a ?? null,
              environmentId: o,
              cwd: c ?? null,
              workspaceRoot: l,
            });
        ((ge.current = s), (F.current = !1));
        let u = !1,
          f = (e, t) => {
            pe(e, t, a ?? void 0);
          },
          p = {
            fontSize: ve.current,
            fontFamily: _e.current,
            linkHandler: { activate: f },
            theme: oe(t),
          },
          v = h.getOrCreateRenderer(
            s,
            () => new fe(p, h.getPreservedAlternateScreenMode(s) ?? void 0),
          );
        v.setInputPreviewEnabled(o != null);
        let y = v.terminal;
        y.options = p;
        let x = null,
          S = null,
          C = () => {
            (S != null && clearTimeout(S),
              (S = setTimeout(() => {
                ((S = null), ne(b, { cwd: c, hostId: a }));
              }, Ae)));
          },
          ee = () => {
            x ??= requestAnimationFrame(() => {
              ((x = null), y.scrollToBottom());
            });
          };
        P.current = y;
        let w = !1,
          E = () => {
            ((w = !0), h.recordUserInteraction(s));
          },
          te = new De.ClipboardAddon(),
          D = new Oe.FitAddon();
        ((he.current = D),
          y.loadAddon(te),
          y.loadAddon(D),
          y.loadAddon(new ke.WebLinksAddon(f)),
          y.attachCustomKeyEventHandler(
            (e) =>
              m?.(e) !== !1 &&
              ye({
                clipboard: T ? n.clipboard : void 0,
                event: e,
                onNewTerminalTab: g,
                onPaste: E,
                pasteOnCtrlV: _ === `windows`,
                sendText: (e) => {
                  h.write(s, e, `user`);
                },
                term: y,
              }),
          ),
          y.open(e));
        let O = me(y, () => I.current),
          k = (t) => {
            let n = t !== void 0 && t;
            u ||
              (e.isConnected &&
                requestAnimationFrame(() => {
                  u ||
                    (e.isConnected && (F.current ? Se(y, D, s, n) : D.fit()));
                }));
          };
        k();
        let A =
          v.isRestoringAlternateScreen || y.buffer.active.type === `alternate`;
        ((v.onOutput = () => {
          let e = ce(y);
          (C(), e && ee());
        }),
          v.ready.then(() => {
            u || ee();
          }));
        let re = h.register(s, {
            onClearActive: () => {
              t.contains(document.activeElement) &&
                (v.resetInputPreview(), y.clear());
            },
            onAttach: () => {
              u || ((F.current = !0), k(A), (A = !1));
            },
          }),
          j = y.onData((e) => {
            let t = w;
            ((w = !1),
              (!v.isReplayingInitLog || t) &&
                h.write(s, e, t ? `user` : `terminal-generated`));
          }),
          M = y.onKey((e) => {
            let { domEvent: t } = e;
            (E(), t.key === `Enter` && C());
          });
        (e.addEventListener(`input`, E, !0),
          e.addEventListener(`paste`, E, !0),
          d &&
            !h.isSessionStarted(d) &&
            requestAnimationFrame(() => {
              u ||
                h.create({
                  sessionId: d,
                  conversationId: r,
                  conversationTitle: i,
                  hostId: a ?? null,
                  environmentId: o,
                  cwd: c ?? null,
                  cols: y.cols,
                  rows: y.rows,
                  workspaceRoot: l,
                });
            }));
        let ie = new ResizeObserver(() => {
          k();
        });
        return (
          ie.observe(e),
          () => {
            ((u = !0),
              x != null && (cancelAnimationFrame(x), (x = null)),
              S != null && clearTimeout(S),
              ie.disconnect(),
              e.removeEventListener(`input`, E, !0),
              e.removeEventListener(`paste`, E, !0),
              j.dispose(),
              M.dispose(),
              d &&
                h.preserveAlternateScreen(
                  s,
                  y.buffer.active.type === `alternate` ||
                    v.isRestoringAlternateScreen,
                ),
              re(),
              O(),
              (v.onOutput = null),
              h.releaseRenderer(s, v),
              (he.current = null),
              (ge.current = null),
              (F.current = !1),
              d || h.close(s),
              (P.current = null));
          }
        );
      }),
      (t[25] = r),
      (t[26] = c),
      (t[27] = o),
      (t[28] = xe),
      (t[29] = a),
      (t[30] = m),
      (t[31] = g),
      (t[32] = _),
      (t[33] = b),
      (t[34] = d),
      (t[35] = T),
      (t[36] = l),
      (t[37] = q))
    : (q = t[37]);
  let J;
  (t[38] !== r ||
  t[39] !== c ||
  t[40] !== o ||
  t[41] !== a ||
  t[42] !== m ||
  t[43] !== g ||
  t[44] !== _ ||
  t[45] !== b ||
  t[46] !== d ||
  t[47] !== T ||
  t[48] !== l
    ? ((J = [r, c, a, o, m, g, _, b, d, T, l]),
      (t[38] = r),
      (t[39] = c),
      (t[40] = o),
      (t[41] = a),
      (t[42] = m),
      (t[43] = g),
      (t[44] = _),
      (t[45] = b),
      (t[46] = d),
      (t[47] = T),
      (t[48] = l),
      (t[49] = J))
    : (J = t[49]),
    (0, Y.useEffect)(q, J));
  let Ce, we;
  (t[50] !== N || t[51] !== O || t[52] !== j
    ? ((Ce = () => {
        let e = P.current;
        if (!e) return;
        let t = !1;
        return (
          (async () => {
            (j != null && (await ie(j)),
              await se(N, O),
              !t &&
                ((e.options.fontFamily = N),
                (e.options.fontSize = O),
                requestAnimationFrame(() => {
                  let t = P.current;
                  if (!t || t !== e) return;
                  let n = he.current,
                    r = ge.current;
                  n && r && (F.current ? Se(t, n, r) : n.fit());
                })));
          })(),
          () => {
            t = !0;
          }
        );
      }),
      (we = [N, O, j]),
      (t[50] = N),
      (t[51] = O),
      (t[52] = j),
      (t[53] = Ce),
      (t[54] = we))
    : ((Ce = t[53]), (we = t[54])),
    (0, Y.useEffect)(Ce, we));
  let Te = d == null ? void 0 : `terminal-panel-${d}`,
    Z;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Z = {
        backgroundColor: `var(--color-codex-terminal-background)`,
        color: `var(--color-codex-terminal-foreground)`,
      }),
      (t[55] = Z))
    : (Z = t[55]);
  let je;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, X.jsx)(`div`, {
        className: `flex-1 overflow-hidden ps-4 pt-2 pb-3 tracking-normal`,
        children: (0, X.jsx)(`div`, {
          className: `h-full w-full overflow-hidden`,
          ref: de,
        }),
      })),
      (t[56] = je))
    : (je = t[56]);
  let Q;
  t[57] === p
    ? (Q = t[58])
    : ((Q =
        p != null &&
        (0, X.jsx)(`div`, { className: `absolute inset-0`, children: p })),
      (t[57] = p),
      (t[58] = Q));
  let $;
  t[59] !== N || t[60] !== O || t[61] !== f
    ? (($ =
        f == null
          ? null
          : (0, X.jsx)(`div`, {
              className: `pointer-events-none absolute inset-x-4 bottom-3 z-10 overflow-hidden pt-2`,
              style: { fontFamily: N, top: O * 1.2 + 10 },
              children: (0, X.jsx)(`div`, {
                className: `pointer-events-auto max-h-full w-fit max-w-full overflow-y-auto`,
                children: f,
              }),
            })),
      (t[59] = N),
      (t[60] = O),
      (t[61] = f),
      (t[62] = $))
    : ($ = t[62]);
  let Me;
  return (
    t[63] !== Te || t[64] !== Q || t[65] !== $
      ? ((Me = (0, X.jsxs)(`div`, {
          id: Te,
          "data-codex-terminal": !0,
          "data-codex-xterm": !0,
          ref: ue,
          className: `relative flex h-full w-full flex-col`,
          style: Z,
          children: [je, Q, $],
        })),
        (t[63] = Te),
        (t[64] = Q),
        (t[65] = $),
        (t[66] = Me))
      : (Me = t[66]),
    Me
  );
}
var Ee, De, Oe, ke, Y, X, Ae;
function Z() {
  return (Z = e(() => {
    ((Ee = b()),
      g(),
      (De = F()),
      (Oe = ge()),
      (ke = P()),
      x(),
      (Y = d()),
      ae(),
      j(),
      f(),
      C(),
      O(),
      i(),
      p(),
      r(),
      _(),
      E(),
      D(),
      he(),
      de(),
      L(),
      J(),
      ue(),
      N(),
      (X = m()),
      (Ae = 500));
  }))();
}
Z();
export { Ce as TerminalPanel };
//# sourceMappingURL=terminal-panel-a9f4a9caf6f8.js.map
