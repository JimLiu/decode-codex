import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t, n;
function r() {
  return (r = e(() => {
    ((t ||= {}),
      (t.Keyboard = function (e) {
        var n = this,
          r = `_GUAC_KEYBOARD_HANDLED_BY_` + t.Keyboard._nextID++;
        ((this.onkeydown = null), (this.onkeyup = null));
        var i = {
          keyupUnreliable: !1,
          altIsTypableOnly: !1,
          capsLockKeyupUnreliable: !1,
        };
        navigator &&
          navigator.platform &&
          (navigator.platform.match(/ipad|iphone|ipod/i)
            ? (i.keyupUnreliable = !0)
            : navigator.platform.match(/^mac/i) &&
              ((i.altIsTypableOnly = !0), (i.capsLockKeyupUnreliable = !0)));
        var a = function (e) {
            var n = this;
            ((this.keyCode = e ? e.which || e.keyCode : 0),
              (this.keyIdentifier = e && e.keyIdentifier),
              (this.key = e && e.key),
              (this.location = e ? j(e) : 0),
              (this.modifiers = e
                ? t.Keyboard.ModifierState.fromKeyboardEvent(e)
                : new t.Keyboard.ModifierState()),
              (this.timestamp = new Date().getTime()),
              (this.defaultPrevented = !1),
              (this.keysym = null),
              (this.reliable = !1),
              (this.getAge = function () {
                return new Date().getTime() - n.timestamp;
              }));
          },
          o = function (e) {
            (a.call(this, e),
              (this.keysym =
                b(this.key, this.location) || C(this.keyCode, this.location)),
              (this.keyupReliable = !i.keyupUnreliable),
              this.keysym && !y(this.keysym) && (this.reliable = !0),
              !this.keysym &&
                w(this.keyCode, this.keyIdentifier) &&
                (this.keysym = b(
                  this.keyIdentifier,
                  this.location,
                  this.modifiers.shift,
                )),
              ((this.modifiers.meta &&
                this.keysym !== 65511 &&
                this.keysym !== 65512) ||
                (this.keysym === 65509 && i.capsLockKeyupUnreliable)) &&
                (this.keyupReliable = !1));
            var t = !this.modifiers.ctrl && !i.altIsTypableOnly;
            (((!this.modifiers.alt && this.modifiers.ctrl) ||
              (t && this.modifiers.alt) ||
              this.modifiers.meta ||
              this.modifiers.hyper) &&
              (this.reliable = !0),
              (h[this.keyCode] = this.keysym));
          };
        o.prototype = new a();
        var s = function (e) {
          (a.call(this, e),
            (this.keysym = S(this.keyCode)),
            (this.reliable = !0));
        };
        s.prototype = new a();
        var c = function (e) {
          (a.call(this, e),
            (this.keysym =
              C(this.keyCode, this.location) || b(this.key, this.location)),
            n.pressed[this.keysym] ||
              (this.keysym = h[this.keyCode] || this.keysym),
            (this.reliable = !0));
        };
        c.prototype = new a();
        var l = [],
          u = {
            8: [65288],
            9: [65289],
            12: [65291, 65291, 65291, 65461],
            13: [65293],
            16: [65505, 65505, 65506],
            17: [65507, 65507, 65508],
            18: [65513, 65513, 65027],
            19: [65299],
            20: [65509],
            27: [65307],
            32: [32],
            33: [65365, 65365, 65365, 65465],
            34: [65366, 65366, 65366, 65459],
            35: [65367, 65367, 65367, 65457],
            36: [65360, 65360, 65360, 65463],
            37: [65361, 65361, 65361, 65460],
            38: [65362, 65362, 65362, 65464],
            39: [65363, 65363, 65363, 65462],
            40: [65364, 65364, 65364, 65458],
            45: [65379, 65379, 65379, 65456],
            46: [65535, 65535, 65535, 65454],
            91: [65511],
            92: [65512],
            93: [65383],
            96: [65456],
            97: [65457],
            98: [65458],
            99: [65459],
            100: [65460],
            101: [65461],
            102: [65462],
            103: [65463],
            104: [65464],
            105: [65465],
            106: [65450],
            107: [65451],
            109: [65453],
            110: [65454],
            111: [65455],
            112: [65470],
            113: [65471],
            114: [65472],
            115: [65473],
            116: [65474],
            117: [65475],
            118: [65476],
            119: [65477],
            120: [65478],
            121: [65479],
            122: [65480],
            123: [65481],
            144: [65407],
            145: [65300],
            225: [65027],
          },
          d = {
            Again: [65382],
            AllCandidates: [65341],
            Alphanumeric: [65328],
            Alt: [65513, 65513, 65027],
            Attn: [64782],
            AltGraph: [65027],
            ArrowDown: [65364],
            ArrowLeft: [65361],
            ArrowRight: [65363],
            ArrowUp: [65362],
            Backspace: [65288],
            CapsLock: [65509],
            Cancel: [65385],
            Clear: [65291],
            Convert: [65313],
            Copy: [64789],
            Crsel: [64796],
            CrSel: [64796],
            CodeInput: [65335],
            Compose: [65312],
            Control: [65507, 65507, 65508],
            ContextMenu: [65383],
            Delete: [65535],
            Down: [65364],
            End: [65367],
            Enter: [65293],
            EraseEof: [64774],
            Escape: [65307],
            Execute: [65378],
            Exsel: [64797],
            ExSel: [64797],
            F1: [65470],
            F2: [65471],
            F3: [65472],
            F4: [65473],
            F5: [65474],
            F6: [65475],
            F7: [65476],
            F8: [65477],
            F9: [65478],
            F10: [65479],
            F11: [65480],
            F12: [65481],
            F13: [65482],
            F14: [65483],
            F15: [65484],
            F16: [65485],
            F17: [65486],
            F18: [65487],
            F19: [65488],
            F20: [65489],
            F21: [65490],
            F22: [65491],
            F23: [65492],
            F24: [65493],
            Find: [65384],
            GroupFirst: [65036],
            GroupLast: [65038],
            GroupNext: [65032],
            GroupPrevious: [65034],
            FullWidth: null,
            HalfWidth: null,
            HangulMode: [65329],
            Hankaku: [65321],
            HanjaMode: [65332],
            Help: [65386],
            Hiragana: [65317],
            HiraganaKatakana: [65319],
            Home: [65360],
            Hyper: [65517, 65517, 65518],
            Insert: [65379],
            JapaneseHiragana: [65317],
            JapaneseKatakana: [65318],
            JapaneseRomaji: [65316],
            JunjaMode: [65336],
            KanaMode: [65325],
            KanjiMode: [65313],
            Katakana: [65318],
            Left: [65361],
            Meta: [65511, 65511, 65512],
            ModeChange: [65406],
            NumLock: [65407],
            PageDown: [65366],
            PageUp: [65365],
            Pause: [65299],
            Play: [64790],
            PreviousCandidate: [65342],
            PrintScreen: [65377],
            Redo: [65382],
            Right: [65363],
            RomanCharacters: null,
            Scroll: [65300],
            Select: [65376],
            Separator: [65452],
            Shift: [65505, 65505, 65506],
            SingleCandidate: [65340],
            Super: [65515, 65515, 65516],
            Tab: [65289],
            UIKeyInputDownArrow: [65364],
            UIKeyInputEscape: [65307],
            UIKeyInputLeftArrow: [65361],
            UIKeyInputRightArrow: [65363],
            UIKeyInputUpArrow: [65362],
            Up: [65362],
            Undo: [65381],
            Win: [65511, 65511, 65512],
            Zenkaku: [65320],
            ZenkakuHankaku: [65322],
          },
          f = {
            65027: !0,
            65505: !0,
            65506: !0,
            65507: !0,
            65508: !0,
            65509: !0,
            65511: !0,
            65512: !0,
            65513: !0,
            65514: !0,
            65515: !0,
            65516: !0,
          };
        ((this.modifiers = new t.Keyboard.ModifierState()),
          (this.pressed = {}));
        var p = {},
          m = {},
          h = {},
          g = null,
          _ = null,
          v = function (e, t) {
            return e ? e[t] || e[0] : null;
          },
          y = function (e) {
            return (e >= 0 && e <= 255) || (e & 4294901760) == 16777216;
          };
        function b(e, t, n) {
          if (!e) return null;
          var r,
            i = e.indexOf(`U+`);
          if (i >= 0) {
            var a = e.substring(i + 2);
            r = String.fromCharCode(parseInt(a, 16));
          } else if (e.length === 1 && t !== 3) r = e;
          else return v(d[e], t);
          return (
            n === !0
              ? (r = r.toUpperCase())
              : n === !1 && (r = r.toLowerCase()),
            S(r.charCodeAt(0))
          );
        }
        function x(e) {
          return e <= 31 || (e >= 127 && e <= 159);
        }
        function S(e) {
          return x(e)
            ? 65280 | e
            : e >= 0 && e <= 255
              ? e
              : e >= 256 && e <= 1114111
                ? 16777216 | e
                : null;
        }
        function C(e, t) {
          return v(u[e], t);
        }
        var w = function (e, t) {
          if (!t) return !1;
          var n = t.indexOf(`U+`);
          return (
            n === -1 ||
            e !== parseInt(t.substring(n + 2), 16) ||
            (e >= 65 && e <= 90) ||
            (e >= 48 && e <= 57)
          );
        };
        ((this.press = function (e) {
          if (e !== null) {
            if (!n.pressed[e] && ((n.pressed[e] = !0), n.onkeydown)) {
              var t = n.onkeydown(e);
              return (
                (m[e] = t),
                window.clearTimeout(g),
                window.clearInterval(_),
                f[e] ||
                  (g = window.setTimeout(function () {
                    _ = window.setInterval(function () {
                      (n.onkeyup(e), n.onkeydown(e));
                    }, 50);
                  }, 500)),
                t
              );
            }
            return m[e] || !1;
          }
        }),
          (this.release = function (e) {
            n.pressed[e] &&
              (delete n.pressed[e],
              delete p[e],
              window.clearTimeout(g),
              window.clearInterval(_),
              e !== null && n.onkeyup && n.onkeyup(e));
          }),
          (this.type = function (e) {
            for (var t = 0; t < e.length; t++) {
              var r = S(e.codePointAt ? e.codePointAt(t) : e.charCodeAt(t));
              (n.press(r), n.release(r));
            }
          }),
          (this.reset = function () {
            for (var e in n.pressed) n.release(parseInt(e));
            l = [];
          }));
        var T = function (e, t, r) {
            var i = r.modifiers[e],
              a = n.modifiers[e],
              o;
            if (t.indexOf(r.keysym) === -1) {
              if (a && i === !1) for (o = 0; o < t.length; o++) n.release(t[o]);
              else if (!a && i) {
                for (o = 0; o < t.length; o++) if (n.pressed[t[o]]) return;
                var s = t[0];
                (r.keysym && (p[s] = !0), n.press(s));
              }
            }
          },
          E = function (e) {
            (T(`alt`, [65513, 65514, 65027], e),
              T(`shift`, [65505, 65506], e),
              T(`ctrl`, [65507, 65508], e),
              T(`meta`, [65511, 65512], e),
              T(`hyper`, [65515, 65516], e),
              (n.modifiers = e.modifiers));
          },
          D = function () {
            for (var e in n.pressed) if (!p[e]) return !1;
            return !0;
          };
        function O() {
          var e = A();
          if (!e) return !1;
          var t;
          do ((t = e), (e = A()));
          while (e !== null);
          return (D() && n.reset(), t.defaultPrevented);
        }
        var k = function (e) {
            n.modifiers.ctrl &&
              n.modifiers.alt &&
              ((e >= 65 && e <= 90) ||
                (e >= 97 && e <= 122) ||
                ((e <= 255 || (e & 4278190080) == 16777216) &&
                  (n.release(65507),
                  n.release(65508),
                  n.release(65513),
                  n.release(65514))));
          },
          A = function () {
            var e = l[0];
            if (!e) return null;
            if (e instanceof o) {
              var t = null,
                r = [];
              if (e.keysym === 65511 || e.keysym === 65512) {
                if (l.length === 1) return null;
                if (l[1].keysym !== e.keysym) {
                  if (!l[1].modifiers.meta) return l.shift();
                } else if (l[1] instanceof o) return l.shift();
              }
              if (
                (e.reliable
                  ? ((t = e.keysym), (r = l.splice(0, 1)))
                  : l[1] instanceof s
                    ? ((t = l[1].keysym), (r = l.splice(0, 2)))
                    : l[1] && ((t = e.keysym), (r = l.splice(0, 1))),
                r.length > 0)
              ) {
                if ((E(e), t)) {
                  k(t);
                  var a = !n.press(t);
                  ((h[e.keyCode] = t), e.keyupReliable || n.release(t));
                  for (var u = 0; u < r.length; u++) r[u].defaultPrevented = a;
                }
                return e;
              }
            } else if (e instanceof c && !i.keyupUnreliable) {
              var t = e.keysym;
              if (t)
                (n.release(t), delete h[e.keyCode], (e.defaultPrevented = !0));
              else return (n.reset(), e);
              return (E(e), l.shift());
            } else return l.shift();
            return null;
          },
          j = function (e) {
            return `location` in e
              ? e.location
              : `keyLocation` in e
                ? e.keyLocation
                : 0;
          },
          M = function (e) {
            return !e[r] && ((e[r] = !0), !0);
          },
          N = function (e) {
            if (n.onkeydown && M(e)) {
              var t = new o(e);
              t.keyCode !== 229 && (l.push(t), O() && e.preventDefault());
            }
          },
          P = function (e) {
            (n.onkeydown || n.onkeyup) &&
              M(e) &&
              (l.push(new s(e)), O() && e.preventDefault());
          },
          F = function (e) {
            n.onkeyup && M(e) && (e.preventDefault(), l.push(new c(e)), O());
          };
        ((this.listenTo = function (e) {
          (e.addEventListener(`keydown`, N.bind(this), !0),
            e.addEventListener(`keypress`, P.bind(this), !0),
            e.addEventListener(`keyup`, F.bind(this), !0));
        }),
          e && n.listenTo(e),
          (this.interpretKeyEvent = function (e) {
            switch (e.type) {
              case `keydown`:
                N(e);
                break;
              case `keyup`:
                F(e);
                break;
              case `keypress`:
                P(e);
            }
          }),
          (this.newKeyEvent = (e) => new a(e)),
          (this.newKeydownEvent = (e) => new o(e)),
          (this.newKeyupEvent = (e) => new c(e)));
      }),
      (t.Keyboard._nextID = 0),
      (t.Keyboard.ModifierState = function () {
        ((this.shift = !1),
          (this.ctrl = !1),
          (this.alt = !1),
          (this.meta = !1),
          (this.hyper = !1));
      }),
      (t.Keyboard.ModifierState.fromKeyboardEvent = function (e) {
        var n = new t.Keyboard.ModifierState();
        return (
          (n.shift = e.shiftKey),
          (n.ctrl = e.ctrlKey),
          (n.alt = e.altKey),
          (n.meta = e.metaKey),
          e.getModifierState &&
            (n.hyper =
              e.getModifierState(`OS`) ||
              e.getModifierState(`Super`) ||
              e.getModifierState(`Hyper`) ||
              e.getModifierState(`Win`)),
          n
        );
      }),
      (n = t.Keyboard));
  }))();
}
var i, a, o, s, c, l, u, d, f, p, m, h, g, _;
function v() {
  return (v = e(() => {
    (r(),
      (i = 10),
      (a = 19),
      (o = (function (e) {
        return (
          (e[(e.MOVE = 1)] = `MOVE`),
          (e[(e.SCROLL = 2)] = `SCROLL`),
          (e[(e.KEY_DOWN = 3)] = `KEY_DOWN`),
          (e[(e.KEY_UP = 4)] = `KEY_UP`),
          e
        );
      })({})),
      (s = (function (e) {
        return (
          (e[(e.XK_ISO_Level3_Shift = 65027)] = `XK_ISO_Level3_Shift`),
          (e[(e.XK_Mode_switch = 65406)] = `XK_Mode_switch`),
          (e[(e.XK_Control_L = 65507)] = `XK_Control_L`),
          (e[(e.XK_Control_R = 65508)] = `XK_Control_R`),
          (e[(e.XK_Meta_L = 65511)] = `XK_Meta_L`),
          (e[(e.XK_Meta_R = 65512)] = `XK_Meta_R`),
          (e[(e.XK_Alt_L = 65513)] = `XK_Alt_L`),
          (e[(e.XK_Alt_R = 65514)] = `XK_Alt_R`),
          (e[(e.XK_Super_L = 65515)] = `XK_Super_L`),
          (e[(e.XK_Super_R = 65516)] = `XK_Super_R`),
          e
        );
      })({})),
      (c = (function (e) {
        return ((e.OBSERVE = `observe`), (e.CONTROL = `control`), e);
      })({})),
      (l = (function (e) {
        return (
          (e.MESSAGE = `message`),
          (e.ERROR = `error`),
          (e.MODE_CHANGE = `modechange`),
          (e.STREAMING = `streaming`),
          (e.DATA_OPENED = `dataopened`),
          (e.DATA_CLOSED = `dataclosed`),
          (e.CONNECTED = `connected`),
          (e.DISCONNECTED = `disconnected`),
          e
        );
      })({})),
      (u = (e) => typeof e == `object` && !!e && !Array.isArray(e)),
      (d = (e) =>
        u(e) && e.event === `control/clipboard` && typeof e.text == `string`),
      (f = (e) => u(e) && e.event === `control/locked`),
      (p = (e) => u(e) && e.event === `control/release`),
      (m = (e) => d(e) || f(e) || p(e) || u(e)),
      (h = 118),
      (g = 200),
      (_ = class e {
        stream = null;
        mode = c.OBSERVE;
        peerConnection = null;
        dataChannel = null;
        _peerURL;
        _additionalHeaders = null;
        _peerFetch;
        _invertScroll = !0;
        _onPeerDidResolve = [];
        _onPeerDidRejection = [];
        _peerTimeout = 0;
        _listeners = {
          [l.CONNECTED]: [],
          [l.DISCONNECTED]: [],
          [l.MESSAGE]: [],
          [l.ERROR]: [],
          [l.DATA_OPENED]: [],
          [l.DATA_CLOSED]: [],
          [l.STREAMING]: [],
          [l.MODE_CHANGE]: [],
        };
        keyboard = new n();
        _sendEvent;
        _onContextMenu;
        keyEventSource = null;
        mouseEventSource = null;
        _wheelThrottle = !1;
        _clipboardSyncInProgress = !1;
        _clipboardSyncWaiter = null;
        _keyEventBuffer = [];
        _lastClipboardText = null;
        constructor(e = ``, t = null, n = fetch.bind(globalThis)) {
          ((this._peerURL = e),
            (this._additionalHeaders = t),
            (this._peerFetch = n),
            (this.keyboard.onkeydown = this.keyDown.bind(this)),
            (this.keyboard.onkeyup = this.keyUp.bind(this)),
            (this._sendEvent = this.sendEvent.bind(this)),
            (this._onContextMenu = this.onContextMenu.bind(this)));
        }
        get peerURL() {
          return this._peerURL;
        }
        set peerURL(e) {
          (this.disconnect(), (this._peerURL = e));
        }
        get additionalHeaders() {
          return this._additionalHeaders;
        }
        set additionalHeaders(e) {
          (this.disconnect(), (this._additionalHeaders = e));
        }
        connect(e = 2e3) {
          return (
            setTimeout(() => this._createPeer()),
            (this._peerTimeout ||= window.setTimeout(
              () =>
                this._handlePeerDidRejection(
                  Error(
                    `The connection timed‑out while waiting for the peer to respond.`,
                  ),
                ),
              e,
            )),
            new Promise((e, t) => {
              (this._onPeerDidResolve.push(e),
                this._onPeerDidRejection.push(t));
            })
          );
        }
        disconnect() {
          (this.dataChannel?.close(),
            (this.dataChannel = null),
            this.peerConnection?.close(),
            (this.peerConnection = null),
            this._emit(l.DISCONNECTED, this));
        }
        setMode(e) {
          switch (e) {
            case c.CONTROL:
              this._requestControl();
              break;
            case c.OBSERVE:
              this._releaseControl();
              break;
            default:
              throw Error(`Invalid client mode "${e}" specified.`);
          }
        }
        sendData(e, t) {
          if (this.mode !== c.CONTROL || !this.dataChannel) return;
          if (e === `clipboard`) {
            let { text: e } = t;
            this.dataChannel.send(
              JSON.stringify({ event: `control/clipboard`, text: e }),
            );
            return;
          }
          let n, r;
          switch (e) {
            case `mousemove`: {
              let { x: e, y: i } = t;
              ((n = new ArrayBuffer(7)),
                (r = new DataView(n)),
                r.setUint8(0, o.MOVE),
                r.setUint16(1, 4, !0),
                r.setUint16(3, e, !0),
                r.setUint16(5, i, !0));
              break;
            }
            case `wheel`: {
              let { x: e, y: i } = t;
              ((n = new ArrayBuffer(7)),
                (r = new DataView(n)),
                r.setUint8(0, o.SCROLL),
                r.setUint16(1, 4, !0),
                r.setInt16(3, e, !0),
                r.setInt16(5, i, !0));
              break;
            }
            case `keydown`:
            case `mousedown`: {
              let { key: e } = t;
              ((n = new ArrayBuffer(11)),
                (r = new DataView(n)),
                r.setUint8(0, o.KEY_DOWN),
                r.setUint16(1, 8, !0),
                r.setBigUint64(3, BigInt(e), !0));
              break;
            }
            case `keyup`:
            case `mouseup`: {
              let { key: e } = t;
              ((n = new ArrayBuffer(11)),
                (r = new DataView(n)),
                r.setUint8(0, o.KEY_UP),
                r.setUint16(1, 8, !0),
                r.setBigUint64(3, BigInt(e), !0));
              break;
            }
            default:
              console.warn(`Unknown event`, e);
              return;
          }
          this.dataChannel.send(n);
        }
        mouseMoved(t, n) {
          this.sendData(`mousemove`, n ? e.getScaledOffset(t, n) : t);
        }
        mouseDown(e) {
          this.sendData(`mousedown`, { key: e + 1 });
        }
        mouseUp(e) {
          this.sendData(`mouseup`, { key: e + 1 });
        }
        sendMouseEvent(e) {
          switch (e.type) {
            case `mousedown`:
              this.mouseDown(e.button);
              break;
            case `mouseup`:
              this.mouseUp(e.button);
              break;
            case `mousemove`:
              this.mouseMoved(
                { x: e.offsetX, y: e.offsetY },
                e.currentTarget instanceof HTMLVideoElement
                  ? e.currentTarget
                  : void 0,
              );
          }
        }
        sendWheelEvent(e) {
          let { deltaX: t, deltaY: n } = e;
          (e.deltaMode !== 0 && ((t *= a), (n *= a)),
            this._invertScroll && ((t *= -1), (n *= -1)),
            (t = Math.min(Math.max(t, -10), i)),
            (n = Math.min(Math.max(n, -10), i)),
            this.mouseMoved(
              { x: e.offsetX, y: e.offsetY },
              e.currentTarget instanceof HTMLVideoElement
                ? e.currentTarget
                : void 0,
            ),
            this._wheelThrottle ||
              ((this._wheelThrottle = !0),
              this.sendData(`wheel`, { x: t, y: n }),
              setTimeout(() => {
                this._wheelThrottle = !1;
              }, 100)));
        }
        _isPasteKey(e) {
          return (
            e === h &&
            (this.keyboard.modifiers.meta || this.keyboard.modifiers.ctrl)
          );
        }
        async _startSyncClipboard() {
          if (document.hasFocus() && !this._clipboardSyncInProgress) {
            (console.log(`startSyncClipboard`),
              (this._clipboardSyncInProgress = !0));
            try {
              let e = await navigator.clipboard.readText();
              e !== this._lastClipboardText &&
                ((this._lastClipboardText = e),
                this.dataChannel?.send(
                  JSON.stringify({ event: `control/clipboard`, text: e }),
                ),
                console.log(`clipboard sent to remote`),
                setTimeout(() => {
                  this._clipboardSyncWaiter &&=
                    (console.log(`clipboard timeout`),
                    this._clipboardSyncWaiter(),
                    null);
                }, g),
                await new Promise((e) => {
                  this._clipboardSyncWaiter = e;
                }),
                console.log(`clipboard updated`));
            } finally {
              (this._flushKeyEvents(), (this._clipboardSyncInProgress = !1));
            }
          }
        }
        async keyDown(t) {
          (this._pushKeyEvent({
            type: `keydown`,
            key: e.getPlatformKeyCode(t),
          }),
            this._isPasteKey(t) && (await this._startSyncClipboard()),
            !this._clipboardSyncInProgress && this._flushKeyEvents());
        }
        async keyUp(t) {
          (this._pushKeyEvent({ type: `keyup`, key: e.getPlatformKeyCode(t) }),
            !this._clipboardSyncInProgress && this._flushKeyEvents());
        }
        _pushKeyEvent(e) {
          this._keyEventBuffer.push(e);
        }
        _flushKeyEvents() {
          for (let e of this._keyEventBuffer)
            this.sendData(e.type, { key: e.key });
          this._keyEventBuffer = [];
        }
        sendKeyEvent(e) {
          this.mode !== c.OBSERVE && this.keyboard.interpretKeyEvent(e);
        }
        sendEvent(e) {
          (e.preventDefault(),
            e instanceof WheelEvent
              ? this.sendWheelEvent(e)
              : e instanceof MouseEvent
                ? this.sendMouseEvent(e)
                : e instanceof KeyboardEvent && this.sendKeyEvent(e));
        }
        onContextMenu(e) {
          e.preventDefault();
        }
        setKeyEventSource(e) {
          let t = [`keydown`, `keypress`, `keyup`];
          if (this.keyEventSource)
            for (let e of t)
              this.keyEventSource.removeEventListener(e, this._sendEvent, !0);
          if (e) {
            if (
              ((this.keyEventSource =
                typeof e == `string` ? document.querySelector(e) : e),
              !this.keyEventSource)
            ) {
              console.warn(`[NekoClient] Invalid key event source.`);
              return;
            }
            for (let e of t)
              this.keyEventSource.addEventListener(e, this._sendEvent, !0);
          }
        }
        setMouseEventSource(e) {
          let t = [`mousemove`, `mousedown`, `mouseup`, `wheel`];
          if (this.mouseEventSource) {
            for (let e of t)
              this.mouseEventSource.removeEventListener(e, this._sendEvent);
            this.mouseEventSource.removeEventListener(
              `contextmenu`,
              this._onContextMenu,
            );
          }
          if (e) {
            if (
              ((this.mouseEventSource =
                typeof e == `string` ? document.querySelector(e) : e),
              !this.mouseEventSource)
            ) {
              console.warn(`[NekoClient] Invalid mouse event source.`);
              return;
            }
            for (let e of t)
              this.mouseEventSource.addEventListener(e, this._sendEvent);
            this.mouseEventSource.addEventListener(
              `contextmenu`,
              this._onContextMenu,
            );
          }
        }
        addEventListener(e, t) {
          this._listeners[e].push(t);
        }
        removeEventListener(e, t) {
          let n = this._listeners[e].indexOf(t);
          n !== -1 && this._listeners[e].splice(n, 1);
        }
        _emit(e, ...t) {
          for (let n of this._listeners[e]) n(...t);
        }
        _handleDataChannelDidOpen() {
          this.dataChannel &&
            (this._emit(l.DATA_OPENED, this.dataChannel),
            this.addEventListener(l.STREAMING, () =>
              this._emit(l.CONNECTED, this),
            ));
        }
        _handleDataChannelDidClose() {
          this._emit(l.DATA_CLOSED);
        }
        _handleMessage(e) {
          console.log(`_handleMessage`, e);
          let t, n;
          try {
            typeof e.data == `string` && (t = JSON.parse(e.data));
          } catch (e) {
            n = e;
          }
          if (n || !m(t)) {
            this._emit(
              l.ERROR,
              n
                ? n instanceof Error
                  ? n
                  : Error(`Failed to parse message: ${n}`)
                : Error(`Invalid message payload: ${e.data}`),
            );
            return;
          }
          switch ((this._emit(l.MESSAGE, t), t.event)) {
            case `control/clipboard`:
              (console.log(`_handleMessage - control/clipboard`),
                navigator.clipboard
                  .writeText(t.text)
                  .catch((e) => {
                    (console.log(`control/clipboard error`),
                      this._handleError(
                        e instanceof Error
                          ? e
                          : Error(`Pasteboard Error: ${e}`),
                      ));
                  })
                  .finally(() => {
                    (console.log(`control/clipboard finally`),
                      (this._clipboardSyncWaiter &&=
                        (console.log(
                          `control/clipboard finally - _clipboardSyncWaiter`,
                          this._clipboardSyncWaiter,
                        ),
                        this._clipboardSyncWaiter(),
                        null)));
                  }));
              break;
            case `control/locked`:
              this._handleModeDidChange(c.CONTROL);
              break;
            case `control/release`:
              this._handleModeDidChange(c.OBSERVE);
          }
        }
        _handleModeDidChange(e) {
          ((this.mode = e), this._emit(l.MODE_CHANGE, e));
        }
        _handlePeerDidResolve() {
          (this._emit(l.CONNECTED, this),
            setTimeout(() => {
              ((this._listeners.dataopened.length = 0),
                (this._listeners.streaming.length = 0));
            }),
            clearTimeout(this._peerTimeout),
            (this._peerTimeout = 0),
            (this._onPeerDidRejection.length = 0),
            this._onPeerDidResolve.forEach((e) => e(this)),
            (this._onPeerDidResolve.length = 0));
        }
        _handlePeerDidRejection(e) {
          ((this._onPeerDidResolve.length = 0),
            this._onPeerDidRejection.forEach((t) => t(e)),
            (this._onPeerDidRejection.length = 0),
            this._handleError(e));
        }
        _handleStream(e) {
          ((this.stream = e), this._emit(l.STREAMING, e));
        }
        _handlePeerTrack = (e) => {
          if (e.track.kind !== `video`) return;
          let [t] = e.streams;
          t &&
            (this._handleStream(t),
            this.addEventListener(l.DATA_OPENED, () =>
              this._handlePeerDidResolve(),
            ));
        };
        _handleError(e) {
          this._emit(l.ERROR, e);
        }
        _createPeer() {
          (console.assert(
            this.peerConnection === null,
            `WARNING: Client already connected`,
          ),
            (this.peerConnection = new RTCPeerConnection()),
            (this.peerConnection.ontrack = this._handlePeerTrack),
            this.peerConnection.addTransceiver(`audio`),
            this.peerConnection.addTransceiver(`video`),
            (this.dataChannel = this.peerConnection.createDataChannel(``)),
            (this.dataChannel.onmessage = this._handleMessage.bind(this)),
            (this.dataChannel.onopen =
              this._handleDataChannelDidOpen.bind(this)),
            (this.dataChannel.onclose =
              this._handleDataChannelDidClose.bind(this)),
            (this.dataChannel.onerror = (e) =>
              this._handleError(
                `error` in e && e.error instanceof Error
                  ? e.error
                  : Error(`Unknown Data Channel Error: ${JSON.stringify(e)}`),
              )),
            this.peerConnection
              .createOffer()
              .then(
                (e) => (
                  this.peerConnection?.setLocalDescription(e),
                  this._peerFetch(this._peerURL, {
                    method: `POST`,
                    body: e.sdp ?? ``,
                    headers: {
                      "Content-Type": `application/sdp`,
                      ...(this._additionalHeaders ?? {}),
                    },
                  })
                ),
              )
              .then((e) => e.text())
              .then((e) => {
                this.peerConnection
                  ?.setRemoteDescription({ type: `answer`, sdp: e })
                  .catch(this._handlePeerDidRejection.bind(this));
              })
              .catch(this._handlePeerDidRejection.bind(this)));
        }
        _requestControl() {
          this.dataChannel?.send(JSON.stringify({ event: `control/request` }));
        }
        _releaseControl() {
          this.dataChannel?.send(JSON.stringify({ event: `control/release` }));
        }
        static get _isMacOS() {
          return /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform);
        }
        static getPlatformKeyCode(t) {
          if (!e._isMacOS) return t;
          switch (t) {
            case s.XK_Meta_L:
              return s.XK_Control_L;
            case s.XK_Super_L:
              return s.XK_Alt_L;
            case s.XK_Super_R:
              return s.XK_Super_L;
            case s.XK_Alt_L:
              return s.XK_Mode_switch;
            case s.XK_Alt_R:
              return s.XK_ISO_Level3_Shift;
            default:
              return t;
          }
        }
        static getScaledOffset({ x: t, y: n }, r) {
          let { videoWidth: i, videoHeight: a } = r,
            {
              width: o,
              height: s,
              offsetX: c,
              offsetY: l,
            } = e.getVideoContentBounds(r);
          return {
            x: Math.round((i / o) * Math.min(Math.max(t - c, 0), o)),
            y: Math.round((a / s) * Math.min(Math.max(n - l, 0), s)),
          };
        }
        static getVideoContentBounds(e) {
          let { width: t, height: n } = e.getBoundingClientRect(),
            { videoWidth: r, videoHeight: i } = e;
          if (getComputedStyle(e).objectFit !== `contain` || r === 0 || i === 0)
            return { width: t, height: n, offsetX: 0, offsetY: 0 };
          let a = Math.min(t / r, n / i),
            o = r * a,
            s = i * a;
          return {
            width: o,
            height: s,
            offsetX: (t - o) / 2,
            offsetY: (n - s) / 2,
          };
        }
      }));
  }))();
}
function y() {
  return (y = e(() => {
    v();
  }))();
}
export { v as a, _ as i, l as n, c as r, y as t };
//# sourceMappingURL=src-51803043763e.js.map
