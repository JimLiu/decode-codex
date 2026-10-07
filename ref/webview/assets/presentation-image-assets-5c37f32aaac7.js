import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import { Lun as n } from "./app-shared-122c56612a72.js";
import {
  $qn as r,
  HGn as i,
  Hqn as a,
  OGn as o,
  Qqn as s,
  Sqn as c,
  TJn as l,
  UGn as u,
  Uqn as d,
  VGn as f,
  Vqn as p,
  WGn as m,
  Xqn as h,
  Zqn as g,
  _Jn as _,
  dJn as v,
  fGn as y,
  iJn as b,
  lJn as x,
  qqn as S,
  sJn as C,
  vGn as ee,
  wJn as te,
  yGn as ne,
  yKn as w,
  zqn as re,
} from "./app-initial-69cd8dbddec5.js";
import {
  $t as ie,
  D as ae,
  G as oe,
  Jt as se,
  O as ce,
  j as le,
} from "./presentation-b15e27d58b86.js";
function ue(e) {
  return e === 3 || e === 4;
}
function de(e) {
  return e.getMap(_e);
}
function fe(e) {
  let t = e.get(ve);
  if (t === void 0) return;
  if (!(t instanceof i)) throw Error(`Invalid presentation schema metadata.`);
  let n = t.get(ye);
  if (n !== void 0) {
    if (typeof n != `number`)
      throw Error(`Invalid presentation schema version.`);
    return n;
  }
}
function pe(e) {
  let t = fe(e.root);
  if (ue(t)) return;
  if (t !== void 0 && t !== 1 && t !== 2)
    throw Error(`Unsupported presentation collaboration schema: ${t}.`);
  let n = ge({
    root: e.root,
    key: ve,
    runLocalTransaction: e.runLocalTransaction,
  });
  e.runLocalTransaction(() => {
    n.set(ye, t === void 0 ? (e.schemaVersion ?? 3) : 3);
  });
}
function me(e) {
  let t = e.get(be);
  if (t instanceof i) return t;
}
function he(e) {
  return ge({
    root: e.root,
    key: be,
    runLocalTransaction: e.runLocalTransaction,
  });
}
function ge(e) {
  let t = e.root.get(e.key);
  if (t instanceof i) return t;
  let n = new i();
  return (
    e.runLocalTransaction(() => {
      e.root.set(e.key, n);
    }),
    n
  );
}
var _e, ve, ye, be;
function T() {
  return (T = e(() => {
    (w(),
      (_e = `presentationState`),
      (ve = `meta`),
      (ye = `schemaVersion`),
      (be = `slidesById`));
  }))();
}
function xe(e, t) {
  let n = t.getCollabOrigins();
  return (
    e.origin === n.record ||
    e.origin === n.local ||
    (e.local && e.origin === null)
  );
}
function Se(e) {
  return (
    e.type === le.ELEMENT_TYPE_SHAPE ||
    e.type === le.ELEMENT_TYPE_TEXT ||
    e.type === le.ELEMENT_TYPE_TEXT_GROUP
  );
}
function Ce(e, t) {
  let { bbox: n, paragraphs: r, textStyle: i, ...a } = t;
  Se(t) ||
    Object.assign(a, { paragraphs: t.paragraphs, textStyle: t.textStyle });
  let o = JSON.parse(JSON.stringify(a));
  for (let t of e.keys()) Ee.has(t) && !(t in o) && e.delete(t);
  for (let [t, n] of Object.entries(o)) {
    let r = JSON.stringify(n),
      i = e.get(t);
    i !== r &&
      ((i !== void 0 && (0, Te.default)(JSON.parse(i), n)) || e.set(t, r));
  }
}
function we(e) {
  let t = [];
  for (let [n, r] of e.entries()) {
    if (typeof r != `string`) throw Error(`Invalid shared element field.`);
    t.push([n, JSON.parse(r)]);
  }
  let n = Object.fromEntries(t);
  if (typeof n.id != `string`) throw Error(`Invalid shared element identity.`);
  let r = n.editorState;
  if (r !== void 0 && (typeof r != `object` || !r || Array.isArray(r)))
    throw Error(`Invalid shared element editor state.`);
  return { ...ce.create({ ...n, id: n.id }), editorState: r };
}
var Te, Ee, De;
function Oe() {
  return (Oe = e(() => {
    (ie(),
      (Te = t(n())),
      w(),
      (Ee = new Set(Object.keys(ce.create({})))),
      (De = class {
        state;
        #e;
        #t;
        #n;
        #r;
        #i;
        #a = !1;
        #o;
        constructor(e) {
          ((this.state = e.state),
            (this.#e = e.context),
            (this.#n = e.read),
            (this.#r = e.apply),
            (this.#i = e.onProjected));
          let t = e.state.get(`structure`);
          if (
            (t === void 0 &&
              e.initialize &&
              ((t = new i()), e.state.set(`structure`, t)),
            !(t instanceof i))
          )
            throw Error(`Invalid shared element structure.`);
          ((this.#t = t),
            e.initialize ? this.flush() : this.#r(we(t)),
            (this.#o = (e, t) => {
              if (!(this.#a || xe(t, this.#e))) {
                for (let t of e)
                  t.target === this.#t &&
                    t instanceof u &&
                    this.#r(we(this.#t), t.keysChanged);
                this.#i();
              }
            }),
            e.state.observeDeep(this.#o));
        }
        markDirty() {
          this.#a || this.#e.queuePublish(this.flush);
        }
        flush = () => {
          this.#a || Ce(this.#t, this.#n());
        };
        dispose() {
          ((this.#a = !0), this.state.unobserveDeep(this.#o));
        }
      }));
  }))();
}
function ke(e) {
  let t = e.toArray(),
    n = new Set(),
    r = [];
  for (let e = t.length - 1; e >= 0; --e) {
    let i = t[e];
    n.has(i) || (n.add(i), r.push(i));
  }
  return r.reverse();
}
function Ae(e, t) {
  let n = ke(e);
  if (n.length === t.length && n.every((e, n) => e === t[n])) return;
  let r = e.toArray(),
    i = new Set(t),
    a = new Set();
  for (let t = r.length - 1; t >= 0; --t) {
    let n = r[t];
    !i.has(n) || a.has(n) ? (e.delete(t, 1), r.splice(t, 1)) : a.add(n);
  }
  for (let [n, i] of t.entries()) {
    if (r[n] === i) continue;
    let t = r.indexOf(i, n + 1);
    (t >= 0 && (e.delete(t, 1), r.splice(t, 1)),
      e.insert(n, [i]),
      r.splice(n, 0, i));
  }
  r.length > t.length && e.delete(t.length, r.length - t.length);
}
function je() {
  return (je = e(() => {}))();
}
function Me() {
  return `xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx`.replace(Ue, (e) => {
    let t = Math.floor(Math.random() * 16);
    return (e === `x` ? t : (t & 3) | 8).toString(16);
  });
}
function Ne() {
  if (typeof crypto < `u` && `randomUUID` in crypto)
    try {
      return crypto.randomUUID();
    } catch {}
  return Me();
}
function Pe(e = 6) {
  let t = new Uint8Array(Math.max(4, Math.floor(e)));
  if (typeof crypto < `u` && `getRandomValues` in crypto)
    try {
      crypto.getRandomValues(t);
    } catch {}
  if (t.every((e) => e === 0))
    for (let e = 0; e < t.length; e += 1)
      t[e] = Math.floor(Math.random() * 256);
  let n = ``;
  for (let e of t) {
    let t = e % 36;
    n += We[t] ?? `a`;
  }
  return n;
}
function Fe(e) {
  return !!e && Ge.test(e);
}
function Ie(e, t = 8) {
  let n = Math.max(4, Math.floor(t)),
    r = Ve(e),
    i = ``;
  for (let e = 0; e < n; e += 1) {
    r = (r * Ye + Xe) & Ke;
    let e = Number(r % BigInt(36));
    i += We[e] ?? `a`;
  }
  return i;
}
function Le(e, t, n = 8) {
  if (!t) return t;
  let r = He(e, t);
  if (Fe(r)) return r;
  let i = r.replace(/_/g, `-`);
  return i !== r && Fe(i) ? i : Ie(r, n);
}
function Re() {
  return `{${Ne().toUpperCase()}}`;
}
function ze() {
  let e = Math.max(1, Math.floor(Math.random() * 2147483647));
  return String(e);
}
function Be(e = []) {
  let t = 0;
  for (let n of e) {
    let e = Number(n);
    Number.isFinite(e) && (t = Math.max(t, e));
  }
  return String(t + 1);
}
function Ve(e) {
  let t = qe;
  for (let n = 0; n < e.length; n += 1)
    ((t ^= BigInt(e.charCodeAt(n))), (t = (t * Je) & Ke));
  return t;
}
function He(e, t) {
  if (!e) return t;
  let n = e.toLowerCase(),
    r = t.toLowerCase(),
    i = `${n}_`,
    a = `${n}-`;
  return r.startsWith(i)
    ? t.slice(i.length)
    : r.startsWith(a)
      ? t.slice(a.length)
      : t;
}
var Ue, We, Ge, Ke, qe, Je, Ye, Xe;
function Ze() {
  return (Ze = e(() => {
    ((Ue = /[xy]/g),
      (We = `abcdefghijklmnopqrstuvwxyz0123456789`),
      (Ge = /^[A-Za-z0-9.-]+$/),
      (Ke = 18446744073709551615n),
      (qe = 14695981039346656037n),
      (Je = 1099511628211n),
      (Ye = 6364136223846793005n),
      (Xe = 1442695040888963407n));
  }))();
}
function Qe(e) {
  let t = e.get(`text`);
  if (t !== void 0) {
    if (!(t instanceof i) || t.get(`schemaVersion`) !== ut)
      throw Error(`Unsupported presentation text schema.`);
    return t;
  }
}
function $e(e) {
  return et(e).proto;
}
function et(e) {
  if (!(e instanceof i) || e.get(`schemaVersion`) !== ut)
    throw Error(`Unsupported presentation text schema.`);
  let t = st(nt(e)),
    n = t.map((e) => {
      let t = Object.assign(oe.create(), it(tt(e.state, `metadata`)));
      return ((t.runs = lt(e)), t);
    }),
    r = tt(e, `style`);
  return {
    proto: {
      paragraphs: n,
      textStyle:
        r.size === 0 ? void 0 : ce.create({ textStyle: it(r) }).textStyle,
    },
    paragraphStates: t,
  };
}
function tt(e, t) {
  let n = e.get(t);
  if (!(n instanceof i)) throw Error(`Invalid shared text properties: ${t}.`);
  return n;
}
function nt(e) {
  let t = e.get(`content`);
  if (!(t instanceof m)) throw Error(`Invalid shared shape text.`);
  return t;
}
function rt(e, t) {
  let n = new Map();
  for (let [e, r] of Object.entries(t))
    r !== void 0 && n.set(e, JSON.stringify(r));
  for (let t of e.keys()) n.has(t) || e.delete(t);
  for (let [t, r] of n) e.get(t) !== r && e.set(t, r);
}
function it(e) {
  return Object.fromEntries([...e].map(([e, t]) => [e, JSON.parse(t)]));
}
function at(e, t, n, r) {
  let i = () => ot(e, t),
    a = i()
      .segments.map((e) => (`text` in e ? e.text : ``))
      .join(``),
    o = n.map((e) => e.text).join(``),
    {
      start: s,
      deleteCount: c,
      insert: l,
    } = a === o
      ? { start: 0, deleteCount: 0, insert: `` }
      : (r ?? { start: 0, deleteCount: a.length, insert: o });
  if (a.slice(0, s) + l + a.slice(s + c) !== o)
    throw Error(`Text splice does not match the paragraph mutation.`);
  let u = i().segments,
    d = u.flatMap((e) => (`marker` in e ? [e.marker] : [])),
    f = new Set(),
    p = 0,
    m = n.map(({ text: e, ...t }) => {
      let n = JSON.stringify(t),
        r;
      e.length === 0 &&
        ((r = d.find((e) => e.run === n && !f.has(e.emptyRunId))),
        r === void 0 && (r = { emptyRunId: Ne(), run: n }),
        f.add(r.emptyRunId));
      let i = { text: e, metadata: n, offset: p, marker: r };
      return ((p += e.length), i);
    });
  for (let t of u.slice().reverse())
    `marker` in t && !f.has(t.marker.emptyRunId) && e.delete(t.index, 1);
  if (c > 0)
    for (let t of i().segments.slice().reverse()) {
      if (`marker` in t) continue;
      let n = Math.max(s, t.offset),
        r = Math.min(s + c, t.offset + t.text.length);
      r > n && e.delete(t.index + n - t.offset, r - n);
    }
  let h = new Set();
  for (let t of m) {
    if (t.marker !== void 0) {
      h.add(t.marker.emptyRunId);
      continue;
    }
    let n = Math.max(s, t.offset),
      r = Math.min(s + l.length, t.offset + t.text.length);
    r > n &&
      e.insert(ct(i(), n, h), t.text.slice(n - t.offset, r - t.offset), {
        run: { metadata: t.metadata, spanId: Ne() },
      });
  }
  h.clear();
  for (let t of m) {
    let n = t.marker;
    if (n === void 0) continue;
    let r = i().segments.find(
        (e) => `marker` in e && e.marker.emptyRunId === n.emptyRunId,
      ),
      a = ct(i(), t.offset, h);
    (r?.index !== a &&
      (r !== void 0 && e.delete(r.index, 1),
      e.insertEmbed(ct(i(), t.offset, h), n)),
      h.add(n.emptyRunId));
  }
  let g = i().segments.filter((e) => `text` in e),
    _ = 0,
    v = 0;
  for (let t of m) {
    let n = t.text.length;
    for (; n > 0; ) {
      let r = g[_];
      if (!r) throw Error(`Unexpected shared text delta.`);
      let i = Math.min(n, r.text.length - v);
      (r.metadata !== t.metadata &&
        e.format(r.index + v, i, {
          run: { metadata: t.metadata, spanId: Ne() },
        }),
        (n -= i),
        (v += i),
        v === r.text.length && ((_ += 1), (v = 0)));
    }
  }
}
function ot(e, t) {
  let n = st(e).find((e) => e.state === t);
  if (!n) throw Error(`Shared paragraph is not visible.`);
  return n;
}
function st(e) {
  let t = [],
    n,
    r = !1,
    a = 0;
  for (let o of e.toDelta()) {
    let e = o.insert;
    if (e instanceof i) {
      ((r = e.get(`deleted`) !== !0),
        r &&
          (e.get(`joined`) === !0 && n
            ? (n.parts.push(e), (n.end = a + 1))
            : ((n = {
                state: e,
                parts: [e],
                index: a,
                end: a + 1,
                length: 0,
                segments: [],
              }),
              t.push(n))),
        (a += 1));
      continue;
    }
    if (!r || !n) {
      a += typeof e == `string` ? e.length : 1;
      continue;
    }
    if (typeof e != `string`) {
      if (
        !e ||
        typeof e != `object` ||
        !(`emptyRunId` in e) ||
        typeof e.emptyRunId != `string` ||
        !(`run` in e) ||
        typeof e.run != `string`
      )
        throw Error(`Invalid shared empty-run marker.`);
      (n.segments.push({
        index: a,
        offset: n.length,
        marker: { emptyRunId: e.emptyRunId, run: e.run },
      }),
        (a += 1),
        (n.end = a));
      continue;
    }
    let s = o.attributes?.run;
    if (
      !s ||
      typeof s != `object` ||
      !(`metadata` in s) ||
      typeof s.metadata != `string` ||
      !(`spanId` in s) ||
      typeof s.spanId != `string`
    )
      throw Error(`Invalid shared text run.`);
    (n.segments.push({
      index: a,
      offset: n.length,
      text: e,
      metadata: s.metadata,
    }),
      (a += e.length),
      (n.length += e.length),
      (n.end = a));
  }
  return t;
}
function ct(e, t, n) {
  for (let r of e.segments)
    if (`marker` in r) {
      if (r.offset === t && !n.has(r.marker.emptyRunId)) return r.index;
    } else if (t < r.offset + r.text.length) return r.index + t - r.offset;
  if (t !== e.length) throw Error(`Shared text offset is out of bounds.`);
  return e.end;
}
function lt(e) {
  let t = [],
    n;
  for (let r of e.segments) {
    let e = `marker` in r ? r.marker.run : r.metadata,
      i = t.at(-1);
    (`text` in r && i !== void 0 && n === e
      ? (i.text += r.text)
      : t.push(
          Object.assign(se.create(), JSON.parse(e), {
            text: `marker` in r ? `` : r.text,
          }),
        ),
      (n = `marker` in r ? void 0 : e));
  }
  return t;
}
var ut, dt;
function ft() {
  return (ft = e(() => {
    (ie(),
      w(),
      Oe(),
      Ze(),
      (ut = 2),
      (dt = class {
        state;
        #e;
        #t;
        #n;
        #r = !1;
        #i = !1;
        #a;
        constructor(e, t, n, r) {
          ((this.state = t), (this.#e = e), (this.#t = n));
          let a = Qe(t),
            o = a === void 0;
          if (a === void 0) {
            if (!r) throw Error(`Shape text is not initialized.`);
            ((a = new i()),
              t.set(`text`, a),
              a.set(`schemaVersion`, ut),
              a.set(`content`, new m()),
              a.set(`style`, new i()));
          }
          ((this.#n = { state: a, paragraphs: new Map() }),
            o ? this.flush() : this.#s(e, a),
            (this.#a = (t, r) => {
              if (!(this.#i || xe(r, n))) {
                this.#r = !0;
                try {
                  this.#s(e, a);
                } finally {
                  this.#r = !1;
                }
              }
            }),
            a.observeDeep(this.#a),
            e.setTextMutationHandler((e) => {
              if (!(this.#i || this.#r)) {
                if (e === void 0 && n.queuePublish) {
                  n.queuePublish(this.#o);
                  return;
                }
                n.runLocalTransaction(() => this.flush(e));
              }
            }));
        }
        #o = () => this.flush();
        dispose() {
          ((this.#i = !0),
            this.#n.state.unobserveDeep(this.#a),
            this.#e.setTextMutationHandler(void 0));
        }
        flush(e) {
          if (this.#i || this.#r) return;
          let t = this.#e,
            n = this.#n,
            r = nt(n.state);
          if (e?.kind === `split`) {
            let t = n.paragraphs.get(e.paragraph);
            if (!t) throw Error(`Paragraph split target is not bound.`);
            let a = ot(r, t),
              o = new i();
            (r.insertEmbed(ct(a, e.offset, new Set()), o),
              o.set(`metadata`, new i()),
              n.paragraphs.set(e.next, o));
          } else if (e?.kind === `join`) {
            let t = n.paragraphs.get(e.paragraph);
            if (!t) throw Error(`Paragraph join target is not bound.`);
            (t.set(`joined`, !0), n.paragraphs.delete(e.paragraph));
          }
          let a = t.paragraphs.items,
            o = new Set(
              a.flatMap((e) => {
                let t = n.paragraphs.get(e);
                return t ? [t] : [];
              }),
            );
          for (let e of st(r).slice().reverse())
            if (!o.has(e.state)) {
              for (let t of e.parts) t.set(`deleted`, !0);
              for (let t of e.segments.slice().reverse())
                r.delete(t.index, `text` in t ? t.text.length : 1);
            }
          let s = new Map();
          for (let [t, o] of a.entries()) {
            let a = n.paragraphs.get(o),
              c = st(r);
            if (!a)
              ((a = new i()),
                r.insertEmbed(c[t]?.index ?? r.length, a),
                a.set(`metadata`, new i()));
            else if (c[t]?.state !== a)
              throw Error(
                `Reordering existing paragraph objects is unsupported.`,
              );
            let { runs: l, ...u } = o.toProto();
            (rt(tt(a, `metadata`), u),
              at(
                r,
                a,
                l,
                e?.kind === void 0 && e?.paragraph === o ? e : void 0,
              ),
              s.set(o, a));
          }
          n.paragraphs = s;
          let c = t.textStyle?.toProto();
          rt(tt(n.state, `style`), c === void 0 ? {} : c);
        }
        #s(e, t) {
          let { proto: n, paragraphStates: r } = et(t),
            { paragraphs: i, textStyle: a } = n;
          (JSON.stringify(e.paragraphs.toProto()) !== JSON.stringify(i) ||
            JSON.stringify(e.textStyle?.toProto()) !== JSON.stringify(a)) &&
            (e.applyCollaborativeText({ paragraphs: i, textStyle: a }),
            this.#t.onProjected());
          let o = new Map();
          (e.paragraphs.items.forEach((e, t) => {
            o.set(e, r[t].state);
          }),
            (this.#n = { state: t, paragraphs: o }));
        }
      }));
  }))();
}
var pt, mt;
function ht() {
  return (ht = e(() => {
    ((pt = (e) => {
      if (e) return e.split(`;`)[0]?.trim().toLowerCase();
    }),
      (mt = (e) => {
        if (!(!e || e.byteLength < 4)) {
          if (
            e.byteLength >= 8 &&
            e[0] === 137 &&
            e[1] === 80 &&
            e[2] === 78 &&
            e[3] === 71 &&
            e[4] === 13 &&
            e[5] === 10 &&
            e[6] === 26 &&
            e[7] === 10
          )
            return `image/png`;
          if (e[0] === 255 && e[1] === 216 && e[2] === 255) return `image/jpeg`;
          if (
            e.byteLength >= 4 &&
            e[0] === 71 &&
            e[1] === 73 &&
            e[2] === 70 &&
            e[3] === 56
          )
            return `image/gif`;
          if (
            e.byteLength >= 12 &&
            e[0] === 82 &&
            e[1] === 73 &&
            e[2] === 70 &&
            e[3] === 70 &&
            e[8] === 87 &&
            e[9] === 69 &&
            e[10] === 66 &&
            e[11] === 80
          )
            return `image/webp`;
        }
      }));
  }))();
}
var gt, _t, vt, yt, bt, xt, St;
function Ct() {
  return (Ct = e(() => {
    (ht(),
      (gt = new Set([
        192, 193, 194, 195, 197, 198, 199, 201, 202, 203, 205, 206, 207,
      ])),
      (_t = (e, t, n) => {
        if (t + n.length > e.byteLength) return !1;
        for (let r = 0; r < n.length; r += 1)
          if (e[t + r] !== n.charCodeAt(r)) return !1;
        return !0;
      }),
      (vt = (e) => {
        if (
          e.byteLength < 24 ||
          e[0] !== 137 ||
          e[1] !== 80 ||
          e[2] !== 78 ||
          e[3] !== 71
        )
          return;
        let t = new DataView(e.buffer, e.byteOffset, e.byteLength),
          n = t.getUint32(16),
          r = t.getUint32(20);
        if (!(n <= 0 || r <= 0)) return { width: n, height: r };
      }),
      (yt = (e) => {
        if (e.byteLength < 10 || !_t(e, 0, `GIF`)) return;
        let t = new DataView(e.buffer, e.byteOffset, e.byteLength),
          n = t.getUint16(6, !0),
          r = t.getUint16(8, !0);
        if (!(n <= 0 || r <= 0)) return { width: n, height: r };
      }),
      (bt = (e) => {
        if (e.byteLength < 4) return;
        let t = new DataView(e.buffer, e.byteOffset, e.byteLength);
        if (t.getUint8(0) !== 255 || t.getUint8(1) !== 216) return;
        let n = 2;
        for (; n + 9 < e.byteLength; ) {
          if (t.getUint8(n) !== 255) {
            n += 1;
            continue;
          }
          let r = t.getUint8(n + 1);
          for (; r === 255 && n + 2 < e.byteLength; )
            ((n += 1), (r = t.getUint8(n + 1)));
          if (r === 217 || r === 218) break;
          let i = (t.getUint8(n + 2) << 8) + t.getUint8(n + 3);
          if (i < 2 || n + 2 + i > e.byteLength) break;
          if (gt.has(r)) {
            let e = (t.getUint8(n + 5) << 8) + t.getUint8(n + 6),
              r = (t.getUint8(n + 7) << 8) + t.getUint8(n + 8);
            return r <= 0 || e <= 0 ? void 0 : { width: r, height: e };
          }
          n += 2 + i;
        }
      }),
      (xt = (e) => {
        if (e.byteLength < 30 || !_t(e, 0, `RIFF`) || !_t(e, 8, `WEBP`)) return;
        let t = new DataView(e.buffer, e.byteOffset, e.byteLength);
        switch (
          String.fromCharCode(
            t.getUint8(12),
            t.getUint8(13),
            t.getUint8(14),
            t.getUint8(15),
          )
        ) {
          case `VP8X`: {
            if (e.byteLength < 30) return;
            let n =
                1 +
                (t.getUint8(24) |
                  (t.getUint8(25) << 8) |
                  (t.getUint8(26) << 16)),
              r =
                1 +
                (t.getUint8(27) |
                  (t.getUint8(28) << 8) |
                  (t.getUint8(29) << 16));
            return n <= 0 || r <= 0 ? void 0 : { width: n, height: r };
          }
          case `VP8L`: {
            if (e.byteLength < 25 || t.getUint8(20) !== 47) return;
            let n = t.getUint32(21, !0),
              r = (n & 16383) + 1,
              i = ((n >> 14) & 16383) + 1;
            return r <= 0 || i <= 0 ? void 0 : { width: r, height: i };
          }
          case `VP8 `: {
            if (
              e.byteLength < 30 ||
              t.getUint8(23) !== 157 ||
              t.getUint8(24) !== 1 ||
              t.getUint8(25) !== 42
            )
              return;
            let n = (t.getUint8(26) | (t.getUint8(27) << 8)) & 16383,
              r = (t.getUint8(28) | (t.getUint8(29) << 8)) & 16383;
            return n <= 0 || r <= 0 ? void 0 : { width: n, height: r };
          }
          default:
            return;
        }
      }),
      (St = (e, t) => {
        switch (pt(t) ?? mt(e)) {
          case `image/png`:
            return vt(e);
          case `image/jpeg`:
          case `image/jpg`:
            return bt(e);
          case `image/gif`:
            return yt(e);
          case `image/webp`:
            return xt(e);
          default:
            return;
        }
      }));
  }))();
}
function wt(e) {
  if (!e) throw Error(`Missing shared image editor state.`);
  let { alt: t, fit: n, lockAspectRatio: r, intrinsicRatio: i } = e;
  if (
    typeof t != `string` ||
    typeof r != `boolean` ||
    (n !== void 0 && n !== `contain` && n !== `cover`) ||
    (i !== void 0 && (typeof i != `number` || !Number.isFinite(i) || i <= 0))
  )
    throw Error(`Invalid shared image editor state.`);
  return { alt: t, fit: n, lockAspectRatio: r, intrinsicRatio: i };
}
function Tt() {
  return (Tt = e(() => {}))();
}
var Et, Dt, Ot, kt, At, E, D;
function O() {
  return (O = e(() => {
    ((Et = 9525),
      (Dt = 1 / Et),
      (Ot = 72 / 96),
      (kt = 9144e3),
      (At = 6858e3),
      (E = (e) => (e == null ? 0 : e * Dt)),
      (D = (e) => Math.round(e * Et)));
  }))();
}
var jt, Mt, Nt, Pt;
function Ft() {
  return (Ft = e(() => {
    ((jt = (e, t, n) => (Number.isNaN(e) ? t : Math.min(Math.max(e, t), n))),
      (Mt = (e, t, n, r) => ({
        l: Math.round(jt(e, 0, 1) * 1e5),
        t: Math.round(jt(t, 0, 1) * 1e5),
        r: Math.round(jt(n, 0, 1) * 1e5),
        b: Math.round(jt(r, 0, 1) * 1e5),
      })),
      (Nt = (e, t, n, r) => {
        let i = t / n;
        if (e === `contain`) {
          let e = 0,
            a = 0;
          return (
            r > i
              ? (a = (n - t / r) / 2 / n)
              : r < i && (e = (t - n * r) / 2 / t),
            { srcRect: Mt(0, 0, 0, 0), stretchFillRect: Mt(e, a, e, a) }
          );
        }
        let a = 0,
          o = 0;
        return (
          r > i ? (a = (1 - i / r) / 2) : r < i && (o = (1 - r / i) / 2),
          { srcRect: Mt(a, o, a, o), stretchFillRect: Mt(0, 0, 0, 0) }
        );
      }),
      (Pt = (e, t, n) => {
        if (e <= 0 || t <= 0 || n <= 0)
          return { width: 0, height: 0, offsetX: 0, offsetY: 0 };
        let r = e / t,
          i = e,
          a = t;
        n > r ? (a = e / n) : n < r && (i = t * n);
        let o = (e - i) / 2,
          s = (t - a) / 2;
        return { width: i, height: a, offsetX: o, offsetY: s };
      }));
  }))();
}
function It(e, t) {
  let {
    fit: n,
    lockAspectRatio: r,
    hasExplicitCrop: i,
    frame: a,
    ratio: o,
  } = t;
  if (!n || !r || i || a.width <= 0 || a.height <= 0 || !o) return;
  if (n === `contain`) {
    let {
      width: t,
      height: n,
      offsetX: r,
      offsetY: i,
    } = Pt(a.width, a.height, o);
    (t > 0 &&
      n > 0 &&
      (e.bbox = {
        ...e.bbox,
        xEmu: D(a.left + r),
        yEmu: D(a.top + i),
        widthEmu: D(t),
        heightEmu: D(n),
      }),
      (e.fill &&= { ...e.fill, srcRect: void 0, stretchFillRect: void 0 }));
    return;
  }
  let s = Nt(n, a.width, a.height, o),
    c = e.fill ? { ...e.fill } : h.create({});
  ((c.srcRect = s.srcRect),
    (c.stretchFillRect = s.stretchFillRect),
    (e.fill = c));
}
function Lt() {
  return (Lt = e(() => {
    (l(), O(), Ft());
  }))();
}
function Rt(e) {
  return (
    e === `header` || e === `footer` || e === `dateTime` || e === `slideNumber`
  );
}
function zt(e) {
  return Kt[e] ?? e;
}
function Bt(e) {
  if (!e) return;
  let t = qt.get(e);
  if (t) return t;
  let n = e.trim();
  if (!n) return;
  let r = n.toLowerCase();
  return qt.get(r) ?? void 0;
}
function Vt(e, t) {
  let n = new Set(),
    r = [],
    i = (e) => {
      if (!e) return;
      n.has(e) || (n.add(e), r.push(e));
      let t = Bt(e);
      t !== void 0 && !n.has(t) && (n.add(t), r.push(t));
    };
  i(e);
  for (let e of t?.additionalSourceTypes ?? []) i(e);
  for (let e = 0; e < r.length; e += 1)
    switch (r[e]) {
      case `body`:
      case `content`:
      case `obj`:
        (i(`body`), i(`content`), i(`obj`));
        break;
      case `subTitle`:
      case `subtitle`:
        (i(`subTitle`), i(`subtitle`), i(`body`));
        break;
      case `ctrTitle`:
      case `centeredTitle`:
        i(`title`);
    }
  return [...n];
}
function Ht(e, t) {
  let n = e.placeholderTypeCandidates;
  return n.includes(`footer`)
    ? t?.footer !== !1
    : n.includes(`slideNumber`)
      ? t?.slideNumber !== !1
      : n.includes(`dateTime`)
        ? t?.dateTime !== !1
        : !n.includes(`header`) || t?.header !== !1;
}
function Ut(e, t) {
  let n = new Set(t.placeholderTypeCandidates),
    r = e.placeholderTypeCandidates.filter((e) => n.has(e));
  return r.length === 0
    ? !1
    : r.some(Rt)
      ? !0
      : e.placeholderIndex === void 0 ||
        t.placeholderIndex === void 0 ||
        e.placeholderIndex === t.placeholderIndex;
}
function Wt(e) {
  return e
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ` `)
    .trim()
    .replace(/\s+/g, ` `);
}
function Gt(e) {
  let t = Bt(e.rawType ?? void 0);
  if (t) return Wt(t);
  if (!e.name) return;
  let n = e.name.trim();
  if (n.length !== 0) return Wt(n);
}
var Kt, qt;
function Jt() {
  return (Jt = e(() => {
    ((Kt = {
      title: `title`,
      subtitle: `subTitle`,
      body: `body`,
      picture: `pic`,
      chart: `chart`,
      table: `tbl`,
      content: `content`,
      header: `hdr`,
      footer: `ftr`,
      dateTime: `dt`,
      slideNumber: `sldNum`,
    }),
      (qt = new Map([
        [`title`, `title`],
        [`ctrTitle`, `title`],
        [`ctrtitle`, `title`],
        [`subtitle`, `subtitle`],
        [`subTitle`, `subtitle`],
        [`body`, `body`],
        [`content`, `content`],
        [`obj`, `content`],
        [`picture`, `picture`],
        [`pic`, `picture`],
        [`chart`, `chart`],
        [`tbl`, `table`],
        [`table`, `table`],
        [`header`, `header`],
        [`hdr`, `header`],
        [`footer`, `footer`],
        [`ftr`, `footer`],
        [`dateTime`, `dateTime`],
        [`datetime`, `dateTime`],
        [`dt`, `dateTime`],
        [`slideNumber`, `slideNumber`],
        [`slidenumber`, `slideNumber`],
        [`sldNum`, `slideNumber`],
        [`sldnum`, `slideNumber`],
      ])));
  }))();
}
function k(e, t, n) {
  return Number.isNaN(e) ? t : Math.min(Math.max(e, t), n);
}
function Yt(e) {
  let t = e.replace(`#`, ``);
  return {
    r: parseInt(t.slice(0, 2), 16),
    g: parseInt(t.slice(2, 4), 16),
    b: parseInt(t.slice(4, 6), 16),
  };
}
function Xt(e) {
  let t = (e) => k(Math.round(e), 0, 255).toString(16).padStart(2, `0`);
  return `#${t(e.r)}${t(e.g)}${t(e.b)}`.toUpperCase();
}
function Zt(e, t, n) {
  ((e /= 255), (t /= 255), (n /= 255));
  let r = Math.max(e, t, n),
    i = Math.min(e, t, n),
    a = 0,
    o = 0,
    s = (r + i) / 2;
  if (r !== i) {
    let c = r - i;
    switch (((o = s > 0.5 ? c / (2 - r - i) : c / (r + i)), r)) {
      case e:
        a = (t - n) / c + (t < n ? 6 : 0);
        break;
      case t:
        a = (n - e) / c + 2;
        break;
      default:
        a = (e - t) / c + 4;
    }
    a /= 6;
  }
  return { h: a, s: o, l: s };
}
function Qt(e, t, n) {
  let r, i, a;
  if (t === 0) r = i = a = n;
  else {
    let o = (e, t, n) => (
        n < 0 && (n += 1),
        n > 1 && --n,
        n < 1 / 6
          ? e + (t - e) * 6 * n
          : n < 1 / 2
            ? t
            : n < 2 / 3
              ? e + (t - e) * (2 / 3 - n) * 6
              : e
      ),
      s = n < 0.5 ? n * (1 + t) : n + t - n * t,
      c = 2 * n - s;
    ((r = o(c, s, e + 1 / 3)), (i = o(c, s, e)), (a = o(c, s, e - 1 / 3)));
  }
  return {
    r: Math.round(r * 255),
    g: Math.round(i * 255),
    b: Math.round(a * 255),
  };
}
function $t(e, t) {
  let n = Zt(e.r, e.g, e.b);
  return (
    typeof t.satMod == `number` && (n.s = k(n.s * (t.satMod / 1e5), 0, 1)),
    typeof t.lumMod == `number` && (n.l = k(n.l * (t.lumMod / 1e5), 0, 1)),
    typeof t.lumOff == `number` && (n.l = k(n.l + t.lumOff / 1e5, 0, 1)),
    Qt(n.h, n.s, n.l)
  );
}
function en(e, t) {
  let n = k(t / 1e5, -1, 1),
    r = (e) => (n >= 0 ? e + (255 - e) * n : e * (1 + n));
  return { r: r(e.r), g: r(e.g), b: r(e.b) };
}
function tn(e) {
  return Math.floor((k(e, 0, 255) * j) / 255);
}
function nn(e) {
  return Math.floor((k(e, 0, j) * 255) / j);
}
function A(e, t) {
  return Math.round((k(e, 0, j) / j) ** +t * j);
}
function rn(e) {
  return { r: A(tn(e.r), fn), g: A(tn(e.g), fn), b: A(tn(e.b), fn) };
}
function an(e) {
  return { r: nn(A(e.r, pn)), g: nn(A(e.g, pn)), b: nn(A(e.b, pn)) };
}
function on(e, t) {
  let n = k(t / j, 0, 1),
    r = rn(e);
  return an({
    r: Math.floor(r.r * n),
    g: Math.floor(r.g * n),
    b: Math.floor(r.b * n),
  });
}
function sn(e, t) {
  let n = k(t / j, 0, 1),
    r = rn(e);
  return an({
    r: Math.floor(j - (j - r.r) * n),
    g: Math.floor(j - (j - r.g) * n),
    b: Math.floor(j - (j - r.b) * n),
  });
}
function cn(e, t) {
  let n = k(t / 1e5, -1, 1),
    r = Zt(e.r, e.g, e.b),
    i = Math.round(r.l * 255);
  return (
    (i = Math.round(
      n < 0 ? i * (1 + n) : i * (1 - n) + (255 - Math.floor(255 * (1 - n))),
    )),
    (r.l = k(i / 255, 0, 1)),
    Qt(r.h, r.s, r.l)
  );
}
function ln(e, t) {
  return cn(e, -t);
}
function un(e, t) {
  let n = k(t / 1e5, 0, 1),
    r = Zt(e.r, e.g, e.b);
  return ((r.l = k(r.l * n, 0, 1)), Qt(r.h, r.s, r.l));
}
function dn(e, t, n = `drawingml`) {
  if (!t)
    return {
      r: k(Math.round(e.r), 0, 255),
      g: k(Math.round(e.g), 0, 255),
      b: k(Math.round(e.b), 0, 255),
    };
  let r = { ...e };
  return (
    (typeof t.satMod == `number` ||
      typeof t.lumMod == `number` ||
      typeof t.lumOff == `number`) &&
      (r = $t(r, t)),
    typeof t.tint == `number` &&
      (r =
        n === `spreadsheetml`
          ? cn(r, t.tint)
          : n === `drawingml-crgb`
            ? t.tint < 0
              ? on(r, j + t.tint)
              : sn(r, t.tint)
            : en(r, t.tint)),
    typeof t.shade == `number` &&
      (r =
        n === `spreadsheetml`
          ? ln(r, t.shade)
          : n === `drawingml-crgb`
            ? on(r, t.shade)
            : un(r, t.shade)),
    {
      r: k(Math.round(r.r), 0, 255),
      g: k(Math.round(r.g), 0, 255),
      b: k(Math.round(r.b), 0, 255),
    }
  );
}
var j, fn, pn;
function mn() {
  return (mn = e(() => {
    ((j = 1e5), (fn = 2.3), (pn = 1 / fn));
  }))();
}
var hn;
function gn() {
  return (gn = e(() => {
    hn = {
      "amber-100": `#FEF3C6`,
      "amber-200": `#FEE685`,
      "amber-300": `#FFD230`,
      "amber-400": `#FFB900`,
      "amber-50": `#FFFBEB`,
      "amber-500": `#FE9A00`,
      "amber-600": `#E17100`,
      "amber-700": `#BB4D00`,
      "amber-800": `#973C00`,
      "amber-900": `#7B3306`,
      "amber-950": `#461901`,
      black: `#000000`,
      "blue-100": `#DBEAFE`,
      "blue-200": `#BEDBFF`,
      "blue-300": `#8EC5FF`,
      "blue-400": `#51A2FF`,
      "blue-50": `#EFF6FF`,
      "blue-500": `#2B7FFF`,
      "blue-600": `#155DFC`,
      "blue-700": `#1447E6`,
      "blue-800": `#193CB8`,
      "blue-900": `#1C398E`,
      "blue-950": `#162456`,
      "cyan-100": `#CEFAFE`,
      "cyan-200": `#A2F4FD`,
      "cyan-300": `#53EAFD`,
      "cyan-400": `#00D3F2`,
      "cyan-50": `#ECFEFF`,
      "cyan-500": `#00B8DB`,
      "cyan-600": `#0092B8`,
      "cyan-700": `#007595`,
      "cyan-800": `#005F78`,
      "cyan-900": `#104E64`,
      "cyan-950": `#053345`,
      "emerald-100": `#D0FAE5`,
      "emerald-200": `#A4F4CF`,
      "emerald-300": `#5EE9B5`,
      "emerald-400": `#00D492`,
      "emerald-50": `#ECFDF5`,
      "emerald-500": `#00BC7D`,
      "emerald-600": `#009966`,
      "emerald-700": `#007A55`,
      "emerald-800": `#006045`,
      "emerald-900": `#004F3B`,
      "emerald-950": `#002C22`,
      "fuchsia-100": `#FAE8FF`,
      "fuchsia-200": `#F6CFFF`,
      "fuchsia-300": `#F4A8FF`,
      "fuchsia-400": `#ED6AFF`,
      "fuchsia-50": `#FDF4FF`,
      "fuchsia-500": `#E12AFB`,
      "fuchsia-600": `#C800DE`,
      "fuchsia-700": `#A800B7`,
      "fuchsia-800": `#8A0194`,
      "fuchsia-900": `#721378`,
      "fuchsia-950": `#4B004F`,
      "gray-100": `#F3F4F6`,
      "gray-200": `#E5E7EB`,
      "gray-300": `#D1D5DC`,
      "gray-400": `#99A1AF`,
      "gray-50": `#F9FAFB`,
      "gray-500": `#6A7282`,
      "gray-600": `#4A5565`,
      "gray-700": `#364153`,
      "gray-800": `#1E2939`,
      "gray-900": `#101828`,
      "gray-950": `#030712`,
      "green-100": `#DCFCE7`,
      "green-200": `#B9F8CF`,
      "green-300": `#7BF1A8`,
      "green-400": `#05DF72`,
      "green-50": `#F0FDF4`,
      "green-500": `#00C950`,
      "green-600": `#00A63E`,
      "green-700": `#008236`,
      "green-800": `#016630`,
      "green-900": `#0D542B`,
      "green-950": `#032E15`,
      "indigo-100": `#E0E7FF`,
      "indigo-200": `#C6D2FF`,
      "indigo-300": `#A3B3FF`,
      "indigo-400": `#7C86FF`,
      "indigo-50": `#EEF2FF`,
      "indigo-500": `#615FFF`,
      "indigo-600": `#4F39F6`,
      "indigo-700": `#432DD7`,
      "indigo-800": `#372AAC`,
      "indigo-900": `#312C85`,
      "indigo-950": `#1E1A4D`,
      "lime-100": `#ECFCCA`,
      "lime-200": `#D8F999`,
      "lime-300": `#BBF451`,
      "lime-400": `#9AE600`,
      "lime-50": `#F7FEE7`,
      "lime-500": `#7CCF00`,
      "lime-600": `#5EA500`,
      "lime-700": `#497D00`,
      "lime-800": `#3C6300`,
      "lime-900": `#35530E`,
      "lime-950": `#192E03`,
      "mauve-100": `#F3F1F3`,
      "mauve-200": `#E7E4E7`,
      "mauve-300": `#D7D0D7`,
      "mauve-400": `#A89EA9`,
      "mauve-50": `#FAFAFA`,
      "mauve-500": `#79697B`,
      "mauve-600": `#594C5B`,
      "mauve-700": `#463947`,
      "mauve-800": `#2A212C`,
      "mauve-900": `#1D161E`,
      "mauve-950": `#0C090C`,
      "mist-100": `#F1F3F3`,
      "mist-200": `#E3E7E8`,
      "mist-300": `#D0D6D8`,
      "mist-400": `#9CA8AB`,
      "mist-50": `#F9FBFB`,
      "mist-500": `#67787C`,
      "mist-600": `#4B585B`,
      "mist-700": `#394447`,
      "mist-800": `#22292B`,
      "mist-900": `#161B1D`,
      "mist-950": `#090B0C`,
      "neutral-100": `#F5F5F5`,
      "neutral-200": `#E5E5E5`,
      "neutral-300": `#D4D4D4`,
      "neutral-400": `#A1A1A1`,
      "neutral-50": `#FAFAFA`,
      "neutral-500": `#737373`,
      "neutral-600": `#525252`,
      "neutral-700": `#404040`,
      "neutral-800": `#262626`,
      "neutral-900": `#171717`,
      "neutral-950": `#0A0A0A`,
      "olive-100": `#F4F4F0`,
      "olive-200": `#E8E8E3`,
      "olive-300": `#D8D8D0`,
      "olive-400": `#ABAB9C`,
      "olive-50": `#FBFBF9`,
      "olive-500": `#7C7C67`,
      "olive-600": `#5B5B4B`,
      "olive-700": `#474739`,
      "olive-800": `#2B2B22`,
      "olive-900": `#1D1D16`,
      "olive-950": `#0C0C09`,
      "orange-100": `#FFEDD4`,
      "orange-200": `#FFD6A7`,
      "orange-300": `#FFB86A`,
      "orange-400": `#FF8904`,
      "orange-50": `#FFF7ED`,
      "orange-500": `#FF6900`,
      "orange-600": `#F54900`,
      "orange-700": `#CA3500`,
      "orange-800": `#9F2D00`,
      "orange-900": `#7E2A0C`,
      "orange-950": `#441306`,
      "pink-100": `#FCE7F3`,
      "pink-200": `#FCCEE8`,
      "pink-300": `#FDA5D5`,
      "pink-400": `#FB64B6`,
      "pink-50": `#FDF2F8`,
      "pink-500": `#F6339A`,
      "pink-600": `#E60076`,
      "pink-700": `#C6005C`,
      "pink-800": `#A3004C`,
      "pink-900": `#861043`,
      "pink-950": `#510424`,
      "purple-100": `#F3E8FF`,
      "purple-200": `#E9D4FF`,
      "purple-300": `#DAB2FF`,
      "purple-400": `#C27AFF`,
      "purple-50": `#FAF5FF`,
      "purple-500": `#AD46FF`,
      "purple-600": `#9810FA`,
      "purple-700": `#8200DB`,
      "purple-800": `#6E11B0`,
      "purple-900": `#59168B`,
      "purple-950": `#3C0366`,
      "red-100": `#FFE2E2`,
      "red-200": `#FFC9C9`,
      "red-300": `#FFA2A2`,
      "red-400": `#FF6467`,
      "red-50": `#FEF2F2`,
      "red-500": `#FB2C36`,
      "red-600": `#E7000B`,
      "red-700": `#C10007`,
      "red-800": `#9F0712`,
      "red-900": `#82181A`,
      "red-950": `#460809`,
      "rose-100": `#FFE4E6`,
      "rose-200": `#FFCCD3`,
      "rose-300": `#FFA1AD`,
      "rose-400": `#FF637E`,
      "rose-50": `#FFF1F2`,
      "rose-500": `#FF2056`,
      "rose-600": `#EC003F`,
      "rose-700": `#C70036`,
      "rose-800": `#A50036`,
      "rose-900": `#8B0836`,
      "rose-950": `#4D0218`,
      "sky-100": `#DFF2FE`,
      "sky-200": `#B8E6FE`,
      "sky-300": `#74D4FF`,
      "sky-400": `#00BCFF`,
      "sky-50": `#F0F9FF`,
      "sky-500": `#00A6F4`,
      "sky-600": `#0084D1`,
      "sky-700": `#0069A8`,
      "sky-800": `#00598A`,
      "sky-900": `#024A70`,
      "sky-950": `#052F4A`,
      "slate-100": `#F1F5F9`,
      "slate-200": `#E2E8F0`,
      "slate-300": `#CAD5E2`,
      "slate-400": `#90A1B9`,
      "slate-50": `#F8FAFC`,
      "slate-500": `#62748E`,
      "slate-600": `#45556C`,
      "slate-700": `#314158`,
      "slate-800": `#1D293D`,
      "slate-900": `#0F172B`,
      "slate-950": `#020618`,
      "stone-100": `#F5F5F4`,
      "stone-200": `#E7E5E4`,
      "stone-300": `#D6D3D1`,
      "stone-400": `#A6A09B`,
      "stone-50": `#FAFAF9`,
      "stone-500": `#79716B`,
      "stone-600": `#57534D`,
      "stone-700": `#44403B`,
      "stone-800": `#292524`,
      "stone-900": `#1C1917`,
      "stone-950": `#0C0A09`,
      "taupe-100": `#F3F1F1`,
      "taupe-200": `#E8E4E3`,
      "taupe-300": `#D8D2D0`,
      "taupe-400": `#ABA09C`,
      "taupe-50": `#FBFAF9`,
      "taupe-500": `#7C6D67`,
      "taupe-600": `#5B4F4B`,
      "taupe-700": `#473C39`,
      "taupe-800": `#2B2422`,
      "taupe-900": `#1D1816`,
      "taupe-950": `#0C0A09`,
      "teal-100": `#CBFBF1`,
      "teal-200": `#96F7E4`,
      "teal-300": `#46ECD5`,
      "teal-400": `#00D5BE`,
      "teal-50": `#F0FDFA`,
      "teal-500": `#00BBA7`,
      "teal-600": `#009689`,
      "teal-700": `#00786F`,
      "teal-800": `#005F5A`,
      "teal-900": `#0B4F4A`,
      "teal-950": `#022F2E`,
      "violet-100": `#EDE9FE`,
      "violet-200": `#DDD6FF`,
      "violet-300": `#C4B4FF`,
      "violet-400": `#A684FF`,
      "violet-50": `#F5F3FF`,
      "violet-500": `#8E51FF`,
      "violet-600": `#7F22FE`,
      "violet-700": `#7008E7`,
      "violet-800": `#5D0EC0`,
      "violet-900": `#4D179A`,
      "violet-950": `#2F0D68`,
      white: `#FFFFFF`,
      "yellow-100": `#FEF9C2`,
      "yellow-200": `#FFF085`,
      "yellow-300": `#FFDF20`,
      "yellow-400": `#FDC700`,
      "yellow-50": `#FEFCE8`,
      "yellow-500": `#F0B100`,
      "yellow-600": `#D08700`,
      "yellow-700": `#A65F00`,
      "yellow-800": `#894B00`,
      "yellow-900": `#733E0A`,
      "yellow-950": `#432004`,
      "zinc-100": `#F4F4F5`,
      "zinc-200": `#E4E4E7`,
      "zinc-300": `#D4D4D8`,
      "zinc-400": `#9F9FA9`,
      "zinc-50": `#FAFAFA`,
      "zinc-500": `#71717B`,
      "zinc-600": `#52525C`,
      "zinc-700": `#3F3F46`,
      "zinc-800": `#27272A`,
      "zinc-900": `#18181B`,
      "zinc-950": `#09090B`,
    };
  }))();
}
function _n(e) {
  let t = e.trim();
  if (!t) return null;
  let n = t.toLowerCase(),
    r = n.indexOf(`/`),
    i = (r >= 0 ? n.slice(0, r) : n).trim(),
    a = r >= 0 ? n.slice(r + 1) : void 0;
  if (!i) return null;
  let o = hn[i];
  if (typeof o != `string`) return null;
  let s = yn(a);
  return s === void 0 ? { hex: o } : { hex: o, alpha: s };
}
var vn, yn;
function bn() {
  return (bn = e(() => {
    (gn(),
      (vn = (e) => (!Number.isFinite(e) || e < 0 ? 0 : e > 1 ? 1 : e)),
      (yn = (e) => {
        if (!e) return;
        let t = e.trim();
        if (!t) return;
        if (t.endsWith(`%`)) {
          let e = Number(t.slice(0, -1));
          return Number.isNaN(e) ? void 0 : vn(e / 100);
        }
        let n = Number(t);
        if (!Number.isNaN(n)) return vn(n > 1 ? n / 100 : n);
      }));
  }))();
}
function xn(e) {
  return In.has(e);
}
function Sn(e) {
  return Number.isNaN(e) ? 0 : Math.min(Math.max(Math.round(e), 0), 255);
}
function Cn(e) {
  return Sn(e).toString(16).padStart(2, `0`);
}
function M(e) {
  return Number.isNaN(e) ? 0 : Math.min(Math.max(e, 0), 1);
}
function N(e) {
  return Number.isNaN(e) ? 0 : M(e > 1 ? e / 100 : e);
}
function wn(e) {
  if (!e || !Object.values(e).some((e) => e !== void 0)) return;
  let { opacity: t, lighten: n, darken: r } = e;
  if (typeof n == `number` && n !== 0 && typeof r == `number` && r !== 0)
    throw Error(
      `Color transform cannot set both lighten and darken; pick one.`,
    );
  let i = {};
  if (
    (typeof t == `number` && (i.alpha = Math.round(N(t) * 1e5)),
    typeof n == `number` && n !== 0)
  ) {
    let e = N(n);
    ((i.lumMod = Math.round((1 - e) * 1e5)), (i.lumOff = Math.round(e * 1e5)));
  }
  typeof r == `number` && r !== 0 && (i.lumMod = Math.round((1 - N(r)) * 1e5));
  let a = i.alpha !== void 0,
    o = i.tint !== void 0,
    s = i.shade !== void 0,
    c = i.lumMod !== void 0,
    l = i.lumOff !== void 0;
  return a || o || s || c || l ? i : void 0;
}
function Tn(e) {
  if (!e) return;
  let t = e.alpha,
    n = e.tint,
    r = e.shade,
    i = e.lumMod,
    a = e.lumOff,
    o = {};
  if (
    (typeof t == `number` && (o.opacity = M(t / 1e5)),
    typeof i == `number` || typeof a == `number`)
  ) {
    let e = typeof i == `number` ? Math.min(Math.max(i / 1e5, 0), 1) : 1,
      t = typeof a == `number` ? Math.min(Math.max(a / 1e5, 0), 1) : 0;
    t > 0
      ? (o.lighten = Math.round(t * 1e5) / 1e5)
      : e < 1 && (o.darken = Math.round((1 - e) * 1e5) / 1e5);
  }
  if (typeof n == `number`) {
    let e = Math.min(Math.max(n / 1e5, -1), 1);
    e > 0 && o.lighten === void 0
      ? (o.lighten = Math.round((1 - e) * 1e5) / 1e5)
      : e === 0 && o.lighten === void 0
        ? (o.lighten = 1)
        : e < 0 &&
          o.darken === void 0 &&
          (o.darken = Math.round(Math.abs(e) * 1e5) / 1e5);
  }
  if (typeof r == `number`) {
    let e = Math.min(Math.max(r / 1e5, 0), 1);
    e < 1 &&
      o.darken === void 0 &&
      (o.darken = Math.round((1 - e) * 1e5) / 1e5);
  }
  return Object.keys(o).length > 0 ? o : void 0;
}
function En(e) {
  if (!e) return;
  let t = e.tint;
  if (typeof t != `number` || t >= 0) return e;
  let n = { ...e };
  return (
    delete n.tint,
    n.lumMod === void 0 &&
      n.shade === void 0 &&
      (n.lumMod = Math.min(Math.max(Math.round(1e5 + t), 0), 1e5)),
    n
  );
}
function Dn(e) {
  if (!e) return;
  let t = e.trim();
  if (!t) return;
  if (t.endsWith(`%`)) {
    let e = Number(t.slice(0, -1));
    return Number.isNaN(e) ? void 0 : M(e / 100);
  }
  let n = Number(t);
  if (!Number.isNaN(n)) return M(n > 1 && n <= 100 ? n / 100 : n);
}
function On(e) {
  if (!e.startsWith(`#`)) return null;
  let t = e.slice(1);
  if (!zn.test(t)) return null;
  if (t.length === 3 || t.length === 4) {
    let [e, n, r] = t.slice(0, 3),
      i = `#${e}${e}${n}${n}${r}${r}`.toUpperCase();
    if (t.length === 4) {
      let e = t[3],
        n = `${e}${e}`,
        r = parseInt(n, 16);
      return Number.isNaN(r) ? null : { hex: i, alpha: M(r / 255) };
    }
    return { hex: i };
  }
  if (t.length === 6) return { hex: `#${t.toUpperCase()}` };
  if (t.length === 8) {
    let e = t.slice(0, 6),
      n = t.slice(6),
      r = parseInt(n, 16);
    return Number.isNaN(r)
      ? null
      : { hex: `#${e.toUpperCase()}`, alpha: M(r / 255) };
  }
  return null;
}
function kn(e) {
  let t = Bn.exec(e);
  if (!t) return null;
  let n = Sn(Number(t[1])),
    r = Sn(Number(t[2])),
    i = Sn(Number(t[3])),
    a = Dn(t[4]);
  return { hex: `#${Cn(n)}${Cn(r)}${Cn(i)}`.toUpperCase(), alpha: a };
}
function An(e) {
  let t = e.trim();
  if (!t) return;
  if (t.endsWith(`%`)) {
    let e = Number(t.slice(0, -1));
    return Number.isFinite(e) ? e : void 0;
  }
  let n = Number(t);
  return Number.isFinite(n) ? n : void 0;
}
function jn(e) {
  let t = e.trim();
  if (!t || t.includes(`(`)) return null;
  let n = t,
    r,
    i,
    a,
    o = /^(.*)\/([\d.]+%?)$/.exec(n);
  if (o && ((n = o[1]?.trim() ?? ``), (r = An(o[2] ?? ``)), r === void 0))
    return null;
  let s = /^(.*?)([+-])([\d.]+%?)$/.exec(n);
  if (s) {
    n = s[1]?.trim() ?? ``;
    let e = An(s[3] ?? ``);
    if (e === void 0) return null;
    s[2] === `+` ? (i = e) : (a = e);
  }
  return !n || (r === void 0 && i === void 0 && a === void 0)
    ? null
    : { base: n, transform: { opacity: r, lighten: i, darken: a } };
}
function Mn(e) {
  let t = e.trim();
  if (!t) return null;
  let n = t.toLowerCase(),
    r = Ln[n] ?? n;
  if (xn(r)) return { type: S.COLOR_TYPE_SCHEME, value: r };
  if (n === `transparent`)
    return { type: S.COLOR_TYPE_RGB, value: F, alpha: 0 };
  if (!t.startsWith(`#`) && zn.test(t) && [3, 4, 6, 8].includes(t.length)) {
    let e = On(`#${t}`);
    if (e) return { type: S.COLOR_TYPE_RGB, value: e.hex, alpha: e.alpha };
  }
  let i = On(t);
  if (i) return { type: S.COLOR_TYPE_RGB, value: i.hex, alpha: i.alpha };
  let a = kn(t);
  if (a) return { type: S.COLOR_TYPE_RGB, value: a.hex, alpha: a.alpha };
  let o = _n(t);
  return o ? { type: S.COLOR_TYPE_RGB, value: o.hex, alpha: o.alpha } : null;
}
function Nn(e) {
  let t = e.trim();
  if (!/^var\b/i.test(t)) return;
  let n = /^var\(\s*--([a-z_][a-z0-9_-]*)\s*\)(.*)$/i.exec(t);
  if (!n) throw Error(`Invalid palette reference "${e}". Use var(--name).`);
  let r = n[2].trim(),
    i = r ? jn(`palette${r}`) : void 0;
  if (r && (!i || i.base !== `palette`))
    throw Error(`Invalid palette color transform "${r}".`);
  return { name: n[1], transform: i?.transform };
}
function Pn(e) {
  if (e) {
    for (let [t, n] of Object.entries(e))
      if (n !== void 0 && (!Number.isFinite(n) || n < 0 || n > 100))
        throw Error(`Color transform ${t} must be between 0 and 100.`);
    wn(e);
  }
}
function P(e) {
  if (!e) return F;
  let t = On(e.startsWith(`#`) ? e : `#${e}`);
  return t ? t.hex : (`${e}`, F);
}
function Fn(e, t) {
  let n = P(e);
  return t ? Xt(dn(Yt(n), t, `drawingml-crgb`)) : n.toUpperCase();
}
var In, Ln, Rn, zn, Bn, F, I;
function L() {
  return (L = e(() => {
    (l(),
      mn(),
      bn(),
      (In = new Set([
        `accent1`,
        `accent2`,
        `accent3`,
        `accent4`,
        `accent5`,
        `accent6`,
        `bg1`,
        `bg2`,
        `tx1`,
        `tx2`,
        `dk1`,
        `lt1`,
        `dk2`,
        `lt2`,
        `hlink`,
        `folHlink`,
      ])),
      (Ln = {
        background1: `bg1`,
        background2: `bg2`,
        text1: `tx1`,
        text2: `tx2`,
        dark1: `dk1`,
        dark2: `dk2`,
        light1: `lt1`,
        light2: `lt2`,
      }),
      (Rn = {
        [S.COLOR_TYPE_UNSPECIFIED]: `unspecified`,
        [S.COLOR_TYPE_RGB]: `rgb`,
        [S.COLOR_TYPE_SCHEME]: `theme`,
        [S.COLOR_TYPE_SYSTEM]: `system`,
        [S.UNRECOGNIZED]: `unspecified`,
      }),
      (zn = /^[0-9a-f]+$/i),
      (Bn =
        /^rgba?\(\s*(\d{1,3})\s*(?:,\s*|\s+)(\d{1,3})\s*(?:,\s*|\s+)(\d{1,3})(?:\s*(?:\/|,)\s*([\d.]+%?))?\s*\)$/i),
      (F = `#000000`),
      (I = class e {
        #e;
        #t = !1;
        #n;
        #r;
        #i;
        static validateConfig(t) {
          if (typeof t == `string`) {
            let e = jn(t),
              n = e?.base ?? t;
            if (!Mn(n)) throw Error(`Invalid color: ${t}`);
            let r = Bn.exec(n.trim());
            if (r && r.slice(1, 4).some((e) => Number(e) > 255))
              throw Error(`RGB color channels must be between 0 and 255: ${t}`);
            if (r?.[4]) {
              let e = Number(r[4].replace(/%$/, ``));
              if (!Number.isFinite(e) || e > 100)
                throw Error(`Color opacity must be between 0 and 100: ${t}`);
            }
            e && Pn(e.transform);
            return;
          }
          if (t.type === `proto`) {
            if (!t.proto || t.proto.type === S.COLOR_TYPE_UNSPECIFIED)
              throw Error(`Color requires a set native color.`);
            if (!t.proto.value.trim())
              throw Error(`Color value must be nonempty.`);
            if (
              t.proto.type === S.COLOR_TYPE_RGB &&
              !On(
                t.proto.value.startsWith(`#`)
                  ? t.proto.value
                  : `#${t.proto.value}`,
              )
            )
              throw Error(`Invalid native RGB color: ${t.proto.value}`);
            if (
              t.proto.transform &&
              Object.values(t.proto.transform).some(
                (e) => e !== void 0 && !Number.isFinite(e),
              )
            )
              throw Error(`Native color transforms must be finite.`);
            return;
          }
          if (t.type === `theme`) {
            if (!xn(t.value)) throw Error(`Invalid theme color: ${t.value}`);
          } else {
            if (Mn(t.value)?.type !== S.COLOR_TYPE_RGB)
              throw Error(`Invalid RGB color: ${t.value}`);
            e.validateConfig(t.value);
          }
          Pn(t.transform);
        }
        constructor(t, n) {
          ((this.#r = n), (this.#t = !0));
          let r = typeof t == `string` ? Nn(t) : void 0;
          if (r) {
            if (!n?.resolvePaletteColor)
              throw Error(
                `Palette reference "${r.name}" requires an authoring color context.`,
              );
            let t = n.resolvePaletteColor(r.name),
              i = new e(t, n).toProto();
            if (i === void 0) throw Error(`Unknown palette color "${r.name}".`);
            this.#e = {
              ...i,
              transform:
                r.transform === void 0
                  ? i.transform
                  : {
                      ...i.transform,
                      ...wn({
                        ...r.transform,
                        opacity:
                          r.transform.opacity === void 0
                            ? void 0
                            : ((i.transform?.alpha ?? 1e5) / 1e5) *
                              N(r.transform.opacity),
                      }),
                    },
            };
          } else if (typeof t == `string`)
            ((this.#e = {
              type: S.COLOR_TYPE_RGB,
              value: t,
              transform: void 0,
              lastColor: void 0,
            }),
              (this.#e.value = this.#a(t)));
          else if (t?.type === `proto`) {
            if (!t.proto || t.proto.type === S.COLOR_TYPE_UNSPECIFIED) {
              ((this.#e = {
                type: S.COLOR_TYPE_UNSPECIFIED,
                value: ``,
                transform: void 0,
                lastColor: void 0,
              }),
                (this.#t = !1),
                (this.#n = void 0));
              return;
            }
            ((this.#e = {
              type: t.proto?.type,
              value: t.proto?.value,
              transform: t.proto?.transform,
              lastColor: t.proto?.lastColor,
            }),
              this.#e.type === S.COLOR_TYPE_RGB &&
                this.#e.value.length === 8 &&
                (this.#e.value = this.#e.value.slice(2)),
              this.#e.type === S.COLOR_TYPE_RGB &&
                (this.#e.value = P(this.#e.value)));
          } else if (t?.type === `rgb`) {
            let e = Mn(t.value),
              n = e?.type === S.COLOR_TYPE_RGB ? e : null,
              r =
                typeof n?.alpha == `number` ||
                typeof t.transform?.opacity == `number`
                  ? (n?.alpha ?? 1) * N(t.transform?.opacity ?? 1)
                  : void 0;
            this.#e = {
              type: S.COLOR_TYPE_RGB,
              value: n?.value ?? P(t.value),
              transform: wn({
                opacity: r,
                lighten: t.transform?.lighten,
                darken: t.transform?.darken,
              }),
              lastColor: void 0,
            };
          } else if (t?.type === `theme`)
            this.#e = {
              type: S.COLOR_TYPE_SCHEME,
              value: t.value,
              transform: wn(t.transform),
              lastColor: void 0,
            };
          else throw Error(`Invalid color config`);
          this.#s();
        }
        get value() {
          return this.#e.value;
        }
        get hex() {
          return this.#t
            ? ((this.#n === void 0 || this.#e.type === S.COLOR_TYPE_SCHEME) &&
                this.#s(),
              this.#n ?? F)
            : F;
        }
        #a(e) {
          let t = e.trim();
          if (!t)
            return ((this.#e.type = S.COLOR_TYPE_RGB), this.#o(void 0), F);
          let n = jn(t),
            r = n ? Mn(n.base) : null,
            i = r ?? Mn(t);
          if (i) {
            ((this.#e.type = i.type), (this.#e.value = i.value));
            let e = r ? n?.transform : void 0,
              t = wn({
                opacity:
                  typeof i.alpha == `number` || typeof e?.opacity == `number`
                    ? (i.alpha ?? 1) * N(e?.opacity ?? 1)
                    : void 0,
                lighten: e?.lighten,
                darken: e?.darken,
              });
            return ((this.#e.transform = t), i.value);
          }
          return (
            `${e}`,
            (this.#e.type = S.COLOR_TYPE_RGB),
            (this.#e.value = F),
            this.#o(void 0),
            F
          );
        }
        #o(e) {
          if (e === void 0 || Number.isNaN(e) || e >= 1) {
            if (!this.#e.transform) {
              this.#s();
              return;
            }
            let { alpha: e, ...t } = this.#e.transform,
              n = Object.values(t).some((e) => e !== void 0 && e !== 0);
            ((this.#e.transform = n ? t : void 0), this.#s());
            return;
          }
          let t = Math.max(0, Math.min(e, 1)),
            n = { ...(this.#e.transform ?? {}) };
          ((n.alpha = Math.round(t * 1e5)), (this.#e.transform = n), this.#s());
        }
        get transform() {
          return this.#e.transform;
        }
        set transform(e) {
          let t = this.#e.transform,
            n = this.#n;
          try {
            ((this.#e.transform = e), this.#s(), this.#i?.(this));
          } catch (e) {
            throw ((this.#e.transform = t), (this.#n = n), e);
          }
        }
        setChangeHandler(e) {
          this.#i = e;
        }
        get type() {
          return Rn[this.#e.type];
        }
        get lastColor() {
          return this.#e.lastColor;
        }
        resolve(t) {
          let n = this.toProto();
          return new e(
            { type: `proto`, proto: n },
            { resolveThemeColor: (e) => t.themeMap.colorMap[e] },
          );
        }
        toProto() {
          if (!this.#t) return;
          let e =
            this.#e.type === S.COLOR_TYPE_RGB
              ? P(this.#e.value).slice(1)
              : this.#e.value;
          return {
            type: this.#e.type,
            value: e,
            transform: En(this.#e.transform),
            lastColor: this.#e.lastColor,
          };
        }
        toConfig() {
          if (this.#t) {
            if (this.type === `theme`) {
              let e = Tn(this.#e.transform);
              return e
                ? { type: `theme`, value: this.#e.value, transform: e }
                : this.#e.value;
            }
            if (this.type === `rgb`) {
              let e = this.#e.transform,
                t = e?.alpha,
                { alpha: n, ...r } = e ?? {},
                i = Object.values(r).some((e) => e !== void 0 && e !== 0),
                a = P(this.#e.value),
                o = i ? Fn(a, e) : a;
              if (typeof t == `number`) {
                let { r: e, g: n, b: r } = Yt(o);
                return `rgba(${e}, ${n}, ${r}, ${M(t / 1e5)})`;
              }
              return o;
            }
            if (this.type === `system`) {
              let e = this.#e.lastColor;
              return e ? P(e) : F;
            }
          }
        }
        toMarkdown() {
          return this.hex;
        }
        clone() {
          return new e({ type: `proto`, proto: this.#e }, this.#r);
        }
        #s() {
          if (!this.#t) {
            this.#n = void 0;
            return;
          }
          let e = this.#e.type ?? S.COLOR_TYPE_UNSPECIFIED;
          if (e === S.COLOR_TYPE_RGB) {
            this.#n = Fn(this.#e.value, this.#e.transform);
            return;
          }
          if (e === S.COLOR_TYPE_SYSTEM) {
            let e = this.#e.lastColor;
            ((e ||= F), (this.#n = Fn(e, this.#e.transform)));
            return;
          }
          if (e === S.COLOR_TYPE_SCHEME) {
            let e = this.#r?.resolveThemeColor;
            if (!e) {
              this.#n = F;
              return;
            }
            let t = e(this.#e.value);
            if (!t) {
              (`${this.#e.value}`, (this.#n = F));
              return;
            }
            let n = P(t);
            this.#n = Fn(n, this.#e.transform);
            return;
          }
          this.#n = F;
        }
      }));
  }))();
}
function Vn(e, t) {
  let n;
  if (e)
    for (let t of e) t.type === v.PICTURE_EFFECT_TYPE_ALPHA_MOD_FIX && (n = t);
  return (n?.alphaModFix ?? t ?? 1e5) / 1e5;
}
function Hn(e, t) {
  let n = { type: v.PICTURE_EFFECT_TYPE_ALPHA_MOD_FIX, alphaModFix: t };
  return e
    ? [...e.filter((e) => e.type !== v.PICTURE_EFFECT_TYPE_ALPHA_MOD_FIX), n]
    : [n];
}
function Un() {
  return (Un = e(() => {
    l();
  }))();
}
var Wn, Gn, Kn, qn;
function Jn() {
  return (Jn = e(() => {
    (l(),
      L(),
      o(),
      (Wn = { [x.PATTERN_TYPE_UNSPECIFIED]: null, [x.UNRECOGNIZED]: null }));
    for (let [e, t] of Object.entries(y)) Wn[t] = e;
    ((Gn = Wn),
      (Kn = y),
      (qn = class {
        #e = { patternType: x.PATTERN_TYPE_UNSPECIFIED };
        #t;
        #n;
        #r = !1;
        #i;
        #a;
        constructor(e, t) {
          if (((this.#a = t), e.type === `proto`)) {
            let n = e.proto;
            if (!n) return;
            ((this.#e.patternType =
              n.patternType ?? x.PATTERN_TYPE_UNSPECIFIED),
              (this.#e.preset = n.preset),
              (this.#t = n.color
                ? new I({ type: `proto`, proto: n.color }, t)
                : void 0),
              this.#u());
            return;
          }
          ((this.#e.patternType = Kn[e.type]),
            (this.#t = new I(e.color, t)),
            this.#u());
        }
        get type() {
          return Gn[this.#e.patternType];
        }
        get patternType() {
          return this.#e.patternType;
        }
        set type(e) {
          this.#l(() => {
            ((this.#e.patternType = Kn[e]),
              (this.#e.preset = void 0),
              this.#u());
          });
        }
        get color() {
          return this.#t;
        }
        set color(e) {
          this.#l(() => {
            e !== this.#t &&
              (e instanceof I
                ? ((this.#t = e), (this.#n = e), this.#i && this.#o())
                : ((this.#t = new I(e, this.#a)), (this.#n = void 0)),
              this.#u());
          });
        }
        setChangeHandler(e) {
          (e || this.#i) && (e && this.#o(), (this.#i = e), this.#s());
        }
        #o() {
          this.#n &&= ((this.#t = this.#n.clone()), void 0);
        }
        #s() {
          this.#t?.setChangeHandler(this.#i ? this.#c : void 0);
        }
        #c = () => {
          this.#i?.(this);
        };
        #l(e) {
          if (!this.#i) {
            e();
            return;
          }
          let t = this.#e.patternType,
            n = this.#e.preset,
            r = this.#t,
            i = this.#n,
            a = this.#r;
          try {
            (e(), this.#i(this));
          } catch (e) {
            throw (
              (this.#e.patternType = t),
              (this.#e.preset = n),
              (this.#t = r),
              (this.#n = i),
              (this.#r = a),
              e
            );
          }
          r !== this.#t && (r?.setChangeHandler(void 0), this.#s());
        }
        toProto() {
          return this.#r
            ? {
                patternType: this.#e.patternType,
                ...(this.#e.preset === void 0
                  ? {}
                  : { preset: this.#e.preset }),
                color: this.#t?.toProto() ?? void 0,
              }
            : null;
        }
        toConfig() {
          if (!this.#r) return;
          let e = this.type;
          if (!e || !this.#t) return;
          let t = this.#t.toConfig();
          if (t) return { type: e, color: t };
        }
        #u() {
          this.#r =
            this.#e.patternType !== x.PATTERN_TYPE_UNSPECIFIED ||
            !!this.#t ||
            this.#e.preset !== void 0;
        }
      }));
  }))();
}
function Yn(e, t) {
  let n = [],
    r = 0,
    i = null,
    a = ``;
  for (let o = 0; o < e.length; o += 1) {
    let s = e[o];
    if (s) {
      if (i) {
        ((a += s), s === i && e[o - 1] !== `\\` && (i = null));
        continue;
      }
      if (s === `"` || s === `'`) {
        ((i = s), (a += s));
        continue;
      }
      if (s === `(`) {
        ((r += 1), (a += s));
        continue;
      }
      if (s === `)`) {
        ((r = Math.max(0, r - 1)), (a += s));
        continue;
      }
      if (s === t && r === 0) {
        let e = a.trim();
        (e.length > 0 && n.push(e), (a = ``));
        continue;
      }
      a += s;
    }
  }
  let o = a.trim();
  return (o.length > 0 && n.push(o), n);
}
function Xn(e) {
  let t = [],
    n = 0,
    r = null,
    i = ``,
    a = () => {
      let e = i.trim();
      (e.length > 0 && t.push(e), (i = ``));
    };
  for (let t = 0; t < e.length; t += 1) {
    let o = e[t];
    if (o) {
      if (r) {
        ((i += o), o === r && e[t - 1] !== `\\` && (r = null));
        continue;
      }
      if (o === `"` || o === `'`) {
        ((r = o), (i += o));
        continue;
      }
      if (o === `(`) {
        ((n += 1), (i += o));
        continue;
      }
      if (o === `)`) {
        ((n = Math.max(0, n - 1)), (i += o));
        continue;
      }
      if (n === 0 && nr.test(o)) {
        a();
        continue;
      }
      i += o;
    }
  }
  return (a(), t);
}
function Zn(e, t) {
  let n = e.trim(),
    r = n.indexOf(`(`);
  if (r <= 0 || !n.endsWith(`)`)) return null;
  let i = n.slice(0, r).trim().toLowerCase();
  return t.includes(i) ? n.slice(r + 1, -1).trim() : null;
}
function R(e) {
  let t = e.trim().toLowerCase(),
    n = /^(-?\d+(?:\.\d+)?)(px)?$/.exec(t);
  if (!n) return null;
  let r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}
function Qn(e) {
  let t = e.trim().toLowerCase(),
    n = /^(-?\d+(?:\.\d+)?)deg$/.exec(t);
  if (!n) return null;
  let r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}
function $n(e) {
  let t = e.trim(),
    n = /^(-?\d+(?:\.\d+)?)%$/.exec(t);
  if (!n) return null;
  let r = Number(n[1]);
  return Number.isFinite(r) ? r : null;
}
function er(e) {
  let t = e.trim(),
    n = t.endsWith(`%`) ? t.slice(0, -1) : t,
    r = Number(n);
  return Number.isFinite(r) ? r : null;
}
function tr(e) {
  let t = e.trim();
  return t.length >= 2 &&
    ((t.startsWith(`"`) && t.endsWith(`"`)) ||
      (t.startsWith(`'`) && t.endsWith(`'`)))
    ? t.slice(1, -1)
    : t;
}
var nr;
function z() {
  return (z = e(() => {
    nr = /\s/;
  }))();
}
function rr(e) {
  let t = e.trim();
  if (!t) return null;
  if (t.toLowerCase() === `none`) return { type: `none` };
  let n = Zn(t, [`linear`, `gradient`]);
  if (n !== null) return ir(n, `linear`);
  let r = Zn(t, [`path`, `radial`]);
  return r === null ? null : ir(r, `path`);
}
function ir(e, t) {
  let n = Yn(e, `,`);
  if (n.length < 2)
    throw Error(`${t}(...) fill requires at least two color stops.`);
  let r,
    i = n,
    a = Qn(n[0] ?? ``);
  if (
    (t === `linear` && a !== null && ((r = a), (i = n.slice(1))), i.length < 2)
  )
    throw Error(`${t}(...) fill requires at least two color stops.`);
  let o = or(i.map(ar));
  return { type: `gradient`, gradientKind: t, angleDeg: r, stops: o };
}
function ar(e) {
  let t = e.trim();
  if (!t) throw Error(`Gradient stop cannot be empty.`);
  let n = 0;
  for (let e = t.length - 1; e >= 0; --e) {
    let r = t[e];
    if (r) {
      if (r === `)`) {
        n += 1;
        continue;
      }
      if (r === `(`) {
        n = Math.max(0, n - 1);
        continue;
      }
      if (n === 0 && /\s/.test(r)) {
        let n = t.slice(0, e).trim(),
          r = $n(t.slice(e + 1).trim());
        if (n.length > 0 && r !== null) return { color: n, offset: r };
        break;
      }
    }
  }
  return { color: t };
}
function or(e) {
  if (e.every((e) => e.offset !== void 0))
    return e.map((e) => ({ color: e.color, offset: sr(e.offset ?? 0) }));
  let t = e.length - 1;
  return e.map((e, n) => ({ color: e.color, offset: sr((n / t) * 100) }));
}
function sr(e) {
  return Math.max(0, Math.min(Math.round(e * 1e3), 1e5));
}
function cr() {
  return (cr = e(() => {
    z();
  }))();
}
function lr(e) {
  let t = e.trim();
  if (!t) return null;
  if (t.toLowerCase() === `none`)
    return { style: `solid`, fill: { type: `none` } };
  let n = Xn(t);
  if (n.length === 0) return null;
  let r,
    i,
    a = [];
  return (
    n.forEach((e) => {
      let t = R(e);
      if (t !== null && r === void 0) {
        r = t;
        return;
      }
      let n = ur[e.trim().toLowerCase()];
      if (n && i === void 0) {
        i = n;
        return;
      }
      a.push(e);
    }),
    a.length === 0
      ? r === void 0 && i === void 0
        ? null
        : { style: i ?? `solid`, width: r }
      : { style: i ?? `solid`, width: r ?? 1, fill: a.join(` `) }
  );
}
var ur;
function dr() {
  return (dr = e(() => {
    (z(),
      (ur = {
        solid: `solid`,
        dash: `dashed`,
        dashed: `dashed`,
        dot: `dotted`,
        dotted: `dotted`,
        dashdot: `dash-dot`,
        "dash-dot": `dash-dot`,
        dashdotdot: `dash-dot-dot`,
        "dash-dot-dot": `dash-dot-dot`,
      }));
  }))();
}
function fr(e) {
  let t = e.trim();
  return t.includes(`:`) || t.includes(`;`);
}
function pr(e) {
  let t = e.trim();
  if (!t) return {};
  let n = Yn(t, `;`),
    r = {};
  return (
    n.forEach((e) => {
      let t = e.indexOf(`:`);
      if (t <= 0)
        throw Error(
          `Text style declaration "${e}" must use "key: value" syntax.`,
        );
      let n = e.slice(0, t).trim().toLowerCase(),
        i = e.slice(t + 1).trim();
      if (i)
        switch (n) {
          case `font`:
            gr(r, i);
            return;
          case `size`:
          case `font-size`: {
            let e = _r(i);
            e !== null && (r.fontSize = e);
            return;
          }
          case `family`:
          case `font-family`:
          case `typeface`:
            r.typeface = tr(i);
            return;
          case `weight`:
          case `font-weight`:
            r.bold = br(i);
            return;
          case `italic`:
          case `font-style`:
            r.italic = xr(i, `italic`);
            return;
          case `color`:
            r.color = i;
            return;
          case `fill`:
            r.fill = i;
            return;
          case `highlight`:
            r.highlight = i;
            return;
          case `outline`:
          case `stroke`: {
            let e = lr(i);
            e && (r.outline = e);
            return;
          }
          case `shadow`:
          case `text-shadow`:
            r.shadow = i;
            return;
          case `leading`: {
            let e = er(i);
            e !== null && (r.lineSpacing = e);
            return;
          }
          case `align`:
          case `alignment`:
            r.alignment = i;
            return;
          case `anchor`:
          case `valign`:
          case `vertical-align`:
          case `vertical-alignment`:
            r.anchor = mr(i);
            return;
          case `wrap`:
            r.wrap = Sr(i);
            return;
          case `underline`:
            r.underline = Cr(i);
            return;
          case `inset`:
          case `insets`:
          case `padding`:
            r.insets = wr(i);
            return;
          case `autofit`:
          case `auto-fit`:
            r.autoFit = Tr(i);
            return;
          default:
            throw Error(`Unsupported text style declaration key "${n}".`);
        }
    }),
    r
  );
}
function mr(e) {
  let t = e.trim().toLowerCase();
  if (t === `top`) return d.ANCHOR_TYPE_TOP;
  if (t === `middle` || t === `center`) return d.ANCHOR_TYPE_MIDDLE;
  if (t === `bottom`) return d.ANCHOR_TYPE_BOTTOM;
  throw Error(`Unsupported text anchor "${e}".`);
}
function hr(e) {
  return typeof e == `string` && fr(e) ? pr(e) : e;
}
function gr(e, t) {
  let n = Xn(t);
  if (n.length === 0) return;
  let r = -1;
  if (
    (n.forEach((t, n) => {
      if (r >= 0) return;
      let [i, a] = t.split(`/`, 2);
      if (a !== void 0)
        throw Error(
          `Text style font shorthand does not support slash line spacing. Use "leading: <number>" instead.`,
        );
      let o = vr(i ?? ``);
      o !== null && ((r = n), (e.fontSize = o));
    }),
    r >= 0)
  ) {
    let t = n.slice(0, r),
      i = n.slice(r + 1);
    (t.forEach((t) => {
      let n = t.toLowerCase();
      if (n === `italic`) {
        e.italic = !0;
        return;
      }
      yr(n) && (e.bold = br(n));
    }),
      i.length > 0 && (e.typeface = tr(i.join(` `))));
    return;
  }
  e.typeface = tr(n.join(` `));
}
function _r(e) {
  let t = e.trim().toLowerCase();
  if (!t) return null;
  if (t.endsWith(`pt`)) {
    let e = Number(t.slice(0, -2));
    return Number.isFinite(e) ? (e * 96) / 72 : null;
  }
  return R(t);
}
function vr(e) {
  let t = e.trim().toLowerCase();
  return !t || (!t.endsWith(`px`) && !t.endsWith(`pt`)) ? null : _r(t);
}
function yr(e) {
  return (
    e === `normal` ||
    e === `regular` ||
    e === `medium` ||
    e === `semibold` ||
    e === `bold` ||
    /^\d+$/.test(e)
  );
}
function br(e) {
  let t = e.trim().toLowerCase();
  if (t === `bold` || t === `semibold`) return !0;
  if (t === `medium` || t === `normal` || t === `regular`) return !1;
  let n = Number(t);
  if (!Number.isFinite(n)) throw Error(`Unsupported font weight "${e}".`);
  return n >= 600;
}
function xr(e, t) {
  let n = e.trim().toLowerCase();
  if (n === t || n === `true` || n === `yes`) return !0;
  if (n === `normal` || n === `false` || n === `no`) return !1;
  throw Error(`Unsupported boolean-like value "${e}".`);
}
function Sr(e) {
  let t = e.trim().toLowerCase();
  if (t === `square` || t === `wrap` || t === `wrapped`) return `square`;
  if (t === `none` || t === `nowrap` || t === `no-wrap`) return `none`;
  throw Error(`Unsupported text wrap value "${e}".`);
}
function Cr(e) {
  let t = e.trim().toLowerCase();
  return t === `true` || t === `yes` || t === `underline`
    ? `sng`
    : t === `false` || t === `none`
      ? `none`
      : e.trim();
}
function wr(e) {
  let t = Xn(e).map((e) => R(e));
  if (t.some((e) => e === null)) throw Error(`Unsupported inset value "${e}".`);
  let n = t;
  if (n.length === 1)
    return { top: n[0], right: n[0], bottom: n[0], left: n[0] };
  if (n.length === 2)
    return { top: n[0], right: n[1], bottom: n[0], left: n[1] };
  if (n.length === 3)
    return { top: n[0], right: n[1], bottom: n[2], left: n[1] };
  if (n.length === 4)
    return { top: n[0], right: n[1], bottom: n[2], left: n[3] };
  throw Error(`Inset value "${e}" must contain 1-4 lengths.`);
}
function Tr(e) {
  let t = e.trim().toLowerCase();
  if (t === `none`) return `none`;
  if (t === `shrink` || t === `shrinktext` || t === `shrink-text`)
    return `shrinkText`;
  if (t === `resize` || t === `resizeshapetofittext` || t === `resize-shape`)
    return `resizeShapeToFitText`;
  throw Error(`Unsupported autoFit value "${e}".`);
}
function Er() {
  return (Er = e(() => {
    (l(), dr(), z());
  }))();
}
function Dr(e) {
  let t = e.trim();
  if (!t) return null;
  let n = t.toLowerCase();
  switch (n) {
    case `shadow-none`:
    case `shadow-sm`:
    case `shadow`:
    case `shadow-md`:
    case `shadow-lg`:
    case `shadow-xl`:
    case `shadow-2xl`:
      return n;
    default:
      return null;
  }
}
function Or() {
  return (Or = e(() => {}))();
}
function kr(e, t) {
  let n = e.trim();
  if (!n) return null;
  if (n.toLowerCase() === `none` || n.toLowerCase() === `shadow-none`)
    return { kind: `none` };
  let r = Dr(n);
  if (r) return kr(Ar(r), t);
  let i = Xn(n);
  if (i.length < 3) return null;
  let a = R(i[0] ?? ``),
    o = R(i[1] ?? ``),
    s = R(i[2] ?? ``);
  if (a === null || o === null || s === null) return null;
  let c = i[3];
  if (!c && i.length === 3) c = `#000000/0.18`;
  else if (!c) return null;
  let l = new I(c, t).toProto(),
    u = Math.sqrt(a * a + o * o),
    d = Math.round((Math.atan2(o, a) * 180 * 6e4) / Math.PI);
  return {
    kind: `custom`,
    effectStyle: {
      effects: [
        {
          type: ae.EFFECT_TYPE_OUTER_SHADOW,
          shadow: {
            color: l ?? void 0,
            blurRadius: D(s),
            distance: D(u),
            direction: d,
          },
        },
      ],
    },
  };
}
function Ar(e) {
  switch (e) {
    case `shadow-sm`:
      return `0px 1px 2px #000000/0.10`;
    case `shadow`:
      return `0px 2px 4px #000000/0.12`;
    case `shadow-md`:
      return `0px 4px 8px #000000/0.16`;
    case `shadow-lg`:
      return `0px 10px 15px #000000/0.16`;
    case `shadow-xl`:
      return `0px 20px 25px #000000/0.18`;
    case `shadow-2xl`:
      return `0px 25px 50px #000000/0.22`;
    default:
      return `none`;
  }
}
function jr() {
  return (jr = e(() => {
    (ie(), O(), L(), z());
  }))();
}
function Mr(e, t, n) {
  if (e.length === 0)
    throw Error(`Gradient fills require at least one color stop.`);
  if (t !== void 0 && t !== 1 && t !== 1e5)
    throw Error(`Gradient offsetScale must be 1 or 100000.`);
  let r = t ?? (e.every((e) => e.offset <= 1) ? 1 : 1e5);
  for (let t of e)
    if (!Number.isFinite(t.offset) || t.offset < 0 || t.offset > r)
      throw Error(
        `Gradient stop offsets must be finite numbers between 0 and ${r}.`,
      );
  return e.map((e) => ({
    position: Math.round((e.offset / r) * 1e5),
    color: new I(e.color, n).toProto(),
  }));
}
function Nr() {
  return (Nr = e(() => {
    L();
  }))();
}
function Pr(e, t) {
  return e === g.FILL_TYPE_GRADIENT
    ? t === void 0 || t === s.GRADIENT_KIND_UNSPECIFIED
      ? zr[Lr]
      : t
    : (t ?? null);
}
function Fr(e) {
  if (e === void 0) return null;
  if (!Number.isFinite(e))
    throw Error(`Gradient angleDeg must be a finite number.`);
  return ((e % 360) + 360) % 360;
}
function Ir(e) {
  if (!e || e.type !== g.FILL_TYPE_UNSPECIFIED) return !1;
  let t = (e.gradientStops?.length ?? 0) > 0,
    n =
      e.color !== void 0 ||
      e.pattern !== void 0 ||
      e.relId !== void 0 ||
      e.imageReference !== void 0 ||
      e.alphaModFix !== void 0 ||
      !!e.pictureEffects?.length ||
      e.stretchFillRect !== void 0 ||
      e.fillRect !== void 0 ||
      (e.pathType !== void 0 &&
        e.pathType !== r.GRADIENT_PATH_TYPE_UNSPECIFIED) ||
      e.srcRect !== void 0 ||
      e.tile !== void 0 ||
      (e.gradientKind !== void 0 &&
        e.gradientKind !== s.GRADIENT_KIND_UNSPECIFIED) ||
      e.angleDeg !== void 0;
  return !t && !n;
}
function B() {
  return new I({ type: `proto`, proto: void 0 });
}
var Lr, Rr, zr, V;
function Br() {
  return (Br = e(() => {
    (l(),
      L(),
      Un(),
      Jn(),
      cr(),
      Nr(),
      (Lr = `linear`),
      (Rr = {
        [s.GRADIENT_KIND_LINEAR]: `linear`,
        [s.GRADIENT_KIND_PATH]: `path`,
        [s.GRADIENT_KIND_UNSPECIFIED]: null,
        [s.UNRECOGNIZED]: null,
      }),
      (zr = { linear: s.GRADIENT_KIND_LINEAR, path: s.GRADIENT_KIND_PATH }),
      (V = class {
        #e = {};
        #t;
        #n;
        #r;
        #i;
        #a;
        #o;
        #s;
        #c;
        #l;
        #u;
        #d;
        #f;
        #p;
        #m;
        #h;
        #g;
        #_;
        #v;
        #y;
        #b = !1;
        #x = !1;
        #S;
        #C;
        constructor(e, t) {
          if (((this.#C = t), typeof e == `string`)) {
            let n = rr(e);
            if (n && typeof n == `object` && n.type === `none`) {
              ((this.#x = !0),
                (this.#r = g.FILL_TYPE_UNSPECIFIED),
                (this.#i = B()),
                (this.#a = void 0),
                (this.#o = null),
                (this.#s = null),
                (this.#l = void 0),
                (this.#u = void 0),
                (this.#d = void 0),
                (this.#f = void 0));
              return;
            }
            if (n && typeof n == `object` && n.type === `gradient`) {
              ((this.#r = g.FILL_TYPE_GRADIENT),
                (this.#i = B()),
                (this.#a = Mr(n.stops, 1e5, t)),
                (this.#o = zr[n.gradientKind ?? Lr]),
                (this.#s = Fr(n.angleDeg)),
                (this.#c = n.isScaled),
                (this.#h = n.tileRect));
              return;
            }
            if (e.trim().toLowerCase() === `none`) {
              ((this.#x = !0),
                (this.#r = g.FILL_TYPE_UNSPECIFIED),
                (this.#i = B()),
                (this.#a = void 0),
                (this.#o = null),
                (this.#s = null),
                (this.#l = void 0),
                (this.#u = void 0),
                (this.#d = void 0),
                (this.#f = void 0));
              return;
            }
            ((this.#r = g.FILL_TYPE_SOLID), (this.#i = new I(e, t)));
          } else
            e?.type === `proto`
              ? ((this.#e = structuredClone({
                  id: e.proto?.id,
                  gradientFlip: e.proto?.gradientFlip,
                  lum: e.proto?.lum,
                  duotone: e.proto?.duotone,
                  grayscale: e.proto?.grayscale,
                })),
                (this.#b = e.proto !== void 0),
                (this.#x = Ir(e.proto)),
                (this.#r = e.proto?.type ?? g.FILL_TYPE_UNSPECIFIED),
                (this.#i = new I({ type: `proto`, proto: e.proto?.color }, t)),
                (this.#l = new qn(
                  { type: `proto`, proto: e.proto?.pattern },
                  t,
                )),
                (this.#t = e.proto?.relId),
                (this.#a = e.proto?.gradientStops ?? []),
                (this.#o = Pr(this.#r, e.proto?.gradientKind)),
                (this.#s = e.proto?.angleDeg ?? null),
                (this.#c = e.proto?.isScaled),
                (this.#u = e.proto?.imageReference),
                (this.#d = e.proto?.alphaModFix),
                (this.#f = e.proto?.pictureEffects),
                (this.#p = e.proto?.stretchFillRect),
                (this.#m = e.proto?.fillRect),
                (this.#h = e.proto?.tileRect),
                (this.#g = e.proto?.pathType),
                (this.#_ = e.proto?.srcRect),
                (this.#v = e.proto?.rotateWithShape),
                (this.#y = e.proto?.tile))
              : e?.type === `none`
                ? ((this.#x = !0),
                  (this.#r = g.FILL_TYPE_UNSPECIFIED),
                  (this.#i = B()),
                  (this.#a = void 0),
                  (this.#o = null),
                  (this.#s = null),
                  (this.#l = void 0),
                  (this.#u = void 0),
                  (this.#d = void 0),
                  (this.#f = void 0))
                : e?.type === `solid`
                  ? ((this.#r = g.FILL_TYPE_SOLID),
                    (this.#i = new I(e.color, t)),
                    (this.#l = e.pattern ? new qn(e.pattern, t) : void 0))
                  : e?.type === `gradient`
                    ? ((this.#r = g.FILL_TYPE_GRADIENT),
                      (this.#i = B()),
                      (this.#a = Mr(e.stops, e.offsetScale, t)),
                      (this.#o = zr[e.gradientKind ?? Lr]),
                      (this.#s = Fr(e.angleDeg)),
                      (this.#c = e.isScaled),
                      (this.#h = e.tileRect),
                      (this.#m = e.fillRect),
                      (this.#g = e.pathType))
                    : e?.type === `image`
                      ? ((this.#r = g.FILL_TYPE_PICTURE),
                        (this.#i = B()),
                        (this.#u = e.imageReference),
                        (this.#d = e.alphaModFix),
                        (this.#f = e.pictureEffects),
                        (this.#p = e.stretchFillRect),
                        (this.#m = e.fillRect),
                        (this.#g = e.pathType),
                        (this.#_ = e.srcRect),
                        (this.#v = e.rotateWithShape),
                        (this.#y = e.tile))
                      : ((this.#r = g.FILL_TYPE_UNSPECIFIED),
                        (this.#i = B()),
                        (this.#a = void 0),
                        (this.#o = null),
                        (this.#s = null),
                        (this.#l = void 0),
                        (this.#u = void 0),
                        (this.#d = void 0),
                        (this.#f = void 0));
        }
        get type() {
          return this.#r;
        }
        get isSet() {
          return this.#x || this.#r !== g.FILL_TYPE_UNSPECIFIED;
        }
        get isExplicitNone() {
          return this.#x;
        }
        get relId() {
          return this.#t;
        }
        get gradientKind() {
          return this.#o ? Rr[this.#o] : null;
        }
        get angleDeg() {
          return this.#s ?? null;
        }
        get isScaled() {
          return this.#c;
        }
        get imageReference() {
          return this.#u;
        }
        get stretchFillRect() {
          return this.#p;
        }
        get fillRect() {
          return this.#m;
        }
        get tileRect() {
          return this.#h;
        }
        get srcRect() {
          return this.#_;
        }
        get rotateWithShape() {
          return this.#v;
        }
        get tile() {
          return this.#y;
        }
        get pathType() {
          return this.#g;
        }
        get alphaModFix() {
          return this.#d;
        }
        get pictureEffects() {
          return this.#f;
        }
        get transparency() {
          return this.#n;
        }
        get gradientStops() {
          return this.#a;
        }
        get pattern() {
          return this.#l;
        }
        get opacity() {
          if (this.#x) return 0;
          if (this.#r === g.FILL_TYPE_PICTURE) return Vn(this.#f, this.#d);
          if (this.#r === g.FILL_TYPE_GRADIENT && this.#a?.length) {
            let e = this.#a[0].color?.transform?.alpha ?? 1e5;
            return this.#a.some((t) => (t.color?.transform?.alpha ?? 1e5) !== e)
              ? void 0
              : e / 1e5;
          }
          return (this.#i.transform?.alpha ?? 1e5) / 1e5;
        }
        set opacity(e) {
          if (!Number.isFinite(e) || e < 0 || e > 1)
            throw Error(`Fill opacity must be between 0 and 1.`);
          if (this.#x) return;
          let t = Math.round(e * 1e5),
            n = {
              pictureEffects: this.#f,
              alphaModFix: this.#d,
              gradientStops: this.#a,
              colorTransform: this.#i.transform,
              patternTransform: this.#l?.color?.transform,
            };
          (this.#i.setChangeHandler(void 0), this.#l?.setChangeHandler(void 0));
          try {
            (this.#r === g.FILL_TYPE_PICTURE
              ? ((this.#f = Hn(this.#f, t)), (this.#d = t))
              : this.#r === g.FILL_TYPE_GRADIENT && this.#a
                ? (this.#a = this.#a.map((e) =>
                    e.color
                      ? {
                          ...e,
                          color: {
                            ...e.color,
                            transform: { ...e.color.transform, alpha: t },
                          },
                        }
                      : e,
                  ))
                : ((this.#i.transform = { ...this.#i.transform, alpha: t }),
                  this.#l?.color &&
                    (this.#l.color.transform = {
                      ...this.#l.color.transform,
                      alpha: t,
                    })),
              this.#S?.(this));
          } catch (e) {
            throw (
              (this.#f = n.pictureEffects),
              (this.#d = n.alphaModFix),
              (this.#a = n.gradientStops),
              (this.#i.transform = n.colorTransform),
              this.#l?.color && (this.#l.color.transform = n.patternTransform),
              e
            );
          } finally {
            (this.#E(), this.#l?.setChangeHandler(this.#S ? this.#T : void 0));
          }
        }
        get color() {
          return this.#i;
        }
        set color(e) {
          let t = new I(e, this.#C);
          if (!this.#S) {
            this.#w(t);
            return;
          }
          let n = {
            type: this.#r,
            color: this.#i,
            gradientStops: this.#a,
            gradientKind: this.#o,
            angleDeg: this.#s,
            isScaled: this.#c,
            tileRect: this.#h,
            relId: this.#t,
            imageReference: this.#u,
            alphaModFix: this.#d,
            pictureEffects: this.#f,
            stretchFillRect: this.#p,
            fillRect: this.#m,
            pathType: this.#g,
            srcRect: this.#_,
            rotateWithShape: this.#v,
            tile: this.#y,
          };
          try {
            (this.#w(t), this.#S(this));
          } catch (e) {
            throw (
              (this.#r = n.type),
              (this.#i = n.color),
              (this.#a = n.gradientStops),
              (this.#o = n.gradientKind),
              (this.#s = n.angleDeg),
              (this.#c = n.isScaled),
              (this.#h = n.tileRect),
              (this.#t = n.relId),
              (this.#u = n.imageReference),
              (this.#d = n.alphaModFix),
              (this.#f = n.pictureEffects),
              (this.#p = n.stretchFillRect),
              (this.#m = n.fillRect),
              (this.#g = n.pathType),
              (this.#_ = n.srcRect),
              (this.#v = n.rotateWithShape),
              (this.#y = n.tile),
              e
            );
          }
          (n.color.setChangeHandler(void 0), this.#E());
        }
        #w(e) {
          ((this.#r = g.FILL_TYPE_SOLID),
            (this.#i = e),
            (this.#a = []),
            (this.#o = null),
            (this.#s = null),
            (this.#c = void 0),
            (this.#h = void 0),
            (this.#t = void 0),
            (this.#u = void 0),
            (this.#d = void 0),
            (this.#f = void 0),
            (this.#p = void 0),
            (this.#m = void 0),
            (this.#g = void 0),
            (this.#_ = void 0),
            (this.#v = void 0),
            (this.#y = void 0));
        }
        #T = () => {
          this.#S?.(this);
        };
        setChangeHandler(e) {
          (e || this.#S) &&
            ((this.#S = e),
            this.#E(),
            this.#l?.setChangeHandler(e ? this.#T : void 0));
        }
        #E() {
          this.#i.setChangeHandler(this.#S ? this.#T : void 0);
        }
        toProto() {
          let e = this.#i.toProto(),
            t = this.#l?.toProto(),
            n = this.#a,
            r =
              t &&
              (this.#r === g.FILL_TYPE_SOLID ||
                this.#r === g.FILL_TYPE_UNSPECIFIED)
                ? g.FILL_TYPE_PATTERN
                : this.#r,
            i = {
              ...structuredClone(this.#e),
              type: r,
              color: e ?? void 0,
              gradientStops: n ?? [],
              relId: this.#t,
              gradientKind: this.#o ?? void 0,
              angleDeg: this.#s ?? void 0,
              isScaled: this.#c,
              pattern: t ?? void 0,
              imageReference: this.#u,
              alphaModFix: this.#d,
              pictureEffects: this.#f ?? [],
              stretchFillRect: this.#p,
              fillRect: this.#m,
              tileRect: this.#h,
              pathType: this.#g,
              srcRect: this.#_,
              rotateWithShape: this.#v,
              tile: this.#y,
            };
          return Object.values(this.#e).some((e) => e !== void 0) ||
            r !== g.FILL_TYPE_UNSPECIFIED ||
            e ||
            t ||
            this.#t ||
            this.#o != null ||
            this.#s != null ||
            this.#c !== void 0 ||
            this.#u !== void 0 ||
            this.#d !== void 0 ||
            this.#f?.length ||
            this.#p !== void 0 ||
            this.#m !== void 0 ||
            this.#h !== void 0 ||
            this.#g !== void 0 ||
            this.#_ !== void 0 ||
            this.#v !== void 0 ||
            this.#y !== void 0
            ? i
            : this.#x || this.#b
              ? {
                  type: g.FILL_TYPE_UNSPECIFIED,
                  color: void 0,
                  gradientStops: [],
                  pictureEffects: [],
                }
              : void 0;
        }
        toConfig(e = {}) {
          if (this.#x) return { type: `none` };
          if (this.#b && e.preserveProto !== !1)
            return { type: `proto`, proto: this.toProto() };
          let t = this.#l?.toConfig(),
            n = this.#i.toConfig(),
            r = !!t;
          if (this.#r === g.FILL_TYPE_PICTURE && this.#u !== void 0)
            return {
              type: `image`,
              imageReference: this.#u,
              alphaModFix: this.#d,
              pictureEffects: this.#f,
              stretchFillRect: this.#p,
              fillRect: this.#m,
              pathType: this.#g,
              srcRect: this.#_,
              rotateWithShape: this.#v,
              tile: this.#y,
            };
          if (this.#r === g.FILL_TYPE_GRADIENT) {
            let e =
                this.#a?.map((e) => ({
                  offset: e.position,
                  color: new I(
                    { type: `proto`, proto: e.color },
                    this.#C,
                  ).toConfig(),
                })) ?? [],
              t =
                this.#o !== void 0 && this.#o !== null
                  ? (Rr[this.#o] ?? void 0)
                  : void 0;
            return {
              type: `gradient`,
              stops: e,
              offsetScale: 1e5,
              angleDeg: this.#s ?? void 0,
              gradientKind: t,
              isScaled: this.#c,
              tileRect: this.#h,
              fillRect: this.#m,
              pathType: this.#g,
            };
          }
          if (n || r)
            return !r && typeof n == `string`
              ? n
              : { type: `solid`, color: n, pattern: t };
        }
      }));
  }))();
}
var Vr, Hr, Ur, Wr, Gr, Kr, H;
function qr() {
  return (qr = e(() => {
    (l(),
      Br(),
      O(),
      (Vr = (e) => {
        if (e == null || typeof e != `string`) return;
        let t = e.trim();
        if (t)
          switch (t.toLowerCase().replace(/[^a-z]+/g, ``)) {
            case `solid`:
              return `solid`;
            case `dash`:
            case `dashed`:
              return `dashed`;
            case `dot`:
            case `dotted`:
              return `dotted`;
            case `dashdot`:
              return `dash-dot`;
            case `dashdotdot`:
              return `dash-dot-dot`;
            default:
              return;
          }
      }),
      (Hr = (e) => {
        if (e == null || typeof e != `string`) return;
        let t = e.trim();
        if (t)
          switch (t.toLowerCase().replace(/[^a-z]+/g, ``)) {
            case `single`:
              return `single`;
            case `double`:
              return `double`;
            case `thickthin`:
              return `thick-thin`;
            case `thinthick`:
              return `thin-thick`;
            case `triple`:
              return `triple`;
            default:
              return;
          }
      }),
      (Ur = {
        solid: C.LINE_STYLE_SOLID,
        dashed: C.LINE_STYLE_DASHED,
        dotted: C.LINE_STYLE_DOTTED,
        "dash-dot": C.LINE_STYLE_DASH_DOT,
        "dash-dot-dot": C.LINE_STYLE_DASH_DOT_DOT,
      }),
      (Wr = {
        [C.LINE_STYLE_UNSPECIFIED]: void 0,
        [C.LINE_STYLE_SOLID]: `solid`,
        [C.LINE_STYLE_DASHED]: `dashed`,
        [C.LINE_STYLE_DOTTED]: `dotted`,
        [C.LINE_STYLE_DASH_DOT]: `dash-dot`,
        [C.LINE_STYLE_DASH_DOT_DOT]: `dash-dot-dot`,
        [C.LINE_STYLE_LARGE_DASH]: `dashed`,
        [C.LINE_STYLE_SYSTEM_DASH]: `dashed`,
        [C.LINE_STYLE_SYSTEM_DOT]: `dotted`,
        [C.LINE_STYLE_LARGE_DASH_DOT]: `dash-dot`,
        [C.LINE_STYLE_SYSTEM_DASH_DOT]: `dash-dot`,
        [C.LINE_STYLE_LARGE_DASH_DOT_DOT]: `dash-dot-dot`,
        [C.LINE_STYLE_SYSTEM_DASH_DOT_DOT]: `dash-dot-dot`,
      }),
      (Gr = {
        single: b.COMPOUND_STYLE_SINGLE,
        double: b.COMPOUND_STYLE_DOUBLE,
        "thick-thin": b.COMPOUND_STYLE_THICK_THIN,
        "thin-thick": b.COMPOUND_STYLE_THIN_THICK,
        triple: b.COMPOUND_STYLE_TRIPLE,
      }),
      (Kr = {
        [b.COMPOUND_STYLE_UNSPECIFIED]: void 0,
        [b.COMPOUND_STYLE_SINGLE]: `single`,
        [b.COMPOUND_STYLE_DOUBLE]: `double`,
        [b.COMPOUND_STYLE_THICK_THIN]: `thick-thin`,
        [b.COMPOUND_STYLE_THIN_THICK]: `thin-thick`,
        [b.COMPOUND_STYLE_TRIPLE]: `triple`,
      }),
      (H = class {
        #e;
        #t;
        #n;
        #r;
        #i;
        #a;
        #o;
        #s = !1;
        #c = new Set();
        #l;
        #u = !1;
        #d = {};
        #f;
        constructor(e, t) {
          if (((this.#f = t), !e)) {
            ((this.#e = void 0),
              (this.#t = new V(void 0, t)),
              (this.#n = void 0),
              (this.#r = void 0),
              (this.#i = void 0),
              (this.#a = void 0));
            return;
          }
          if (`type` in e) {
            ((this.#d = {
              cap: e.proto?.cap,
              join: e.proto?.join,
              sketch: e.proto?.sketch && structuredClone(e.proto.sketch),
            }),
              (this.#u = e.proto !== void 0));
            let n = e.proto?.widthEmu;
            ((this.#e = n === void 0 ? void 0 : E(n)),
              (this.#t = new V({ type: `proto`, proto: e.proto?.fill }, t)));
            let r = e.proto?.style;
            ((this.#r =
              r === void 0 || r === C.LINE_STYLE_UNSPECIFIED ? void 0 : r),
              (this.#n =
                this.#r === void 0 ? void 0 : (Wr[this.#r] ?? void 0)));
            let i = e.proto?.compound;
            ((this.#a =
              i === void 0 || i === b.COMPOUND_STYLE_UNSPECIFIED ? void 0 : i),
              (this.#i =
                this.#a === void 0 ? void 0 : (Kr[this.#a] ?? void 0)));
          } else {
            let n = e.width ?? e.weight,
              r = e.fill ?? e.color,
              i = typeof e.style == `string` ? Hr(e.style) : void 0,
              a =
                typeof e.style == `string`
                  ? (Vr(e.style) ?? (i ? `solid` : void 0))
                  : e.style,
              o =
                typeof e.compound == `string`
                  ? Hr(e.compound)
                  : (e.compound ?? i);
            ((this.#e = n),
              (this.#t = new V(r, t)),
              (this.#n = a),
              (this.#r = a ? Ur[a] : void 0),
              (this.#i = o),
              (this.#a = o ? Gr[o] : void 0));
          }
        }
        get width() {
          return this.#e;
        }
        get isSet() {
          return this.#g();
        }
        set width(e) {
          this.#h(() => {
            this.#e = e;
          });
        }
        get fill() {
          return this.#t;
        }
        get format() {
          return { line: this };
        }
        get visible() {
          let e = this.#t.toProto();
          return !e || e.type !== g.FILL_TYPE_UNSPECIFIED || e.color !== void 0;
        }
        set visible(e) {
          if (!e) {
            if (!this.visible) return;
            this.#h(() => {
              ((this.#l = this.#t.toConfig()), (this.fill = { type: `none` }));
            });
            return;
          }
          this.visible || (this.fill = this.#l);
        }
        get color() {
          let e = this.#t.toConfig();
          if (typeof e == `string`) return e;
          if (e && typeof e == `object` && `color` in e) {
            let t = e.color;
            return typeof t == `string` ? t : void 0;
          }
        }
        set color(e) {
          typeof e == `string` && e.trim().length !== 0 && (this.fill = e);
        }
        get style() {
          return this.#n;
        }
        set style(e) {
          this.#h(() => {
            let t = typeof e == `string` ? Hr(e) : void 0,
              n = typeof e == `string` ? (Vr(e) ?? (t ? `solid` : void 0)) : e;
            if (((this.#n = n), (this.#r = n ? Ur[n] : void 0), t)) {
              this.compound = t;
              return;
            }
          });
        }
        get compound() {
          return this.#i;
        }
        set compound(e) {
          this.#h(() => {
            let t = typeof e == `string` ? Hr(e) : e;
            ((this.#i = t), (this.#a = t ? Gr[t] : void 0));
          });
        }
        set fill(e) {
          this.#h(() => {
            this.#t = new V(e, this.#f);
          });
        }
        setChangeHandler(e) {
          (e || this.#o) && ((this.#o = e), this.#p());
        }
        addChangeHandler(e) {
          return (
            this.#c.add(e),
            this.#p(),
            () => {
              (this.#c.delete(e), this.#p());
            }
          );
        }
        #p() {
          let e = this.#o !== void 0 || this.#c.size > 0;
          this.#t.setChangeHandler(e ? this.#m : void 0);
        }
        #m = () => {
          this.#o?.(this);
          for (let e of [...this.#c]) e(this);
        };
        #h(e) {
          if ((!this.#o && this.#c.size === 0) || this.#s) {
            e();
            return;
          }
          let t = {
            width: this.#e,
            fill: this.#t,
            style: this.#n,
            styleProto: this.#r,
            compound: this.#i,
            compoundProto: this.#a,
            fillBeforeHide: this.#l,
          };
          this.#s = !0;
          try {
            (e(), this.#m());
          } catch (e) {
            throw (
              (this.#e = t.width),
              (this.#t = t.fill),
              (this.#n = t.style),
              (this.#r = t.styleProto),
              (this.#i = t.compound),
              (this.#a = t.compoundProto),
              (this.#l = t.fillBeforeHide),
              e
            );
          } finally {
            ((this.#s = !1),
              t.fill !== this.#t &&
                (t.fill.setChangeHandler(void 0), this.#p()));
          }
        }
        #g() {
          return (
            this.#e !== void 0 ||
            this.#t.toProto() !== void 0 ||
            this.#n !== void 0 ||
            this.#r !== void 0 ||
            this.#i !== void 0 ||
            this.#a !== void 0 ||
            Object.values(this.#d).some((e) => e !== void 0)
          );
        }
        toProto() {
          if (!this.#g()) return;
          let e = this.#i === void 0 ? this.#a : Gr[this.#i];
          return {
            ...this.#d,
            widthEmu: this.#e === void 0 ? void 0 : D(this.#e),
            fill: this.#t.toProto(),
            style: this.#r ?? C.LINE_STYLE_UNSPECIFIED,
            compound: e,
          };
        }
        toConfig(e = {}) {
          if (this.#g())
            return this.#u && e.preserveProto !== !1
              ? { type: `proto`, proto: this.toProto() }
              : {
                  style: this.#n ?? `solid`,
                  compound: this.#i,
                  width: this.#e,
                  fill: this.#t.toConfig(e),
                };
        }
      }));
  }))();
}
var Jr;
function Yr() {
  return (Yr = e(() => {
    Jr = {
      bottomInset: 45720,
      leftInset: 91440,
      rightInset: 91440,
      topInset: 45720,
    };
  }))();
}
function Xr(e) {
  if (typeof e != `number`) return e;
  if (!Number.isFinite(e)) throw Error(`Text insets must be finite.`);
  return { top: e, right: e, bottom: e, left: e };
}
function Zr(e) {
  return {
    top: $r({
      insetPx: e?.insets?.top,
      insetEmu: e?.topInset,
      defaultInsetEmu: U.topInset,
    }),
    right: $r({
      insetPx: e?.insets?.right,
      insetEmu: e?.rightInset,
      defaultInsetEmu: U.rightInset,
    }),
    bottom: $r({
      insetPx: e?.insets?.bottom,
      insetEmu: e?.bottomInset,
      defaultInsetEmu: U.bottomInset,
    }),
    left: $r({
      insetPx: e?.insets?.left,
      insetEmu: e?.leftInset,
      defaultInsetEmu: U.leftInset,
    }),
  };
}
function Qr(e) {
  let t = {
    top: ei(e?.insets?.top, e?.topInset),
    right: ei(e?.insets?.right, e?.rightInset),
    bottom: ei(e?.insets?.bottom, e?.bottomInset),
    left: ei(e?.insets?.left, e?.leftInset),
  };
  return Object.values(t).some((e) => e !== void 0) ? t : void 0;
}
function $r({ insetPx: e, insetEmu: t, defaultInsetEmu: n }) {
  return e === void 0 ? E(t === void 0 ? n : t) : e;
}
function ei(e, t) {
  if (e !== void 0) return e;
  if (t !== void 0) return E(t);
}
var U;
function ti() {
  return (ti = e(() => {
    (Yr(),
      O(),
      (U = Jr),
      E(U.topInset),
      E(U.rightInset),
      E(U.bottomInset),
      E(U.leftInset));
  }))();
}
var W;
function ni() {
  return (ni = e(() => {
    W = {
      TEXT_STRIKE_UNSPECIFIED: 0,
      TEXT_STRIKE_NONE: 1,
      TEXT_STRIKE_SINGLE: 2,
      TEXT_STRIKE_DOUBLE: 3,
      UNRECOGNIZED: -1,
    };
  }))();
}
function ri(e) {
  switch (e) {
    case `gap`:
      return c.DISPLAY_BLANKS_AS_GAP;
    case `zero`:
      return c.DISPLAY_BLANKS_AS_ZERO;
    case `span`:
      return c.DISPLAY_BLANKS_AS_SPAN;
    default:
      return c.DISPLAY_BLANKS_AS_UNSPECIFIED;
  }
}
function ii(e) {
  switch (e) {
    case `banner`:
      return re.PARENT_LABEL_LAYOUT_BANNER;
    case `none`:
      return re.PARENT_LABEL_LAYOUT_NONE;
    case `overlapping`:
      return re.PARENT_LABEL_LAYOUT_OVERLAPPING;
    default:
      return re.PARENT_LABEL_LAYOUT_UNSPECIFIED;
  }
}
function G(e) {
  switch (e) {
    case `center`:
      return a.ALIGNMENT_TYPE_CENTER;
    case `right`:
      return a.ALIGNMENT_TYPE_RIGHT;
    case `justify`:
      return 4;
    default:
      return a.ALIGNMENT_TYPE_LEFT;
  }
}
function ai(e) {
  switch (e) {
    case a.ALIGNMENT_TYPE_CENTER:
      return `center`;
    case a.ALIGNMENT_TYPE_RIGHT:
      return `right`;
    case a.ALIGNMENT_TYPE_LEFT:
      return `left`;
    case 4:
      return `justify`;
    default:
      return;
  }
}
function oi(e) {
  switch (e) {
    case `middle`:
      return d.ANCHOR_TYPE_MIDDLE;
    case `bottom`:
      return d.ANCHOR_TYPE_BOTTOM;
    default:
      return d.ANCHOR_TYPE_TOP;
  }
}
function si() {
  return (si = e(() => {
    (p(), l());
  }))();
}
function ci(e) {
  if (e !== void 0)
    return typeof e == `number`
      ? li(e)
      : e === `left` || e === `center` || e === `right` || e === `justify`
        ? G(e)
        : li(e);
}
function li(e) {
  if (e == null) return;
  if (typeof e == `number`) {
    if (!Number.isFinite(e) || !Number.isInteger(e))
      throw Error(`text alignment must be an integer enum value.`);
    return e;
  }
  let t = e.trim();
  if (!t) return;
  let n = t.toLowerCase();
  if (n === `left`) return G(`left`);
  if (n === `center` || n === `centre` || n === `middle`) return G(`center`);
  if (n === `right`) return G(`right`);
  if (n === `justify`) return G(`justify`);
  if (/^-?\d+$/.test(t)) {
    let n = Number(t);
    if (!Number.isFinite(n) || !Number.isInteger(n))
      throw Error(`Unsupported text alignment value: "${e}"`);
    return n;
  }
  if (t === `ALIGNMENT_TYPE_UNSPECIFIED`) return a.ALIGNMENT_TYPE_UNSPECIFIED;
  if (t === `ALIGNMENT_TYPE_LEFT`) return a.ALIGNMENT_TYPE_LEFT;
  if (t === `ALIGNMENT_TYPE_CENTER`) return a.ALIGNMENT_TYPE_CENTER;
  if (t === `ALIGNMENT_TYPE_RIGHT`) return a.ALIGNMENT_TYPE_RIGHT;
  if (t === `UNRECOGNIZED`) return a.UNRECOGNIZED;
  throw Error(`Unsupported text alignment value: "${e}"`);
}
function ui() {
  return (ui = e(() => {
    (l(), si());
  }))();
}
function di(e) {
  if (e !== void 0) return e / Ci;
}
function fi(e) {
  if (e !== void 0) return Math.round(e * Ci);
}
function pi(e, t) {
  if (e === void 0) return;
  if (typeof e != `string`) return e;
  let n = kr(e, t);
  if (!n || n.kind === `none`) return;
  let r = n.effectStyle.effects.find((e) => e.shadow)?.shadow;
  if (r)
    return {
      color: r.color,
      blurRadius: r.blurRadius,
      distance: r.distance,
      direction: r.direction,
      alignment: r.alignment,
      rotateWithShape: r.rotateWithShape,
    };
}
function mi(e, t) {
  e.apply(t);
}
function hi(e, t) {
  t &&
    (`anchor` in t && (e.anchor = t.anchor),
    `verticalAlignment` in t &&
      (e.anchor =
        t.verticalAlignment === void 0 ? void 0 : oi(t.verticalAlignment)),
    `vertical` in t && (e.vertical = t.vertical),
    `rotation` in t && (e.rotation = t.rotation),
    `bold` in t && (e.bold = t.bold),
    `italic` in t && (e.italic = t.italic),
    `fontSize` in t
      ? (e.fontSize = gi(t.fontSize))
      : `fontSizePt` in t &&
        (e.fontSize =
          t.fontSizePt === void 0 ? void 0 : (t.fontSizePt * 96) / 72),
    `characterSpacing` in t && (e.characterSpacing = t.characterSpacing),
    `baseline` in t && (e.baseline = t.baseline),
    `lineSpacing` in t && (e.lineSpacing = t.lineSpacing),
    `alignment` in t && (e.alignment = t.alignment),
    `underline` in t && (e.underline = t.underline),
    `strikethrough` in t && (e.strikethrough = t.strikethrough),
    `fill` in t && t.fill !== void 0 && (e.fill = t.fill),
    `color` in t && (e.color = t.color),
    `highlight` in t && (e.highlight = t.highlight),
    `outline` in t && (e.outline = t.outline),
    `shadow` in t && (e.shadow = t.shadow),
    `capitalization` in t && (e.capitalization = t.capitalization),
    `textTransform` in t && (e.textTransform = t.textTransform),
    `useParagraphSpacing` in t &&
      (e.useParagraphSpacing = t.useParagraphSpacing),
    `wrap` in t && (e.wrap = t.wrap),
    `autoFit` in t && (e.autoFit = t.autoFit),
    `autoFitScale` in t && (e.autoFitScale = t.autoFitScale),
    `autoFitLineSpaceReduction` in t &&
      (e.autoFitLineSpaceReduction = t.autoFitLineSpaceReduction),
    `name` in t && (e.name = t.name),
    `family` in t && (e.family = t.family),
    `scheme` in t && (e.scheme = t.scheme),
    `typeface` in t && (e.typeface = t.typeface),
    `insets` in t && (e.insets = t.insets));
}
function gi(e) {
  if (e === void 0) return;
  if (typeof e == `number`) return e;
  let t = e.trim().toLowerCase(),
    n = /^(-?\d+(?:\.\d+)?)\s*(px|pt)$/.exec(t);
  if (!n)
    throw Error(`fontSize string must use px or pt units, received "${e}".`);
  let r = Number(n[1]);
  if (!Number.isFinite(r) || r < 0)
    throw Error(`fontSize must be a non-negative finite value.`);
  return n[2] === `pt` ? (r * 96) / 72 : r;
}
function _i(e) {
  return typeof e == `string` ? (fr(e) ? pr(e) : null) : wi(e) ? e : null;
}
function vi(e) {
  return e?.noAutofit
    ? { type: `none` }
    : e?.normalAutoFit
      ? {
          type: `shrinkText`,
          scale: di(e.normalAutoFit.fontScale),
          lineSpaceReduction: e.normalAutoFit.lineSpaceReduction,
        }
      : e?.shapeAutoFit
        ? { type: `resizeShapeToFitText` }
        : {};
}
function yi(e) {
  if (e.type) {
    if (e.type === `none`) return { noAutofit: {} };
    if (e.type === `resizeShapeToFitText`) return { shapeAutoFit: {} };
    if (e.type === `shrinkText`)
      return {
        normalAutoFit: {
          fontScale: fi(e.scale),
          lineSpaceReduction: e.lineSpaceReduction,
        },
      };
  }
}
function bi(e) {
  if (e !== void 0)
    return e === `none`
      ? _.TEXT_CAPITALIZATION_NONE
      : e === `uppercase`
        ? _.TEXT_CAPITALIZATION_ALL
        : _.TEXT_CAPITALIZATION_SMALL;
}
function xi(e) {
  if (e === _.TEXT_CAPITALIZATION_NONE) return `none`;
  if (e === _.TEXT_CAPITALIZATION_ALL) return `uppercase`;
  if (e === _.TEXT_CAPITALIZATION_SMALL) return `smallCaps`;
}
var Si, Ci, wi, Ti;
function Ei() {
  return (Ei = e(() => {
    (l(),
      L(),
      Br(),
      qr(),
      ti(),
      jr(),
      ni(),
      Er(),
      ui(),
      si(),
      o(),
      O(),
      (Si = {
        none: W.TEXT_STRIKE_NONE,
        single: W.TEXT_STRIKE_SINGLE,
        double: W.TEXT_STRIKE_DOUBLE,
      }),
      (Ci = 1e5),
      (wi = (e) => typeof e == `object` && !!e && !Array.isArray(e)),
      (Ti = class {
        #e;
        #t;
        #n;
        #r;
        #i;
        #a = !1;
        #o;
        #s;
        #c;
        #l;
        #u;
        #d = !1;
        #f = new Set();
        #p;
        #m;
        addChangeHandler(e) {
          return (
            this.#f.size === 0 && (this.#m = JSON.stringify(this.toProto())),
            this.#f.add(e),
            this.#h(),
            () => {
              (this.#f.delete(e), this.#h());
            }
          );
        }
        #h() {
          let e = this.#u !== void 0 || this.#f.size > 0 ? this.#_ : void 0;
          (this.#n.setChangeHandler(e),
            this.#r?.setChangeHandler(e),
            this.#p?.(),
            (this.#p = e ? this.#i.addChangeHandler(e) : void 0));
        }
        constructor(e, t) {
          ((this.#e = t),
            (this.#n = new V({ type: `proto`, proto: e?.fill }, t)),
            (this.#r = e?.highlight
              ? new I({ type: `proto`, proto: e.highlight }, t)
              : void 0),
            (this.#i = new H({ type: `proto`, proto: e?.outline }, t)));
          let n = vi(e?.autoFit);
          ((this.#t = {
            anchor: e?.anchor,
            vertical: e?.vertical,
            rotation: e?.rotation,
            bold: e?.bold,
            italic: e?.italic,
            fontSize: e?.fontSize,
            characterSpacing: e?.characterSpacing,
            baseline: e?.baseline,
            alignment: li(e?.alignment),
            underline: e?.underline,
            strike: e?.strike,
            bottomInset: e?.bottomInset,
            leftInset: e?.leftInset,
            rightInset: e?.rightInset,
            topInset: e?.topInset,
            useParagraphSpacing: e?.useParagraphSpacing,
            wrap: e?.wrap,
            name: e?.name,
            family: e?.family,
            scheme: e?.scheme,
            typeface: e?.typeface,
            shadow: e?.shadow,
            capitalization: e?.capitalization,
          }),
            (this.#o = n.type),
            (this.#s = n.scale),
            (this.#c = n.lineSpaceReduction),
            (this.#l = void 0));
        }
        get anchor() {
          return this.#t.anchor;
        }
        set anchor(e) {
          this.#v(() => {
            this.#t.anchor = e;
          });
        }
        get vertical() {
          return this.#t.vertical;
        }
        set vertical(e) {
          this.#v(() => {
            this.#t.vertical = e;
          });
        }
        get rotation() {
          return this.#t.rotation;
        }
        set rotation(e) {
          this.#v(() => {
            this.#t.rotation = e;
          });
        }
        get bold() {
          return this.#t.bold;
        }
        set bold(e) {
          this.#v(() => {
            this.#t.bold = e;
          });
        }
        get italic() {
          return this.#t.italic;
        }
        set italic(e) {
          this.#v(() => {
            this.#t.italic = e;
          });
        }
        get fontSize() {
          let e = this.#t.fontSize;
          if (e !== void 0) return ((e / 100) * 96) / 72;
        }
        set fontSize(e) {
          this.#v(() => {
            if (e === void 0) {
              this.#t.fontSize = void 0;
              return;
            }
            let t = (e * 72) / 96;
            this.#t.fontSize = Math.round(t * 100);
          });
        }
        get fontSizeCentipoints() {
          return this.#t.fontSize;
        }
        get characterSpacing() {
          return this.#t.characterSpacing;
        }
        set characterSpacing(e) {
          this.#v(() => {
            this.#t.characterSpacing = e;
          });
        }
        get baseline() {
          return di(this.#t.baseline);
        }
        set baseline(e) {
          this.#v(() => {
            this.#t.baseline = fi(e);
          });
        }
        get alignment() {
          return this.#t.alignment;
        }
        set alignment(e) {
          this.#v(() => {
            this.#t.alignment = ci(e);
          });
        }
        get lineSpacing() {
          let e = this.#l;
          if (e !== void 0 && Number.isFinite(e)) return e / 1e5;
        }
        set lineSpacing(e) {
          this.#v(() => {
            if (e === void 0) {
              this.#l = void 0;
              return;
            }
            this.#l = Math.round(e * 1e5);
          });
        }
        get strikethrough() {
          switch (this.#t.strike) {
            case W.TEXT_STRIKE_NONE:
              return `none`;
            case W.TEXT_STRIKE_SINGLE:
              return `single`;
            case W.TEXT_STRIKE_DOUBLE:
              return `double`;
            default:
              return;
          }
        }
        set strikethrough(e) {
          this.#v(() => {
            this.#t.strike = e === void 0 ? void 0 : Si[e];
          });
        }
        get strikeProto() {
          return this.#t.strike;
        }
        get underline() {
          return this.#t.underline;
        }
        set underline(e) {
          this.#v(() => {
            this.#t.underline = e;
          });
        }
        get fill() {
          return this.#n;
        }
        set fill(e) {
          this.#v(() => {
            this.#n = new V(e, this.#e);
          });
        }
        get color() {
          if (this.#n) return this.#n.color.clone();
        }
        set color(e) {
          this.#v(() => {
            if (e === void 0) {
              this.#n = new V(void 0, this.#e);
              return;
            }
            this.#n = new V({ type: `solid`, color: e }, this.#e);
          });
        }
        get highlight() {
          return this.#r;
        }
        set highlight(e) {
          this.#v(() => {
            if (e === void 0) {
              this.#r = void 0;
              return;
            }
            let t = new I(e, this.#e);
            this.#r = t.toProto() ? t : void 0;
          });
        }
        get outline() {
          return this.#i;
        }
        set outline(e) {
          this.#v(() => {
            if (e !== this.#i) {
              if (e instanceof H) {
                ((this.#i = e), (this.#a = !0), this.#u && this.#g());
                return;
              }
              ((this.#i = new H(e, this.#e)), (this.#a = !1));
            }
          });
        }
        get shadow() {
          return this.#t.shadow;
        }
        set shadow(e) {
          this.#v(() => {
            this.#t.shadow = pi(e, this.#e);
          });
        }
        get capitalization() {
          return this.#t.capitalization;
        }
        set capitalization(e) {
          this.#v(() => {
            this.#t.capitalization = e;
          });
        }
        get textTransform() {
          return xi(this.#t.capitalization);
        }
        set textTransform(e) {
          this.#v(() => {
            this.#t.capitalization = bi(e);
          });
        }
        get useParagraphSpacing() {
          return this.#t.useParagraphSpacing;
        }
        set useParagraphSpacing(e) {
          this.#v(() => {
            this.#t.useParagraphSpacing = e;
          });
        }
        get wrap() {
          let e = this.#t.wrap;
          if (e !== void 0) return ee[e];
        }
        get wrapProto() {
          return this.#t.wrap;
        }
        set wrap(e) {
          this.#v(() => {
            if (e === void 0) {
              this.#t.wrap = void 0;
              return;
            }
            this.#t.wrap = ne[e];
          });
        }
        get autoFit() {
          return this.#o;
        }
        set autoFit(e) {
          this.#v(() => {
            ((this.#o = e),
              e !== `shrinkText` && ((this.#s = void 0), (this.#c = void 0)));
          });
        }
        get autoFitScale() {
          return this.#s;
        }
        set autoFitScale(e) {
          this.#v(() => {
            this.#s = e;
          });
        }
        get autoFitLineSpaceReduction() {
          return this.#c;
        }
        set autoFitLineSpaceReduction(e) {
          this.#v(() => {
            this.#c = e;
          });
        }
        get name() {
          return this.#t.name;
        }
        set name(e) {
          this.#v(() => {
            this.#t.name = e;
          });
        }
        get family() {
          return this.#t.family;
        }
        set family(e) {
          this.#v(() => {
            this.#t.family = e;
          });
        }
        get scheme() {
          return this.#t.scheme;
        }
        set scheme(e) {
          this.#v(() => {
            this.#t.scheme = e;
          });
        }
        get typeface() {
          return this.#t.typeface;
        }
        set typeface(e) {
          this.#v(() => {
            this.#t.typeface = e;
          });
        }
        get topInsetEmu() {
          return this.#t.topInset;
        }
        get rightInsetEmu() {
          return this.#t.rightInset;
        }
        get bottomInsetEmu() {
          return this.#t.bottomInset;
        }
        get leftInsetEmu() {
          return this.#t.leftInset;
        }
        get autoFitProto() {
          return yi({
            type: this.#o,
            scale: this.#s,
            lineSpaceReduction: this.#c,
          });
        }
        get insets() {
          let {
            topInset: e,
            rightInset: t,
            bottomInset: n,
            leftInset: r,
          } = this.#t;
          if (e !== void 0 || t !== void 0 || n !== void 0 || r !== void 0)
            return {
              top: e === void 0 ? void 0 : E(e),
              right: t === void 0 ? void 0 : E(t),
              bottom: n === void 0 ? void 0 : E(n),
              left: r === void 0 ? void 0 : E(r),
            };
        }
        set insets(e) {
          let t = Xr(e);
          this.#v(() => {
            ((this.#t.topInset = t?.top === void 0 ? void 0 : D(t.top)),
              (this.#t.rightInset = t?.right === void 0 ? void 0 : D(t.right)),
              (this.#t.bottomInset =
                t?.bottom === void 0 ? void 0 : D(t.bottom)),
              (this.#t.leftInset = t?.left === void 0 ? void 0 : D(t.left)));
          });
        }
        setChangeHandler(e) {
          (e || this.#u) && (e && this.#g(), (this.#u = e), this.#h());
        }
        #g() {
          this.#a &&=
            ((this.#i = new H(
              { type: `proto`, proto: structuredClone(this.#i.toProto()) },
              this.#e,
            )),
            !1);
        }
        apply(e) {
          e &&
            this.#v(() => {
              let t = this.#d;
              this.#d = !0;
              try {
                hi(this, e);
              } finally {
                this.#d = t;
              }
            });
        }
        #_ = () => {
          if ((this.#u?.(this), this.#f.size === 0)) return;
          let e = JSON.stringify(this.toProto());
          if (e !== this.#m) {
            this.#m = e;
            for (let e of [...this.#f]) e();
          }
        };
        #v(e) {
          if ((!this.#u && this.#f.size === 0) || this.#d) {
            e();
            return;
          }
          let t = {
            data: { ...this.#t },
            fill: this.#n,
            highlight: this.#r,
            outline: this.#i,
            externalOutline: this.#a,
            autoFitType: this.#o,
            autoFitScale: this.#s,
            autoFitLineSpaceReduction: this.#c,
            lineSpacing: this.#l,
          };
          try {
            (e(), this.#_());
          } catch (e) {
            throw (
              (this.#t = t.data),
              (this.#n = t.fill),
              (this.#r = t.highlight),
              (this.#i = t.outline),
              (this.#a = t.externalOutline),
              (this.#o = t.autoFitType),
              (this.#s = t.autoFitScale),
              (this.#c = t.autoFitLineSpaceReduction),
              (this.#l = t.lineSpacing),
              e
            );
          } finally {
            (t.fill !== this.#n && t.fill.setChangeHandler(void 0),
              t.highlight !== this.#r && t.highlight?.setChangeHandler(void 0),
              this.#h());
          }
        }
        get isSet() {
          return Object.values(this.toProto()).some((e) => e !== void 0);
        }
        toProto() {
          let { lineSpacing: e, ...t } = this.#t,
            n = yi({
              type: this.#o,
              scale: this.#s,
              lineSpaceReduction: this.#c,
            });
          return {
            anchor: t.anchor,
            vertical: t.vertical,
            rotation: t.rotation,
            bold: t.bold,
            italic: t.italic,
            fontSize:
              t.fontSize === void 0 ? void 0 : Math.max(100, t.fontSize),
            characterSpacing: t.characterSpacing,
            baseline: t.baseline,
            fill: this.#n?.toProto(),
            outline: this.#i?.toProto(),
            alignment: t.alignment,
            underline: t.underline,
            strike: t.strike,
            bottomInset: t.bottomInset,
            leftInset: t.leftInset,
            rightInset: t.rightInset,
            topInset: t.topInset,
            useParagraphSpacing: t.useParagraphSpacing,
            wrap: t.wrap,
            autoFit: n,
            name: t.name,
            family: t.family,
            scheme: t.scheme,
            typeface: t.typeface,
            shadow: t.shadow,
            capitalization: t.capitalization,
            highlight: this.#r?.toProto(),
          };
        }
      }));
  }))();
}
function Di(e) {
  switch (e) {
    case `title`:
    case `ctrTitle`:
      return `titleStyle`;
    case `body`:
    case void 0:
    case `obj`:
    case `content`:
    case `subTitle`:
    case ``:
      return `bodyStyle`;
    default:
      return `otherStyle`;
  }
}
function Oi(e) {
  return e.xEmu !== 0 || e.yEmu !== 0 || e.widthEmu !== 0 || e.heightEmu !== 0;
}
function ki(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function Ai(e) {
  if (Array.isArray(e)) return e.map((e) => Ai(e));
  if (!ki(e)) return e;
  let t = {};
  for (let [n, r] of Object.entries(e)) t[n] = Ai(r);
  return t;
}
function ji(e, t) {
  if (!t) return e;
  for (let [n, r] of Object.entries(t)) {
    let t = e[n];
    if (t == null) {
      e[n] = Ai(r);
      continue;
    }
    ki(t) && ki(r) && ji(t, r);
  }
  return e;
}
function Mi(e) {
  if (e)
    return e instanceof Ti
      ? Ni({
          anchor: e.anchor,
          vertical: e.vertical,
          rotation: e.rotation,
          bold: e.bold,
          italic: e.italic,
          fontSize: e.fontSizeCentipoints,
          characterSpacing: e.characterSpacing,
          fill: e.fill?.isSet ? e.fill : void 0,
          alignment: e.alignment,
          underline: e.underline,
          strike: e.strikeProto,
          bottomInset: e.bottomInsetEmu,
          leftInset: e.leftInsetEmu,
          rightInset: e.rightInsetEmu,
          topInset: e.topInsetEmu,
          useParagraphSpacing: e.useParagraphSpacing,
          wrap: e.wrapProto,
          autoFit: e.autoFitProto,
          name: e.name,
          family: e.family,
          scheme: e.scheme,
          typeface: e.typeface,
          shadow: e.shadow,
          capitalization: e.capitalization,
          highlight: e.highlight?.toProto(),
        })
      : Ni(e);
}
function Ni(e) {
  let t = { ...e };
  return (
    t.anchor === d.ANCHOR_TYPE_UNSPECIFIED && delete t.anchor,
    t.vertical === te.VERTICAL_TYPE_UNSPECIFIED && delete t.vertical,
    t.alignment === a.ALIGNMENT_TYPE_UNSPECIFIED && delete t.alignment,
    t.capitalization === _.TEXT_CAPITALIZATION_UNSPECIFIED &&
      delete t.capitalization,
    t
  );
}
function Pi(e, t, n) {
  let r = e.placeholderIndex ?? 0;
  function i(e) {
    return Vt(e);
  }
  let a =
    e.placeholderType !== void 0 || e.placeholderIndex !== void 0
      ? Di(e.placeholderType)
      : `otherStyle`;
  e.placeholderType === `subTitle` && a === `titleStyle` && (a = `bodyStyle`);
  let { layout: o, masterLayout: s } = n.resolveRenderContext(),
    c = e.placeholderIndex !== void 0 && e.placeholderType === void 0,
    l = Mi(e.textStyle) ?? {},
    u = {
      bold: !1,
      italic: !1,
      fontSize: 1400,
      fill: void 0,
      underline: `none`,
      useParagraphSpacing: !1,
    },
    d = e.levelsStyles?.[0]?.textStyle,
    f,
    p,
    m,
    h,
    _,
    v = i(e.placeholderType),
    y = o?.findPlaceholder(v, r, { allowIndexMatchWithoutType: c });
  if (
    (y?.textStyle && (f = Mi(y.textStyle)),
    y?.levelsStyles?.[0]?.textStyle && (p = y.levelsStyles[0].textStyle),
    s)
  ) {
    let t = i(e.placeholderType),
      n = s.findPlaceholder(t, r, { allowIndexMatchWithoutType: c });
    (n?.textStyle && (m = Mi(n.textStyle)),
      n?.levelsStyles?.[0]?.textStyle && (h = n.levelsStyles[0].textStyle),
      a === `titleStyle` && s?.titleLevelStyles?.[0]?.textStyle
        ? (_ = s.titleLevelStyles[0].textStyle)
        : a === `bodyStyle` && s?.bodyLevelStyles?.[0]?.textStyle
          ? (_ = s.bodyLevelStyles[0].textStyle)
          : s?.otherLevelStyles?.[0]?.textStyle &&
            (_ = s.otherLevelStyles[0].textStyle));
  }
  let b = e.fontReference?.color
    ? {
        fill: {
          type: g.FILL_TYPE_SOLID,
          color: e.fontReference.color,
          gradientStops: [],
          pictureEffects: [],
        },
      }
    : void 0;
  return Ii(l, b, d, f, p, m, h, _, u);
}
function Fi(e) {
  if (!e) return;
  let t = String(e).trim();
  if (t) return /[^A-Za-z0-9_-]/.test(t) ? `'${t.replace(/'/g, `\\'`)}'` : t;
}
var K, Ii;
function Li() {
  return (Li = e(() => {
    (l(),
      Jt(),
      Ei(),
      (K = 1 / 9525),
      (Ii = (e, ...t) => {
        let n = ji({}, Ai(e) ?? {});
        for (let e of t) ji(n, e);
        return n;
      }));
  }))();
}
function Ri(e, t, n) {
  if (e.bbox && Oi(e.bbox)) {
    let { xEmu: t, yEmu: n, widthEmu: r, heightEmu: i } = e.bbox;
    return {
      x: (t ?? 0) * K,
      y: (n ?? 0) * K,
      width: (r ?? 0) * K,
      height: (i ?? 0) * K,
    };
  }
  let r = e.placeholderIndex,
    i = new Set(Vt(e.placeholderType)),
    a = (e) => {
      if (e) {
        if (r !== void 0) {
          let t = e.elements.find((e) => e.placeholderIndex === r);
          if (t) return t;
        }
        if (i.size > 0) {
          let t = e.elements.find((e) =>
            e.placeholderTypeCandidates.some((e) => i.has(e)),
          );
          if (t) return t;
        }
      }
    },
    o = (e) => {
      if (!e) return;
      let { left: t, top: n, width: r, height: i } = e;
      if (
        !(
          t === void 0 ||
          n === void 0 ||
          r === void 0 ||
          i === void 0 ||
          r <= 0 ||
          i <= 0
        )
      )
        return { x: t, y: n, width: r, height: i };
    };
  if (r !== void 0 || i.size > 0) {
    let { layout: e, masterLayout: t } = n.resolveRenderContext(),
      r = o(a(e)?.frame);
    if (r) return r;
    let i = o(a(t)?.frame);
    if (i) return i;
  }
  return { x: 0, y: 0, width: 0, height: 0 };
}
function zi() {
  return (zi = e(() => {
    (Li(), Jt());
  }))();
}
function Bi(e) {
  if (e != null) return e / Gi;
}
function Vi(e) {
  if (!(e == null || Number.isNaN(e))) return Math.round(e * Gi);
}
function Hi(e) {
  let t = Bi(e);
  return t ? (t * Math.PI) / 180 : 0;
}
function Ui(e, t, n, r) {
  let { x: i, y: a, width: o, height: s } = Ri(t, n, r),
    c = !!t.bbox?.horizontalFlip,
    l = !!t.bbox?.verticalFlip,
    u = Hi(t.bbox?.rotation ?? 0),
    d = o / 2,
    f = s / 2,
    p = c ? -1 : 1,
    m = l ? -1 : 1;
  (e.save(),
    e.translate(i + d, a + f),
    u !== 0 && e.rotate(u),
    (p === -1 || m === -1) && e.scale(p, m),
    e.translate(-d, -f));
}
function Wi(e, t) {
  let { left: n, top: r, width: i, height: a } = t,
    o = t.horizontalFlip === !0,
    s = t.verticalFlip === !0,
    c = ((t.rotation ?? 0) * Math.PI) / 180,
    l = i / 2,
    u = a / 2,
    d = o ? -1 : 1,
    f = s ? -1 : 1;
  (e.save(),
    e.translate(n + l, r + u),
    c !== 0 && e.rotate(c),
    (d === -1 || f === -1) && e.scale(d, f),
    e.translate(-l, -u));
}
var Gi;
function Ki() {
  return (Ki = e(() => {
    (zi(), (Gi = 6e4));
  }))();
}
var q, qi, Ji, Yi;
function Xi() {
  return (Xi = e(() => {
    (Ki(),
      O(),
      (q = (e) => {
        if (!(e == null || Number.isNaN(e))) return Number(e);
      }),
      (qi = (e) => {
        if (!(e == null || Number.isNaN(e))) return Number(e);
      }),
      (Ji = (e) => {
        if (e != null) return E(e);
      }),
      (Yi = class e {
        #e;
        #t;
        #n;
        #r;
        #i;
        #a;
        #o;
        #s;
        #c;
        #l = !1;
        #u;
        constructor(e, t = !1) {
          if (!e) {
            ((this.#e = void 0),
              (this.#t = void 0),
              (this.#n = void 0),
              (this.#r = void 0),
              (this.#i = void 0),
              (this.#a = void 0),
              (this.#o = void 0),
              (this.#l = t));
            return;
          }
          (e.left !== void 0 && (this.#e = q(e.left)),
            e.top !== void 0 && (this.#t = q(e.top)),
            e.width !== void 0 && (this.#n = q(e.width)),
            e.height !== void 0 && (this.#r = q(e.height)),
            e.rotation !== void 0 && (this.#i = qi(e.rotation)),
            e.horizontalFlip !== void 0 && (this.#a = !!e.horizontalFlip),
            e.verticalFlip !== void 0 && (this.#o = !!e.verticalFlip),
            (this.#l = t));
        }
        static fromProto(t) {
          if (!t) return new e();
          let n = {
            left: t.xEmu === void 0 ? void 0 : E(t.xEmu),
            top: t.yEmu === void 0 ? void 0 : E(t.yEmu),
            width: t.widthEmu === void 0 ? void 0 : E(t.widthEmu),
            height: t.heightEmu === void 0 ? void 0 : E(t.heightEmu),
            rotation: Bi(t.rotation) ?? void 0,
            horizontalFlip: t.horizontalFlip ?? void 0,
            verticalFlip: t.verticalFlip ?? void 0,
          };
          return new e(n, !0);
        }
        bindToBboxStruct(e, t) {
          ((this.#c = e), t && e.size === 0 && this.#C(e, t));
        }
        clone() {
          let t = this.#S(),
            n = new e(t, this.#f());
          return ((n.#u = this.#u), n);
        }
        unbindFromBboxStruct() {
          if (!this.#c) return;
          let e = this.#S();
          ((this.#l = this.#f()),
            (this.#c = void 0),
            (this.#e = e.left),
            (this.#t = e.top),
            (this.#n = e.width),
            (this.#r = e.height),
            (this.#i = e.rotation),
            (this.#a = e.horizontalFlip),
            (this.#o = e.verticalFlip));
        }
        setChangeHandler(e) {
          this.#u = e;
        }
        setPreview(e) {
          if (!e) {
            this.#s = void 0;
            return;
          }
          let t = {};
          if (e.left !== void 0) {
            let n = q(e.left);
            n !== void 0 && (t.left = n);
          }
          if (e.top !== void 0) {
            let n = q(e.top);
            n !== void 0 && (t.top = n);
          }
          if (e.width !== void 0) {
            let n = q(e.width);
            n !== void 0 && (t.width = n);
          }
          if (e.height !== void 0) {
            let n = q(e.height);
            n !== void 0 && (t.height = n);
          }
          if (e.rotation !== void 0) {
            let n = qi(e.rotation);
            n !== void 0 && (t.rotation = n);
          }
          if (
            (e.horizontalFlip !== void 0 &&
              (t.horizontalFlip = !!e.horizontalFlip),
            e.verticalFlip !== void 0 && (t.verticalFlip = !!e.verticalFlip),
            Object.keys(t).length === 0)
          ) {
            this.#s = void 0;
            return;
          }
          this.#s = t;
        }
        clearPreview() {
          this.#s = void 0;
        }
        getPreviewRect() {
          if (this.#s) return { ...this.#S(), ...this.#s };
        }
        #d(e) {
          this.#u && this.#u(e);
        }
        #f() {
          return this.#c ? this.#c.size > 0 : this.#l;
        }
        #p(e) {
          if (!this.#c) return;
          let t = this.#c.get(e);
          return typeof t == `number` ? t : void 0;
        }
        #m(e) {
          if (!this.#c) return;
          let t = this.#c.get(e);
          if (t !== void 0) return !!t;
        }
        #h(e) {
          if (this.#s)
            switch (e) {
              case `xEmu`:
                return this.#s.left;
              case `yEmu`:
                return this.#s.top;
              case `widthEmu`:
                return this.#s.width;
              case `heightEmu`:
                return this.#s.height;
              default:
                return;
            }
        }
        #g() {
          return this.#s?.rotation;
        }
        #_(e) {
          if (this.#s) return this.#s[e];
        }
        #v(e) {
          let t = this.#h(e);
          if (t !== void 0) return D(t);
        }
        #y(e, t) {
          return this.#c ? Ji(this.#p(e)) : t;
        }
        #b(e) {
          return this.#c ? Bi(this.#p(`rotation`)) : e;
        }
        #x(e, t) {
          return this.#c ? this.#m(e) : t;
        }
        #S() {
          let e = {},
            t = this.#y(`xEmu`, this.#e);
          t !== void 0 && (e.left = t);
          let n = this.#y(`yEmu`, this.#t);
          n !== void 0 && (e.top = n);
          let r = this.#y(`widthEmu`, this.#n);
          r !== void 0 && (e.width = r);
          let i = this.#y(`heightEmu`, this.#r);
          i !== void 0 && (e.height = i);
          let a = this.#b(this.#i);
          a !== void 0 && (e.rotation = a);
          let o = this.#x(`horizontalFlip`, this.#a);
          o !== void 0 && (e.horizontalFlip = o);
          let s = this.#x(`verticalFlip`, this.#o);
          return (s !== void 0 && (e.verticalFlip = s), e);
        }
        #C(e, t) {
          (t.xEmu !== void 0 && e.set(`xEmu`, t.xEmu),
            t.yEmu !== void 0 && e.set(`yEmu`, t.yEmu),
            t.widthEmu !== void 0 && e.set(`widthEmu`, t.widthEmu),
            t.heightEmu !== void 0 && e.set(`heightEmu`, t.heightEmu),
            t.rotation !== void 0 && e.set(`rotation`, t.rotation),
            t.horizontalFlip !== void 0 &&
              e.set(`horizontalFlip`, t.horizontalFlip),
            t.verticalFlip !== void 0 && e.set(`verticalFlip`, t.verticalFlip));
        }
        reset() {
          (this.#c &&
            (this.#c.delete(`xEmu`),
            this.#c.delete(`yEmu`),
            this.#c.delete(`widthEmu`),
            this.#c.delete(`heightEmu`),
            this.#c.delete(`rotation`),
            this.#c.delete(`horizontalFlip`),
            this.#c.delete(`verticalFlip`)),
            (this.#e = void 0),
            (this.#t = void 0),
            (this.#n = void 0),
            (this.#r = void 0),
            (this.#i = void 0),
            (this.#a = void 0),
            (this.#o = void 0),
            (this.#s = void 0),
            (this.#l = !1));
        }
        set(t) {
          if (t instanceof e) {
            let e = t.#S(),
              n = t.#f();
            (this.reset(), this.merge(e), (this.#l = n));
            return;
          }
          (this.reset(), t && this.merge(t));
        }
        merge(e) {
          if (e.left !== void 0) {
            let t = q(e.left);
            (this.#c
              ? t === void 0
                ? this.#c.delete(`xEmu`)
                : this.#c.set(`xEmu`, D(t))
              : (this.#e = t),
              (this.#l = !0));
          }
          if (e.top !== void 0) {
            let t = q(e.top);
            (this.#c
              ? t === void 0
                ? this.#c.delete(`yEmu`)
                : this.#c.set(`yEmu`, D(t))
              : (this.#t = t),
              (this.#l = !0));
          }
          if (e.width !== void 0) {
            let t = q(e.width);
            (this.#c
              ? t === void 0
                ? this.#c.delete(`widthEmu`)
                : this.#c.set(`widthEmu`, D(t))
              : (this.#n = t),
              (this.#l = !0));
          }
          if (e.height !== void 0) {
            let t = q(e.height);
            (this.#c
              ? t === void 0
                ? this.#c.delete(`heightEmu`)
                : this.#c.set(`heightEmu`, D(t))
              : (this.#r = t),
              (this.#l = !0));
          }
          if (e.rotation !== void 0) {
            let t = qi(e.rotation);
            if (this.#c) {
              if (t === void 0) this.#c.delete(`rotation`);
              else {
                let e = Vi(t);
                e === void 0
                  ? this.#c.delete(`rotation`)
                  : this.#c.set(`rotation`, e);
              }
            } else this.#i = t;
            this.#l = !0;
          }
          if (e.horizontalFlip !== void 0) {
            let t = !!e.horizontalFlip;
            (this.#c ? this.#c.set(`horizontalFlip`, t) : (this.#a = t),
              (this.#l = !0));
          }
          if (e.verticalFlip !== void 0) {
            let t = !!e.verticalFlip;
            (this.#c ? this.#c.set(`verticalFlip`, t) : (this.#o = t),
              (this.#l = !0));
          }
        }
        toProto() {
          let e =
            this.#s !== void 0 &&
            (this.#s.left !== void 0 ||
              this.#s.top !== void 0 ||
              this.#s.width !== void 0 ||
              this.#s.height !== void 0 ||
              this.#s.rotation !== void 0 ||
              this.#s.horizontalFlip !== void 0 ||
              this.#s.verticalFlip !== void 0);
          if (this.#c) {
            let e = {},
              t = this.#v(`xEmu`) ?? this.#p(`xEmu`);
            t !== void 0 && (e.xEmu = t);
            let n = this.#v(`yEmu`) ?? this.#p(`yEmu`);
            n !== void 0 && (e.yEmu = n);
            let r = this.#v(`widthEmu`) ?? this.#p(`widthEmu`);
            r !== void 0 && (e.widthEmu = r);
            let i = this.#v(`heightEmu`) ?? this.#p(`heightEmu`);
            i !== void 0 && (e.heightEmu = i);
            let a = this.#g(),
              o = a === void 0 ? this.#p(`rotation`) : Vi(a);
            o !== void 0 && Number.isFinite(o) && (e.rotation = o);
            let s = this.#_(`horizontalFlip`) ?? this.#m(`horizontalFlip`);
            s !== void 0 && (e.horizontalFlip = s);
            let c = this.#_(`verticalFlip`) ?? this.#m(`verticalFlip`);
            return (
              c !== void 0 && (e.verticalFlip = c),
              Object.keys(e).length === 0 ? void 0 : e
            );
          }
          if (!this.#l && !e) return;
          let t = {},
            n = this.#v(`xEmu`);
          n === void 0
            ? this.#e !== void 0 && (t.xEmu = D(this.#e))
            : (t.xEmu = n);
          let r = this.#v(`yEmu`);
          r === void 0
            ? this.#t !== void 0 && (t.yEmu = D(this.#t))
            : (t.yEmu = r);
          let i = this.#v(`widthEmu`);
          i === void 0
            ? this.#n !== void 0 && (t.widthEmu = D(this.#n))
            : (t.widthEmu = i);
          let a = this.#v(`heightEmu`);
          a === void 0
            ? this.#r !== void 0 && (t.heightEmu = D(this.#r))
            : (t.heightEmu = a);
          let o = this.#g();
          if (o !== void 0 || this.#i !== void 0) {
            let e = Vi(o ?? this.#i);
            e !== void 0 && (t.rotation = e);
          }
          let s = this.#_(`horizontalFlip`);
          (s !== void 0 || this.#a !== void 0) &&
            (t.horizontalFlip = s ?? this.#a);
          let c = this.#_(`verticalFlip`);
          if (
            ((c !== void 0 || this.#o !== void 0) &&
              (t.verticalFlip = c ?? this.#o),
            Object.keys(t).length !== 0)
          )
            return t;
        }
        toJSON() {
          return {
            left: this.left,
            top: this.top,
            width: this.width,
            height: this.height,
            rotation: this.rotation,
            horizontalFlip: this.horizontalFlip,
            verticalFlip: this.verticalFlip,
          };
        }
        toPartialRect() {
          return this.#S();
        }
        get left() {
          return this.#y(`xEmu`, this.#e) ?? 0;
        }
        set left(e) {
          let t = q(e);
          (this.#c
            ? t === void 0
              ? this.#c.delete(`xEmu`)
              : this.#c.set(`xEmu`, D(t))
            : (this.#e = t),
            (this.#l = !0),
            t !== void 0 && this.#d({ left: t }));
        }
        get top() {
          return this.#y(`yEmu`, this.#t) ?? 0;
        }
        set top(e) {
          let t = q(e);
          (this.#c
            ? t === void 0
              ? this.#c.delete(`yEmu`)
              : this.#c.set(`yEmu`, D(t))
            : (this.#t = t),
            (this.#l = !0),
            t !== void 0 && this.#d({ top: t }));
        }
        get width() {
          return this.#y(`widthEmu`, this.#n) ?? 0;
        }
        set width(e) {
          let t = q(e);
          (this.#c
            ? t === void 0
              ? this.#c.delete(`widthEmu`)
              : this.#c.set(`widthEmu`, D(t))
            : (this.#n = t),
            (this.#l = !0),
            t !== void 0 && this.#d({ width: t }));
        }
        get height() {
          return this.#y(`heightEmu`, this.#r) ?? 0;
        }
        set height(e) {
          let t = q(e);
          (this.#c
            ? t === void 0
              ? this.#c.delete(`heightEmu`)
              : this.#c.set(`heightEmu`, D(t))
            : (this.#r = t),
            (this.#l = !0),
            t !== void 0 && this.#d({ height: t }));
        }
        get rotation() {
          return this.#b(this.#i);
        }
        set rotation(e) {
          let t = qi(e);
          if (this.#c) {
            if (t === void 0) this.#c.delete(`rotation`);
            else {
              let e = Vi(t);
              e === void 0
                ? this.#c.delete(`rotation`)
                : this.#c.set(`rotation`, e);
            }
          } else this.#i = t;
          ((this.#l = !0), t !== void 0 && this.#d({ rotation: t }));
        }
        get horizontalFlip() {
          return this.#x(`horizontalFlip`, this.#a);
        }
        set horizontalFlip(e) {
          let t = e == null ? void 0 : !!e;
          (this.#c
            ? t === void 0
              ? this.#c.delete(`horizontalFlip`)
              : this.#c.set(`horizontalFlip`, t)
            : (this.#a = t),
            (this.#l = !0),
            t !== void 0 && this.#d({ horizontalFlip: t }));
        }
        get verticalFlip() {
          return this.#x(`verticalFlip`, this.#o);
        }
        set verticalFlip(e) {
          let t = e == null ? void 0 : !!e;
          (this.#c
            ? t === void 0
              ? this.#c.delete(`verticalFlip`)
              : this.#c.set(`verticalFlip`, t)
            : (this.#o = t),
            (this.#l = !0),
            t !== void 0 && this.#d({ verticalFlip: t }));
        }
      }));
  }))();
}
function Zi(e, t) {
  return e === t
    ? !0
    : e === void 0 || t === void 0
      ? !1
      : (0, ta.default)(JSON.parse(e), JSON.parse(t));
}
function Qi(e, t, n) {
  return e === void 0 || n === void 0
    ? t
    : JSON.stringify(ea(JSON.parse(e), JSON.parse(t), JSON.parse(n)));
}
function $i(e) {
  return typeof e == `object` && !!e && !Array.isArray(e);
}
function ea(e, t, n) {
  if ((0, ta.default)(e, t)) return n;
  if (!$i(e) || !$i(t) || !$i(n)) return t;
  let r = { ...n };
  for (let i of new Set([...Object.keys(e), ...Object.keys(t)]))
    i in t ? (r[i] = ea(e[i], t[i], n[i])) : delete r[i];
  return r;
}
var ta, na;
function ra() {
  return (ra = e(() => {
    ((ta = t(n())),
      (na = class {
        #e;
        #t;
        #n;
        #r;
        #i;
        #a = !1;
        #o;
        #s;
        constructor(e) {
          ((this.#e = e.state),
            (this.#t = e.key ?? `snapshot`),
            (this.#n = e.context),
            (this.#r = e.read),
            (this.#i = e.apply),
            (this.#s = (e, t) => {
              if (!e.keysChanged.has(this.#t)) return;
              let n = this.#n.getCollabOrigins();
              t.origin !== n.local && t.origin !== n.record && this.#l();
            }),
            this.#e.observe(this.#s),
            e.initialize === !0
              ? this.flushFromOwner()
              : e.initialize === !1 && this.#l());
        }
        activate() {}
        flushFromOwner() {
          if (this.#a) return;
          let e = this.#r(),
            t = e === void 0 ? void 0 : JSON.stringify(e);
          if (Zi(this.#o, t)) return;
          let n = this.#c(),
            r = t === void 0 ? void 0 : Qi(this.#o, t, n);
          ((this.#o = t),
            this.#n.runLocalTransaction(() => {
              r === void 0 ? this.#e.delete(this.#t) : this.#e.set(this.#t, r);
            }));
        }
        dispose() {
          ((this.#a = !0), this.#e.unobserve(this.#s));
        }
        #c() {
          let e = this.#e.get(this.#t);
          if (e !== void 0) {
            if (typeof e != `string`)
              throw Error(`Invalid shared snapshot record.`);
            return e;
          }
        }
        #l() {
          let e = this.#c();
          this.#i(e === void 0 ? void 0 : JSON.parse(e));
          let t = this.#r();
          this.#o = t === void 0 ? void 0 : JSON.stringify(t);
        }
      }));
  }))();
}
var J;
function Y() {
  return (Y = e(() => {
    (w(),
      ra(),
      (J = class {
        #e;
        #t;
        #n;
        #r;
        #i;
        #a;
        #o;
        #s;
        #c = new Map();
        #l = [];
        #u;
        constructor(e) {
          ((this.#e = e.root),
            (this.#t = e.prefix),
            (this.#n = e.context),
            (this.#r = e.read),
            (this.#i = e.apply),
            (this.#a = e.keyOf),
            (this.#o = e.encode),
            (this.#s = e.decode),
            (this.#u = (e, t) => {
              if (
                !e.some((e) =>
                  e.target === this.#e
                    ? e instanceof u &&
                      [...e.keysChanged].some((e) =>
                        e.startsWith(`${this.#t}.`),
                      )
                    : e.path[0] === this.#d(),
                )
              )
                return;
              let n = this.#n.getCollabOrigins();
              t.origin !== n.local && t.origin !== n.record && this.#m();
            }),
            this.#e.observeDeep(this.#u),
            this.#e.has(this.#d()) && this.#m());
        }
        activate() {
          this.#e.has(this.#d()) ||
            this.#n.runLocalTransaction(() => {
              this.#e.set(this.#d(), new f());
            });
        }
        flushFromOwner() {
          if (!this.#r)
            throw Error(`A shared resource projection cannot publish changes.`);
          let e = new Map();
          for (let [t, n] of this.#r().entries()) {
            let r = this.#a(n, t);
            if (e.has(r))
              throw Error(`Duplicate shared resource identity: ${r}`);
            e.set(r, JSON.stringify(this.#o(n)));
          }
          let t = [...e.keys()];
          (this.#n.runLocalTransaction(() => {
            this.activate();
            for (let t of this.#c.keys())
              e.has(t) || this.#e.delete(this.#f(t));
            for (let [t, n] of e)
              if (!Zi(this.#c.get(t), n)) {
                let e = this.#e.get(this.#f(t)),
                  r;
                if (e !== void 0) {
                  if (
                    typeof e != `object` ||
                    !e ||
                    !(`snapshot` in e) ||
                    typeof e.snapshot != `string`
                  )
                    throw Error(`Invalid shared resource snapshot.`);
                  r = e.snapshot;
                }
                this.#e.set(this.#f(t), { snapshot: Qi(this.#c.get(t), n, r) });
              }
            (t.length !== this.#l.length ||
              t.some((e, t) => e !== this.#l[t])) &&
              Ae(this.#p(), t);
          }),
            (this.#c = e),
            (this.#l = t));
        }
        dispose() {
          this.#e.unobserveDeep(this.#u);
        }
        #d() {
          return `${this.#t}.order`;
        }
        #f(e) {
          return `${this.#t}.item.${e}`;
        }
        #p() {
          let e = this.#e.get(this.#d());
          if (!(e instanceof f)) throw Error(`Invalid shared resource order.`);
          return e;
        }
        #m() {
          if (!this.#e.has(this.#d())) return;
          let e = `${this.#t}.item.`,
            t = new Map();
          for (let [n, r] of this.#e)
            if (n.startsWith(e)) {
              if (
                typeof r != `object` ||
                !r ||
                !(`snapshot` in r) ||
                typeof r.snapshot != `string`
              )
                throw Error(`Invalid shared resource snapshot.`);
              t.set(n.slice(e.length), r.snapshot);
            }
          let n = ke(this.#p()).filter((e) => t.has(e)),
            r = new Set(n);
          (n.push(...[...t.keys()].filter((e) => !r.has(e)).sort()),
            (this.#c = t),
            (this.#l = n),
            this.#i(
              n.map((e) => {
                let n = t.get(e);
                if (n === void 0)
                  throw Error(`Missing shared resource snapshot.`);
                return this.#s(JSON.parse(n));
              }),
            ),
            this.#r &&
              (this.#c = new Map(
                this.#r().map((e, t) => [
                  this.#a(e, t),
                  JSON.stringify(this.#o(e)),
                ]),
              )));
        }
      }));
  }))();
}
var X;
function Z() {
  return (Z = e(() => {
    X = class {
      #e;
      #t;
      #n;
      #r;
      #i;
      #a;
      constructor(e) {
        ((this.#i = e.root),
          (this.#e = e.getSchemaVersion),
          (this.#t = e.create),
          (this.#n = this.#e()),
          (this.#r = this.#t(this.#n)),
          (this.#a = () => this.#o()),
          this.#i.observe(this.#a));
      }
      activate() {
        (this.#o(), this.#r.activate());
      }
      flushFromOwner() {
        (this.#o(), this.#r.flushFromOwner());
      }
      dispose() {
        (this.#i.unobserve(this.#a), this.#r.dispose());
      }
      #o() {
        let e = this.#e();
        e !== this.#n &&
          (this.#r.dispose(), (this.#n = e), (this.#r = this.#t(e)));
      }
    };
  }))();
}
function ia(e, t) {
  let n,
    r = `${t}.state.`;
  for (let [t, i] of e.entries()) {
    if (!t.startsWith(r) || !aa(i)) continue;
    let e = t.slice(r.length);
    (n === void 0 ||
      i.clock > n.clock ||
      (i.clock === n.clock && e > n.actorId)) &&
      (n = { actorId: e, clock: i.clock, snapshot: i.snapshot });
  }
  return n;
}
function aa(e) {
  if (!e || typeof e != `object`) return !1;
  let t = e;
  return (
    typeof t.clock == `number` &&
    (t.snapshot === void 0 || typeof t.snapshot == `string`)
  );
}
var Q;
function $() {
  return ($ = e(() => {
    Q = class {
      #e;
      #t;
      #n;
      #r;
      #i;
      #a;
      #o;
      #s;
      #c;
      #l;
      #u;
      #d = !1;
      #f;
      #p;
      constructor(e) {
        ((this.#e = e.root),
          (this.#t = e.prefix),
          (this.#n = e.schemaVersion),
          (this.#r = e.runLocalTransaction),
          (this.#i = e.getCollabOrigins),
          (this.#a = e.readSnapshotFromOwner),
          (this.#o = e.applySnapshotToOwner),
          (this.#s = e.encodeSnapshot),
          (this.#c = e.decodeSnapshot),
          (this.#l = e.equalSnapshots),
          (this.#u = String(e.root.doc?.clientID ?? `0`)),
          (this.#p = (e, t) => {
            this.#h(e, t);
          }),
          this.#e.observe(this.#p));
        let t = this.#_();
        ((this.#f = t), t && this.#o(this.#C(t.snapshot)));
      }
      dispose() {
        this.#e.unobserve(this.#p);
      }
      activate() {
        this.#g();
      }
      flushFromOwner() {
        this.activate();
        let e = this.#a(),
          t = e === void 0 ? void 0 : this.#x(e),
          n = this.#_();
        if (this.#S(n?.snapshot, t)) return;
        let r = (n?.clock ?? -1) + 1;
        this.#r(() => {
          this.#e.set(this.#b(this.#u), { clock: r, snapshot: t });
        });
      }
      #m = () => {
        if (!this.#d || this.#_()?.actorId !== this.#u) return;
        let e = this.#b(this.#u);
        for (let [t, n] of this.#e.entries())
          t.startsWith(this.#y()) && t !== e && aa(n) && this.#e.delete(t);
      };
      #h(e, t) {
        if (
          ![...e.keysChanged].some(
            (e) => e === this.#v() || e.startsWith(this.#y()),
          )
        )
          return;
        let n = this.#i(),
          r = this.#_();
        if (
          (e.keysChanged.has(this.#b(this.#u)) &&
            ((this.#d = t.origin === n.local),
            this.#d &&
              r?.actorId === this.#u &&
              n.onSnapshotPublished?.(this.#m)),
          t.origin === n.local || t.origin === n.record)
        ) {
          this.#f = r;
          return;
        }
        (r?.actorId !== this.#f?.actorId ||
          r?.clock !== this.#f?.clock ||
          r?.snapshot !== this.#f?.snapshot) &&
          ((this.#f = r), this.#o(this.#C(r?.snapshot)));
      }
      #g() {
        this.#e.get(this.#v()) !== this.#n &&
          this.#r(() => {
            this.#e.set(this.#v(), this.#n);
          });
      }
      #_() {
        return ia(this.#e, this.#t);
      }
      #v() {
        return `${this.#t}.schemaVersion`;
      }
      #y() {
        return `${this.#t}.state.`;
      }
      #b(e) {
        return `${this.#y()}${e}`;
      }
      #x(e) {
        return JSON.stringify(this.#s(e));
      }
      #S(e, t) {
        return e === t
          ? !0
          : e === void 0 || t === void 0 || !this.#l
            ? !1
            : this.#l(JSON.parse(e), JSON.parse(t));
      }
      #C(e) {
        if (e !== void 0) return this.#c(JSON.parse(e));
      }
    };
  }))();
}
function oa(e) {
  return e.map((e) => ({
    ...e,
    embeddedFonts: (e.embeddedFonts ?? []).map((e) => ({
      ...e,
      data: la(new Uint8Array(e.data ?? [])),
    })),
  }));
}
function sa(e) {
  return e.map((e) => ({
    ...e,
    embeddedFonts: (e.embeddedFonts ?? []).map((e) => ({
      ...e,
      data: ua(e.data),
    })),
  }));
}
function ca() {
  let e = globalThis.Buffer;
  return e && typeof e.from == `function` ? e : void 0;
}
function la(e) {
  let t = ca();
  if (t) return t.from(e).toString(`base64`);
  let n = ``,
    r = 32768;
  for (let t = 0; t < e.length; t += r)
    n += String.fromCharCode(...e.subarray(t, t + r));
  return btoa(n);
}
function ua(e) {
  let t = ca();
  if (t) return t.from(e, `base64`);
  let n = atob(e),
    r = new Uint8Array(n.length);
  for (let e = 0; e < n.length; e += 1) r[e] = n.charCodeAt(e);
  return r;
}
function da(e) {
  return (e ?? []).map((e) => ({
    ...e,
    embeddedFonts: (e.embeddedFonts ?? []).map((e) => ({
      ...e,
      data: new Uint8Array(e.data ?? []),
    })),
  }));
}
var fa;
function pa() {
  return (pa = e(() => {
    (Y(),
      Z(),
      $(),
      T(),
      (fa = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion ?? (() => 3),
            create: (t) => {
              if (t === 4) {
                let t = [];
                return new J({
                  root: e.root,
                  prefix: e.prefix,
                  context: e,
                  read: () => {
                    let n = e.readFonts(),
                      r = new Map();
                    return (
                      (t = n.map((e) => {
                        let t = JSON.stringify([e.name, e.family, e.altName]),
                          n = r.get(t) ?? 0;
                        return (
                          r.set(t, n + 1),
                          JSON.stringify([e.name, e.family, e.altName, n])
                        );
                      })),
                      n
                    );
                  },
                  apply: e.applyFonts,
                  keyOf: (e, n) => {
                    let r = t[n];
                    if (r === void 0)
                      throw Error(`Missing font resource identity.`);
                    return r;
                  },
                  encode: (e) => oa([e])[0],
                  decode: (e) => sa([e])[0],
                });
              }
              return new Q({
                root: e.root,
                prefix: e.prefix,
                schemaVersion: 1,
                runLocalTransaction: e.runLocalTransaction,
                getCollabOrigins: e.getCollabOrigins,
                readSnapshotFromOwner: e.readFonts,
                applySnapshotToOwner: (t) => e.applyFonts(t ?? []),
                encodeSnapshot: oa,
                decodeSnapshot: sa,
              });
            },
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
function ma(e) {
  return e === 1 || e === 2;
}
function ha(e) {
  return e.getMap(Ta);
}
function ga(e) {
  let t = e.get(Ca);
  if (t === void 0) return;
  if (!(t instanceof i)) throw Error(`Invalid workbook schema metadata.`);
  let n = t.get(wa);
  if (n !== void 0) {
    if (typeof n != `number`) throw Error(`Invalid workbook schema version.`);
    return n;
  }
}
function _a(e) {
  return [...e.share]
    .filter(([e]) => Na.has(e) || e.startsWith(`sheet:`))
    .map(([, e]) => e);
}
function va(e) {
  return `${Ma}${e}`;
}
function ya(e) {
  Sa({
    root: e.root,
    schemaVersion: e.schemaVersion ?? 1,
    runLocalTransaction: e.runLocalTransaction,
  });
}
function ba(e) {
  Sa({
    root: e.root,
    schemaVersion: e.schemaVersion ?? 1,
    runLocalTransaction: e.runLocalTransaction,
  });
}
function xa(e) {
  let t = e.root.get(e.key);
  if (t instanceof i) return t;
  let n = new i();
  return (
    e.runLocalTransaction(() => {
      e.root.set(e.key, n);
    }),
    n
  );
}
function Sa(e) {
  let t = ga(e.root);
  if (ma(t)) return;
  if (t !== void 0 || !ma(e.schemaVersion))
    throw Error(
      `Unsupported workbook collaboration schema: ${t ?? e.schemaVersion}.`,
    );
  let n = xa({
    root: e.root,
    key: Ca,
    runLocalTransaction: e.runLocalTransaction,
  });
  n.get(wa) !== e.schemaVersion &&
    e.runLocalTransaction(() => {
      n.set(wa, e.schemaVersion);
    });
}
var Ca, wa, Ta, Ea, Da, Oa, ka, Aa, ja, Ma, Na;
function Pa() {
  return (Pa = e(() => {
    (w(),
      (Ca = `meta`),
      (wa = `schemaVersion`),
      (Ta = `workbookState`),
      (Ea = `worksheetTopology`),
      (Da = `styles`),
      (Oa = `styles.entriesById`),
      (ka = `styles.entryOrder`),
      (Aa = `styles.signatureToId`),
      (ja = `styles.meta`),
      (Ma = `sheet:`),
      (Na = new Set([Ta, Ea, Da, Oa, ka, Aa, ja])));
  }))();
}
var Fa, Ia;
function La() {
  return (La = e(() => {
    ((Fa = t(n())),
      $(),
      Pa(),
      (Ia = class {
        #e;
        constructor(e) {
          this.#e = new Q({
            root: e.root,
            prefix: e.prefix,
            schemaVersion: 1,
            runLocalTransaction: e.runLocalTransaction,
            getCollabOrigins: e.getCollabOrigins,
            readSnapshotFromOwner: e.readComments,
            applySnapshotToOwner: (t) =>
              e.applyComments(t ?? { people: [], threads: [] }),
            encodeSnapshot: (e) => e,
            decodeSnapshot: (e) => e,
            equalSnapshots: Fa.default,
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var Ra;
function za() {
  return (za = e(() => {
    (La(),
      Y(),
      Z(),
      (Ra = class extends X {
        constructor(e) {
          super({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion,
            create: (t) => {
              if (t !== 4) return new Ia(e);
              let n = new J({
                  root: e.root,
                  prefix: `${e.prefix}.people`,
                  context: e,
                  read: () => e.readComments().people,
                  apply: (t) =>
                    e.applyComments({ ...e.readComments(), people: t }),
                  keyOf: (e) => e.id,
                  encode: (e) => e,
                  decode: (e) => e,
                }),
                r = new J({
                  root: e.root,
                  prefix: `${e.prefix}.threads`,
                  context: e,
                  read: () => e.readComments().threads,
                  apply: (t) =>
                    e.applyComments({ ...e.readComments(), threads: t }),
                  keyOf: (e) => e.id,
                  encode: (e) => e,
                  decode: (e) => e,
                });
              return {
                activate: () => {
                  (n.activate(), r.activate());
                },
                flushFromOwner: () => {
                  (n.flushFromOwner(), r.flushFromOwner());
                },
                dispose: () => {
                  (n.dispose(), r.dispose());
                },
              };
            },
          });
        }
      }));
  }))();
}
var Ba, Va;
function Ha() {
  return (Ha = e(() => {
    ((Ba = t(n())),
      Y(),
      Z(),
      $(),
      T(),
      (Va = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion ?? (() => 3),
            create: (t) =>
              t === 4
                ? new J({
                    root: e.root,
                    prefix: e.prefix,
                    context: e,
                    read: e.readCharts,
                    apply: e.applyCharts,
                    keyOf: (e) => e.id,
                    encode: (e) => e,
                    decode: (e) => e,
                  })
                : new Q({
                    root: e.root,
                    prefix: e.prefix,
                    schemaVersion: 1,
                    runLocalTransaction: e.runLocalTransaction,
                    getCollabOrigins: e.getCollabOrigins,
                    readSnapshotFromOwner: e.readCharts,
                    applySnapshotToOwner: (t) => e.applyCharts(t ?? []),
                    encodeSnapshot: (e) => e,
                    decodeSnapshot: (e) => e,
                    equalSnapshots: Ba.default,
                  }),
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var Ua, Wa;
function Ga() {
  return (Ga = e(() => {
    ((Ua = t(n())),
      Y(),
      Z(),
      $(),
      T(),
      (Wa = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion ?? (() => 3),
            create: (t) =>
              t === 4
                ? new J({
                    root: e.root,
                    prefix: e.prefix,
                    context: e,
                    read: e.readCitations,
                    apply: e.applyCitations,
                    keyOf: (e) => e.id,
                    encode: (e) => e,
                    decode: (e) => e,
                  })
                : new Q({
                    root: e.root,
                    prefix: e.prefix,
                    schemaVersion: 1,
                    runLocalTransaction: e.runLocalTransaction,
                    getCollabOrigins: e.getCollabOrigins,
                    readSnapshotFromOwner: e.readCitations,
                    applySnapshotToOwner: (t) => e.applyCitations(t ?? []),
                    encodeSnapshot: (e) => e,
                    decodeSnapshot: (e) => e,
                    equalSnapshots: Ua.default,
                  }),
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var Ka;
function qa() {
  return (qa = e(() => {
    (Y(),
      Z(),
      $(),
      T(),
      (Ka = class {
        #e;
        #t;
        #n;
        constructor(e) {
          ((this.#t =
            e.readImages ??
            (() => {
              throw Error(
                `A presentation CRDT projection cannot publish changes.`,
              );
            })),
            (this.#e = new X({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion ?? (() => 3),
              create: (t) =>
                t === 4
                  ? new J({
                      root: e.root,
                      prefix: e.prefix,
                      context: e,
                      read: e.readImages
                        ? () => this.#t().map((e) => e.toProto())
                        : void 0,
                      apply: (t) => {
                        (e.applyImages(t),
                          e.readImages && this.#r(e.readImages()));
                      },
                      keyOf: (e) => e.id,
                      encode: ({ data: e, ...t }) =>
                        t.uri ? t : { ...t, data: Array.from(e) },
                      decode: (e) => ({
                        ...e,
                        data: e.data
                          ? new Uint8Array(e.data)
                          : new Uint8Array(),
                      }),
                    })
                  : new Q({
                      root: e.root,
                      prefix: e.prefix,
                      schemaVersion: 1,
                      runLocalTransaction: e.runLocalTransaction,
                      getCollabOrigins: e.getCollabOrigins,
                      readSnapshotFromOwner: () =>
                        this.#t().map((e) => e.toProto()),
                      applySnapshotToOwner: (t) => {
                        (e.applyImages(t ?? []),
                          e.readImages && this.#r(e.readImages()));
                      },
                      encodeSnapshot: (e) =>
                        e.map(({ data: e, ...t }) =>
                          t.uri ? t : { ...t, data: Array.from(e) },
                        ),
                      decodeSnapshot: (e) =>
                        e.map((e) => ({
                          ...e,
                          data: e.data
                            ? new Uint8Array(e.data)
                            : new Uint8Array(),
                        })),
                    }),
            })));
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          let e = this.#t(),
            t = this.#n;
          (t?.length === e.length &&
            t.every(
              ({ image: t, sourceRevision: n, prompt: r }, i) =>
                t === e[i] && n === t.sourceRevision && r === t.prompt,
            )) ||
            (this.#e.flushFromOwner(), this.#r(e));
        }
        #r(e) {
          this.#n = e.map((e) => ({
            image: e,
            sourceRevision: e.sourceRevision,
            prompt: e.prompt,
          }));
        }
      }));
  }))();
}
var Ja, Ya;
function Xa() {
  return (Xa = e(() => {
    ((Ja = t(n())),
      Y(),
      Z(),
      $(),
      T(),
      (Ya = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion ?? (() => 3),
            create: (t) =>
              t === 4
                ? new J({
                    root: e.root,
                    prefix: e.prefix,
                    context: e,
                    read: e.readLayouts,
                    apply: e.applyLayouts,
                    keyOf: (e) => e.id,
                    encode: (e) => e,
                    decode: (e) => e,
                  })
                : new Q({
                    root: e.root,
                    prefix: e.prefix,
                    schemaVersion: 1,
                    runLocalTransaction: e.runLocalTransaction,
                    getCollabOrigins: e.getCollabOrigins,
                    readSnapshotFromOwner: e.readLayouts,
                    applySnapshotToOwner: (t) => e.applyLayouts(t ?? []),
                    encodeSnapshot: (e) => e,
                    decodeSnapshot: (e) => e,
                    equalSnapshots: Ja.default,
                  }),
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var Za, Qa;
function $a() {
  return ($a = e(() => {
    ((Za = t(n())),
      $(),
      T(),
      Y(),
      Z(),
      (Qa = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion,
            create: (t) =>
              t === 4
                ? new J({
                    root: e.root,
                    prefix: e.prefix,
                    context: e,
                    read: e.readSlides,
                    apply: e.applySlides,
                    keyOf: (e) => e.id,
                    encode: (e) => e,
                    decode: (e) => e,
                  })
                : new Q({
                    root: e.root,
                    prefix: e.prefix,
                    schemaVersion: 1,
                    runLocalTransaction: e.runLocalTransaction,
                    getCollabOrigins: e.getCollabOrigins,
                    readSnapshotFromOwner: e.readSlides,
                    applySnapshotToOwner: (t) => e.applySlides(t ?? []),
                    encodeSnapshot: (e) => e,
                    decodeSnapshot: (e) => e,
                    equalSnapshots: Za.default,
                  }),
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var eo;
function to() {
  return (to = e(() => {
    (ra(),
      Z(),
      $(),
      T(),
      (eo = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion ?? (() => 3),
            create: (t) =>
              t === 4
                ? new na({
                    state: e.root,
                    key: `${e.prefix}.snapshot`,
                    context: e,
                    initialize: !e.root.has(`meta`) && void 0,
                    read: e.readTableStyles,
                    apply: e.applyTableStyles,
                  })
                : new Q({
                    root: e.root,
                    prefix: e.prefix,
                    schemaVersion: 1,
                    runLocalTransaction: e.runLocalTransaction,
                    getCollabOrigins: e.getCollabOrigins,
                    readSnapshotFromOwner: e.readTableStyles,
                    applySnapshotToOwner: e.applyTableStyles,
                    encodeSnapshot: (e) => e,
                    decodeSnapshot: (e) => e,
                  }),
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var no;
function ro() {
  return (ro = e(() => {
    (ra(),
      Z(),
      $(),
      T(),
      (no = class {
        #e;
        constructor(e) {
          this.#e = new X({
            root: e.root,
            getSchemaVersion: e.getSchemaVersion ?? (() => 3),
            create: (t) =>
              t === 4
                ? new na({
                    state: e.root,
                    key: `${e.prefix}.snapshot`,
                    context: e,
                    initialize: !e.root.has(`meta`) && void 0,
                    read: e.readTheme,
                    apply: e.applyTheme,
                  })
                : new Q({
                    root: e.root,
                    prefix: e.prefix,
                    schemaVersion: 1,
                    runLocalTransaction: e.runLocalTransaction,
                    getCollabOrigins: e.getCollabOrigins,
                    readSnapshotFromOwner: e.readTheme,
                    applySnapshotToOwner: e.applyTheme,
                    encodeSnapshot: (e) => e,
                    decodeSnapshot: (e) => e,
                  }),
          });
        }
        dispose() {
          this.#e.dispose();
        }
        activate() {
          this.#e.activate();
        }
        flushFromOwner() {
          this.#e.flushFromOwner();
        }
      }));
  }))();
}
var io;
function ao() {
  return (ao = e(() => {
    (za(),
      Ha(),
      Ga(),
      qa(),
      Xa(),
      pa(),
      $a(),
      to(),
      ro(),
      (io = class {
        #e;
        constructor(e) {
          this.#e = [
            new no({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `theme`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readTheme: e.readTheme,
              applyTheme: e.applyTheme,
            }),
            new eo({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `tableStyles`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readTableStyles: e.readTableStyles,
              applyTableStyles: e.applyTableStyles,
            }),
            new fa({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `fonts`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readFonts: e.readFonts,
              applyFonts: e.applyFonts,
            }),
            new Ya({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `layouts`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readLayouts: e.readLayouts,
              applyLayouts: e.applyLayouts,
            }),
            new Va({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `charts`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readCharts: e.readCharts,
              applyCharts: e.applyCharts,
            }),
            new Ka({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `images`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readImages: e.readImages,
              applyImages: e.applyImages,
            }),
            new Wa({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `citations`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readCitations: e.readCitations,
              applyCitations: e.applyCitations,
            }),
            new Ra({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `comments`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readComments: e.readComments,
              applyComments: e.applyComments,
            }),
            new Qa({
              root: e.root,
              getSchemaVersion: e.getSchemaVersion,
              prefix: `slides`,
              runLocalTransaction: e.runLocalTransaction,
              getCollabOrigins: e.getCollabOrigins,
              readSlides: e.readSlides,
              applySlides: e.applySlides,
            }),
          ];
        }
        dispose() {
          for (let e of this.#e) e.dispose();
        }
        activate() {
          for (let e of this.#e) e.activate();
        }
        flushFromOwner() {
          for (let e of this.#e) e.flushFromOwner();
        }
      }));
  }))();
}
function oo(e) {
  return new Uint8Array(e ?? []);
}
function so(e, t) {
  let n = new Map(
    e
      .filter((e) => typeof e.id == `string` && e.id.length > 0)
      .map((e) => [e.id, e]),
  );
  return t.map((e) => {
    let t = oo(e.data),
      r = e.id ? n.get(e.id) : void 0,
      i = r ? oo(r.data) : void 0,
      a = t.byteLength === 0 && (i?.byteLength ?? 0) > 0 && r?.uri === e.uri;
    return { ...e, data: a ? (i ?? t) : t };
  });
}
function co(e) {
  return (
    (e.data?.byteLength ?? 0) > 0 || (e.uri !== void 0 && e.uri.length > 0)
  );
}
function lo(e) {
  let t = e.images ?? [],
    n = t.filter(co).map((e) => ({ ...e, prompt: void 0 }));
  if (n.length === t.length) return { ...e, images: n };
  let r = new Set(
    n.map((e) => e.id).filter((e) => e !== void 0 && e.length > 0),
  );
  return {
    ...e,
    images: n,
    slides: e.slides?.map((e) => ({
      ...e,
      elements: e.elements?.map((e) => uo(e, r)),
    })),
    layouts: e.layouts?.map((e) => ({
      ...e,
      elements: e.elements?.map((e) => uo(e, r)),
    })),
  };
}
function uo(e, t) {
  let n = e.imageReference?.id;
  return !n || t.has(n) ? e : { ...e, imageReference: void 0 };
}
function fo() {
  return (fo = e(() => {}))();
}
export {
  ai as $,
  Dt as $t,
  Xi as A,
  he as An,
  L as At,
  Li as B,
  zt as Bt,
  pa as C,
  Ae as Cn,
  rr as Ct,
  Zi as D,
  xe as Dn,
  Un as Dt,
  na as E,
  Oe as En,
  Vn as Et,
  Ui as F,
  me as Fn,
  mn as Ft,
  mi as G,
  It as Gt,
  Fi as H,
  Wt as Ht,
  Wi as I,
  Xt as It,
  gi as J,
  Pt as Jt,
  _i as K,
  Lt as Kt,
  Ri as L,
  Gt as Lt,
  Bi as M,
  T as Mn,
  _n as Mt,
  Hi as N,
  ue as Nn,
  dn as Nt,
  ra as O,
  we as On,
  Hn as Ot,
  Ki as P,
  fe as Pn,
  Yt as Pt,
  ri as Q,
  Et as Qt,
  zi as R,
  Jt as Rt,
  da as S,
  ke as Sn,
  cr as St,
  $ as T,
  Se as Tn,
  Jn as Tt,
  Pi as U,
  Ut,
  Ii as V,
  Bt as Vt,
  Ti as W,
  Vt as Wt,
  ci as X,
  At as Xt,
  ui as Y,
  Nt as Yt,
  si as Z,
  kt as Zt,
  _a as _,
  ze as _n,
  Dr as _t,
  ao as a,
  wt as an,
  Xr as at,
  ma as b,
  Le as bn,
  hr as bt,
  Oa as c,
  mt as cn,
  Zr as ct,
  Aa as d,
  ft as dn,
  V as dt,
  Ot as en,
  G as et,
  Da as f,
  $e as fn,
  Br as ft,
  ha as g,
  Re as gn,
  Or as gt,
  ba as h,
  Be as hn,
  kr as ht,
  io as i,
  Tt as in,
  ni as it,
  Vi as j,
  de as jn,
  bn as jt,
  Yi as k,
  pe as kn,
  I as kt,
  ka as l,
  ht as ln,
  H as lt,
  ya as m,
  Pe as mn,
  jr as mt,
  so as n,
  O as nn,
  ii as nt,
  Ia as o,
  Ct as on,
  ti as ot,
  Ea as p,
  Ie as pn,
  Ir as pt,
  Ei as q,
  Ft as qt,
  lo as r,
  E as rn,
  W as rt,
  La as s,
  St as sn,
  Qr as st,
  fo as t,
  D as tn,
  oi as tt,
  ja as u,
  dt as un,
  qr as ut,
  va as v,
  Ne as vn,
  Er as vt,
  Q as w,
  De as wn,
  qn as wt,
  ga as x,
  je as xn,
  pr as xt,
  Pa as y,
  Ze as yn,
  fr as yt,
  K as z,
  Ht as zt,
};
//# sourceMappingURL=presentation-image-assets-5c37f32aaac7.js.map
