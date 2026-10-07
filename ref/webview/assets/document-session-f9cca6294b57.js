import { n as e, o as t, t as n } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $9t as r,
  $Rt as i,
  B7t as a,
  B9t as o,
  Bvt as s,
  F9t as c,
  GJt as l,
  Gvt as u,
  H9t as d,
  I9t as f,
  J9t as p,
  JY as m,
  KJt as h,
  Q9t as g,
  QMt as _,
  QY as v,
  RM as y,
  W9t as b,
  YY as x,
  ZMt as S,
  ZRt as C,
  _en as ee,
  aen as te,
  cX as ne,
  cdn as re,
  cen as ie,
  dX as ae,
  den as w,
  f7t as oe,
  gen as T,
  hen as se,
  ien as ce,
  ikt as le,
  jjt as ue,
  kjt as de,
  lX as fe,
  ldn as pe,
  lkt as me,
  men as he,
  mkt as ge,
  nX as _e,
  pen as ve,
  qY as ye,
  rX as be,
  sen as xe,
  tX as Se,
  uX as Ce,
  z9t as we,
  zM as Te,
} from "./app-shared-122c56612a72.js";
import {
  $Gn as Ee,
  $Kn as De,
  AKn as Oe,
  BGn as ke,
  BKn as Ae,
  CKn as je,
  DCn as Me,
  DKn as Ne,
  ECn as Pe,
  EKn as Fe,
  FGn as Ie,
  FKn as Le,
  GGn as E,
  GKn as Re,
  HKn as ze,
  IGn as Be,
  IKn as Ve,
  JGn as He,
  JKn as Ue,
  KGn as We,
  KKn as Ge,
  LGn as Ke,
  LKn as qe,
  MGn as Je,
  MKn as Ye,
  NGn as Xe,
  NKn as Ze,
  OCn as Qe,
  OKn as $e,
  PGn as et,
  PKn as tt,
  QGn as nt,
  QKn as rt,
  RGn as it,
  RKn as at,
  SKn as ot,
  TCn as st,
  TKn as ct,
  UKn as lt,
  VKn as ut,
  WGn as dt,
  WKn as ft,
  XKn as pt,
  YKn as mt,
  ZKn as ht,
  _Kn as gt,
  aKn as _t,
  aqn as vt,
  bKn as yt,
  cKn as bt,
  dKn as xt,
  eKn as St,
  eqn as Ct,
  fKn as wt,
  gKn as Tt,
  hKn as Et,
  iKn as Dt,
  iqn as Ot,
  jGn as kt,
  jKn as At,
  kKn as jt,
  nKn as Mt,
  nqn as Nt,
  oKn as Pt,
  oqn as Ft,
  pKn as D,
  qGn as O,
  qKn as It,
  rKn as Lt,
  rqn as Rt,
  tKn as zt,
  tqn as Bt,
  uKn as Vt,
  vKn as Ht,
  wCn as Ut,
  xKn as Wt,
  yKn as Gt,
  zGn as Kt,
  zKn as qt,
} from "./app-initial-69cd8dbddec5.js";
import {
  L as Jt,
  W as Yt,
  n as Xt,
  t as Zt,
} from "./CompilerIntrinsics-6c455d02932c.js";
import {
  a as Qt,
  c as $t,
  i as en,
  n as tn,
  o as nn,
  r as rn,
  s as an,
  t as on,
} from "./CancelablePromise-1b4ea2c20d28.js";
var sn = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerSessionTypes`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerFailureReason =
        e.MultiplayerFailureKind =
        e.MultiplayerConnectionState =
          void 0));
    var n;
    (function (e) {
      ((e[(e.IDLE = 0)] = `IDLE`),
        (e[(e.CONNECTING = 1)] = `CONNECTING`),
        (e[(e.SYNCHRONIZING = 2)] = `SYNCHRONIZING`),
        (e[(e.READY = 3)] = `READY`),
        (e[(e.RETRYING = 4)] = `RETRYING`),
        (e[(e.INACTIVE = 5)] = `INACTIVE`),
        (e[(e.SUSPENDED = 6)] = `SUSPENDED`),
        (e[(e.FAILED = 7)] = `FAILED`),
        (e[(e.CLOSED = 8)] = `CLOSED`),
        (e[(e.FAILED_RETRYABLE = 9)] = `FAILED_RETRYABLE`),
        (e[(e.FAILED_NON_RETRYABLE = 10)] = `FAILED_NON_RETRYABLE`),
        (e[(e.SYNCHRONIZED = 11)] = `SYNCHRONIZED`));
    })(n || (e.MultiplayerConnectionState = n = {}));
    var r;
    (function (e) {
      ((e[(e.CONNECTION = 0)] = `CONNECTION`),
        (e[(e.PROTOCOL = 1)] = `PROTOCOL`),
        (e[(e.DOCUMENT_UNAVAILABLE = 2)] = `DOCUMENT_UNAVAILABLE`),
        (e[(e.EDITOR = 3)] = `EDITOR`),
        (e[(e.PERSISTENCE = 4)] = `PERSISTENCE`));
    })(r || (e.MultiplayerFailureKind = r = {}));
    var i;
    (function (e) {
      ((e[(e.UNKNOWN = 0)] = `UNKNOWN`),
        (e[(e.NETWORK = 1)] = `NETWORK`),
        (e[(e.SYNCHRONIZATION_TIMEOUT = 2)] = `SYNCHRONIZATION_TIMEOUT`),
        (e[(e.GRANT_EXPIRED = 3)] = `GRANT_EXPIRED`),
        (e[(e.ACCESS_DENIED = 4)] = `ACCESS_DENIED`),
        (e[(e.INVALID_RESPONSE = 5)] = `INVALID_RESPONSE`),
        (e[(e.HOST_REJECTED = 6)] = `HOST_REJECTED`),
        (e[(e.DOCUMENT_UNAVAILABLE = 7)] = `DOCUMENT_UNAVAILABLE`),
        (e[(e.UPDATE_REJECTED = 8)] = `UPDATE_REJECTED`),
        (e[(e.SERVER_PERSISTENCE = 9)] = `SERVER_PERSISTENCE`),
        (e[(e.CHECKPOINT = 10)] = `CHECKPOINT`),
        (e[(e.LOCAL_PERSISTENCE = 11)] = `LOCAL_PERSISTENCE`),
        (e[(e.EDITOR = 12)] = `EDITOR`));
    })(i || (e.MultiplayerFailureReason = i = {}));
  }),
  cn = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/OAIMultiplayerConnectionService`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.OAIMultiplayerConnectionFailureReason = void 0));
    var n;
    (function (e) {
      ((e[(e.UNKNOWN = 0)] = `UNKNOWN`),
        (e[(e.RETRYABLE = 1)] = `RETRYABLE`),
        (e[(e.GRANT_EXPIRED = 2)] = `GRANT_EXPIRED`),
        (e[(e.ADMISSION_DENIED = 3)] = `ADMISSION_DENIED`),
        (e[(e.INVALID_RESPONSE = 4)] = `INVALID_RESPONSE`),
        (e[(e.HOST_REJECTED = 5)] = `HOST_REJECTED`));
    })(n || (e.OAIMultiplayerConnectionFailureReason = n = {}));
  }),
  ln,
  un,
  dn,
  fn,
  pn;
function mn() {
  return (mn = e(() => {
    (Ue(),
      ut(),
      at(),
      Bt(),
      Ot(),
      Ze(),
      (ln = 3e4),
      (un = class extends Rt {
        constructor(e) {
          (super(),
            (this.doc = e),
            (this.clientID = e.clientID),
            (this.states = new Map()),
            (this.meta = new Map()),
            (this._checkInterval = setInterval(
              () => {
                let e = qe();
                this.getLocalState() !== null &&
                  15e3 <= e - this.meta.get(this.clientID).lastUpdated &&
                  this.setLocalState(this.getLocalState());
                let t = [];
                (this.meta.forEach((n, r) => {
                  r !== this.clientID &&
                    3e4 <= e - n.lastUpdated &&
                    this.states.has(r) &&
                    t.push(r);
                }),
                  t.length > 0 && dn(this, t, `timeout`));
              },
              Ct(ln / 10),
            )),
            e.on(`destroy`, () => {
              this.destroy();
            }),
            this.setLocalState({}));
        }
        destroy() {
          (this.emit(`destroy`, [this]),
            this.setLocalState(null),
            super.destroy(),
            clearInterval(this._checkInterval));
        }
        getLocalState() {
          return this.states.get(this.clientID) || null;
        }
        setLocalState(e) {
          let t = this.clientID,
            n = this.meta.get(t),
            r = n === void 0 ? 0 : n.clock + 1,
            i = this.states.get(t);
          (e === null ? this.states.delete(t) : this.states.set(t, e),
            this.meta.set(t, { clock: r, lastUpdated: qe() }));
          let a = [],
            o = [],
            s = [],
            c = [];
          (e === null
            ? c.push(t)
            : i == null
              ? e != null && a.push(t)
              : (o.push(t), Ye(i, e) || s.push(t)),
            (a.length > 0 || s.length > 0 || c.length > 0) &&
              this.emit(`change`, [
                { added: a, updated: s, removed: c },
                `local`,
              ]),
            this.emit(`update`, [
              { added: a, updated: o, removed: c },
              `local`,
            ]));
        }
        setLocalStateField(e, t) {
          let n = this.getLocalState();
          n !== null && this.setLocalState({ ...n, [e]: t });
        }
        getStates() {
          return this.states;
        }
      }),
      (dn = (e, t, n) => {
        let r = [];
        for (let n = 0; n < t.length; n++) {
          let i = t[n];
          if (e.states.has(i)) {
            if ((e.states.delete(i), i === e.clientID)) {
              let t = e.meta.get(i);
              e.meta.set(i, { clock: t.clock + 1, lastUpdated: qe() });
            }
            r.push(i);
          }
        }
        r.length > 0 &&
          (e.emit(`change`, [{ added: [], updated: [], removed: r }, n]),
          e.emit(`update`, [{ added: [], updated: [], removed: r }, n]));
      }),
      (fn = (e, t, n = e.states) => {
        let r = t.length,
          i = It();
        ht(i, r);
        for (let a = 0; a < r; a++) {
          let r = t[a],
            o = n.get(r) || null,
            s = e.meta.get(r).clock;
          (ht(i, r), ht(i, s), pt(i, JSON.stringify(o)));
        }
        return mt(i);
      }),
      (pn = (e, t, n) => {
        let r = qt(t),
          i = qe(),
          a = [],
          o = [],
          s = [],
          c = [],
          l = lt(r);
        for (let t = 0; t < l; t++) {
          let t = lt(r),
            n = lt(r),
            l = JSON.parse(ze(r)),
            u = e.meta.get(t),
            d = e.states.get(t),
            f = u === void 0 ? 0 : u.clock;
          (f < n || (f === n && l === null && e.states.has(t))) &&
            (l === null
              ? t === e.clientID && e.getLocalState() != null
                ? n++
                : e.states.delete(t)
              : e.states.set(t, l),
            e.meta.set(t, { clock: n, lastUpdated: i }),
            u === void 0 && l !== null
              ? a.push(t)
              : u !== void 0 && l === null
                ? c.push(t)
                : l !== null && (Ye(l, d) || s.push(t), o.push(t)));
        }
        ((a.length > 0 || s.length > 0 || c.length > 0) &&
          e.emit(`change`, [{ added: a, updated: s, removed: c }, n]),
          (a.length > 0 || o.length > 0 || c.length > 0) &&
            e.emit(`update`, [{ added: a, updated: o, removed: c }, n]));
      }));
  }))();
}
var hn, gn, _n, vn;
function yn() {
  return (yn = e(() => {
    ((hn = /[\uD800-\uDBFF]/),
      (gn = /[\uDC00-\uDFFF]/),
      (_n = (e, t) => {
        let n = 0,
          r = 0;
        for (; n < e.length && n < t.length && e[n] === t[n]; ) n++;
        for (
          n > 0 && hn.test(e[n - 1]) && n--;
          r + n < e.length &&
          r + n < t.length &&
          e[e.length - r - 1] === t[t.length - r - 1];

        )
          r++;
        return (
          r > 0 && gn.test(e[e.length - r]) && r--,
          {
            index: n,
            remove: e.length - n - r,
            insert: t.slice(n, t.length - r),
          }
        );
      }),
      (vn = _n));
  }))();
}
var k;
function bn() {
  return (bn = e(() => {
    (b(), (k = new we(`y-sync`)), new we(`y-undo`), new we(`yjs-cursor`));
  }))();
}
var A, xn, Sn, Cn, wn, Tn, En, Dn, On;
function kn() {
  return (kn = e(() => {
    (De(),
      (A = (e, t) => (e >>> t) | (e << (32 - t))),
      (xn = (e) => A(e, 2) ^ A(e, 13) ^ A(e, 22)),
      (Sn = (e) => A(e, 6) ^ A(e, 11) ^ A(e, 25)),
      (Cn = (e) => A(e, 7) ^ A(e, 18) ^ (e >>> 3)),
      (wn = (e) => A(e, 17) ^ A(e, 19) ^ (e >>> 10)),
      (Tn = new Uint32Array([
        1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993,
        2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987,
        1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774,
        264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986,
        2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711,
        113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291,
        1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411,
        3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344,
        430227734, 506948616, 659060556, 883997877, 958139571, 1322822218,
        1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424,
        2428436474, 2756734187, 3204031479, 3329325298,
      ])),
      (En = new Uint32Array([
        1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924,
        528734635, 1541459225,
      ])),
      (Dn = class {
        constructor() {
          let e = new ArrayBuffer(320);
          ((this._H = new Uint32Array(e, 0, 8)),
            this._H.set(En),
            (this._W = new Uint32Array(e, 64, 64)));
        }
        _updateHash() {
          let e = this._H,
            t = this._W;
          for (let e = 16; e < 64; e++)
            t[e] = wn(t[e - 2]) + t[e - 7] + Cn(t[e - 15]) + t[e - 16];
          let n = e[0],
            r = e[1],
            i = e[2],
            a = e[3],
            o = e[4],
            s = e[5],
            c = e[6],
            l = e[7];
          for (let e = 0, u, d; e < 64; e++)
            ((u = (l + Sn(o) + ((o & s) ^ (~o & c)) + Tn[e] + t[e]) >>> 0),
              (d = (xn(n) + ((n & r) ^ (n & i) ^ (r & i))) >>> 0),
              (l = c),
              (c = s),
              (s = o),
              (o = (a + u) >>> 0),
              (a = i),
              (i = r),
              (r = n),
              (n = (u + d) >>> 0));
          ((e[0] += n),
            (e[1] += r),
            (e[2] += i),
            (e[3] += a),
            (e[4] += o),
            (e[5] += s),
            (e[6] += c),
            (e[7] += l));
        }
        digest(e) {
          let t = 0;
          for (; t + 56 <= e.length; ) {
            let n = 0;
            for (; n < 16 && t + 3 < e.length; n++)
              this._W[n] =
                (e[t++] << 24) | (e[t++] << 16) | (e[t++] << 8) | e[t++];
            if (t % 64 != 0) {
              for (this._W.fill(0, n, 16); t < e.length; )
                ((this._W[n] |= e[t] << ((3 - (t % 4)) * 8)), t++);
              this._W[n] |= 128 << ((3 - (t % 4)) * 8);
            }
            this._updateHash();
          }
          let n = t % 64 != 0;
          this._W.fill(0, 0, 16);
          let r = 0;
          for (; t < e.length; r++)
            for (let n = 3; n >= 0 && t < e.length; n--)
              this._W[r] |= e[t++] << (n * 8);
          (n ||
            (this._W[r - (t % 4 == 0 ? 0 : 1)] |= 128 << ((3 - (t % 4)) * 8)),
            (this._W[14] = e.byteLength / rt),
            (this._W[15] = e.byteLength * 8),
            this._updateHash());
          let i = new Uint8Array(32);
          for (let e = 0; e < this._H.length; e++)
            for (let t = 0; t < 4; t++)
              i[e * 4 + t] = this._H[e] >>> ((3 - t) * 8);
          return i;
        }
      }),
      (On = (e) => new Dn().digest(e)));
  }))();
}
var An, jn;
function Mn() {
  return (Mn = e(() => {
    (kn(),
      Oe(),
      (An = (e) => {
        for (let t = 6; t < e.length; t++) e[t % 6] = e[t % 6] ^ e[t];
        return e.slice(0, 6);
      }),
      (jn = (e) => At(An(On(jt(e))))));
  }))();
}
var Nn,
  Pn,
  Fn,
  In,
  Ln,
  Rn,
  zn,
  Bn,
  Vn,
  Hn,
  Un,
  Wn,
  Gn,
  Kn,
  qn,
  Jn,
  Yn,
  Xn,
  Zn,
  Qn,
  $n,
  er,
  tr;
function nr() {
  return (nr = e(() => {
    (Bt(),
      Le(),
      yn(),
      ft(),
      bn(),
      Gt(),
      vt(),
      Mn(),
      (Nn = () => ({ mapping: new Map(), isOMark: new Map() })),
      (Pn = (e, t) =>
        t === void 0
          ? !e.deleted
          : t.sv.has(e.id.client) &&
            t.sv.get(e.id.client) > e.id.clock &&
            !yt(t.ds, e.id)),
      (Fn = (e, t, n, r, i, a) => {
        let o = n.mapping.get(e);
        if (o === void 0) {
          if (e instanceof E) return In(e, t, n, r, i, a);
          throw Re();
        }
        return o;
      }),
      (In = (e, t, n, r, i, a) => {
        let o = [],
          s = (e) => {
            if (e instanceof E) {
              let s = Fn(e, t, n, r, i, a);
              s !== null && o.push(s);
            } else {
              let s = e._item.right?.content?.type;
              s instanceof dt &&
                !s._item.deleted &&
                s._item.id.client === s.doc.clientID &&
                (e.applyDelta([{ retain: e.length }, ...s.toDelta()]),
                s.doc.transact((e) => {
                  s._item.delete(e);
                }));
              let c = Ln(e, t, n, r, i, a);
              c !== null &&
                c.forEach((e) => {
                  e !== null && o.push(e);
                });
            }
          };
        r === void 0 || i === void 0
          ? e.toArray().forEach(s)
          : $e(e, new Kt(i.ds, r.sv)).forEach(s);
        try {
          let s = e.getAttributes(r);
          r !== void 0 &&
            (Pn(e._item, r)
              ? Pn(e._item, i) ||
                (s.ychange = a ? a(`added`, e._item.id) : { type: `added` })
              : (s.ychange = a
                  ? a(`removed`, e._item.id)
                  : { type: `removed` }));
          let c = t.node(e.nodeName, s, o);
          return (n.mapping.set(e, c), c);
        } catch {
          return (
            e.doc.transact((t) => {
              e._item.delete(t);
            }, k),
            n.mapping.delete(e),
            null
          );
        }
      }),
      (Ln = (e, t, n, r, i, a) => {
        let o = [],
          s = e.toDelta(r, i, a);
        try {
          for (let e = 0; e < s.length; e++) {
            let n = s[e];
            o.push(t.text(n.insert, Qn(n.attributes, t)));
          }
        } catch {
          return (
            e.doc.transact((t) => {
              e._item.delete(t);
            }, k),
            null
          );
        }
        return o;
      }),
      (Rn = (e, t) => {
        let n = new O(),
          r = e.map((e) => ({ insert: e.text, attributes: $n(e.marks, t) }));
        return (n.applyDelta(r), t.mapping.set(n, e), n);
      }),
      (zn = (e, t) => {
        let n = new E(e.type.name);
        for (let t in e.attrs) {
          let r = e.attrs[t];
          r !== null && t !== `ychange` && n.setAttribute(t, r);
        }
        return (
          n.insert(
            0,
            Un(e).map((e) => Bn(e, t)),
          ),
          t.mapping.set(n, e),
          n
        );
      }),
      (Bn = (e, t) => (e instanceof Array ? Rn(e, t) : zn(e, t))),
      (Vn = (e) => typeof e == `object` && !!e),
      (Hn = (e, t) => {
        let n = Object.keys(e).filter((t) => e[t] !== null),
          r =
            n.length ===
            (t == null
              ? 0
              : Object.keys(t).filter((e) => t[e] !== null).length);
        for (let i = 0; i < n.length && r; i++) {
          let a = n[i],
            o = e[a],
            s = t[a];
          r = a === `ychange` || o === s || (Vn(o) && Vn(s) && Hn(o, s));
        }
        return r;
      }),
      (Un = (e) => {
        let t = e.content.content,
          n = [];
        for (let e = 0; e < t.length; e++) {
          let r = t[e];
          if (r.isText) {
            let r = [];
            for (let n = t[e]; e < t.length && n.isText; n = t[++e]) r.push(n);
            (e--, n.push(r));
          } else n.push(r);
        }
        return n;
      }),
      (Wn = (e, t) => {
        let n = e.toDelta();
        return (
          n.length === t.length &&
          n.every(
            (e, n) =>
              e.insert === t[n].text &&
              Ve(e.attributes || {}).length === t[n].marks.length &&
              tt(e.attributes, (e, r) => {
                let i = Zn(r),
                  a = t[n].marks;
                return Hn(e, a.find((e) => e.type.name === i)?.attrs);
              }),
          )
        );
      }),
      (Gn = (e, t) => {
        if (e instanceof E && !(t instanceof Array) && tr(e, t)) {
          let n = Un(t);
          return (
            e._length === n.length &&
            Hn(e.getAttributes(), t.attrs) &&
            e.toArray().every((e, t) => Gn(e, n[t]))
          );
        }
        return e instanceof O && t instanceof Array && Wn(e, t);
      }),
      (Kn = (e, t) =>
        e === t ||
        (e instanceof Array &&
          t instanceof Array &&
          e.length === t.length &&
          e.every((e, n) => t[n] === e))),
      (qn = (e, t, n) => {
        let r = e.toArray(),
          i = Un(t),
          a = i.length,
          o = r.length,
          s = Nt(o, a),
          c = 0,
          l = 0,
          u = !1;
        for (; c < s; c++) {
          let e = r[c],
            t = i[c];
          if (Kn(n.mapping.get(e), t)) u = !0;
          else if (!Gn(e, t)) break;
        }
        for (; c + l < s; l++) {
          let e = r[o - l - 1],
            t = i[a - l - 1];
          if (Kn(n.mapping.get(e), t)) u = !0;
          else if (!Gn(e, t)) break;
        }
        return { equalityFactor: c + l, foundMappedChild: u };
      }),
      (Jn = (e) => {
        let t = ``,
          n = e._start,
          r = {};
        for (; n !== null; )
          (n.deleted ||
            (n.countable && n.content instanceof Xe
              ? (t += n.content.str)
              : n.content instanceof Je && (r[n.content.key] = null)),
            (n = n.right));
        return { str: t, nAttrs: r };
      }),
      (Yn = (e, t, n) => {
        n.mapping.set(e, t);
        let { nAttrs: r, str: i } = Jn(e),
          a = t.map((e) => ({
            insert: e.text,
            attributes: Object.assign({}, r, $n(e.marks, n)),
          })),
          {
            insert: o,
            remove: s,
            index: c,
          } = vn(i, a.map((e) => e.insert).join(``));
        (e.delete(c, s),
          e.insert(c, o),
          e.applyDelta(
            a.map((e) => ({
              retain: e.insert.length,
              attributes: e.attributes,
            })),
          ));
      }),
      (Xn = /(.*)(--[a-zA-Z0-9+/=]{8})$/),
      (Zn = (e) => Xn.exec(e)?.[1] ?? e),
      (Qn = (e, t) => {
        let n = [];
        for (let r in e) n.push(t.mark(Zn(r), e[r]));
        return n;
      }),
      ($n = (e, t) => {
        let n = {};
        return (
          e.forEach((e) => {
            if (e.type.name !== `ychange`) {
              let r = Ft(t.isOMark, e.type, () => !e.type.excludes(e.type));
              n[r ? `${e.type.name}--${jn(e.toJSON())}` : e.type.name] =
                e.attrs;
            }
          }),
          n
        );
      }),
      (er = (e, t, n, r) => {
        if (t instanceof E && t.nodeName !== n.type.name)
          throw Error(`node name mismatch!`);
        if ((r.mapping.set(t, n), t instanceof E)) {
          let e = t.getAttributes(),
            r = n.attrs;
          for (let n in r)
            r[n] === null
              ? t.removeAttribute(n)
              : e[n] !== r[n] && n !== `ychange` && t.setAttribute(n, r[n]);
          for (let n in e) r[n] === void 0 && t.removeAttribute(n);
        }
        let i = Un(n),
          a = i.length,
          o = t.toArray(),
          s = o.length,
          c = Nt(a, s),
          l = 0,
          u = 0;
        for (; l < c; l++) {
          let e = o[l],
            t = i[l];
          if (!Kn(r.mapping.get(e), t)) {
            if (Gn(e, t)) r.mapping.set(e, t);
            else break;
          }
        }
        for (; u + l < c; u++) {
          let e = o[s - u - 1],
            t = i[a - u - 1];
          if (!Kn(r.mapping.get(e), t)) {
            if (Gn(e, t)) r.mapping.set(e, t);
            else break;
          }
        }
        e.transact(() => {
          for (; s - l - u > 0 && a - l - u > 0; ) {
            let n = o[l],
              c = i[l],
              d = o[s - u - 1],
              f = i[a - u - 1];
            if (n instanceof O && c instanceof Array)
              (Wn(n, c) || Yn(n, c, r), (l += 1));
            else {
              let i = n instanceof E && tr(n, c),
                a = d instanceof E && tr(d, f);
              if (i && a) {
                let e = qn(n, c, r),
                  t = qn(d, f, r);
                e.foundMappedChild && !t.foundMappedChild
                  ? (a = !1)
                  : (!e.foundMappedChild && t.foundMappedChild) ||
                      e.equalityFactor < t.equalityFactor
                    ? (i = !1)
                    : (a = !1);
              }
              i
                ? (er(e, n, c, r), (l += 1))
                : a
                  ? (er(e, d, f, r), (u += 1))
                  : (r.mapping.delete(t.get(l)),
                    t.delete(l, 1),
                    t.insert(l, [Bn(c, r)]),
                    (l += 1));
            }
          }
          let n = s - l - u;
          if (
            (s === 1 && a === 0 && o[0] instanceof O
              ? (r.mapping.delete(o[0]), o[0].delete(0, o[0].length))
              : n > 0 &&
                (t.slice(l, l + n).forEach((e) => r.mapping.delete(e)),
                t.delete(l, n)),
            l + u < a)
          ) {
            let e = [];
            for (let t = l; t < a - u; t++) e.push(Bn(i[t], r));
            t.insert(l, e);
          }
        }, k);
      }),
      (tr = (e, t) => !(t instanceof Array) && e.nodeName === t.type.name));
  }))();
}
var rr, ir, ar, or;
function sr() {
  return (sr = e(() => {
    (nr(),
      Gt(),
      ee(),
      ft(),
      (rr = (e, t, n) => {
        if (e === 0) return zt(t, 0, t.length === 0 ? -1 : 0);
        let r = t._first === null ? null : t._first.content.type;
        for (; r !== null && t !== r; ) {
          if (r instanceof O) {
            if (r._length >= e) return zt(r, e, t.length === 0 ? -1 : 0);
            if (((e -= r._length), r._item !== null && r._item.next !== null))
              r = r._item.next.content.type;
            else {
              do ((r = r._item === null ? null : r._item.parent), e--);
              while (
                r !== t &&
                r !== null &&
                r._item !== null &&
                r._item.next === null
              );
              r !== null &&
                r !== t &&
                (r = r._item === null ? null : r._item.next.content.type);
            }
          } else {
            let i = (n.get(r) || { nodeSize: 0 }).nodeSize;
            if (r._first !== null && e < i) ((r = r._first.content.type), e--);
            else {
              if (e === 1 && r._length === 0 && i > 1)
                return new it(
                  r._item === null ? null : r._item.id,
                  r._item === null ? Ht(r) : null,
                  null,
                );
              if (((e -= i), r._item !== null && r._item.next !== null))
                r = r._item.next.content.type;
              else {
                if (e === 0)
                  return (
                    (r = r._item === null ? r : r._item.parent),
                    new it(
                      r._item === null ? null : r._item.id,
                      r._item === null ? Ht(r) : null,
                      null,
                    )
                  );
                do ((r = r._item.parent), e--);
                while (r !== t && r._item.next === null);
                r !== t && (r = r._item.next.content.type);
              }
            }
          }
          if (r === null) throw Ge();
          if (e === 0 && r.constructor !== O && r !== t)
            return ir(r._item.parent, r._item);
        }
        return zt(t, t._length, t.length === 0 ? -1 : 0);
      }),
      (ir = (e, t) => {
        let n = null,
          r = null;
        return (
          e._item === null
            ? (r = Ht(e))
            : (n = Ee(e._item.id.client, e._item.id.clock)),
          new it(n, r, t.id)
        );
      }),
      (ar = (e, t, n, r) => {
        let i = nt(n, e);
        if (i === null || (i.type !== t && !Wt(t, i.type._item))) return null;
        let a = i.type,
          o = 0;
        if (a.constructor === O) o = i.index;
        else if (a._item === null || !a._item.deleted) {
          let e = a._first,
            t = 0;
          for (; t < a._length && t < i.index && e !== null; ) {
            if (!e.deleted) {
              let n = e.content.type;
              (t++,
                n instanceof O ? (o += n._length) : (o += r.get(n).nodeSize));
            }
            e = e.right;
          }
          o += 1;
        }
        for (; a !== t && a._item !== null; ) {
          let e = a._item.parent;
          if (e._item === null || !e._item.deleted) {
            o += 1;
            let t = e._first;
            for (; t !== null; ) {
              let e = t.content.type;
              if (e === a) break;
              (t.deleted ||
                (e instanceof O ? (o += e._length) : (o += r.get(e).nodeSize)),
                (t = t.right));
            }
          }
          a = e;
        }
        return o - 1;
      }),
      (or = (e, t) => {
        let n = Nn(),
          r = e
            .toArray()
            .map((e) => In(e, t, n))
            .filter((e) => e !== null);
        return {
          doc: t.topNodeType.create(null, w.fromArray(r)),
          meta: n,
          mapping: n.mapping,
        };
      }));
  }))();
}
var cr, lr;
function ur() {
  return (ur = e(() => {
    (Gt(),
      (cr = new Set([`paragraph`])),
      (lr = (e, t) =>
        !(e instanceof Ke) ||
        !(e.content instanceof et) ||
        !(
          e.content.type instanceof dt ||
          (e.content.type instanceof E && t.has(e.content.type.nodeName))
        ) ||
        e.content.type._length === 0));
  }))();
}
var dr = n((e, t) => {
  t.exports = r;
  function n(e) {
    return e instanceof Buffer
      ? Buffer.from(e)
      : new e.constructor(e.buffer.slice(), e.byteOffset, e.length);
  }
  function r(e) {
    if (((e ||= {}), e.circles)) return i(e);
    let t = new Map();
    if (
      (t.set(Date, (e) => new Date(e)),
      t.set(Map, (e, t) => new Map(a(Array.from(e), t))),
      t.set(Set, (e, t) => new Set(a(Array.from(e), t))),
      e.constructorHandlers)
    )
      for (let n of e.constructorHandlers) t.set(n[0], n[1]);
    let r = null;
    return e.proto ? s : o;
    function a(e, i) {
      let a = Object.keys(e),
        o = Array(a.length);
      for (let s = 0; s < a.length; s++) {
        let c = a[s],
          l = e[c];
        o[c] =
          typeof l != `object` || !l
            ? l
            : l.constructor !== Object && (r = t.get(l.constructor))
              ? r(l, i)
              : ArrayBuffer.isView(l)
                ? n(l)
                : i(l);
      }
      return o;
    }
    function o(e) {
      if (typeof e != `object` || !e) return e;
      if (Array.isArray(e)) return a(e, o);
      if (e.constructor !== Object && (r = t.get(e.constructor)))
        return r(e, o);
      let i = {};
      for (let a in e) {
        if (Object.hasOwnProperty.call(e, a) === !1) continue;
        let s = e[a];
        i[a] =
          typeof s != `object` || !s
            ? s
            : s.constructor !== Object && (r = t.get(s.constructor))
              ? r(s, o)
              : ArrayBuffer.isView(s)
                ? n(s)
                : o(s);
      }
      return i;
    }
    function s(e) {
      if (typeof e != `object` || !e) return e;
      if (Array.isArray(e)) return a(e, s);
      if (e.constructor !== Object && (r = t.get(e.constructor)))
        return r(e, s);
      let i = {};
      for (let a in e) {
        let o = e[a];
        i[a] =
          typeof o != `object` || !o
            ? o
            : o.constructor !== Object && (r = t.get(o.constructor))
              ? r(o, s)
              : ArrayBuffer.isView(o)
                ? n(o)
                : s(o);
      }
      return i;
    }
  }
  function i(e) {
    let t = [],
      r = [],
      i = new Map();
    if (
      (i.set(Date, (e) => new Date(e)),
      i.set(Map, (e, t) => new Map(o(Array.from(e), t))),
      i.set(Set, (e, t) => new Set(o(Array.from(e), t))),
      e.constructorHandlers)
    )
      for (let t of e.constructorHandlers) i.set(t[0], t[1]);
    let a = null;
    return e.proto ? c : s;
    function o(e, o) {
      let s = Object.keys(e),
        c = Array(s.length);
      for (let l = 0; l < s.length; l++) {
        let u = s[l],
          d = e[u];
        if (typeof d != `object` || !d) c[u] = d;
        else if (d.constructor !== Object && (a = i.get(d.constructor)))
          c[u] = a(d, o);
        else if (ArrayBuffer.isView(d)) c[u] = n(d);
        else {
          let e = t.indexOf(d);
          c[u] = e === -1 ? o(d) : r[e];
        }
      }
      return c;
    }
    function s(e) {
      if (typeof e != `object` || !e) return e;
      if (Array.isArray(e)) return o(e, s);
      if (e.constructor !== Object && (a = i.get(e.constructor)))
        return a(e, s);
      let c = {};
      (t.push(e), r.push(c));
      for (let o in e) {
        if (Object.hasOwnProperty.call(e, o) === !1) continue;
        let l = e[o];
        if (typeof l != `object` || !l) c[o] = l;
        else if (l.constructor !== Object && (a = i.get(l.constructor)))
          c[o] = a(l, s);
        else if (ArrayBuffer.isView(l)) c[o] = n(l);
        else {
          let e = t.indexOf(l);
          c[o] = e === -1 ? s(l) : r[e];
        }
      }
      return (t.pop(), r.pop(), c);
    }
    function c(e) {
      if (typeof e != `object` || !e) return e;
      if (Array.isArray(e)) return o(e, c);
      if (e.constructor !== Object && (a = i.get(e.constructor)))
        return a(e, c);
      let s = {};
      (t.push(e), r.push(s));
      for (let o in e) {
        let l = e[o];
        if (typeof l != `object` || !l) s[o] = l;
        else if (l.constructor !== Object && (a = i.get(l.constructor)))
          s[o] = a(l, c);
        else if (ArrayBuffer.isView(l)) s[o] = n(l);
        else {
          let e = t.indexOf(l);
          s[o] = e === -1 ? c(l) : r[e];
        }
      }
      return (t.pop(), r.pop(), s);
    }
  }
});
function j(e) {
  throw new q(1, e);
}
function M(e) {
  return new q(2, e);
}
function N(e, t) {
  return e instanceof q
    ? e.detail
    : {
        code: t,
        message:
          t === 3
            ? `The document update could not be decoded`
            : `The editor operation could not be completed`,
      };
}
function fr(e) {
  let t = [];
  for (let n of e)
    try {
      n.run();
    } catch (e) {
      t.push({ step: n.name, cause: e });
    }
  if (t.length !== 0) throw new ka(t);
}
function P(e, t) {
  if (!(e instanceof Uint8Array))
    throw new q(t, `The encoded value must be a byte array`);
  return new Uint8Array(e);
}
function F(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function I(e) {
  return { yjs: { encoding: 0, bytes: new Uint8Array(e) } };
}
function pr(e) {
  if (e?.yjs?.encoding !== 0)
    throw new q(3, `The document update encoding is not supported`);
  return P(e.yjs.bytes, 3);
}
function mr(e, t) {
  let n = new Map(e.sv);
  for (let [e, r] of t.sv) n.set(e, Math.max(n.get(e) ?? 0, r));
  return Mt(ot([e.ds, t.ds]), n);
}
function L(e) {
  return (
    typeof e == `object` &&
    !!e &&
    !Array.isArray(e) &&
    (Object.getPrototypeOf(e) === Object.prototype ||
      Object.getPrototypeOf(e) === null)
  );
}
function hr(e) {
  return (
    (e instanceof Be || L(e)) &&
    Number.isSafeInteger(e.client) &&
    e.client >= 0 &&
    Number.isSafeInteger(e.clock) &&
    e.clock >= 0
  );
}
function gr(e, t) {
  if (
    !L(e) ||
    (e.type != null && !hr(e.type)) ||
    (e.item != null && !hr(e.item)) ||
    (e.tname != null && typeof e.tname != `string`) ||
    (e.assoc != null && !Number.isSafeInteger(e.assoc)) ||
    (e.type == null && e.item == null && e.tname == null)
  )
    throw new q(t, `The relative position could not be decoded`);
  return St(e);
}
function _r(e, t) {
  try {
    let n = P(L(e) ? e.bytes : void 0, t),
      r = gr(ct(Lt(n)), t),
      i = xt(r);
    if (!F(n, i) && !(r.assoc === 0 && F(n, i.subarray(0, i.length - 1))))
      throw new q(t, `The relative position contains invalid trailing data`);
    return r;
  } catch (e) {
    throw e instanceof q
      ? e
      : new q(t, `The relative position could not be decoded`);
  }
}
function vr(e) {
  let t = e?.value;
  if (typeof t != `string` || !/^(0|[1-9][0-9]*)$/.test(t))
    throw new q(7, `The presence client identity is invalid`);
  let n = Number(t);
  if (!Number.isSafeInteger(n) || n < 0)
    throw new q(7, `The presence client identity is invalid`);
  return n;
}
function R(e) {
  throw new q(7, e);
}
function yr(e) {
  (!L(e) || typeof e.name != `string`) && R(`Presence requires a name`);
  let t = typeof e.color == `string` && Pa.test(e.color) ? e.color : void 0;
  return (
    e.userId !== void 0 &&
      (typeof e.userId != `string` || e.userId.length === 0) &&
      R(`The presence user ID must be a non-empty string`),
    {
      name: e.name,
      ...(t === void 0 ? {} : { color: t }),
      ...(e.userId === void 0 ? {} : { userId: e.userId }),
    }
  );
}
function br(e) {
  return (
    L(e) || R(`The presence cursor is invalid`),
    {
      anchor: { bytes: xt(gr(e.anchor, 7)) },
      head: { bytes: xt(gr(e.head, 7)) },
    }
  );
}
function xr(e, t) {
  let n, r;
  try {
    e.user != null && (n = yr(e.user));
  } catch (e) {
    if (t) throw e;
  }
  try {
    e.cursor != null && (r = br(e.cursor));
  } catch (e) {
    if (t) throw e;
  }
  return {
    ...(n === void 0 ? {} : { user: n }),
    ...(r === void 0 ? {} : { cursor: r }),
  };
}
function Sr(e) {
  return (
    L(e) || R(`The presence cursor is invalid`),
    { anchor: ct(_r(e.anchor, 7)), head: ct(_r(e.head, 7)) }
  );
}
function Cr(e, t) {
  L(e) || R(`The local presence state is invalid`);
  let n = { ...t };
  if (e.user === void 0) delete n.user;
  else {
    let r = yr(e.user);
    r.color === void 0 &&
      R(`Presence requires a name and a six-digit RGB color`);
    let i = { ...(L(t?.user) ? t.user : {}), ...r };
    (r.userId === void 0 && delete i.userId, (n.user = i));
  }
  return (e.cursor === void 0 ? delete n.cursor : (n.cursor = Sr(e.cursor)), n);
}
function wr(e) {
  try {
    let t = vr(e?.yjs?.clientId),
      n = P(e.yjs.bytes, 7),
      r = qt(n);
    (lt(r) !== 1 || lt(r) !== t) &&
      R(`The presence update must contain exactly its named client`);
    let i = lt(r);
    (!Number.isSafeInteger(i) || i < 0) && R(`The presence clock is invalid`);
    let a = JSON.parse(ze(r));
    return (
      (Ae(r) || (a !== null && !L(a))) && R(`The presence update is invalid`),
      a !== null && xr(a, !0),
      { client: t, clock: i, bytes: n }
    );
  } catch (e) {
    if (e instanceof q) throw e;
    R(`The presence update could not be decoded`);
  }
}
function Tr(e) {
  return JSON.stringify({
    user: e.user,
    cursor:
      e.cursor === void 0
        ? void 0
        : {
            anchor: Array.from(e.cursor.anchor.bytes),
            head: Array.from(e.cursor.head.bytes),
          },
  });
}
function Er(e) {
  try {
    let t = new URL(e, `https://collaborative-editor.invalid`).protocol;
    return t === `http:` || t === `https:` || t === `mailto:` || t === `tel:`
      ? e
      : null;
  } catch {
    return null;
  }
}
function Dr() {
  let e = {
    doc: { content: `block+`, attrs: { theme: J } },
    paragraph: {
      content: `inline*`,
      group: `block`,
      parseDOM: [{ tag: `p` }],
      toDOM: () => [`p`, 0],
    },
    text: { group: `inline` },
    heading: {
      attrs: { level: { default: 1 } },
      content: `text*`,
      group: `block`,
      defining: !0,
      parseDOM: [1, 2, 3, 4, 5, 6].map((e) => ({
        tag: `h${e}`,
        attrs: { level: e },
      })),
      toDOM: (e) => [`h${e.attrs.level}`, 0],
    },
    blockquote: {
      content: `block+`,
      group: `block`,
      defining: !0,
      parseDOM: [{ tag: `blockquote` }],
      toDOM: () => [`blockquote`, 0],
    },
    code_block: {
      attrs: { lang: J, language: J },
      content: `text*`,
      marks: ``,
      group: `block`,
      code: !0,
      defining: !0,
      parseDOM: [{ tag: `pre`, preserveWhitespace: `full` }],
      toDOM: () => [`pre`, [`code`, 0]],
    },
    horizontal_rule: {
      group: `block`,
      parseDOM: [{ tag: `hr` }],
      toDOM: () => [`hr`],
    },
    hard_break: {
      inline: !0,
      group: `inline`,
      selectable: !1,
      parseDOM: [{ tag: `br` }],
      toDOM: () => [`br`],
    },
    list: {
      attrs: { spread: J },
      content: Ia,
      group: `block`,
      parseDOM: [{ tag: `ul` }],
      toDOM: () => [`ul`, 0],
    },
    bullet_list: {
      attrs: { spread: J },
      content: Ia,
      group: `block`,
      toDOM: () => [`ul`, 0],
    },
    ordered_list: {
      attrs: { order: J, spread: J, startingNumber: J },
      content: Ia,
      group: `block`,
      parseDOM: [
        {
          tag: `ol`,
          getAttrs: (e) => ({
            startingNumber: Number(e.getAttribute(`start`) ?? 1),
          }),
        },
      ],
      toDOM: (e) => [
        `ol`,
        { start: e.attrs.startingNumber ?? e.attrs.order ?? 1 },
        0,
      ],
    },
    list_item: {
      content: `paragraph block*`,
      defining: !0,
      toDOM: () => [`li`, 0],
    },
    regular_list_item: {
      content: `paragraph block*`,
      defining: !0,
      parseDOM: [{ tag: `li` }],
      toDOM: () => [`li`, 0],
    },
    task_list_item: {
      attrs: { checked: J },
      content: `paragraph block*`,
      defining: !0,
      toDOM: (e) => [
        `li`,
        { "data-checked": String(e.attrs.checked ?? !1) },
        0,
      ],
    },
    table: {
      content: `table_row+`,
      group: `block`,
      isolating: !0,
      parseDOM: [{ tag: `table` }],
      toDOM: () => [`table`, [`tbody`, 0]],
    },
    table_row: {
      content: `table_cell+`,
      parseDOM: [{ tag: `tr` }],
      toDOM: () => [`tr`, 0],
    },
    table_cell: {
      attrs: { align: J, colspan: J, columnIndex: J, rowIndex: J, rowspan: J },
      content: `inline*`,
      isolating: !0,
      parseDOM: [{ tag: `td` }, { tag: `th` }],
      toDOM: (e) => [
        `td`,
        {
          colspan: e.attrs.colspan,
          rowspan: e.attrs.rowspan,
          align: e.attrs.align,
        },
        0,
      ],
    },
  };
  return new se({
    nodes: e,
    marks: {
      strong: {
        parseDOM: [{ tag: `strong` }, { tag: `b` }],
        toDOM: () => [`strong`, 0],
      },
      bold: { toDOM: () => [`strong`, 0] },
      em: { parseDOM: [{ tag: `em` }, { tag: `i` }], toDOM: () => [`em`, 0] },
      italic: { toDOM: () => [`em`, 0] },
      code: { code: !0, parseDOM: [{ tag: `code` }], toDOM: () => [`code`, 0] },
      strikethrough: {
        parseDOM: [{ tag: `s` }, { tag: `del` }],
        toDOM: () => [`s`, 0],
      },
      link: {
        attrs: La,
        inclusive: !1,
        parseDOM: [
          {
            tag: `a[href]`,
            getAttrs: (e) => ({
              href: e.getAttribute(`href`),
              title: e.getAttribute(`title`),
            }),
          },
        ],
        toDOM: (e) => [
          `a`,
          { href: Er(e.attrs.href), title: e.attrs.title },
          0,
        ],
      },
    },
  });
}
function Or(e) {
  return (
    typeof e == `object` &&
    !!e &&
    !Array.isArray(e) &&
    (Object.getPrototypeOf(e) === Object.prototype ||
      Object.getPrototypeOf(e) === null)
  );
}
function kr(e, t, n) {
  return (
    e == null ||
    (typeof e == `number` && Number.isSafeInteger(e) && e >= t && e <= n)
  );
}
function Ar(e, t) {
  let n = Ra[e];
  if (n === void 0 || Object.keys(t).some((e) => !n.includes(e)))
    return `The document contains an unsupported node attribute`;
  if (t.theme != null) {
    let e = t.theme;
    if (
      !Or(e) ||
      typeof e.id != `string` ||
      typeof e.name != `string` ||
      !Or(e.fonts)
    )
      return `The document contains an invalid note theme`;
    for (let t of [
      `heading1`,
      `heading2`,
      `heading3`,
      `heading4`,
      `heading5`,
      `heading6`,
      `body`,
    ]) {
      let n = e.fonts[t];
      if (
        !Or(n) ||
        typeof n.family != `string` ||
        typeof n.weight != `number` ||
        !Number.isFinite(n.weight) ||
        (n.ttfUrl != null &&
          (typeof n.ttfUrl != `string` ||
            !n.ttfUrl.startsWith(`https://persistent.oaistatic.com/`)))
      )
        return `The document contains an invalid note theme font`;
    }
    for (let t of [`lightColorScheme`, `darkColorScheme`]) {
      let n = e[t];
      if (
        !Or(n) ||
        typeof n.text != `string` ||
        typeof n.background != `string` ||
        typeof n.diff != `string` ||
        typeof n.link != `string` ||
        typeof n.monospaceText != `string` ||
        typeof n.monospaceBackground != `string` ||
        !Array.isArray(n.collaborators) ||
        n.collaborators.length === 0 ||
        n.collaborators.some((e) => typeof e != `string`)
      )
        return `The document contains invalid note theme colors`;
    }
  }
  if (t.spread != null && typeof t.spread != `boolean`)
    return `The document contains an unsupported list attribute`;
  if (
    (t.lang != null && typeof t.lang != `string`) ||
    (t.language != null && typeof t.language != `string`)
  )
    return `The document contains an unsupported code language`;
  if (!kr(t.level, 1, 6))
    return `The document contains an invalid heading level`;
  if (!kr(t.order, 1, 2 ** 53 - 1) || !kr(t.startingNumber, 1, 2 ** 53 - 1))
    return `The document contains an invalid ordered-list start`;
  if (t.checked != null && typeof t.checked != `boolean`)
    return `The document contains an unsupported checked state`;
  if (
    t.align != null &&
    t.align !== `left` &&
    t.align !== `center` &&
    t.align !== `right`
  )
    return `The document contains an invalid table alignment`;
  for (let e of [`colspan`, `rowspan`])
    if (!kr(t[e], 1, 2 ** 53 - 1))
      return `The document contains an unsupported table span`;
  for (let e of [`columnIndex`, `rowIndex`])
    if (!kr(t[e], 0, 2 ** 53 - 1))
      return `The document contains an unsupported table index`;
}
function jr(e, t) {
  if (!za.has(e)) return `The document contains an unsupported text mark`;
  if (!Or(t)) return `The document contains unsupported mark attributes`;
  if (e !== `link`)
    return Object.keys(t).length === 0
      ? void 0
      : `The document contains unsupported mark attributes`;
  if (typeof t.href != `string` || Object.keys(t).some((e) => !Ba.has(e)))
    return `The document contains an unsupported link`;
  if (t.title != null && typeof t.title != `string`)
    return `The document contains an unsupported link title`;
  for (let e of [`disabled`, `isAutolink`, `isGeneratedAutolink`])
    if (t[e] != null && typeof t[e] != `boolean`)
      return `The document contains an unsupported link attribute`;
}
function Mr(e) {
  for (let t = 0; t < e.length; t += 1) {
    let n = e.charCodeAt(t);
    if (n >= 55296 && n <= 56319) {
      let n = e.charCodeAt(t + 1);
      if (!(n >= 56320 && n <= 57343)) return !1;
      t += 1;
    } else if (n >= 56320 && n <= 57343) return !1;
  }
  return !0;
}
function Nr(e) {
  return Object.entries(e ?? {})
    .sort(([e], [t]) => e.localeCompare(t))
    .map(([e, t]) => [
      e,
      `default` in t,
      t.default,
      typeof t.validate == `function` ? `custom validation` : t.validate,
    ]);
}
function Pr(e, t) {
  let n = Object.keys(t.nodes),
    r = Object.keys(t.marks);
  if (
    e.topNodeType.name !== `doc` ||
    JSON.stringify(Object.keys(e.nodes)) !== JSON.stringify(n) ||
    JSON.stringify(Object.keys(e.marks)) !== JSON.stringify(r)
  )
    return !1;
  for (let r of n) {
    let n = e.nodes[r],
      i = t.nodes[r];
    if (n === void 0) return !1;
    let a = (e) => [
      e.content ?? ``,
      e.group ?? ``,
      e.inline ?? !1,
      e.marks,
      e.code ?? !1,
      Nr(
        r === `doc` && e.attrs?.theme === void 0
          ? { ...e.attrs, theme: J }
          : e.attrs,
      ),
    ];
    if (JSON.stringify(a(n.spec)) !== JSON.stringify(a(i.spec))) return !1;
  }
  for (let n of r) {
    let i = e.marks[n],
      a = t.marks[n];
    if (i === void 0) return !1;
    let o = (e) => [e.inclusive ?? !0, e.code ?? !1, Nr(e.attrs)];
    if (JSON.stringify(o(i.spec)) !== JSON.stringify(o(a.spec))) return !1;
    for (let n of r)
      if (
        e.marks[n] === void 0 ||
        i.excludes(e.marks[n]) !== a.excludes(t.marks[n])
      )
        return !1;
  }
  return !0;
}
function Fr(e, t, n) {
  if (
    e.type.name !== `doc` ||
    Ar(`doc`, e.attrs) !== void 0 ||
    e.marks.length !== 0
  )
    return `The document root is not a plain doc node`;
  let r;
  if (
    (e.descendants((e) => {
      if (r !== void 0) return !1;
      if (e.isText) {
        if (
          e.type.name !== `text` ||
          !Mr(e.text ?? ``) ||
          Object.keys(e.attrs).length !== 0
        )
          return ((r = `The document contains unsupported text`), !1);
        for (let t of e.marks)
          if (((r = jr(t.type.name, t.attrs)), r !== void 0)) return !1;
      } else if (
        ((r = n(e.type.name, e.attrs)),
        e.marks.length !== 0 &&
          (r = `The document contains marks on a nontext node`),
        r !== void 0)
      )
        return !1;
      if (e.type.name === `table`) {
        let t = e.firstChild?.childCount;
        e.forEach((e) => {
          e.childCount !== t &&
            (r = `The document contains a nonrectangular table`);
        });
      }
      return r === void 0;
    }),
    r !== void 0)
  )
    return r;
  try {
    t.nodeFromJSON(e.toJSON()).check();
  } catch {
    return `The document contains an invalid node structure`;
  }
}
function Ir() {
  let e = Dr();
  return new se({
    nodes: e.spec.nodes.addBefore(`list`, `writing_block_image`, {
      attrs: Ga,
      inline: !0,
      group: `inline`,
      atom: !0,
      selectable: !0,
    }),
    marks: e.spec.marks,
  });
}
function Lr(e) {
  return Pr(e, Ja) || Pr(e, Ya);
}
function z(e, t) {
  if (e !== `writing_block_image`) return Ar(e, t);
  if (Object.keys(t).some((e) => !Ka.has(e)))
    return `The document contains an unsupported node attribute`;
  if (t.src != null && (typeof t.src != `string` || !qa.test(t.src)))
    return `The document contains an unsupported image source`;
  if (typeof t.alt != `string`)
    return `The document contains unsupported image alternative text`;
  for (let e of [`naturalWidth`, `naturalHeight`]) {
    let n = t[e];
    if (
      n != null &&
      (typeof n != `number` || !Number.isSafeInteger(n) || n < 1)
    )
      return `The document contains invalid image dimensions`;
  }
  if (
    t.scale != null &&
    (typeof t.scale != `number` || !Number.isFinite(t.scale) || t.scale <= 0)
  )
    return `The document contains an invalid image scale`;
  if (t.title != null && typeof t.title != `string`)
    return `The document contains an unsupported image title`;
}
function B(e) {
  return Fr(e, Ya, z);
}
function Rr(e, t) {
  t === null
    ? e.share.has(Y) && e.getMap(Y).delete(`value`)
    : e.getMap(Y).set(`value`, t);
}
function zr(e, t) {
  return t.order !== void 0 || t.language !== void 0
    ? `Editor node attributes must use startingNumber and lang instead of legacy wire aliases`
    : z(e, t);
}
function Br(e, t) {
  if (Object.keys(e.getAttributes()).length !== 0)
    return `The document contains unsupported text properties`;
  for (let n of e.toDelta()) {
    if (typeof n.insert != `string` || !Mr(n.insert))
      return `The document contains an unsupported inline value`;
    for (let [e, r] of Object.entries(n.attributes ?? {})) {
      if (!t) return `The document contains an unsupported text mark`;
      let n = jr(e, r);
      if (n !== void 0) return n;
    }
  }
}
function Vr(e, t, n) {
  for (let r of e)
    if (r instanceof O) {
      let e = Br(r, n);
      if (e !== void 0) return e;
    } else if (
      r instanceof E &&
      t &&
      (r.nodeName === `hard_break` || r.nodeName === `writing_block_image`)
    ) {
      let e = z(r.nodeName, r.getAttributes());
      if (e !== void 0) return e;
      if (r.length !== 0)
        return r.nodeName === `hard_break`
          ? `The document contains a nonempty hard break`
          : `The document contains a nonempty image`;
    } else return `The document contains an unsupported inline node`;
}
function Hr(e) {
  for (let t of e) {
    if (!(t instanceof E) || !Ua.has(t.nodeName))
      return `The document contains an unsupported block`;
    let e = Ur(t);
    if (e !== void 0) return e;
  }
}
function Ur(e) {
  let t = e.nodeName,
    n = z(t, e.getAttributes());
  if (n !== void 0) return n;
  let r = e.toArray();
  switch (t) {
    case `paragraph`:
      return Vr(r, !0, !0);
    case `heading`:
      return Vr(r, !1, !0);
    case `code_block`:
      return Vr(r, !1, !1);
    case `horizontal_rule`:
      return r.length === 0
        ? void 0
        : `The document contains a nonempty horizontal rule`;
    case `blockquote`:
      return r.length === 0
        ? `The document contains an empty blockquote`
        : Hr(r);
    case `list`:
    case `bullet_list`:
    case `ordered_list`:
      if (r.length === 0) return `The document contains an empty list`;
      for (let e of r) {
        if (!(e instanceof E) || !Wa.has(e.nodeName))
          return `The document contains an invalid list item`;
        let t = z(e.nodeName, e.getAttributes());
        if (t !== void 0) return t;
        let n = e.toArray();
        if (!(n[0] instanceof E) || n[0].nodeName !== `paragraph`)
          return `A list item does not begin with a paragraph`;
        let r = Hr(n);
        if (r !== void 0) return r;
      }
      return;
    case `table`: {
      if (r.length === 0) return `The document contains an empty table`;
      let e;
      for (let t of r) {
        if (!(t instanceof E) || t.nodeName !== `table_row` || t.length === 0)
          return `The document contains an invalid table row`;
        let n = z(t.nodeName, t.getAttributes());
        if (n !== void 0) return n;
        if (e !== void 0 && e !== t.length)
          return `The document contains a nonrectangular table`;
        e = t.length;
        for (let e of t.toArray()) {
          if (!(e instanceof E) || e.nodeName !== `table_cell`)
            return `The document contains an invalid table cell`;
          let t = z(e.nodeName, e.getAttributes());
          if (t !== void 0) return t;
          let n = Vr(e.toArray(), !0, !0);
          if (n !== void 0) return n;
        }
      }
      return;
    }
    default:
      return `The document contains an unsupported block`;
  }
}
function V(e) {
  let t = 0,
    n,
    r = (e) => ({
      epoch: t,
      supported: !1,
      uninitialized: !1,
      reason: e,
      root: void 0,
    });
  if (Array.from(e.share.keys()).some((e) => e !== Va && e !== Ha && e !== Y))
    return r(`The document contains a different shared-root schema`);
  if (e.share.has(Y)) {
    let t;
    try {
      t = e.getMap(Y);
    } catch {
      return r(`The document theme root is not a map`);
    }
    if (t._start !== null || Array.from(t.keys()).some((e) => e !== `value`))
      return r(`The document theme root must be a plain map with only a value`);
    if (t.has(`value`)) {
      let e = t.get(`value`);
      if (e == null)
        return r(`The document contains an unsupported note theme`);
      let n = z(`doc`, { theme: e });
      if (n !== void 0) return r(n);
    }
  }
  if (e.share.has(Ha)) {
    let i;
    try {
      i = e.getMap(Ha);
    } catch {
      return r(`The document epochs root is not a map`);
    }
    if (i._start !== null)
      return r(`The document epochs root is not a plain map`);
    for (let [e, a] of i.entries()) {
      let i = Number(e);
      if (!Number.isSafeInteger(i) || i <= 0 || String(i) !== e)
        return r(`The document epoch is not a positive safe integer`);
      if (!(a instanceof We) || a.constructor !== We || a._map.size !== 0)
        return r(`The document epoch is not a plain XML fragment`);
      i > t && ((t = i), (n = a));
    }
  }
  if (t === 0 && e.share.has(Va)) {
    try {
      n = e.getXmlFragment(Va);
    } catch {
      return r(`The document root is not an XML fragment`);
    }
    if (n.constructor !== We || n._map.size !== 0)
      return r(`The document root is not a plain XML fragment`);
  }
  let i = n === void 0 ? void 0 : Hr(n.toArray());
  return {
    epoch: t,
    supported: i === void 0,
    uninitialized: n === void 0 || n.length === 0,
    reason: i,
    root: n,
  };
}
function Wr(e, t, n) {
  let r = e.content.cut(t, n);
  return (
    r.forEach((e) => {
      e.isText || j(`A retained text range contains a node`);
    }),
    r
  );
}
function Gr(e) {
  return Object.fromEntries(e.map((e) => [e.type.name, e.attrs]));
}
function Kr(e, t, n, r) {
  r.forEach((r) => {
    let i = n,
      a = Gr(r.marks);
    (e.push(() => t.insert(i, r.textContent, a)), (n += r.nodeSize));
  });
}
function qr(e, t, n, r, i) {
  let a = 0,
    o = 0;
  i.forEach((i) => {
    let s = 0;
    for (; s < i.nodeSize; ) {
      let c = r.child(a),
        l = Math.min(c.nodeSize - o, i.nodeSize - s);
      c.textContent.slice(o, o + l) !== i.textContent.slice(s, s + l) &&
        j(`A transaction changed text outside its replacement ranges`);
      let u = {};
      for (let e of c.marks)
        i.marks.some((t) => t.type === e.type) || (u[e.type.name] = null);
      for (let e of i.marks)
        c.marks.some((t) => t.eq(e)) || (u[e.type.name] = e.attrs);
      if (Object.keys(u).length !== 0) {
        let r = n;
        e.push(() => t.format(r, l, u));
      }
      ((n += l), (s += l), (o += l), o === c.nodeSize && ((a += 1), (o = 0)));
    }
  });
}
function Jr(e, t) {
  let n = e.source,
    r = [];
  for (let t of n?.spans ?? []) {
    let n = Math.max(e.from, t.from),
      i = Math.min(e.from + e.fragment.size, t.to);
    n < i &&
      r.push({ from: n, to: i, sourceOffset: t.sourceOffset + n - t.from });
  }
  let i = n?.fragment.size ?? 0;
  for (let n of [...r].reverse()) {
    let r = n.sourceOffset + n.to - n.from;
    if (r < i) {
      let n = i - r;
      t.push(() => e.type.delete(r, n));
    }
    i = n.sourceOffset;
  }
  if (i > 0) {
    let n = i;
    t.push(() => e.type.delete(0, n));
  }
  let a = n?.fragment ?? w.empty,
    o = 0;
  for (let n of r) {
    let r = n.from - e.from,
      i = n.to - e.from;
    (Kr(t, e.type, o, e.fragment.cut(o, r)),
      qr(
        t,
        e.type,
        r,
        a.cut(n.sourceOffset, n.sourceOffset + i - r),
        e.fragment.cut(r, i),
      ),
      (o = i));
  }
  Kr(t, e.type, o, e.fragment.cut(o));
}
function Yr(e, t) {
  for (let [n, r] of Object.entries(e.node.attrs))
    e.source?.node.attrs[n] !== r &&
      (r == null
        ? e.source != null && t.push(() => e.type.removeAttribute(n))
        : t.push(() => e.type.setAttribute(n, r)));
}
function Xr(e) {
  let t = e._item;
  return t === null ? `root:${Ht(e)}` : `${t.id.client}:${t.id.clock}`;
}
function Zr(e) {
  let t = new Map();
  function n(e) {
    if ((t.set(Xr(e), e), e instanceof We))
      for (let t of e.toArray()) (t instanceof E || t instanceof O) && n(t);
  }
  return (n(e), t);
}
function Qr(e, t, n) {
  let r = V(e);
  if (!r.supported) throw M(r.reason ?? `The document schema is unsupported`);
  let i = { theme: e.share.has(Y) ? e.getMap(Y).get(`value`) : void 0 };
  if (i.theme != null && n.topNodeType.spec.attrs?.theme === void 0)
    throw M(`This editor view does not support note themes`);
  if (r.uninitialized) {
    let e = n.topNodeType.createAndFill(i);
    if (e === null)
      throw new q(6, `The document schema has no empty editing state`);
    return {
      document: e,
      metadata: { mapping: new Map([[t, e]]), isOMark: new Map() },
    };
  }
  let a = new Ie();
  try {
    He(a, D(e));
    let r = 0;
    for (; a.store.clients.has(r); ) r += 1;
    a.clientID = r;
    let o = V(a).root;
    o === void 0 && j(`The projected document has no active content root`);
    let s = !1,
      c = () => {
        s = !0;
      };
    a.on(`update`, c);
    let l;
    try {
      ((l = or(o, n)), l.doc.check());
    } finally {
      a.off(`update`, c);
    }
    if (s)
      throw new q(
        6,
        `Upstream document projection unexpectedly changed the CRDT`,
      );
    let u = Zr(t),
      d = new Map();
    for (let [e, t] of l.meta.mapping) {
      let n = u.get(Xr(e));
      if (n === void 0)
        throw new q(6, `A projected node has no canonical shared item`);
      d.set(n, t);
    }
    let f = n.topNodeType.create(i, l.doc.content);
    return (
      d.set(t, f),
      { document: f, metadata: { mapping: d, isOMark: l.meta.isOMark } }
    );
  } finally {
    a.destroy();
  }
}
function $r(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function ei(e, t, n) {
  Object.keys(e).some((e) => !t.has(e)) &&
    j(`${n} contains an unsupported field`);
}
function ti(e, t) {
  return (
    (!Number.isSafeInteger(e) || e < 0) &&
      j(`${t} must be a nonnegative integer`),
    e
  );
}
function ni(e) {
  let t = {};
  for (let [n, r] of Object.entries(e)) r != null && (t[n] = r);
  return t;
}
function ri(e, t) {
  let n = ni(t);
  if (e === `doc` && t.theme != null) n.theme = Xa(t.theme);
  else if (e === `ordered_list`) {
    let e = n.startingNumber ?? n.order;
    (delete n.order, e !== void 0 && (n.startingNumber = e));
  } else if (e === `code_block`) {
    let e = n.lang || n.language;
    (delete n.language, e !== void 0 && (n.lang = e));
  }
  return n;
}
function ii(e, t) {
  let n = { ...t },
    r = ri(e.type.name, e.attrs);
  if (e.type.name === `ordered_list`) {
    let i = t.startingNumber ?? void 0;
    i === r.startingNumber
      ? ((n.startingNumber = e.attrs.startingNumber), (n.order = e.attrs.order))
      : i !== void 0 && (n.order = e.attrs.order);
  } else if (e.type.name === `code_block`) {
    let i = t.lang ?? void 0;
    i === r.lang
      ? ((n.lang = e.attrs.lang), (n.language = e.attrs.language))
      : i && (n.language = e.attrs.language);
  }
  return n;
}
function ai(e, t) {
  if (e === void 0) return {};
  $r(e) || j(`${t} must be an object`);
  let n = {};
  for (let [t, r] of Object.entries(e)) r !== void 0 && (n[t] = r);
  return n;
}
function oi(e) {
  let t = ni(e.attrs);
  return Object.keys(t).length === 0
    ? { type: e.type.name }
    : { type: e.type.name, attrs: t };
}
function si(e) {
  let t = ri(e.type.name, e.attrs),
    n = [];
  return (
    e.forEach((e) => n.push(si(e))),
    {
      type: e.type.name,
      ...(Object.keys(t).length === 0 ? {} : { attrs: t }),
      ...(n.length === 0 ? {} : { content: n }),
      ...(e.marks.length === 0 ? {} : { marks: e.marks.map(oi) }),
      ...(e.isText ? { text: e.text ?? `` } : {}),
    }
  );
}
function ci(e) {
  let t = B(e);
  if (t !== void 0) throw M(t);
  return { schema: 0, ast: si(e) };
}
function li(e) {
  let t = [];
  return (
    e.content.forEach((e) => t.push(si(e))),
    { content: t, openStart: e.openStart, openEnd: e.openEnd }
  );
}
function ui(e, t) {
  let n = ai(t, `Node attributes`),
    r = zr(e, n);
  return (
    r !== void 0 && j(r),
    e === `doc` && t?.theme != null && (n.theme = Xa(t.theme)),
    n
  );
}
function di(e, t) {
  ($r(t) || j(`A text mark must be an object`), ei(t, to, `A text mark`));
  let n = ai(t.attrs, `Mark attributes`),
    r = jr(t.type, n);
  r !== void 0 && j(r);
  let i = e.marks[t.type];
  return (i === void 0 && j(`The text mark is not supported`), i.create(n));
}
function fi(e, t, n) {
  ($r(t) || j(`A document node must be an object`),
    ei(t, eo, `A document node`));
  let r = e.nodes[t.type];
  ((r === void 0 || (!n && t.type === `doc`)) &&
    j(`The document node is not supported`),
    t.content !== void 0 &&
      !Array.isArray(t.content) &&
      j(`Node content must be an array`),
    t.marks !== void 0 &&
      !Array.isArray(t.marks) &&
      j(`Node marks must be an array`));
  let i = (t.marks ?? []).map((t) => di(e, t));
  return t.type === `text`
    ? ((typeof t.text != `string` || t.text.length === 0 || !Mr(t.text)) &&
        j(`A text node must contain valid nonempty text`),
      ((t.content?.length ?? 0) !== 0 ||
        Object.keys(ai(t.attrs, `Node attributes`)).length !== 0) &&
        j(`A text node cannot have children or attributes`),
      e.text(t.text, i))
    : ((t.text !== void 0 || i.length !== 0) &&
        j(`Only text nodes may contain text or marks`),
      r.create(
        ui(t.type, t.attrs),
        (t.content ?? []).map((t) => fi(e, t, !1)),
      ));
}
function pi(e, t) {
  if (e.schema !== 0) throw M(`The document schema is unsupported`);
  e.ast?.type !== `doc` && j(`The document root must be a doc node`);
  let n = fi(t, e.ast, !0),
    r = B(n);
  return (r !== void 0 && j(r), n);
}
function mi(e, t) {
  ((!$r(e) || !Array.isArray(e.content)) &&
    j(`A document slice must contain an array`),
    ti(e.openStart, `The slice opening`),
    ti(e.openEnd, `The slice closing`));
  let n = w.fromArray(e.content.map((e) => fi(t, e, !1))),
    r = T.maxOpen(n);
  return (
    (e.openStart > r.openStart || e.openEnd > r.openEnd) &&
      j(`The document slice has invalid open depths`),
    new T(n, e.openStart, e.openEnd)
  );
}
function hi(e, t) {
  let n = e.resolve(t);
  if (n.textOffset === 0) return !0;
  let r = n.parent.child(n.index()).text ?? ``,
    i = r.charCodeAt(n.textOffset - 1),
    a = r.charCodeAt(n.textOffset);
  return !(i >= 55296 && i <= 56319 && a >= 56320 && a <= 57343);
}
function gi(e, t) {
  return (
    ti(t, `The document position`),
    (t > e.content.size || !hi(e, t)) &&
      j(`The document position is outside a valid UTF-16 boundary`),
    t
  );
}
function _i(e, t) {
  return (
    t.affinity !== 0 &&
      t.affinity !== 1 &&
      j(`The position affinity is invalid`),
    gi(e, t.position)
  );
}
function vi(e, t) {
  let n = _i(e, t.anchor),
    r = _i(e, t.head);
  return { from: Math.min(n, r), to: Math.max(n, r), anchor: n, head: r };
}
function H(e, t) {
  let n = vi(e.doc, t);
  return (
    e.setSelection(
      d.between(
        e.doc.resolve(n.anchor),
        e.doc.resolve(n.head),
        t.head.affinity === 0 ? -1 : 1,
      ),
    ),
    n
  );
}
function U(e, t) {
  let n = f.create({
      doc: e.doc,
      selection: o.fromJSON(e.doc, e.selection.toJSON()),
      storedMarks: e.storedMarks,
    }),
    r;
  if (
    !t(n, (e) => {
      r = e;
    })
  )
    return !1;
  if (r !== void 0) {
    let t = r;
    for (let n of t.steps)
      e.maybeStep(n).failed !== null &&
        j(`The editor command could not be applied`);
    (e.setSelection(o.fromJSON(e.doc, t.selection.toJSON())),
      e.setStoredMarks(t.storedMarks),
      t.scrolledIntoView && e.scrollIntoView());
  }
  return !0;
}
function yi(e) {
  for (let t = e.depth; t > 0; --t) {
    let n = e.node(t);
    if (X.has(n.type.name)) return n.type;
  }
}
function bi(e) {
  return (
    e.selection.$from.blockRange(e.selection.$to, (e) => $a.has(e.type.name)) ??
    void 0
  );
}
function xi(e) {
  let t = e.selection.$from;
  return X.has(t.node(t.depth - 1).type.name) ? bi(e) : void 0;
}
function Si(e) {
  let t = [],
    { from: n, to: r } = e.selection;
  return (
    e.doc.nodesBetween(n, r, (e, n) => {
      e.isTextblock && t.push({ from: n + 1, to: n + e.nodeSize - 1 });
    }),
    t
  );
}
function Ci(e) {
  let t = [],
    n = new Map();
  for (let { from: r, to: i } of Si(e)) {
    let a = e.doc.resolve(r),
      o = a.node(a.depth - 1),
      s = new ve(a, a, a.depth - (X.has(o.type.name) ? 2 : 1)),
      c = a.start(s.depth),
      l = n.get(c);
    if (l !== void 0 && l.endIndex >= s.startIndex)
      ((l.to = i), (l.endIndex = s.endIndex));
    else {
      let e = { from: r, to: i, endIndex: s.endIndex };
      (t.push(e), n.set(c, e));
    }
  }
  return t;
}
function wi(e, t, n) {
  let r = e.selection.getBookmark(),
    i = e.mapping.maps.length;
  for (let r of [...t].reverse()) {
    let t = e.mapping.slice(i);
    (e.setSelection(d.create(e.doc, t.map(r.from, 1), t.map(r.to, -1))), n());
  }
  e.setSelection(r.map(e.mapping.slice(i)).resolve(e.doc));
}
function Ti(e, t) {
  return e.type.name !== `ordered_list` || t === 0
    ? e.attrs
    : { ...e.attrs, startingNumber: Mi(e) + t };
}
function Ei(e) {
  let t = xi(e);
  if (t !== void 0)
    return (
      t.endIndex < t.parent.childCount &&
        (e.split(t.end),
        e.setNodeMarkup(t.end + 1, void 0, Ti(t.parent, t.endIndex))),
      t.startIndex > 0 &&
        (e.split(t.start),
        e.setNodeMarkup(t.start + 1, void 0, Ti(t.parent, t.startIndex))),
      xi(e)
    );
}
function Di(e, t) {
  e.maybeStep(t).failed !== null &&
    j(`The list structure cannot be changed at this position`);
}
function Oi(e, t, n, i, a) {
  (t !== n || i.size !== 0) &&
    e.maybeStep(new r(t, n, i, a)).failed !== null &&
    j(`The slice does not fit the document structure`);
}
function ki(e, t) {
  let n = e.steps.length,
    r = bi(e);
  if ((r === void 0 && j(`The selection is not inside a list`), t === 1)) {
    r.startIndex === 0 && j(`The first list item cannot be indented`);
    let t = r.parent.child(r.startIndex - 1),
      n = t.lastChild,
      i = n !== null && n.sameMarkup(r.parent),
      a =
        i && n.lastChild !== null ? w.from(n.lastChild.copy(w.empty)) : w.empty,
      o = r.parent.type.create(r.parent.attrs, a),
      s = t.type.create(t.attrs, w.from(o));
    Di(
      e,
      new g(
        r.start - (i ? 3 : 1),
        r.end,
        r.start,
        r.end,
        new T(w.from(s), i ? 3 : 1, 0),
        1,
        !0,
      ),
    );
    return;
  }
  let i = r.depth > 0 ? r.$from.node(r.depth - 1) : void 0;
  if (i !== void 0 && X.has(i.type.name)) {
    let t = r,
      i = r.end,
      a = r.$to.end(r.depth);
    if (i < a) {
      let n = r.parent.child(r.endIndex - 1),
        o = n.type.create(n.attrs, r.parent.copy());
      (Di(e, new g(i - 1, a, i, a, new T(w.from(o), 1, 0), 1, !0)),
        (t = new ve(e.doc.resolve(r.$from.pos), e.doc.resolve(a), r.depth)));
    }
    let o = ie(t);
    (o === null && j(`The list item cannot be outdented`), e.lift(t, o));
    let s = e.mapping.slice(n).map(i, -1) - 1;
    te(e.doc, s) && e.join(s);
  } else {
    let t = r.parent.firstChild;
    (t === null || !U(e, fe(t.type))) &&
      j(`The list item cannot be removed from its list`);
  }
}
function Ai(e) {
  return e.$from.before(e.depth);
}
function ji(e) {
  let t = Ei(e);
  if (t === void 0) return;
  let n = [],
    r = t.start;
  for (let e = t.startIndex; e < t.endIndex; e += 1) {
    let i = t.parent.child(e).nodeSize;
    (n.push({ from: r + 1, to: r + i - 1 }), (r += i));
  }
  for (let r of n.reverse())
    e.lift(
      new ve(e.doc.resolve(r.from), e.doc.resolve(r.to), t.depth + 1),
      t.depth - 1,
    );
}
function Mi(e) {
  return e.attrs.startingNumber ?? e.attrs.order ?? 1;
}
function Ni(e, t) {
  let n = e.mapping.maps.length;
  for (let r of [!0, !1]) {
    let i = e.mapping.slice(n),
      a = new Set(t.map((e) => i.map(e, 1))),
      o = [];
    e.doc.descendants((t, n) => {
      if (!$a.has(t.type.name)) return;
      let i = n + t.nodeSize,
        s = e.doc.resolve(i).nodeAfter;
      if (s === null || t.type !== s.type || t.attrs.spread !== s.attrs.spread)
        return;
      let c = a.has(n),
        l = a.has(i);
      (r ? c && l : c || l) && o.push(i);
    });
    let s = e.mapping.maps.length;
    for (let t of o.reverse()) {
      let n = e.mapping.slice(s).map(t, -1),
        i = e.doc.resolve(n),
        a = i.nodeBefore,
        o = i.nodeAfter;
      a !== null &&
        o !== null &&
        te(e.doc, n) &&
        (r ||
          a.type.name !== `ordered_list` ||
          Mi(a) + a.childCount === Mi(o)) &&
        e.join(n);
    }
  }
}
function Pi(e, t) {
  (H(e, t.range),
    t.itemType !== void 0 &&
      !X.has(t.itemType) &&
      j(`The list item type is invalid`));
  let n = [],
    r = e.mapping.maps.length;
  wi(e, Ci(e), () => {
    Fi(e, t);
    let i = e.mapping.slice(r);
    for (let e = 0; e < n.length; e += 1) n[e] = i.map(n[e], 1);
    let a = xi(e);
    (t.type !== void 0 && a !== void 0 && n.push(Ai(a)),
      (r = e.mapping.maps.length));
  });
  let i = e.selection.getBookmark();
  ((r = e.mapping.maps.length),
    Ni(e, n),
    e.setSelection(i.map(e.mapping.slice(r)).resolve(e.doc)));
}
function Fi(e, t) {
  if (t.type === void 0) {
    ((t.attrs !== void 0 || t.itemType !== void 0) &&
      j(`Removing a list does not accept attributes or an item type`),
      ji(e));
    return;
  }
  $a.has(t.type) || j(`The list type is invalid`);
  let n = Ei(e);
  if (n !== void 0) {
    let r = n.parent,
      i = r.type.name === t.type,
      a;
    if (t.attrs === void 0)
      a = i ? r.attrs : ui(t.type, { spread: r.attrs.spread });
    else {
      let e = ui(t.type, t.attrs);
      a = i ? ii(r, e) : e;
    }
    e.setNodeMarkup(Ai(n), e.doc.type.schema.nodes[t.type], a);
  } else {
    let n = ui(t.type, t.attrs),
      r = ae(e.doc.type.schema.nodes[t.type], n);
    if (!U(e, r)) {
      let { from: t, to: n } = e.selection;
      (e.setBlockType(t, n, e.doc.type.schema.nodes.paragraph),
        U(e, r) || j(`The selection cannot be made into a list`));
    }
  }
  if (t.itemType !== void 0) {
    ((n = xi(e)), n === void 0 && j(`The new list could not be found`));
    let r = n.start;
    for (let i = n.startIndex; i < n.endIndex; i += 1) {
      let n = e.doc.nodeAt(r);
      (n === null || !X.has(n.type.name)) &&
        j(`The selected list item could not be found`);
      let i =
        t.itemType === `task_list_item`
          ? { checked: n.type.name === `task_list_item` && n.attrs.checked }
          : {};
      (e.setNodeMarkup(r, e.doc.type.schema.nodes[t.itemType], i),
        (r += n.nodeSize));
    }
  }
}
function Ii(e, t) {
  gi(e, t);
  let n = e.resolve(t),
    r = n.nodeAfter;
  return (
    (n.textOffset !== 0 || r === null) &&
      j(`The position is not immediately before a node`),
    r
  );
}
function W(e, t) {
  let n = e[t];
  return (
    (n === void 0 ||
      Object.keys(e).some((n) => n !== `kind` && n !== t && e[n] !== void 0)) &&
      j(`The operation payload does not match its kind`),
    n
  );
}
function Li(e, t) {
  let n = e.storedMarks,
    { from: r, to: i } = H(e, t.range),
    a = e.mapping.maps.length,
    s = t.replacement;
  switch (
    (t.structure !== void 0 &&
      (s.kind !== 1 || typeof t.structure != `boolean`) &&
      j(`Only a slice replacement may specify a structure check`),
    Object.keys(s).some((e) => e !== `kind` && e !== `text` && e !== `slice`) &&
      j(`The replacement contains an unsupported field`),
    ((s.kind !== 0 && s.text !== void 0) ||
      (s.kind !== 1 && s.slice !== void 0)) &&
      j(`The replacement payload does not match its kind`),
    s.kind)
  ) {
    case 0:
      ((typeof s.text != `string` || !Mr(s.text)) &&
        j(`The replacement text is invalid`),
        e.setStoredMarks(n),
        e.insertText(s.text, r, i));
      break;
    case 1:
      (s.slice === void 0 && j(`The replacement slice is missing`),
        Oi(e, r, i, mi(s.slice, e.doc.type.schema), t.structure === !0));
      break;
    case 4:
      e.deleteRange(r, i);
      break;
    case 3:
      e.replaceRangeWith(r, i, e.doc.type.schema.nodes.hard_break.create());
      break;
    case 2: {
      if (U(e, v)) break;
      let t = yi(e.selection.$from);
      if (
        t !== void 0 &&
        (e.selection.$from.sameParent(e.selection.$to) || e.deleteSelection(),
        U(e, Ce(t)) ||
          (e.selection.empty &&
            e.selection.$from.parent.content.size === 0 &&
            U(e, fe(t))))
      )
        break;
      U(e, Se) || j(`The block cannot be split at this position`);
      break;
    }
    default:
      j(`The replacement kind is invalid`);
  }
  if (s.kind === 1 || s.kind === 3) {
    let t = e.mapping.slice(a).map(i, 1);
    e.setSelection(o.near(e.doc.resolve(t), -1));
  }
}
function Ri(e, t) {
  (!Array.isArray(t.content) || t.content.length === 0) &&
    j(`Paste requires nonempty block content`);
  let n = e.doc.type.schema,
    r = pi({ schema: 0, ast: { type: `doc`, content: t.content } }, n).content,
    { from: i, to: a } = H(e, t.range),
    s = e.doc.resolve(i);
  if (i === a && !s.parent.isTextblock && (G(s.nodeBefore) || G(s.nodeAfter))) {
    e.replaceWith(i, a, r);
    let t = i + r.size;
    if (G(r.lastChild)) return Wi(e, t, 0);
    e.setSelection(o.near(e.doc.resolve(t), -1));
    return;
  }
  if (i !== a && i <= o.atStart(e.doc).from && a >= o.atEnd(e.doc).to) {
    (e.setSelection(new c(e.doc)), e.replaceSelection(new T(r, 0, 0)));
    return;
  }
  let l = r.firstChild;
  if (
    (l === null && j(`Paste requires nonempty block content`),
    r.childCount === 1 &&
      l.type === n.nodes.paragraph &&
      e.selection.$from.sameParent(e.selection.$to))
  ) {
    e.replaceSelection(new T(l.content, 0, 0));
    return;
  }
  let u = bi(e);
  if (u !== void 0) {
    let t = [];
    r.forEach((e) => {
      e.type === n.nodes.paragraph && t.push(e);
    });
    let i = l;
    if (
      (t.length === r.childCount &&
        (i = zi(u, t, u.parent.child(u.startIndex).attrs)),
      (r.childCount === 1 || t.length === r.childCount) &&
        $a.has(i.type.name) &&
        (i.type.name === `ordered_list`) ==
          (u.parent.type.name === `ordered_list`))
    ) {
      let t = u.parent.type.create(u.parent.attrs, i.content);
      r = w.from(t);
      let a = t.lastChild;
      if (
        (a === null && j(`A pasted list must contain items`),
        a.lastChild?.isTextblock !== !0)
      ) {
        let e = u.parent
          .child(u.endIndex - 1)
          .copy(w.from(n.nodes.paragraph.create()));
        r = w.from(t.copy(t.content.append(w.from(e))));
      }
      e.replaceSelection(T.maxOpen(r));
      return;
    }
    let a = u.parent.child(u.startIndex);
    e.selection.empty &&
    u.depth === 1 &&
    e.selection.$from.parent.content.size === 0 &&
    a.childCount === 1 &&
    u.endIndex === u.parent.childCount
      ? ki(e, -1)
      : j(`Structural paste requires an empty last top-level list item`);
  } else
    (yi(e.selection.$from) !== void 0 || yi(e.selection.$to) !== void 0) &&
      j(`Paste across a list boundary is unsupported`);
  e.replaceSelection(
    new T(
      r,
      +(r.firstChild?.type === n.nodes.paragraph),
      +(r.lastChild?.type === n.nodes.paragraph),
    ),
  );
}
function zi(e, t, n) {
  let r = e.parent.child(e.startIndex);
  return e.parent.copy(
    w.fromArray(
      t.map((e, t) => (t === 0 ? r.copy(w.from(e)) : r.type.create(n, e))),
    ),
  );
}
function Bi(e, t, n, r) {
  (typeof n != `string` || !Mr(n)) && j(`The input text is invalid`);
  let i = n.replace(
    /\r\n?/g,
    `
`,
  );
  if (
    (H(e, t),
    e.setStoredMarks(r),
    !i.includes(`
`) || e.selection.$from.parent.type.spec.code)
  ) {
    Li(e, { range: t, replacement: { kind: 0, text: i } });
    return;
  }
  let a = e.doc.type.schema,
    o = i.split(`
`);
  if (bi(e) !== void 0)
    for (let [t, n] of o.entries()) {
      if (t > 0) {
        let { $from: t } = e.selection,
          n = t.node(t.depth - 1);
        X.has(n.type.name)
          ? e.split(t.pos, 2, [{ type: n.type }, { type: a.nodes.paragraph }])
          : Li(e, { range: Zi(e), replacement: { kind: 2 } });
      }
      (e.setStoredMarks(r), e.insertText(n));
    }
  else {
    let t = o.map((e) =>
      a.nodes.paragraph.create(null, e.length === 0 ? void 0 : a.text(e, r)),
    );
    e.replaceSelection(new T(w.fromArray(t), 1, 1));
  }
}
function Vi(e) {
  switch (e) {
    case 0:
      return { type: `paragraph` };
    case 1:
    case 2:
    case 3:
    case 4:
    case 5:
    case 6:
      return { type: `heading`, attrs: { level: e } };
    default:
      return j(`The block style is missing or invalid`);
  }
}
function Hi(e) {
  switch (e) {
    case 0:
      return { type: `bullet_list`, itemType: `regular_list_item` };
    case 1:
      return { type: `ordered_list`, itemType: `regular_list_item` };
    case 2:
      return { type: `bullet_list`, itemType: `task_list_item` };
    default:
      return j(`The list style is missing or invalid`);
  }
}
function Ui(e, t) {
  return {
    anchor: { position: e, affinity: t },
    head: { position: e, affinity: t },
  };
}
function Wi(e, t, n) {
  let r = Ui(t, n);
  return (H(e, r), r);
}
function G(e) {
  return e?.type.name === `horizontal_rule`;
}
function Gi(e, t, n) {
  let r = e.doc.resolve(t);
  if (
    ((n ? r.nodeBefore : r.nodeAfter) === null && (n = !n),
    G(n ? r.nodeBefore : r.nodeAfter))
  )
    return Wi(e, t, +!n);
  e.setSelection(o.near(r, n ? -1 : 1));
}
function Ki(e, t) {
  let { from: n, to: r } = vi(e.doc, t.range),
    i = t.action === 3;
  if (n !== r) {
    e.deleteRange(n, r);
    return;
  }
  let a = e.doc.resolve(n);
  if (!a.parent.isTextblock) {
    let r = t.range.head.affinity === 0 && G(a.nodeBefore),
      s = !r && G(a.nodeAfter),
      c = i ? a.nodeBefore : a.nodeAfter;
    if ((i && r) || (!i && s)) {
      if (c === null) return;
      let t = i ? n - c.nodeSize : n;
      return (
        e.delete(t, t + c.nodeSize),
        Gi(e, Math.min(t, e.doc.content.size), !i)
      );
    }
    if (G(c)) return Gi(e, n, i);
    let l = o.findFrom(a, i ? -1 : 1, !0);
    if (l !== null) e.setSelection(l);
    else return Wi(e, n, t.range.head.affinity);
    return;
  }
  (i ? a.parentOffset === 0 : a.parentOffset === a.parent.content.size) ||
    j(`Inline deletion requires the native text range`);
  let s = i ? a.before() : a.after(),
    c = e.doc.resolve(s);
  if (G(i ? c.nodeBefore : c.nodeAfter)) {
    if (a.parent.content.size === 0) {
      let t = a.before();
      return (e.delete(t, a.after()), Wi(e, t, +!i));
    }
    return Wi(e, s, +!i);
  }
  if (
    a.parent.type.spec.code &&
    a.parent.content.size === 0 &&
    a.before() === 0
  ) {
    e.setBlockType(a.before(), a.after(), e.doc.type.schema.nodes.paragraph);
    return;
  }
  let l = i ? c.nodeBefore : c.nodeAfter;
  if (
    l?.isTextblock &&
    (l.type.spec.code || a.parent.type.spec.code) &&
    (l.type !== a.parent.type ||
      ri(l.type.name, l.attrs).lang !==
        ri(a.parent.type.name, a.parent.attrs).lang)
  ) {
    i &&
      a.parent.type.spec.code &&
      a.parent.content.size === 0 &&
      e.delete(a.before(), a.after());
    let t = o.findFrom(
      e.doc.resolve(Math.min(s, e.doc.content.size)),
      i ? -1 : 1,
      !0,
    );
    t !== null && e.setSelection(t);
    return;
  }
  U(e, i ? m : x);
}
function qi(e) {
  let t = e.selection.$from;
  for (let n = t.depth; n > 0; n--) {
    let r = t.node(n);
    if (r.type.name === `task_list_item`) {
      e.setNodeMarkup(t.before(n), void 0, {
        ...r.attrs,
        checked: !r.attrs.checked,
      });
      return;
    }
  }
  j(`The selection is not in a checklist item`);
}
function Ji(e) {
  switch (e) {
    case `bullet_list`:
      return `list`;
    case `list_item`:
      return `regular_list_item`;
    default:
      return e;
  }
}
function Yi(e) {
  let t = {
    text: 0,
    marks: 0,
    autoformatLists: 0,
    selectionAfter: 0,
    mark: 5,
    blockStyle: 6,
    listStyle: 7,
    replacements: 13,
    textSelectionAfter: 13,
  };
  for (let n of Object.keys(t))
    e[n] !== void 0 &&
      e.action !== t[n] &&
      j(`The ${n} field does not belong to this input action`);
}
function Xi(e, t, n) {
  Yi(t);
  let { from: r, to: i } = H(e, t.range);
  if (
    t.action === 3 &&
    n !== void 0 &&
    t.sessionId === n.sessionId &&
    e.doc.eq(n.document) &&
    r === i &&
    r === n.caret
  ) {
    for (let t of n.steps) Di(e, t);
    H(e, n.selection);
    return;
  }
  let a = e.doc.type.schema,
    o = e.doc.resolve(r);
  if (
    r === i &&
    !o.parent.isTextblock &&
    (G(o.nodeBefore) || G(o.nodeAfter)) &&
    [0, 1, 2].includes(t.action)
  ) {
    let n = t.range.head.affinity === 0 && G(o.nodeBefore),
      i = n ? o.nodeAfter : o.nodeBefore,
      s = t.action !== 1 && i?.type === a.nodes.paragraph;
    if (
      (s || e.insert(r, a.nodes.paragraph.create()),
      e.setSelection(d.create(e.doc, s && !n ? r - 1 : r + 1)),
      t.action === 1)
    )
      return;
    t = { ...t, range: Zi(e) };
  }
  switch (t.action) {
    case 13: {
      Array.isArray(t.replacements) || j(`Text replacements are missing`);
      let n = e.doc,
        r = t.replacements
          .map((t) => ({ edit: t, ...vi(e.doc, t.range) }))
          .sort((e, t) => t.from - e.from);
      for (let e = 0; e < r.length; e++) {
        let t = r[e];
        (e > 0 && t.to > r[e - 1].from && j(`Text transaction ranges overlap`),
          (!n.resolve(t.from).parent.isTextblock ||
            !n.resolve(t.to).parent.isTextblock) &&
            j(`Text transactions require editable text endpoints`),
          n.nodesBetween(t.from, t.to, (e) => {
            e.isBlock &&
              e.isLeaf &&
              j(`Text transactions cannot remove non-text blocks`);
          }));
      }
      let i = e.mapping.maps.length;
      for (let { edit: t } of r) Bi(e, t.range, t.text, []);
      let a = e.mapping.slice(i);
      if (t.textSelectionAfter !== void 0) {
        let r = (t) => {
          (!n.nodeAt(gi(n, t.blockPosition))?.isTextblock ||
            !Number.isInteger(t.offset) ||
            t.offset < 0) &&
            j(`The final text selection is invalid`);
          let r = a.mapResult(t.blockPosition, 1),
            i = e.doc.nodeAt(r.pos);
          return (
            (r.deleted || !i?.isTextblock || t.offset > i.content.size) &&
              j(`The final text selection's block was removed`),
            r.pos + 1 + t.offset
          );
        };
        H(e, {
          anchor: { position: r(t.textSelectionAfter.anchor), affinity: 1 },
          head: { position: r(t.textSelectionAfter.head), affinity: 1 },
        });
      } else
        H(e, {
          anchor: {
            ...t.range.anchor,
            position: a.map(t.range.anchor.position, 1),
          },
          head: { ...t.range.head, position: a.map(t.range.head.position, 1) },
        });
      break;
    }
    case 0: {
      (t.text === void 0 && j(`The input text is missing`),
        Bi(
          e,
          t.range,
          t.text,
          (t.marks ?? []).map((e) => di(a, e)),
        ),
        t.selectionAfter !== void 0 && H(e, t.selectionAfter));
      let n = e.getMeta(io) ?? t.range;
      if (
        n.anchor.position === n.head.position &&
        (n.head.position === r || n.head.position === i) &&
        t.autoformatLists &&
        t.text?.endsWith(` `) &&
        e.selection.empty &&
        t.sessionId !== void 0
      ) {
        let n = e.selection.$from;
        if (
          n.parent.type === a.nodes.paragraph &&
          n.parentOffset <= 11 &&
          yi(n) === void 0
        ) {
          let r = n.parent.textBetween(0, n.parentOffset),
            i = /^(?:([-+*])|([1-9]\d{0,8})\.|\[([ xX])\]) $/.exec(r);
          if (i !== null) {
            let r = e.steps.length,
              a = Zi(e);
            (e.delete(n.start(), n.pos),
              Pi(e, {
                range: Zi(e),
                type: i[2] === void 0 ? `bullet_list` : `ordered_list`,
                attrs:
                  i[2] === void 0 ? void 0 : { startingNumber: Number(i[2]) },
                itemType:
                  i[3] === void 0 ? `regular_list_item` : `task_list_item`,
              }),
              i[3]?.toLowerCase() === `x` && qi(e),
              e.setMeta(ro, {
                document: e.doc,
                steps: e.steps
                  .slice(r)
                  .map((t, n) => t.invert(e.docs[r + n]))
                  .reverse(),
                selection: a,
                sessionId: t.sessionId,
                caret: e.selection.from,
              }));
          }
        }
      }
      break;
    }
    case 1:
    case 2:
      if (e.selection.$from.parent.type.spec.code) {
        e.insertText(`
`);
        break;
      }
      if (
        t.action === 1 &&
        yi(e.selection.$from) === a.nodes.task_list_item &&
        (e.selection.$from.sameParent(e.selection.$to) || e.deleteSelection(),
        U(e, Ce(a.nodes.task_list_item)))
      ) {
        let { $from: t } = e.selection;
        for (let n = t.depth; n > 0; --n) {
          let r = t.node(n);
          if (r.type === a.nodes.task_list_item) {
            r.attrs.checked === !0 &&
              e.setNodeMarkup(t.before(n), void 0, { ...r.attrs, checked: !1 });
            break;
          }
        }
        break;
      }
      Li(e, { range: Zi(e), replacement: { kind: t.action === 1 ? 2 : 3 } });
      break;
    case 3:
    case 4:
      return Ki(e, t);
    case 5: {
      if ((t.mark === void 0 && j(`The mark is missing`), e.selection.empty))
        break;
      let n = di(a, t.mark),
        o = [`bold`, `strong`].includes(t.mark.type)
          ? [a.marks.bold, a.marks.strong]
          : [`italic`, `em`].includes(t.mark.type)
            ? [a.marks.italic, a.marks.em]
            : [n.type];
      (e.doc.nodesBetween(r, i, (t, a) => {
        if (t.isText)
          for (let s of o) {
            if (s === n.type || s.isInSet(t.marks) === void 0) continue;
            let o = Math.max(r, a),
              c = Math.min(i, a + t.nodeSize);
            (e.removeMark(o, c, s), e.addMark(o, c, n));
          }
      }),
        U(
          e,
          _e(n.type, n.attrs, { removeWhenPresent: !1, includeWhitespace: !0 }),
        ));
      break;
    }
    case 6: {
      let n = Vi(t.blockStyle),
        a = e.doc.type.schema.nodes[n.type],
        o = !0,
        s = !1;
      (e.doc.nodesBetween(r, i, (e, t, r, i) => {
        e.isTextblock &&
          r !== null &&
          (r.canReplaceWith(i, i + 1, a) || (X.has(r.type.name) && i === 0)) &&
          ((s = !0),
          (o =
            o &&
            e.type.name === n.type &&
            (n.attrs?.level === void 0 || e.attrs.level === n.attrs.level)));
      }),
        wi(e, Si(e), () => {
          let t = e.selection.$from;
          (X.has(t.node(t.depth - 1).type.name) &&
            t.index(t.depth - 1) === 0 &&
            ji(e),
            Qi(e, {
              kind: 2,
              setBlockType: {
                range: Zi(e),
                type: s && o ? `paragraph` : n.type,
                attrs: s && o ? void 0 : n.attrs,
              },
            }));
        }));
      break;
    }
    case 7: {
      let n = Hi(t.listStyle),
        r = !0;
      (wi(e, Ci(e), () => {
        let t = xi(e);
        r =
          r &&
          t !== void 0 &&
          Ji(t.parent.type.name) === Ji(n.type) &&
          Array.from({ length: t.endIndex - t.startIndex }, (e, n) =>
            t.parent.child(t.startIndex + n),
          ).every((e) => Ji(e.type.name) === Ji(n.itemType));
      }),
        Pi(e, {
          range: t.range,
          type: r ? void 0 : n.type,
          itemType: r ? void 0 : n.itemType,
        }));
      break;
    }
    case 12:
      if (e.selection.$from.parent.type.spec.code) {
        e.insertText(`	`);
        break;
      }
      (bi(e)?.startIndex ?? 0) > 0 && ki(e, 1);
      break;
    case 10:
    case 11:
      bi(e) !== void 0 &&
        (t.action === 11 || (bi(e)?.startIndex ?? 0) > 0) &&
        ki(e, t.action === 10 ? 1 : -1);
      break;
    case 8: {
      let t = a.nodes.horizontal_rule.create();
      if (
        r === i &&
        !o.parent.isTextblock &&
        (G(o.nodeBefore) || G(o.nodeAfter))
      )
        return (e.insert(r, t), Wi(e, r + t.nodeSize, 0));
      let n = e.steps.length;
      e.replaceSelectionWith(t);
      let s = e.mapping.slice(n).map(i, 1);
      if (G(e.doc.resolve(s).nodeBefore)) return Wi(e, s, 0);
      break;
    }
    case 9: {
      qi(e);
      let t = e.getMeta(io);
      if (t !== void 0) {
        let n = (t) => ({
          ...t,
          position: e.mapping.map(t.position, t.affinity === 0 ? -1 : 1),
        });
        H(e, { anchor: n(t.anchor), head: n(t.head) });
      }
      break;
    }
    default:
      j(`The input action is invalid`);
  }
}
function Zi(e) {
  return {
    anchor: { position: e.selection.anchor, affinity: 1 },
    head: { position: e.selection.head, affinity: 1 },
  };
}
function Qi(e, t) {
  let n = e.doc.type.schema;
  switch (t.kind) {
    case 0:
      Li(e, W(t, `replaceRange`));
      break;
    case 10:
      return Ri(e, W(t, `paste`));
    case 9: {
      let r = W(t, `replaceAround`),
        { from: i, to: a } = vi(e.doc, r.range),
        o = vi(e.doc, r.gap),
        s = mi(r.slice, n),
        c = ti(r.insert, `The slice insertion`);
      ((o.from < i ||
        o.to > a ||
        c > s.size ||
        typeof r.structure != `boolean`) &&
        j(`The replacement gap or slice insertion is invalid`),
        e.maybeStep(new g(i, a, o.from, o.to, s, c, r.structure)).failed !==
          null && j(`The slice does not fit around the preserved range`));
      break;
    }
    case 1: {
      let r = W(t, `setMark`),
        { from: i, to: a } = vi(e.doc, r.range);
      (typeof r.enabled != `boolean` || n.marks[r.mark.type] === void 0) &&
        j(`The mark change is invalid`);
      let o = r.enabled ? di(n, r.mark) : void 0;
      !r.enabled && r.mark.attrs !== void 0 && di(n, r.mark);
      let s = [];
      e.doc.nodesBetween(i, a, (e, t) => {
        e.isText &&
          s.push({ from: Math.max(i, t), to: Math.min(a, t + e.nodeSize) });
      });
      for (let t of s)
        o === void 0
          ? e.removeMark(t.from, t.to, n.marks[r.mark.type])
          : e.addMark(t.from, t.to, o);
      break;
    }
    case 2: {
      let r = W(t, `setBlockType`),
        { from: i, to: a } = H(e, r.range),
        o = n.nodes[r.type],
        s = ui(r.type, r.attrs);
      r.type === `blockquote`
        ? U(e, be(o, s)) || j(`The selection cannot be made into a blockquote`)
        : o !== void 0 &&
            o.isTextblock &&
            [`paragraph`, `heading`, `code_block`].includes(r.type)
          ? e.setBlockType(i, a, o, (e) => (e.type === o ? ii(e, s) : s))
          : j(`The block type is invalid`);
      break;
    }
    case 3:
      Pi(e, W(t, `setList`));
      break;
    case 4: {
      let n = W(t, `indent`);
      (n.delta !== -1 &&
        n.delta !== 1 &&
        j(`List indentation must change by one level`),
        H(e, n.range),
        ki(e, n.delta));
      break;
    }
    case 5: {
      let n = W(t, `setChecked`),
        r = Ii(e.doc, n.position);
      ((r.type.name !== `task_list_item` || typeof n.checked != `boolean`) &&
        j(`The target is not a task list item`),
        e.setNodeMarkup(n.position, void 0, {
          ...r.attrs,
          checked: n.checked,
        }));
      break;
    }
    case 6: {
      let n = W(t, `setNodeAttributes`),
        r = Ii(e.doc, n.position);
      r.isText && j(`A text node has no editable attributes`);
      let i = ii(r, ui(r.type.name, n.attrs));
      if (r.type.name === `writing_block_image`) {
        for (let [t, a] of Object.entries(r.type.create(i).attrs))
          r.attrs[t] !== a && e.setNodeAttribute(n.position, t, a);
        break;
      }
      r.hasMarkup(r.type, i, r.marks) || e.setNodeMarkup(n.position, void 0, i);
      break;
    }
    case 12: {
      let n =
        ui(`doc`, { theme: W(t, `setDocumentTheme`).theme }).theme ?? null;
      e.doc.hasMarkup(e.doc.type, { ...e.doc.attrs, theme: n }) ||
        e.setDocAttribute(`theme`, n);
      break;
    }
    case 7: {
      let r = W(t, `insertSlice`),
        i = _i(e.doc, r.at);
      Oi(e, i, i, mi(r.slice, n), !1);
      break;
    }
    case 8: {
      let n = W(t, `removeNode`),
        r = Ii(e.doc, n.position);
      e.deleteRange(n.position, n.position + r.nodeSize);
      break;
    }
    default:
      j(`The editor operation kind is invalid`);
  }
}
function $i(e, t, n, r) {
  Array.isArray(t) || j(`The edit operations must be an array`);
  let i = e.tr;
  i.setMeta(io, r);
  let a;
  try {
    for (let e of t) {
      let r =
        e.kind === 11
          ? Xi(i, W(e, `input`), t.length === 1 ? n : void 0)
          : Qi(i, e);
      switch (e.kind) {
        case 11:
        case 0:
        case 10:
        case 2:
        case 3:
        case 4:
          a = r ?? Zi(i);
          break;
        case 1:
          break;
        default:
          a = void 0;
      }
    }
    let e = B(i.doc);
    return (
      e !== void 0 && j(e),
      { transaction: i, inputRuleUndo: i.getMeta(ro), selection: a }
    );
  } catch (e) {
    throw (
      e instanceof q ||
        ((e instanceof RangeError || e instanceof no) &&
          j(`The operation does not fit the document structure`)),
      e
    );
  }
}
function ea(e, t) {
  let n = new r(0, e.content.size, new T(t.content, 0, 0));
  if (!n.apply(e).doc?.eq(t))
    throw Error(`The document replacement could not be replayed exactly`);
  return n;
}
function ta(e, t) {
  let n = e.content.findDiffStart(t.content);
  if (n === null) return e.eq(t) ? void 0 : ea(e, t);
  let i = e.content.findDiffEnd(t.content),
    a = i?.a ?? e.content.size,
    o = i?.b ?? t.content.size;
  (a < n && ((o += n - a), (a = n)),
    o < n && ((a += n - o), (o = n)),
    (!hi(e, n) || !hi(t, n)) && --n,
    hi(e, a) || (a += 1),
    hi(t, o) || (o += 1));
  try {
    let i = new r(n, a, t.slice(n, o));
    if (i.apply(e).doc?.eq(t)) return i;
  } catch (e) {
    if (!(e instanceof RangeError) && !(e instanceof he)) throw e;
  }
  return ea(e, t);
}
function na(e, t, n) {
  let i = li(n.slice);
  return new r(n.from, n.to, mi(i, e.type.schema)).apply(e).doc?.eq(t)
    ? { from: n.from, to: n.to, slice: i }
    : void 0;
}
function ra(e, t) {
  let n = e.type.schema.nodeFromJSON(si(e)),
    r = t.type.schema.nodeFromJSON(si(t)),
    i = n.type.create(r.attrs, n.content, n.marks),
    a = ta(i, r);
  if (a === void 0) return [];
  let o = na(i, r, a) ?? na(i, r, ea(i, r));
  if (o === void 0)
    throw Error(`The document projection could not be replayed exactly`);
  return [o];
}
function ia(e) {
  if (
    !oo.has(e) &&
    (e.emit !== ao ||
      e._transaction !== null ||
      e._transactionCleanups.length !== 0)
  )
    throw new q(
      6,
      `The Yjs document has custom event delivery or an unfinished transaction`,
    );
}
function aa(e, t) {
  if (oo.has(e)) return t();
  ia(e);
  let n = Object.getOwnPropertyDescriptor(e, `emit`),
    r = [],
    i = (t, n) => {
      let i = Array.from(e._observers.get(t) ?? []);
      for (let e of i)
        try {
          e(...n);
        } catch (e) {
          r.push({ event: t, cause: e });
        }
    },
    a = !1,
    o,
    s;
  (Object.defineProperty(e, "emit", {
    configurable: !0,
    writable: !0,
    value: i,
  }),
    oo.add(e));
  try {
    ((o = t()), (a = !0));
  } catch (e) {
    s = e;
  } finally {
    (oo.delete(e),
      n === void 0
        ? Reflect.deleteProperty(e, `emit`)
        : Object.defineProperty(e, "emit", n));
  }
  if (!a)
    throw (
      r.length !== 0 &&
        console.warn(
          `Collaborative editor also contained a Yjs listener failure while handling a document error`,
        ),
      s
    );
  if (r.length !== 0) throw new so(r);
  return o;
}
function oa() {
  return { sequence: ++mo, pendingUpdates: [], savedSnapshot: Vt };
}
function sa(e, t, n) {
  e.savedSnapshot = mr(e.savedSnapshot, n);
  let r = e.pendingUpdates.filter(
      (t) => !t.local || !Ne(e.savedSnapshot, t.bytes),
    ),
    i = r.filter((e) => e.local).map((e) => e.bytes),
    a = t.filter((t) => !Ne(e.savedSnapshot, t)),
    o = je([...i, ...a]),
    s = !F(je(i), o);
  return !s && r.length === e.pendingUpdates.length
    ? !1
    : ((e.sequence = ++mo),
      s && r.push({ sequence: e.sequence, bytes: o, local: !0 }),
      (e.pendingUpdates = r),
      !0);
}
function ca(e, t) {
  let n = new Ie();
  try {
    return (e !== void 0 && He(n, e, co), He(n, t, lo), n);
  } catch {
    throw (n.destroy(), new q(3, `The document update could not be decoded`));
  }
}
function la(e) {
  let t = V(e);
  if (!t.supported) throw M(t.reason ?? `The document schema is not supported`);
}
function ua(e, t) {
  if (V(e).supported)
    try {
      let n = new Qa(e, t);
      return B(n.document) === void 0 ? n : void 0;
    } catch {
      console.warn(
        `Collaborative editor could not project the document; retaining it read-only`,
      );
      return;
    }
}
function da(e, t) {
  if (e?.schema !== 0)
    throw M(`The requested document schema is not supported`);
  (typeof e.onChange != `function` ||
    typeof e.onPresenceChange != `function`) &&
    j(`Document and presence listeners are required`);
  let n = e.initialState;
  ((typeof n != `object` ||
    !n ||
    Object.keys(n).some((e) => e !== `kind` && e !== `update`) ||
    (n.kind === 0 && n.update !== void 0) ||
    (n.kind === 1 && n.update === void 0) ||
    (n.kind !== 0 && n.kind !== 1)) &&
    j(`Initial state must contain exactly its selected payload`),
    t !== void 0 &&
      (!(t.document instanceof Ie) ||
        t.document.isDestroyed ||
        t.fragment.constructor !== We ||
        t.fragment.doc !== t.document ||
        V(t.document).root !== t.fragment ||
        t.awareness.doc !== t.document ||
        t.awareness.clientID !== t.document.clientID ||
        !Lr(t.schema)) &&
      j(
        `The borrowed document, fragment, schema, and presence must belong to one compatible session`,
      ));
  let r = t?.schema ?? Ir(),
    i;
  try {
    if (t !== void 0) {
      ((i = t.document), ia(i));
      let e = ua(i, r);
      if (n.kind === 1) {
        let e = ca(
          void 0,
          pr(
            n.update ??
              j(`Initial state must contain exactly its selected payload`),
          ),
        );
        try {
          F(D(e), D(i)) ||
            j(`The initial update does not match the borrowed document`);
        } finally {
          e.destroy();
        }
      } else
        V(i).uninitialized ||
          j(`An existing borrowed document cannot be opened as a new document`);
      return { document: i, schema: r, binding: e, borrowed: t };
    }
    i =
      n.kind === 1
        ? ca(
            void 0,
            pr(
              n.update ??
                j(`Initial state must contain exactly its selected payload`),
            ),
          )
        : new Ie();
    let e = ua(i, r);
    if (n.kind === 0) {
      if (e === void 0) throw M(`The initial document schema is unsupported`);
      let t = e.document,
        n = B(t);
      ((t.type !== r.topNodeType || n !== void 0) &&
        j(n ?? `The initial document uses a different schema`),
        e.commit(t, co),
        la(i),
        e.refresh().eq(t) ||
          j(
            `The initial document cannot be represented without changing its content`,
          ));
    }
    return {
      document: i,
      schema: r,
      binding: e,
      borrowed: void 0,
      privateDocument: fo,
    };
  } catch (e) {
    throw (t === void 0 && i?.destroy(), e);
  }
}
function fa() {
  console.warn(
    `Collaborative editor committed a change before a host callback failed`,
  );
}
function pa(e, t, n) {
  try {
    return { status: 0, engine: new ho(e, da(e, t), n), error: void 0 };
  } catch (t) {
    let n = N(t, 1);
    return (
      e.debug?.record(`session`, `open.failed`, {
        initialState: e.initialState,
        error: n,
      }),
      { status: n.code === 2 ? 1 : 2, engine: void 0, error: n }
    );
  }
}
function ma(e) {
  return {
    recovery: new Uint8Array(e.recovery),
    authoritative: new Uint8Array(e.authoritative),
    pendingLocalUpdates: e.pendingLocalUpdates.map((e) => new Uint8Array(e)),
    savedSnapshot: Dt(e.savedSnapshot),
  };
}
function ha(e) {
  try {
    return {
      ...e,
      checkpoint: P(e.checkpoint, 3),
      authoritativeCheckpoint: P(e.authoritativeCheckpoint, 3),
      pendingLocalUpdate:
        e.pendingLocalUpdate === void 0 ? void 0 : P(e.pendingLocalUpdate, 3),
      savedSnapshot:
        e.savedSnapshot === void 0 ? void 0 : P(e.savedSnapshot, 3),
      journal: e.journal.map((e) => ({ ...e, bytes: P(e.bytes, 3) })),
    };
  } catch {
    throw new Q({
      kind: 2,
      message: `Saved document updates could not be restored. The recovery copy has been kept.`,
    });
  }
}
function ga(e) {
  return _a(e, e.journal);
}
function _a(e, t) {
  try {
    let n = [e.authoritativeCheckpoint],
      r = [e.checkpoint],
      i = [];
    e.pendingLocalUpdate === void 0
      ? e.hasLocalEdits && i.push(e.checkpoint)
      : i.push(e.pendingLocalUpdate);
    let a = e.savedSnapshot === void 0 ? Vt : Dt(e.savedSnapshot);
    for (let e of t) {
      if (e.source === 3) {
        a = mr(a, Dt(e.bytes));
        continue;
      }
      (r.push(e.bytes),
        e.source === 2
          ? (n = [e.bytes])
          : e.source === 1
            ? n.push(e.bytes)
            : e.source === 0 && i.push(e.bytes));
    }
    let o = je(r),
      s = je(n);
    return (
      Pt(o),
      Pt(s),
      {
        recovery: o,
        authoritative: s,
        pendingLocalUpdates: i.filter((e) => !Ne(a, e)),
        savedSnapshot: a,
      }
    );
  } catch {
    throw new Q({
      kind: 2,
      message: `Saved document updates could not be restored. The recovery copy has been kept.`,
    });
  }
}
function va(e, t) {
  let n = Pt(bt(e, Tt(t)));
  if (n.structs.length !== 0) return !0;
  let r = Pt(t).ds.clients;
  for (let [e, t] of n.ds.clients) {
    let n = r.get(e) ?? [];
    for (let e of t)
      if (
        !n.some((t) => t.clock <= e.clock && t.clock + t.len >= e.clock + e.len)
      )
        return !0;
  }
  return !1;
}
function ya(e, t, n) {
  if (
    (e.debug?.setDocumentId(t.stored.documentId),
    e.debug?.record(`storage`, `row.restored`, {
      documentId: t.stored.documentId,
      stored: t.stored,
    }),
    t.stored.schema !== e.schema)
  )
    return {
      status: 1,
      engine: void 0,
      error: {
        code: 2,
        message: `The saved document uses a different editor schema.`,
      },
    };
  let r = ga(t.stored),
    i = oa();
  sa(i, r.pendingLocalUpdates, r.savedSnapshot);
  let a = (t) =>
      pa(
        {
          debug: e.debug,
          schema: e.schema,
          initialState: { kind: 1, update: I(t) },
          onChange: (e) => s.handleEditorChange(e),
          onPresenceChange: e.onPresenceChange,
          onSynchronizationChange: e.onSynchronizationChange,
        },
        void 0,
        i,
      ),
    o = a(t.stored.access === 0 ? r.authoritative : r.recovery);
  if (o.engine === void 0) return { ...o, engine: void 0 };
  let s = new bo(o.engine, e, t, a, i, n);
  return (s.notifyState(), { ...o, engine: s });
}
function ba() {
  return Do.slice();
}
function xa(e) {
  return e ?? Co;
}
function Sa() {
  return ba();
}
function Ca(e) {
  return xa(e);
}
function wa(e) {
  return e.persistence === void 0
    ? pa(e, void 0)
    : ya(e, e.persistence, void 0);
}
var Ta,
  Ea,
  Da,
  K,
  Oa,
  q,
  ka,
  Aa,
  ja,
  Ma,
  Na,
  Pa,
  Fa,
  J,
  Ia,
  La,
  Ra,
  za,
  Ba,
  Va,
  Ha,
  Y,
  Ua,
  Wa,
  Ga,
  Ka,
  qa,
  Ja,
  Ya,
  Xa,
  Za,
  Qa,
  $a,
  X,
  eo,
  to,
  no,
  ro,
  io,
  ao,
  oo,
  so,
  co,
  lo,
  Z,
  uo,
  fo,
  po,
  mo,
  ho,
  Q,
  go,
  _o,
  vo,
  yo,
  bo,
  xo,
  So,
  Co,
  wo,
  $,
  To,
  Eo,
  Do;
function Oo() {
  return (Oo = e(() => {
    (ee(),
      b(),
      ur(),
      bn(),
      nr(),
      Gt(),
      ut(),
      mn(),
      xe(),
      sr(),
      (Ta = t(dr(), 1)),
      ye(),
      ne(),
      (Ea = Object.defineProperty),
      (Da = (e, t, n) =>
        t in e
          ? Ea(e, t, {
              enumerable: !0,
              configurable: !0,
              writable: !0,
              value: n,
            })
          : (e[t] = n)),
      (K = (e, t, n) => Da(e, typeof t == `symbol` ? t : t + ``, n)),
      (Oa = {
        mergeUpdates: (e) => je(Array.from(e)),
        snapshotContainsUpdate: (e, t) => Ne(Dt(e), t),
      }),
      (q = class extends Error {
        constructor(e, t) {
          (super(t),
            K(this, `detail`),
            (this.name = `EngineFailure`),
            (this.detail = { code: e, message: t }));
        }
      }),
      (ka = class extends q {
        constructor(e) {
          (super(6, `The collaborative editor could not release ${e[0].step}`),
            K(this, `cause`),
            K(this, `failures`),
            (this.cause = e[0].cause),
            (this.failures = e));
        }
      }),
      (Aa = [
        `#2c67c5`,
        `#ba2623`,
        `#3a843f`,
        `#7849d1`,
        `#ac4f23`,
        `#ab4f7a`,
        `#95611f`,
        `#0f766e`,
        `#4338ca`,
        `#0e7490`,
        `#a21caf`,
        `#4d7c0f`,
        `#be123c`,
        `#475569`,
        `#6d28d9`,
        `#075985`,
      ]),
      (ja = `#475569`),
      (Ma = class {
        constructor() {
          (K(this, `fallbackColors`, new Map()),
            K(this, `serverColors`, new Map()),
            K(this, `nextColorIndex`, 0));
        }
        updateParticipants(e) {
          let t = new Set(),
            n = new Map();
          for (let { userId: r, color: i } of e)
            r !== void 0 && (t.add(r), i !== void 0 && i !== ja && n.set(r, i));
          this.serverColors = n;
          let r = Aa.map(() => 0);
          for (let e of t) {
            let t = this.getAssignedColor(e);
            if (t === void 0) continue;
            let n = Aa.findIndex((e) => e === t.toLowerCase());
            n >= 0 && (r[n] += 1);
          }
          for (let e of t)
            this.getAssignedColor(e) === void 0 &&
              this.fallbackColors.set(e, this.allocateColor(r));
        }
        getColor(e) {
          if (e !== void 0) {
            let t = this.getAssignedColor(e);
            if (t !== void 0) return t;
          }
          return ja;
        }
        getAssignedColor(e) {
          return this.serverColors.get(e) ?? this.fallbackColors.get(e);
        }
        allocateColor(e) {
          let t = Math.min(...e),
            n = this.nextColorIndex;
          for (; e[n] !== t; ) n = (n + 1) % Aa.length;
          return (
            (this.nextColorIndex = (n + 1) % Aa.length),
            (e[n] += 1),
            Aa[n]
          );
        }
      }),
      (Na = {}),
      (Pa = /^#[0-9a-fA-F]{6}$/),
      (Fa = class {
        constructor(e, t, n) {
          (K(this, `awareness`),
            K(this, `owned`),
            K(this, `emit`),
            K(this, `onUpdate`),
            K(this, `colors`, new Ma()),
            K(this, `visible`, new Map()),
            K(this, `localClock`),
            K(this, `closed`, !1),
            (this.owned = t === void 0),
            (this.awareness = t ?? new un(e)),
            (this.emit = n),
            this.owned && this.awareness.setLocalState(null),
            (this.visible = this.readVisible()),
            (this.localClock = this.awareness.meta.get(
              this.awareness.clientID,
            )?.clock),
            (this.onUpdate = () => {
              this.publish();
            }),
            this.awareness.on(`update`, this.onUpdate));
        }
        readVisible() {
          let e = new Map(),
            t = [];
          for (let [n, r] of this.awareness.getStates()) {
            if (!L(r)) continue;
            let i = xr(r, !1);
            (e.set(n, i),
              n !== this.awareness.clientID &&
                i.user !== void 0 &&
                t.push(i.user));
          }
          this.colors.updateParticipants(t);
          let n = new Map();
          for (let [t, { user: r, cursor: i }] of e) {
            let e =
              t === this.awareness.clientID
                ? r?.color
                : this.colors.getColor(r?.userId);
            n.set(t, {
              ...(r === void 0 || e === void 0
                ? {}
                : { user: { ...r, color: e } }),
              ...(i === void 0 ? {} : { cursor: i }),
            });
          }
          return n;
        }
        publish() {
          if (this.closed) return !1;
          let e = this.readVisible(),
            t = [],
            n = [];
          for (let [n, r] of e) {
            let e = this.visible.get(n);
            (e === void 0 || Tr(e) !== Tr(r)) &&
              t.push({ clientId: { value: String(n) }, state: r });
          }
          for (let t of this.visible.keys())
            e.has(t) || n.push({ value: String(t) });
          let r = this.awareness.clientID,
            i = this.awareness.meta.get(r)?.clock,
            a =
              i !== void 0 && i !== this.localClock
                ? {
                    yjs: {
                      clientId: { value: String(r) },
                      bytes: fn(this.awareness, [r]),
                    },
                  }
                : void 0;
          if (
            ((this.visible = e),
            (this.localClock = i),
            t.length === 0 && n.length === 0 && a === void 0)
          )
            return !1;
          try {
            this.emit({ upserts: t, removed: n, update: a });
          } catch {
            console.warn(
              `Collaborative editor presence listener failed after a committed change`,
            );
          }
          return !0;
        }
        marker() {
          let e = new Set([
            ...this.awareness.meta.keys(),
            ...this.awareness.states.keys(),
          ]);
          return new Map(
            Array.from(e, (e) => [
              e,
              {
                clock: this.awareness.meta.get(e)?.clock,
                state: this.awareness.states.get(e),
              },
            ]),
          );
        }
        changedSince(e) {
          let t = this.marker();
          if (t.size !== e.size) return !0;
          for (let [n, r] of t) {
            let t = e.get(n);
            if (t === void 0 || t.clock !== r.clock || t.state !== r.state)
              return !0;
          }
          return !1;
        }
        perform(e) {
          let t = this.marker();
          try {
            let t = e();
            return (this.publish(), { status: +!t, error: void 0 });
          } catch (e) {
            let n = this.changedSince(t);
            return (
              this.publish(),
              n
                ? (console.warn(
                    `Collaborative editor presence committed before a host listener failed`,
                  ),
                  { status: 0, error: void 0 })
                : { status: 2, error: N(e, 7) }
            );
          }
        }
        setLocal(e) {
          return this.perform(() => {
            let t = this.awareness.getLocalState(),
              n = e === void 0 ? null : Cr(e, t);
            return (
              JSON.stringify(t) !== JSON.stringify(n) &&
              (this.awareness.setLocalState(n), !0)
            );
          });
        }
        setLocalCursor(e) {
          return this.perform(() => {
            let t = this.awareness.getLocalState();
            if (t === null) return !1;
            let n = { ...t };
            return (
              e === void 0 ? delete n.cursor : (n.cursor = Sr(e)),
              JSON.stringify(t) !== JSON.stringify(n) &&
                (this.awareness.setLocalState(n), !0)
            );
          });
        }
        refreshLocal() {
          return this.perform(() => {
            let e = this.awareness.getLocalState();
            return e !== null && (this.awareness.setLocalState(e), !0);
          });
        }
        applyRemote(e) {
          return this.perform(() => {
            let t = wr(e);
            if (t.client === this.awareness.clientID) return !1;
            let n = this.awareness.meta.get(t.client)?.clock,
              r = this.awareness.states.has(t.client);
            return (
              pn(this.awareness, t.bytes, Na),
              n !== this.awareness.meta.get(t.client)?.clock ||
                r !== this.awareness.states.has(t.client)
            );
          });
        }
        removeRemote(e) {
          return this.perform(() => {
            let t = vr(e);
            t === this.awareness.clientID &&
              R(`A remote removal cannot withdraw this client`);
            let n = this.awareness.states.has(t);
            return (dn(this.awareness, [t], Na), n);
          });
        }
        snapshot() {
          return {
            localClientId: { value: String(this.awareness.clientID) },
            clients: Array.from(this.readVisible(), ([e, t]) => ({
              clientId: { value: String(e) },
              state: t,
            })).sort(
              (e, t) => Number(e.clientId.value) - Number(t.clientId.value),
            ),
          };
        }
        close() {
          if (!this.closed)
            try {
              if (this.owned && this.awareness.getLocalState() !== null)
                try {
                  this.awareness.setLocalState(null);
                } finally {
                  this.publish();
                }
            } finally {
              ((this.closed = !0),
                fr([
                  {
                    name: `the presence update listener`,
                    run: () => {
                      this.awareness.off(`update`, this.onUpdate);
                    },
                  },
                  {
                    name: `presence timers`,
                    run: () => {
                      this.owned &&
                        clearInterval(this.awareness._checkInterval);
                    },
                  },
                  {
                    name: `presence state`,
                    run: () => {
                      this.owned && this.awareness.destroy();
                    },
                  },
                ]));
            }
        }
      }),
      (J = { default: null }),
      (Ia = `(regular_list_item|task_list_item|list_item)+`),
      (La = {
        href: {},
        title: J,
        disabled: J,
        isAutolink: J,
        isGeneratedAutolink: J,
      }),
      (Ra = {
        blockquote: [],
        bullet_list: [`spread`],
        code_block: [`lang`, `language`],
        doc: [`theme`],
        hard_break: [],
        heading: [`level`],
        horizontal_rule: [],
        list: [`spread`],
        list_item: [],
        ordered_list: [`order`, `spread`, `startingNumber`],
        paragraph: [],
        regular_list_item: [],
        table: [],
        table_cell: [`align`, `colspan`, `columnIndex`, `rowIndex`, `rowspan`],
        table_row: [],
        task_list_item: [`checked`],
      }),
      (za = new Set([
        `bold`,
        `code`,
        `em`,
        `italic`,
        `link`,
        `strikethrough`,
        `strong`,
      ])),
      (Ba = new Set(Object.keys(La))),
      (Va = `writing-block-content`),
      (Ha = `writing-block-epochs`),
      (Y = `writing-block-theme`),
      (Ua = new Set([
        `paragraph`,
        `heading`,
        `list`,
        `bullet_list`,
        `ordered_list`,
        `blockquote`,
        `code_block`,
        `horizontal_rule`,
        `table`,
      ])),
      (Wa = new Set([`list_item`, `regular_list_item`, `task_list_item`])),
      (Ga = {
        src: { default: null },
        alt: { default: `` },
        title: { default: null },
        naturalWidth: { default: null },
        naturalHeight: { default: null },
        scale: { default: null },
      }),
      (Ka = new Set(Object.keys(Ga))),
      (qa =
        /^library-file:libfile[-_][A-Za-z0-9][A-Za-z0-9_-]{0,119}(?:#display=(?:minimal|full))?$/u),
      (Ja = Dr()),
      (Ya = Ir()),
      (Xa = (0, Ta.default)()),
      (Za = class {
        constructor(e, t, n, r) {
          ((this.root = e),
            K(this, `retained`, []),
            K(this, `openings`, new Map()),
            K(this, `closings`, new Map()),
            K(this, `texts`, new Map()),
            K(this, `usedElements`, new Set()),
            K(this, `metadata`),
            K(this, `prepared`, !1));
          let i = r.getMap();
          this.metadata = { mapping: new Map(), isOMark: n.isOMark };
          let a = 0,
            o = 0;
          (i.forEach((e, t, n, r) => {
            (a < e && this.retained.push({ from: a, to: e, offset: o }),
              (a = t),
              (o = r - t));
          }),
            a < t.content.size &&
              this.retained.push({ from: a, to: t.content.size, offset: o }));
          let s,
            c = (e, t, a) => {
              let o = a,
                l = [];
              this.texts.set(e, l);
              for (let u of e.toArray())
                if (u instanceof O) {
                  let e = [];
                  for (let t of this.retained) {
                    let n = Math.max(o, t.from),
                      r = Math.min(o + u.length, t.to);
                    n < r &&
                      e.push({
                        from: n + t.offset,
                        to: r + t.offset,
                        sourceOffset: n - o,
                      });
                  }
                  (l.push({
                    type: u,
                    fragment: Wr(t, o - a, o - a + u.length),
                    position: i.map(o, -1),
                    spans: e,
                  }),
                    (o += u.length));
                } else {
                  let e = n.mapping.get(u);
                  (!(u instanceof E) || e == null || Array.isArray(e)) &&
                    j(`A shared element has no document node mapping`);
                  let t = { type: u, node: e };
                  (r instanceof g && o === r.from && (s = t),
                    this.addToken(this.openings, o, t),
                    this.addToken(this.closings, o + e.nodeSize - 1, t),
                    c(u, e, o + 1),
                    (o += e.nodeSize));
                }
            };
          if (
            (c(e, t, 0),
            r instanceof g &&
              r.from + 1 === r.gapFrom &&
              r.to - 1 === r.gapTo &&
              r.insert === 1 &&
              r.slice.openStart === 0 &&
              r.slice.openEnd === 0 &&
              r.slice.content.childCount === 1)
          ) {
            let e = s,
              t = r.slice.content.child(0);
            e != null &&
              !t.isLeaf &&
              e.node.type === t.type &&
              r.from + e.node.nodeSize === r.to &&
              this.openings.set(r.from, e);
          }
        }
        addToken(e, t, n) {
          let r = this.retained.find((e) => e.from <= t && t < e.to);
          r != null && e.set(t + r.offset, n);
        }
        element(e, t, n) {
          let r = [
            this.openings.get(n),
            this.closings.get(n + t.nodeSize - 1),
          ].find(
            (n) =>
              n != null &&
              n.type.parent === e &&
              n.node.type === t.type &&
              !this.usedElements.has(n.type),
          );
          return (
            r != null && this.usedElements.add(r.type),
            {
              type: r?.type ?? new E(t.type.name),
              node: t,
              position: n,
              source: r,
            }
          );
        }
        children(e, t, n) {
          let r = { from: n, to: n, sources: [] },
            i = [r],
            a = [r];
          t.forEach((t, o) => {
            let s = n + o;
            t.isText
              ? (r.to = s + t.nodeSize)
              : (a.push(this.element(e, t, s)),
                (r = { from: s + t.nodeSize, to: s + t.nodeSize, sources: [] }),
                i.push(r),
                a.push(r));
          });
          for (let r of this.texts.get(e) ?? []) {
            let e = Math.max(n, Math.min(n + t.content.size, r.position)),
              a =
                i.find((e) =>
                  r.spans.some((t) => t.from < e.to && e.from < t.to),
                ) ?? i.find((t) => t.from <= e && e <= t.to);
            (a ??
              j(
                `A shared text container has no destination in its retained parent`,
              ),
              a.sources.push(r));
          }
          let o = [];
          for (let e of a) {
            if (!(`sources` in e)) {
              o.push(e);
              continue;
            }
            let r = e.from;
            if (e.sources.length === 0) {
              r < e.to &&
                o.push({
                  type: new O(),
                  fragment: Wr(t, r - n, e.to - n),
                  from: r,
                  source: void 0,
                });
              continue;
            }
            for (let [i, a] of e.sources.entries()) {
              let s = e.sources[i + 1],
                c =
                  s?.spans.find((t) => t.from < e.to && e.from < t.to)?.from ??
                  s?.position ??
                  e.to,
                l = Math.max(r, Math.min(e.to, c));
              (o.push({
                type: a.type,
                fragment: Wr(t, r - n, l - n),
                from: r,
                source: a,
              }),
                (r = l));
            }
          }
          return o;
        }
        planChildren(e, t, n, r) {
          let i = this.children(e, t, n),
            a = new Set(i.map((e) => e.type)),
            o = e.doc === null ? [] : e.toArray();
          for (let t = o.length - 1; t >= 0; --t)
            a.has(o[t]) || r.push(() => e.delete(t, 1));
          let s = o.filter((e) => a.has(e)),
            c = 0;
          for (let t of i) {
            if (s[c] !== t.type) {
              t.type.doc != null &&
                j(`A transaction tried to move an integrated shared type`);
              let n = c;
              (r.push(() => e.insert(n, [t.type])), s.splice(c, 0, t.type));
            }
            (`node` in t
              ? (Yr(t, r), this.planChildren(t.type, t.node, t.position + 1, r))
              : (Jr(t, r),
                this.metadata.mapping.set(t.type, [...t.fragment.content])),
              (c += 1));
          }
          this.metadata.mapping.set(e, t);
        }
        write(e) {
          return this.prepare(e).commit();
        }
        prepare(e) {
          (this.prepared && j(`A step writer can only prepare once`),
            (this.prepared = !0));
          let t = [];
          this.planChildren(this.root, e, 0, t);
          let n = !1;
          return {
            commit: () => {
              (n && j(`A prepared document write can only commit once`),
                (n = !0));
              for (let e of t) e();
              return this.metadata;
            },
          };
        }
      }),
      (Qa = class {
        constructor(e, t) {
          (K(this, `doc`),
            K(this, `root`),
            K(this, `schema`),
            K(this, `current`));
          let n = V(e);
          if (!n.supported)
            throw M(n.reason ?? `The document schema is unsupported`);
          ((this.doc = e),
            (this.schema = t),
            (this.root = n.root ?? e.getXmlFragment(Va)),
            (this.current = Qr(e, this.root, t)));
        }
        get document() {
          return this.current.document;
        }
        get metadata() {
          return this.current.metadata;
        }
        get uninitialized() {
          return this.root.length === 0;
        }
        refresh() {
          return (
            (this.current = Qr(this.doc, this.root, this.schema)),
            this.current.document
          );
        }
        commit(e, t) {
          (e.check(),
            this.doc.transact(() => {
              (er(this.doc, this.root, e, this.current.metadata),
                Rr(this.doc, e.attrs.theme ?? null));
            }, t),
            (this.current = { document: e, metadata: this.current.metadata }));
        }
        commitTransaction(e, t) {
          if (!e.docChanged) return;
          e.doc.check();
          let n = this.current.document,
            r = this.current.metadata;
          (this.doc.transact(() => {
            this.uninitialized &&
              e.steps.some((e) => !(e instanceof p)) &&
              er(this.doc, this.root, n, r);
            for (let t of e.steps) {
              let e = t.apply(n);
              (e.doc === null &&
                j(e.failed ?? `The document edit could not be applied`),
                t instanceof p
                  ? (Rr(this.doc, e.doc.attrs.theme),
                    r.mapping.set(this.root, e.doc))
                  : (r = new Za(this.root, n, r, t).write(e.doc)),
                (n = e.doc));
            }
          }, t),
            (this.current = { document: n, metadata: r }));
        }
        prepareInlineTransaction(e) {
          if (
            this.uninitialized ||
            e.before !== this.current.document ||
            e.steps.length !== 1
          )
            return;
          let t = e.steps[0];
          if (
            !(t instanceof r) ||
            t.slice.openStart !== 0 ||
            t.slice.openEnd !== 0
          )
            return;
          let n = e.before.resolve(t.from),
            i = e.before.resolve(t.to);
          if (!n.sameParent(i) || !n.parent.isTextblock) return;
          let a = !0;
          if (
            (t.slice.content.forEach((e) => {
              e.isText || (a = !1);
            }),
            !a)
          )
            return;
          let o = this.current,
            s = t.apply(o.document);
          (s.doc === null &&
            j(s.failed ?? `The document edit could not be applied`),
            s.doc.eq(e.doc) ||
              j(`The transaction result does not match its document step`),
            s.doc.check());
          let c = s.doc,
            l = new Za(this.root, o.document, o.metadata, t).prepare(c),
            u = !1;
          return {
            document: c,
            commit: (e) => {
              ((u || this.current !== o) &&
                j(`The prepared document edit is no longer current`),
                (u = !0),
                this.doc.transact(() => {
                  let e = l.commit();
                  this.current = { document: c, metadata: e };
                }, e));
            },
          };
        }
        relativePosition(e, t) {
          let n = rr(e, this.root, this.current.metadata.mapping),
            r = nt(n, this.doc);
          return r === null ? n : zt(r.type, r.index, t);
        }
        absolutePosition(e) {
          let t = nt(e, this.doc)?.type;
          for (; t !== void 0 && t !== this.root; ) {
            let e = t._item?.parent;
            t = e instanceof kt ? e : void 0;
          }
          return t === this.root
            ? ar(this.doc, this.root, e, this.current.metadata.mapping)
            : null;
        }
      }),
      ($a = new Set([`list`, `bullet_list`, `ordered_list`])),
      (X = new Set([`list_item`, `regular_list_item`, `task_list_item`])),
      (eo = new Set([`type`, `attrs`, `content`, `marks`, `text`])),
      (to = new Set([`type`, `attrs`])),
      (no = ce),
      (ro = `nativeInputRuleUndo`),
      (io = `nativeInputSelectionBefore`),
      (ao = Ie.prototype.emit),
      (oo = new WeakSet()),
      (so = class extends q {
        constructor(e) {
          (super(
            6,
            `A Yjs ${e[0].event} listener failed during the document transaction`,
          ),
            K(this, `failures`),
            (this.failures = e));
        }
      }),
      (co = {}),
      (lo = {}),
      (Z = {}),
      (uo = {}),
      (fo = Symbol(`private editor document`)),
      (po = 0),
      (mo = 0),
      (ho = class {
        constructor(e, t, n) {
          (K(this, `updateCodec`, Oa),
            K(this, `debug`),
            K(this, `releaseDebug`),
            K(this, `doc`),
            K(this, `schema`),
            K(this, `editorBinding`),
            K(this, `epoch`),
            K(this, `ownsDocument`),
            K(this, `privateDocument`),
            K(this, `documentExposed`),
            K(this, `onChange`),
            K(this, `onPresenceChange`),
            K(this, `onSynchronizationChange`),
            K(this, `revisionPrefix`),
            K(this, `notifications`, []),
            K(this, `closeListeners`, new Set()),
            K(this, `onDocumentUpdate`),
            K(this, `beforeObservers`),
            K(this, `afterTransactions`),
            K(this, `presence`),
            K(this, `history`),
            K(this, `historySelections`, new WeakMap()),
            K(this, `host`),
            K(this, `state`),
            K(this, `projection`),
            K(this, `committed`),
            K(this, `status`, 0),
            K(this, `revisionNumber`, 0),
            K(this, `webEditNumber`, 0),
            K(this, `lastBytes`),
            K(this, `lastVector`),
            K(this, `lastSnapshot`),
            K(this, `synchronization`),
            K(this, `lastUndoGroup`),
            K(this, `pending`),
            K(this, `operationDepth`, 0),
            K(this, `validatedLocalWrite`, !1),
            K(this, `deliveringNotifications`, !1),
            K(this, `drainScheduled`, !1),
            K(this, `closeRequested`, !1),
            K(this, `closed`, !1),
            K(this, `closePromise`),
            K(this, `closeCompletion`),
            K(this, `closeFailure`),
            K(this, `inputRuleUndo`),
            (this.debug = e.debug),
            (this.synchronization = n ?? oa()),
            (this.doc = t.document),
            (this.schema = t.schema),
            (this.editorBinding = t.binding),
            (this.epoch = V(this.doc).epoch),
            (this.ownsDocument = t.borrowed === void 0),
            (this.privateDocument = t.privateDocument === fo),
            (this.documentExposed = !this.privateDocument),
            (this.onChange = e.onChange),
            (this.onPresenceChange = e.onPresenceChange),
            (this.onSynchronizationChange = e.onSynchronizationChange),
            (this.status = +(t.binding === void 0)),
            (this.projection = t.binding?.document),
            (this.state = f.create({
              schema: this.schema,
              doc: this.projection,
            })),
            (this.lastBytes = D(this.doc)),
            (this.lastVector = Et(this.doc)),
            (this.lastSnapshot = Fe(this.doc)),
            (this.revisionPrefix = `e:${this.doc.clientID.toString(36)}:${(++po).toString(36)}`),
            (this.committed = this.captureProjection()),
            (this.onDocumentUpdate = (e, t, n, r) => {
              if (this.closed) return;
              let i = this.pending ?? this.beginExternal(r);
              (i.changes.push({
                bytes: new Uint8Array(e),
                outbound: r.local && t !== co && t !== lo,
              }),
                i.external && this.scheduleDrain());
            }),
            (this.beforeObservers = (e) => {
              this.closed ||
                (this.validatedLocalWrite && e.origin === Z) ||
                (this.pending === void 0 &&
                  (e.changed.size !== 0 || e.deleteSet.clients.size !== 0) &&
                  this.beginExternal(e),
                this.adoptEpoch(),
                this.status === 0 &&
                  ((this.canPrepareRemoteUpdate() &&
                    e.changed.size === 0 &&
                    e.deleteSet.clients.size === 0 &&
                    (this.doc.share.size === 1 ||
                      (this.doc.share.size === 2 && this.doc.share.has(Y))) &&
                    this.doc.share.get(Va) === this.binding.root) ||
                    (this.pending === void 0 &&
                      (e.changed.size !== 0 ||
                        e.deleteSet.clients.size !== 0) &&
                      this.beginExternal(e),
                    this.canProject(this.doc) ||
                      (this.pending === void 0 && this.beginExternal(e),
                      this.stopEditing()))));
            }),
            (this.afterTransactions = (e, t) => {
              (this.pending !== void 0 && (this.pending.transactions = t),
                this.pending?.external && this.drain(!1));
            }));
          try {
            (t.binding !== void 0 &&
              (this.history = this.createHistory(t.binding.root)),
              (this.committed = this.captureProjection()),
              (this.presence = new Fa(this.doc, t.borrowed?.awareness, (e) => {
                (this.notifications.push(() => {
                  try {
                    this.onPresenceChange(e);
                  } catch {
                    console.warn(
                      `Collaborative editor presence listener failed after a committed change`,
                    );
                  }
                }),
                  this.drain(!1));
              })),
              this.doc.on(`beforeObserverCalls`, this.beforeObservers),
              this.doc.on(`update`, this.onDocumentUpdate),
              this.doc.on(`afterAllTransactions`, this.afterTransactions),
              this.status !== 0 && this.presence.setLocalCursor(void 0),
              (this.releaseDebug = this.debug?.retain()),
              this.recordDebug(`session`, `opened`, {}),
              this.debug !== void 0 &&
                this.recordDebug(`document`, `initial`, {
                  snapshot: this.snapshot(),
                  update: this.lastBytes,
                }));
          } catch (e) {
            try {
              this.dispose();
            } catch {
              console.warn(
                `Collaborative editor cleanup failed after initialization failed`,
              );
            }
            throw e;
          }
        }
        recordDebug(e, t, n) {
          this.debug?.record(e, t, {
            engineId: this.revisionPrefix,
            clientId: this.doc.clientID,
            ...n,
          });
        }
        get binding() {
          if (this.editorBinding === void 0)
            throw M(`This document has no editable projection`);
          return this.editorBinding;
        }
        revision() {
          return {
            value: `${this.revisionPrefix}:${this.revisionNumber.toString(36)}`,
          };
        }
        historyState() {
          return {
            canUndo: this.status === 0 && (this.history?.canUndo() ?? !1),
            canRedo: this.status === 0 && (this.history?.canRedo() ?? !1),
          };
        }
        captureProjection() {
          return {
            epoch: this.epoch,
            revision: this.revision(),
            status: this.status,
            document: this.projection,
            history: this.historyState(),
          };
        }
        retainCommittedDocument(e, t, n) {
          ((this.lastBytes = e),
            (this.lastVector = t),
            (this.lastSnapshot = n),
            (this.committed = this.captureProjection()));
        }
        closedError() {
          return new q(4, `The collaborative editor is closed`);
        }
        requirePresence() {
          let e = this.presence;
          if (e === void 0) throw this.closedError();
          return e;
        }
        activeOperationError() {
          return {
            code: 1,
            message: `The editor cannot be changed from an active document observer`,
          };
        }
        documentBusy() {
          return (
            this.doc._transaction !== null ||
            this.doc._transactionCleanups.length !== 0
          );
        }
        scheduleDrain() {
          this.drainScheduled ||
            ((this.drainScheduled = !0),
            Promise.resolve().then(() => {
              ((this.drainScheduled = !1), this.drain(!0));
            }));
        }
        drain(e) {
          if (!(this.operationDepth !== 0 || this.deliveringNotifications)) {
            if (
              this.doc._transaction !== null ||
              (!e && this.doc._transactionCleanups.length !== 0)
            ) {
              e || this.scheduleDrain();
              return;
            }
            this.deliveringNotifications = !0;
            try {
              for (;;) {
                if (this.pending?.external) {
                  this.operationDepth += 1;
                  try {
                    this.finishChange(this.pending, void 0);
                  } finally {
                    --this.operationDepth;
                  }
                }
                let e = this.notifications.shift();
                if (e !== void 0) {
                  e();
                  continue;
                }
                if (this.closeRequested && !this.closed) {
                  this.operationDepth += 1;
                  try {
                    this.dispose();
                  } catch (e) {
                    this.closeFailure = { error: e };
                  } finally {
                    --this.operationDepth;
                  }
                  continue;
                }
                if (this.closed && this.closeCompletion !== void 0) {
                  let e = this.closeCompletion;
                  ((this.closeCompletion = void 0),
                    this.closeFailure === void 0
                      ? e.resolve()
                      : e.reject(this.closeFailure.error));
                }
                break;
              }
            } finally {
              this.deliveringNotifications = !1;
            }
          }
        }
        read(e) {
          if (this.closeRequested) throw this.closedError();
          if (this.operationDepth !== 0 || this.documentBusy()) return e();
          this.operationDepth += 1;
          try {
            return (
              this.pending?.external && this.finishChange(this.pending, void 0),
              e()
            );
          } finally {
            (--this.operationDepth, this.drain(!1));
          }
        }
        operation(e, t) {
          if (this.closeRequested) return t(this.closedError().detail);
          if (
            this.operationDepth !== 0 ||
            this.documentBusy() ||
            (this.pending !== void 0 && !this.pending.external)
          )
            return t(this.activeOperationError());
          this.operationDepth += 1;
          try {
            return (
              this.pending?.external && this.finishChange(this.pending, void 0),
              e()
            );
          } finally {
            (--this.operationDepth, this.drain(!1));
          }
        }
        baseError(e) {
          return e?.value === this.revision().value
            ? void 0
            : { code: 0, message: `The request is based on an older document` };
        }
        editableError(e) {
          let t = this.baseError(e);
          if (t !== void 0) return t;
          if (this.status !== 0)
            return M(`This document can no longer be edited by this engine`)
              .detail;
        }
        rejectedEdit(e, t) {
          return { status: 2, revision: this.revision(), editId: e, error: t };
        }
        rejectedUpdate(e) {
          return { status: 2, revision: this.revision(), error: e };
        }
        editResult(e, t) {
          return {
            status: +!t,
            revision: this.revision(),
            editId: e,
            error: void 0,
          };
        }
        beginChange(e, t, n) {
          if (this.pending !== void 0)
            throw new q(6, `An editor transaction is already active`);
          let r = {
            origin: e,
            editId: t,
            changes: [],
            beforeStatus: this.status,
            beforeBytes: n ? void 0 : this.currentDocumentBytes(),
            beforeVector: n
              ? void 0
              : this.documentExposed
                ? Et(this.doc)
                : this.committedVector(),
            beforeSnapshot: this.documentExposed
              ? Fe(this.doc)
              : this.lastSnapshot,
            external: !1,
            transactions: void 0,
          };
          return ((this.pending = r), r);
        }
        currentDocumentBytes() {
          return this.documentExposed ? D(this.doc) : this.committedBytes();
        }
        committedBytes() {
          return (
            this.lastBytes === void 0 && (this.lastBytes = D(this.doc)),
            this.lastBytes
          );
        }
        committedVector() {
          return (
            this.lastVector === void 0 &&
              (this.lastVector = Et(this.lastSnapshot.sv)),
            this.lastVector
          );
        }
        beginExternal(e) {
          let t = {
            origin: e.origin === this.history ? 2 : +!e.local,
            editId: void 0,
            changes: [],
            beforeStatus: this.status,
            beforeBytes: this.lastBytes,
            beforeVector: this.lastVector,
            beforeSnapshot: this.lastSnapshot,
            external: !0,
            transactions: void 0,
          };
          return ((this.pending = t), this.scheduleDrain(), t);
        }
        canProject(e) {
          return ua(e, this.schema) !== void 0;
        }
        stopEditing() {
          if (this.status === 1) return;
          this.status = 1;
          let e = this.history;
          ((this.history = void 0), (this.lastUndoGroup = void 0));
          try {
            fr([
              {
                name: `browser editing`,
                run: () => {
                  this.host?.disable();
                },
              },
              {
                name: `local undo history`,
                run: () => {
                  e?.destroy();
                },
              },
              {
                name: `local cursor`,
                run: () => {
                  this.presence?.setLocalCursor(void 0);
                },
              },
            ]);
          } catch {
            console.warn(
              `Collaborative editor cleanup failed while disabling unsupported editing`,
            );
          }
        }
        finishChange(e, t) {
          this.pending === e && (this.pending = void 0);
          let n = e.transactions?.length === 1 ? e.transactions[0] : void 0,
            r =
              e.beforeBytes === void 0 &&
              t !== void 0 &&
              n?.origin === Z &&
              e.changes.length === 1 &&
              !this.hasPendingDependencies(),
            i = r ? void 0 : D(this.doc),
            a = r ? void 0 : Et(this.doc),
            o =
              r && n !== void 0
                ? Mt(
                    n.deleteSet.clients.size === 0
                      ? e.beforeSnapshot.ds
                      : ot([e.beforeSnapshot.ds, n.deleteSet]),
                    new Map(n.afterState),
                  )
                : Fe(this.doc);
          if (gt(o, e.beforeSnapshot) && e.beforeStatus === this.status)
            return (this.retainCommittedDocument(i, a, o), !1);
          let s = this.revision(),
            c = this.projection;
          if ((t === void 0 && this.adoptEpoch(), this.status === 0))
            try {
              let e = t;
              if (e === void 0) {
                (la(this.doc), (e = this.binding.refresh()));
                let t = B(e);
                if (t !== void 0) throw M(t);
              }
              ((this.projection = e),
                (this.state = f.create({ schema: this.schema, doc: e })));
            } catch (e) {
              ((e instanceof q && e.detail.code === 2) ||
                console.warn(
                  `Collaborative editor projection failed internally; editing was disabled`,
                ),
                this.stopEditing());
            }
          ((this.revisionNumber += 1), this.retainCommittedDocument(i, a, o));
          let l = e.changes.filter((e) => e.outbound).map((e) => e.bytes);
          l.length === 0 &&
            e.origin !== 1 &&
            (e.beforeBytes === void 0 ||
              !F(i ?? this.committedBytes(), e.beforeBytes)) &&
            l.push(D(this.doc, e.beforeVector ?? Et(e.beforeSnapshot.sv)));
          let u = l.length === 0 ? void 0 : I(l.length === 1 ? l[0] : je(l));
          u !== void 0 && this.addPendingUpdate(u.yjs.bytes, !0);
          let d = {
            beforeRevision: s,
            revision: this.revision(),
            origin: e.origin,
            editId: e.editId,
            status: this.status,
            patches:
              c === void 0 || this.projection === void 0
                ? []
                : ra(c, this.projection),
            documentAttributes:
              this.status === 0 && this.projection?.attrs.theme != null
                ? { theme: Xa(this.projection.attrs.theme) }
                : void 0,
            history: this.historyState(),
            update: u,
            synchronization: this.synchronizationState(),
          };
          return (
            this.debug !== void 0 &&
              this.recordDebug(`document`, `changed`, {
                change: d,
                updates: e.changes.map((e) => e.bytes),
              }),
            this.notifications.push(() => {
              try {
                this.onChange(d);
              } catch {
                console.warn(
                  `Collaborative editor change listener failed after a committed change`,
                );
              }
            }),
            !0
          );
        }
        currentState() {
          let e = this.host?.getState() ?? this.state;
          if (this.projection !== void 0 && !e.doc.eq(this.projection))
            throw new q(
              6,
              `The browser view has not accepted the current document; close and reattach it`,
            );
          return e;
        }
        preflight(e, t) {
          let n = e.doc,
            r = B(n);
          r !== void 0 && j(r);
          let i = ca(void 0, this.currentDocumentBytes());
          try {
            let e = new Qa(i, this.schema);
            (t(e),
              la(i),
              e.refresh().eq(n) ||
                j(
                  `The proposed edit cannot be represented without changing its content`,
                ));
          } finally {
            i.destroy();
          }
        }
        restoreUncommittedView(e) {
          let t = this.host;
          if (e !== void 0 && t !== void 0)
            try {
              t.getState() !== e &&
                aa(this.doc, () => {
                  t.restoreState(e);
                });
            } catch {
              console.warn(
                `Collaborative editor could not fully restore a rejected browser transaction`,
              );
            }
        }
        reconcileCommittedView() {
          let e = this.host;
          if (e !== void 0 && this.status === 0)
            try {
              let t = this.binding.refresh(),
                n = e.getState();
              if (n.doc.eq(t)) return;
              let r = n.tr
                .replace(0, n.doc.content.size, new T(t.content, 0, 0))
                .setMeta(k, { isChangeOrigin: !0 })
                .setMeta(`addToHistory`, !1);
              if (
                (aa(this.doc, () => {
                  e.applyTransaction(r);
                }),
                !e.getState().doc.eq(this.binding.refresh()))
              )
                throw new q(
                  6,
                  `The browser view did not accept the committed document`,
                );
              console.warn(
                `Collaborative editor restored the browser view after a committed update`,
              );
              return;
            } catch (e) {
              return (
                console.warn(
                  `Collaborative editor could not restore the browser view after a committed update`,
                ),
                N(e, 6)
              );
            }
        }
        performTransaction(e, t, n, r, i) {
          let a = this.currentState();
          if (!e.before.eq(a.doc))
            return this.rejectedEdit(n, {
              code: 0,
              message: `The browser transaction is based on an older document`,
            });
          let o;
          try {
            if (e.docChanged) {
              if (
                this.privateDocument &&
                !this.documentExposed &&
                this.host === void 0
              ) {
                if (e.doc !== t) {
                  let t = B(e.doc);
                  t !== void 0 && j(t);
                }
                o = this.binding.prepareInlineTransaction(e);
              }
              o === void 0 && this.preflight(e, i);
            }
          } catch (e) {
            return this.rejectedEdit(n, N(e, 1));
          }
          let s = this.lastUndoGroup,
            c = this.history?.lastChange,
            l = e.getMeta(`addToHistory`) !== !1;
          e.docChanged &&
            l &&
            (this.lastUndoGroup !== r && this.history?.stopCapturing(),
            (this.lastUndoGroup = r));
          let u = this.beginChange(
              0,
              n,
              o !== void 0 && !this.hasPendingDependencies(),
            ),
            d;
          try {
            ((this.validatedLocalWrite = o !== void 0),
              aa(this.doc, () => {
                let t = this.host;
                this.doc.transact(
                  (n) => {
                    (l || n.meta.set(`addToHistory`, !1),
                      t === void 0
                        ? (o === void 0
                            ? e.docChanged && i(this.binding)
                            : o.commit(Z),
                          (this.state = a.apply(e)))
                        : t.applyTransaction(e));
                  },
                  t === void 0 ? Z : k,
                );
              }));
          } catch (e) {
            d = N(e, 6);
          } finally {
            this.validatedLocalWrite = !1;
          }
          d !== void 0 &&
            this.host !== void 0 &&
            u.beforeBytes !== void 0 &&
            F(D(this.doc), u.beforeBytes) &&
            this.restoreUncommittedView(a);
          let f = this.reconcileCommittedView();
          d === void 0 && (d = f);
          let p = this.finishChange(u, d === void 0 ? o?.document : void 0);
          return (
            p ||
              ((this.lastUndoGroup = s),
              this.history !== void 0 &&
                c !== void 0 &&
                (this.history.lastChange = c)),
            d !== void 0 && !p
              ? this.rejectedEdit(n, d)
              : (d !== void 0 && fa(), this.editResult(n, p))
          );
        }
        snapshot() {
          return this.read(() => ({
            revision: { ...this.committed.revision },
            status: this.committed.status,
            document:
              this.committed.document === void 0
                ? void 0
                : ci(this.committed.document),
            history: { ...this.committed.history },
            synchronization: this.synchronizationState(),
          }));
        }
        hasPendingDependencies() {
          return (
            this.doc.store.pendingDs !== null ||
            this.doc.store.pendingStructs !== null
          );
        }
        performLocalEdits(e) {
          let t = this.editableError(e.baseRevision);
          if (t !== void 0) return this.rejectedEdit(e.editId, t);
          try {
            if (
              ((typeof e.editId != `string` ||
                typeof e.undoGroup != `string` ||
                (e.addToHistory !== void 0 &&
                  typeof e.addToHistory != `boolean`) ||
                !Array.isArray(e.operations)) &&
                j(`The edit batch is invalid`),
              e.operations.length === 0)
            )
              return this.editResult(e.editId, !1);
            this.host !== void 0 &&
              e.operations.some((e) => e.kind === 12) &&
              j(`The borrowed browser view does not support note theme edits`);
            let t =
              this.inputRuleUndo?.revision === this.committed.revision.value
                ? this.inputRuleUndo.rule
                : void 0;
            this.inputRuleUndo = void 0;
            let {
              transaction: n,
              selection: r,
              inputRuleUndo: i,
            } = $i(this.currentState(), e.operations, t, e.selectionBefore);
            e.addToHistory === !1 && n.setMeta(`addToHistory`, !1);
            let a = this.withHistorySelection(
              e.addToHistory === !1 ? void 0 : e.selectionBefore,
              () =>
                this.performTransaction(n, n.doc, e.editId, e.undoGroup, (e) =>
                  e.commitTransaction(n, Z),
                ),
            );
            return (a.status !== 0 &&
              !(a.status === 1 && e.operations.some((e) => e.kind === 11))) ||
              r === void 0 ||
              a.revision.value !== this.committed.revision.value ||
              !this.committed.document?.eq(n.doc)
              ? a
              : (i !== void 0 &&
                  (this.inputRuleUndo = {
                    revision: a.revision.value,
                    rule: i,
                  }),
                { ...a, selection: r });
          } catch (t) {
            return this.rejectedEdit(e.editId, N(t, 1));
          }
        }
        applyLocalEdits(e) {
          this.recordDebug(`document`, `edit.request`, { batch: e });
          let t = this.operation(
            () => this.performLocalEdits(e),
            (t) => this.rejectedEdit(e.editId, t),
          );
          return (
            this.recordDebug(`document`, `edit.result`, { result: t }),
            t
          );
        }
        resetDocument(e) {
          this.recordDebug(`document`, `reset.request`, { request: e });
          let t = this.operation(
            () => {
              let t = Math.max(this.epoch, V(this.doc).epoch) + 1,
                n;
              try {
                (Number.isSafeInteger(t) ||
                  j(
                    `The document epoch cannot be incremented beyond the safe-integer limit`,
                  ),
                  typeof e.editId != `string` &&
                    j(`The document reset edit ID is invalid`),
                  this.host !== void 0 &&
                    j(
                      `Detach the borrowed browser view before resetting the document`,
                    ),
                  (n = pi(e.document, this.schema)));
                let r = ca(void 0, this.currentDocumentBytes());
                try {
                  (this.writeEpoch(r, t, n),
                    new Qa(r, this.schema).document.content.eq(n.content) ||
                      j(
                        `The replacement cannot be represented without changing its content`,
                      ));
                } finally {
                  r.destroy();
                }
              } catch (t) {
                return this.rejectedEdit(e.editId, N(t, 1));
              }
              let r = this.beginChange(0, e.editId, !1),
                i;
              try {
                aa(this.doc, () => this.writeEpoch(this.doc, t, n));
              } catch (e) {
                i = N(e, 6);
              }
              let a = this.finishChange(r, void 0);
              return i !== void 0 && !a
                ? this.rejectedEdit(e.editId, i)
                : (i !== void 0 && fa(), this.editResult(e.editId, a));
            },
            (t) => this.rejectedEdit(e.editId, t),
          );
          return (
            this.recordDebug(`document`, `reset.result`, { result: t }),
            t
          );
        }
        writeEpoch(e, t, n) {
          e.transact(() => {
            let r = new We();
            (e.getMap(Ha).set(String(t), r),
              er(e, r, n, { mapping: new Map(), isOMark: new Map() }));
          }, uo);
        }
        createHistory(e) {
          return new ke([e, this.doc.getMap(Y)], {
            trackedOrigins: new Set([Z, k]),
            deleteFilter: (e) => lr(e, cr),
            captureTransaction: (e) => e.meta.get(`addToHistory`) !== !1,
          });
        }
        adoptEpoch() {
          if (this.epoch === 0 && !this.doc.share.has(Ha)) return;
          let e = V(this.doc);
          if (
            !e.supported ||
            e.root === void 0 ||
            e.root === this.editorBinding?.root
          )
            return;
          if (e.epoch < this.epoch || this.host !== void 0) {
            this.stopEditing();
            return;
          }
          let t = ua(this.doc, this.schema);
          t !== void 0 &&
            (this.history?.destroy(),
            (this.lastUndoGroup = void 0),
            (this.inputRuleUndo = void 0),
            (this.editorBinding = t),
            (this.epoch = e.epoch),
            (this.status = 0),
            (this.history = this.createHistory(t.root)),
            this.presence?.setLocalCursor(void 0));
        }
        recordRemoteUpdate(e, t) {
          if (this.debug === void 0) return t();
          this.recordDebug(`document`, `remote.request`, { update: e });
          let n = t();
          return (
            this.recordDebug(`document`, `remote.result`, { result: n }),
            n
          );
        }
        applyRemoteUpdate(e) {
          return this.recordRemoteUpdate(e, () =>
            this.operation(
              () => {
                let t, n;
                try {
                  n = pr(e);
                  let r = this.currentDocumentBytes();
                  if (!this.documentExposed && F(n, r))
                    return {
                      status: 1,
                      revision: this.revision(),
                      error: void 0,
                    };
                  t = ca(r, n);
                } catch (e) {
                  return this.rejectedUpdate(N(e, 3));
                }
                try {
                  return this.commitRemoteUpdate(n, () => this.canProject(t));
                } finally {
                  t.destroy();
                }
              },
              (e) => this.rejectedUpdate(e),
            ),
          );
        }
        async prepareRemoteUpdate(e, t) {
          let n = !1,
            r = (e) => () => {
              if (!n) return ((n = !0), e());
            },
            i;
          try {
            i = pr(e);
          } catch (t) {
            let n = N(t, 3);
            return r(() =>
              this.recordRemoteUpdate(e, () =>
                this.operation(
                  () => this.rejectedUpdate(n),
                  (e) => this.rejectedUpdate(e),
                ),
              ),
            );
          }
          let a = this.operation(
            () =>
              this.canPrepareRemoteUpdate()
                ? {
                    committed: this.committed,
                    bytes: new Uint8Array(this.currentDocumentBytes()),
                    schema: this.schema,
                    status: this.status,
                  }
                : void 0,
            () => void 0,
          );
          if (a === void 0) return r(() => this.applyRemoteUpdate(I(i)));
          let o = F(i, a.bytes),
            s = o
              ? { projectable: !0, error: void 0 }
              : await t({
                  base: new Uint8Array(a.bytes),
                  update: new Uint8Array(i),
                }),
            c = s.projectable,
            l = s.error === void 0 ? void 0 : { ...s.error },
            u = () =>
              this.canPrepareRemoteUpdate() &&
              this.committed === a.committed &&
              this.schema === a.schema &&
              this.status === a.status;
          return r(() => {
            if (
              u() &&
              this.operationDepth === 0 &&
              !this.documentBusy() &&
              this.pending === void 0
            )
              return this.recordRemoteUpdate(
                this.debug === void 0 ? e : I(i),
                () =>
                  this.operation(
                    () => {
                      if (u())
                        return l === void 0
                          ? o
                            ? {
                                status: 1,
                                revision: this.revision(),
                                error: void 0,
                              }
                            : this.commitRemoteUpdate(i, () => c)
                          : this.rejectedUpdate(l);
                    },
                    () => void 0,
                  ),
              );
          });
        }
        canPrepareRemoteUpdate() {
          return (
            this.privateDocument &&
            !this.documentExposed &&
            this.host === void 0 &&
            !this.closeRequested
          );
        }
        commitRemoteUpdate(e, t) {
          let n = this.beginChange(1, void 0, !1),
            r;
          try {
            aa(this.doc, () => {
              (this.status === 0 && !t() && this.stopEditing(),
                He(this.doc, e, lo));
            });
          } catch (e) {
            r = N(e, 6);
          }
          let i = this.reconcileCommittedView();
          r === void 0 && (r = i);
          let a = this.finishChange(n, void 0);
          return r !== void 0 && !a
            ? this.rejectedUpdate(r)
            : (r !== void 0 && fa(),
              { status: +!a, revision: this.revision(), error: void 0 });
        }
        syncState() {
          return this.read(() => ({
            bytes: new Uint8Array(this.committedVector()),
          }));
        }
        encodeFullState() {
          return this.read(() => I(this.committedBytes()));
        }
        encodeUpdateSince(e) {
          return this.read(() => {
            try {
              return I(bt(this.committedBytes(), P(e.bytes, 3)));
            } catch {
              throw new q(3, `The synchronization state could not be decoded`);
            }
          });
        }
        synchronizationState() {
          let e = this.synchronization.pendingUpdates[0]?.sequence;
          return {
            sequence: this.synchronization.sequence,
            localEditsDurable: e === void 0,
            localEditsSynced: !this.synchronization.pendingUpdates.some(
              (e) => e.local,
            ),
            pendingSequence: e,
          };
        }
        addPendingUpdate(e, t) {
          ((this.synchronization.sequence = ++mo),
            this.synchronization.pendingUpdates.push({
              sequence: this.synchronization.sequence,
              bytes: new Uint8Array(e),
              local: t,
            }));
        }
        notifySynchronizationChange() {
          let e = this.onSynchronizationChange;
          if (e === void 0) return;
          let t = this.synchronizationState();
          this.notifications.push(() => {
            try {
              e(t);
            } catch {
              console.warn(
                `Collaborative editor synchronization listener failed`,
              );
            }
          });
        }
        prepareSynchronization(e, t) {
          return (
            this.recordDebug(`connection`, `sync.request`, {
              peer: e,
              requireAcknowledgment: t,
            }),
            this.read(() => {
              let n = this.encodeUpdateSince(e),
                r = Pt(n.yjs.bytes),
                i = r.structs.length !== 0 || r.ds.clients.size !== 0;
              t &&
                (this.addPendingUpdate(this.committedBytes(), !1),
                this.notifySynchronizationChange());
              let a = {
                update: n,
                hasChanges: i,
                synchronization: this.synchronizationState(),
              };
              return (
                this.recordDebug(`connection`, `sync.prepared`, { result: a }),
                a
              );
            })
          );
        }
        applyAcknowledgment(e) {
          return (
            this.recordDebug(`connection`, `acknowledgment.received`, {
              snapshot: e,
            }),
            this.read(() => {
              let t;
              try {
                let n = Dt(P(e, 3)),
                  r = mr(this.synchronization.savedSnapshot, n);
                ((t = this.synchronization.pendingUpdates.filter(
                  (e) => !Ne(e.local ? r : n, e.bytes),
                )),
                  (this.synchronization.savedSnapshot = r));
              } catch {
                throw new q(
                  3,
                  `The acknowledgment snapshot could not be decoded`,
                );
              }
              t.length !== this.synchronization.pendingUpdates.length &&
                ((this.synchronization.pendingUpdates = t),
                (this.synchronization.sequence = ++mo),
                this.notifySynchronizationChange());
              let n = this.synchronizationState();
              return (
                this.recordDebug(`connection`, `acknowledgment.applied`, {
                  state: n,
                }),
                n
              );
            })
          );
        }
        performHistory(e, t) {
          let n = this.editableError(e.baseRevision);
          if (n !== void 0) return this.rejectedEdit(e.editId, n);
          try {
            return this.withHistorySelection(e.selectionBefore, () =>
              this.restoreHistory(e, t),
            );
          } catch (t) {
            return this.rejectedEdit(e.editId, N(t, 1));
          }
        }
        restoreHistory(e, t) {
          (this.history?.stopCapturing(), (this.lastUndoGroup = void 0));
          let n = this.beginChange(2, e.editId, !1),
            r,
            i;
          try {
            aa(this.doc, () => {
              i = t ? this.history?.redo() : this.history?.undo();
            });
          } catch (e) {
            r = N(e, 6);
          }
          let a = this.reconcileCommittedView();
          r === void 0 && (r = a);
          let o = this.finishChange(n, void 0);
          if (r !== void 0 && !o) return this.rejectedEdit(e.editId, r);
          r !== void 0 && fa();
          let s = this.editResult(e.editId, o),
            c = i == null ? void 0 : this.historySelections.get(i);
          if (!o || c === void 0) return s;
          let l = this.anchorPosition(c.anchor),
            u = this.anchorPosition(c.head);
          return l === void 0 || u === void 0
            ? s
            : { ...s, selection: { anchor: l, head: u } };
        }
        withHistorySelection(e, t) {
          if (e === void 0) return t();
          let n = {
              anchor: this.positionAnchor(e.anchor),
              head: this.positionAnchor(e.head),
            },
            r = ({ stackItem: e }) => {
              this.historySelections.set(e, n);
            },
            i = this.history;
          i?.on(`stack-item-added`, r);
          try {
            return t();
          } finally {
            i?.off(`stack-item-added`, r);
          }
        }
        undo(e) {
          this.recordDebug(`document`, `undo.request`, { request: e });
          let t = this.operation(
            () => this.performHistory(e, !1),
            (t) => this.rejectedEdit(e.editId, t),
          );
          return (
            this.recordDebug(`document`, `undo.result`, { result: t }),
            t
          );
        }
        redo(e) {
          this.recordDebug(`document`, `redo.request`, { request: e });
          let t = this.operation(
            () => this.performHistory(e, !0),
            (t) => this.rejectedEdit(e.editId, t),
          );
          return (
            this.recordDebug(`document`, `redo.result`, { result: t }),
            t
          );
        }
        positionAnchor(e) {
          let t = this.projection;
          t === void 0 && j(`This document has no editable projection`);
          let n = gi(t, e.position);
          if (
            (e.affinity !== 0 &&
              e.affinity !== 1 &&
              j(`The position affinity is invalid`),
            this.binding.uninitialized && n !== 0)
          )
            throw new q(
              5,
              `The empty authoritative document has no text identity yet`,
            );
          let r = this.binding.relativePosition(n, e.affinity === 0 ? -1 : 0);
          return { bytes: xt(r) };
        }
        performCreateAnchor(e) {
          let t = this.editableError(e.baseRevision);
          if (t !== void 0)
            return { revision: this.revision(), anchor: void 0, error: t };
          try {
            return {
              revision: this.revision(),
              anchor: this.positionAnchor(e.point),
              error: void 0,
            };
          } catch (e) {
            return {
              revision: this.revision(),
              anchor: void 0,
              error: N(e, 5),
            };
          }
        }
        createAnchor(e) {
          return this.operation(
            () => this.performCreateAnchor(e),
            (e) => ({ revision: this.revision(), anchor: void 0, error: e }),
          );
        }
        anchorPosition(e) {
          let t = _r(e, 5),
            n = this.binding.absolutePosition(t);
          return n === null
            ? void 0
            : { position: n, affinity: t.assoc < 0 ? 0 : 1 };
        }
        performResolveAnchor(e) {
          if (this.status !== 0)
            return {
              revision: this.revision(),
              point: void 0,
              error: M(`This document has no editable projection`).detail,
            };
          try {
            return {
              revision: this.revision(),
              point: this.anchorPosition(e),
              error: void 0,
            };
          } catch (e) {
            return { revision: this.revision(), point: void 0, error: N(e, 5) };
          }
        }
        resolveAnchor(e) {
          return this.operation(
            () => this.performResolveAnchor(e),
            (e) => ({ revision: this.revision(), point: void 0, error: e }),
          );
        }
        performPublishSelection(e) {
          let t =
            e.selection === void 0
              ? this.baseError(e.baseRevision)
              : this.editableError(e.baseRevision);
          if (t !== void 0) return { status: 2, error: t };
          try {
            let t =
              e.selection === void 0
                ? void 0
                : {
                    anchor: this.positionAnchor(e.selection.anchor),
                    head: this.positionAnchor(e.selection.head),
                  };
            return this.requirePresence().setLocalCursor(t);
          } catch (e) {
            return { status: 2, error: N(e, 5) };
          }
        }
        publishSelection(e) {
          return this.presenceResult(() => this.performPublishSelection(e));
        }
        performResolveSelection(e) {
          if (this.status !== 0)
            return {
              revision: this.revision(),
              selection: void 0,
              error: M(`This document has no editable projection`).detail,
            };
          try {
            let t = this.anchorPosition(e.anchor),
              n = this.anchorPosition(e.head);
            return {
              revision: this.revision(),
              selection:
                t === void 0 || n === void 0 ? void 0 : { anchor: t, head: n },
              error: void 0,
            };
          } catch (e) {
            return {
              revision: this.revision(),
              selection: void 0,
              error: N(e, 5),
            };
          }
        }
        resolveSelection(e) {
          return this.operation(
            () => this.performResolveSelection(e),
            (e) => ({ revision: this.revision(), selection: void 0, error: e }),
          );
        }
        presenceResult(e) {
          return this.operation(e, (e) => ({ status: 2, error: e }));
        }
        setLocalPresence(e) {
          return this.presenceResult(() =>
            this.status !== 0 && e?.cursor !== void 0
              ? {
                  status: 2,
                  error: M(`This document has no editable projection`).detail,
                }
              : this.requirePresence().setLocal(e),
          );
        }
        refreshLocalPresence() {
          return this.presenceResult(() =>
            this.requirePresence().refreshLocal(),
          );
        }
        applyRemotePresence(e) {
          return this.presenceResult(() =>
            this.requirePresence().applyRemote(e),
          );
        }
        removeRemotePresence(e) {
          return this.presenceResult(() =>
            this.requirePresence().removeRemote(e),
          );
        }
        presenceSnapshot() {
          return this.read(() => this.requirePresence().snapshot());
        }
        webSession() {
          if (
            this.closeRequested ||
            this.history === void 0 ||
            this.projection === void 0
          )
            throw this.closedError();
          return (
            this.committedBytes(),
            this.committedVector(),
            (this.documentExposed = !0),
            {
              document: this.doc,
              fragment: this.binding.root,
              schema: this.schema,
              undoManager: this.history,
              awareness: this.requirePresence().awareness,
              initialDocument: this.projection,
              mapping: this.binding.metadata.mapping,
            }
          );
        }
        attachHost(e) {
          let t = this.projection;
          ((this.closeRequested ||
            this.host !== void 0 ||
            this.status !== 0 ||
            t === void 0) &&
            j(`This engine cannot attach another browser view`),
            this.committedBytes(),
            this.committedVector());
          let n = e.getState();
          ((n.schema !== this.schema || !n.doc.eq(t)) &&
            j(
              `The browser view does not contain the current canonical document`,
            ),
            (this.host = e));
        }
        applyViewTransaction(e) {
          let t = `web-edit:${++this.webEditNumber}`;
          if (
            this.pending !== void 0 &&
            e.getMeta(k)?.isChangeOrigin === !0 &&
            !this.closeRequested
          )
            try {
              if (this.status !== 0 || this.host === void 0)
                throw M(`The browser document is not editable`);
              return (this.host.applyTransaction(e), this.editResult(t, !1));
            } catch (e) {
              return this.rejectedEdit(t, N(e, 6));
            }
          return this.operation(
            () => {
              let n = this.editableError(this.revision());
              return n === void 0
                ? this.host === void 0
                  ? this.rejectedEdit(t, {
                      code: 1,
                      message: `The browser view is not attached`,
                    })
                  : this.performTransaction(e, void 0, t, `browser`, (t) =>
                      t.commitTransaction(e, Z),
                    )
                : this.rejectedEdit(t, n);
            },
            (e) => this.rejectedEdit(t, e),
          );
        }
        applyViewHistory(e) {
          this.recordDebug(`document`, e ? `redo.request` : `undo.request`, {
            baseRevision: this.revision(),
          });
          let t = this.operation(
            () =>
              this.performHistory(
                {
                  baseRevision: this.revision(),
                  editId: `web-${e ? `redo` : `undo`}:${++this.webEditNumber}`,
                },
                e,
              ),
            (e) => this.rejectedEdit(`web-history`, e),
          );
          return (
            this.recordDebug(`document`, e ? `redo.result` : `undo.result`, {
              result: t,
            }),
            t
          );
        }
        onClose(e) {
          return this.closed
            ? (e(), () => {})
            : (this.closeListeners.add(e),
              () => {
                this.closeListeners.delete(e);
              });
        }
        dispose() {
          if (this.closed) return;
          this.closed = !0;
          let e = this.history;
          this.history = void 0;
          let t = this.host;
          this.host = void 0;
          let n = Array.from(this.closeListeners);
          (this.closeListeners.clear(),
            fr([
              {
                name: `the document validation listener`,
                run: () => {
                  this.doc.off(`beforeObserverCalls`, this.beforeObservers);
                },
              },
              {
                name: `the document update listener`,
                run: () => {
                  this.doc.off(`update`, this.onDocumentUpdate);
                },
              },
              {
                name: `the document transaction listener`,
                run: () => {
                  this.doc.off(`afterAllTransactions`, this.afterTransactions);
                },
              },
              {
                name: `the browser binding`,
                run: () => {
                  t?.detach();
                },
              },
              {
                name: `presence`,
                run: () => {
                  this.presence?.close();
                },
              },
              {
                name: `local undo history`,
                run: () => {
                  e?.destroy();
                },
              },
              {
                name: `the document`,
                run: () => {
                  this.ownsDocument && this.doc.destroy();
                },
              },
              ...n.map((e, t) => ({ name: `close listener ${t + 1}`, run: e })),
              {
                name: `the debug capture`,
                run: () => {
                  try {
                    this.debug !== void 0 &&
                      this.recordDebug(`session`, `closed`, {
                        revision: this.revision(),
                        update: this.committedBytes(),
                      });
                  } finally {
                    this.releaseDebug?.();
                  }
                },
              },
            ]));
        }
        close() {
          return this.closePromise === void 0
            ? ((this.closeRequested = !0),
              (this.closePromise = new Promise((e, t) => {
                this.closeCompletion = { resolve: e, reject: t };
              })),
              this.drain(!1),
              this.closePromise)
            : this.closePromise;
        }
      }),
      (Q = class extends Error {
        constructor(e) {
          (super(e.message),
            (this.detail = e),
            (this.name = `DocumentPersistenceFailure`));
        }
      }),
      (go = 128),
      (_o = 1048576),
      (vo = class {
        constructor(e, t, n, r, i, a) {
          ((this.documentId = e),
            (this.store = t),
            (this.onStateChange = r),
            (this.debug = i),
            (this.preparation = a),
            K(this, `pending`, []),
            K(this, `pendingGeneration`, 0),
            K(this, `localSave`, 0),
            K(this, `error`),
            K(this, `access`),
            K(this, `hasLocalEdits`),
            K(this, `hasRetainedChanges`, !1),
            K(this, `closed`, !1),
            K(this, `journalEntries`),
            K(this, `journalBytes`),
            (this.access = n.access),
            (this.hasLocalEdits = n.hasLocalEdits),
            (this.journalEntries = n.journal.length),
            (this.journalBytes = n.journal.reduce(
              (e, t) => e + t.bytes.byteLength,
              0,
            )),
            this.updateRetainedChanges(ga(n)));
        }
        get state() {
          return {
            localSave: this.localSave,
            access: this.access,
            hasLocalEdits: this.hasLocalEdits,
            hasRetainedChanges: this.hasRetainedChanges,
            closed: this.closed,
            error: this.error,
          };
        }
        get hasPendingWrites() {
          return this.pending.length !== 0;
        }
        get failed() {
          return this.error !== void 0;
        }
        restore(e) {
          if (this.pending.length === 0) return e.bytes;
          let t = e.stored;
          return _a(t, [
            ...t.journal,
            ...this.pending.map((e) => ({
              bytes: e.bytes,
              source: e.access === 0 ? 2 : e.source,
            })),
          ]);
        }
        async prepareRestore(e) {
          let t = this.pendingGeneration,
            n = () => t === this.pendingGeneration,
            r = this.preparation;
          if (this.pending.length === 0 || r === void 0)
            return { bytes: this.restore(e), isCurrent: n };
          let i = ha(e.stored),
            a = this.pending.map((e, t) => ({
              sequence: i.headSequence + t + 1,
              bytes: new Uint8Array(e.bytes),
              source: e.access === 0 ? 2 : e.source,
            }));
          try {
            return {
              bytes: ma(
                await r.prepare({
                  ...i,
                  headSequence: i.headSequence + a.length,
                  journal: [...i.journal, ...a],
                }),
              ),
              isCurrent: n,
            };
          } catch {
            throw new Q({
              kind: 2,
              message: `Saved document updates could not be restored. The recovery copy has been kept.`,
            });
          }
        }
        observeAccess(e) {
          ((this.access = e), this.onStateChange());
        }
        append(e, t, n) {
          (this.pending.push({
            bytes: new Uint8Array(e),
            source: t,
            access: n,
          }),
            (this.pendingGeneration += 1),
            n !== void 0 && (this.access = n),
            (this.hasLocalEdits ||= t === 0),
            this.error === void 0 && (this.localSave = 1),
            this.onStateChange());
        }
        async flush(e, t) {
          if (e && this.error?.kind === 1) {
            try {
              await this.store.flush();
            } catch {
              console.warn(
                `Retrying document storage after a failed transaction`,
              );
            }
            this.error = void 0;
          }
          if (this.error !== void 0) throw new Q(this.error);
          do {
            for (; this.pending.length !== 0; ) {
              let e = this.pending[0];
              try {
                let t = await this.write(() =>
                  e.source === 1
                    ? this.store.acceptRemote(
                        this.documentId,
                        e.bytes,
                        e.access,
                      )
                    : this.store.append(this.documentId, e.bytes, e.source),
                );
                this.debug?.record(`storage`, `row.saved`, {
                  documentId: this.documentId,
                  ...e,
                  sequence: t,
                });
              } catch (t) {
                throw (
                  this.debug?.record(`storage`, `row.write.failed`, {
                    documentId: this.documentId,
                    ...e,
                    error: t,
                  }),
                  t
                );
              }
              (this.pending.shift(),
                (this.pendingGeneration += 1),
                (this.journalEntries += 1),
                (this.journalBytes += e.bytes.byteLength));
            }
            (await this.write(() => this.store.flush()),
              (this.localSave = 0),
              this.onStateChange(),
              t &&
                (this.journalEntries >= go || this.journalBytes >= _o) &&
                (await this.losslessCheckpoint()));
          } while (this.pending.length !== 0);
        }
        async load() {
          let e = await this.write(() => this.store.load(this.documentId));
          if (
            (this.debug?.record(`storage`, `row.read`, {
              documentId: this.documentId,
              stored: e,
            }),
            e === void 0)
          )
            throw new Q(
              this.fail(
                2,
                `The saved document is no longer available on this device.`,
              ),
            );
          let t = ha(e);
          ((this.hasLocalEdits ||= t.hasLocalEdits),
            (this.journalEntries = t.journal.length),
            (this.journalBytes = t.journal.reduce(
              (e, t) => e + t.bytes.byteLength,
              0,
            )));
          let n;
          if (this.preparation === void 0)
            ((n = ga(t)), this.updateRetainedChanges(n));
          else
            try {
              let e = await this.preparation.prepare(t);
              ((n = ma(e)), (this.hasRetainedChanges = e.hasRetainedChanges));
            } catch {
              throw new Q({
                kind: 2,
                message: `Saved document updates could not be restored. The recovery copy has been kept.`,
              });
            }
          return { stored: t, bytes: n };
        }
        async losslessCheckpoint() {
          let { stored: e, bytes: t } = await this.load();
          if (e.journal.length === 0) return;
          let n = je([...t.pendingLocalUpdates]),
            r = wt(t.savedSnapshot);
          ((await this.write(() =>
            this.store.checkpoint(
              this.documentId,
              e.checkpointVersion,
              e.headSequence,
              t.recovery,
              t.authoritative,
              n,
              r,
            ),
          )) &&
            this.debug?.record(`storage`, `row.checkpoint.saved`, {
              documentId: this.documentId,
              expectedVersion: e.checkpointVersion,
              throughSequence: e.headSequence,
              bytes: t.recovery,
              authoritativeBytes: t.authoritative,
              pendingLocalUpdate: n,
              savedSnapshot: r,
            }),
            (this.journalEntries = 0),
            (this.journalBytes = 0));
        }
        fail(e, t) {
          let n = { kind: e, message: t };
          return (
            (this.error = n),
            e === 1 && (this.localSave = 2),
            this.onStateChange(),
            n
          );
        }
        async close() {
          try {
            await this.store.close();
          } finally {
            try {
              this.preparation?.dispose();
            } finally {
              ((this.closed = !0), this.onStateChange());
            }
          }
        }
        updateRetainedChanges(e) {
          this.hasRetainedChanges = va(e.recovery, e.authoritative);
        }
        async write(e) {
          try {
            return await e();
          } catch {
            throw new Q(
              this.fail(
                1,
                `Document recovery could not be saved. Keep the editor open and retry.`,
              ),
            );
          }
        }
      }),
      (yo = class extends Error {
        constructor(e) {
          (super(`The native editor did not adopt a saved document update`),
            K(this, `cause`),
            (this.cause = e));
        }
      }),
      (bo = class {
        constructor(e, t, n, r, i, a) {
          ((this.core = e),
            (this.options = t),
            (this.configuration = n),
            (this.openCore = r),
            (this.synchronizationState = i),
            (this.preparation = a),
            K(this, `persistence`),
            K(this, `debug`),
            K(this, `releaseDebug`),
            K(this, `recovery`),
            K(this, `operations`, Promise.resolve()),
            K(this, `saveScheduled`, !1),
            K(this, `synchronization`, 0),
            K(this, `connectionGeneration`, 0),
            K(this, `recoveryEpoch`, 0),
            K(this, `online`, !1),
            K(this, `unavailable`, !1),
            K(this, `displayingAuthoritative`),
            K(this, `closing`, !1),
            K(this, `closePromise`),
            K(this, `lastRevision`),
            K(this, `snapshotStatus`),
            K(this, `receivedUpdate`),
            K(this, `retiredCores`, Promise.resolve()),
            (this.debug = t.debug),
            (this.releaseDebug = this.debug?.retain()));
          let o = e.snapshot();
          ((this.lastRevision = o.revision),
            (this.snapshotStatus = o.status),
            (this.displayingAuthoritative = n.stored.access === 0),
            (this.recovery = new vo(
              n.stored.documentId,
              n.store,
              n.stored,
              () => this.notifyState(),
              this.debug,
              a,
            )),
            (this.persistence = {
              documentId: n.stored.documentId,
              state: () => Promise.resolve(this.state),
              flush: (e) => this.flush(e),
              refresh: () => this.refresh(),
              losslessCheckpoint: () => this.losslessCheckpoint(),
              synchronize: (e) => this.synchronize(e),
              setConnectionState: (e) => this.setConnectionState(e),
            }));
        }
        get updateCodec() {
          return this.core.updateCodec;
        }
        get state() {
          let e = this.recovery.state;
          return {
            ...e,
            hasRetainedChanges:
              this.displayingAuthoritative && e.hasRetainedChanges,
            canEdit:
              !this.closing &&
              !this.recovery.failed &&
              !this.unavailable &&
              !this.displayingAuthoritative &&
              e.access === 1 &&
              this.snapshotStatus === 0 &&
              (this.configuration.offlineEditingAllowed || this.online),
          };
        }
        notifyState() {
          try {
            this.options.onPersistenceChange?.(this.state);
          } catch {
            console.warn(
              `A document recovery listener failed; accepted writes remain pending`,
            );
          }
        }
        handleEditorChange(e) {
          ((this.lastRevision = e.revision),
            (this.snapshotStatus = e.status),
            e.origin === 1 &&
              this.receivedUpdate !== void 0 &&
              this.recordRemoteUpdate(this.receivedUpdate),
            e.origin !== 1 &&
              e.update !== void 0 &&
              (this.recovery.append(e.update.yjs.bytes, 0, void 0),
              this.scheduleSave()),
            this.notifyState(),
            this.options.onChange(e));
        }
        snapshot() {
          return this.core.snapshot();
        }
        applyLocalEdits(e) {
          if (this.state.canEdit) return this.core.applyLocalEdits(e);
          let t = this.rejectEdit(e.editId);
          return (
            this.debug?.record(`document`, `edit.rejected`, {
              batch: e,
              result: t,
            }),
            t
          );
        }
        resetDocument(e) {
          if (this.state.canEdit) return this.core.resetDocument(e);
          let t = this.rejectEdit(e.editId);
          return (
            this.debug?.record(`document`, `reset.rejected`, {
              request: e,
              result: t,
            }),
            t
          );
        }
        undo(e) {
          if (this.state.canEdit) return this.core.undo(e);
          let t = this.rejectEdit(e.editId);
          return (
            this.debug?.record(`document`, `undo.rejected`, {
              request: e,
              result: t,
            }),
            t
          );
        }
        redo(e) {
          if (this.state.canEdit) return this.core.redo(e);
          let t = this.rejectEdit(e.editId);
          return (
            this.debug?.record(`document`, `redo.rejected`, {
              request: e,
              result: t,
            }),
            t
          );
        }
        applyRemoteUpdate(e) {
          if ((this.invalidateRecovery(), this.closing))
            return this.rejectUpdate(this.closedError());
          let t;
          try {
            t = pr(e);
          } catch {
            return this.rejectUpdate(this.invalidUpdateError());
          }
          return this.commitReceivedUpdate(t, () =>
            this.core.applyRemoteUpdate(I(t)),
          );
        }
        receiveRemoteUpdate(e) {
          if (this.closing)
            return Promise.resolve(this.rejectUpdate(this.closedError()));
          let t;
          try {
            t = pr(e);
          } catch {
            return Promise.resolve(
              this.rejectUpdate(this.invalidUpdateError()),
            );
          }
          return (
            this.invalidateRecovery(),
            this.enqueueOperation(
              async () => {
                for (; !this.closing; ) {
                  let e = this.core,
                    n = this.recoveryEpoch,
                    r = this.displayingAuthoritative,
                    i = this.preparation,
                    a =
                      i === void 0
                        ? void 0
                        : await e.prepareRemoteUpdate(I(t), (e) =>
                            i.prepareUpdate(e),
                          ),
                    o = !1,
                    s = await this.applyDocumentMutation(() => {
                      if (this.closing)
                        return this.rejectUpdate(this.closedError());
                      if (
                        a !== void 0 &&
                        (e !== this.core ||
                          n !== this.recoveryEpoch ||
                          r !== this.displayingAuthoritative)
                      )
                        return ((o = !0), this.unchangedUpdate());
                      this.invalidateRecovery();
                      let i = this.commitReceivedUpdate(t, () =>
                        a === void 0 ? this.core.applyRemoteUpdate(I(t)) : a(),
                      );
                      return i === void 0
                        ? ((o = !0), this.unchangedUpdate())
                        : i;
                    });
                  if (!o) return s;
                }
                return this.applyDocumentMutation(() =>
                  this.rejectUpdate(this.closedError()),
                );
              },
              void 0,
            )
          );
        }
        commitReceivedUpdate(e, t) {
          let n = { bytes: e, journaled: !1 },
            r = this.receivedUpdate;
          this.receivedUpdate = n;
          try {
            let e = t();
            return (
              e !== void 0 && e.status !== 2 && this.recordRemoteUpdate(n),
              e
            );
          } finally {
            this.receivedUpdate = r;
          }
        }
        syncState() {
          return this.core.syncState();
        }
        encodeFullState() {
          return this.core.encodeFullState();
        }
        encodeUpdateSince(e) {
          return this.core.encodeUpdateSince(e);
        }
        prepareSynchronization(e, t) {
          return this.core.prepareSynchronization(e, t);
        }
        applyAcknowledgment(e) {
          if ((this.invalidateRecovery(), this.closing)) {
            let e = this.closedError();
            throw new q(e.code, e.message);
          }
          let t;
          try {
            ((t = P(e, 3)), Dt(t));
          } catch {
            throw new q(3, `The acknowledgment snapshot could not be decoded`);
          }
          return (
            this.recovery.append(t, 3, void 0),
            this.scheduleSave(),
            this.core.applyAcknowledgment(t)
          );
        }
        createAnchor(e) {
          return this.core.createAnchor(e);
        }
        resolveAnchor(e) {
          return this.core.resolveAnchor(e);
        }
        publishSelection(e) {
          return this.closing
            ? this.rejectPresence()
            : this.core.publishSelection(e);
        }
        resolveSelection(e) {
          return this.core.resolveSelection(e);
        }
        setLocalPresence(e) {
          return this.closing
            ? this.rejectPresence()
            : this.core.setLocalPresence(e);
        }
        refreshLocalPresence() {
          return this.closing
            ? this.rejectPresence()
            : this.core.refreshLocalPresence();
        }
        applyRemotePresence(e) {
          return this.closing
            ? this.rejectPresence()
            : this.core.applyRemotePresence(e);
        }
        removeRemotePresence(e) {
          return this.closing
            ? this.rejectPresence()
            : this.core.removeRemotePresence(e);
        }
        presenceSnapshot() {
          return this.core.presenceSnapshot();
        }
        close() {
          if (this.closePromise !== void 0) return this.closePromise;
          ((this.closing = !0), this.invalidateRecovery());
          let e, t;
          this.closePromise = new Promise((n, r) => {
            ((e = n), (t = r));
          });
          let n = this.operations;
          return (
            this.notifyState(),
            Promise.resolve()
              .then(async () => {
                try {
                  (await n, await this.recovery.flush(!0, !1));
                } finally {
                  try {
                    (await this.core.close(), await this.retiredCores);
                  } finally {
                    await this.recovery.close();
                  }
                }
              })
              .then(
                () => {
                  (this.releaseDebug?.(), e());
                },
                (e) => {
                  (this.releaseDebug?.(), t(e));
                },
              ),
            this.closePromise
          );
        }
        flush(e) {
          return this.closing
            ? (this.closePromise ?? Promise.resolve())
            : this.enqueue(async () => {
                (await this.recovery.flush(e, !0),
                  await this.refreshStoredDocument(),
                  await this.recovery.flush(!1, !0));
              });
        }
        refresh() {
          return this.closing
            ? Promise.resolve()
            : this.enqueue(async () => {
                (await this.recovery.flush(!1, !0),
                  await this.refreshStoredDocument(),
                  await this.recovery.flush(!1, !0));
              });
        }
        losslessCheckpoint() {
          return this.closing
            ? Promise.resolve()
            : this.enqueue(async () => {
                (await this.recovery.flush(!1, !1),
                  await this.recovery.losslessCheckpoint(),
                  await this.recovery.flush(!1, !1));
              });
        }
        synchronize(e) {
          if (
            (this.debug?.record(`connection`, `sync.received`, { input: e }),
            this.closing)
          )
            return Promise.resolve({
              result: this.rejectUpdate(this.closedError()),
              outboundUpdate: void 0,
            });
          let t, n;
          try {
            ((t = pr(e.update)), (n = P(e.peer.bytes, 3)), Pt(t), _t(n));
          } catch {
            return Promise.resolve({
              result: this.rejectUpdate(this.invalidUpdateError()),
              outboundUpdate: void 0,
            });
          }
          this.invalidateRecovery();
          let r = ++this.synchronization,
            i = this.connectionGeneration,
            a = e.access;
          ((this.unavailable = !1),
            a === 0 && (this.displayingAuthoritative = !0));
          let o = this.enqueue(async () => {
            try {
              await this.recovery.flush(!1, !0);
              let e = await this.recovery.load(),
                o = await this.adoptRecovery(e, r, a);
              await this.recovery.flush(!1, !0);
              let s = (await this.recovery.load()).bytes,
                c = bt(s.recovery, n),
                l =
                  r === this.synchronization && i === this.connectionGeneration;
              l && (this.online = !0);
              let u = {
                result: o,
                outboundUpdate:
                  l && !this.closing && a === 1 && va(c, t) ? I(c) : void 0,
              };
              return (
                this.debug?.record(`connection`, `sync.completed`, {
                  documentId: this.configuration.stored.documentId,
                  result: u,
                }),
                u
              );
            } catch (e) {
              throw (
                this.debug?.record(`connection`, `sync.failed`, { error: e }),
                this.reportRecoveryFailure(e),
                e
              );
            } finally {
              this.notifyState();
            }
          });
          return (this.recovery.append(t, 1, a), o);
        }
        setConnectionState(e) {
          return (
            this.closing ||
              (this.invalidateRecovery(),
              (this.connectionGeneration += 1),
              (this.online = !1),
              (this.unavailable ||= e === 1),
              this.notifyState()),
            Promise.resolve()
          );
        }
        async refreshStoredDocument() {
          let e = this.synchronization,
            t = await this.recovery.load();
          (t.stored.access === 0 &&
            ((this.displayingAuthoritative = !0),
            this.recovery.observeAccess(0)),
            await this.adoptRecovery(t, e, void 0),
            this.notifyState());
        }
        async adoptRecovery(e, t, n) {
          let r = () => t === this.synchronization && !this.closing;
          for (; r(); ) {
            let t = this.core,
              i = this.recoveryEpoch,
              a = this.displayingAuthoritative,
              o = n === 0 || (n === void 0 && a),
              s = this.preparation,
              c =
                s !== void 0 && !o
                  ? await this.recovery.prepareRestore(e)
                  : void 0;
            if (!r()) break;
            if (c !== void 0 && !c.isCurrent()) continue;
            let l = c?.bytes,
              u =
                s !== void 0 && l !== void 0
                  ? await t.prepareRemoteUpdate(I(l.recovery), (e) =>
                      s.prepareUpdate(e),
                    )
                  : void 0;
            if (!r()) break;
            let d = !1,
              f = () =>
                t === this.core &&
                i === this.recoveryEpoch &&
                a === this.displayingAuthoritative &&
                (c === void 0 || c.isCurrent()),
              p = await this.applyDocumentMutation(() => {
                if (!r()) return this.unchangedUpdate();
                if (u !== void 0 && !f())
                  return ((d = !0), this.unchangedUpdate());
                let t = l === void 0 ? this.recovery.restore(e) : l;
                if ((this.restoreLocalSynchronization(t), !r()))
                  return this.unchangedUpdate();
                if (u !== void 0 && !f())
                  return ((d = !0), this.unchangedUpdate());
                if (o)
                  return n === 0 ||
                    va(this.core.encodeFullState().yjs.bytes, t.authoritative)
                    ? this.replaceCore(t.authoritative)
                    : this.applyRecoveredUpdate(t.authoritative);
                let i =
                  u === void 0
                    ? this.core.applyRemoteUpdate(I(t.recovery))
                    : u();
                if (i === void 0) return ((d = !0), this.unchangedUpdate());
                this.invalidateRecovery();
                let a = this.requireRecoveredUpdate(i);
                return (
                  n === 1 && r() && (this.displayingAuthoritative = !1),
                  a
                );
              });
            if (!d) return p;
          }
          return this.applyDocumentMutation(() => this.unchangedUpdate());
        }
        unchangedUpdate() {
          return { status: 1, revision: this.lastRevision, error: void 0 };
        }
        invalidateRecovery() {
          this.recoveryEpoch += 1;
        }
        async applyDocumentMutation(e) {
          let t = this.configuration.applyDocumentMutation;
          if (t === void 0) return e();
          try {
            return await t(e);
          } catch (e) {
            throw new yo(e);
          }
        }
        restoreLocalSynchronization(e) {
          if (
            sa(
              this.synchronizationState,
              e.pendingLocalUpdates,
              e.savedSnapshot,
            )
          ) {
            let e = this.core.snapshot().synchronization;
            if (e === void 0) return;
            try {
              this.options.onSynchronizationChange?.(e);
            } catch {
              console.warn(`A document synchronization listener failed`);
            }
          }
        }
        applyRecoveredUpdate(e) {
          return this.requireRecoveredUpdate(this.core.applyRemoteUpdate(I(e)));
        }
        requireRecoveredUpdate(e) {
          if (e.status === 2)
            throw new Q(
              this.recovery.fail(
                2,
                `Saved changes could not be restored. The recovery copy has been kept.`,
              ),
            );
          return e;
        }
        replaceCore(e) {
          this.invalidateRecovery();
          let t = this.openCore(e);
          if (t.engine === void 0)
            throw new Q(
              this.recovery.fail(
                t.status === 1 ? 3 : 2,
                `The owner document could not be displayed. Its saved bytes have been kept.`,
              ),
            );
          let n = this.core,
            r = n.snapshot(),
            i = t.engine.snapshot(),
            a = n.presenceSnapshot(),
            o = a.clients.find(
              (e) => e.clientId.value === a.localClientId.value,
            )?.state;
          ((this.core = t.engine),
            (this.lastRevision = i.revision),
            (this.snapshotStatus = i.status));
          let s = Ir(),
            c =
              r.document === void 0 || i.document === void 0
                ? []
                : ra(
                    s.nodeFromJSON(r.document.ast),
                    s.nodeFromJSON(i.document.ast),
                  );
          try {
            this.options.onChange({
              beforeRevision: r.revision,
              revision: i.revision,
              origin: 1,
              editId: void 0,
              status: i.status,
              patches: c,
              documentAttributes: i.document?.ast.attrs,
              history: i.history,
              update: void 0,
              synchronization: i.synchronization,
            });
          } catch {
            console.warn(
              `A document listener failed after restoring its owner view`,
            );
          }
          return (
            (this.retiredCores = Promise.all([
              this.retiredCores,
              n.close(),
            ]).then(() => void 0)),
            this.retiredCores.catch((e) =>
              console.warn(`Retired document cleanup failed`, e),
            ),
            o !== void 0 &&
              !this.closing &&
              this.core.setLocalPresence({ ...o, cursor: void 0 }),
            { status: 0, revision: i.revision, error: void 0 }
          );
        }
        scheduleSave() {
          this.closing ||
            this.saveScheduled ||
            this.recovery.failed ||
            ((this.saveScheduled = !0),
            this.enqueue(async () => {
              try {
                await this.recovery.flush(!1, !0);
              } finally {
                ((this.saveScheduled = !1),
                  this.recovery.hasPendingWrites && this.scheduleSave());
              }
            }).catch((e) => {
              (this.reportRecoveryFailure(e),
                console.warn(
                  `Document storage needs attention; accepted writes remain pending`,
                ));
            }));
        }
        recordRemoteUpdate(e) {
          e.journaled ||
            ((e.journaled = !0),
            this.recovery.append(e.bytes, 1, void 0),
            this.scheduleSave());
        }
        enqueue(e) {
          return this.enqueueOperation(e, (e) => this.reportRecoveryFailure(e));
        }
        enqueueOperation(e, t) {
          let n = this.operations.then(e).catch((e) => {
            throw (t?.(e), e);
          });
          return (
            (this.operations = n.then(
              () => void 0,
              () => void 0,
            )),
            n
          );
        }
        reportRecoveryFailure(e) {
          (this.invalidateRecovery(),
            !(e instanceof yo) &&
              (this.recovery.failed ||
                (e instanceof Q
                  ? this.recovery.fail(e.detail.kind, e.detail.message)
                  : this.recovery.fail(
                      2,
                      `Saved document changes could not be restored. The recovery copy has been kept.`,
                    ))));
        }
        rejectEdit(e) {
          return {
            status: 2,
            revision: this.lastRevision,
            editId: e,
            error: this.closing
              ? this.closedError()
              : {
                  code: 1,
                  message: `This document cannot currently accept edits. Check access and local-save state.`,
                },
          };
        }
        rejectUpdate(e) {
          return { status: 2, revision: this.lastRevision, error: e };
        }
        rejectPresence() {
          return { status: 2, error: this.closedError() };
        }
        closedError() {
          return { code: 4, message: `This document editor is closed.` };
        }
        invalidUpdateError() {
          return {
            code: 3,
            message: `The document update or synchronization state could not be decoded.`,
          };
        }
      }),
      (xo = [
        `#a12745`,
        `#7637a2`,
        `#2748a4`,
        `#006776`,
        `#006b48`,
        `#715a00`,
        `#995008`,
        `#765048`,
      ]),
      (So = [
        `#ff9bad`,
        `#d4aeff`,
        `#94baff`,
        `#72d5e6`,
        `#83dba9`,
        `#e5cf70`,
        `#ffa96e`,
        `#dab5a2`,
      ]),
      (Co = {
        id: `standard`,
        name: `Standard`,
        fonts: {
          heading1: { family: `system`, weight: 600 },
          heading2: { family: `system`, weight: 600 },
          heading3: { family: `system`, weight: 600 },
          heading4: { family: `system`, weight: 600 },
          heading5: { family: `system`, weight: 600 },
          heading6: { family: `system`, weight: 600 },
          body: { family: `system`, weight: 400 },
        },
        lightColorScheme: {
          text: `#0d0d0d`,
          background: `#ffffff`,
          diff: `#004f1f`,
          link: `#1d53bf`,
          monospaceText: `#242424`,
          monospaceBackground: `#f5f5f5`,
          collaborators: xo,
        },
        darkColorScheme: {
          text: `#ffffff`,
          background: `#131313`,
          diff: `#83dba9`,
          link: `#7ab7ff`,
          monospaceText: `#ededed`,
          monospaceBackground: `#242424`,
          collaborators: So,
        },
      }),
      (wo = {
        family: `Hedvig Letters Serif`,
        weight: 400,
        ttfUrl: `https://persistent.oaistatic.com/writing-blocks/notes/themes/fonts/v1/10eb164574c5858855e2708bb12a628a385e021be5dd9ff2f586c4ff73b8ce5c.ttf`,
      }),
      ($ = {
        family: `Reenie Beanie`,
        weight: 400,
        ttfUrl: `https://persistent.oaistatic.com/writing-blocks/notes/themes/fonts/v1/0ea608aa325bf9e11c9590cc0b63dcf7cd215e270784f1ebbe6fad4927b31ff8.ttf`,
      }),
      (To = {
        family: `DM Mono`,
        weight: 400,
        ttfUrl: `https://persistent.oaistatic.com/writing-blocks/notes/themes/fonts/v1/55b4c98f123daebb3ed27947ba47b2af00554fc6284d639a540bcef5e6258ad2.ttf`,
      }),
      (Eo = {
        family: `DM Mono`,
        weight: 500,
        ttfUrl: `https://persistent.oaistatic.com/writing-blocks/notes/themes/fonts/v1/fd327daf461db87b44a87def475d251bf03b997f7c07d9680592d75dbbfaad0b.ttf`,
      }),
      (Do = [
        { theme: Co },
        {
          theme: {
            id: `reporter`,
            name: `Reporter`,
            fonts: {
              heading1: wo,
              heading2: wo,
              heading3: wo,
              heading4: wo,
              heading5: wo,
              heading6: wo,
              body: wo,
            },
            lightColorScheme: {
              text: `#252858`,
              background: `#fbf7ee`,
              diff: `#36643b`,
              link: `#4d388c`,
              monospaceText: `#303250`,
              monospaceBackground: `#eee9dd`,
              collaborators: xo,
            },
            darkColorScheme: {
              text: `#c7c9e7`,
              background: `#292724`,
              diff: `#99d1a2`,
              link: `#c4b1ff`,
              monospaceText: `#e2e1f0`,
              monospaceBackground: `#383631`,
              collaborators: So,
            },
          },
        },
        {
          theme: {
            id: `paper`,
            name: `Paper`,
            fonts: {
              heading1: $,
              heading2: $,
              heading3: $,
              heading4: $,
              heading5: $,
              heading6: $,
              body: $,
            },
            lightColorScheme: {
              text: `#4f433c`,
              background: `#ffffff`,
              diff: `#386341`,
              link: `#895125`,
              monospaceText: `#483e38`,
              monospaceBackground: `#f7f2ed`,
              collaborators: xo,
            },
            darkColorScheme: {
              text: `#bbbbbb`,
              background: `#131313`,
              diff: `#9bd7a4`,
              link: `#ffc395`,
              monospaceText: `#e4ddd7`,
              monospaceBackground: `#262321`,
              collaborators: So,
            },
          },
        },
        {
          theme: {
            id: `terminal`,
            name: `Terminal`,
            fonts: {
              heading1: Eo,
              heading2: Eo,
              heading3: Eo,
              heading4: Eo,
              heading5: Eo,
              heading6: Eo,
              body: To,
            },
            lightColorScheme: {
              text: `#98af99`,
              background: `#222222`,
              diff: `#c5ef91`,
              link: `#80ded0`,
              monospaceText: `#b9d7b6`,
              monospaceBackground: `#161c17`,
              collaborators: So,
            },
            darkColorScheme: {
              text: `#98af99`,
              background: `#000000`,
              diff: `#c5ef91`,
              link: `#80ded0`,
              monospaceText: `#b9d7b6`,
              monospaceBackground: `#111711`,
              collaborators: So,
            },
          },
        },
      ]));
  }))();
}
var ko = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerDebugEvent`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerDebugDirection = e.MultiplayerDebugEventKind = void 0));
    var n;
    (function (e) {
      ((e.ADMISSION_START = `admission.start`),
        (e.ADMISSION_SUCCESS = `admission.success`),
        (e.SOCKET_CREATED = `socket.created`),
        (e.SOCKET_OPEN = `socket.open`),
        (e.SOCKET_SEND = `socket.send`),
        (e.SOCKET_RECEIVE = `socket.receive`),
        (e.SOCKET_CLOSE_REQUESTED = `socket.close_requested`),
        (e.SOCKET_CLOSE = `socket.close`),
        (e.SOCKET_ERROR = `socket.error`),
        (e.CONNECTION_FAILURE = `connection.failure`),
        (e.CAPTURE_INCOMPLETE = `capture.incomplete`));
    })(n || (e.MultiplayerDebugEventKind = n = {}));
    var r;
    (function (e) {
      ((e.INCOMING = `incoming`), (e.OUTGOING = `outgoing`));
    })(r || (e.MultiplayerDebugDirection = r = {}));
  }),
  Ao = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/BrowserMultiplayerDiagnostics`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserMultiplayerDiagnostics =
        e.redactMultiplayerDebugPayload =
        e.redactMultiplayerDebugBytes =
        e.redactMultiplayerDebugUrl =
        e.redactMultiplayerDebugText =
          void 0));
    var n = Xt().getValdiRuntime(),
      r = ko(),
      i = `[REDACTED]`,
      a =
        /^(?:connection[_-]?grant|[a-z0-9_-]*token|authorization|api[_-]?key|cookie|set[_-]?cookie|password|(?:client[_-]?)?secret|credentials?|.*(?:sentinel|biscuit|auth[_-]?context).*)$/i;
    function o(e) {
      let t = ``,
        n = 0,
        r = 0;
      for (; r < e.length; ) {
        if (e[r] !== `"`) {
          r++;
          continue;
        }
        let o = s(e, r);
        if (!o.closed) break;
        let l = o.end;
        for (; l < e.length && /\s/.test(e[l]); ) l++;
        if (e[l] !== `:`) {
          r = o.end;
          continue;
        }
        let u;
        try {
          u = JSON.parse(e.slice(r, o.end));
        } catch {
          r = o.end;
          continue;
        }
        if (typeof u != `string` || !a.test(u)) {
          r = o.end;
          continue;
        }
        for (l++; l < e.length && /\s/.test(e[l]); ) l++;
        let d = e[l] === `"` ? s(e, l) : void 0,
          f = d?.end ?? c(e, l);
        if (f === l) {
          r = l;
          continue;
        }
        let p = d !== void 0 && !d.closed ? `"${i}` : `"${i}"`;
        ((t += e.slice(n, l) + p), (n = f), (r = f));
      }
      return t + e.slice(n);
    }
    e.redactMultiplayerDebugText = o;
    function s(e, t) {
      let n = t + 1;
      for (; n < e.length; )
        if (e[n] === `\\`) n += 2;
        else if (e[n] === `"`) return { end: n + 1, closed: !0 };
        else n++;
      return { end: e.length, closed: !1 };
    }
    function c(e, t) {
      let n = t,
        r = 0;
      for (; n < e.length; ) {
        let t = e[n];
        if (t === `"`) {
          n = s(e, n).end;
          continue;
        }
        if (t === `{` || t === `[`) r++;
        else if (t === `}` || t === `]`) {
          if (r === 0) break;
          if ((r--, r === 0)) return n + 1;
        } else if (t === `,` && r === 0) break;
        n++;
      }
      for (; n > t && /\s/.test(e[n - 1]); ) n--;
      return n;
    }
    function l(e) {
      return e.replace(/([?&])([^=&#]+)=([^&#]*)/g, (e, t, n) => {
        let r = n;
        try {
          r = decodeURIComponent(n.replace(/\+/g, ` `));
        } catch {}
        return a.test(r) ? `${t}${n}=${i}` : e;
      });
    }
    e.redactMultiplayerDebugUrl = l;
    function u(e) {
      let t = e.slice(),
        n = ``;
      for (let e = 0; e < t.length; e += 8192)
        n += String.fromCharCode(...t.subarray(e, e + 8192));
      return Uint8Array.from(o(n), (e) => e.charCodeAt(0));
    }
    e.redactMultiplayerDebugBytes = u;
    function d(e) {
      let t =
        typeof e == `object` && e && !Array.isArray(e)
          ? e.connection_grant
          : void 0;
      return f(
        e,
        (e) => {
          let n = o(e);
          return typeof t == `string` && t.length > 0 ? n.split(t).join(i) : n;
        },
        { redacted: !1 },
      );
    }
    e.redactMultiplayerDebugPayload = d;
    function f(e, t, n) {
      if (e !== void 0)
        return JSON.parse(
          JSON.stringify(e, (e, r) => {
            if (a.test(e)) return ((n.redacted = !0), i);
            if (typeof r != `string`) return r;
            let o = t(r);
            return (o !== r && (n.redacted = !0), o);
          }),
        );
    }
    e.BrowserMultiplayerDiagnostics = class {
      constructor(e, t, n, r) {
        ((this.documentId = e),
          (this.connectionId = t),
          (this.nextSequence = n),
          (this.onEvent = r),
          (this.credentials = new Set()),
          (this.reportedFailure = !1));
      }
      retainCredential(e) {
        try {
          e.length !== 0 && this.credentials.add(e);
        } catch {
          this.reportFailure();
        }
      }
      record(e, t) {
        let n;
        try {
          let r = { redacted: !1 },
            i = this.copyPayload(t.payload, r);
          n = Object.assign(
            Object.assign(
              Object.assign(
                {
                  documentId: this.documentId,
                  connectionId: this.connectionId,
                  sequence: this.nextSequence(),
                  timestamp: Date.now(),
                  kind: e,
                },
                t,
              ),
              i === void 0 ? {} : { payload: i },
            ),
            r.redacted ? { redacted: !0 } : {},
          );
        } catch {
          this.incomplete();
          return;
        }
        try {
          this.onEvent(n);
        } catch {
          this.reportFailure();
        }
      }
      frame(e, t) {
        try {
          let n =
            e === r.MultiplayerDebugDirection.INCOMING
              ? r.MultiplayerDebugEventKind.SOCKET_RECEIVE
              : r.MultiplayerDebugEventKind.SOCKET_SEND;
          if (typeof t == `string`) {
            let r = this.redact(t);
            this.record(n, { direction: e, rawFrame: r, redacted: r !== t });
          } else if (t instanceof ArrayBuffer) {
            let r = new Uint8Array(t),
              i = ``;
            for (let e = 0; e < r.length; e += 8192)
              i += String.fromCharCode(...r.subarray(e, e + 8192));
            let a = this.redact(i);
            this.record(n, {
              direction: e,
              binaryFrame: Uint8Array.from(a, (e) => e.charCodeAt(0)),
              originalByteLength: r.byteLength,
              redacted: a !== i,
            });
          }
        } catch {
          this.incomplete();
        }
      }
      close(e, t) {
        try {
          let n = this.redact(t.reason);
          this.record(e, {
            close: Object.assign(Object.assign({}, t), { reason: n }),
            redacted: n !== t.reason,
          });
        } catch {
          this.incomplete();
        }
      }
      socket(e, t, n, r) {
        try {
          let i = l(t.url),
            a = n === void 0 ? void 0 : l(n);
          this.record(e, {
            payload: {
              url: i,
              requestedUrl: a,
              protocols: r,
              protocol: t.protocol,
              readyState: t.readyState,
            },
            redacted: i !== t.url || a !== n,
          });
        } catch {
          this.incomplete();
        }
      }
      incomplete() {
        try {
          this.onEvent({
            documentId: this.documentId,
            connectionId: this.connectionId,
            sequence: this.nextSequence(),
            timestamp: Date.now(),
            kind: r.MultiplayerDebugEventKind.CAPTURE_INCOMPLETE,
            incomplete: !0,
            captureError: `A multiplayer diagnostic payload could not be captured.`,
          });
        } catch {}
        this.reportFailure();
      }
      redact(e) {
        let t = o(e);
        for (let e of Array.from(this.credentials).sort(
          (e, t) => t.length - e.length,
        ))
          t = t.split(e).join(i);
        return t;
      }
      copyPayload(e, t) {
        return f(e, (e) => this.redact(e), t);
      }
      reportFailure() {
        if (!this.reportedFailure) {
          this.reportedFailure = !0;
          try {
            n.isLoggingEnabled &&
              console.warn(`The multiplayer diagnostics observer failed.`);
          } catch {}
        }
      }
    };
  }),
  jo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerAdmissionError`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerAdmissionError = void 0),
      (e.MultiplayerAdmissionError = class extends Error {
        constructor(e, t) {
          (super(`The multiplayer admission request was rejected.`),
            (this.statusCode = e),
            (this.reason = t),
            (this.name = `MultiplayerAdmissionError`));
        }
      }));
  }),
  Mo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerAdmissionClient`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerAdmissionClient = e.multiplayerAdmissionFailureReason =
        void 0));
    var n = on(),
      r = Ao(),
      i = cn(),
      a = jo(),
      o = class extends Error {
        constructor(e, t) {
          (super(t), (this.reason = e));
        }
      };
    function s(e) {
      if (e instanceof o) return e.reason;
      if (e instanceof a.MultiplayerAdmissionError) {
        if (e.reason !== void 0) return e.reason;
        let t = e.statusCode;
        return t === void 0
          ? i.OAIMultiplayerConnectionFailureReason.UNKNOWN
          : t === 408 || t === 429 || (t >= 500 && t <= 599)
            ? i.OAIMultiplayerConnectionFailureReason.RETRYABLE
            : t >= 400 && t <= 499
              ? i.OAIMultiplayerConnectionFailureReason.ADMISSION_DENIED
              : i.OAIMultiplayerConnectionFailureReason.UNKNOWN;
      }
      return i.OAIMultiplayerConnectionFailureReason.UNKNOWN;
    }
    e.multiplayerAdmissionFailureReason = s;
    var c = {
      production: {
        default: [`multiplayer-u0.api.openai.com`],
        us: [`multiplayer-u0.api.openai.com`],
      },
      staging: {
        default: [
          `multiplayer.gateway.unified-0s.api.openai.org`,
          `multiplayer-u0s.api.openai.org`,
        ],
        us: [
          `multiplayer.gateway.unified-0s.api.openai.org`,
          `multiplayer-u0s.api.openai.org`,
        ],
        eu: [
          `multiplayer.gateway.unified-3s.api.openai.org`,
          `multiplayer-u3s.api.openai.org`,
        ],
        fedramp: [
          `multiplayer.gateway.fed-unified-0s.api.openai.org`,
          `multiplayer-fedu0s.api.openai.org`,
        ],
      },
    };
    function l(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
    var u = 0;
    e.MultiplayerAdmissionClient = class {
      constructor(e, t) {
        if (!/^[A-Za-z0-9_-]{1,512}$/.test(e))
          throw Error(`A valid multiplayer document identity is required`);
        if (t.production && t.rewriteEndpoint !== void 0)
          throw Error(`Production multiplayer endpoints cannot be rewritten`);
        ((this.documentId = e), (this.options = t));
      }
      fetch(e) {
        let t = this.options.debug,
          i = ++u,
          o = (e, n) => {
            let r = t?.getState();
            r?.documentId === this.documentId &&
              !r.closed &&
              t?.record(`admission`, e, n);
          };
        o(`request`, () => ({
          requestId: i,
          method: e === void 0 ? `GET` : `POST`,
          path:
            `/backend-api/multiplayer/documents/` +
            this.documentId +
            `/admission?transport=kubernetes`,
        }));
        let s = this.options.requestAdmission({
            documentId: this.documentId,
            failedConnectionGrant: e,
          }),
          c = Promise.resolve(s).then(
            (e) => (
              o(`response`, () => ({
                requestId: i,
                parsed: (0, r.redactMultiplayerDebugPayload)(e),
              })),
              this.validate(e)
            ),
            (e) => {
              throw (
                o(`failure`, () =>
                  Object.assign(
                    Object.assign(
                      { requestId: i },
                      e instanceof a.MultiplayerAdmissionError
                        ? { status: e.statusCode }
                        : {},
                    ),
                    {
                      message:
                        e instanceof Error
                          ? (0, r.redactMultiplayerDebugText)(e.message)
                          : `The admission request failed.`,
                    },
                  ),
                ),
                e
              );
            },
          );
        return (0, n.promiseToCancelablePromise)(c, () => s.cancel?.call(s));
      }
      validate(e) {
        if (
          !l(e) ||
          e.document_id !== this.documentId ||
          typeof e.connection_endpoint != `string` ||
          typeof e.connection_grant != `string` ||
          !/^[A-Za-z0-9_-]{1,8192}$/.test(e.connection_grant) ||
          typeof e.expires_at != `number` ||
          !Number.isSafeInteger(e.expires_at)
        )
          throw new o(
            i.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
            `Regional multiplayer authorization is invalid`,
          );
        if (e.expires_at <= Date.now() / 1e3)
          throw new o(
            i.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED,
            `Regional multiplayer authorization expired`,
          );
        let t =
          /^wss:\/\/([a-z0-9.-]+)(\/multiplayer-regional\/(default|us|eu|fedramp)\/([A-Za-z0-9_-]{1,512}))$/.exec(
            e.connection_endpoint,
          );
        if (t === null)
          throw new o(
            i.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
            `Regional multiplayer endpoint is invalid`,
          );
        let n = t[1],
          r = t[2],
          a = t[3],
          s;
        if (e.affinity != null)
          s =
            (this.options.production !== !1 &&
              (a === "default" || a === `us`) &&
              /^multiplayer-u[0-9]+\.api\.openai\.com$/.test(n)) ||
            (this.options.production !== !0 &&
              (a === `fedramp`
                ? /^multiplayer-fedu[0-9]+s\.api\.openai\.org$/.test(n)
                : /^multiplayer-u[0-9]+s\.api\.openai\.org$/.test(n)));
        else {
          let e = c.production[a] ?? [],
            t = c.staging[a] ?? [];
          s = (
            this.options.production === void 0
              ? [...e, ...t]
              : this.options.production
                ? e
                : t
          ).includes(n);
        }
        if (
          !s ||
          r !==
            `/multiplayer-regional/` +
              a +
              `/` +
              encodeURIComponent(this.documentId)
        )
          throw new o(
            i.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
            `Regional multiplayer endpoint is invalid`,
          );
        let u;
        if (e.participant !== void 0) {
          let t = e.participant;
          if (
            !l(t) ||
            typeof t.user_id != `string` ||
            t.user_id.length === 0 ||
            typeof t.display_name != `string` ||
            (t.profile_picture_url !== void 0 &&
              t.profile_picture_url !== null &&
              typeof t.profile_picture_url != `string`)
          )
            throw new o(
              i.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
              `Regional multiplayer participant is invalid`,
            );
          u = {
            userId: t.user_id,
            displayName: t.display_name,
            profilePictureUrl:
              typeof t.profile_picture_url == `string`
                ? t.profile_picture_url
                : void 0,
          };
        }
        let d;
        if (e.affinity != null) {
          let t = e.affinity;
          if (
            !l(t) ||
            typeof t.route_token != `string` ||
            !/^[A-Za-z0-9_-]{1,512}$/.test(t.route_token) ||
            typeof t.pod_uid != `string` ||
            !/^[A-Za-z0-9_-]{1,128}$/.test(t.pod_uid) ||
            typeof t.owner_generation != `number` ||
            !Number.isSafeInteger(t.owner_generation) ||
            t.owner_generation < 0
          )
            throw new o(
              i.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
              `Multiplayer owner routing is invalid`,
            );
          d = {
            routeToken: t.route_token,
            podUid: t.pod_uid,
            ownerGeneration: t.owner_generation,
          };
        }
        return {
          endpoint:
            this.options.rewriteEndpoint === void 0
              ? e.connection_endpoint
              : this.options.rewriteEndpoint(e.connection_endpoint),
          connectionGrant: e.connection_grant,
          expiresAt: e.expires_at,
          participant: u,
          affinity: d,
        };
      }
    };
  }),
  No = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/BrowserMultiplayerAdmission`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserMultiplayerAdmissionClient =
        e.browserAdmissionOptions =
        e.browserAdmissionFailureReason =
        e.BrowserMultiplayerAdmissionError =
          void 0));
    var n = Mo(),
      r = jo();
    e.BrowserMultiplayerAdmissionError = class extends (
      r.MultiplayerAdmissionError
    ) {
      constructor(e) {
        super(e, void 0);
      }
    };
    function i(e) {
      return (0, n.multiplayerAdmissionFailureReason)(e);
    }
    e.browserAdmissionFailureReason = i;
    function a(e) {
      return Object.assign(Object.assign({}, e), {
        requestAdmission: (t) =>
          e.requestAdmission === void 0
            ? e.request(
                `/backend-api/multiplayer/documents/` +
                  encodeURIComponent(t.documentId) +
                  `/admission?transport=kubernetes`,
              )
            : e.requestAdmission(t),
      });
    }
    ((e.browserAdmissionOptions = a),
      (e.BrowserMultiplayerAdmissionClient = class {
        constructor(e, t) {
          this.client = new n.MultiplayerAdmissionClient(e, a(t));
        }
        fetch() {
          return Promise.resolve(this.client.fetch(void 0));
        }
      }));
  }),
  Po = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/BrowserCollaborativeEditorEngine`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserCollaborativeEditorEngine = void 0),
      (e.BrowserCollaborativeEditorEngine = class {
        constructor(e) {
          this.editor = e;
        }
        requireEditor() {
          let e = this.editor();
          if (e === void 0)
            throw Error(`The downloaded document has not been saved yet`);
          return e;
        }
        get persistence() {
          return this.editor()?.persistence;
        }
        applyRemoteUpdate(e) {
          return Promise.resolve(this.requireEditor().applyRemoteUpdate(e));
        }
        syncState() {
          return Promise.resolve(this.requireEditor().syncState());
        }
        encodeFullState() {
          return Promise.resolve(this.requireEditor().encodeFullState());
        }
        encodeUpdateSince(e) {
          return Promise.resolve(this.requireEditor().encodeUpdateSince(e));
        }
        prepareSynchronization(e, t) {
          return Promise.resolve(
            this.requireEditor().prepareSynchronization(e, t),
          );
        }
        applyAcknowledgment(e) {
          return Promise.resolve(this.requireEditor().applyAcknowledgment(e));
        }
        refreshLocalPresence() {
          return Promise.resolve(this.requireEditor().refreshLocalPresence());
        }
        applyRemotePresence(e) {
          return Promise.resolve(this.requireEditor().applyRemotePresence(e));
        }
        removeRemotePresence(e) {
          return Promise.resolve(this.requireEditor().removeRemotePresence(e));
        }
      }));
  }),
  Fo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerConnectionService`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerConnectionService = void 0));
    var n = Yt(),
      r = Mo(),
      i = cn();
    e.MultiplayerConnectionService = class {
      constructor() {
        this.failures = new Map();
      }
      connect(e, t, a) {
        let o = this.failures.get(e.documentId),
          s =
            o !== void 0 && o.expiresAt > Date.now() / 1e3
              ? o.connectionGrant
              : void 0,
          c = !0,
          l = !1,
          u,
          d,
          f,
          p,
          m = (e) => {
            var t;
            if (!c) return;
            ((c = !1), (l = !1));
            let n = p;
            ((p = void 0), (t = n?.cancel) == null || t.call(n));
            let r = u;
            ((u = void 0), r?.close(e));
          },
          h = () => {
            if (d?.affinity === void 0) return;
            let t = this.failures.get(e.documentId);
            (t === void 0 ||
              d.affinity.ownerGeneration >=
                (t.affinity?.ownerGeneration ?? -1)) &&
              this.failures.set(e.documentId, d);
          },
          g = (e) => {
            c &&
              (e.kind === 1 && h(),
              m({
                code: e.kind === 1 ? 4e3 : 4401,
                reason: `multiplayer connection failed`,
              }),
              t.onFailure(e));
          },
          _ = () =>
            g({
              kind: 1,
              reason: i.OAIMultiplayerConnectionFailureReason.RETRYABLE,
              message: `The multiplayer connection failed.`,
            }),
          v = (e, t) => {
            let n = (0, r.multiplayerAdmissionFailureReason)(e);
            g({
              kind: t ? 2 : 0,
              reason:
                t &&
                (n === i.OAIMultiplayerConnectionFailureReason.UNKNOWN ||
                  n === i.OAIMultiplayerConnectionFailureReason.RETRYABLE)
                  ? i.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED
                  : n,
              message: `The multiplayer authorization could not be loaded.`,
            });
          },
          y = (e) => {
            if (c && l)
              try {
                u?.send(e);
              } catch {
                _();
              }
          },
          b = () => {
            if (!c || p !== void 0 || d === void 0) return;
            let e = d;
            ((p = f.fetch(void 0)),
              Promise.resolve(p)
                .then((t) => {
                  var n;
                  if (c) {
                    if (
                      ((p = void 0),
                      t.endpoint !== e.endpoint ||
                        t.expiresAt <= e.expiresAt ||
                        t.affinity?.routeToken !== e.affinity?.routeToken ||
                        t.affinity?.podUid !== e.affinity?.podUid ||
                        t.affinity?.ownerGeneration !==
                          e.affinity?.ownerGeneration)
                    ) {
                      g({
                        kind: 2,
                        reason:
                          i.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED,
                        message: `The multiplayer authorization is no longer valid.`,
                      });
                      return;
                    }
                    ((n = a.onAdmission) == null || n.call(a, t),
                      y(
                        JSON.stringify({
                          type: `reauthorize`,
                          connection_grant: t.connectionGrant,
                        }),
                      ),
                      c && (d = t));
                  }
                })
                .catch((e) => v(e, !0)));
          },
          x = (e) => {
            if (!c) return;
            let n;
            try {
              n = JSON.parse(e);
            } catch {
              t.onMessage(e);
              return;
            }
            if (typeof n == `object` && n && !Array.isArray(n)) {
              let e = n.type;
              if (
                e === `reauthorize` ||
                (e === `heartbeat` && d?.affinity !== void 0)
              ) {
                if (Object.keys(n).length !== 1) {
                  g({
                    kind: 3,
                    reason:
                      i.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
                    message: `The multiplayer control message is invalid.`,
                  });
                  return;
                }
                if (e === `reauthorize`)
                  try {
                    b();
                  } catch (e) {
                    v(e, !0);
                  }
                return;
              }
            }
            t.onMessage(e);
          };
        return (
          Promise.resolve()
            .then(() =>
              n.__awaiter(this, void 0, void 0, function* () {
                var n;
                if (!c) return;
                ((f = new r.MultiplayerAdmissionClient(e.documentId, a)),
                  (p = f.fetch(s)));
                let i = yield p;
                if (
                  !c ||
                  ((p = void 0),
                  this.failures.get(e.documentId) === o &&
                    this.failures.delete(e.documentId),
                  (d = i),
                  (n = a.onAdmission) == null || n.call(a, i),
                  !c)
                )
                  return;
                let _ = [
                  `chatgpt-multiplayer`,
                  `multiplayer-grant.` + i.connectionGrant,
                ];
                i.affinity !== void 0 &&
                  _.push(`multiplayer-route.` + i.affinity.routeToken);
                let v = a.openSocket(i.endpoint, _, {
                  onOpen: () => {
                    c && ((l = !0), t.onOpen());
                  },
                  onMessage: x,
                  onFailure: g,
                  onClose: (e) => {
                    c && (e.code !== 4408 && h(), m(e), t.onClose(e));
                  },
                });
                c
                  ? (u = v)
                  : v.close({
                      code: 1e3,
                      reason: `multiplayer connection closed`,
                    });
              }),
            )
            .catch((e) => {
              d === void 0 ? v(e, !1) : _();
            }),
          { send: y, close: m }
        );
      }
    };
  }),
  Io = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/OpenBrowserMultiplayerSocket`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.openBrowserMultiplayerSocket = void 0));
    var n = cn(),
      r = ko();
    function i(e, t, i, a) {
      let o = new globalThis.WebSocket(e, Array.from(t)),
        s = !0;
      a !== void 0 && (o.binaryType = `arraybuffer`);
      let c = () => {
          ((s = !1),
            o.removeEventListener(`open`, d),
            o.removeEventListener(`message`, f),
            o.removeEventListener(`close`, p),
            o.removeEventListener(`error`, m));
        },
        l = (e, t) => {
          if (!s) return;
          c();
          let n = e === 1e3 || (e >= 3e3 && e <= 4999) ? e : 4e3;
          a?.close(r.MultiplayerDebugEventKind.SOCKET_CLOSE_REQUESTED, {
            code: n,
            reason: t,
          });
          try {
            o.close(n, t);
          } catch {}
        },
        u = (e) => {
          s && (l(4e3, `multiplayer connection failed`), i.onFailure(e));
        },
        d = () => {
          s &&
            (a?.socket(
              r.MultiplayerDebugEventKind.SOCKET_OPEN,
              o,
              void 0,
              void 0,
            ),
            o.protocol === t[0]
              ? i.onOpen()
              : u({
                  kind: 3,
                  reason:
                    n.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
                  message: `The multiplayer gateway selected an invalid protocol.`,
                }));
        },
        f = (e) => {
          s &&
            (a?.frame(r.MultiplayerDebugDirection.INCOMING, e.data),
            typeof e.data == `string`
              ? i.onMessage(e.data)
              : u({
                  kind: 3,
                  reason:
                    n.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE,
                  message: `The multiplayer gateway sent an unsupported message.`,
                }));
        },
        p = (e) => {
          s &&
            (a?.close(r.MultiplayerDebugEventKind.SOCKET_CLOSE, {
              code: e.code,
              reason: e.reason,
              wasClean: e.wasClean,
            }),
            c(),
            i.onClose({
              code: e.code,
              reason: `The multiplayer connection closed.`,
            }));
        },
        m = () => {
          (a?.record(r.MultiplayerDebugEventKind.SOCKET_ERROR, {}),
            u({
              kind: 1,
              reason: n.OAIMultiplayerConnectionFailureReason.RETRYABLE,
              message: `The multiplayer connection failed.`,
            }));
        };
      return (
        o.addEventListener(`open`, d),
        o.addEventListener(`message`, f),
        o.addEventListener(`close`, p),
        o.addEventListener(`error`, m),
        a?.socket(
          r.MultiplayerDebugEventKind.SOCKET_CREATED,
          o,
          e,
          Array.from(t),
        ),
        {
          send: (e) => {
            s && (a?.frame(r.MultiplayerDebugDirection.OUTGOING, e), o.send(e));
          },
          close: (e) => l(e.code, e.reason),
        }
      );
    }
    e.openBrowserMultiplayerSocket = i;
  }),
  Lo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/BrowserMultiplayerConnectionService`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserMultiplayerConnectionService = void 0));
    var n = No(),
      r = Fo(),
      i = Io(),
      a = Ao(),
      o = ko(),
      s = 0;
    e.BrowserMultiplayerConnectionService = class {
      constructor(e) {
        ((this.options = e),
          (this.service = new r.MultiplayerConnectionService()),
          (this.debugSequence = 0));
      }
      connect(e, t) {
        let r =
            this.options.onDebugEvent === void 0
              ? void 0
              : new a.BrowserMultiplayerDiagnostics(
                  e.documentId,
                  ++s,
                  () => ++this.debugSequence,
                  this.options.onDebugEvent,
                ),
          c = (0, n.browserAdmissionOptions)(this.options);
        return this.service.connect(
          e,
          {
            onOpen: () => t.onOpen(),
            onMessage: (e) => t.onMessage(e),
            onClose: (e) => t.onClose(e),
            onFailure: (e) => {
              (r?.record(o.MultiplayerDebugEventKind.CONNECTION_FAILURE, {
                failure: e,
              }),
                t.onFailure(e));
            },
          },
          Object.assign(Object.assign({}, c), {
            requestAdmission: (e) => (
              r?.record(o.MultiplayerDebugEventKind.ADMISSION_START, {}),
              c.requestAdmission(e)
            ),
            onAdmission: (e) => {
              var t, n;
              (r?.retainCredential(e.connectionGrant),
                e.affinity !== void 0 &&
                  r?.retainCredential(e.affinity.routeToken),
                r?.record(o.MultiplayerDebugEventKind.ADMISSION_SUCCESS, {}),
                (n = (t = this.options).onAdmission) == null ||
                  n.call(t, e.participant));
            },
            openSocket: (e, t, n) =>
              (0, i.openBrowserMultiplayerSocket)(e, t, n, r),
          }),
        );
      }
    };
  }),
  Ro = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/InitialWritingBlockUpdate`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.initialWritingBlockUpdate = void 0));
    function n() {
      return new Uint8Array([
        1, 2, 0, 0, 7, 1, 21, 119, 114, 105, 116, 105, 110, 103, 45, 98, 108,
        111, 99, 107, 45, 99, 111, 110, 116, 101, 110, 116, 3, 9, 112, 97, 114,
        97, 103, 114, 97, 112, 104, 7, 0, 0, 0, 6, 0,
      ]);
    }
    e.initialWritingBlockUpdate = n;
  }),
  zo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerFacepile`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerFacepile = e.MULTIPLAYER_FACEPILE_FLAGS = void 0));
    var n = Yt(),
      r = Xt().getValdiRuntime(),
      i = $t(),
      a = i.createJsonSerializer({
        kind: i.JsonSchemaKind.Object,
        name: `LibrarySharingState`,
        fields: [
          {
            name: `resource`,
            jsonName: `resource`,
            schema: {
              kind: i.JsonSchemaKind.Object,
              name: `LibraryResource`,
              fields: [
                {
                  name: `resourceType`,
                  jsonName: `resource_type`,
                  schema: { kind: i.JsonSchemaKind.String },
                  optional: !1,
                  resilient: !1,
                },
                {
                  name: `resourceId`,
                  jsonName: `resource_id`,
                  schema: { kind: i.JsonSchemaKind.String },
                  optional: !1,
                  resilient: !1,
                },
              ],
            },
            optional: !1,
            resilient: !1,
          },
          {
            name: `owner`,
            jsonName: `owner`,
            schema: {
              kind: i.JsonSchemaKind.Object,
              name: `LibraryPerson`,
              fields: [
                {
                  name: `principal`,
                  jsonName: `principal`,
                  schema: {
                    kind: i.JsonSchemaKind.Object,
                    name: `LibraryPrincipal`,
                    fields: [
                      {
                        name: `principalType`,
                        jsonName: `principal_type`,
                        schema: { kind: i.JsonSchemaKind.String },
                        optional: !1,
                        resilient: !1,
                      },
                      {
                        name: `principalId`,
                        jsonName: `principal_id`,
                        schema: { kind: i.JsonSchemaKind.String },
                        optional: !1,
                        resilient: !1,
                      },
                    ],
                  },
                  optional: !1,
                  resilient: !1,
                },
                {
                  name: `displayName`,
                  jsonName: `display_name`,
                  schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                  optional: !0,
                  resilient: !1,
                },
                {
                  name: `email`,
                  jsonName: `email`,
                  schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                  optional: !0,
                  resilient: !1,
                },
                {
                  name: `avatarUrl`,
                  jsonName: `avatar_url`,
                  schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                  optional: !0,
                  resilient: !1,
                },
              ],
            },
            optional: !1,
            resilient: !1,
          },
          {
            name: `viewer`,
            jsonName: `viewer`,
            schema: {
              kind: i.JsonSchemaKind.Object,
              name: `LibraryPerson`,
              fields: [
                {
                  name: `principal`,
                  jsonName: `principal`,
                  schema: {
                    kind: i.JsonSchemaKind.Object,
                    name: `LibraryPrincipal`,
                    fields: [
                      {
                        name: `principalType`,
                        jsonName: `principal_type`,
                        schema: { kind: i.JsonSchemaKind.String },
                        optional: !1,
                        resilient: !1,
                      },
                      {
                        name: `principalId`,
                        jsonName: `principal_id`,
                        schema: { kind: i.JsonSchemaKind.String },
                        optional: !1,
                        resilient: !1,
                      },
                    ],
                  },
                  optional: !1,
                  resilient: !1,
                },
                {
                  name: `displayName`,
                  jsonName: `display_name`,
                  schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                  optional: !0,
                  resilient: !1,
                },
                {
                  name: `email`,
                  jsonName: `email`,
                  schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                  optional: !0,
                  resilient: !1,
                },
                {
                  name: `avatarUrl`,
                  jsonName: `avatar_url`,
                  schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                  optional: !0,
                  resilient: !1,
                },
              ],
            },
            optional: !1,
            resilient: !1,
          },
        ],
      }),
      o = i.createJsonSerializer({
        kind: i.JsonSchemaKind.Object,
        name: `LibraryCollaborators`,
        fields: [
          {
            name: `resource`,
            jsonName: `resource`,
            schema: {
              kind: i.JsonSchemaKind.Object,
              name: `LibraryResource`,
              fields: [
                {
                  name: `resourceType`,
                  jsonName: `resource_type`,
                  schema: { kind: i.JsonSchemaKind.String },
                  optional: !1,
                  resilient: !1,
                },
                {
                  name: `resourceId`,
                  jsonName: `resource_id`,
                  schema: { kind: i.JsonSchemaKind.String },
                  optional: !1,
                  resilient: !1,
                },
              ],
            },
            optional: !1,
            resilient: !1,
          },
          {
            name: `owner`,
            jsonName: `owner`,
            schema: {
              kind: i.JsonSchemaKind.Object,
              name: `LibraryPrincipal`,
              fields: [
                {
                  name: `principalType`,
                  jsonName: `principal_type`,
                  schema: { kind: i.JsonSchemaKind.String },
                  optional: !1,
                  resilient: !1,
                },
                {
                  name: `principalId`,
                  jsonName: `principal_id`,
                  schema: { kind: i.JsonSchemaKind.String },
                  optional: !1,
                  resilient: !1,
                },
              ],
            },
            optional: !1,
            resilient: !1,
          },
          {
            name: `collaborators`,
            jsonName: `collaborators`,
            schema: {
              kind: i.JsonSchemaKind.Array,
              element: {
                kind: i.JsonSchemaKind.Object,
                name: `LibraryPerson`,
                fields: [
                  {
                    name: `principal`,
                    jsonName: `principal`,
                    schema: {
                      kind: i.JsonSchemaKind.Object,
                      name: `LibraryPrincipal`,
                      fields: [
                        {
                          name: `principalType`,
                          jsonName: `principal_type`,
                          schema: { kind: i.JsonSchemaKind.String },
                          optional: !1,
                          resilient: !1,
                        },
                        {
                          name: `principalId`,
                          jsonName: `principal_id`,
                          schema: { kind: i.JsonSchemaKind.String },
                          optional: !1,
                          resilient: !1,
                        },
                      ],
                    },
                    optional: !1,
                    resilient: !1,
                  },
                  {
                    name: `displayName`,
                    jsonName: `display_name`,
                    schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                    optional: !0,
                    resilient: !1,
                  },
                  {
                    name: `email`,
                    jsonName: `email`,
                    schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                    optional: !0,
                    resilient: !1,
                  },
                  {
                    name: `avatarUrl`,
                    jsonName: `avatar_url`,
                    schema: { kind: i.JsonSchemaKind.String, nullable: !0 },
                    optional: !0,
                    resilient: !1,
                  },
                ],
              },
            },
            optional: !1,
            resilient: !1,
          },
        ],
      });
    (an(),
      (e.MULTIPLAYER_FACEPILE_FLAGS = {
        showSharedWithRoster: !0,
        alwaysShowSelf: !0,
      }),
      (e.MultiplayerFacepile = class {
        constructor(e, t, n) {
          ((this.request = e),
            (this.onChange = t),
            (this.flags = n),
            (this.participants = []),
            (this.sharedPeople = []),
            (this.data = { collaborators: [], isLoading: !1 }),
            (this.requested = !1),
            (this.loaded = !1),
            (this.closed = !1),
            (this.generation = 0));
        }
        getData() {
          return (
            !this.closed &&
              !this.requested &&
              ((this.requested = !0),
              this.documentId !== void 0 && this.refresh()),
            this.data
          );
        }
        setDocumentId(e) {
          this.closed ||
            this.documentId === e ||
            (this.generation++,
            (this.documentId = e),
            (this.sharedPeople = []),
            (this.viewerId = void 0),
            (this.loaded = !1),
            this.publish(!1),
            this.requested && this.refresh());
        }
        setParticipants(e) {
          this.closed ||
            ((this.participants = e ?? []), this.publish(this.data.isLoading));
        }
        setPresence(e) {
          this.closed ||
            ((this.presence = e), this.publish(this.data.isLoading));
        }
        close() {
          this.closed ||
            ((this.closed = !0),
            this.generation++,
            (this.participants = []),
            (this.presence = void 0),
            (this.sharedPeople = []),
            (this.viewerId = void 0),
            this.publish(!1));
        }
        retryInitialLoad() {
          this.requested &&
            !this.loaded &&
            !this.data.isLoading &&
            this.refresh();
        }
        refresh() {
          return n.__awaiter(this, void 0, void 0, function* () {
            if (this.closed) return;
            this.requested = !0;
            let e = this.documentId;
            if (e === void 0 || e.startsWith(`draft_`)) return;
            let t = ++this.generation;
            if (
              (this.publish(!this.loaded), this.closed || t !== this.generation)
            )
              return;
            let n = `/backend-api/files/library/files/` + encodeURIComponent(e);
            try {
              let [r, i] = yield Promise.all([
                this.request(n + `/sharing-state?include_profile_photos=true`),
                this.request(n + `/collaborators?include_profile_photos=true`),
              ]);
              if (this.closed || t !== this.generation) return;
              let s = a.decode(r),
                c = o.decode(i),
                l = this.participants.find((e) => e.isSelf);
              if (
                s.resource.resourceType !== `library_file` ||
                s.resource.resourceId !== e ||
                c.resource.resourceType !== `library_file` ||
                c.resource.resourceId !== e ||
                s.owner.principal.principalType !== `user` ||
                !s.owner.principal.principalId ||
                s.viewer.principal.principalType !== `user` ||
                !s.viewer.principal.principalId ||
                c.owner.principalType !== `user` ||
                c.owner.principalId !== s.owner.principal.principalId ||
                (l !== void 0 && s.viewer.principal.principalId !== l.userId)
              )
                throw Error(
                  `Library facepile response does not match the document and viewer`,
                );
              ((this.sharedPeople = [
                s.viewer,
                s.owner,
                ...c.collaborators,
              ].filter(
                (e) =>
                  e.principal.principalType === `user` &&
                  e.principal.principalId.length > 0,
              )),
                (this.viewerId = s.viewer.principal.principalId),
                (this.loaded = !0));
            } catch (e) {
              if (this.closed || t !== this.generation) return;
              (typeof e == `object` &&
                e &&
                `statusCode` in e &&
                (e.statusCode === 403 || e.statusCode === 404) &&
                ((this.sharedPeople = []), (this.viewerId = void 0)),
                r.isLoggingEnabled &&
                  console.warn(`Could not refresh the Library facepile`, e));
            }
            this.closed || t !== this.generation || this.publish(!1);
          });
        }
        publish(e) {
          let t = new Map(
              this.sharedPeople.map((e) => [e.principal.principalId, e]),
            ),
            n = new Map(this.participants.map((e) => [e.userId, e])),
            r =
              this.participants.find((e) => e.isSelf)?.userId ?? this.viewerId,
            i =
              r !== void 0 &&
              this.presence?.clients.some(
                (e) =>
                  e.clientId.value !== this.presence?.localClientId.value &&
                  e.state.user?.userId === r,
              ) === !0,
            a = this.flags.alwaysShowSelf || i,
            o = new Set(
              this.participants
                .filter((e) => (e.isSelf ? a : !e.isIdle))
                .map((e) => e.userId),
            );
          r !== void 0 && i && o.add(r);
          let s = new Set(o);
          if (this.flags.showSharedWithRoster) for (let e of t.keys()) s.add(e);
          r !== void 0 && (a ? s.add(r) : s.delete(r));
          let c = new Map();
          for (let e of this.presence?.clients ?? []) {
            let t = e.clientId.value === this.presence?.localClientId.value;
            if (t && !this.flags.alwaysShowSelf) continue;
            let n = t ? r : e.state.user?.userId;
            n !== void 0 &&
              e.state.user !== void 0 &&
              c.set(n, e.state.user.color);
          }
          let l = Array.from(s, (e) => {
            let r = n.get(e),
              i = t.get(e),
              a = o.has(e);
            return {
              userId: e,
              displayName: r?.displayName || i?.displayName || i?.email || ``,
              profilePictureUrl: r?.profilePictureUrl ?? i?.avatarUrl ?? void 0,
              isSelf: r?.isSelf === !0 || e === this.viewerId,
              isActive: a,
              color: a ? c.get(e) : void 0,
            };
          });
          (this.data.isLoading === e &&
            l.length === this.data.collaborators.length &&
            l.every((e, t) => {
              let n = this.data.collaborators[t];
              return (
                n !== void 0 &&
                e.userId === n.userId &&
                e.displayName === n.displayName &&
                e.profilePictureUrl === n.profilePictureUrl &&
                e.isSelf === n.isSelf &&
                e.isActive === n.isActive &&
                e.color === n.color
              );
            })) ||
            ((this.data = { collaborators: l, isLoading: e }),
            this.onChange(this.data));
        }
      }));
  }),
  Bo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerProtocol`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.encodeMultiplayerClientMessage =
        e.parseMultiplayerServerMessage =
        e.MultiplayerProtocolError =
        e.MultiplayerCheckpointErrorCode =
        e.MultiplayerDocumentAccess =
        e.MultiplayerMessageType =
          void 0));
    var n;
    (function (e) {
      ((e.DOCUMENT_OPEN = `document_open`),
        (e.DOCUMENT_INITIALIZE = `document_initialize`),
        (e.DOCUMENT_SYNC = `document_sync`),
        (e.DOCUMENT_UPDATE = `document_update`),
        (e.DOCUMENT_UPDATE_ACK = `document_update_ack`),
        (e.DOCUMENT_CHECKPOINT = `document_checkpoint`),
        (e.DOCUMENT_CHECKPOINT_ACK = `document_checkpoint_ack`),
        (e.DOCUMENT_CHECKPOINT_ERROR = `document_checkpoint_error`),
        (e.DOCUMENT_ERROR = `document_error`),
        (e.DOCUMENT_UNAVAILABLE = `document_unavailable`),
        (e.AWARENESS = `awareness`),
        (e.AWARENESS_REMOVE = `awareness_remove`),
        (e.PRESENCE = `presence`),
        (e.ACTIVITY = `activity`),
        (e.REAUTHORIZE = `reauthorize`));
    })(n || (e.MultiplayerMessageType = n = {}));
    var r;
    (function (e) {
      ((e.VIEW = `view`), (e.EDIT = `edit`));
    })(r || (e.MultiplayerDocumentAccess = r = {}));
    var i;
    (function (e) {
      ((e.UNAVAILABLE = `unavailable`),
        (e.CHECKPOINT_INCOMPLETE = `checkpoint_incomplete`));
    })(i || (e.MultiplayerCheckpointErrorCode = i = {}));
    var a = class extends Error {
      constructor(e) {
        (super(e), (this.name = `MultiplayerProtocolError`));
      }
    };
    e.MultiplayerProtocolError = a;
    function o(e) {
      let t;
      try {
        t = JSON.parse(e);
      } catch (e) {
        throw new a(
          `Invalid multiplayer message JSON: ${e instanceof Error ? e.message : String(e)}`,
        );
      }
      if (!v(t) || typeof t.type != `string`)
        throw new a(
          `Invalid multiplayer message envelope: expected an object with a string type.`,
        );
      switch (t.type) {
        case n.DOCUMENT_SYNC:
          return c(t);
        case n.DOCUMENT_UPDATE:
          return Object.assign(
            {
              type: n.DOCUMENT_UPDATE,
              update: g(t.update, `document update`, `update`),
            },
            t.client_id === void 0
              ? {}
              : { client_id: _(t.client_id, `document update`) },
          );
        case n.DOCUMENT_UPDATE_ACK:
          return {
            type: n.DOCUMENT_UPDATE_ACK,
            snapshot: g(t.snapshot, `document acknowledgment`, `snapshot`),
          };
        case n.DOCUMENT_CHECKPOINT_ACK:
          return {
            type: n.DOCUMENT_CHECKPOINT_ACK,
            request_id: l(t.request_id),
            snapshot: g(t.snapshot, `checkpoint`, `snapshot`),
          };
        case n.DOCUMENT_CHECKPOINT_ERROR:
          return {
            type: n.DOCUMENT_CHECKPOINT_ERROR,
            request_id: l(t.request_id),
            code: u(t.code),
          };
        case n.DOCUMENT_ERROR:
          return d(t);
        case n.DOCUMENT_UNAVAILABLE:
          return {
            type: n.DOCUMENT_UNAVAILABLE,
            message: g(t.message, `unavailable document`, `message`),
          };
        case n.AWARENESS:
          return f(t);
        case n.AWARENESS_REMOVE:
          return {
            type: n.AWARENESS_REMOVE,
            client_id: _(t.client_id, `awareness removal`),
          };
        case n.PRESENCE:
          return p(t);
        case n.REAUTHORIZE:
          return;
        case n.DOCUMENT_OPEN:
        case n.DOCUMENT_INITIALIZE:
        case n.DOCUMENT_CHECKPOINT:
        case n.ACTIVITY:
          throw new a(
            `Unexpected multiplayer server message type "${t.type}".`,
          );
        default:
          return;
      }
    }
    e.parseMultiplayerServerMessage = o;
    function s(e) {
      let t;
      switch (e.type) {
        case n.DOCUMENT_OPEN:
          t = {
            type: n.DOCUMENT_OPEN,
            state_vector: g(e.state_vector, `document open`, `state_vector`),
          };
          break;
        case n.DOCUMENT_INITIALIZE:
          t = {
            type: n.DOCUMENT_INITIALIZE,
            update: g(e.update, `document initialization`, `update`),
          };
          break;
        case n.DOCUMENT_UPDATE:
          t = {
            type: n.DOCUMENT_UPDATE,
            update: g(e.update, `document update`, `update`),
          };
          break;
        case n.DOCUMENT_CHECKPOINT:
          t = { type: n.DOCUMENT_CHECKPOINT, request_id: l(e.request_id) };
          break;
        case n.AWARENESS:
          t = {
            type: n.AWARENESS,
            client_id: _(e.client_id, `awareness update`),
            update: g(e.update, `awareness update`, `update`),
          };
          break;
        case n.ACTIVITY:
          t = { type: n.ACTIVITY };
          break;
        default: {
          let t = e.type;
          throw new a(
            `Unsupported multiplayer client message type "${String(t)}".`,
          );
        }
      }
      return JSON.stringify(t);
    }
    e.encodeMultiplayerClientMessage = s;
    function c(e) {
      if (typeof e.initialized != `boolean`)
        throw new a(
          `Invalid multiplayer document snapshot: initialized must be a boolean.`,
        );
      let t = h(e.access);
      return e.initialized
        ? {
            type: n.DOCUMENT_SYNC,
            initialized: !0,
            access: t,
            update: g(e.update, `document snapshot`, `update`),
            state_vector: g(
              e.state_vector,
              `document snapshot`,
              `state_vector`,
            ),
          }
        : { type: n.DOCUMENT_SYNC, initialized: !1, access: t };
    }
    function l(e) {
      let t = g(e, `checkpoint`, `request_id`);
      if (!t)
        throw new a(
          `Invalid multiplayer checkpoint: request_id must not be empty.`,
        );
      if (t.length > 128)
        throw new a(`Invalid multiplayer checkpoint: request_id is too long.`);
      return t;
    }
    function u(e) {
      if (e !== i.UNAVAILABLE && e !== i.CHECKPOINT_INCOMPLETE)
        throw new a(`Invalid multiplayer checkpoint error code.`);
      return e;
    }
    function d(e) {
      let t = g(e.message, `document error`, `message`);
      if (e.reason === void 0 && e.retryable === void 0)
        return { type: n.DOCUMENT_ERROR, message: t };
      if (typeof e.reason != `string` || typeof e.retryable != `boolean`)
        throw new a(
          `Invalid multiplayer document error: reason and retryable must be supplied together as a string and boolean.`,
        );
      return {
        type: n.DOCUMENT_ERROR,
        message: t,
        reason: e.reason,
        retryable: e.retryable,
      };
    }
    function f(e) {
      return {
        type: n.AWARENESS,
        client_id: _(e.client_id, `awareness update`),
        update: g(e.update, `awareness update`, `update`),
      };
    }
    function p(e) {
      if (!Array.isArray(e.participants))
        throw new a(
          `Invalid multiplayer presence: participants must be an array.`,
        );
      return {
        type: n.PRESENCE,
        participants: e.participants.map((e, t) => m(e, t)),
      };
    }
    function m(e, t) {
      if (!v(e))
        throw new a(
          `Invalid multiplayer presence participant ${t}: expected an object.`,
        );
      let n = `presence participant ${t}`,
        r = e.profile_picture_url;
      if (r !== null && typeof r != `string`)
        throw new a(
          `Invalid multiplayer ${n}: profile_picture_url must be a string or null.`,
        );
      let i = e.last_activity_at;
      if (typeof i != `number` || !Number.isSafeInteger(i) || i < 0)
        throw new a(
          `Invalid multiplayer ${n}: last_activity_at must be a non-negative safe integer.`,
        );
      return {
        user_id: g(e.user_id, n, `user_id`),
        display_name: g(e.display_name, n, `display_name`),
        profile_picture_url: r,
        last_activity_at: i,
      };
    }
    function h(e) {
      if (e !== r.VIEW && e !== r.EDIT)
        throw new a(
          `Invalid multiplayer document snapshot: access must be "view" or "edit".`,
        );
      return e;
    }
    function g(e, t, n) {
      if (typeof e != `string`)
        throw new a(`Invalid multiplayer ${t}: ${n} must be a string.`);
      return e;
    }
    function _(e, t) {
      if (typeof e != `number` || !Number.isSafeInteger(e) || e < 0)
        throw new a(
          `Invalid multiplayer ${t}: client_id must be a non-negative safe integer.`,
        );
      return e;
    }
    function v(e) {
      return typeof e == `object` && !!e && !Array.isArray(e);
    }
  }),
  Vo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerDocumentSession`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerDocumentSession =
        e.MultiplayerDocumentSessionState =
        e.MultiplayerDocumentFailureReason =
        e.MultiplayerDocumentFailureKind =
          void 0));
    var n = Yt(),
      r = Xt().getValdiRuntime(),
      i = Qt(),
      a = cn(),
      o = nn(),
      s = rn(),
      c = Jt(),
      l = Zt(),
      u = Bo(),
      d;
    (function (e) {
      ((e[(e.CONNECTION = 0)] = `CONNECTION`),
        (e[(e.PROTOCOL = 1)] = `PROTOCOL`),
        (e[(e.DOCUMENT_UNAVAILABLE = 2)] = `DOCUMENT_UNAVAILABLE`),
        (e[(e.EDITOR = 3)] = `EDITOR`),
        (e[(e.PERSISTENCE = 4)] = `PERSISTENCE`));
    })(d || (e.MultiplayerDocumentFailureKind = d = {}));
    var f;
    (function (e) {
      ((e.UNKNOWN = `unknown`),
        (e.NETWORK = `network`),
        (e.SYNCHRONIZATION_TIMEOUT = `synchronization_timeout`),
        (e.GRANT_EXPIRED = `grant_expired`),
        (e.ACCESS_DENIED = `access_denied`),
        (e.INVALID_RESPONSE = `invalid_response`),
        (e.HOST_REJECTED = `host_rejected`),
        (e.DOCUMENT_UNAVAILABLE = `document_unavailable`),
        (e.UPDATE_REJECTED = `update_rejected`),
        (e.SERVER_PERSISTENCE = `server_persistence`),
        (e.CHECKPOINT = `checkpoint`),
        (e.LOCAL_PERSISTENCE = `local_persistence`),
        (e.EDITOR = `editor`));
    })(f || (e.MultiplayerDocumentFailureReason = f = {}));
    var p = 3e4,
      m = 3e4,
      h = 3e4,
      g = 15e3,
      _ = 1e3,
      v = 1011,
      y = 4400,
      b;
    (function (e) {
      ((e[(e.IDLE = 0)] = `IDLE`),
        (e[(e.CONNECTING = 1)] = `CONNECTING`),
        (e[(e.SYNCHRONIZING = 2)] = `SYNCHRONIZING`),
        (e[(e.READY = 3)] = `READY`),
        (e[(e.SYNCHRONIZED = 3)] = `SYNCHRONIZED`),
        (e[(e.FAILED = 4)] = `FAILED`),
        (e[(e.CLOSED = 5)] = `CLOSED`),
        (e[(e.FAILED_RETRYABLE = 6)] = `FAILED_RETRYABLE`),
        (e[(e.FAILED_NON_RETRYABLE = 7)] = `FAILED_NON_RETRYABLE`));
    })(b || (e.MultiplayerDocumentSessionState = b = {}));
    function x(e) {
      return { yjs: { encoding: s.YjsUpdateEncoding.V1, bytes: e } };
    }
    function S(e, t) {
      try {
        return c.Base64.toByteArray(e);
      } catch (e) {
        throw (
          r.isLoggingEnabled &&
            console.warn(`Invalid multiplayer ${t} encoding`, e),
          new u.MultiplayerProtocolError(`Invalid multiplayer ${t} encoding`)
        );
      }
    }
    function C(e) {
      return e instanceof Error ? e.message : `Multiplayer session failed`;
    }
    function ee(e, t) {
      if ((0, l.isVersionAtLeast)(87) && t !== void 0)
        switch (t.reason) {
          case a.OAIMultiplayerConnectionFailureReason.RETRYABLE:
            return { retryable: !0, reason: f.NETWORK };
          case a.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED:
            return { retryable: !0, reason: f.GRANT_EXPIRED };
          case a.OAIMultiplayerConnectionFailureReason.ADMISSION_DENIED:
            return { retryable: !1, reason: f.ACCESS_DENIED };
          case a.OAIMultiplayerConnectionFailureReason.INVALID_RESPONSE:
            return { retryable: !1, reason: f.INVALID_RESPONSE };
          case a.OAIMultiplayerConnectionFailureReason.HOST_REJECTED:
            return { retryable: !1, reason: f.HOST_REJECTED };
        }
      switch (e) {
        case d.CONNECTION:
          switch (t?.kind) {
            case 1:
              return { retryable: !0, reason: f.NETWORK };
            case 0:
              return { retryable: !0, reason: f.UNKNOWN };
            case 2:
              return { retryable: !0, reason: f.GRANT_EXPIRED };
            case 3:
              return { retryable: !1, reason: f.HOST_REJECTED };
            default:
              return { retryable: !1, reason: f.UNKNOWN };
          }
        case d.PROTOCOL:
          return { retryable: !1, reason: f.INVALID_RESPONSE };
        case d.DOCUMENT_UNAVAILABLE:
          return { retryable: !1, reason: f.DOCUMENT_UNAVAILABLE };
        case d.PERSISTENCE:
          return { retryable: !1, reason: f.LOCAL_PERSISTENCE };
        case d.EDITOR:
          return { retryable: !1, reason: f.EDITOR };
      }
    }
    function te(e) {
      if (
        e.type !== u.MultiplayerMessageType.DOCUMENT_ERROR ||
        e.reason === void 0
      )
        return { retryable: !1, reason: f.DOCUMENT_UNAVAILABLE };
      let t;
      switch (e.reason) {
        case `persistence_failed`:
          t = f.SERVER_PERSISTENCE;
          break;
        case `invalid_update`:
          t = f.UPDATE_REJECTED;
          break;
        case `checkpoint_failed`:
          t = f.CHECKPOINT;
          break;
        default:
          t = f.UNKNOWN;
      }
      return { retryable: e.retryable === !0, reason: t };
    }
    e.MultiplayerDocumentSession = class {
      constructor(e) {
        if (
          ((this.currentState = b.IDLE),
          (this.currentParticipants = []),
          (this.pendingWork = Promise.resolve()),
          (this.initializingDocument = !1),
          (this.initialMessages = []),
          (this.acceptedWork = new Set()),
          (this.documentSyncSequence = 0),
          (this.outboundUpdates = []),
          (this.pendingRemoteUpdates = 0),
          (this.pendingAcknowledgments = 0),
          (this.acknowledgmentExpired = !1),
          (this.lastPublishedCanEdit = !1),
          (this.generation = 0),
          (this.closed = !1),
          (this.checkpointRequestSequence = 0),
          (this.pendingCheckpoints = new Map()),
          (this.documentId = e.serverDocumentId ?? e.documentId),
          (this.allowInitialization = e.allowInitialization !== !1),
          (this.engine = e.engine),
          (this.updateCodec = e.codec),
          (0, l.isVersionAtLeast)(77) &&
            ((this.documentPersistence = e.engine.persistence),
            this.documentPersistence !== void 0 &&
              this.documentPersistence.documentId !== e.documentId))
        )
          throw Error(`The saved editor belongs to a different document`);
        ((this.connectionService = e.connectionService),
          (this.clock = e.clock ?? {
            schedule: (e, t) => {
              let n = setTimeout(e, t);
              return () => clearTimeout(n);
            },
          }),
          (this.onStateChange = e.onStateChange),
          (this.onParticipantsChange = e.onParticipantsChange),
          (this.onAuthoritativeSnapshot = e.onAuthoritativeSnapshot),
          (this.onInitializeDocument = e.onInitializeDocument),
          (this.onInitialDocumentReady = e.onInitialDocumentReady),
          (this.resolveCodec = e.resolveCodec),
          (this.onRemotePresenceActivity = e.onRemotePresenceActivity),
          (this.onRemoteDocumentEdit = e.onRemoteDocumentEdit),
          (this.onConnectionClose = e.onConnectionClose),
          (this.onConnectionFailure = e.onConnectionFailure));
      }
      get state() {
        return this.currentState;
      }
      get access() {
        return this.currentAccess;
      }
      get error() {
        return this.currentError;
      }
      get participants() {
        return this.currentParticipants;
      }
      connect() {
        if (this.closed || this.connection !== void 0) return;
        if (!(0, l.isVersionAtLeast)(110)) {
          this.fail(
            `This app version does not support acknowledged synchronization.`,
            void 0,
            d.EDITOR,
            void 0,
          );
          return;
        }
        let e = ++this.generation;
        if (
          (this.clearConnectionWork(),
          (this.adoptedSyncSequence = void 0),
          (this.currentFailure = void 0),
          this.setState(b.CONNECTING, void 0, void 0),
          !this.isCurrent(e))
        )
          return;
        let t = this.createConnectionListener(e);
        this.onInitializeDocument !== void 0 &&
          this.documentPersistence === void 0 &&
          (this.cancelInitialTimeout = this.clock.schedule(() => {
            this.isCurrent(e) &&
              this.fail(
                `The first document snapshot timed out`,
                { code: _, reason: `initial document snapshot timed out` },
                d.CONNECTION,
                void 0,
                { retryable: !0, reason: f.SYNCHRONIZATION_TIMEOUT },
              );
          }, h));
        try {
          let n = this.connectionService.connect(
            { documentId: this.documentId },
            t,
          );
          if (!this.isCurrent(e)) {
            n.close({ code: _, reason: `multiplayer session released` });
            return;
          }
          this.connection = n;
        } catch (e) {
          (r.isLoggingEnabled &&
            console.warn(`Multiplayer connection could not be created`, e),
            this.fail(C(e), void 0, d.CONNECTION, {
              kind: 3,
              message: `The host rejected multiplayer admission`,
            }));
        }
      }
      handleEditorEvent(e) {
        if (
          (0, l.isVersionAtLeast)(77) &&
          !this.closed &&
          this.documentPersistence !== void 0 &&
          e.kind === s.EditorEventKind.PERSISTENCE &&
          e.persistence !== void 0
        ) {
          ((this.currentPersistence = e.persistence),
            this.publishState(),
            e.persistence.error !== void 0 &&
              this.connection !== void 0 &&
              this.fail(
                e.persistence.error.message,
                { code: v, reason: `document recovery failed` },
                d.PERSISTENCE,
                void 0,
              ));
          return;
        }
        if (
          this.closed ||
          this.connection === void 0 ||
          !(0, l.isVersionAtLeast)(110)
        )
          return;
        let t = this.generation,
          r =
            e.change?.synchronization ??
            e.synchronization ??
            e.snapshot?.synchronization;
        r !== void 0 &&
          (this.acceptSynchronizationState(r),
          this.enqueue(() => this.updateSynchronizationState()));
        let i =
          e.kind === s.EditorEventKind.CHANGE &&
          e.change?.origin !== s.EditorChangeOrigin.REMOTE &&
          e.change?.update !== void 0
            ? new Uint8Array(e.change.update.yjs.bytes)
            : void 0;
        if (i !== void 0) {
          if (r === void 0) {
            this.fail(
              `The editor did not report its synchronization state.`,
              { code: v, reason: `missing editor state` },
              d.EDITOR,
              void 0,
            );
            return;
          }
          if (
            (this.outboundUpdates.push({ bytes: i, sequence: r.sequence }),
            this.currentAccess === u.MultiplayerDocumentAccess.VIEW)
          ) {
            this.failPendingView();
            return;
          }
          this.currentState === b.SYNCHRONIZED &&
            this.hasUnacknowledgedUpdates() &&
            this.setState(b.SYNCHRONIZING, this.currentAccess, void 0);
        }
        this.isCurrent(t) &&
          this.enqueue(() =>
            n.__awaiter(this, void 0, void 0, function* () {
              if (e.kind === s.EditorEventKind.FAILED) {
                this.fail(
                  e.error?.message ?? `Collaborative editor failed`,
                  { code: v, reason: `collaborative editor failed` },
                  d.EDITOR,
                  void 0,
                );
                return;
              }
              if (i !== void 0) {
                let e = this.documentSyncSequence;
                (yield this.sendQueuedUpdates(t, e),
                  yield this.refreshLocalPresence(t, e));
                return;
              }
              if (
                this.hasAdoptedSnapshot() &&
                e.kind === s.EditorEventKind.PRESENCE_CHANGE
              ) {
                let t = e.presence?.update;
                t !== void 0 && this.sendLocalPresence(t);
              }
            }),
          );
      }
      reportActivity() {
        if (
          this.closed ||
          this.connection === void 0 ||
          !this.hasAdoptedSnapshot()
        )
          return;
        let e = Date.now();
        if (
          this.lastActivitySentAt !== void 0 &&
          e - this.lastActivitySentAt < p
        )
          return;
        this.lastActivitySentAt = e;
        let t = this.documentSyncSequence;
        this.enqueue(() => {
          t === this.documentSyncSequence &&
            this.hasAdoptedSnapshot() &&
            this.send({ type: u.MultiplayerMessageType.ACTIVITY });
        });
      }
      requestCheckpointAsync() {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (!this.hasAdoptedSnapshot())
            throw Error(
              `The multiplayer document must be connected before checkpointing.`,
            );
          let e = String(++this.checkpointRequestSequence),
            t = setTimeout(() => {
              var t;
              (t = this.pendingCheckpoints.get(e)) == null ||
                t.reject(Error(`The multiplayer checkpoint timed out.`));
            }, m);
          try {
            yield new Promise((t, n) => {
              let r = { wanted: void 0, resolve: t, reject: n };
              (this.pendingCheckpoints.set(e, r),
                this.engine
                  .encodeFullState()
                  .then((t) => {
                    let i = new Uint8Array(t.yjs.bytes);
                    this.enqueue(() => {
                      if (this.pendingCheckpoints.has(e)) {
                        if (!this.hasAdoptedSnapshot()) {
                          n(
                            Error(
                              `The multiplayer document is no longer ready to checkpoint.`,
                            ),
                          );
                          return;
                        }
                        ((r.wanted = i),
                          this.send({
                            type: u.MultiplayerMessageType.DOCUMENT_CHECKPOINT,
                            request_id: e,
                          }));
                      }
                    });
                  })
                  .catch(n));
            });
          } finally {
            (clearTimeout(t), this.pendingCheckpoints.delete(e));
          }
        });
      }
      rejectCheckpoints(e) {
        for (let t of this.pendingCheckpoints.values()) t.reject(Error(e));
        this.pendingCheckpoints.clear();
      }
      codec() {
        if (
          ((this.updateCodec ??= this.resolveCodec?.call(this)),
          this.updateCodec == null)
        )
          throw Error(`The editor is not ready to validate a checkpoint`);
        return this.updateCodec;
      }
      close() {
        var e;
        if (this.closed) return;
        ((this.closed = !0),
          ++this.generation,
          this.rejectCheckpoints(
            `The multiplayer session closed before the checkpoint completed.`,
          ),
          this.clearConnectionWork(),
          (e = this.cancelInitialTimeout) == null || e.call(this),
          (this.cancelInitialTimeout = void 0),
          (this.adoptedSyncSequence = void 0),
          (this.pendingWork = Promise.resolve()),
          (this.initializingDocument = !1),
          (this.initialMessages.length = 0),
          this.disconnectPersistence());
        let t = this.connection;
        ((this.connection = void 0),
          (this.lastActivitySentAt = void 0),
          this.clearParticipants(),
          this.setState(b.CLOSED, void 0, void 0),
          t !== void 0 &&
            this.closeConnection(t, {
              code: _,
              reason: `multiplayer session released`,
            }));
      }
      drain() {
        return n.__awaiter(this, void 0, void 0, function* () {
          for (yield this.pendingWork; this.acceptedWork.size !== 0; )
            yield Promise.all(Array.from(this.acceptedWork));
        });
      }
      createConnectionListener(e) {
        return {
          onOpen: () => {
            if (this.isCurrent(e)) {
              try {
                this.setState(b.SYNCHRONIZING, void 0, void 0);
              } catch (t) {
                this.isCurrent(e) && this.rejectEvent(t);
                return;
              }
              this.isCurrent(e) &&
                this.enqueue(() =>
                  n.__awaiter(this, void 0, void 0, function* () {
                    if (
                      (0, l.isVersionAtLeast)(77) &&
                      this.documentPersistence !== void 0 &&
                      (yield this.awaitPersistence(
                        this.documentPersistence.flush(!1),
                        e,
                        void 0,
                      ),
                      !this.isCurrent(e) ||
                        (yield this.awaitPersistence(
                          this.documentPersistence.refresh(),
                          e,
                          void 0,
                        ),
                        !this.isCurrent(e)) ||
                        ((this.currentPersistence =
                          yield this.documentPersistence.state()),
                        !this.isCurrent(e)))
                    )
                      return;
                    let t =
                      this.onInitializeDocument !== void 0 &&
                      this.documentPersistence === void 0
                        ? { bytes: new Uint8Array([0]) }
                        : yield this.engine.syncState();
                    ((0, l.isVersionAtLeast)(77) &&
                      this.documentPersistence !== void 0 &&
                      (yield this.awaitPersistence(
                        this.documentPersistence.flush(!1),
                        e,
                        void 0,
                      )),
                      this.isCurrent(e) &&
                        this.send({
                          type: u.MultiplayerMessageType.DOCUMENT_OPEN,
                          state_vector: c.Base64.fromByteArray(t.bytes),
                        }));
                  }),
                );
            }
          },
          onMessage: (t) => {
            if (this.isCurrent(e))
              try {
                let n = (0, u.parseMultiplayerServerMessage)(t);
                if (n === void 0) return;
                if (
                  n.type === u.MultiplayerMessageType.DOCUMENT_ERROR ||
                  n.type === u.MultiplayerMessageType.DOCUMENT_UNAVAILABLE
                ) {
                  this.failServerDocument(n);
                  return;
                }
                this.initializingDocument ||
                (this.onInitializeDocument !== void 0 &&
                  this.documentPersistence === void 0 &&
                  n.type !== u.MultiplayerMessageType.DOCUMENT_SYNC)
                  ? this.initialMessages.push(n)
                  : this.receiveMessage(n, e);
              } catch (e) {
                this.rejectEvent(e);
              }
          },
          onClose: (t) => {
            var n;
            this.isCurrent(e) &&
              ((n = this.onConnectionClose) == null || n.call(this, t),
              this.fail(
                t.reason || `Multiplayer connection closed (${t.code})`,
                void 0,
                d.CONNECTION,
                {
                  kind: t.code === 4401 ? 2 : t.code === 4400 ? 3 : 1,
                  message: t.reason,
                },
              ));
          },
          onFailure: (t) => {
            var n;
            this.isCurrent(e) &&
              ((n = this.onConnectionFailure) == null || n.call(this, t),
              this.fail(
                t.message || `Multiplayer connection failed`,
                void 0,
                d.CONNECTION,
                t,
              ));
          },
        };
      }
      receiveMessage(e, t) {
        if (e.type === u.MultiplayerMessageType.DOCUMENT_UPDATE_ACK) {
          this.receiveUpdateAcknowledgment(e, t);
          return;
        }
        if (e.type === u.MultiplayerMessageType.DOCUMENT_SYNC) {
          if (
            (0, l.isVersionAtLeast)(77) &&
            this.documentPersistence !== void 0
          ) {
            this.receivePersistentSync(e, t);
            return;
          }
          if (this.onInitializeDocument !== void 0) {
            this.initializeDocument(e, t);
            return;
          }
          let n = this.beginSynchronization(t);
          if (
            n === void 0 ||
            (this.setState(b.SYNCHRONIZING, e.access, void 0),
            !this.isCurrent(t))
          )
            return;
          this.enqueue(() => this.synchronize(e, t, n));
          return;
        }
        if (e.type === u.MultiplayerMessageType.DOCUMENT_UPDATE) {
          this.receiveDocumentUpdate(e, t);
          return;
        }
        this.enqueue(() => this.handleServerMessage(e, t));
      }
      initializeDocument(e, t) {
        var r;
        if (
          ((r = this.cancelInitialTimeout) == null || r.call(this),
          (this.cancelInitialTimeout = void 0),
          !e.initialized)
        ) {
          this.fail(
            `The saved document has not been initialized by its owner`,
            { code: _, reason: `multiplayer document unavailable` },
            d.DOCUMENT_UNAVAILABLE,
            void 0,
          );
          return;
        }
        let i = x(S(e.update, `document snapshot`));
        ((this.initializingDocument = !0),
          this.setState(b.SYNCHRONIZING, e.access, void 0),
          this.isCurrent(t) &&
            this.enqueue(() =>
              n.__awaiter(this, void 0, void 0, function* () {
                try {
                  if (
                    (yield this.onInitializeDocument?.call(this, i, e.access),
                    !this.isCurrent(t))
                  )
                    return;
                  if (
                    ((this.documentPersistence = this.engine.persistence),
                    (this.updateCodec ??= this.resolveCodec?.call(this)),
                    this.documentPersistence === void 0)
                  )
                    throw Error(
                      `The downloaded editor has no persistent document`,
                    );
                } catch (e) {
                  this.isCurrent(t) &&
                    this.fail(
                      C(e),
                      { code: v, reason: `document recovery failed` },
                      d.PERSISTENCE,
                      void 0,
                    );
                  return;
                }
                this.receivePersistentSync(e, t);
              }),
            ));
      }
      finishInitialDocument(e) {
        for (; this.isCurrent(e) && this.initialMessages.length !== 0; ) {
          let t = this.initialMessages.splice(0);
          for (let n of t) {
            if (!this.isCurrent(e)) break;
            this.receiveMessage(n, e);
          }
        }
        ((this.initializingDocument = !1),
          this.isCurrent(e) &&
            this.enqueue(() =>
              n.__awaiter(this, void 0, void 0, function* () {
                var t;
                (yield Promise.all(Array.from(this.acceptedWork)),
                  this.isCurrent(e) &&
                    ((t = this.onInitialDocumentReady) == null ||
                      t.call(this)));
              }),
            ));
      }
      receiveDocumentUpdate(e, t) {
        if (!this.acceptsRemoteEditorUpdates())
          throw new u.MultiplayerProtocolError(
            `Document update arrived before the document session opened`,
          );
        let r = x(S(e.update, `document update`));
        ++this.pendingRemoteUpdates;
        let i = this.currentState === b.SYNCHRONIZED;
        this.currentState = b.SYNCHRONIZING;
        let a =
          (0, l.isVersionAtLeast)(77) && this.documentPersistence !== void 0
            ? this.trackAccepted(this.engine.applyRemoteUpdate(r))
            : void 0;
        this.isCurrent(t) &&
          (i && this.publishState(),
          this.enqueue(() =>
            n.__awaiter(this, void 0, void 0, function* () {
              var n;
              let i = yield a ?? this.engine.applyRemoteUpdate(r);
              if (this.isCurrent(t)) {
                if (i.status === s.EditorResultStatus.REJECTED)
                  throw new u.MultiplayerProtocolError(
                    i.error?.message ?? `Remote document update was rejected`,
                  );
                (--this.pendingRemoteUpdates,
                  this.updateSynchronizationState(),
                  this.isCurrent(t) &&
                    i.status === s.EditorResultStatus.APPLIED &&
                    e.client_id !== void 0 &&
                    ((n = this.onRemoteDocumentEdit) == null ||
                      n.call(this, String(e.client_id))));
              }
            }),
          ));
      }
      receivePersistentSync(e, t) {
        let n = this.documentPersistence;
        if (n === void 0) return;
        let r = this.beginSynchronization(t);
        if (r === void 0) return;
        if (
          ((this.currentState = b.SYNCHRONIZING),
          (this.currentAccess = e.access),
          (this.currentError = void 0),
          !e.initialized)
        ) {
          (this.trackAccepted(
            n.setConnectionState(o.DocumentConnectionState.Unavailable),
          ),
            this.fail(
              `The saved document has not been initialized by its owner`,
              { code: _, reason: `multiplayer document unavailable` },
              d.DOCUMENT_UNAVAILABLE,
              void 0,
            ));
          return;
        }
        let i = this.trackAccepted(
          n.synchronize({
            update: x(S(e.update, `document snapshot`)),
            peer: { bytes: S(e.state_vector, `state vector`) },
            access:
              e.access === u.MultiplayerDocumentAccess.EDIT
                ? o.DocumentAccess.Edit
                : o.DocumentAccess.View,
          }),
        );
        this.isCurrent(t) &&
          r === this.documentSyncSequence &&
          (this.publishState(),
          this.isCurrent(t) &&
            this.enqueue(() => this.finishPersistentSync(e, i, t, r)));
      }
      finishPersistentSync(e, t, r, i) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let n = yield this.awaitPersistence(t, r, i);
          if (
            n === void 0 ||
            !this.isCurrent(r) ||
            i !== this.documentSyncSequence
          )
            return;
          if (n.result.status === s.EditorResultStatus.REJECTED)
            throw new u.MultiplayerProtocolError(
              n.result.error?.message ??
                `Saved document synchronization failed`,
            );
          if (
            (this.documentPersistence !== void 0 &&
              (yield this.awaitPersistence(
                this.documentPersistence.flush(!1),
                r,
                i,
              )),
            !this.isCurrent(r) || i !== this.documentSyncSequence)
          )
            return;
          let a = yield this.engine.prepareSynchronization(
            { bytes: S(e.state_vector, `state vector`) },
            e.access === u.MultiplayerDocumentAccess.EDIT,
          );
          (yield this.finishSynchronization(e.access, a, r, i),
            this.initializingDocument &&
              this.isCurrent(r) &&
              i === this.documentSyncSequence &&
              this.finishInitialDocument(r));
        });
      }
      beginSynchronization(e) {
        if (!this.isCurrent(e)) return;
        let t = ++this.documentSyncSequence;
        return ((this.adoptedSyncSequence = void 0), t);
      }
      finishSynchronization(e, t, r, i) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (this.isCurrent(r) && i === this.documentSyncSequence) {
            if (
              (this.acceptSynchronizationState(t.synchronization),
              e === u.MultiplayerDocumentAccess.VIEW &&
                this.hasUnacknowledgedUpdates())
            ) {
              this.failPendingView();
              return;
            }
            (e === u.MultiplayerDocumentAccess.EDIT &&
              this.outboundUpdates.unshift({
                bytes: new Uint8Array(t.update.yjs.bytes),
                sequence: t.synchronization.sequence,
              }),
              (this.adoptedSyncSequence = i),
              this.setState(
                this.synchronization?.localEditsDurable === !0 &&
                  this.pendingRemoteUpdates === 0
                  ? b.SYNCHRONIZED
                  : b.SYNCHRONIZING,
                e,
                void 0,
              ),
              this.isCurrent(r) &&
                i === this.documentSyncSequence &&
                (e === u.MultiplayerDocumentAccess.EDIT &&
                  (yield this.sendQueuedUpdates(r, i)),
                yield this.refreshLocalPresence(r, i)));
          }
        });
      }
      receiveUpdateAcknowledgment(e, t) {
        if (!this.isCurrent(t)) return;
        let n = S(e.snapshot, `document acknowledgment snapshot`);
        ++this.pendingAcknowledgments;
        let i = (e) => {
          this.isCurrent(t) &&
            (--this.pendingAcknowledgments,
            r.isLoggingEnabled &&
              console.warn(`The editor rejected a server acknowledgment`, e),
            this.rejectEvent(
              new u.MultiplayerProtocolError(
                `The server returned an invalid document acknowledgment snapshot.`,
              ),
            ));
        };
        try {
          this.trackAccepted(this.engine.applyAcknowledgment(n)).then((e) => {
            this.isCurrent(t) &&
              (--this.pendingAcknowledgments,
              this.acceptSynchronizationState(e),
              this.enforceAcknowledgmentTimeout(),
              this.enqueue(() => this.updateSynchronizationState()));
          }, i);
        } catch (e) {
          i(e);
        }
      }
      acceptSynchronizationState(e) {
        e.sequence < (this.synchronization?.sequence ?? -1) ||
          ((this.synchronization = {
            sequence: e.sequence,
            localEditsDurable: e.localEditsDurable,
            localEditsSynced: e.localEditsSynced,
            pendingSequence: e.pendingSequence,
          }),
          this.updateAcknowledgmentTimeout());
      }
      updateAcknowledgmentTimeout() {
        let e = this.synchronization?.pendingSequence;
        if (
          e === this.acknowledgmentTarget ||
          (this.clearAcknowledgmentTimeout(),
          e === void 0 || e > (this.lastSentSequence ?? -1))
        )
          return;
        let t = this.generation;
        ((this.acknowledgmentTarget = e),
          (this.cancelAcknowledgmentTimeout = this.clock.schedule(() => {
            this.isCurrent(t) &&
              this.acknowledgmentTarget === e &&
              ((this.acknowledgmentExpired = !0),
              this.enforceAcknowledgmentTimeout());
          }, g)));
      }
      enforceAcknowledgmentTimeout() {
        this.acknowledgmentExpired &&
          this.pendingAcknowledgments === 0 &&
          this.fail(
            `The server did not acknowledge a document update in time.`,
            { code: _, reason: `document synchronization timed out` },
            d.CONNECTION,
            void 0,
            { retryable: !0, reason: f.SYNCHRONIZATION_TIMEOUT },
          );
      }
      clearAcknowledgmentTimeout() {
        var e;
        ((e = this.cancelAcknowledgmentTimeout) == null || e.call(this),
          (this.cancelAcknowledgmentTimeout = void 0),
          (this.acknowledgmentTarget = void 0),
          (this.acknowledgmentExpired = !1));
      }
      clearConnectionWork() {
        (this.clearAcknowledgmentTimeout(),
          (this.outboundUpdates = []),
          (0, l.isVersionAtLeast)(110) && (this.synchronization = void 0),
          (this.lastSentSequence = void 0),
          (this.pendingRemoteUpdates = 0),
          (this.pendingAcknowledgments = 0));
      }
      hasUnacknowledgedUpdates() {
        return this.synchronization?.localEditsDurable === !1;
      }
      hasAdoptedSnapshot() {
        return (
          this.adoptedSyncSequence !== void 0 &&
          this.adoptedSyncSequence === this.documentSyncSequence &&
          this.acceptsRemoteEditorUpdates()
        );
      }
      updateSynchronizationState() {
        this.hasAdoptedSnapshot() &&
          this.setState(
            this.synchronization?.localEditsDurable === !0 &&
              this.pendingRemoteUpdates === 0
              ? b.SYNCHRONIZED
              : b.SYNCHRONIZING,
            this.currentAccess,
            void 0,
          );
      }
      sendQueuedUpdates(e, t) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (
            !this.isCurrent(e) ||
            t !== this.documentSyncSequence ||
            !this.hasAdoptedSnapshot() ||
            this.currentAccess !== u.MultiplayerDocumentAccess.EDIT
          )
            return;
          let n = this.outboundUpdates.slice();
          if (
            n.length !== 0 &&
            ((0, l.isVersionAtLeast)(77) &&
              this.documentPersistence !== void 0 &&
              (yield this.awaitPersistence(
                this.documentPersistence.flush(!1),
                e,
                t,
              )),
            this.isCurrent(e) && t === this.documentSyncSequence)
          ) {
            this.outboundUpdates.splice(0, n.length);
            for (let r of n) {
              if (!this.isCurrent(e) || t !== this.documentSyncSequence) return;
              ((this.lastSentSequence = Math.max(
                this.lastSentSequence ?? -1,
                r.sequence,
              )),
                this.updateAcknowledgmentTimeout(),
                this.send({
                  type: u.MultiplayerMessageType.DOCUMENT_UPDATE,
                  update: c.Base64.fromByteArray(r.bytes),
                }));
            }
          }
        });
      }
      refreshLocalPresence(e, t) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (
            !this.isCurrent(e) ||
            t !== this.documentSyncSequence ||
            !this.hasAdoptedSnapshot()
          )
            return;
          let n = yield this.engine.refreshLocalPresence();
          if (
            this.isCurrent(e) &&
            t === this.documentSyncSequence &&
            n.status === s.EditorResultStatus.REJECTED
          )
            throw new u.MultiplayerProtocolError(
              n.error?.message ?? `Local awareness could not be refreshed`,
            );
        });
      }
      failPendingView() {
        ((0, l.isVersionAtLeast)(77) &&
          this.documentPersistence !== void 0 &&
          this.trackAccepted(
            this.documentPersistence.setConnectionState(
              o.DocumentConnectionState.Unavailable,
            ),
          ),
          this.fail(
            `The document became view-only before local updates were acknowledged.`,
            { code: _, reason: `document edit access removed` },
            d.DOCUMENT_UNAVAILABLE,
            void 0,
            { retryable: !1, reason: f.ACCESS_DENIED },
          ));
      }
      awaitPersistence(e, t, a) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let n = this.documentPersistence;
          try {
            return yield e;
          } catch (e) {
            if (
              !this.isCurrent(t) ||
              (a !== void 0 && a !== this.documentSyncSequence)
            )
              return;
            let o = (0, i.getDocumentPersistenceError)(e);
            if (o === void 0) throw e;
            let s;
            try {
              s = yield n?.state();
            } catch (e) {
              r.isLoggingEnabled &&
                console.warn(
                  `Multiplayer persistence state could not be read`,
                  e,
                );
            }
            if (
              !this.isCurrent(t) ||
              (a !== void 0 && a !== this.documentSyncSequence)
            )
              return;
            (s !== void 0 && (this.currentPersistence = s),
              r.isLoggingEnabled &&
                console.warn(
                  `Multiplayer document persistence operation failed`,
                  e,
                ),
              this.fail(
                o.message,
                { code: v, reason: `document recovery failed` },
                d.PERSISTENCE,
                void 0,
              ));
            return;
          }
        });
      }
      trackAccepted(e) {
        let t = e.then(
          () => {
            this.acceptedWork.delete(t);
          },
          (e) => {
            (this.acceptedWork.delete(t),
              r.isLoggingEnabled &&
                console.warn(`Accepted multiplayer document work failed`, e));
          },
        );
        return (this.acceptedWork.add(t), e);
      }
      disconnectPersistence() {
        (0, l.isVersionAtLeast)(77) &&
          this.documentPersistence !== void 0 &&
          this.trackAccepted(
            this.documentPersistence.setConnectionState(
              o.DocumentConnectionState.Offline,
            ),
          );
      }
      enqueue(e) {
        let t = this.generation;
        this.pendingWork = this.pendingWork.then(() =>
          n.__awaiter(this, void 0, void 0, function* () {
            if (this.isCurrent(t))
              try {
                yield e();
              } catch (e) {
                if (!this.isCurrent(t)) return;
                this.rejectEvent(e);
              }
          }),
        );
      }
      rejectEvent(e) {
        r.isLoggingEnabled &&
          console.warn(`Multiplayer document session rejected an event`, e);
        let t = e instanceof u.MultiplayerProtocolError;
        this.fail(
          C(e),
          {
            code: t ? y : v,
            reason: t
              ? `invalid multiplayer message`
              : `multiplayer session failed`,
          },
          t ? d.PROTOCOL : d.EDITOR,
          void 0,
        );
      }
      handleServerMessage(e, t) {
        var i, a;
        return n.__awaiter(this, void 0, void 0, function* () {
          switch (e.type) {
            case u.MultiplayerMessageType.DOCUMENT_CHECKPOINT_ACK:
            case u.MultiplayerMessageType.DOCUMENT_CHECKPOINT_ERROR: {
              let t = this.pendingCheckpoints.get(e.request_id);
              if (t?.wanted == null) return;
              if (
                e.type === u.MultiplayerMessageType.DOCUMENT_CHECKPOINT_ERROR
              ) {
                t.reject(
                  Error(`The multiplayer checkpoint failed (${e.code}).`),
                );
                return;
              }
              let n;
              try {
                n = this.codec().snapshotContainsUpdate(
                  S(e.snapshot, `checkpoint snapshot`),
                  t.wanted,
                );
              } catch (e) {
                r.isLoggingEnabled &&
                  console.warn(`Invalid multiplayer checkpoint snapshot`, e);
                let n = new u.MultiplayerProtocolError(
                  `Invalid multiplayer checkpoint snapshot`,
                );
                throw (t.reject(n), n);
              }
              if (!n) {
                t.reject(
                  Error(
                    `The multiplayer checkpoint does not include the requested document state.`,
                  ),
                );
                return;
              }
              t.resolve();
              return;
            }
            case u.MultiplayerMessageType.AWARENESS:
              if (!this.acceptsRemoteEditorUpdates())
                throw new u.MultiplayerProtocolError(
                  `Awareness update arrived before the document session opened`,
                );
              (yield this.applyRemotePresence({
                yjs: {
                  clientId: { value: String(e.client_id) },
                  bytes: S(e.update, `awareness update`),
                },
              }),
                this.isCurrent(t) &&
                  ((i = this.onRemotePresenceActivity) == null ||
                    i.call(this, String(e.client_id))));
              return;
            case u.MultiplayerMessageType.AWARENESS_REMOVE: {
              if (!this.acceptsRemoteEditorUpdates()) return;
              let t = yield this.engine.removeRemotePresence({
                value: String(e.client_id),
              });
              if (t.status === s.EditorResultStatus.REJECTED)
                throw new u.MultiplayerProtocolError(
                  t.error?.message ?? `Remote awareness removal was rejected`,
                );
              return;
            }
            case u.MultiplayerMessageType.PRESENCE:
              ((this.currentParticipants = e.participants.slice()),
                (a = this.onParticipantsChange) == null ||
                  a.call(this, this.currentParticipants));
              return;
          }
        });
      }
      synchronize(e, t, r) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (!e.initialized) {
            if (r !== this.documentSyncSequence) return;
            if (
              !this.allowInitialization ||
              e.access !== u.MultiplayerDocumentAccess.EDIT
            ) {
              this.fail(
                `A view-only document has not been initialized`,
                { code: _, reason: `multiplayer document unavailable` },
                d.DOCUMENT_UNAVAILABLE,
                void 0,
              );
              return;
            }
            let n = yield this.engine.encodeFullState();
            this.isCurrent(t) &&
              r === this.documentSyncSequence &&
              this.send({
                type: u.MultiplayerMessageType.DOCUMENT_INITIALIZE,
                update: c.Base64.fromByteArray(n.yjs.bytes),
              });
            return;
          }
          let n = S(e.update, `document snapshot`),
            i = { bytes: S(e.state_vector, `state vector`) },
            a = yield this.engine.prepareSynchronization(i, !1);
          if (!this.isCurrent(t) || r !== this.documentSyncSequence) return;
          if (
            (this.acceptSynchronizationState(a.synchronization),
            e.access === u.MultiplayerDocumentAccess.VIEW &&
              this.hasUnacknowledgedUpdates())
          ) {
            this.failPendingView();
            return;
          }
          if (
            r === this.documentSyncSequence &&
            e.access === u.MultiplayerDocumentAccess.VIEW &&
            a.hasChanges
          ) {
            if (this.onAuthoritativeSnapshot === void 0) {
              this.fail(
                `A view-only document contains local changes; reopen the editor from the authoritative snapshot`,
                {
                  code: _,
                  reason: `authoritative document replacement required`,
                },
                d.EDITOR,
                void 0,
              );
              return;
            }
            yield this.onAuthoritativeSnapshot(x(n));
          } else yield this.applyDocumentUpdate(n);
          if (!this.isCurrent(t) || r !== this.documentSyncSequence) return;
          let o = yield this.engine.prepareSynchronization(
            i,
            e.access === u.MultiplayerDocumentAccess.EDIT,
          );
          this.isCurrent(t) &&
            r === this.documentSyncSequence &&
            (yield this.finishSynchronization(e.access, o, t, r));
        });
      }
      applyDocumentUpdate(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let t = yield this.engine.applyRemoteUpdate(x(e));
          if (t.status === s.EditorResultStatus.REJECTED)
            throw new u.MultiplayerProtocolError(
              t.error?.message ?? `Remote document update was rejected`,
            );
        });
      }
      applyRemotePresence(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let t = yield this.engine.applyRemotePresence(e);
          if (t.status === s.EditorResultStatus.REJECTED)
            throw new u.MultiplayerProtocolError(
              t.error?.message ?? `Remote awareness update was rejected`,
            );
        });
      }
      sendLocalPresence(e) {
        let t = Number(e.yjs.clientId.value);
        if (!Number.isSafeInteger(t) || t < 0)
          throw new u.MultiplayerProtocolError(
            `Local awareness client identity is invalid`,
          );
        this.send({
          type: u.MultiplayerMessageType.AWARENESS,
          client_id: t,
          update: c.Base64.fromByteArray(e.yjs.bytes),
        });
      }
      send(e) {
        let t = this.connection;
        t === void 0 ||
          this.closed ||
          t.send((0, u.encodeMultiplayerClientMessage)(e));
      }
      isCurrent(e) {
        return !this.closed && e === this.generation;
      }
      acceptsRemoteEditorUpdates() {
        return (
          this.currentState === b.SYNCHRONIZING ||
          this.currentState === b.SYNCHRONIZED
        );
      }
      failServerDocument(e) {
        let t = te(e);
        ((0, l.isVersionAtLeast)(77) &&
          this.documentPersistence !== void 0 &&
          !t.retryable &&
          this.trackAccepted(
            this.documentPersistence.setConnectionState(
              o.DocumentConnectionState.Unavailable,
            ),
          ),
          this.fail(
            e.message,
            { code: _, reason: `multiplayer document unavailable` },
            d.DOCUMENT_UNAVAILABLE,
            void 0,
            t,
          ));
      }
      fail(e, t, n, r, i) {
        var a;
        if (this.closed || this.currentFailure !== void 0) return;
        (++this.generation,
          this.rejectCheckpoints(
            `The multiplayer connection ended before the checkpoint completed.`,
          ),
          this.clearConnectionWork(),
          (a = this.cancelInitialTimeout) == null || a.call(this),
          (this.cancelInitialTimeout = void 0),
          (this.adoptedSyncSequence = void 0),
          (this.initializingDocument = !1),
          (this.initialMessages.length = 0));
        let o = i ?? ee(n, r);
        ((this.currentFailure = Object.assign(
          { kind: n, message: e, connection: r },
          o,
        )),
          (this.pendingWork = Promise.resolve()));
        let s = this.connection;
        ((this.connection = void 0),
          this.disconnectPersistence(),
          (this.lastActivitySentAt = void 0),
          this.clearParticipants(),
          this.setState(
            o.retryable ? b.FAILED_RETRYABLE : b.FAILED_NON_RETRYABLE,
            void 0,
            e,
          ),
          s !== void 0 && t !== void 0 && this.closeConnection(s, t));
      }
      closeConnection(e, t) {
        try {
          e.close(t);
        } catch (e) {
          r.isLoggingEnabled &&
            console.warn(`Multiplayer connection could not be closed`, e);
        }
      }
      clearParticipants() {
        var e;
        this.currentParticipants.length !== 0 &&
          ((this.currentParticipants = []),
          (e = this.onParticipantsChange) == null ||
            e.call(this, this.currentParticipants));
      }
      setState(e, t, n) {
        if (this.closed && e !== b.CLOSED) return;
        let r =
          this.currentState !== e ||
          this.currentAccess !== t ||
          this.currentError !== n;
        ((this.currentState = e),
          (this.currentAccess = t),
          (this.currentError = n));
        let i =
          this.hasAdoptedSnapshot() && t === u.MultiplayerDocumentAccess.EDIT;
        (r || this.lastPublishedCanEdit !== i) && this.publishState();
      }
      publishState() {
        var e;
        let t =
          this.hasAdoptedSnapshot() &&
          this.currentAccess === u.MultiplayerDocumentAccess.EDIT;
        ((this.lastPublishedCanEdit = t),
          (e = this.onStateChange) == null ||
            e.call(
              this,
              Object.assign(
                Object.assign(
                  {
                    state: this.currentState,
                    canEdit: t,
                    access: this.currentAccess,
                    error: this.currentError,
                  },
                  this.documentPersistence === void 0
                    ? {}
                    : { persistence: this.currentPersistence },
                ),
                this.currentFailure === void 0
                  ? {}
                  : { failure: this.currentFailure },
              ),
            ));
      }
    };
  }),
  Ho = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/MultiplayerSessionController`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.MultiplayerSessionController = e.multiplayerClock = void 0));
    var n = Yt(),
      r = Xt().getValdiRuntime(),
      i = Zt(),
      a = on(),
      o = nn(),
      s = rn(),
      c = zo(),
      l = Vo(),
      u = Bo(),
      d = cn(),
      f = sn(),
      p = 1e3,
      m = 6e4,
      h = 0.2,
      g = 6e5,
      _ = 12e5;
    ((e.multiplayerClock = {
      now: () => Date.now(),
      schedule: (e, t) => {
        let n = setTimeout(e, t);
        return () => clearTimeout(n);
      },
    }),
      (e.MultiplayerSessionController = class {
        constructor(e, t) {
          ((this.options = e),
            (this.clock = t),
            (this.synchronizedState = (0, i.isVersionAtLeast)(110)
              ? f.MultiplayerConnectionState.SYNCHRONIZED
              : f.MultiplayerConnectionState.READY),
            (this.generation = 0),
            (this.phase = f.MultiplayerConnectionState.IDLE),
            (this.sessionCanEdit = !1),
            (this.documentCanEdit = !1),
            (this.localEditsSynced = !1),
            (this.synchronizationSequence = -1),
            (this.schemaCompatible = !0),
            (this.requested = !1),
            (this.suspended = !1),
            (this.inactive = !1),
            (this.terminal = !1),
            (this.pendingActivity = !1),
            (this.retryBackoffMs = p),
            (this.cancelIdle = []),
            (this.draining = new Set()),
            (this.persistence = e.persistence),
            (this.localUserId = e.localUserId),
            (0, i.isVersionAtLeast)(185) &&
              e.requestFacepile !== void 0 &&
              ((this.facepile = new c.MultiplayerFacepile(
                e.requestFacepile,
                (t) => e.onFacepileChange?.call(e, t),
                c.MULTIPLAYER_FACEPILE_FLAGS,
              )),
              this.facepile.setDocumentId(e.documentId)));
        }
        getFacepileData() {
          if (this.facepile === void 0)
            throw Error(
              `Facepile requests are not configured for this session`,
            );
          return this.facepile.getData();
        }
        refreshFacepileData() {
          return this.facepile === void 0
            ? Promise.reject(
                Error(`Facepile requests are not configured for this session`),
              )
            : this.facepile.refresh();
        }
        setFacepilePresence(e) {
          var t;
          (t = this.facepile) == null || t.setPresence(e);
        }
        get state() {
          return {
            state: this.phase,
            access: this.access,
            synchronized: this.phase === this.synchronizedState,
            canEdit:
              this.phase !== f.MultiplayerConnectionState.CLOSED &&
              !this.terminal &&
              this.schemaCompatible &&
              (this.persistence === void 0
                ? this.documentCanEdit
                : this.persistence.canEdit),
            failure: this.failure,
            persistence: this.persistence,
            localEditsSynced: this.localEditsSynced,
          };
        }
        connect() {
          this.phase !== f.MultiplayerConnectionState.CLOSED &&
            ((this.requested = !0),
            (this.suspended = !1),
            (this.inactive = !1),
            (this.terminal = !1),
            (this.retryBackoffMs = p),
            this.clearRetry(),
            this.startConnection());
        }
        suspendConnection() {
          this.phase !== f.MultiplayerConnectionState.CLOSED &&
            ((this.suspended = !0),
            (this.pendingActivity = !1),
            this.clearRetry(),
            this.retireSession(),
            (this.phase = f.MultiplayerConnectionState.SUSPENDED),
            (this.access = void 0),
            this.setRoster(void 0),
            this.publish());
        }
        reportActivity() {
          var e;
          !this.requested ||
            this.suspended ||
            this.terminal ||
            this.phase === f.MultiplayerConnectionState.CLOSED ||
            this.persistence?.error !== void 0 ||
            (this.inactive
              ? ((this.pendingActivity = !0),
                (this.inactive = !1),
                this.startConnection())
              : this.phase === this.synchronizedState ||
                  (this.phase === f.MultiplayerConnectionState.SYNCHRONIZING &&
                    this.sessionCanEdit)
                ? (e = this.session) == null || e.reportActivity()
                : (this.pendingActivity = !0));
        }
        flushLocalWrites() {
          return n.__awaiter(this, void 0, void 0, function* () {
            let e = this.failure?.kind === f.MultiplayerFailureKind.PERSISTENCE;
            (yield this.options.engine.persistence?.flush(!0),
              e &&
                this.requested &&
                !this.suspended &&
                !this.inactive &&
                !this.terminal &&
                this.phase !== f.MultiplayerConnectionState.CLOSED &&
                (this.session === void 0 || v(this.session.state)) &&
                this.startConnection());
          });
        }
        requestCheckpointAsync() {
          return n.__awaiter(this, void 0, void 0, function* () {
            if (!this.session)
              throw Error(
                `The multiplayer document must be connected before checkpointing.`,
              );
            return this.session.requestCheckpointAsync();
          });
        }
        handleEditorEvent(e) {
          var t;
          if ((0, i.isVersionAtLeast)(110)) {
            let t =
              e.change?.synchronization ??
              e.synchronization ??
              e.snapshot?.synchronization;
            t !== void 0 &&
              t.sequence >= this.synchronizationSequence &&
              ((this.synchronizationSequence = t.sequence),
              (this.localEditsSynced = t.localEditsSynced));
          }
          if (
            (e.kind === s.EditorEventKind.PERSISTENCE &&
              e.persistence !== void 0 &&
              ((this.persistence = e.persistence),
              e.persistence.error !== void 0 && this.clearRetry()),
            e.kind === s.EditorEventKind.CHANGE &&
              e.change !== void 0 &&
              (this.schemaCompatible =
                e.change.status === s.EditorSnapshotStatus.EDITABLE),
            this.phase !== f.MultiplayerConnectionState.CLOSED)
          ) {
            if (
              e.kind === s.EditorEventKind.PERSISTENCE &&
              e.persistence?.error !== void 0
            ) {
              (this.retireSession(),
                (this.phase = y(!1)),
                this.terminal ||
                  (this.failure = Object.assign(
                    Object.assign(
                      {},
                      b(
                        !1,
                        l.MultiplayerDocumentFailureReason.LOCAL_PERSISTENCE,
                      ),
                    ),
                    {
                      kind: f.MultiplayerFailureKind.PERSISTENCE,
                      message: e.persistence.error.message,
                      connectionReason: void 0,
                    },
                  )),
                this.setRoster(void 0),
                this.publish());
              return;
            }
            ((t = this.session) == null || t.handleEditorEvent(e),
              e.kind === s.EditorEventKind.FAILED &&
                ((this.terminal = !0),
                (this.documentCanEdit = !1),
                this.clearRetry(),
                this.retireSession(),
                (this.phase = y(!1)),
                (this.failure = Object.assign(
                  Object.assign(
                    {},
                    b(!1, l.MultiplayerDocumentFailureReason.EDITOR),
                  ),
                  {
                    kind: f.MultiplayerFailureKind.EDITOR,
                    message:
                      e.error?.message ?? `The editor schema is not supported`,
                    connectionReason: void 0,
                  },
                )),
                this.setRoster(void 0)),
              this.publish());
          }
        }
        setLocalUserId(e) {
          (e !== this.localUserId && (this.localParticipant = void 0),
            (this.localUserId = e),
            this.publishParticipants());
        }
        setLocalParticipant(e) {
          this.phase !== f.MultiplayerConnectionState.CLOSED &&
            ((this.localUserId = e.userId),
            (this.localParticipant = {
              user_id: e.userId,
              display_name: e.displayName ?? ``,
              profile_picture_url: e.profilePictureUrl ?? null,
              last_activity_at: this.clock.now() / 1e3,
            }),
            this.publishParticipants());
        }
        close() {
          var e;
          return this.closing === void 0
            ? ((this.phase = f.MultiplayerConnectionState.CLOSED),
              (this.requested = !1),
              (this.pendingActivity = !1),
              this.clearRetry(),
              this.retireSession(),
              (this.access = void 0),
              (this.localParticipant = void 0),
              (0, i.isVersionAtLeast)(185) &&
                ((e = this.facepile) == null || e.close()),
              this.setRoster(void 0),
              (this.closing = Promise.all(Array.from(this.draining)).then(
                () => void 0,
              )),
              this.publish(),
              this.closing)
            : this.closing;
        }
        startConnection() {
          if (
            !this.requested ||
            this.suspended ||
            this.inactive ||
            this.terminal ||
            this.phase === f.MultiplayerConnectionState.CLOSED ||
            this.persistence?.error !== void 0 ||
            this.preparation !== void 0 ||
            (this.session !== void 0 && !v(this.session.state))
          )
            return;
          this.retireSession();
          let e = ++this.generation,
            t = this.options.prepareDocument;
          if (t !== void 0 && this.serverDocumentId === void 0) {
            ((this.phase = f.MultiplayerConnectionState.CONNECTING),
              (this.failure = void 0));
            let o,
              s = Promise.resolve().then(() =>
                n.__awaiter(this, void 0, void 0, function* () {
                  var n, a;
                  if (e !== this.generation) return;
                  let s;
                  try {
                    ((o = t()),
                      e !== this.generation &&
                        ((n = o.cancel) == null || n.call(o)),
                      (s = yield o));
                  } catch {
                    (r.isLoggingEnabled &&
                      console.warn(`The saved document could not be prepared`),
                      e === this.generation &&
                        ((this.preparation = void 0),
                        this.failPreparation(
                          Object.assign(
                            Object.assign(
                              {},
                              b(
                                !1,
                                l.MultiplayerDocumentFailureReason
                                  .LOCAL_PERSISTENCE,
                              ),
                            ),
                            {
                              kind: f.MultiplayerFailureKind.PERSISTENCE,
                              message: `The saved document could not be prepared for synchronization.`,
                              connectionReason: void 0,
                            },
                          ),
                        )));
                    return;
                  }
                  e === this.generation &&
                    ((this.preparation = void 0),
                    s.failure === void 0
                      ? s.documentId === void 0
                        ? this.failPreparation(
                            Object.assign(
                              Object.assign(
                                {},
                                b(
                                  !1,
                                  l.MultiplayerDocumentFailureReason
                                    .HOST_REJECTED,
                                ),
                              ),
                              {
                                kind: f.MultiplayerFailureKind.CONNECTION,
                                message: `The saved document has no server identity.`,
                                connectionReason:
                                  d.OAIMultiplayerConnectionFailureReason
                                    .HOST_REJECTED,
                              },
                            ),
                          )
                        : ((this.serverDocumentId = s.documentId),
                          (0, i.isVersionAtLeast)(185) &&
                            ((a = this.facepile) == null ||
                              a.setDocumentId(s.documentId)),
                          this.openConnection(e))
                      : this.failPreparation(s.failure));
                }),
              );
            ((this.preparation = (0, a.promiseToCancelablePromise)(s, () =>
              o?.cancel?.call(o),
            )),
              this.draining.add(s),
              s.then(
                () => this.draining.delete(s),
                () => {
                  r.isLoggingEnabled &&
                    console.warn(`Multiplayer document preparation failed`);
                },
              ),
              this.publish());
            return;
          }
          this.openConnection(e);
        }
        openConnection(e) {
          let t = !1,
            n = !1;
          ((this.session = new l.MultiplayerDocumentSession(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      {
                        documentId: this.options.documentId,
                        serverDocumentId: this.serverDocumentId,
                        engine: this.options.engine,
                        codec: this.options.codec,
                        connectionService: this.options.connectionService,
                        allowInitialization: this.options.allowInitialization,
                        clock: this.clock,
                        onStateChange: (r) => {
                          var a;
                          e === this.generation &&
                            (this.handleState(r, t),
                            (0, i.isVersionAtLeast)(185) &&
                              e === this.generation &&
                              !n &&
                              r.state ===
                                l.MultiplayerDocumentSessionState
                                  .SYNCHRONIZED &&
                              ((n = !0),
                              (a = this.facepile) == null ||
                                a.retryInitialLoad()));
                        },
                        onParticipantsChange: (t) => {
                          e === this.generation && this.setRoster(t);
                        },
                        onRemotePresenceActivity: (t) => {
                          var n, r;
                          e === this.generation &&
                            ((r = (n = this.options)
                              .onRemotePresenceActivity) == null ||
                              r.call(n, t));
                        },
                        onRemoteDocumentEdit: (t) => {
                          var n, r;
                          e === this.generation &&
                            ((r = (n = this.options).onRemoteDocumentEdit) ==
                              null ||
                              r.call(n, t));
                        },
                      },
                      this.options.onAuthoritativeSnapshot === void 0
                        ? {}
                        : {
                            onAuthoritativeSnapshot:
                              this.options.onAuthoritativeSnapshot,
                          },
                    ),
                    this.options.onInitializeDocument === void 0
                      ? {}
                      : {
                          onInitializeDocument:
                            this.options.onInitializeDocument,
                        },
                  ),
                  this.options.onInitialDocumentReady === void 0
                    ? {}
                    : {
                        onInitialDocumentReady:
                          this.options.onInitialDocumentReady,
                      },
                ),
                this.options.resolveCodec === void 0
                  ? {}
                  : { resolveCodec: this.options.resolveCodec },
              ),
              {
                onConnectionClose: (e) => {
                  t = e.code === 4408;
                },
              },
            ),
          )),
            this.session.connect());
        }
        failPreparation(e) {
          let t = (0, i.isVersionAtLeast)(110) && e.retryable === !0;
          ((this.failure = e),
            (this.phase = y(t)),
            t
              ? this.scheduleReconnect(
                  e.connectionReason ===
                    d.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED,
                )
              : ((this.requested = !1), this.clearRetry()),
            this.publish());
        }
        handleState(e, t) {
          var n, i;
          if (this.phase === f.MultiplayerConnectionState.CLOSED) return;
          ((this.sessionCanEdit = e.canEdit),
            e.access === u.MultiplayerDocumentAccess.VIEW
              ? (this.documentCanEdit = !1)
              : e.canEdit && (this.documentCanEdit = !0),
            (this.access =
              e.access === void 0
                ? void 0
                : e.access === u.MultiplayerDocumentAccess.EDIT
                  ? o.DocumentAccess.Edit
                  : o.DocumentAccess.View));
          let a = e.failure,
            s = a?.kind,
            c = a?.connection;
          switch (
            ((this.failure =
              a === void 0
                ? void 0
                : Object.assign(Object.assign({}, b(a.retryable, a.reason)), {
                    kind:
                      s === l.MultiplayerDocumentFailureKind.CONNECTION
                        ? f.MultiplayerFailureKind.CONNECTION
                        : s === l.MultiplayerDocumentFailureKind.PERSISTENCE
                          ? f.MultiplayerFailureKind.PERSISTENCE
                          : s === l.MultiplayerDocumentFailureKind.PROTOCOL
                            ? f.MultiplayerFailureKind.PROTOCOL
                            : s ===
                                l.MultiplayerDocumentFailureKind
                                  .DOCUMENT_UNAVAILABLE
                              ? f.MultiplayerFailureKind.DOCUMENT_UNAVAILABLE
                              : f.MultiplayerFailureKind.EDITOR,
                    message: a.message,
                    connectionReason:
                      c === void 0
                        ? void 0
                        : (c.reason ??
                          (c.kind === 2
                            ? d.OAIMultiplayerConnectionFailureReason
                                .GRANT_EXPIRED
                            : c.kind === 3
                              ? d.OAIMultiplayerConnectionFailureReason
                                  .HOST_REJECTED
                              : d.OAIMultiplayerConnectionFailureReason
                                  .UNKNOWN)),
                  })),
            e.persistence !== void 0 && (this.persistence = e.persistence),
            e.state)
          ) {
            case l.MultiplayerDocumentSessionState.SYNCHRONIZED:
              ((this.phase = this.synchronizedState),
                (this.retryBackoffMs = p),
                this.clearRetry(),
                this.pendingActivity &&
                  ((this.pendingActivity = !1),
                  (n = this.session) == null || n.reportActivity()));
              break;
            case l.MultiplayerDocumentSessionState.CONNECTING:
              this.phase = f.MultiplayerConnectionState.CONNECTING;
              break;
            case l.MultiplayerDocumentSessionState.SYNCHRONIZING:
              this.phase = f.MultiplayerConnectionState.SYNCHRONIZING;
              break;
            case l.MultiplayerDocumentSessionState.FAILED:
            case l.MultiplayerDocumentSessionState.FAILED_RETRYABLE:
            case l.MultiplayerDocumentSessionState.FAILED_NON_RETRYABLE: {
              let e = a?.retryable ?? !1;
              if (((this.phase = y(e)), this.setRoster(void 0), t)) {
                ((this.inactive = !0),
                  (this.phase = f.MultiplayerConnectionState.INACTIVE));
                break;
              }
              let n = this.failure,
                s = n?.connectionReason;
              ((this.terminal =
                !e && n?.kind !== f.MultiplayerFailureKind.PERSISTENCE),
                this.terminal
                  ? ((this.documentCanEdit = !1),
                    this.clearRetry(),
                    this.retireSession(),
                    (i = this.options.engine.persistence) == null ||
                      i
                        .setConnectionState(
                          o.DocumentConnectionState.Unavailable,
                        )
                        .catch((e) => {
                          r.isLoggingEnabled &&
                            console.warn(
                              `Document access could not be frozen after connection rejection`,
                              e,
                            );
                        }))
                  : e &&
                    this.scheduleReconnect(
                      s ===
                        d.OAIMultiplayerConnectionFailureReason.GRANT_EXPIRED,
                    ));
              break;
            }
            case l.MultiplayerDocumentSessionState.CLOSED:
              this.phase = f.MultiplayerConnectionState.SUSPENDED;
              break;
            case l.MultiplayerDocumentSessionState.IDLE:
              this.phase = f.MultiplayerConnectionState.IDLE;
          }
          this.publish();
        }
        scheduleReconnect(e) {
          if (
            this.cancelRetry !== void 0 ||
            !this.requested ||
            this.suspended ||
            this.inactive ||
            this.terminal ||
            this.persistence?.error !== void 0
          )
            return;
          let t = 1 + h * (2 * Math.random() - 1),
            n =
              e && this.retryBackoffMs === p
                ? 0
                : Math.min(m, this.retryBackoffMs * t);
          ((this.retryBackoffMs = Math.min(m, this.retryBackoffMs * 1.5)),
            (0, i.isVersionAtLeast)(110) ||
              (this.phase = f.MultiplayerConnectionState.RETRYING),
            (this.cancelRetry = this.clock.schedule(() => {
              ((this.cancelRetry = void 0), this.startConnection());
            }, n)));
        }
        clearRetry() {
          var e;
          ((e = this.cancelRetry) == null || e.call(this),
            (this.cancelRetry = void 0));
        }
        retireSession() {
          var e;
          ++this.generation;
          let t = this.preparation;
          ((this.preparation = void 0), (e = t?.cancel) == null || e.call(t));
          let n = this.session;
          if (
            ((this.session = void 0), (this.sessionCanEdit = !1), n === void 0)
          )
            return;
          n.close();
          let i = n.drain();
          (this.draining.add(i),
            i.then(
              () => this.draining.delete(i),
              (e) => {
                r.isLoggingEnabled &&
                  console.warn(
                    `Multiplayer accepted work failed during shutdown`,
                    e,
                  );
              },
            ));
        }
        setRoster(e) {
          ((this.roster = e), this.publishParticipants());
        }
        publishParticipants() {
          var e;
          for (let e of this.cancelIdle) e();
          this.cancelIdle = [];
          let t = this.clock.now();
          this.localParticipant =
            this.roster?.find((e) => e.user_id === this.localUserId) ??
            this.localParticipant;
          let n = (
            this.localParticipant === void 0
              ? this.roster
              : [
                  this.localParticipant,
                  ...(this.roster ?? []).filter(
                    (e) => e.user_id !== this.localUserId,
                  ),
                ]
          )
            ?.filter(
              (e) =>
                e.user_id === this.localUserId ||
                t - e.last_activity_at * 1e3 < _,
            )
            .map((e) => {
              let n = e.user_id === this.localUserId,
                r = t - e.last_activity_at * 1e3,
                i = r >= g,
                a = (i ? _ : g) - r;
              return (
                a > 0 &&
                  this.cancelIdle.push(
                    this.clock.schedule(
                      () => this.publishParticipants(),
                      Math.min(a, 2147483647),
                    ),
                  ),
                {
                  userId: e.user_id,
                  displayName: e.display_name,
                  profilePictureUrl: e.profile_picture_url ?? void 0,
                  lastActivityAt: e.last_activity_at,
                  isIdle: !n && i,
                  isSelf: n,
                }
              );
            });
          (this.options.onParticipantsChange(n),
            (0, i.isVersionAtLeast)(185) &&
              ((e = this.facepile) == null || e.setParticipants(n)));
        }
        publish() {
          this.options.onStateChange(this.state);
        }
      }));
    function v(e) {
      return (
        e === l.MultiplayerDocumentSessionState.FAILED ||
        e === l.MultiplayerDocumentSessionState.FAILED_RETRYABLE ||
        e === l.MultiplayerDocumentSessionState.FAILED_NON_RETRYABLE
      );
    }
    function y(e) {
      return (0, i.isVersionAtLeast)(110)
        ? e
          ? f.MultiplayerConnectionState.FAILED_RETRYABLE
          : f.MultiplayerConnectionState.FAILED_NON_RETRYABLE
        : f.MultiplayerConnectionState.FAILED;
    }
    function b(e, t) {
      return (0, i.isVersionAtLeast)(110) ? { retryable: e, reason: x(t) } : {};
    }
    function x(e) {
      switch (e) {
        case l.MultiplayerDocumentFailureReason.UNKNOWN:
          return f.MultiplayerFailureReason.UNKNOWN;
        case l.MultiplayerDocumentFailureReason.NETWORK:
          return f.MultiplayerFailureReason.NETWORK;
        case l.MultiplayerDocumentFailureReason.SYNCHRONIZATION_TIMEOUT:
          return f.MultiplayerFailureReason.SYNCHRONIZATION_TIMEOUT;
        case l.MultiplayerDocumentFailureReason.GRANT_EXPIRED:
          return f.MultiplayerFailureReason.GRANT_EXPIRED;
        case l.MultiplayerDocumentFailureReason.ACCESS_DENIED:
          return f.MultiplayerFailureReason.ACCESS_DENIED;
        case l.MultiplayerDocumentFailureReason.INVALID_RESPONSE:
          return f.MultiplayerFailureReason.INVALID_RESPONSE;
        case l.MultiplayerDocumentFailureReason.HOST_REJECTED:
          return f.MultiplayerFailureReason.HOST_REJECTED;
        case l.MultiplayerDocumentFailureReason.DOCUMENT_UNAVAILABLE:
          return f.MultiplayerFailureReason.DOCUMENT_UNAVAILABLE;
        case l.MultiplayerDocumentFailureReason.UPDATE_REJECTED:
          return f.MultiplayerFailureReason.UPDATE_REJECTED;
        case l.MultiplayerDocumentFailureReason.SERVER_PERSISTENCE:
          return f.MultiplayerFailureReason.SERVER_PERSISTENCE;
        case l.MultiplayerDocumentFailureReason.CHECKPOINT:
          return f.MultiplayerFailureReason.CHECKPOINT;
        case l.MultiplayerDocumentFailureReason.LOCAL_PERSISTENCE:
          return f.MultiplayerFailureReason.LOCAL_PERSISTENCE;
        case l.MultiplayerDocumentFailureReason.EDITOR:
          return f.MultiplayerFailureReason.EDITOR;
      }
    }
  }),
  Uo = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/BrowserMultiplayerSession`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.BrowserMultiplayerSession = void 0));
    var n = Yt(),
      r = on(),
      i = Zt(),
      a = nn(),
      o = rn(),
      s = Po(),
      c = Lo(),
      l = Ro(),
      u = Ho(),
      d = sn(),
      f = Bo(),
      p = `#6366f1`;
    function m(e) {
      return {
        kind: o.EditorInitialStateKind.UPDATE,
        update: {
          yjs: {
            encoding: o.YjsUpdateEncoding.V1,
            bytes: e
              ? (0, l.initialWritingBlockUpdate)()
              : new Uint8Array([0, 0]),
          },
        },
      };
    }
    e.BrowserMultiplayerSession = class {
      constructor(e, t) {
        var n;
        ((this.options = e),
          (this.source = t),
          (this.synchronizationSequence = -1),
          (this.disposed = !1),
          (this.facepileRequested = !1));
        let r = e.optimistic === !0;
        if (!r && !e.documentId)
          throw Error(`A multiplayer document identity is required`);
        if (
          ((this.documentId =
            t.documentSource === `cached` && t.draft !== void 0
              ? void 0
              : e.documentId),
          (0, i.isVersionAtLeast)(191) &&
            ((this.localParticipantId = e.participantIdentity?.userId),
            (this.localDisplayName = e.participantIdentity?.displayName)),
          (this.debug = e.debug),
          (n = this.debug) == null ||
            n.record(`session`, `created`, { documentId: e.documentId }),
          (this.currentState = {
            synchronized: !1,
            localEditsSynced: !1,
            canEdit: r,
            optimistic: r,
            schemaCompatible: !0,
            error: void 0,
            history: { canUndo: !1, canRedo: !1 },
          }),
          t.documentSource !== `download`)
        ) {
          this.currentEditor = this.openEditor(e.initialState ?? m(r));
          let t = this.currentEditor.snapshot();
          ((0, i.isVersionAtLeast)(110) &&
            t.synchronization !== void 0 &&
            this.acceptSynchronizationState(t.synchronization),
            t.status !== o.EditorSnapshotStatus.EDITABLE &&
              this.updateState({ schemaCompatible: !1, history: t.history }));
        } else
          this.initialDocument = new Promise((e, t) => {
            ((this.resolveInitialDocument = e),
              (this.rejectInitialDocument = t));
          });
        ((this.engine = new s.BrowserCollaborativeEditorEngine(
          () => this.currentEditor,
        )),
          this.setLocalParticipant());
      }
      get editor() {
        let e = this.currentEditor;
        if (e === void 0)
          throw Error(`The multiplayer document has not been downloaded yet`);
        return e;
      }
      waitForInitialDocument() {
        return this.initialDocument ?? Promise.resolve();
      }
      get state() {
        return this.currentState;
      }
      get participants() {
        return this.currentParticipants;
      }
      bindServerDocument(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let t = this.source;
          if (this.disposed) throw Error(`The multiplayer document is closed`);
          if (t.documentSource !== `cached` || t.draft === void 0)
            throw Error(
              `Only a persistent local draft can bind a server document`,
            );
          if (!e || e.startsWith(`draft_`))
            throw Error(`A server document identity is required`);
          t.draft.requireActive();
          let n = yield t.draft.store.bindServerDocument(
            t.persistence.stored.documentId,
            e,
          );
          if ((t.draft.requireActive(), this.disposed))
            throw Error(`The multiplayer document is closed`);
          if (n !== e)
            throw Error(
              `The local draft already belongs to another server document`,
            );
          this.documentId = n;
        });
      }
      getFacepileData() {
        return this.disposed
          ? Promise.reject(Error(`The multiplayer editor is closed`))
          : ((this.facepileRequested = !0),
            Promise.resolve(
              (this.documentId === void 0
                ? void 0
                : this.ensureController(this.documentId).getFacepileData()) ?? {
                collaborators: [],
                isLoading: !0,
              },
            ));
      }
      refreshFacepileData() {
        return this.disposed
          ? Promise.reject(Error(`The multiplayer editor is closed`))
          : ((this.facepileRequested = !0),
            this.controller?.refreshFacepileData() ?? Promise.resolve());
      }
      connect(e) {
        var t;
        if (!this.disposed) {
          if (
            ((t = this.debug) == null ||
              t.record(`session`, `connect`, {
                documentId: e ?? this.documentId,
              }),
            this.source.documentSource === `cached` &&
              this.source.draft !== void 0 &&
              this.documentId === void 0)
          )
            throw Error(`Bind the persistent local draft before connecting`);
          if (e !== void 0) {
            if (!e) throw Error(`A multiplayer document identity is required`);
            if (this.documentId !== void 0 && this.documentId !== e)
              throw Error(`A multiplayer document identity cannot change`);
            this.documentId = e;
          }
          if (!this.documentId)
            throw Error(
              `A multiplayer document identity is required before connecting`,
            );
          this.ensureController(this.documentId).connect();
        }
      }
      ensureController(e) {
        if (
          this.controller === void 0 &&
          ((this.controller = this.createController(e)),
          (0, i.isVersionAtLeast)(191) &&
            this.options.participantIdentity !== void 0 &&
            this.controller.setLocalParticipant(
              this.options.participantIdentity,
            ),
          (0, i.isVersionAtLeast)(185) &&
            (this.currentEditor !== void 0 &&
              this.controller.setFacepilePresence(
                this.currentEditor.presenceSnapshot(),
              ),
            this.facepileRequested && this.controller.getFacepileData()),
          (0, i.isVersionAtLeast)(110))
        ) {
          let e = this.currentEditor?.snapshot().synchronization;
          e !== void 0 &&
            this.controller.handleEditorEvent({
              kind: o.EditorEventKind.SYNCHRONIZATION,
              change: void 0,
              presence: void 0,
              error: void 0,
              synchronization: e,
            });
        }
        return this.controller;
      }
      reportActivity() {
        var e;
        this.disposed || (e = this.controller) == null || e.reportActivity();
      }
      suspendConnection() {
        var e, t;
        ((e = this.debug) == null || e.record(`session`, `suspend`, {}),
          this.disposed ||
            (t = this.controller) == null ||
            t.suspendConnection());
      }
      flushLocalWrites() {
        return this.controller === void 0
          ? (this.currentEditor?.persistence?.flush(!0) ?? Promise.resolve())
          : this.controller.flushLocalWrites();
      }
      requestCheckpointAsync() {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (this.disposed || !this.controller)
            throw Error(
              `The multiplayer document must be connected before checkpointing.`,
            );
          return this.controller.requestCheckpointAsync();
        });
      }
      refreshFromStore() {
        return n.__awaiter(this, void 0, void 0, function* () {
          yield this.currentEditor?.persistence?.refresh();
          let e = this.source;
          if (e.documentSource === `cached` && e.draft !== void 0) {
            let t = yield e.draft.store.load(e.persistence.stored.documentId);
            !this.disposed &&
              this.documentId === void 0 &&
              (this.documentId = t?.serverDocumentId);
          }
        });
      }
      losslessCheckpoint() {
        return (
          this.currentEditor?.persistence?.losslessCheckpoint() ??
          Promise.resolve()
        );
      }
      close() {
        var e;
        if (this.closing !== void 0) return this.closing;
        (e = this.debug) == null || e.record(`session`, `close`, {});
        let t, n;
        ((this.closing = new Promise((e, r) => {
          ((t = e), (n = r));
        })),
          (this.disposed = !0),
          this.failInitialDocument(
            Error(
              `The document session closed before its first snapshot was saved`,
            ),
          ));
        let r = this.controller?.close() ?? Promise.resolve(),
          i = this.currentEditor?.close() ?? Promise.resolve();
        ((this.currentParticipants = void 0),
          (this.currentState = Object.assign(
            Object.assign({}, this.currentState),
            { canEdit: !1, synchronized: !1, optimistic: !1 },
          )),
          this.options.onStateChange(this.currentState));
        let a = !1,
          o;
        return (
          Promise.all(
            [r, i].map((e) =>
              e.catch((e) => {
                a || ((a = !0), (o = e));
              }),
            ),
          ).then(() => {
            a ? n(o) : t();
          }),
          this.closing
        );
      }
      createController(e) {
        let t = this.debug,
          n = this.source;
        return (
          t?.setDocumentId(e),
          new u.MultiplayerSessionController(
            {
              documentId:
                n.documentSource === `cached`
                  ? n.persistence.stored.documentId
                  : e,
              prepareDocument:
                n.documentSource === `cached` && n.draft !== void 0
                  ? () =>
                      (0, r.promiseToCancelablePromise)(
                        Promise.resolve({ documentId: e, failure: void 0 }),
                        () => void 0,
                      )
                  : void 0,
              engine: this.engine,
              codec: this.currentEditor?.updateCodec,
              resolveCodec: () => this.currentEditor?.updateCodec,
              allowInitialization: !0,
              connectionService: new c.BrowserMultiplayerConnectionService(
                Object.assign(
                  Object.assign(
                    {
                      production: this.options.production,
                      request: this.options.request,
                      requestAdmission: this.options.requestAdmission,
                      debug: t,
                      onDebugEvent:
                        t === void 0
                          ? void 0
                          : (e) => {
                              (t.record(e.kind.split(`.`)[0], e.kind, e),
                                e.incomplete &&
                                  t.markIncomplete(
                                    e.captureError ??
                                      `A socket event could not be captured.`,
                                  ));
                            },
                    },
                    this.options.rewriteEndpoint === void 0
                      ? {}
                      : { rewriteEndpoint: this.options.rewriteEndpoint },
                  ),
                  {
                    onAdmission: (e) => {
                      this.disposed || this.setAuthenticatedParticipant(e);
                    },
                  },
                ),
              ),
              localUserId: this.localParticipantId,
              persistence: this.currentState.persistence,
              onStateChange: (e) => this.handleConnectionState(e),
              requestFacepile: this.options.request,
              onFacepileChange: (e) => {
                var t, n;
                (0, i.isVersionAtLeast)(185) &&
                  (this.disposed ||
                    (n = (t = this.options).onFacepileChange) == null ||
                    n.call(t, e));
              },
              onParticipantsChange: (e) => {
                this.disposed ||
                  (t?.record(`session`, `participants`, e),
                  (this.currentParticipants = e),
                  this.options.onParticipantsChange(e));
              },
              onRemoteDocumentEdit: (e) => {
                this.disposed || this.options.onPresenceActivity(e);
              },
              onAuthoritativeSnapshot:
                n.documentSource === `memory`
                  ? (e) => this.replaceEditor(e)
                  : void 0,
              onInitializeDocument:
                n.documentSource === `download`
                  ? (e, t) => this.initializeDocument(e, t)
                  : void 0,
              onInitialDocumentReady:
                n.documentSource === `download`
                  ? () => {
                      var e;
                      ((e = this.resolveInitialDocument) == null ||
                        e.call(this),
                        (this.resolveInitialDocument = void 0),
                        (this.rejectInitialDocument = void 0));
                    }
                  : void 0,
            },
            u.multiplayerClock,
          )
        );
      }
      initializeDocument(e, t) {
        return n.__awaiter(this, void 0, void 0, function* () {
          let n = this.source;
          if (n.documentSource !== `download` || this.documentId === void 0)
            throw Error(`This document session is already initialized`);
          let { initialization: r } = n,
            s = () => {
              if (
                (r.requireActive(),
                this.disposed || this.rejectInitialDocument === void 0)
              )
                throw Error(`The initial document connection has ended`);
            };
          s();
          let c = new Uint8Array(e.yjs.bytes),
            l = this.options.createEditor({
              schema: o.EditorSchema.WRITING_BLOCKS_V1,
              initialState: {
                kind: o.EditorInitialStateKind.UPDATE,
                update: { yjs: { encoding: o.YjsUpdateEncoding.V1, bytes: c } },
              },
              onChange: () => void 0,
              onPresenceChange: () => void 0,
            });
          if (l.status !== o.EditorOpenStatus.OPENED || l.engine === void 0)
            throw Error(l.error?.message ?? `Invalid downloaded document`);
          (yield l.engine.close(), s());
          let u =
            t === f.MultiplayerDocumentAccess.EDIT
              ? a.DocumentAccess.Edit
              : a.DocumentAccess.View;
          (yield r.store.initialize({
            documentId: this.documentId,
            schema: o.EditorSchema.WRITING_BLOCKS_V1,
            access: u,
            bytes: c,
          }),
            s());
          let d = yield r.store.load(this.documentId);
          if ((s(), d === void 0))
            throw Error(`The downloaded document was not saved`);
          if (
            ((this.source = {
              documentSource: `cached`,
              persistence: {
                store: r.store,
                stored: d,
                offlineEditingAllowed: r.offlineEditingAllowed,
              },
            }),
            (this.currentEditor = this.openEditor(m(!1))),
            this.currentEditor.persistence === void 0)
          )
            throw Error(`This editor does not support persistent documents`);
          let p = this.currentEditor.snapshot();
          ((0, i.isVersionAtLeast)(110) &&
            p.synchronization !== void 0 &&
            this.acceptSynchronizationState(p.synchronization),
            p.status !== o.EditorSnapshotStatus.EDITABLE &&
              this.updateState({ schemaCompatible: !1, history: p.history }),
            this.setLocalParticipant(),
            s());
        });
      }
      failInitialDocument(e) {
        this.rejectInitialDocument !== void 0 &&
          (this.rejectInitialDocument(e),
          (this.rejectInitialDocument = void 0),
          (this.resolveInitialDocument = void 0));
      }
      openEditor(e) {
        let t = this.options.createEditor(
          Object.assign(
            {
              schema: o.EditorSchema.WRITING_BLOCKS_V1,
              initialState: e,
              debug: this.debug,
              onChange: (e) => this.handleEditorChange(e),
              onPresenceChange: (e) => this.handlePresenceChange(e),
              onSynchronizationChange: (e) => {
                !this.disposed &&
                  this.acceptSynchronizationState(e) &&
                  (this.controller === void 0
                    ? this.options.onStateChange(this.currentState)
                    : this.controller.handleEditorEvent({
                        kind: o.EditorEventKind.SYNCHRONIZATION,
                        change: void 0,
                        presence: void 0,
                        error: void 0,
                        synchronization: e,
                      }));
              },
            },
            this.source.documentSource === `cached`
              ? {
                  persistence: this.source.persistence,
                  onPersistenceChange: (e) => this.handlePersistenceChange(e),
                }
              : {},
          ),
        );
        if (t.status !== o.EditorOpenStatus.OPENED || t.engine === void 0)
          throw Error(t.error?.message ?? `Collaborative editor unavailable`);
        return t.engine;
      }
      setAuthenticatedParticipant(e) {
        var t, n;
        this.disposed ||
          e === void 0 ||
          ((this.localParticipantId = e.userId),
          (this.localDisplayName = e.displayName),
          (0, i.isVersionAtLeast)(191)
            ? (t = this.controller) == null || t.setLocalParticipant(e)
            : (n = this.controller) == null || n.setLocalUserId(e.userId),
          this.setLocalParticipant());
      }
      setLocalParticipant() {
        let e = this.currentEditor;
        if (this.localDisplayName === void 0 || e === void 0) return;
        let t = e.presenceSnapshot(),
          n = t.clients.find(
            (e) => e.clientId.value === t.localClientId.value,
          )?.state;
        e.setLocalPresence(
          Object.assign(Object.assign({}, n), {
            user: { name: this.localDisplayName, color: p },
          }),
        );
      }
      handleConnectionState(e) {
        if (this.disposed) return;
        e.failure !== void 0 &&
          this.rejectInitialDocument !== void 0 &&
          this.failInitialDocument(Error(e.failure.message));
        let t =
            this.currentState.optimistic &&
            (e.state === d.MultiplayerConnectionState.IDLE ||
              e.state === d.MultiplayerConnectionState.CONNECTING ||
              e.state === d.MultiplayerConnectionState.SYNCHRONIZING),
          n = this.currentEditor?.snapshot();
        ((0, i.isVersionAtLeast)(110) &&
          n?.synchronization !== void 0 &&
          this.acceptSynchronizationState(n.synchronization),
          this.updateState(
            Object.assign(
              {
                synchronized: e.synchronized,
                canEdit: t || e.canEdit,
                optimistic: t,
                schemaCompatible:
                  n === void 0 || n.status === o.EditorSnapshotStatus.EDITABLE,
                history: n?.history ?? this.currentState.history,
                error: e.failure?.message,
                failure: e.failure,
              },
              e.persistence === void 0 ? {} : { persistence: e.persistence },
            ),
          ));
      }
      replaceEditor(e) {
        return n.__awaiter(this, void 0, void 0, function* () {
          if (this.disposed) return;
          let t = this.editor;
          if (
            ((this.currentEditor = this.openEditor({
              kind: o.EditorInitialStateKind.UPDATE,
              update: e,
            })),
            (0, i.isVersionAtLeast)(110))
          ) {
            let e = this.currentEditor.snapshot().synchronization;
            e !== void 0 && this.acceptSynchronizationState(e);
          }
          (this.setLocalParticipant(), yield t.close());
        });
      }
      handleEditorChange(e) {
        var t;
        this.disposed ||
          ((0, i.isVersionAtLeast)(110) &&
            e.synchronization !== void 0 &&
            this.acceptSynchronizationState(e.synchronization),
          (t = this.controller) == null ||
            t.handleEditorEvent({
              kind: o.EditorEventKind.CHANGE,
              change: e,
              presence: void 0,
              error: void 0,
            }),
          this.updateState({
            history: e.history,
            schemaCompatible: e.status === o.EditorSnapshotStatus.EDITABLE,
          }),
          this.options.onChange(e));
      }
      acceptSynchronizationState(e) {
        return e.sequence < this.synchronizationSequence
          ? !1
          : ((this.synchronizationSequence = e.sequence),
            (this.currentState = Object.assign(
              Object.assign({}, this.currentState),
              { localEditsSynced: e.localEditsSynced },
            )),
            !0);
      }
      handlePresenceChange(e) {
        var t, n, r;
        this.disposed ||
          ((0, i.isVersionAtLeast)(185) &&
            this.currentEditor !== void 0 &&
            ((t = this.controller) == null ||
              t.setFacepilePresence(this.currentEditor.presenceSnapshot())),
          (n = this.debug) == null || n.record(`session`, `presence`, e),
          (r = this.controller) == null ||
            r.handleEditorEvent({
              kind: o.EditorEventKind.PRESENCE_CHANGE,
              change: void 0,
              presence: e,
              error: void 0,
            }),
          this.options.onPresenceChange(e));
      }
      handlePersistenceChange(e) {
        var t;
        (!this.disposed || e.closed) &&
          ((this.currentState = Object.assign(
            Object.assign({}, this.currentState),
            {
              persistence: e,
              canEdit:
                !this.disposed &&
                this.currentState.schemaCompatible &&
                e.canEdit,
            },
          )),
          this.disposed ||
            (t = this.controller) == null ||
            t.handleEditorEvent({
              kind: o.EditorEventKind.PERSISTENCE,
              change: void 0,
              presence: void 0,
              persistence: e,
              error: void 0,
            }),
          this.options.onStateChange(this.currentState));
      }
      updateState(e) {
        var t;
        this.disposed ||
          ((this.currentState = Object.assign(
            Object.assign({}, this.currentState),
            e,
          )),
          this.currentState.schemaCompatible ||
            (this.currentState = Object.assign(
              Object.assign({}, this.currentState),
              { canEdit: !1, optimistic: !1 },
            )),
          (t = this.debug) == null ||
            t.record(`session`, `state`, this.currentState),
          this.options.onStateChange(this.currentState));
      }
    };
  }),
  Wo = n((e, t) => {
    ((t.path = `collaborative_editor/src/storage/IndexedDBDocumentStore`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.openIndexedDBDocumentStore = void 0));
    var n = Yt(),
      r = Xt().getValdiRuntime(),
      i = nn(),
      a = tn(),
      o = `account`,
      s = `documents`,
      c = `checkpoints`,
      l = `updates`,
      u = [o, s, c, l],
      d = [o, s, l],
      f = class {
        constructor(e, t) {
          ((this.database = e),
            (this.generation = t),
            (this.queue = new a.DocumentStoreQueue()),
            (e.onversionchange = () => e.close()));
        }
        load(e) {
          return this.queue.run(() =>
            this.read(u, (t) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield x(t, e);
                return n === void 0 ? void 0 : C(t, n);
              }),
            ),
          );
        }
        initialize(e) {
          let { documentId: t, schema: r, access: i } = e,
            o = new Uint8Array([0, 0]).buffer,
            l = {
              documentId: t,
              bytes: (0, a.copyDocumentBytes)(e.bytes),
              authoritativeBytes: (0, a.copyDocumentBytes)(e.bytes),
              pendingLocalUpdate: o,
              savedSnapshot: o.slice(0),
            };
          return this.queue.run(() =>
            this.write(u, (e) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield x(e, t);
                if (n !== void 0) return C(e, n);
                ((0, a.requireDocumentSchema)(r),
                  (0, a.requireDocumentAccess)(i));
                let o = {
                  documentId: t,
                  schema: r,
                  access: i,
                  checkpointVersion: 1,
                  checkpointSequence: 0,
                  headSequence: 0,
                  hasLocalEdits: !1,
                };
                return (
                  yield _(e.objectStore(s).add(o)),
                  yield _(e.objectStore(c).add(l)),
                  C(e, o)
                );
              }),
            ),
          );
        }
        initializeDraft(e, t) {
          let r = (0, a.copyDocumentBytes)(t);
          return this.queue.run(() =>
            this.write(u, (t) =>
              n.__awaiter(this, void 0, void 0, function* () {
                if (
                  ((0, a.requireDocumentSchema)(e.schema),
                  (yield x(t, e.documentId)) !== void 0)
                )
                  throw Error(`The draft already exists.`);
                let n = Date.now(),
                  o = Object.assign(Object.assign({}, e), {
                    access: i.DocumentAccess.Edit,
                    checkpointVersion: 1,
                    checkpointSequence: 0,
                    headSequence: 0,
                    hasLocalEdits: !0,
                    hasPendingLocalChanges: !0,
                    createdAt: n,
                    updatedAt: n,
                  }),
                  l = {
                    documentId: e.documentId,
                    bytes: r,
                    authoritativeBytes: new Uint8Array([0, 0]).buffer,
                    pendingLocalUpdate: r.slice(0),
                    savedSnapshot: new Uint8Array([0, 0]).buffer,
                  };
                return (
                  yield _(t.objectStore(s).add(o)),
                  yield _(t.objectStore(c).add(l)),
                  C(t, o)
                );
              }),
            ),
          );
        }
        listDrafts() {
          return this.queue.run(() =>
            this.read([o, s], (e) =>
              n.__awaiter(this, void 0, void 0, function* () {
                return (yield _(e.objectStore(s).getAll())).flatMap((e) => {
                  let t = p(e);
                  return t === void 0 ? [] : [t];
                });
              }),
            ),
          );
        }
        getDraft(e) {
          return this.queue.run(() =>
            this.read([o, s], (t) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield x(t, e);
                return n === void 0 ? void 0 : p(n);
              }),
            ),
          );
        }
        listRecoverableDrafts(e) {
          return this.queue.run(() =>
            this.write(u, (t) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield _(t.objectStore(s).getAll()),
                  r = [];
                for (let i of n) {
                  let n = p(i);
                  if (n === void 0) continue;
                  let a = i.hasPendingLocalChanges !== !1;
                  (i.serverDocumentId !== void 0 &&
                    a &&
                    ((a = e(yield C(t, i))),
                    a ||
                      (yield _(
                        t.objectStore(s).put(
                          Object.assign(Object.assign({}, i), {
                            hasPendingLocalChanges: !1,
                          }),
                        ),
                      ))),
                    (i.serverDocumentId === void 0 ||
                      a ||
                      i.fileName !== i.lastSyncedFileName) &&
                      r.push(n));
                }
                return r;
              }),
            ),
          );
        }
        bindServerDocument(e, t) {
          return this.queue.run(() =>
            this.write([o, s], (r) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield S(r, e);
                if (n.fileName === void 0)
                  throw Error(`The local draft is not available.`);
                if (n.serverDocumentId !== void 0) return n.serverDocumentId;
                if ((yield x(r, t)) === void 0)
                  return (
                    yield _(
                      r.objectStore(s).put(
                        Object.assign(Object.assign({}, n), {
                          serverDocumentId: t,
                        }),
                      ),
                    ),
                    t
                  );
              }),
            ),
          );
        }
        updateDraft(e, t) {
          return this.queue.run(() =>
            this.write([o, s], (r) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield S(r, e);
                if (n.fileName === void 0)
                  throw Error(`The local draft is not available.`);
                yield _(
                  r.objectStore(s).put(
                    Object.assign(Object.assign(Object.assign({}, n), t), {
                      lastSyncedFileName:
                        t.lastSyncedFileName ?? n.lastSyncedFileName,
                      updatedAt: Date.now(),
                    }),
                  ),
                );
              }),
            ),
          );
        }
        deleteDraft(e) {
          return this.queue.run(() =>
            this.write(u, (t) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield x(t, e);
                if (n !== void 0) {
                  if (n.fileName === void 0)
                    throw Error(`The local draft is not available.`);
                  (yield _(t.objectStore(s).delete(n.documentId)),
                    yield _(t.objectStore(c).delete(n.documentId)),
                    yield _(
                      t
                        .objectStore(l)
                        .delete(
                          IDBKeyRange.bound(
                            [n.documentId, 0],
                            [n.documentId, 2 ** 53 - 1],
                          ),
                        ),
                    ));
                }
              }),
            ),
          );
        }
        append(e, t, n) {
          return this.appendUpdate(e, t, n, void 0);
        }
        acceptRemote(e, t, n) {
          return this.appendUpdate(
            e,
            t,
            n === i.DocumentAccess.View
              ? i.DocumentUpdateSource.AuthoritativeSnapshot
              : i.DocumentUpdateSource.Remote,
            n,
          );
        }
        setAccess(e, t) {
          return this.queue.run(() =>
            this.write([o, s], (r) =>
              n.__awaiter(this, void 0, void 0, function* () {
                (0, a.requireDocumentAccess)(t);
                let n = yield S(r, e);
                yield _(
                  r
                    .objectStore(s)
                    .put(Object.assign(Object.assign({}, n), { access: t })),
                );
              }),
            ),
          );
        }
        checkpoint(e, t, r, i, o, d, f) {
          let p = {
            documentId: e,
            bytes: (0, a.copyDocumentBytes)(i),
            authoritativeBytes: (0, a.copyDocumentBytes)(o),
            pendingLocalUpdate: (0, a.copyDocumentBytes)(d),
            savedSnapshot: (0, a.copyDocumentBytes)(f),
          };
          return this.queue.run(() =>
            this.write(u, (i) =>
              n.__awaiter(this, void 0, void 0, function* () {
                let n = yield S(i, e);
                if (n.checkpointVersion !== t) return !1;
                (0, a.requireCheckpointSequence)(n, r);
                let o = (0, a.nextDocumentSequence)(n.checkpointVersion);
                return (
                  yield _(
                    i.objectStore(c).put(
                      Object.assign(Object.assign({}, p), {
                        documentId: n.documentId,
                      }),
                    ),
                  ),
                  yield _(
                    i.objectStore(s).put(
                      Object.assign(Object.assign({}, n), {
                        checkpointVersion: o,
                        checkpointSequence: r,
                      }),
                    ),
                  ),
                  yield _(
                    i
                      .objectStore(l)
                      .delete(
                        IDBKeyRange.bound([n.documentId, 0], [n.documentId, r]),
                      ),
                  ),
                  !0
                );
              }),
            ),
          );
        }
        flush() {
          return this.queue.flush();
        }
        clear() {
          return this.queue.clear(() =>
            n.__awaiter(this, void 0, void 0, function* () {
              try {
                yield this.write(u, (e) =>
                  n.__awaiter(this, void 0, void 0, function* () {
                    let t = {
                      id: 1,
                      generation: (0, a.nextDocumentSequence)(this.generation),
                    };
                    (yield _(e.objectStore(o).put(t)),
                      yield _(e.objectStore(s).clear()),
                      yield _(e.objectStore(c).clear()),
                      yield _(e.objectStore(l).clear()));
                  }),
                );
              } finally {
                this.database.close();
              }
            }),
          );
        }
        close() {
          return this.queue.close(() =>
            Promise.resolve().then(() => this.database.close()),
          );
        }
        appendUpdate(e, t, r, o) {
          let c = (0, a.copyDocumentBytes)(t);
          return this.queue.run(() =>
            this.write(d, (t) =>
              n.__awaiter(this, void 0, void 0, function* () {
                ((0, a.requireDocumentSource)(r),
                  o !== void 0 && (0, a.requireDocumentAccess)(o));
                let n = yield S(t, e),
                  u = (0, a.nextDocumentSequence)(n.headSequence),
                  d = {
                    documentId: n.documentId,
                    sequence: u,
                    bytes: c,
                    source: r,
                  };
                yield _(t.objectStore(l).add(d));
                let f = Object.assign(Object.assign({}, n), {
                  access: o ?? n.access,
                  headSequence: u,
                  updatedAt: Date.now(),
                  hasLocalEdits:
                    n.hasLocalEdits || r === i.DocumentUpdateSource.Local,
                  hasPendingLocalChanges:
                    r === i.DocumentUpdateSource.Local ||
                    n.hasPendingLocalChanges,
                });
                return (yield _(t.objectStore(s).put(f)), u);
              }),
            ),
          );
        }
        read(e, t) {
          return this.runTransaction(
            this.database.transaction(e, `readonly`),
            t,
          );
        }
        write(e, t) {
          return this.runTransaction(g(this.database, e), t);
        }
        runTransaction(e, t) {
          return v(e, () =>
            n.__awaiter(this, void 0, void 0, function* () {
              if ((yield b(e)) !== this.generation)
                throw Error(`Document store was cleared by another owner.`);
              return t(e);
            }),
          );
        }
      };
    function p(e) {
      return e.fileName === void 0
        ? void 0
        : {
            documentId: e.documentId,
            fileName: e.fileName,
            directoryId: e.directoryId,
            serverDocumentId: e.serverDocumentId,
            lastSyncedFileName: e.lastSyncedFileName,
            createdAt: e.createdAt,
            updatedAt: e.updatedAt,
          };
    }
    function m(e) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let t = (0, a.documentStoreName)(e);
        if (typeof indexedDB > `u`)
          throw Error(
            `Persistent document storage is unavailable in this browser.`,
          );
        let r = yield h(t);
        try {
          let e = g(r, [o]);
          return new f(
            r,
            yield v(e, () =>
              n.__awaiter(this, void 0, void 0, function* () {
                let t = e.objectStore(o),
                  n = yield _(t.get(1));
                if (n === void 0) {
                  let e = { id: 1, generation: 1 };
                  return (yield _(t.add(e)), e.generation);
                }
                return y(n);
              }),
            ),
          );
        } catch (e) {
          throw (r.close(), e);
        }
      });
    }
    e.openIndexedDBDocumentStore = m;
    function h(e) {
      return new Promise((t, n) => {
        let r = indexedDB.open(e, 3),
          i = !1;
        ((r.onupgradeneeded = (e) => {
          let t = r.result;
          e.oldVersion === 0 &&
            (t.createObjectStore(o, { keyPath: `id` }),
            t.createObjectStore(s, { keyPath: `documentId` }),
            t.createObjectStore(c, { keyPath: `documentId` }),
            t
              .createObjectStore(l, { keyPath: [`documentId`, `sequence`] })
              .createIndex(`documentId`, `documentId`));
          let n = r.transaction;
          if (n === null)
            throw Error(`Document storage upgrade transaction is unavailable.`);
          n.objectStore(s).createIndex(`serverDocumentId`, `serverDocumentId`, {
            unique: !0,
          });
        }),
          (r.onblocked = () => {
            ((i = !0),
              n(
                Error(
                  `Document storage upgrade is blocked by another browser tab.`,
                ),
              ));
          }),
          (r.onerror = () =>
            n(r.error ?? Error(`Could not open document storage.`))),
          (r.onsuccess = () => {
            i ? r.result.close() : t(r.result);
          }));
      });
    }
    function g(e, t) {
      try {
        return e.transaction(t, `readwrite`, { durability: `strict` });
      } catch (n) {
        if (n instanceof TypeError) return e.transaction(t, `readwrite`);
        throw n;
      }
    }
    function _(e) {
      return new Promise((t, n) => {
        ((e.onsuccess = () => t(e.result)),
          (e.onerror = () =>
            n(e.error ?? Error(`Document storage request failed.`))));
      });
    }
    function v(e, t) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let n = new Promise((t) => {
            ((e.oncomplete = () => t(void 0)),
              (e.onabort = () =>
                t(
                  e.error ?? Error(`Document storage transaction was aborted.`),
                )));
          }),
          i;
        try {
          i = yield t();
        } catch (t) {
          try {
            e.abort();
          } catch (e) {
            (e instanceof DOMException && e.name === `InvalidStateError`) ||
              (r.isLoggingEnabled &&
                console.warn(
                  `Could not abort the failed document storage transaction.`,
                  e,
                ));
          }
          throw (yield n, t);
        }
        let a = yield n;
        if (a !== void 0) throw a;
        return i;
      });
    }
    function y(e) {
      if (typeof e != `object` || !e)
        throw Error(`Document storage account metadata is missing.`);
      let t = e;
      return ((0, a.requireStoreGeneration)(t.generation), t.generation);
    }
    function b(e) {
      return n.__awaiter(this, void 0, void 0, function* () {
        return y(yield _(e.objectStore(o).get(1)));
      });
    }
    function x(e, t) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let n = e.objectStore(s),
          r =
            (yield _(n.get(t))) ??
            (yield _(n.index(`serverDocumentId`).get(t)));
        if (r === void 0) return;
        if (typeof r != `object` || !r)
          throw Error(`Stored document recovery data is inconsistent.`);
        let i = r;
        if (i.documentId !== t && i.serverDocumentId !== t)
          throw Error(
            `Stored document identity does not match its recovery data.`,
          );
        return (
          (0, a.requireDocumentSchema)(i.schema),
          (0, a.requireDocumentAccess)(i.access),
          (0, a.requireDocumentStorageState)(i),
          i
        );
      });
    }
    function S(e, t) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let n = yield x(e, t);
        if (n === void 0) throw Error(`Document is not available offline.`);
        return n;
      });
    }
    function C(e, t) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let n = yield _(e.objectStore(c).get(t.documentId));
        if (typeof n != `object` || !n)
          throw Error(`Stored document checkpoint is missing.`);
        let r = n;
        if (
          r.documentId !== t.documentId ||
          !(r.bytes instanceof ArrayBuffer) ||
          !(r.authoritativeBytes instanceof ArrayBuffer) ||
          (r.pendingLocalUpdate !== void 0 &&
            !(r.pendingLocalUpdate instanceof ArrayBuffer)) ||
          (r.savedSnapshot !== void 0 &&
            !(r.savedSnapshot instanceof ArrayBuffer))
        )
          throw Error(`Stored document checkpoint contains invalid bytes.`);
        let i = yield _(
          e.objectStore(l).index(`documentId`).getAll(t.documentId),
        );
        return Object.assign(
          Object.assign(
            {},
            (0, a.requireStoredDocument)(
              Object.assign(Object.assign({}, t), {
                checkpoint: new Uint8Array(r.bytes),
                authoritativeCheckpoint: new Uint8Array(r.authoritativeBytes),
                pendingLocalUpdate:
                  r.pendingLocalUpdate === void 0
                    ? void 0
                    : new Uint8Array(r.pendingLocalUpdate),
                savedSnapshot:
                  r.savedSnapshot === void 0
                    ? void 0
                    : new Uint8Array(r.savedSnapshot),
                journal: i.map((e) => {
                  if (typeof e != `object` || !e)
                    throw Error(
                      `Stored document update journal is incomplete.`,
                    );
                  let n = e;
                  if (
                    n.documentId !== t.documentId ||
                    !(n.bytes instanceof ArrayBuffer)
                  )
                    throw Error(
                      `Stored document update journal contains invalid bytes.`,
                    );
                  return {
                    sequence: n.sequence,
                    bytes: new Uint8Array(n.bytes),
                    source: n.source,
                  };
                }),
              }),
            ),
          ),
          {
            fileName: t.fileName,
            directoryId: t.directoryId,
            serverDocumentId:
              t.fileName === void 0 ? t.documentId : t.serverDocumentId,
          },
        );
      });
    }
  }),
  Go = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/BrowserDocumentPersistence`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.deleteWebDocumentDraft =
        e.updateWebDocumentDraft =
        e.getWebDocumentDraft =
        e.listWebDocumentDrafts =
        e.clearWebDocumentAccount =
        e.cacheWebDocument =
        e.openPersistentBrowserSession =
          void 0));
    var n = Yt(),
      r = Xt().getValdiRuntime(),
      i = Qt(),
      a = nn(),
      o = tn(),
      s = Wo(),
      c = Uo(),
      l = Ro(),
      u = Zt(),
      d;
    (function (e) {
      ((e[(e.Changed = 0)] = `Changed`), (e[(e.Cleared = 1)] = `Cleared`));
    })((d ||= {}));
    function f(e) {
      return typeof BroadcastChannel > `u`
        ? void 0
        : new BroadcastChannel((0, o.documentStoreName)(e));
    }
    function p(e, t) {
      try {
        e?.postMessage(t);
      } catch {
        r.isLoggingEnabled &&
          console.warn(
            `Document storage notification could not be delivered; refresh on focus remains available`,
          );
      }
    }
    var m = class {
      constructor(e, t, n, r) {
        ((this.signal = t),
          (this.onInactive = n),
          (this.active = !0),
          (this.onAbort = () => {
            this.active && (this.stopObserving(), this.onInactive());
          }),
          this.requireActive(),
          (this.channel = f(e)),
          t.addEventListener(`abort`, this.onAbort, { once: !0 }),
          this.channel !== void 0 &&
            (this.channel.onmessage = (e) => {
              if (!this.active) return;
              let t = e.data;
              if (typeof t != `object` || !t) return;
              let n = t;
              n.kind === d.Cleared
                ? this.onAbort()
                : n.kind === d.Changed &&
                  typeof n.documentId == `string` &&
                  r(n.documentId);
            }));
      }
      requireActive() {
        if (!this.active || this.signal.aborted)
          throw new i.DocumentPersistenceFailure({
            kind: a.DocumentPersistenceErrorKind.HostUnavailable,
            message: `An active host account is required to open or cache this document.`,
          });
      }
      stopObserving() {
        ((this.active = !1),
          this.signal.removeEventListener(`abort`, this.onAbort));
      }
      close() {
        var e;
        (this.stopObserving(), (e = this.channel) == null || e.close());
      }
    };
    function h(e, t) {
      let r = (e) => p(t, { kind: d.Changed, documentId: e });
      return {
        load: (t) => e.load(t),
        initializeDraft: (t, i) =>
          n.__awaiter(this, void 0, void 0, function* () {
            let n = yield e.initializeDraft(t, i);
            return (r(t.documentId), n);
          }),
        listDrafts: () => e.listDrafts(),
        getDraft: (t) => e.getDraft(t),
        listRecoverableDrafts: (t) => e.listRecoverableDrafts(t),
        bindServerDocument: (t, i) =>
          n.__awaiter(this, void 0, void 0, function* () {
            let n = yield e.bindServerDocument(t, i);
            return (r(t), n);
          }),
        updateDraft: (t, i) =>
          n.__awaiter(this, void 0, void 0, function* () {
            (yield e.updateDraft(t, i), r(t));
          }),
        deleteDraft: (t) =>
          n.__awaiter(this, void 0, void 0, function* () {
            (yield e.deleteDraft(t), r(t));
          }),
        initialize: (t) =>
          n.__awaiter(this, void 0, void 0, function* () {
            let n = yield e.initialize(t);
            return (r(t.documentId), n);
          }),
        append: (t, i, a) =>
          n.__awaiter(this, void 0, void 0, function* () {
            let n = yield e.append(t, i, a);
            return (r(t), n);
          }),
        acceptRemote: (t, i, a) =>
          n.__awaiter(this, void 0, void 0, function* () {
            let n = yield e.acceptRemote(t, i, a);
            return (r(t), n);
          }),
        setAccess: (t, i) =>
          n.__awaiter(this, void 0, void 0, function* () {
            (yield e.setAccess(t, i), r(t));
          }),
        checkpoint: (t, i, a, o, s, c, l) =>
          n.__awaiter(this, void 0, void 0, function* () {
            let n = yield e.checkpoint(t, i, a, o, s, c, l);
            return (n && r(t), n);
          }),
        flush: () => e.flush(),
        clear: () =>
          n.__awaiter(this, void 0, void 0, function* () {
            (yield e.clear(), p(t, { kind: d.Cleared, documentId: void 0 }));
          }),
        close: () => e.close(),
      };
    }
    function g(e, t) {
      var o;
      return n.__awaiter(this, void 0, void 0, function* () {
        let n,
          d,
          f,
          p = !1,
          g = e.documentId,
          _ = () => {
            if (f === void 0) {
              if (d === void 0) {
                p = !0;
                return;
              }
              d.refreshFromStore().catch(() => {
                r.isLoggingEnabled &&
                  console.warn(
                    `Document changes from another owner could not be loaded`,
                  );
              });
            }
          },
          v = new m(
            e.account,
            e.accountSignal,
            () => {
              d?.close().catch(() => {
                r.isLoggingEnabled &&
                  console.warn(`Document cleanup failed after account exit`);
              });
            },
            (e) => {
              e === g && _();
            },
          );
        try {
          ((n = yield (0, s.openIndexedDBDocumentStore)(e.account)),
            v.requireActive());
          let r =
            t === void 0
              ? yield n.load(e.documentId)
              : yield n.initializeDraft(t, (0, l.initialWritingBlockUpdate)());
          if (r === void 0 && e.documentId.startsWith(`draft_`))
            throw new i.DocumentPersistenceFailure({
              kind: a.DocumentPersistenceErrorKind.NotDownloaded,
              message: `The local draft could not be found on this device.`,
            });
          (v.requireActive(), (g = r?.documentId ?? e.documentId));
          let o = h(n, v.channel);
          if (
            ((d = new c.BrowserMultiplayerSession(
              Object.assign(
                Object.assign(
                  Object.assign(
                    Object.assign(
                      Object.assign(
                        Object.assign(
                          {
                            documentId: r?.serverDocumentId ?? e.documentId,
                            optimistic:
                              r?.fileName !== void 0 &&
                              r.serverDocumentId === void 0,
                            production: e.production,
                          },
                          (0, u.isVersionAtLeast)(191)
                            ? { participantIdentity: e.participantIdentity }
                            : {},
                        ),
                        {
                          request: e.request,
                          requestAdmission: e.requestAdmission,
                        },
                      ),
                      e.debug === void 0 ? {} : { debug: e.debug },
                    ),
                    { createEditor: e.createEditor },
                  ),
                  e.rewriteEndpoint === void 0
                    ? {}
                    : { rewriteEndpoint: e.rewriteEndpoint },
                ),
                {
                  onChange: e.onChange,
                  onPresenceChange: e.onPresenceChange,
                  onPresenceActivity: e.onPresenceActivity,
                  onStateChange: e.onStateChange,
                  onParticipantsChange: e.onParticipantsChange,
                  onFacepileChange: (t) => {
                    var n;
                    (0, u.isVersionAtLeast)(185) &&
                      ((n = e.onFacepileChange) == null || n.call(e, t));
                  },
                },
              ),
              r === void 0
                ? {
                    documentSource: `download`,
                    initialization: {
                      store: o,
                      offlineEditingAllowed: e.offlineEditingAllowed,
                      requireActive: () => v.requireActive(),
                    },
                  }
                : {
                    documentSource: `cached`,
                    draft:
                      r.fileName === void 0
                        ? void 0
                        : { store: o, requireActive: () => v.requireActive() },
                    persistence: {
                      store: o,
                      stored: r,
                      offlineEditingAllowed: e.offlineEditingAllowed,
                    },
                  },
            )),
            r?.fileName !== void 0 &&
              r.serverDocumentId !== void 0 &&
              (yield d.bindServerDocument(r.serverDocumentId)),
            r === void 0 &&
              (d.connect(),
              yield d.waitForInitialDocument(),
              v.requireActive()),
            d.editor.persistence === void 0)
          )
            throw new i.DocumentPersistenceFailure({
              kind: a.DocumentPersistenceErrorKind.HostUnavailable,
              message: `This editor does not support persistent documents.`,
            });
          (v.requireActive(),
            p && (yield d.refreshFromStore(), v.requireActive()));
        } catch (e) {
          v.stopObserving();
          try {
            try {
              yield d?.close();
            } finally {
              yield n?.close();
            }
          } catch {
            r.isLoggingEnabled &&
              console.warn(
                `Document resources could not be released after opening failed`,
              );
          } finally {
            v.close();
          }
          throw e;
        }
        let y = d.close.bind(d);
        return (
          (d.close = () => {
            var e;
            return f === void 0
              ? (globalThis.removeEventListener(`focus`, _),
                (e = globalThis.document) == null ||
                  e.removeEventListener(`visibilitychange`, _),
                v.stopObserving(),
                (f = y().finally(() => v.close())),
                f)
              : f;
          }),
          globalThis.addEventListener(`focus`, _),
          (o = globalThis.document) == null ||
            o.addEventListener(`visibilitychange`, _),
          d
        );
      });
    }
    e.openPersistentBrowserSession = g;
    function _(e, t, r) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let n = new m(
            e,
            r,
            () => void 0,
            () => void 0,
          ),
          i = Object.assign(Object.assign({}, t), {
            bytes: new Uint8Array(t.bytes),
          }),
          a;
        try {
          ((a = yield (0, s.openIndexedDBDocumentStore)(e)),
            n.requireActive(),
            yield a.initialize(i),
            n.requireActive(),
            yield a.acceptRemote(i.documentId, i.bytes, i.access),
            yield a.flush(),
            n.requireActive(),
            p(n.channel, { kind: d.Changed, documentId: i.documentId }));
        } finally {
          (n.close(), yield a?.close());
        }
      });
    }
    e.cacheWebDocument = _;
    function v(e) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let t = f(e),
          n;
        try {
          ((n = yield (0, s.openIndexedDBDocumentStore)(e)),
            yield n.clear(),
            p(t, { kind: d.Cleared, documentId: void 0 }));
        } finally {
          (t?.close(), yield n?.close());
        }
      });
    }
    e.clearWebDocumentAccount = v;
    function y(e, t, n) {
      return C(e, t, (e) => e.listRecoverableDrafts(n));
    }
    e.listWebDocumentDrafts = y;
    function b(e, t, n) {
      return C(e, n, (e) => e.getDraft(t));
    }
    e.getWebDocumentDraft = b;
    function x(e, t, r, i) {
      return n.__awaiter(this, void 0, void 0, function* () {
        if (!r.fileName.trim()) throw Error(`A draft name is required`);
        yield C(e, i, (e) => e.updateDraft(t, r));
      });
    }
    e.updateWebDocumentDraft = x;
    function S(e, t, r) {
      return n.__awaiter(this, void 0, void 0, function* () {
        yield C(e, r, (e) => e.deleteDraft(t));
      });
    }
    e.deleteWebDocumentDraft = S;
    function C(e, t, r) {
      return n.__awaiter(this, void 0, void 0, function* () {
        let n = new m(
            e,
            t,
            () => void 0,
            () => void 0,
          ),
          i;
        try {
          ((i = yield (0, s.openIndexedDBDocumentStore)(e)), n.requireActive());
          let t = yield r(h(i, n.channel));
          return (n.requireActive(), t);
        } finally {
          (n.close(), yield i?.close());
        }
      });
    }
  }),
  Ko = n((e, t) => {
    ((t.path = `chatgpt_multiplayer/src/WebEntry`),
      Object.defineProperty(e, "__esModule", { value: !0 }),
      (e.deleteWebDocumentDraft =
        e.updateWebDocumentDraft =
        e.getWebDocumentDraft =
        e.listWebDocumentDrafts =
        e.createMultiplayerDraftSession =
        e.clearWebDocumentAccount =
        e.cacheWebDocument =
        e.openMultiplayerDocumentSession =
        e.createMultiplayerDocumentSession =
          void 0));
    var n = rn(),
      r = Uo(),
      i = Go();
    function a(e) {
      return new r.BrowserMultiplayerSession(e, { documentSource: `memory` });
    }
    e.createMultiplayerDocumentSession = a;
    function o(e) {
      return (0, i.openPersistentBrowserSession)(e, void 0);
    }
    e.openMultiplayerDocumentSession = o;
    function s(e, t, n) {
      return (0, i.cacheWebDocument)(e, t, n);
    }
    e.cacheWebDocument = s;
    function c(e) {
      return (0, i.clearWebDocumentAccount)(e);
    }
    e.clearWebDocumentAccount = c;
    function l(e) {
      if (!/^draft_[A-Za-z0-9_-]+$/.test(e.documentId) || !e.fileName.trim())
        throw Error(`A local draft identity and name are required`);
      return (0, i.openPersistentBrowserSession)(e, {
        documentId: e.documentId,
        schema: n.EditorSchema.WRITING_BLOCKS_V1,
        fileName: e.fileName,
        directoryId: e.directoryId,
      });
    }
    e.createMultiplayerDraftSession = l;
    function u(e, t, n) {
      return (0, i.listWebDocumentDrafts)(e, t, n);
    }
    e.listWebDocumentDrafts = u;
    function d(e, t, n) {
      return (0, i.getWebDocumentDraft)(e, t, n);
    }
    e.getWebDocumentDraft = d;
    function f(e, t, n, r) {
      return (0, i.updateWebDocumentDraft)(e, t, n, r);
    }
    e.updateWebDocumentDraft = f;
    function p(e, t, n) {
      return (0, i.deleteWebDocumentDraft)(e, t, n);
    }
    e.deleteWebDocumentDraft = p;
  }),
  qo,
  Jo,
  Yo;
function Xo() {
  return (Xo = e(() => {
    ((qo = sn()),
      (Jo = Ko()),
      (Yo = class e {
        options;
        account;
        signal;
        session = null;
        currentState = null;
        isInitialized = !1;
        hasReportedIncompatibility = !1;
        lifetime = new AbortController();
        closePromise = null;
        stateListeners = new Set();
        editorChangeListeners = new Set();
        editorPresenceListeners = new Set();
        editorPresenceActivityListeners = new Set();
        participantListeners = new Set();
        facepileListeners = new Set();
        constructor(e, t) {
          ((this.options = e),
            (this.account = t),
            (this.signal =
              e.signal == null
                ? this.lifetime.signal
                : AbortSignal.any([e.signal, this.lifetime.signal])));
        }
        static create(t) {
          t.signal?.throwIfAborted();
          let n = new e(t);
          return (
            (n.session = (0, Jo.createMultiplayerDocumentSession)(
              n.sessionOptions(),
            )),
            n.updateState(n.session.state),
            n
          );
        }
        static async open({
          account: t,
          accountSignal: n,
          offlineEditingAllowed: r,
          ...i
        }) {
          n.throwIfAborted();
          let a = new e({ ...i, signal: n }, t);
          if (typeof indexedDB > `u`)
            a.session = (0, Jo.createMultiplayerDocumentSession)(
              a.sessionOptions(),
            );
          else
            try {
              a.session = await (0, Jo.openMultiplayerDocumentSession)({
                ...a.sessionOptions(),
                documentId: i.documentId,
                account: t,
                accountSignal: n,
                offlineEditingAllowed: r,
              });
            } catch (e) {
              if (
                n.aborted ||
                !(e instanceof DOMException && e.name === `SecurityError`)
              )
                throw e;
              a.session = (0, Jo.createMultiplayerDocumentSession)(
                a.sessionOptions(),
              );
            }
          return (
            n.aborted && (await a.destroy(), n.throwIfAborted()),
            a.updateState(a.session.state),
            a
          );
        }
        get editor() {
          return this.activeSession.editor;
        }
        get state() {
          return this.currentState;
        }
        getSnapshot = () => this.currentState;
        get initialized() {
          return this.isInitialized;
        }
        get participants() {
          return this.session?.participants;
        }
        getFacepileData() {
          return this.session == null
            ? Promise.reject(Error(`The multiplayer document is closed.`))
            : this.session.getFacepileData();
        }
        refreshFacepileData() {
          return this.session == null
            ? Promise.reject(Error(`The multiplayer document is closed.`))
            : this.session.refreshFacepileData();
        }
        subscribeToFacepile(e) {
          return (
            this.facepileListeners.add(e),
            () => {
              this.facepileListeners.delete(e);
            }
          );
        }
        get debugCapture() {
          return this.options.debug;
        }
        connect(e = this.options.documentId) {
          (this.signal.throwIfAborted(),
            this.options.onConnect?.(e),
            this.activeSession.connect(e));
        }
        async save(e) {
          let t = e == null ? this.signal : AbortSignal.any([e, this.signal]);
          if (
            (t.throwIfAborted(),
            await this.activeSession.flushLocalWrites(),
            t.throwIfAborted(),
            await new Promise((e, n) => {
              let r = () => {
                  (clearTimeout(u), s(), t.removeEventListener(`abort`, a));
                },
                i = (e) => {
                  (r(), n(e));
                },
                a = () => i(t.reason),
                o = () => {
                  t.aborted
                    ? i(t.reason)
                    : this.state?.schemaCompatible === !1
                      ? i(
                          Error(
                            `The multiplayer document schema is incompatible.`,
                          ),
                        )
                      : this.state?.error != null &&
                          !this.state.failure?.retryable
                        ? i(Error(this.state.error))
                        : this.state?.synchronized &&
                          this.state.localEditsSynced &&
                          (r(), e());
                },
                s = this.subscribeState(o),
                c = 30,
                l = () => {
                  (--c,
                    c === 0
                      ? i(
                          Error(
                            `The multiplayer document did not finish syncing.`,
                          ),
                        )
                      : (u = setTimeout(l, 1e3)));
                },
                u = setTimeout(l, 1e3);
              (t.addEventListener(`abort`, a, { once: !0 }), o());
            }),
            t.throwIfAborted(),
            this.state?.error != null && !this.state.failure?.retryable)
          )
            throw Error(this.state.error);
        }
        retry() {
          if (
            this.state?.failure?.reason ===
            qo.MultiplayerFailureReason.LOCAL_PERSISTENCE
          ) {
            this.activeSession
              .flushLocalWrites()
              .then(() => {
                this.signal.aborted || this.connect();
              })
              .catch(() => void 0);
            return;
          }
          this.connect();
        }
        reportActivity() {
          this.activeSession.reportActivity();
        }
        subscribeState = (e) => (
          this.stateListeners.add(e),
          () => {
            this.stateListeners.delete(e);
          }
        );
        subscribeToEditorChanges(e) {
          return (
            this.editorChangeListeners.add(e),
            () => {
              this.editorChangeListeners.delete(e);
            }
          );
        }
        subscribeToEditorPresence(e) {
          return (
            this.editorPresenceListeners.add(e),
            () => {
              this.editorPresenceListeners.delete(e);
            }
          );
        }
        subscribeToEditorPresenceActivity(e) {
          return (
            this.editorPresenceActivityListeners.add(e),
            () => {
              this.editorPresenceActivityListeners.delete(e);
            }
          );
        }
        subscribeToParticipants(e) {
          return (
            this.participantListeners.add(e),
            () => {
              this.participantListeners.delete(e);
            }
          );
        }
        destroy() {
          if (this.closePromise != null) return this.closePromise;
          let e = this.session;
          ((this.closePromise = Promise.resolve().then(() => e?.close())),
            this.lifetime.abort(),
            (this.session = null),
            (this.currentState = null),
            (this.isInitialized = !1));
          for (let e of this.stateListeners) e();
          for (let e of this.participantListeners) e();
          return (
            this.stateListeners.clear(),
            this.editorChangeListeners.clear(),
            this.editorPresenceListeners.clear(),
            this.editorPresenceActivityListeners.clear(),
            this.participantListeners.clear(),
            this.facepileListeners.clear(),
            this.closePromise
          );
        }
        get activeSession() {
          if (this.session == null)
            throw Error(`The multiplayer document is not open.`);
          return this.session;
        }
        sessionOptions() {
          let {
            signal: e,
            onConnect: t,
            onSchemaIncompatible: n,
            ...r
          } = this.options;
          return {
            ...r,
            onChange: (e) => {
              for (let t of this.editorChangeListeners) t(e);
            },
            onPresenceChange: (e) => {
              for (let t of this.editorPresenceListeners) t(e);
            },
            onPresenceActivity: (e) => {
              for (let t of this.editorPresenceActivityListeners) t(e);
            },
            onStateChange: (e) => this.updateState(e),
            onParticipantsChange: () => {
              for (let e of this.participantListeners) e();
            },
            onFacepileChange: (e) => {
              for (let t of this.facepileListeners) t(e);
            },
          };
        }
        updateState(e) {
          if (this.signal.aborted) return;
          let t = this.isInitialized;
          ((this.currentState = e),
            (this.isInitialized =
              this.isInitialized ||
              e.canEdit ||
              e.synchronized ||
              e.optimistic ||
              e.persistence != null ||
              !e.schemaCompatible),
            !e.schemaCompatible &&
              !this.hasReportedIncompatibility &&
              ((this.hasReportedIncompatibility = !0),
              this.options.onSchemaIncompatible?.(
                t ? `remote_update` : `initial_load`,
              )));
          for (let e of this.stateListeners) e();
        }
      }));
  }))();
}
var Zo, Qo;
function $o() {
  return ($o = e(() => {
    ((Zo = en()),
      oe(),
      h(),
      (Qo = a(l, ({ documentId: e }) => new Zo.EditorDebugCapture(e), {
        autoDispose: !1,
      })));
  }))();
}
async function es(e) {
  let { chatGptApiBaseUrl: t } = await e.query.fetch(y);
  return { production: t == null || new URL(t).hostname === `chatgpt.com` };
}
function ts() {
  return (ts = e(() => {
    Te();
  }))();
}
async function ns(e, t, n, r, i) {
  return Yo.open({
    ...(await is(e, t, n, r, i)),
    documentId: t,
    account: n,
    accountSignal: r,
    offlineEditingAllowed: !0,
  });
}
async function rs(e, t, n, r, i) {
  return Yo.create({
    ...(await is(e, t, n, r)),
    optimistic: !0,
    initialState: i,
    signal: r,
  });
}
async function is(e, t, n, r, a) {
  r.throwIfAborted();
  let o = await es(e);
  r.throwIfAborted();
  let c = () => {
    if (
      (r.throwIfAborted(), e.get(le) !== n.accountId || e.get(me) !== n.userId)
    )
      throw new DOMException(`The document account changed`, `AbortError`);
  };
  c();
  let l =
      !o.production || S(e, `1575482218`)
        ? e.get(Qo, { ...n, documentId: t })
        : void 0,
    u = async ({ documentId: e, failedConnectionGrant: t }) => {
      c();
      let i = {
        parameters: { path: { document_id: e } },
        additionalHeaders: { "ChatGPT-Account-ID": n.accountId },
        signal: r,
        isExpectedError: () => !0,
      };
      try {
        let e =
          t == null
            ? await s.safeGet(
                `/multiplayer/documents/{document_id}/admission`,
                i,
              )
            : await s.safePost(
                `/multiplayer/documents/{document_id}/admission`,
                { ...i, requestBody: { failed_connection_grant: t } },
              );
        return (c(), e);
      } catch (e) {
        throw (
          (r.aborted || (e instanceof DOMException && e.name === `AbortError`)
            ? pe.debug
            : pe.warning)(`Failed to request multiplayer document admission`, {
            safe: {
              refresh: t != null,
              status: e instanceof de ? e.status : void 0,
            },
            sensitive: { error: e },
          }),
          e instanceof de
            ? (e.status === 404 &&
                e.errorCode === `multiplayer_owner_disabled` &&
                (c(), a?.()),
              new as.BrowserMultiplayerAdmissionError(e.status))
            : e
        );
      }
    };
  return {
    ...o,
    createEditor: wa,
    debug: l,
    onConnect: (e) => {
      e != null && l?.setDocumentId(e);
    },
    requestAdmission: u,
    request: async (e) => {
      let t =
        /^\/backend-api\/multiplayer\/documents\/([A-Za-z0-9_-]{1,512})\/admission\?transport=kubernetes$/.exec(
          e,
        );
      if (t == null) throw new as.BrowserMultiplayerAdmissionError(400);
      return u({ documentId: t[1], failedConnectionGrant: void 0 });
    },
    onSchemaIncompatible: (t) => {
      i(e, Pe, {
        surface: Me.CHATGPT_USER_FACING_ERROR_SURFACE_CHATGPT,
        format: Ut.CHATGPT_USER_FACING_ERROR_FORMAT_INLINE,
        severity: st.CHATGPT_USER_FACING_ERROR_SEVERITY_INFO,
        errorCode: `unsupported_document_schema`,
        presentationId: `multiplayer_document_incompatible`,
        operation: t,
      });
    },
  };
}
var as;
function os() {
  return (os = e(() => {
    (Qe(),
      Oo(),
      (as = No()),
      Xo(),
      ge(),
      u(),
      C(),
      _(),
      re(),
      ue(),
      $o(),
      ts());
  }))();
}
export {
  Ca as a,
  sn as c,
  Sa as i,
  os as n,
  Oo as o,
  ns as r,
  cn as s,
  rs as t,
};
//# sourceMappingURL=document-session-f9cca6294b57.js.map
