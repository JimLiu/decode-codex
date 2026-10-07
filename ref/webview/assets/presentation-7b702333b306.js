import { r as e } from "./rolldown-runtime-7467d20d835c.js";
function t() {
  let e = 0,
    t = 0;
  for (let n = 0; n < 28; n += 7) {
    let r = this.buf[this.pos++];
    if (((e |= (r & 127) << n), !(r & 128)))
      return (this.assertBounds(), [e, t]);
  }
  let n = this.buf[this.pos++];
  if (((e |= (n & 15) << 28), (t = (n & 112) >> 4), !(n & 128)))
    return (this.assertBounds(), [e, t]);
  for (let n = 3; n <= 31; n += 7) {
    let r = this.buf[this.pos++];
    if (((t |= (r & 127) << n), !(r & 128)))
      return (this.assertBounds(), [e, t]);
  }
  throw Error(`invalid varint`);
}
function n(e, t, n) {
  for (let r = 0; r < 28; r += 7) {
    let i = e >>> r,
      a = !(!(i >>> 7) && t == 0),
      o = (a ? i | 128 : i) & 255;
    if ((n.push(o), !a)) return;
  }
  let r = ((e >>> 28) & 15) | ((t & 7) << 4),
    i = !!(t >> 3);
  if ((n.push((i ? r | 128 : r) & 255), i)) {
    for (let e = 3; e < 31; e += 7) {
      let r = t >>> e,
        i = !!(r >>> 7),
        a = (i ? r | 128 : r) & 255;
      if ((n.push(a), !i)) return;
    }
    n.push((t >>> 31) & 1);
  }
}
const r = 4294967296;
function i(e) {
  let t = e[0] === `-`;
  t && (e = e.slice(1));
  let n = 1e6,
    i = 0,
    a = 0;
  function o(t, o) {
    let ee = Number(e.slice(t, o));
    ((a *= n), (i = i * n + ee), i >= r && ((a += (i / r) | 0), (i %= r)));
  }
  return (o(-24, -18), o(-18, -12), o(-12, -6), o(-6), t ? te(i, a) : s(i, a));
}
function a(e, t) {
  let n = s(e, t),
    r = n.hi & 2147483648;
  r && (n = te(n.lo, n.hi));
  let i = o(n.lo, n.hi);
  return r ? `-` + i : i;
}
function o(e, t) {
  if ((({ lo: e, hi: t } = ee(e, t)), t <= 2097151)) return String(r * t + e);
  let n = e & 16777215,
    i = ((e >>> 24) | (t << 8)) & 16777215,
    a = (t >> 16) & 65535,
    o = n + i * 6777216 + a * 6710656,
    s = i + a * 8147497,
    te = a * 2,
    c = 1e7;
  return (
    o >= c && ((s += Math.floor(o / c)), (o %= c)),
    s >= c && ((te += Math.floor(s / c)), (s %= c)),
    te.toString() + ne(s) + ne(o)
  );
}
function ee(e, t) {
  return { lo: e >>> 0, hi: t >>> 0 };
}
function s(e, t) {
  return { lo: e | 0, hi: t | 0 };
}
function te(e, t) {
  return ((t = ~t), e ? (e = ~e + 1) : (t += 1), s(e, t));
}
const ne = (e) => {
  let t = String(e);
  return `0000000`.slice(t.length) + t;
};
function c(e, t) {
  if (e >= 0) {
    for (; e > 127; ) (t.push((e & 127) | 128), (e >>>= 7));
    t.push(e);
  } else {
    for (let n = 0; n < 9; n++) (t.push((e & 127) | 128), (e >>= 7));
    t.push(1);
  }
}
function re() {
  let e = this.buf[this.pos++],
    t = e & 127;
  if (
    !(e & 128) ||
    ((e = this.buf[this.pos++]), (t |= (e & 127) << 7), !(e & 128)) ||
    ((e = this.buf[this.pos++]), (t |= (e & 127) << 14), !(e & 128)) ||
    ((e = this.buf[this.pos++]), (t |= (e & 127) << 21), !(e & 128))
  )
    return (this.assertBounds(), t);
  ((e = this.buf[this.pos++]), (t |= (e & 15) << 28));
  for (let t = 5; e & 128 && t < 10; t++) e = this.buf[this.pos++];
  if (e & 128) throw Error(`invalid varint`);
  return (this.assertBounds(), t >>> 0);
}
const l = ie();
function ie() {
  let e = new DataView(new ArrayBuffer(8));
  if (
    typeof BigInt == `function` &&
    typeof e.getBigInt64 == `function` &&
    typeof e.getBigUint64 == `function` &&
    typeof e.setBigInt64 == `function` &&
    typeof e.setBigUint64 == `function` &&
    (typeof process != `object` || {}.BUF_BIGINT_DISABLE !== `1`)
  ) {
    let t = BigInt(`-9223372036854775808`),
      n = BigInt(`9223372036854775807`),
      r = BigInt(`0`),
      i = BigInt(`18446744073709551615`);
    return {
      zero: BigInt(0),
      supported: !0,
      parse(e) {
        let r = typeof e == `bigint` ? e : BigInt(e);
        if (r > n || r < t) throw Error(`invalid int64: ${e}`);
        return r;
      },
      uParse(e) {
        let t = typeof e == `bigint` ? e : BigInt(e);
        if (t > i || t < r) throw Error(`invalid uint64: ${e}`);
        return t;
      },
      enc(t) {
        return (
          e.setBigInt64(0, this.parse(t), !0),
          { lo: e.getInt32(0, !0), hi: e.getInt32(4, !0) }
        );
      },
      uEnc(t) {
        return (
          e.setBigInt64(0, this.uParse(t), !0),
          { lo: e.getInt32(0, !0), hi: e.getInt32(4, !0) }
        );
      },
      dec(t, n) {
        return (
          e.setInt32(0, t, !0),
          e.setInt32(4, n, !0),
          e.getBigInt64(0, !0)
        );
      },
      uDec(t, n) {
        return (
          e.setInt32(0, t, !0),
          e.setInt32(4, n, !0),
          e.getBigUint64(0, !0)
        );
      },
    };
  }
  return {
    zero: `0`,
    supported: !1,
    parse(e) {
      return (typeof e != `string` && (e = e.toString()), ae(e), e);
    },
    uParse(e) {
      return (typeof e != `string` && (e = e.toString()), oe(e), e);
    },
    enc(e) {
      return (typeof e != `string` && (e = e.toString()), ae(e), i(e));
    },
    uEnc(e) {
      return (typeof e != `string` && (e = e.toString()), oe(e), i(e));
    },
    dec(e, t) {
      return a(e, t);
    },
    uDec(e, t) {
      return o(e, t);
    },
  };
}
function ae(e) {
  if (!/^-?[0-9]+$/.test(e)) throw Error(`invalid int64: ` + e);
}
function oe(e) {
  if (!/^[0-9]+$/.test(e)) throw Error(`invalid uint64: ` + e);
}
const se = Symbol.for(`@bufbuild/protobuf/text-encoding`);
function ce() {
  if (globalThis[se] == null) {
    let e = new globalThis.TextEncoder(),
      t = new globalThis.TextDecoder();
    globalThis[se] = {
      encodeUtf8(t) {
        return e.encode(t);
      },
      decodeUtf8(e) {
        return t.decode(e);
      },
      checkUtf8(e) {
        try {
          return !0;
        } catch {
          return !1;
        }
      },
    };
  }
  return globalThis[se];
}
var le;
(function (e) {
  ((e[(e.Varint = 0)] = `Varint`),
    (e[(e.Bit64 = 1)] = `Bit64`),
    (e[(e.LengthDelimited = 2)] = `LengthDelimited`),
    (e[(e.StartGroup = 3)] = `StartGroup`),
    (e[(e.EndGroup = 4)] = `EndGroup`),
    (e[(e.Bit32 = 5)] = `Bit32`));
})((le ||= {}));
var u = class {
    constructor(e = ce().encodeUtf8) {
      ((this.encodeUtf8 = e),
        (this.stack = []),
        (this.chunks = []),
        (this.buf = []));
    }
    finish() {
      this.buf.length &&
        (this.chunks.push(new Uint8Array(this.buf)), (this.buf = []));
      let e = 0;
      for (let t = 0; t < this.chunks.length; t++) e += this.chunks[t].length;
      let t = new Uint8Array(e),
        n = 0;
      for (let e = 0; e < this.chunks.length; e++)
        (t.set(this.chunks[e], n), (n += this.chunks[e].length));
      return ((this.chunks = []), t);
    }
    fork() {
      return (
        this.stack.push({ chunks: this.chunks, buf: this.buf }),
        (this.chunks = []),
        (this.buf = []),
        this
      );
    }
    join() {
      let e = this.finish(),
        t = this.stack.pop();
      if (!t) throw Error(`invalid state, fork stack empty`);
      return (
        (this.chunks = t.chunks),
        (this.buf = t.buf),
        this.uint32(e.byteLength),
        this.raw(e)
      );
    }
    tag(e, t) {
      return this.uint32(((e << 3) | t) >>> 0);
    }
    raw(e) {
      return (
        this.buf.length &&
          (this.chunks.push(new Uint8Array(this.buf)), (this.buf = [])),
        this.chunks.push(e),
        this
      );
    }
    uint32(e) {
      for (de(e); e > 127; ) (this.buf.push((e & 127) | 128), (e >>>= 7));
      return (this.buf.push(e), this);
    }
    int32(e) {
      return (ue(e), c(e, this.buf), this);
    }
    bool(e) {
      return (this.buf.push(+!!e), this);
    }
    bytes(e) {
      return (this.uint32(e.byteLength), this.raw(e));
    }
    string(e) {
      let t = this.encodeUtf8(e);
      return (this.uint32(t.byteLength), this.raw(t));
    }
    float(e) {
      fe(e);
      let t = new Uint8Array(4);
      return (new DataView(t.buffer).setFloat32(0, e, !0), this.raw(t));
    }
    double(e) {
      let t = new Uint8Array(8);
      return (new DataView(t.buffer).setFloat64(0, e, !0), this.raw(t));
    }
    fixed32(e) {
      de(e);
      let t = new Uint8Array(4);
      return (new DataView(t.buffer).setUint32(0, e, !0), this.raw(t));
    }
    sfixed32(e) {
      ue(e);
      let t = new Uint8Array(4);
      return (new DataView(t.buffer).setInt32(0, e, !0), this.raw(t));
    }
    sint32(e) {
      return (ue(e), (e = ((e << 1) ^ (e >> 31)) >>> 0), c(e, this.buf), this);
    }
    sfixed64(e) {
      let t = new Uint8Array(8),
        n = new DataView(t.buffer),
        r = l.enc(e);
      return (n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t));
    }
    fixed64(e) {
      let t = new Uint8Array(8),
        n = new DataView(t.buffer),
        r = l.uEnc(e);
      return (n.setInt32(0, r.lo, !0), n.setInt32(4, r.hi, !0), this.raw(t));
    }
    int64(e) {
      let t = l.enc(e);
      return (n(t.lo, t.hi, this.buf), this);
    }
    sint64(e) {
      let t = l.enc(e),
        r = t.hi >> 31;
      return (
        n((t.lo << 1) ^ r, ((t.hi << 1) | (t.lo >>> 31)) ^ r, this.buf),
        this
      );
    }
    uint64(e) {
      let t = l.uEnc(e);
      return (n(t.lo, t.hi, this.buf), this);
    }
  },
  d = class {
    constructor(e, n = ce().decodeUtf8) {
      ((this.decodeUtf8 = n),
        (this.varint64 = t),
        (this.uint32 = re),
        (this.buf = e),
        (this.len = e.length),
        (this.pos = 0),
        (this.view = new DataView(e.buffer, e.byteOffset, e.byteLength)));
    }
    tag() {
      let e = this.uint32(),
        t = e >>> 3,
        n = e & 7;
      if (t <= 0 || n < 0 || n > 5)
        throw Error(`illegal tag: field no ` + t + ` wire type ` + n);
      return [t, n];
    }
    skip(e, t) {
      let n = this.pos;
      switch (e) {
        case le.Varint:
          for (; this.buf[this.pos++] & 128; );
          break;
        case le.Bit64:
          this.pos += 4;
        case le.Bit32:
          this.pos += 4;
          break;
        case le.LengthDelimited:
          let n = this.uint32();
          this.pos += n;
          break;
        case le.StartGroup:
          for (;;) {
            let [e, n] = this.tag();
            if (n === le.EndGroup) {
              if (t !== void 0 && e !== t) throw Error(`invalid end group tag`);
              break;
            }
            this.skip(n, e);
          }
          break;
        default:
          throw Error(`cant skip wire type ` + e);
      }
      return (this.assertBounds(), this.buf.subarray(n, this.pos));
    }
    assertBounds() {
      if (this.pos > this.len) throw RangeError(`premature EOF`);
    }
    int32() {
      return this.uint32() | 0;
    }
    sint32() {
      let e = this.uint32();
      return (e >>> 1) ^ -(e & 1);
    }
    int64() {
      return l.dec(...this.varint64());
    }
    uint64() {
      return l.uDec(...this.varint64());
    }
    sint64() {
      let [e, t] = this.varint64(),
        n = -(e & 1);
      return (
        (e = ((e >>> 1) | ((t & 1) << 31)) ^ n),
        (t = (t >>> 1) ^ n),
        l.dec(e, t)
      );
    }
    bool() {
      let [e, t] = this.varint64();
      return e !== 0 || t !== 0;
    }
    fixed32() {
      return this.view.getUint32((this.pos += 4) - 4, !0);
    }
    sfixed32() {
      return this.view.getInt32((this.pos += 4) - 4, !0);
    }
    fixed64() {
      return l.uDec(this.sfixed32(), this.sfixed32());
    }
    sfixed64() {
      return l.dec(this.sfixed32(), this.sfixed32());
    }
    float() {
      return this.view.getFloat32((this.pos += 4) - 4, !0);
    }
    double() {
      return this.view.getFloat64((this.pos += 8) - 8, !0);
    }
    bytes() {
      let e = this.uint32(),
        t = this.pos;
      return (
        (this.pos += e),
        this.assertBounds(),
        this.buf.subarray(t, t + e)
      );
    }
    string() {
      return this.decodeUtf8(this.bytes());
    }
  };
function ue(e) {
  if (typeof e == `string`) e = Number(e);
  else if (typeof e != `number`) throw Error(`invalid int32: ` + typeof e);
  if (!Number.isInteger(e) || e > 2147483647 || e < -2147483648)
    throw Error(`invalid int32: ` + e);
}
function de(e) {
  if (typeof e == `string`) e = Number(e);
  else if (typeof e != `number`) throw Error(`invalid uint32: ` + typeof e);
  if (!Number.isInteger(e) || e > 4294967295 || e < 0)
    throw Error(`invalid uint32: ` + e);
}
function fe(e) {
  if (typeof e == `string`) {
    let t = e;
    if (((e = Number(e)), Number.isNaN(e) && t !== `NaN`))
      throw Error(`invalid float32: ` + t);
  } else if (typeof e != `number`) throw Error(`invalid float32: ` + typeof e);
  if (
    Number.isFinite(e) &&
    (e > 34028234663852886e22 || e < -34028234663852886e22)
  )
    throw Error(`invalid float32: ` + e);
}
let pe = (function (e) {
  return (
    (e[(e.ARTIFACT_KIND_UNSPECIFIED = 0)] = `ARTIFACT_KIND_UNSPECIFIED`),
    (e[(e.ARTIFACT_KIND_PRESENTATION = 1)] = `ARTIFACT_KIND_PRESENTATION`),
    (e[(e.ARTIFACT_KIND_WORKBOOK = 2)] = `ARTIFACT_KIND_WORKBOOK`),
    (e[(e.ARTIFACT_KIND_DOCUMENT = 3)] = `ARTIFACT_KIND_DOCUMENT`),
    (e[(e.ARTIFACT_KIND_IMAGE = 4)] = `ARTIFACT_KIND_IMAGE`),
    (e[(e.ARTIFACT_KIND_DATA = 5)] = `ARTIFACT_KIND_DATA`),
    (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
    e
  );
})({});
function me() {
  return { id: ``, kind: 0, title: void 0 };
}
const he = {
  encode(e, t = new u()) {
    return (
      e.id !== `` && t.uint32(10).string(e.id),
      e.kind !== 0 && t.uint32(16).int32(e.kind),
      e.title !== void 0 && t.uint32(26).string(e.title),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = me();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.kind = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.title = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return he.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = me();
    return (
      (t.id = e.id ?? ``),
      (t.kind = e.kind ?? 0),
      (t.title = e.title ?? void 0),
      t
    );
  },
};
function ge() {
  return {
    assetId: void 0,
    contentType: void 0,
    widthPx: void 0,
    heightPx: void 0,
  };
}
const _e = {
  encode(e, t = new u()) {
    return (
      e.assetId !== void 0 && t.uint32(10).string(e.assetId),
      e.contentType !== void 0 && t.uint32(18).string(e.contentType),
      e.widthPx !== void 0 && t.uint32(24).int32(e.widthPx),
      e.heightPx !== void 0 && t.uint32(32).int32(e.heightPx),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ge();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.assetId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.contentType = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.widthPx = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.heightPx = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return _e.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ge();
    return (
      (t.assetId = e.assetId ?? void 0),
      (t.contentType = e.contentType ?? void 0),
      (t.widthPx = e.widthPx ?? void 0),
      (t.heightPx = e.heightPx ?? void 0),
      t
    );
  },
};
function ve() {
  return {
    sheetId: void 0,
    rangeA1: void 0,
    showGridlines: void 0,
    showHeaders: void 0,
    zoom: void 0,
  };
}
const ye = {
  encode(e, t = new u()) {
    return (
      e.sheetId !== void 0 && t.uint32(10).string(e.sheetId),
      e.rangeA1 !== void 0 && t.uint32(18).string(e.rangeA1),
      e.showGridlines !== void 0 && t.uint32(24).bool(e.showGridlines),
      e.showHeaders !== void 0 && t.uint32(32).bool(e.showHeaders),
      e.zoom !== void 0 && t.uint32(41).double(e.zoom),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ve();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.sheetId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.rangeA1 = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.showGridlines = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.showHeaders = n.bool();
          continue;
        case 5:
          if (e !== 41) break;
          i.zoom = n.double();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ye.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ve();
    return (
      (t.sheetId = e.sheetId ?? void 0),
      (t.rangeA1 = e.rangeA1 ?? void 0),
      (t.showGridlines = e.showGridlines ?? void 0),
      (t.showHeaders = e.showHeaders ?? void 0),
      (t.zoom = e.zoom ?? void 0),
      t
    );
  },
};
function be() {
  return {
    artifact: void 0,
    workbook: void 0,
    visualization: void 0,
    preview: void 0,
  };
}
const xe = {
  encode(e, t = new u()) {
    return (
      e.artifact !== void 0 &&
        he.encode(e.artifact, t.uint32(10).fork()).join(),
      e.workbook !== void 0 &&
        ye.encode(e.workbook, t.uint32(82).fork()).join(),
      e.visualization !== void 0 &&
        Ce.encode(e.visualization, t.uint32(90).fork()).join(),
      e.preview !== void 0 && _e.encode(e.preview, t.uint32(162).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = be();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.artifact = he.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 82) break;
          i.workbook = ye.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.visualization = Ce.decode(n, n.uint32());
          continue;
        case 20:
          if (e !== 162) break;
          i.preview = _e.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return xe.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = be();
    return (
      (t.artifact =
        e.artifact !== void 0 && e.artifact !== null
          ? he.fromPartial(e.artifact)
          : void 0),
      (t.workbook =
        e.workbook !== void 0 && e.workbook !== null
          ? ye.fromPartial(e.workbook)
          : void 0),
      (t.visualization =
        e.visualization !== void 0 && e.visualization !== null
          ? Ce.fromPartial(e.visualization)
          : void 0),
      (t.preview =
        e.preview !== void 0 && e.preview !== null
          ? _e.fromPartial(e.preview)
          : void 0),
      t
    );
  },
};
function Se() {
  return { stateJson: ``, heightInitialized: !1 };
}
const Ce = {
  encode(e, t = new u()) {
    return (
      e.stateJson !== `` && t.uint32(10).string(e.stateJson),
      e.heightInitialized !== !1 && t.uint32(16).bool(e.heightInitialized),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Se();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.stateJson = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.heightInitialized = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ce.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Se();
    return (
      (t.stateJson = e.stateJson ?? ``),
      (t.heightInitialized = e.heightInitialized ?? !1),
      t
    );
  },
};
let we = (function (e) {
    return (
      (e[(e.COLOR_TYPE_UNSPECIFIED = 0)] = `COLOR_TYPE_UNSPECIFIED`),
      (e[(e.COLOR_TYPE_RGB = 1)] = `COLOR_TYPE_RGB`),
      (e[(e.COLOR_TYPE_SCHEME = 2)] = `COLOR_TYPE_SCHEME`),
      (e[(e.COLOR_TYPE_SYSTEM = 3)] = `COLOR_TYPE_SYSTEM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Te = (function (e) {
    return (
      (e[(e.FILL_TYPE_UNSPECIFIED = 0)] = `FILL_TYPE_UNSPECIFIED`),
      (e[(e.FILL_TYPE_SOLID = 1)] = `FILL_TYPE_SOLID`),
      (e[(e.FILL_TYPE_GRADIENT = 2)] = `FILL_TYPE_GRADIENT`),
      (e[(e.FILL_TYPE_PATTERN = 3)] = `FILL_TYPE_PATTERN`),
      (e[(e.FILL_TYPE_PICTURE = 4)] = `FILL_TYPE_PICTURE`),
      (e[(e.FILL_TYPE_VIDEO = 5)] = `FILL_TYPE_VIDEO`),
      (e[(e.FILL_TYPE_GROUP = 6)] = `FILL_TYPE_GROUP`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ee = (function (e) {
    return (
      (e[(e.PICTURE_EFFECT_TYPE_UNSPECIFIED = 0)] =
        `PICTURE_EFFECT_TYPE_UNSPECIFIED`),
      (e[(e.PICTURE_EFFECT_TYPE_ALPHA_MOD_FIX = 1)] =
        `PICTURE_EFFECT_TYPE_ALPHA_MOD_FIX`),
      (e[(e.PICTURE_EFFECT_TYPE_LUMINANCE = 2)] =
        `PICTURE_EFFECT_TYPE_LUMINANCE`),
      (e[(e.PICTURE_EFFECT_TYPE_GRAYSCALE = 3)] =
        `PICTURE_EFFECT_TYPE_GRAYSCALE`),
      (e[(e.PICTURE_EFFECT_TYPE_DUOTONE = 4)] = `PICTURE_EFFECT_TYPE_DUOTONE`),
      (e[(e.PICTURE_EFFECT_TYPE_BI_LEVEL = 5)] =
        `PICTURE_EFFECT_TYPE_BI_LEVEL`),
      (e[(e.PICTURE_EFFECT_TYPE_COLOR_CHANGE = 6)] =
        `PICTURE_EFFECT_TYPE_COLOR_CHANGE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  De = (function (e) {
    return (
      (e[(e.ALIGNMENT_TYPE_UNSPECIFIED = 0)] = `ALIGNMENT_TYPE_UNSPECIFIED`),
      (e[(e.ALIGNMENT_TYPE_LEFT = 1)] = `ALIGNMENT_TYPE_LEFT`),
      (e[(e.ALIGNMENT_TYPE_CENTER = 2)] = `ALIGNMENT_TYPE_CENTER`),
      (e[(e.ALIGNMENT_TYPE_RIGHT = 3)] = `ALIGNMENT_TYPE_RIGHT`),
      (e[(e.ALIGNMENT_TYPE_JUSTIFIED = 4)] = `ALIGNMENT_TYPE_JUSTIFIED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Oe = (function (e) {
    return (
      (e[(e.ANCHOR_TYPE_UNSPECIFIED = 0)] = `ANCHOR_TYPE_UNSPECIFIED`),
      (e[(e.ANCHOR_TYPE_TOP = 1)] = `ANCHOR_TYPE_TOP`),
      (e[(e.ANCHOR_TYPE_MIDDLE = 2)] = `ANCHOR_TYPE_MIDDLE`),
      (e[(e.ANCHOR_TYPE_BOTTOM = 3)] = `ANCHOR_TYPE_BOTTOM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ke = (function (e) {
    return (
      (e[(e.VERTICAL_TYPE_UNSPECIFIED = 0)] = `VERTICAL_TYPE_UNSPECIFIED`),
      (e[(e.VERTICAL_TYPE_HORIZONTAL = 1)] = `VERTICAL_TYPE_HORIZONTAL`),
      (e[(e.VERTICAL_TYPE_VERTICAL = 2)] = `VERTICAL_TYPE_VERTICAL`),
      (e[(e.VERTICAL_TYPE_VERTICAL_270 = 3)] = `VERTICAL_TYPE_VERTICAL_270`),
      (e[(e.VERTICAL_TYPE_WORD_ART_VERTICAL = 4)] =
        `VERTICAL_TYPE_WORD_ART_VERTICAL`),
      (e[(e.VERTICAL_TYPE_EA_VERTICAL = 5)] = `VERTICAL_TYPE_EA_VERTICAL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ae = (function (e) {
    return (
      (e[(e.TEXT_WRAPPING_TYPE_UNSPECIFIED = 0)] =
        `TEXT_WRAPPING_TYPE_UNSPECIFIED`),
      (e[(e.TEXT_WRAPPING_TYPE_NONE = 1)] = `TEXT_WRAPPING_TYPE_NONE`),
      (e[(e.TEXT_WRAPPING_TYPE_SQUARE = 2)] = `TEXT_WRAPPING_TYPE_SQUARE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  je = (function (e) {
    return (
      (e[(e.TEXT_CAPITALIZATION_UNSPECIFIED = 0)] =
        `TEXT_CAPITALIZATION_UNSPECIFIED`),
      (e[(e.TEXT_CAPITALIZATION_NONE = 1)] = `TEXT_CAPITALIZATION_NONE`),
      (e[(e.TEXT_CAPITALIZATION_SMALL = 2)] = `TEXT_CAPITALIZATION_SMALL`),
      (e[(e.TEXT_CAPITALIZATION_ALL = 3)] = `TEXT_CAPITALIZATION_ALL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Me = (function (e) {
    return (
      (e[(e.RECTANGLE_ALIGNMENT_UNSPECIFIED = 0)] =
        `RECTANGLE_ALIGNMENT_UNSPECIFIED`),
      (e[(e.RECTANGLE_ALIGNMENT_TOP_LEFT = 1)] =
        `RECTANGLE_ALIGNMENT_TOP_LEFT`),
      (e[(e.RECTANGLE_ALIGNMENT_TOP = 2)] = `RECTANGLE_ALIGNMENT_TOP`),
      (e[(e.RECTANGLE_ALIGNMENT_TOP_RIGHT = 3)] =
        `RECTANGLE_ALIGNMENT_TOP_RIGHT`),
      (e[(e.RECTANGLE_ALIGNMENT_LEFT = 4)] = `RECTANGLE_ALIGNMENT_LEFT`),
      (e[(e.RECTANGLE_ALIGNMENT_CENTER = 5)] = `RECTANGLE_ALIGNMENT_CENTER`),
      (e[(e.RECTANGLE_ALIGNMENT_RIGHT = 6)] = `RECTANGLE_ALIGNMENT_RIGHT`),
      (e[(e.RECTANGLE_ALIGNMENT_BOTTOM_LEFT = 7)] =
        `RECTANGLE_ALIGNMENT_BOTTOM_LEFT`),
      (e[(e.RECTANGLE_ALIGNMENT_BOTTOM = 8)] = `RECTANGLE_ALIGNMENT_BOTTOM`),
      (e[(e.RECTANGLE_ALIGNMENT_BOTTOM_RIGHT = 9)] =
        `RECTANGLE_ALIGNMENT_BOTTOM_RIGHT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ne = (function (e) {
    return (
      (e[(e.TAB_STOP_ALIGNMENT_UNSPECIFIED = 0)] =
        `TAB_STOP_ALIGNMENT_UNSPECIFIED`),
      (e[(e.TAB_STOP_ALIGNMENT_LEFT = 1)] = `TAB_STOP_ALIGNMENT_LEFT`),
      (e[(e.TAB_STOP_ALIGNMENT_CENTER = 2)] = `TAB_STOP_ALIGNMENT_CENTER`),
      (e[(e.TAB_STOP_ALIGNMENT_RIGHT = 3)] = `TAB_STOP_ALIGNMENT_RIGHT`),
      (e[(e.TAB_STOP_ALIGNMENT_DECIMAL = 4)] = `TAB_STOP_ALIGNMENT_DECIMAL`),
      (e[(e.TAB_STOP_ALIGNMENT_BAR = 5)] = `TAB_STOP_ALIGNMENT_BAR`),
      (e[(e.TAB_STOP_ALIGNMENT_CLEAR = 6)] = `TAB_STOP_ALIGNMENT_CLEAR`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Pe = (function (e) {
    return (
      (e[(e.REVIEW_MARK_TYPE_UNSPECIFIED = 0)] =
        `REVIEW_MARK_TYPE_UNSPECIFIED`),
      (e[(e.REVIEW_MARK_TYPE_INSERTION = 1)] = `REVIEW_MARK_TYPE_INSERTION`),
      (e[(e.REVIEW_MARK_TYPE_DELETION = 2)] = `REVIEW_MARK_TYPE_DELETION`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Fe = (function (e) {
    return (
      (e[(e.GRADIENT_KIND_UNSPECIFIED = 0)] = `GRADIENT_KIND_UNSPECIFIED`),
      (e[(e.GRADIENT_KIND_LINEAR = 1)] = `GRADIENT_KIND_LINEAR`),
      (e[(e.GRADIENT_KIND_PATH = 2)] = `GRADIENT_KIND_PATH`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ie = (function (e) {
    return (
      (e[(e.GRADIENT_PATH_TYPE_UNSPECIFIED = 0)] =
        `GRADIENT_PATH_TYPE_UNSPECIFIED`),
      (e[(e.GRADIENT_PATH_TYPE_SHAPE = 1)] = `GRADIENT_PATH_TYPE_SHAPE`),
      (e[(e.GRADIENT_PATH_TYPE_RECT = 2)] = `GRADIENT_PATH_TYPE_RECT`),
      (e[(e.GRADIENT_PATH_TYPE_CIRCLE = 3)] = `GRADIENT_PATH_TYPE_CIRCLE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Le = (function (e) {
    return (
      (e[(e.TILE_FLIP_MODE_UNSPECIFIED = 0)] = `TILE_FLIP_MODE_UNSPECIFIED`),
      (e[(e.TILE_FLIP_MODE_NONE = 1)] = `TILE_FLIP_MODE_NONE`),
      (e[(e.TILE_FLIP_MODE_X = 2)] = `TILE_FLIP_MODE_X`),
      (e[(e.TILE_FLIP_MODE_Y = 3)] = `TILE_FLIP_MODE_Y`),
      (e[(e.TILE_FLIP_MODE_XY = 4)] = `TILE_FLIP_MODE_XY`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Re = (function (e) {
    return (
      (e[(e.CONTENT_REFERENCE_TYPE_UNSPECIFIED = 0)] =
        `CONTENT_REFERENCE_TYPE_UNSPECIFIED`),
      (e[(e.CONTENT_REFERENCE_TYPE_INTERNAL = 1)] =
        `CONTENT_REFERENCE_TYPE_INTERNAL`),
      (e[(e.CONTENT_REFERENCE_TYPE_EXTERNAL = 2)] =
        `CONTENT_REFERENCE_TYPE_EXTERNAL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ze = (function (e) {
    return (
      (e[(e.THREAD_STATUS_UNSPECIFIED = 0)] = `THREAD_STATUS_UNSPECIFIED`),
      (e[(e.THREAD_STATUS_ACTIVE = 1)] = `THREAD_STATUS_ACTIVE`),
      (e[(e.THREAD_STATUS_RESOLVED = 2)] = `THREAD_STATUS_RESOLVED`),
      (e[(e.THREAD_STATUS_CLOSED = 3)] = `THREAD_STATUS_CLOSED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Be = (function (e) {
    return (
      (e[(e.PATTERN_TYPE_UNSPECIFIED = 0)] = `PATTERN_TYPE_UNSPECIFIED`),
      (e[(e.PATTERN_TYPE_NONE = 1)] = `PATTERN_TYPE_NONE`),
      (e[(e.PATTERN_TYPE_SOLID = 2)] = `PATTERN_TYPE_SOLID`),
      (e[(e.PATTERN_TYPE_MEDIUM_GRAY = 3)] = `PATTERN_TYPE_MEDIUM_GRAY`),
      (e[(e.PATTERN_TYPE_DARK_GRAY = 4)] = `PATTERN_TYPE_DARK_GRAY`),
      (e[(e.PATTERN_TYPE_LIGHT_GRAY = 5)] = `PATTERN_TYPE_LIGHT_GRAY`),
      (e[(e.PATTERN_TYPE_DARK_HORIZONTAL = 6)] =
        `PATTERN_TYPE_DARK_HORIZONTAL`),
      (e[(e.PATTERN_TYPE_DARK_VERTICAL = 7)] = `PATTERN_TYPE_DARK_VERTICAL`),
      (e[(e.PATTERN_TYPE_DARK_DOWN = 8)] = `PATTERN_TYPE_DARK_DOWN`),
      (e[(e.PATTERN_TYPE_DARK_UP = 9)] = `PATTERN_TYPE_DARK_UP`),
      (e[(e.PATTERN_TYPE_DARK_GRID = 10)] = `PATTERN_TYPE_DARK_GRID`),
      (e[(e.PATTERN_TYPE_DARK_TRELLIS = 11)] = `PATTERN_TYPE_DARK_TRELLIS`),
      (e[(e.PATTERN_TYPE_LIGHT_HORIZONTAL = 12)] =
        `PATTERN_TYPE_LIGHT_HORIZONTAL`),
      (e[(e.PATTERN_TYPE_LIGHT_VERTICAL = 13)] = `PATTERN_TYPE_LIGHT_VERTICAL`),
      (e[(e.PATTERN_TYPE_LIGHT_DOWN = 14)] = `PATTERN_TYPE_LIGHT_DOWN`),
      (e[(e.PATTERN_TYPE_LIGHT_UP = 15)] = `PATTERN_TYPE_LIGHT_UP`),
      (e[(e.PATTERN_TYPE_LIGHT_GRID = 16)] = `PATTERN_TYPE_LIGHT_GRID`),
      (e[(e.PATTERN_TYPE_LIGHT_TRELLIS = 17)] = `PATTERN_TYPE_LIGHT_TRELLIS`),
      (e[(e.PATTERN_TYPE_GRAY125 = 18)] = `PATTERN_TYPE_GRAY125`),
      (e[(e.PATTERN_TYPE_GRAY0625 = 19)] = `PATTERN_TYPE_GRAY0625`),
      (e[(e.PATTERN_TYPE_PERCENT_5 = 20)] = `PATTERN_TYPE_PERCENT_5`),
      (e[(e.PATTERN_TYPE_PERCENT_10 = 21)] = `PATTERN_TYPE_PERCENT_10`),
      (e[(e.PATTERN_TYPE_PERCENT_20 = 22)] = `PATTERN_TYPE_PERCENT_20`),
      (e[(e.PATTERN_TYPE_PERCENT_25 = 23)] = `PATTERN_TYPE_PERCENT_25`),
      (e[(e.PATTERN_TYPE_PERCENT_30 = 24)] = `PATTERN_TYPE_PERCENT_30`),
      (e[(e.PATTERN_TYPE_PERCENT_40 = 25)] = `PATTERN_TYPE_PERCENT_40`),
      (e[(e.PATTERN_TYPE_PERCENT_50 = 26)] = `PATTERN_TYPE_PERCENT_50`),
      (e[(e.PATTERN_TYPE_PERCENT_60 = 27)] = `PATTERN_TYPE_PERCENT_60`),
      (e[(e.PATTERN_TYPE_PERCENT_70 = 28)] = `PATTERN_TYPE_PERCENT_70`),
      (e[(e.PATTERN_TYPE_PERCENT_75 = 29)] = `PATTERN_TYPE_PERCENT_75`),
      (e[(e.PATTERN_TYPE_PERCENT_80 = 30)] = `PATTERN_TYPE_PERCENT_80`),
      (e[(e.PATTERN_TYPE_PERCENT_90 = 31)] = `PATTERN_TYPE_PERCENT_90`),
      (e[(e.PATTERN_TYPE_HORIZONTAL = 32)] = `PATTERN_TYPE_HORIZONTAL`),
      (e[(e.PATTERN_TYPE_VERTICAL = 33)] = `PATTERN_TYPE_VERTICAL`),
      (e[(e.PATTERN_TYPE_NARROW_HORIZONTAL = 34)] =
        `PATTERN_TYPE_NARROW_HORIZONTAL`),
      (e[(e.PATTERN_TYPE_NARROW_VERTICAL = 35)] =
        `PATTERN_TYPE_NARROW_VERTICAL`),
      (e[(e.PATTERN_TYPE_DASHED_HORIZONTAL = 36)] =
        `PATTERN_TYPE_DASHED_HORIZONTAL`),
      (e[(e.PATTERN_TYPE_DASHED_VERTICAL = 37)] =
        `PATTERN_TYPE_DASHED_VERTICAL`),
      (e[(e.PATTERN_TYPE_CROSS = 38)] = `PATTERN_TYPE_CROSS`),
      (e[(e.PATTERN_TYPE_LARGE_GRID = 39)] = `PATTERN_TYPE_LARGE_GRID`),
      (e[(e.PATTERN_TYPE_SMALL_GRID = 40)] = `PATTERN_TYPE_SMALL_GRID`),
      (e[(e.PATTERN_TYPE_DOT_GRID = 41)] = `PATTERN_TYPE_DOT_GRID`),
      (e[(e.PATTERN_TYPE_DOWNWARD_DIAGONAL = 42)] =
        `PATTERN_TYPE_DOWNWARD_DIAGONAL`),
      (e[(e.PATTERN_TYPE_UPWARD_DIAGONAL = 43)] =
        `PATTERN_TYPE_UPWARD_DIAGONAL`),
      (e[(e.PATTERN_TYPE_WIDE_DOWNWARD_DIAGONAL = 44)] =
        `PATTERN_TYPE_WIDE_DOWNWARD_DIAGONAL`),
      (e[(e.PATTERN_TYPE_WIDE_UPWARD_DIAGONAL = 45)] =
        `PATTERN_TYPE_WIDE_UPWARD_DIAGONAL`),
      (e[(e.PATTERN_TYPE_DASHED_DOWNWARD_DIAGONAL = 46)] =
        `PATTERN_TYPE_DASHED_DOWNWARD_DIAGONAL`),
      (e[(e.PATTERN_TYPE_DASHED_UPWARD_DIAGONAL = 47)] =
        `PATTERN_TYPE_DASHED_UPWARD_DIAGONAL`),
      (e[(e.PATTERN_TYPE_DIAGONAL_CROSS = 48)] = `PATTERN_TYPE_DIAGONAL_CROSS`),
      (e[(e.PATTERN_TYPE_SMALL_CHECK = 49)] = `PATTERN_TYPE_SMALL_CHECK`),
      (e[(e.PATTERN_TYPE_LARGE_CHECK = 50)] = `PATTERN_TYPE_LARGE_CHECK`),
      (e[(e.PATTERN_TYPE_SMALL_CONFETTI = 51)] = `PATTERN_TYPE_SMALL_CONFETTI`),
      (e[(e.PATTERN_TYPE_LARGE_CONFETTI = 52)] = `PATTERN_TYPE_LARGE_CONFETTI`),
      (e[(e.PATTERN_TYPE_HORIZONTAL_BRICK = 53)] =
        `PATTERN_TYPE_HORIZONTAL_BRICK`),
      (e[(e.PATTERN_TYPE_DIAGONAL_BRICK = 54)] = `PATTERN_TYPE_DIAGONAL_BRICK`),
      (e[(e.PATTERN_TYPE_SOLID_DIAMOND = 55)] = `PATTERN_TYPE_SOLID_DIAMOND`),
      (e[(e.PATTERN_TYPE_OPEN_DIAMOND = 56)] = `PATTERN_TYPE_OPEN_DIAMOND`),
      (e[(e.PATTERN_TYPE_DOTTED_DIAMOND = 57)] = `PATTERN_TYPE_DOTTED_DIAMOND`),
      (e[(e.PATTERN_TYPE_PLAID = 58)] = `PATTERN_TYPE_PLAID`),
      (e[(e.PATTERN_TYPE_SPHERE = 59)] = `PATTERN_TYPE_SPHERE`),
      (e[(e.PATTERN_TYPE_WEAVE = 60)] = `PATTERN_TYPE_WEAVE`),
      (e[(e.PATTERN_TYPE_DIVOT = 61)] = `PATTERN_TYPE_DIVOT`),
      (e[(e.PATTERN_TYPE_SHINGLE = 62)] = `PATTERN_TYPE_SHINGLE`),
      (e[(e.PATTERN_TYPE_WAVE = 63)] = `PATTERN_TYPE_WAVE`),
      (e[(e.PATTERN_TYPE_TRELLIS = 64)] = `PATTERN_TYPE_TRELLIS`),
      (e[(e.PATTERN_TYPE_ZIG_ZAG = 65)] = `PATTERN_TYPE_ZIG_ZAG`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ve = (function (e) {
    return (
      (e[(e.LINE_STYLE_UNSPECIFIED = 0)] = `LINE_STYLE_UNSPECIFIED`),
      (e[(e.LINE_STYLE_SOLID = 1)] = `LINE_STYLE_SOLID`),
      (e[(e.LINE_STYLE_DASHED = 2)] = `LINE_STYLE_DASHED`),
      (e[(e.LINE_STYLE_DOTTED = 3)] = `LINE_STYLE_DOTTED`),
      (e[(e.LINE_STYLE_DASH_DOT = 4)] = `LINE_STYLE_DASH_DOT`),
      (e[(e.LINE_STYLE_DASH_DOT_DOT = 5)] = `LINE_STYLE_DASH_DOT_DOT`),
      (e[(e.LINE_STYLE_LARGE_DASH = 6)] = `LINE_STYLE_LARGE_DASH`),
      (e[(e.LINE_STYLE_SYSTEM_DASH = 7)] = `LINE_STYLE_SYSTEM_DASH`),
      (e[(e.LINE_STYLE_SYSTEM_DOT = 8)] = `LINE_STYLE_SYSTEM_DOT`),
      (e[(e.LINE_STYLE_LARGE_DASH_DOT = 9)] = `LINE_STYLE_LARGE_DASH_DOT`),
      (e[(e.LINE_STYLE_SYSTEM_DASH_DOT = 10)] = `LINE_STYLE_SYSTEM_DASH_DOT`),
      (e[(e.LINE_STYLE_LARGE_DASH_DOT_DOT = 11)] =
        `LINE_STYLE_LARGE_DASH_DOT_DOT`),
      (e[(e.LINE_STYLE_SYSTEM_DASH_DOT_DOT = 12)] =
        `LINE_STYLE_SYSTEM_DASH_DOT_DOT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  He = (function (e) {
    return (
      (e[(e.COMPOUND_STYLE_UNSPECIFIED = 0)] = `COMPOUND_STYLE_UNSPECIFIED`),
      (e[(e.COMPOUND_STYLE_SINGLE = 1)] = `COMPOUND_STYLE_SINGLE`),
      (e[(e.COMPOUND_STYLE_DOUBLE = 2)] = `COMPOUND_STYLE_DOUBLE`),
      (e[(e.COMPOUND_STYLE_THICK_THIN = 3)] = `COMPOUND_STYLE_THICK_THIN`),
      (e[(e.COMPOUND_STYLE_THIN_THICK = 4)] = `COMPOUND_STYLE_THIN_THICK`),
      (e[(e.COMPOUND_STYLE_TRIPLE = 5)] = `COMPOUND_STYLE_TRIPLE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ue = (function (e) {
    return (
      (e[(e.LINE_CAP_UNSPECIFIED = 0)] = `LINE_CAP_UNSPECIFIED`),
      (e[(e.LINE_CAP_FLAT = 1)] = `LINE_CAP_FLAT`),
      (e[(e.LINE_CAP_ROUND = 2)] = `LINE_CAP_ROUND`),
      (e[(e.LINE_CAP_SQUARE = 3)] = `LINE_CAP_SQUARE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  We = (function (e) {
    return (
      (e[(e.LINE_JOIN_UNSPECIFIED = 0)] = `LINE_JOIN_UNSPECIFIED`),
      (e[(e.LINE_JOIN_ROUND = 1)] = `LINE_JOIN_ROUND`),
      (e[(e.LINE_JOIN_BEVEL = 2)] = `LINE_JOIN_BEVEL`),
      (e[(e.LINE_JOIN_MITER = 3)] = `LINE_JOIN_MITER`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ge = (function (e) {
    return (
      (e[(e.LINE_SKETCH_TYPE_UNSPECIFIED = 0)] =
        `LINE_SKETCH_TYPE_UNSPECIFIED`),
      (e[(e.LINE_SKETCH_TYPE_NONE = 1)] = `LINE_SKETCH_TYPE_NONE`),
      (e[(e.LINE_SKETCH_TYPE_CURVED = 2)] = `LINE_SKETCH_TYPE_CURVED`),
      (e[(e.LINE_SKETCH_TYPE_FREEHAND = 3)] = `LINE_SKETCH_TYPE_FREEHAND`),
      (e[(e.LINE_SKETCH_TYPE_SCRIBBLE = 4)] = `LINE_SKETCH_TYPE_SCRIBBLE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({});
function Ke() {
  return {
    xEmu: void 0,
    yEmu: void 0,
    widthEmu: void 0,
    heightEmu: void 0,
    rotation: void 0,
    horizontalFlip: void 0,
    verticalFlip: void 0,
  };
}
const f = {
  encode(e, t = new u()) {
    return (
      e.xEmu !== void 0 && t.uint32(8).int64(e.xEmu),
      e.yEmu !== void 0 && t.uint32(16).int64(e.yEmu),
      e.widthEmu !== void 0 && t.uint32(24).int64(e.widthEmu),
      e.heightEmu !== void 0 && t.uint32(32).int64(e.heightEmu),
      e.rotation !== void 0 && t.uint32(40).int32(e.rotation),
      e.horizontalFlip !== void 0 && t.uint32(48).bool(e.horizontalFlip),
      e.verticalFlip !== void 0 && t.uint32(56).bool(e.verticalFlip),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ke();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.xEmu = C(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.yEmu = C(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.widthEmu = C(n.int64());
          continue;
        case 4:
          if (e !== 32) break;
          i.heightEmu = C(n.int64());
          continue;
        case 5:
          if (e !== 40) break;
          i.rotation = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.horizontalFlip = n.bool();
          continue;
        case 7:
          if (e !== 56) break;
          i.verticalFlip = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return f.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ke();
    return (
      (t.xEmu = e.xEmu ?? void 0),
      (t.yEmu = e.yEmu ?? void 0),
      (t.widthEmu = e.widthEmu ?? void 0),
      (t.heightEmu = e.heightEmu ?? void 0),
      (t.rotation = e.rotation ?? void 0),
      (t.horizontalFlip = e.horizontalFlip ?? void 0),
      (t.verticalFlip = e.verticalFlip ?? void 0),
      t
    );
  },
};
function qe() {
  return {
    tint: void 0,
    shade: void 0,
    lumMod: void 0,
    lumOff: void 0,
    satMod: void 0,
    alpha: void 0,
  };
}
const p = {
  encode(e, t = new u()) {
    return (
      e.tint !== void 0 && t.uint32(8).int32(e.tint),
      e.shade !== void 0 && t.uint32(16).int32(e.shade),
      e.lumMod !== void 0 && t.uint32(24).int32(e.lumMod),
      e.lumOff !== void 0 && t.uint32(32).int32(e.lumOff),
      e.satMod !== void 0 && t.uint32(40).int32(e.satMod),
      e.alpha !== void 0 && t.uint32(48).int32(e.alpha),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = qe();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.tint = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.shade = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.lumMod = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.lumOff = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.satMod = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.alpha = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return p.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = qe();
    return (
      (t.tint = e.tint ?? void 0),
      (t.shade = e.shade ?? void 0),
      (t.lumMod = e.lumMod ?? void 0),
      (t.lumOff = e.lumOff ?? void 0),
      (t.satMod = e.satMod ?? void 0),
      (t.alpha = e.alpha ?? void 0),
      t
    );
  },
};
function Je() {
  return { type: 0, value: ``, transform: void 0, lastColor: void 0 };
}
const m = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.value !== `` && t.uint32(18).string(e.value),
      e.transform !== void 0 &&
        p.encode(e.transform, t.uint32(26).fork()).join(),
      e.lastColor !== void 0 && t.uint32(34).string(e.lastColor),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Je();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.value = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.transform = p.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.lastColor = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return m.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Je();
    return (
      (t.type = e.type ?? 0),
      (t.value = e.value ?? ``),
      (t.transform =
        e.transform !== void 0 && e.transform !== null
          ? p.fromPartial(e.transform)
          : void 0),
      (t.lastColor = e.lastColor ?? void 0),
      t
    );
  },
};
function Ye() {
  return { script: ``, typeface: `` };
}
const Xe = {
  encode(e, t = new u()) {
    return (
      e.script !== `` && t.uint32(10).string(e.script),
      e.typeface !== `` && t.uint32(18).string(e.typeface),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ye();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.script = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.typeface = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Xe.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ye();
    return ((t.script = e.script ?? ``), (t.typeface = e.typeface ?? ``), t);
  },
};
function Ze() {
  return {
    latinTypeface: void 0,
    eastAsianTypeface: void 0,
    complexScriptTypeface: void 0,
    supplementalFonts: [],
  };
}
const Qe = {
  encode(e, t = new u()) {
    (e.latinTypeface !== void 0 && t.uint32(10).string(e.latinTypeface),
      e.eastAsianTypeface !== void 0 &&
        t.uint32(18).string(e.eastAsianTypeface),
      e.complexScriptTypeface !== void 0 &&
        t.uint32(26).string(e.complexScriptTypeface));
    for (let n of e.supplementalFonts) Xe.encode(n, t.uint32(34).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ze();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.latinTypeface = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.eastAsianTypeface = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.complexScriptTypeface = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.supplementalFonts.push(Xe.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Qe.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ze();
    return (
      (t.latinTypeface = e.latinTypeface ?? void 0),
      (t.eastAsianTypeface = e.eastAsianTypeface ?? void 0),
      (t.complexScriptTypeface = e.complexScriptTypeface ?? void 0),
      (t.supplementalFonts =
        e.supplementalFonts?.map((e) => Xe.fromPartial(e)) || []),
      t
    );
  },
};
function $e() {
  return { name: void 0, majorFont: void 0, minorFont: void 0 };
}
const et = {
  encode(e, t = new u()) {
    return (
      e.name !== void 0 && t.uint32(10).string(e.name),
      e.majorFont !== void 0 &&
        Qe.encode(e.majorFont, t.uint32(18).fork()).join(),
      e.minorFont !== void 0 &&
        Qe.encode(e.minorFont, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = $e();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.majorFont = Qe.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.minorFont = Qe.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return et.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = $e();
    return (
      (t.name = e.name ?? void 0),
      (t.majorFont =
        e.majorFont !== void 0 && e.majorFont !== null
          ? Qe.fromPartial(e.majorFont)
          : void 0),
      (t.minorFont =
        e.minorFont !== void 0 && e.minorFont !== null
          ? Qe.fromPartial(e.minorFont)
          : void 0),
      t
    );
  },
};
function tt() {
  return { ref: void 0, fill: void 0 };
}
const h = {
  encode(e, t = new u()) {
    return (
      e.ref !== void 0 && rt.encode(e.ref, t.uint32(18).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = tt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 2:
          if (e !== 18) break;
          i.ref = rt.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.fill = g.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return h.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = tt();
    return (
      (t.ref =
        e.ref !== void 0 && e.ref !== null ? rt.fromPartial(e.ref) : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      t
    );
  },
};
function nt() {
  return { index: 0, schemeColor: `` };
}
const rt = {
  encode(e, t = new u()) {
    return (
      e.index !== 0 && t.uint32(8).int32(e.index),
      e.schemeColor !== `` && t.uint32(18).string(e.schemeColor),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = nt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.index = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.schemeColor = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return rt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = nt();
    return ((t.index = e.index ?? 0), (t.schemeColor = e.schemeColor ?? ``), t);
  },
};
function it() {
  return {
    id: void 0,
    type: 0,
    color: void 0,
    gradientStops: [],
    relId: void 0,
    gradientKind: void 0,
    angleDeg: void 0,
    isScaled: void 0,
    pathType: void 0,
    fillRect: void 0,
    gradientFlip: void 0,
    tileRect: void 0,
    imageReference: void 0,
    alphaModFix: void 0,
    lum: void 0,
    srcRect: void 0,
    stretchFillRect: void 0,
    tile: void 0,
    duotone: void 0,
    pattern: void 0,
    grayscale: void 0,
    rotateWithShape: void 0,
    pictureEffects: [],
  };
}
const g = {
  encode(e, t = new u()) {
    (e.id !== void 0 && t.uint32(82).string(e.id),
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.color !== void 0 && m.encode(e.color, t.uint32(18).fork()).join());
    for (let n of e.gradientStops) yt.encode(n, t.uint32(26).fork()).join();
    (e.relId !== void 0 && t.uint32(34).string(e.relId),
      e.gradientKind !== void 0 && t.uint32(40).int32(e.gradientKind),
      e.angleDeg !== void 0 && t.uint32(49).double(e.angleDeg),
      e.isScaled !== void 0 && t.uint32(56).bool(e.isScaled),
      e.pathType !== void 0 && t.uint32(64).int32(e.pathType),
      e.fillRect !== void 0 && S.encode(e.fillRect, t.uint32(74).fork()).join(),
      e.gradientFlip !== void 0 && t.uint32(176).int32(e.gradientFlip),
      e.tileRect !== void 0 &&
        S.encode(e.tileRect, t.uint32(186).fork()).join(),
      e.imageReference !== void 0 &&
        _.encode(e.imageReference, t.uint32(90).fork()).join(),
      e.alphaModFix !== void 0 && t.uint32(96).int32(e.alphaModFix),
      e.lum !== void 0 && t.uint32(104).bool(e.lum),
      e.srcRect !== void 0 && S.encode(e.srcRect, t.uint32(114).fork()).join(),
      e.stretchFillRect !== void 0 &&
        S.encode(e.stretchFillRect, t.uint32(122).fork()).join(),
      e.tile !== void 0 && ot.encode(e.tile, t.uint32(146).fork()).join(),
      e.duotone !== void 0 && dt.encode(e.duotone, t.uint32(130).fork()).join(),
      e.pattern !== void 0 && ct.encode(e.pattern, t.uint32(138).fork()).join(),
      e.grayscale !== void 0 && t.uint32(152).bool(e.grayscale),
      e.rotateWithShape !== void 0 && t.uint32(160).bool(e.rotateWithShape));
    for (let n of e.pictureEffects) _t.encode(n, t.uint32(170).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = it();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 10:
          if (e !== 82) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.gradientStops.push(yt.decode(n, n.uint32()));
          continue;
        case 4:
          if (e !== 34) break;
          i.relId = n.string();
          continue;
        case 5:
          if (e !== 40) break;
          i.gradientKind = n.int32();
          continue;
        case 6:
          if (e !== 49) break;
          i.angleDeg = n.double();
          continue;
        case 7:
          if (e !== 56) break;
          i.isScaled = n.bool();
          continue;
        case 8:
          if (e !== 64) break;
          i.pathType = n.int32();
          continue;
        case 9:
          if (e !== 74) break;
          i.fillRect = S.decode(n, n.uint32());
          continue;
        case 22:
          if (e !== 176) break;
          i.gradientFlip = n.int32();
          continue;
        case 23:
          if (e !== 186) break;
          i.tileRect = S.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.imageReference = _.decode(n, n.uint32());
          continue;
        case 12:
          if (e !== 96) break;
          i.alphaModFix = n.int32();
          continue;
        case 13:
          if (e !== 104) break;
          i.lum = n.bool();
          continue;
        case 14:
          if (e !== 114) break;
          i.srcRect = S.decode(n, n.uint32());
          continue;
        case 15:
          if (e !== 122) break;
          i.stretchFillRect = S.decode(n, n.uint32());
          continue;
        case 18:
          if (e !== 146) break;
          i.tile = ot.decode(n, n.uint32());
          continue;
        case 16:
          if (e !== 130) break;
          i.duotone = dt.decode(n, n.uint32());
          continue;
        case 17:
          if (e !== 138) break;
          i.pattern = ct.decode(n, n.uint32());
          continue;
        case 19:
          if (e !== 152) break;
          i.grayscale = n.bool();
          continue;
        case 20:
          if (e !== 160) break;
          i.rotateWithShape = n.bool();
          continue;
        case 21:
          if (e !== 170) break;
          i.pictureEffects.push(_t.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return g.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = it();
    return (
      (t.id = e.id ?? void 0),
      (t.type = e.type ?? 0),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.gradientStops = e.gradientStops?.map((e) => yt.fromPartial(e)) || []),
      (t.relId = e.relId ?? void 0),
      (t.gradientKind = e.gradientKind ?? void 0),
      (t.angleDeg = e.angleDeg ?? void 0),
      (t.isScaled = e.isScaled ?? void 0),
      (t.pathType = e.pathType ?? void 0),
      (t.fillRect =
        e.fillRect !== void 0 && e.fillRect !== null
          ? S.fromPartial(e.fillRect)
          : void 0),
      (t.gradientFlip = e.gradientFlip ?? void 0),
      (t.tileRect =
        e.tileRect !== void 0 && e.tileRect !== null
          ? S.fromPartial(e.tileRect)
          : void 0),
      (t.imageReference =
        e.imageReference !== void 0 && e.imageReference !== null
          ? _.fromPartial(e.imageReference)
          : void 0),
      (t.alphaModFix = e.alphaModFix ?? void 0),
      (t.lum = e.lum ?? void 0),
      (t.srcRect =
        e.srcRect !== void 0 && e.srcRect !== null
          ? S.fromPartial(e.srcRect)
          : void 0),
      (t.stretchFillRect =
        e.stretchFillRect !== void 0 && e.stretchFillRect !== null
          ? S.fromPartial(e.stretchFillRect)
          : void 0),
      (t.tile =
        e.tile !== void 0 && e.tile !== null ? ot.fromPartial(e.tile) : void 0),
      (t.duotone =
        e.duotone !== void 0 && e.duotone !== null
          ? dt.fromPartial(e.duotone)
          : void 0),
      (t.pattern =
        e.pattern !== void 0 && e.pattern !== null
          ? ct.fromPartial(e.pattern)
          : void 0),
      (t.grayscale = e.grayscale ?? void 0),
      (t.rotateWithShape = e.rotateWithShape ?? void 0),
      (t.pictureEffects =
        e.pictureEffects?.map((e) => _t.fromPartial(e)) || []),
      t
    );
  },
};
function at() {
  return {
    offsetX: void 0,
    offsetY: void 0,
    scaleX: void 0,
    scaleY: void 0,
    flip: void 0,
    alignment: void 0,
  };
}
const ot = {
  encode(e, t = new u()) {
    return (
      e.offsetX !== void 0 && t.uint32(8).int64(e.offsetX),
      e.offsetY !== void 0 && t.uint32(16).int64(e.offsetY),
      e.scaleX !== void 0 && t.uint32(24).int32(e.scaleX),
      e.scaleY !== void 0 && t.uint32(32).int32(e.scaleY),
      e.flip !== void 0 && t.uint32(42).string(e.flip),
      e.alignment !== void 0 && t.uint32(50).string(e.alignment),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = at();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.offsetX = C(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.offsetY = C(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.scaleX = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.scaleY = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.flip = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.alignment = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ot.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = at();
    return (
      (t.offsetX = e.offsetX ?? void 0),
      (t.offsetY = e.offsetY ?? void 0),
      (t.scaleX = e.scaleX ?? void 0),
      (t.scaleY = e.scaleY ?? void 0),
      (t.flip = e.flip ?? void 0),
      (t.alignment = e.alignment ?? void 0),
      t
    );
  },
};
function st() {
  return { patternType: 0, color: void 0, preset: void 0 };
}
const ct = {
  encode(e, t = new u()) {
    return (
      e.patternType !== 0 && t.uint32(8).int32(e.patternType),
      e.color !== void 0 && m.encode(e.color, t.uint32(26).fork()).join(),
      e.preset !== void 0 && t.uint32(34).string(e.preset),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = st();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.patternType = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.preset = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ct.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = st();
    return (
      (t.patternType = e.patternType ?? 0),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.preset = e.preset ?? void 0),
      t
    );
  },
};
function lt() {
  return { id: `` };
}
const _ = {
  encode(e, t = new u()) {
    return (e.id !== `` && t.uint32(10).string(e.id), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = lt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return _.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = lt();
    return ((t.id = e.id ?? ``), t);
  },
};
function ut() {
  return { darkColor: void 0, lightColor: void 0 };
}
const dt = {
  encode(e, t = new u()) {
    return (
      e.darkColor !== void 0 &&
        m.encode(e.darkColor, t.uint32(10).fork()).join(),
      e.lightColor !== void 0 &&
        m.encode(e.lightColor, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ut();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.darkColor = m.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.lightColor = m.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return dt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ut();
    return (
      (t.darkColor =
        e.darkColor !== void 0 && e.darkColor !== null
          ? m.fromPartial(e.darkColor)
          : void 0),
      (t.lightColor =
        e.lightColor !== void 0 && e.lightColor !== null
          ? m.fromPartial(e.lightColor)
          : void 0),
      t
    );
  },
};
function ft() {
  return { brightness: void 0, contrast: void 0 };
}
const pt = {
  encode(e, t = new u()) {
    return (
      e.brightness !== void 0 && t.uint32(8).int32(e.brightness),
      e.contrast !== void 0 && t.uint32(16).int32(e.contrast),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ft();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.brightness = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.contrast = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return pt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ft();
    return (
      (t.brightness = e.brightness ?? void 0),
      (t.contrast = e.contrast ?? void 0),
      t
    );
  },
};
function mt() {
  return { fromColor: void 0, toColor: void 0, useAlpha: void 0 };
}
const ht = {
  encode(e, t = new u()) {
    return (
      e.fromColor !== void 0 &&
        m.encode(e.fromColor, t.uint32(10).fork()).join(),
      e.toColor !== void 0 && m.encode(e.toColor, t.uint32(18).fork()).join(),
      e.useAlpha !== void 0 && t.uint32(24).bool(e.useAlpha),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = mt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.fromColor = m.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.toColor = m.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 24) break;
          i.useAlpha = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ht.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = mt();
    return (
      (t.fromColor =
        e.fromColor !== void 0 && e.fromColor !== null
          ? m.fromPartial(e.fromColor)
          : void 0),
      (t.toColor =
        e.toColor !== void 0 && e.toColor !== null
          ? m.fromPartial(e.toColor)
          : void 0),
      (t.useAlpha = e.useAlpha ?? void 0),
      t
    );
  },
};
function gt() {
  return {
    type: 0,
    alphaModFix: void 0,
    luminance: void 0,
    duotone: void 0,
    biLevelThreshold: void 0,
    colorChange: void 0,
  };
}
const _t = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.alphaModFix !== void 0 && t.uint32(16).int32(e.alphaModFix),
      e.luminance !== void 0 &&
        pt.encode(e.luminance, t.uint32(26).fork()).join(),
      e.duotone !== void 0 && dt.encode(e.duotone, t.uint32(34).fork()).join(),
      e.biLevelThreshold !== void 0 && t.uint32(40).int32(e.biLevelThreshold),
      e.colorChange !== void 0 &&
        ht.encode(e.colorChange, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = gt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.alphaModFix = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.luminance = pt.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.duotone = dt.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 40) break;
          i.biLevelThreshold = n.int32();
          continue;
        case 6:
          if (e !== 50) break;
          i.colorChange = ht.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return _t.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = gt();
    return (
      (t.type = e.type ?? 0),
      (t.alphaModFix = e.alphaModFix ?? void 0),
      (t.luminance =
        e.luminance !== void 0 && e.luminance !== null
          ? pt.fromPartial(e.luminance)
          : void 0),
      (t.duotone =
        e.duotone !== void 0 && e.duotone !== null
          ? dt.fromPartial(e.duotone)
          : void 0),
      (t.biLevelThreshold = e.biLevelThreshold ?? void 0),
      (t.colorChange =
        e.colorChange !== void 0 && e.colorChange !== null
          ? ht.fromPartial(e.colorChange)
          : void 0),
      t
    );
  },
};
function vt() {
  return { position: void 0, color: void 0 };
}
const yt = {
  encode(e, t = new u()) {
    return (
      e.position !== void 0 && t.uint32(8).int32(e.position),
      e.color !== void 0 && m.encode(e.color, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = vt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.position = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.color = m.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return yt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = vt();
    return (
      (t.position = e.position ?? void 0),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      t
    );
  },
};
function bt() {
  return { noAutofit: void 0, normalAutoFit: void 0, shapeAutoFit: void 0 };
}
const xt = {
  encode(e, t = new u()) {
    return (
      e.noAutofit !== void 0 &&
        Ct.encode(e.noAutofit, t.uint32(10).fork()).join(),
      e.normalAutoFit !== void 0 &&
        Dt.encode(e.normalAutoFit, t.uint32(18).fork()).join(),
      e.shapeAutoFit !== void 0 &&
        Tt.encode(e.shapeAutoFit, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = bt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.noAutofit = Ct.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.normalAutoFit = Dt.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.shapeAutoFit = Tt.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return xt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = bt();
    return (
      (t.noAutofit =
        e.noAutofit !== void 0 && e.noAutofit !== null
          ? Ct.fromPartial(e.noAutofit)
          : void 0),
      (t.normalAutoFit =
        e.normalAutoFit !== void 0 && e.normalAutoFit !== null
          ? Dt.fromPartial(e.normalAutoFit)
          : void 0),
      (t.shapeAutoFit =
        e.shapeAutoFit !== void 0 && e.shapeAutoFit !== null
          ? Tt.fromPartial(e.shapeAutoFit)
          : void 0),
      t
    );
  },
};
function St() {
  return {};
}
const Ct = {
  encode(e, t = new u()) {
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = St();
    for (; n.pos < r; ) {
      let e = n.uint32();
      if ((e >>> 3, (e & 7) == 4 || e === 0)) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ct.fromPartial(e ?? {});
  },
  fromPartial(e) {
    return St();
  },
};
function wt() {
  return {};
}
const Tt = {
  encode(e, t = new u()) {
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = wt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      if ((e >>> 3, (e & 7) == 4 || e === 0)) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Tt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    return wt();
  },
};
function Et() {
  return { fontScale: void 0, lineSpaceReduction: void 0 };
}
const Dt = {
  encode(e, t = new u()) {
    return (
      e.fontScale !== void 0 && t.uint32(8).int32(e.fontScale),
      e.lineSpaceReduction !== void 0 &&
        t.uint32(16).int32(e.lineSpaceReduction),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Et();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.fontScale = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.lineSpaceReduction = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Dt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Et();
    return (
      (t.fontScale = e.fontScale ?? void 0),
      (t.lineSpaceReduction = e.lineSpaceReduction ?? void 0),
      t
    );
  },
};
function Ot() {
  return {
    anchor: void 0,
    vertical: void 0,
    rotation: void 0,
    bold: void 0,
    italic: void 0,
    fontSize: void 0,
    fill: void 0,
    alignment: void 0,
    underline: void 0,
    bottomInset: void 0,
    leftInset: void 0,
    rightInset: void 0,
    topInset: void 0,
    useParagraphSpacing: void 0,
    name: void 0,
    family: void 0,
    scheme: void 0,
    typeface: void 0,
    characterSpacing: void 0,
    wrap: void 0,
    autoFit: void 0,
    outline: void 0,
    shadow: void 0,
    capitalization: void 0,
    highlight: void 0,
    columnCount: void 0,
    columnSpacing: void 0,
    rightToLeftColumns: void 0,
    baseline: void 0,
    anchorCenter: void 0,
    kerningMinimumFontSize: void 0,
    strike: void 0,
  };
}
const v = {
  encode(e, t = new u()) {
    return (
      e.anchor !== void 0 && t.uint32(8).int32(e.anchor),
      e.vertical !== void 0 && t.uint32(16).int32(e.vertical),
      e.rotation !== void 0 && t.uint32(24).int32(e.rotation),
      e.bold !== void 0 && t.uint32(32).bool(e.bold),
      e.italic !== void 0 && t.uint32(40).bool(e.italic),
      e.fontSize !== void 0 && t.uint32(48).int32(e.fontSize),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(58).fork()).join(),
      e.alignment !== void 0 && t.uint32(64).int32(e.alignment),
      e.underline !== void 0 && t.uint32(74).string(e.underline),
      e.bottomInset !== void 0 && t.uint32(80).int32(e.bottomInset),
      e.leftInset !== void 0 && t.uint32(88).int32(e.leftInset),
      e.rightInset !== void 0 && t.uint32(96).int32(e.rightInset),
      e.topInset !== void 0 && t.uint32(104).int32(e.topInset),
      e.useParagraphSpacing !== void 0 &&
        t.uint32(112).bool(e.useParagraphSpacing),
      e.name !== void 0 && t.uint32(122).string(e.name),
      e.family !== void 0 && t.uint32(128).int32(e.family),
      e.scheme !== void 0 && t.uint32(138).string(e.scheme),
      e.typeface !== void 0 && t.uint32(146).string(e.typeface),
      e.characterSpacing !== void 0 && t.uint32(152).int32(e.characterSpacing),
      e.wrap !== void 0 && t.uint32(160).int32(e.wrap),
      e.autoFit !== void 0 && xt.encode(e.autoFit, t.uint32(170).fork()).join(),
      e.outline !== void 0 && x.encode(e.outline, t.uint32(178).fork()).join(),
      e.shadow !== void 0 && At.encode(e.shadow, t.uint32(186).fork()).join(),
      e.capitalization !== void 0 && t.uint32(192).int32(e.capitalization),
      e.highlight !== void 0 &&
        m.encode(e.highlight, t.uint32(202).fork()).join(),
      e.columnCount !== void 0 && t.uint32(208).int32(e.columnCount),
      e.columnSpacing !== void 0 && t.uint32(216).int32(e.columnSpacing),
      e.rightToLeftColumns !== void 0 &&
        t.uint32(224).bool(e.rightToLeftColumns),
      e.baseline !== void 0 && t.uint32(232).int32(e.baseline),
      e.anchorCenter !== void 0 && t.uint32(240).bool(e.anchorCenter),
      e.kerningMinimumFontSize !== void 0 &&
        t.uint32(248).int32(e.kerningMinimumFontSize),
      e.strike !== void 0 && t.uint32(256).int32(e.strike),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ot();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.anchor = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.vertical = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.rotation = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.bold = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.italic = n.bool();
          continue;
        case 6:
          if (e !== 48) break;
          i.fontSize = n.int32();
          continue;
        case 7:
          if (e !== 58) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 64) break;
          i.alignment = n.int32();
          continue;
        case 9:
          if (e !== 74) break;
          i.underline = n.string();
          continue;
        case 10:
          if (e !== 80) break;
          i.bottomInset = n.int32();
          continue;
        case 11:
          if (e !== 88) break;
          i.leftInset = n.int32();
          continue;
        case 12:
          if (e !== 96) break;
          i.rightInset = n.int32();
          continue;
        case 13:
          if (e !== 104) break;
          i.topInset = n.int32();
          continue;
        case 14:
          if (e !== 112) break;
          i.useParagraphSpacing = n.bool();
          continue;
        case 15:
          if (e !== 122) break;
          i.name = n.string();
          continue;
        case 16:
          if (e !== 128) break;
          i.family = n.int32();
          continue;
        case 17:
          if (e !== 138) break;
          i.scheme = n.string();
          continue;
        case 18:
          if (e !== 146) break;
          i.typeface = n.string();
          continue;
        case 19:
          if (e !== 152) break;
          i.characterSpacing = n.int32();
          continue;
        case 20:
          if (e !== 160) break;
          i.wrap = n.int32();
          continue;
        case 21:
          if (e !== 170) break;
          i.autoFit = xt.decode(n, n.uint32());
          continue;
        case 22:
          if (e !== 178) break;
          i.outline = x.decode(n, n.uint32());
          continue;
        case 23:
          if (e !== 186) break;
          i.shadow = At.decode(n, n.uint32());
          continue;
        case 24:
          if (e !== 192) break;
          i.capitalization = n.int32();
          continue;
        case 25:
          if (e !== 202) break;
          i.highlight = m.decode(n, n.uint32());
          continue;
        case 26:
          if (e !== 208) break;
          i.columnCount = n.int32();
          continue;
        case 27:
          if (e !== 216) break;
          i.columnSpacing = n.int32();
          continue;
        case 28:
          if (e !== 224) break;
          i.rightToLeftColumns = n.bool();
          continue;
        case 29:
          if (e !== 232) break;
          i.baseline = n.int32();
          continue;
        case 30:
          if (e !== 240) break;
          i.anchorCenter = n.bool();
          continue;
        case 31:
          if (e !== 248) break;
          i.kerningMinimumFontSize = n.int32();
          continue;
        case 32:
          if (e !== 256) break;
          i.strike = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return v.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ot();
    return (
      (t.anchor = e.anchor ?? void 0),
      (t.vertical = e.vertical ?? void 0),
      (t.rotation = e.rotation ?? void 0),
      (t.bold = e.bold ?? void 0),
      (t.italic = e.italic ?? void 0),
      (t.fontSize = e.fontSize ?? void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.alignment = e.alignment ?? void 0),
      (t.underline = e.underline ?? void 0),
      (t.bottomInset = e.bottomInset ?? void 0),
      (t.leftInset = e.leftInset ?? void 0),
      (t.rightInset = e.rightInset ?? void 0),
      (t.topInset = e.topInset ?? void 0),
      (t.useParagraphSpacing = e.useParagraphSpacing ?? void 0),
      (t.name = e.name ?? void 0),
      (t.family = e.family ?? void 0),
      (t.scheme = e.scheme ?? void 0),
      (t.typeface = e.typeface ?? void 0),
      (t.characterSpacing = e.characterSpacing ?? void 0),
      (t.wrap = e.wrap ?? void 0),
      (t.autoFit =
        e.autoFit !== void 0 && e.autoFit !== null
          ? xt.fromPartial(e.autoFit)
          : void 0),
      (t.outline =
        e.outline !== void 0 && e.outline !== null
          ? x.fromPartial(e.outline)
          : void 0),
      (t.shadow =
        e.shadow !== void 0 && e.shadow !== null
          ? At.fromPartial(e.shadow)
          : void 0),
      (t.capitalization = e.capitalization ?? void 0),
      (t.highlight =
        e.highlight !== void 0 && e.highlight !== null
          ? m.fromPartial(e.highlight)
          : void 0),
      (t.columnCount = e.columnCount ?? void 0),
      (t.columnSpacing = e.columnSpacing ?? void 0),
      (t.rightToLeftColumns = e.rightToLeftColumns ?? void 0),
      (t.baseline = e.baseline ?? void 0),
      (t.anchorCenter = e.anchorCenter ?? void 0),
      (t.kerningMinimumFontSize = e.kerningMinimumFontSize ?? void 0),
      (t.strike = e.strike ?? void 0),
      t
    );
  },
};
function kt() {
  return {
    color: void 0,
    blurRadius: void 0,
    distance: void 0,
    direction: void 0,
    alignment: void 0,
    rotateWithShape: void 0,
    alignmentType: void 0,
  };
}
const At = {
  encode(e, t = new u()) {
    return (
      e.color !== void 0 && m.encode(e.color, t.uint32(10).fork()).join(),
      e.blurRadius !== void 0 && t.uint32(16).int32(e.blurRadius),
      e.distance !== void 0 && t.uint32(24).int32(e.distance),
      e.direction !== void 0 && t.uint32(32).int32(e.direction),
      e.alignment !== void 0 && t.uint32(42).string(e.alignment),
      e.rotateWithShape !== void 0 && t.uint32(48).bool(e.rotateWithShape),
      e.alignmentType !== void 0 && t.uint32(56).int32(e.alignmentType),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = kt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.blurRadius = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.distance = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.direction = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.alignment = n.string();
          continue;
        case 6:
          if (e !== 48) break;
          i.rotateWithShape = n.bool();
          continue;
        case 7:
          if (e !== 56) break;
          i.alignmentType = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return At.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = kt();
    return (
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.blurRadius = e.blurRadius ?? void 0),
      (t.distance = e.distance ?? void 0),
      (t.direction = e.direction ?? void 0),
      (t.alignment = e.alignment ?? void 0),
      (t.rotateWithShape = e.rotateWithShape ?? void 0),
      (t.alignmentType = e.alignmentType ?? void 0),
      t
    );
  },
};
function jt() {
  return {
    color: void 0,
    blurRadius: void 0,
    distance: void 0,
    direction: void 0,
    alignment: void 0,
    rotateWithShape: void 0,
    horizontalScale: void 0,
    verticalScale: void 0,
    horizontalSkew: void 0,
    verticalSkew: void 0,
    alignmentType: void 0,
  };
}
const Mt = {
  encode(e, t = new u()) {
    return (
      e.color !== void 0 && m.encode(e.color, t.uint32(18).fork()).join(),
      e.blurRadius !== void 0 && t.uint32(24).int32(e.blurRadius),
      e.distance !== void 0 && t.uint32(32).int32(e.distance),
      e.direction !== void 0 && t.uint32(40).int32(e.direction),
      e.alignment !== void 0 && t.uint32(50).string(e.alignment),
      e.rotateWithShape !== void 0 && t.uint32(56).bool(e.rotateWithShape),
      e.horizontalScale !== void 0 && t.uint32(64).int32(e.horizontalScale),
      e.verticalScale !== void 0 && t.uint32(72).int32(e.verticalScale),
      e.horizontalSkew !== void 0 && t.uint32(80).int32(e.horizontalSkew),
      e.verticalSkew !== void 0 && t.uint32(88).int32(e.verticalSkew),
      e.alignmentType !== void 0 && t.uint32(96).int32(e.alignmentType),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = jt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 2:
          if (e !== 18) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 24) break;
          i.blurRadius = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.distance = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.direction = n.int32();
          continue;
        case 6:
          if (e !== 50) break;
          i.alignment = n.string();
          continue;
        case 7:
          if (e !== 56) break;
          i.rotateWithShape = n.bool();
          continue;
        case 8:
          if (e !== 64) break;
          i.horizontalScale = n.int32();
          continue;
        case 9:
          if (e !== 72) break;
          i.verticalScale = n.int32();
          continue;
        case 10:
          if (e !== 80) break;
          i.horizontalSkew = n.int32();
          continue;
        case 11:
          if (e !== 88) break;
          i.verticalSkew = n.int32();
          continue;
        case 12:
          if (e !== 96) break;
          i.alignmentType = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Mt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = jt();
    return (
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.blurRadius = e.blurRadius ?? void 0),
      (t.distance = e.distance ?? void 0),
      (t.direction = e.direction ?? void 0),
      (t.alignment = e.alignment ?? void 0),
      (t.rotateWithShape = e.rotateWithShape ?? void 0),
      (t.horizontalScale = e.horizontalScale ?? void 0),
      (t.verticalScale = e.verticalScale ?? void 0),
      (t.horizontalSkew = e.horizontalSkew ?? void 0),
      (t.verticalSkew = e.verticalSkew ?? void 0),
      (t.alignmentType = e.alignmentType ?? void 0),
      t
    );
  },
};
function Nt() {
  return { position: void 0, alignment: void 0, leader: void 0 };
}
const Pt = {
  encode(e, t = new u()) {
    return (
      e.position !== void 0 && t.uint32(8).int32(e.position),
      e.alignment !== void 0 && t.uint32(16).int32(e.alignment),
      e.leader !== void 0 && t.uint32(26).string(e.leader),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Nt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.position = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.alignment = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.leader = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Pt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Nt();
    return (
      (t.position = e.position ?? void 0),
      (t.alignment = e.alignment ?? void 0),
      (t.leader = e.leader ?? void 0),
      t
    );
  },
};
function Ft() {
  return { top: void 0, right: void 0, bottom: void 0, left: void 0 };
}
const It = {
  encode(e, t = new u()) {
    return (
      e.top !== void 0 && x.encode(e.top, t.uint32(10).fork()).join(),
      e.right !== void 0 && x.encode(e.right, t.uint32(18).fork()).join(),
      e.bottom !== void 0 && x.encode(e.bottom, t.uint32(26).fork()).join(),
      e.left !== void 0 && x.encode(e.left, t.uint32(34).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ft();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.top = x.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.right = x.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.bottom = x.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.left = x.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return It.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ft();
    return (
      (t.top =
        e.top !== void 0 && e.top !== null ? x.fromPartial(e.top) : void 0),
      (t.right =
        e.right !== void 0 && e.right !== null
          ? x.fromPartial(e.right)
          : void 0),
      (t.bottom =
        e.bottom !== void 0 && e.bottom !== null
          ? x.fromPartial(e.bottom)
          : void 0),
      (t.left =
        e.left !== void 0 && e.left !== null ? x.fromPartial(e.left) : void 0),
      t
    );
  },
};
function Lt() {
  return {
    bulletCharacter: void 0,
    marginLeft: void 0,
    indent: void 0,
    lineSpacingPercent: void 0,
    lineSpacingPoints: void 0,
    autoNumberType: void 0,
    autoNumberStartAt: void 0,
    outlineLevel: void 0,
    tabStops: [],
    borders: void 0,
    fill: void 0,
    snapToGrid: void 0,
    bulletTypeface: void 0,
    bulletTypefaceFollowsText: void 0,
    bulletColor: void 0,
    bulletColorFollowsText: void 0,
    bulletSizePercent: void 0,
    bulletSizePoints: void 0,
    bulletSizeFollowsText: void 0,
    marginRight: void 0,
    spaceBeforePercent: void 0,
    spaceBeforePoints: void 0,
    spaceAfterPercent: void 0,
    spaceAfterPoints: void 0,
    defaultTabSize: void 0,
  };
}
const y = {
  encode(e, t = new u()) {
    (e.bulletCharacter !== void 0 && t.uint32(10).string(e.bulletCharacter),
      e.marginLeft !== void 0 && t.uint32(16).int32(e.marginLeft),
      e.indent !== void 0 && t.uint32(24).int32(e.indent),
      e.lineSpacingPercent !== void 0 &&
        t.uint32(32).int32(e.lineSpacingPercent),
      e.lineSpacingPoints !== void 0 && t.uint32(40).int32(e.lineSpacingPoints),
      e.autoNumberType !== void 0 && t.uint32(50).string(e.autoNumberType),
      e.autoNumberStartAt !== void 0 && t.uint32(56).int32(e.autoNumberStartAt),
      e.outlineLevel !== void 0 && t.uint32(64).int32(e.outlineLevel));
    for (let n of e.tabStops) Pt.encode(n, t.uint32(74).fork()).join();
    return (
      e.borders !== void 0 && It.encode(e.borders, t.uint32(82).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(90).fork()).join(),
      e.snapToGrid !== void 0 && t.uint32(96).bool(e.snapToGrid),
      e.bulletTypeface !== void 0 && t.uint32(106).string(e.bulletTypeface),
      e.bulletTypefaceFollowsText !== void 0 &&
        t.uint32(248).bool(e.bulletTypefaceFollowsText),
      e.bulletColor !== void 0 &&
        m.encode(e.bulletColor, t.uint32(114).fork()).join(),
      e.bulletColorFollowsText !== void 0 &&
        t.uint32(256).bool(e.bulletColorFollowsText),
      e.bulletSizePercent !== void 0 &&
        t.uint32(120).int32(e.bulletSizePercent),
      e.bulletSizePoints !== void 0 && t.uint32(128).int32(e.bulletSizePoints),
      e.bulletSizeFollowsText !== void 0 &&
        t.uint32(264).bool(e.bulletSizeFollowsText),
      e.marginRight !== void 0 && t.uint32(136).int32(e.marginRight),
      e.spaceBeforePercent !== void 0 &&
        t.uint32(144).int32(e.spaceBeforePercent),
      e.spaceBeforePoints !== void 0 &&
        t.uint32(232).int32(e.spaceBeforePoints),
      e.spaceAfterPercent !== void 0 &&
        t.uint32(152).int32(e.spaceAfterPercent),
      e.spaceAfterPoints !== void 0 && t.uint32(240).int32(e.spaceAfterPoints),
      e.defaultTabSize !== void 0 && t.uint32(216).int32(e.defaultTabSize),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Lt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.bulletCharacter = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.marginLeft = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.indent = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.lineSpacingPercent = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.lineSpacingPoints = n.int32();
          continue;
        case 6:
          if (e !== 50) break;
          i.autoNumberType = n.string();
          continue;
        case 7:
          if (e !== 56) break;
          i.autoNumberStartAt = n.int32();
          continue;
        case 8:
          if (e !== 64) break;
          i.outlineLevel = n.int32();
          continue;
        case 9:
          if (e !== 74) break;
          i.tabStops.push(Pt.decode(n, n.uint32()));
          continue;
        case 10:
          if (e !== 82) break;
          i.borders = It.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 12:
          if (e !== 96) break;
          i.snapToGrid = n.bool();
          continue;
        case 13:
          if (e !== 106) break;
          i.bulletTypeface = n.string();
          continue;
        case 31:
          if (e !== 248) break;
          i.bulletTypefaceFollowsText = n.bool();
          continue;
        case 14:
          if (e !== 114) break;
          i.bulletColor = m.decode(n, n.uint32());
          continue;
        case 32:
          if (e !== 256) break;
          i.bulletColorFollowsText = n.bool();
          continue;
        case 15:
          if (e !== 120) break;
          i.bulletSizePercent = n.int32();
          continue;
        case 16:
          if (e !== 128) break;
          i.bulletSizePoints = n.int32();
          continue;
        case 33:
          if (e !== 264) break;
          i.bulletSizeFollowsText = n.bool();
          continue;
        case 17:
          if (e !== 136) break;
          i.marginRight = n.int32();
          continue;
        case 18:
          if (e !== 144) break;
          i.spaceBeforePercent = n.int32();
          continue;
        case 29:
          if (e !== 232) break;
          i.spaceBeforePoints = n.int32();
          continue;
        case 19:
          if (e !== 152) break;
          i.spaceAfterPercent = n.int32();
          continue;
        case 30:
          if (e !== 240) break;
          i.spaceAfterPoints = n.int32();
          continue;
        case 27:
          if (e !== 216) break;
          i.defaultTabSize = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return y.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Lt();
    return (
      (t.bulletCharacter = e.bulletCharacter ?? void 0),
      (t.marginLeft = e.marginLeft ?? void 0),
      (t.indent = e.indent ?? void 0),
      (t.lineSpacingPercent = e.lineSpacingPercent ?? void 0),
      (t.lineSpacingPoints = e.lineSpacingPoints ?? void 0),
      (t.autoNumberType = e.autoNumberType ?? void 0),
      (t.autoNumberStartAt = e.autoNumberStartAt ?? void 0),
      (t.outlineLevel = e.outlineLevel ?? void 0),
      (t.tabStops = e.tabStops?.map((e) => Pt.fromPartial(e)) || []),
      (t.borders =
        e.borders !== void 0 && e.borders !== null
          ? It.fromPartial(e.borders)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.snapToGrid = e.snapToGrid ?? void 0),
      (t.bulletTypeface = e.bulletTypeface ?? void 0),
      (t.bulletTypefaceFollowsText = e.bulletTypefaceFollowsText ?? void 0),
      (t.bulletColor =
        e.bulletColor !== void 0 && e.bulletColor !== null
          ? m.fromPartial(e.bulletColor)
          : void 0),
      (t.bulletColorFollowsText = e.bulletColorFollowsText ?? void 0),
      (t.bulletSizePercent = e.bulletSizePercent ?? void 0),
      (t.bulletSizePoints = e.bulletSizePoints ?? void 0),
      (t.bulletSizeFollowsText = e.bulletSizeFollowsText ?? void 0),
      (t.marginRight = e.marginRight ?? void 0),
      (t.spaceBeforePercent = e.spaceBeforePercent ?? void 0),
      (t.spaceBeforePoints = e.spaceBeforePoints ?? void 0),
      (t.spaceAfterPercent = e.spaceAfterPercent ?? void 0),
      (t.spaceAfterPoints = e.spaceAfterPoints ?? void 0),
      (t.defaultTabSize = e.defaultTabSize ?? void 0),
      t
    );
  },
};
function Rt() {
  return {
    id: ``,
    name: ``,
    description: void 0,
    textStyle: void 0,
    paragraphStyle: void 0,
    basedOn: void 0,
    tags: [],
    nextId: void 0,
    spaceBefore: void 0,
    spaceAfter: void 0,
    type: void 0,
  };
}
const zt = {
  encode(e, t = new u()) {
    (e.id !== `` && t.uint32(10).string(e.id),
      e.name !== `` && t.uint32(18).string(e.name),
      e.description !== void 0 && t.uint32(26).string(e.description),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(34).fork()).join(),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(42).fork()).join(),
      e.basedOn !== void 0 && t.uint32(50).string(e.basedOn));
    for (let n of e.tags) t.uint32(58).string(n);
    return (
      e.nextId !== void 0 && t.uint32(66).string(e.nextId),
      e.spaceBefore !== void 0 && t.uint32(72).int32(e.spaceBefore),
      e.spaceAfter !== void 0 && t.uint32(80).int32(e.spaceAfter),
      e.type !== void 0 && t.uint32(88).int32(e.type),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Rt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.name = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.description = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.basedOn = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.tags.push(n.string());
          continue;
        case 8:
          if (e !== 66) break;
          i.nextId = n.string();
          continue;
        case 9:
          if (e !== 72) break;
          i.spaceBefore = n.int32();
          continue;
        case 10:
          if (e !== 80) break;
          i.spaceAfter = n.int32();
          continue;
        case 11:
          if (e !== 88) break;
          i.type = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return zt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Rt();
    return (
      (t.id = e.id ?? ``),
      (t.name = e.name ?? ``),
      (t.description = e.description ?? void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      (t.basedOn = e.basedOn ?? void 0),
      (t.tags = e.tags?.map((e) => e) || []),
      (t.nextId = e.nextId ?? void 0),
      (t.spaceBefore = e.spaceBefore ?? void 0),
      (t.spaceAfter = e.spaceAfter ?? void 0),
      (t.type = e.type ?? void 0),
      t
    );
  },
};
function Bt() {
  return {
    id: ``,
    type: 0,
    author: void 0,
    initials: void 0,
    createdAt: void 0,
  };
}
const Vt = {
  encode(e, t = new u()) {
    return (
      e.id !== `` && t.uint32(10).string(e.id),
      e.type !== 0 && t.uint32(16).int32(e.type),
      e.author !== void 0 && t.uint32(26).string(e.author),
      e.initials !== void 0 && t.uint32(34).string(e.initials),
      e.createdAt !== void 0 && t.uint32(42).string(e.createdAt),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Bt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.type = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.author = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.initials = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.createdAt = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Vt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Bt();
    return (
      (t.id = e.id ?? ``),
      (t.type = e.type ?? 0),
      (t.author = e.author ?? void 0),
      (t.initials = e.initials ?? void 0),
      (t.createdAt = e.createdAt ?? void 0),
      t
    );
  },
};
function Ht() {
  return {
    id: void 0,
    level: 0,
    textStyle: void 0,
    paragraphStyle: void 0,
    spaceBefore: void 0,
    spaceAfter: void 0,
  };
}
const b = {
  encode(e, t = new u()) {
    return (
      e.id !== void 0 && t.uint32(10).string(e.id),
      e.level !== 0 && t.uint32(16).int32(e.level),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(26).fork()).join(),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(34).fork()).join(),
      e.spaceBefore !== void 0 && t.uint32(40).int32(e.spaceBefore),
      e.spaceAfter !== void 0 && t.uint32(48).int32(e.spaceAfter),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ht();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.level = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 40) break;
          i.spaceBefore = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.spaceAfter = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return b.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ht();
    return (
      (t.id = e.id ?? void 0),
      (t.level = e.level ?? 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      (t.spaceBefore = e.spaceBefore ?? void 0),
      (t.spaceAfter = e.spaceAfter ?? void 0),
      t
    );
  },
};
function Ut() {
  return {
    style: 0,
    widthEmu: void 0,
    fill: void 0,
    compound: void 0,
    sketch: void 0,
    cap: void 0,
    join: void 0,
  };
}
const x = {
  encode(e, t = new u()) {
    return (
      e.style !== 0 && t.uint32(8).int32(e.style),
      e.widthEmu !== void 0 && t.uint32(16).int32(e.widthEmu),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(26).fork()).join(),
      e.compound !== void 0 && t.uint32(32).int32(e.compound),
      e.sketch !== void 0 && Gt.encode(e.sketch, t.uint32(42).fork()).join(),
      e.cap !== void 0 && t.uint32(48).int32(e.cap),
      e.join !== void 0 && t.uint32(56).int32(e.join),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ut();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.style = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.widthEmu = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 32) break;
          i.compound = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.sketch = Gt.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 48) break;
          i.cap = n.int32();
          continue;
        case 7:
          if (e !== 56) break;
          i.join = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return x.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ut();
    return (
      (t.style = e.style ?? 0),
      (t.widthEmu = e.widthEmu ?? void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.compound = e.compound ?? void 0),
      (t.sketch =
        e.sketch !== void 0 && e.sketch !== null
          ? Gt.fromPartial(e.sketch)
          : void 0),
      (t.cap = e.cap ?? void 0),
      (t.join = e.join ?? void 0),
      t
    );
  },
};
function Wt() {
  return { type: 0, presetGeometry: ``, seed: void 0 };
}
const Gt = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.presetGeometry !== `` && t.uint32(18).string(e.presetGeometry),
      e.seed !== void 0 && t.uint32(24).uint32(e.seed),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Wt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.presetGeometry = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.seed = n.uint32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Gt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Wt();
    return (
      (t.type = e.type ?? 0),
      (t.presetGeometry = e.presetGeometry ?? ``),
      (t.seed = e.seed ?? void 0),
      t
    );
  },
};
function Kt() {
  return { l: void 0, t: void 0, r: void 0, b: void 0 };
}
const S = {
  encode(e, t = new u()) {
    return (
      e.l !== void 0 && t.uint32(8).int32(e.l),
      e.t !== void 0 && t.uint32(16).int32(e.t),
      e.r !== void 0 && t.uint32(24).int32(e.r),
      e.b !== void 0 && t.uint32(32).int32(e.b),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Kt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.l = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.t = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.r = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.b = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return S.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Kt();
    return (
      (t.l = e.l ?? void 0),
      (t.t = e.t ?? void 0),
      (t.r = e.r ?? void 0),
      (t.b = e.b ?? void 0),
      t
    );
  },
};
function qt() {
  return {
    contentType: ``,
    data: new Uint8Array(),
    id: ``,
    prompt: void 0,
    uri: void 0,
  };
}
const Jt = {
  encode(e, t = new u()) {
    return (
      e.contentType !== `` && t.uint32(10).string(e.contentType),
      e.data.length !== 0 && t.uint32(18).bytes(e.data),
      e.id !== `` && t.uint32(26).string(e.id),
      e.prompt !== void 0 && t.uint32(34).string(e.prompt),
      e.uri !== void 0 && t.uint32(42).string(e.uri),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = qt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.contentType = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.data = n.bytes();
          continue;
        case 3:
          if (e !== 26) break;
          i.id = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.prompt = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.uri = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Jt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = qt();
    return (
      (t.contentType = e.contentType ?? ``),
      (t.data = e.data ?? new Uint8Array()),
      (t.id = e.id ?? ``),
      (t.prompt = e.prompt ?? void 0),
      (t.uri = e.uri ?? void 0),
      t
    );
  },
};
function Yt() {
  return {
    id: ``,
    tetherId: ``,
    uri: void 0,
    title: void 0,
    type: 0,
    sourceType: void 0,
    targetId: ``,
    contentLineRange: void 0,
    contentId: void 0,
  };
}
const Xt = {
  encode(e, t = new u()) {
    return (
      e.id !== `` && t.uint32(10).string(e.id),
      e.tetherId !== `` && t.uint32(18).string(e.tetherId),
      e.uri !== void 0 && t.uint32(26).string(e.uri),
      e.title !== void 0 && t.uint32(34).string(e.title),
      e.type !== 0 && t.uint32(40).int32(e.type),
      e.sourceType !== void 0 && t.uint32(48).int32(e.sourceType),
      e.targetId !== `` && t.uint32(58).string(e.targetId),
      e.contentLineRange !== void 0 &&
        Qt.encode(e.contentLineRange, t.uint32(66).fork()).join(),
      e.contentId !== void 0 && t.uint32(74).string(e.contentId),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Yt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.tetherId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.uri = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.title = n.string();
          continue;
        case 5:
          if (e !== 40) break;
          i.type = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.sourceType = n.int32();
          continue;
        case 7:
          if (e !== 58) break;
          i.targetId = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.contentLineRange = Qt.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.contentId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Xt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Yt();
    return (
      (t.id = e.id ?? ``),
      (t.tetherId = e.tetherId ?? ``),
      (t.uri = e.uri ?? void 0),
      (t.title = e.title ?? void 0),
      (t.type = e.type ?? 0),
      (t.sourceType = e.sourceType ?? void 0),
      (t.targetId = e.targetId ?? ``),
      (t.contentLineRange =
        e.contentLineRange !== void 0 && e.contentLineRange !== null
          ? Qt.fromPartial(e.contentLineRange)
          : void 0),
      (t.contentId = e.contentId ?? void 0),
      t
    );
  },
};
function Zt() {
  return { startLineNum: 0, endLineNum: void 0 };
}
const Qt = {
  encode(e, t = new u()) {
    return (
      e.startLineNum !== 0 && t.uint32(8).uint64(e.startLineNum),
      e.endLineNum !== void 0 && t.uint32(16).uint64(e.endLineNum),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Zt();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.startLineNum = C(n.uint64());
          continue;
        case 2:
          if (e !== 16) break;
          i.endLineNum = C(n.uint64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Qt.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Zt();
    return (
      (t.startLineNum = e.startLineNum ?? 0),
      (t.endLineNum = e.endLineNum ?? void 0),
      t
    );
  },
};
function $t() {
  return {
    id: ``,
    displayName: ``,
    initials: void 0,
    email: void 0,
    avatarUrl: void 0,
    userId: void 0,
    providerId: void 0,
  };
}
const en = {
  encode(e, t = new u()) {
    return (
      e.id !== `` && t.uint32(10).string(e.id),
      e.displayName !== `` && t.uint32(18).string(e.displayName),
      e.initials !== void 0 && t.uint32(26).string(e.initials),
      e.email !== void 0 && t.uint32(34).string(e.email),
      e.avatarUrl !== void 0 && t.uint32(42).string(e.avatarUrl),
      e.userId !== void 0 && t.uint32(50).string(e.userId),
      e.providerId !== void 0 && t.uint32(58).string(e.providerId),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = $t();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.displayName = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.initials = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.email = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.avatarUrl = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.userId = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.providerId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return en.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = $t();
    return (
      (t.id = e.id ?? ``),
      (t.displayName = e.displayName ?? ``),
      (t.initials = e.initials ?? void 0),
      (t.email = e.email ?? void 0),
      (t.avatarUrl = e.avatarUrl ?? void 0),
      (t.userId = e.userId ?? void 0),
      (t.providerId = e.providerId ?? void 0),
      t
    );
  },
};
function tn() {
  return { plainText: `` };
}
const nn = {
  encode(e, t = new u()) {
    return (e.plainText !== `` && t.uint32(10).string(e.plainText), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = tn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.plainText = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return nn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = tn();
    return ((t.plainText = e.plainText ?? ``), t);
  },
};
function rn() {
  return { sheetName: ``, sheetId: void 0, address: `` };
}
const an = {
  encode(e, t = new u()) {
    return (
      e.sheetName !== `` && t.uint32(10).string(e.sheetName),
      e.sheetId !== void 0 && t.uint32(18).string(e.sheetId),
      e.address !== `` && t.uint32(26).string(e.address),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = rn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.sheetName = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.sheetId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.address = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return an.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = rn();
    return (
      (t.sheetName = e.sheetName ?? ``),
      (t.sheetId = e.sheetId ?? void 0),
      (t.address = e.address ?? ``),
      t
    );
  },
};
function on() {
  return { sheetName: ``, sheetId: void 0, startAddress: ``, endAddress: `` };
}
const sn = {
  encode(e, t = new u()) {
    return (
      e.sheetName !== `` && t.uint32(10).string(e.sheetName),
      e.sheetId !== void 0 && t.uint32(18).string(e.sheetId),
      e.startAddress !== `` && t.uint32(26).string(e.startAddress),
      e.endAddress !== `` && t.uint32(34).string(e.endAddress),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = on();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.sheetName = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.sheetId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.startAddress = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.endAddress = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return sn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = on();
    return (
      (t.sheetName = e.sheetName ?? ``),
      (t.sheetId = e.sheetId ?? void 0),
      (t.startAddress = e.startAddress ?? ``),
      (t.endAddress = e.endAddress ?? ``),
      t
    );
  },
};
function cn() {
  return { slideId: `` };
}
const ln = {
  encode(e, t = new u()) {
    return (e.slideId !== `` && t.uint32(10).string(e.slideId), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = cn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.slideId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ln.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = cn();
    return ((t.slideId = e.slideId ?? ``), t);
  },
};
function un() {
  return { slideId: ``, elementId: `` };
}
const dn = {
  encode(e, t = new u()) {
    return (
      e.slideId !== `` && t.uint32(10).string(e.slideId),
      e.elementId !== `` && t.uint32(18).string(e.elementId),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = un();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.slideId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.elementId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return dn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = un();
    return (
      (t.slideId = e.slideId ?? ``),
      (t.elementId = e.elementId ?? ``),
      t
    );
  },
};
function fn() {
  return { contextLength: void 0, contextHash: void 0 };
}
const pn = {
  encode(e, t = new u()) {
    return (
      e.contextLength !== void 0 && t.uint32(8).uint32(e.contextLength),
      e.contextHash !== void 0 && t.uint32(16).uint32(e.contextHash),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = fn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.contextLength = n.uint32();
          continue;
        case 2:
          if (e !== 16) break;
          i.contextHash = n.uint32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return pn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = fn();
    return (
      (t.contextLength = e.contextLength ?? void 0),
      (t.contextHash = e.contextHash ?? void 0),
      t
    );
  },
};
function mn() {
  return { slideId: ``, elementId: ``, startCp: 0, length: 0, context: void 0 };
}
const hn = {
  encode(e, t = new u()) {
    return (
      e.slideId !== `` && t.uint32(10).string(e.slideId),
      e.elementId !== `` && t.uint32(18).string(e.elementId),
      e.startCp !== 0 && t.uint32(24).uint32(e.startCp),
      e.length !== 0 && t.uint32(32).uint32(e.length),
      e.context !== void 0 && pn.encode(e.context, t.uint32(42).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = mn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.slideId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.elementId = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.startCp = n.uint32();
          continue;
        case 4:
          if (e !== 32) break;
          i.length = n.uint32();
          continue;
        case 5:
          if (e !== 42) break;
          i.context = pn.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return hn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = mn();
    return (
      (t.slideId = e.slideId ?? ``),
      (t.elementId = e.elementId ?? ``),
      (t.startCp = e.startCp ?? 0),
      (t.length = e.length ?? 0),
      (t.context =
        e.context !== void 0 && e.context !== null
          ? pn.fromPartial(e.context)
          : void 0),
      t
    );
  },
};
function gn() {
  return {
    spreadsheetCell: void 0,
    spreadsheetRange: void 0,
    slide: void 0,
    element: void 0,
    textRange: void 0,
  };
}
const _n = {
  encode(e, t = new u()) {
    return (
      e.spreadsheetCell !== void 0 &&
        an.encode(e.spreadsheetCell, t.uint32(10).fork()).join(),
      e.spreadsheetRange !== void 0 &&
        sn.encode(e.spreadsheetRange, t.uint32(18).fork()).join(),
      e.slide !== void 0 && ln.encode(e.slide, t.uint32(26).fork()).join(),
      e.element !== void 0 && dn.encode(e.element, t.uint32(34).fork()).join(),
      e.textRange !== void 0 &&
        hn.encode(e.textRange, t.uint32(42).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = gn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.spreadsheetCell = an.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.spreadsheetRange = sn.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.slide = ln.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.element = dn.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.textRange = hn.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return _n.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = gn();
    return (
      (t.spreadsheetCell =
        e.spreadsheetCell !== void 0 && e.spreadsheetCell !== null
          ? an.fromPartial(e.spreadsheetCell)
          : void 0),
      (t.spreadsheetRange =
        e.spreadsheetRange !== void 0 && e.spreadsheetRange !== null
          ? sn.fromPartial(e.spreadsheetRange)
          : void 0),
      (t.slide =
        e.slide !== void 0 && e.slide !== null
          ? ln.fromPartial(e.slide)
          : void 0),
      (t.element =
        e.element !== void 0 && e.element !== null
          ? dn.fromPartial(e.element)
          : void 0),
      (t.textRange =
        e.textRange !== void 0 && e.textRange !== null
          ? hn.fromPartial(e.textRange)
          : void 0),
      t
    );
  },
};
function vn() {
  return { authorId: ``, time: `` };
}
const yn = {
  encode(e, t = new u()) {
    return (
      e.authorId !== `` && t.uint32(10).string(e.authorId),
      e.time !== `` && t.uint32(18).string(e.time),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = vn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.authorId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.time = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return yn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = vn();
    return ((t.authorId = e.authorId ?? ``), (t.time = e.time ?? ``), t);
  },
};
function bn() {
  return { type: ``, instances: [] };
}
const xn = {
  encode(e, t = new u()) {
    e.type !== `` && t.uint32(10).string(e.type);
    for (let n of e.instances) yn.encode(n, t.uint32(18).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = bn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.instances.push(yn.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return xn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = bn();
    return (
      (t.type = e.type ?? ``),
      (t.instances = e.instances?.map((e) => yn.fromPartial(e)) || []),
      t
    );
  },
};
function Sn() {
  return { xEmu: 0, yEmu: 0 };
}
const Cn = {
  encode(e, t = new u()) {
    return (
      e.xEmu !== 0 && t.uint32(8).int64(e.xEmu),
      e.yEmu !== 0 && t.uint32(16).int64(e.yEmu),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Sn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.xEmu = C(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.yEmu = C(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Cn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Sn();
    return ((t.xEmu = e.xEmu ?? 0), (t.yEmu = e.yEmu ?? 0), t);
  },
};
function wn() {
  return {
    id: ``,
    parentId: void 0,
    authorId: ``,
    createdAt: ``,
    editedAt: void 0,
    body: void 0,
    isDeleted: !1,
    reactions: [],
    citations: [],
    position: void 0,
  };
}
const Tn = {
  encode(e, t = new u()) {
    (e.id !== `` && t.uint32(10).string(e.id),
      e.parentId !== void 0 && t.uint32(18).string(e.parentId),
      e.authorId !== `` && t.uint32(26).string(e.authorId),
      e.createdAt !== `` && t.uint32(34).string(e.createdAt),
      e.editedAt !== void 0 && t.uint32(42).string(e.editedAt),
      e.body !== void 0 && nn.encode(e.body, t.uint32(50).fork()).join(),
      e.isDeleted !== !1 && t.uint32(56).bool(e.isDeleted));
    for (let n of e.reactions) xn.encode(n, t.uint32(66).fork()).join();
    for (let n of e.citations) t.uint32(74).string(n);
    return (
      e.position !== void 0 &&
        Cn.encode(e.position, t.uint32(82).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = wn();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.parentId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.authorId = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.createdAt = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.editedAt = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.body = nn.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 56) break;
          i.isDeleted = n.bool();
          continue;
        case 8:
          if (e !== 66) break;
          i.reactions.push(xn.decode(n, n.uint32()));
          continue;
        case 9:
          if (e !== 74) break;
          i.citations.push(n.string());
          continue;
        case 10:
          if (e !== 82) break;
          i.position = Cn.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Tn.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = wn();
    return (
      (t.id = e.id ?? ``),
      (t.parentId = e.parentId ?? void 0),
      (t.authorId = e.authorId ?? ``),
      (t.createdAt = e.createdAt ?? ``),
      (t.editedAt = e.editedAt ?? void 0),
      (t.body =
        e.body !== void 0 && e.body !== null ? nn.fromPartial(e.body) : void 0),
      (t.isDeleted = e.isDeleted ?? !1),
      (t.reactions = e.reactions?.map((e) => xn.fromPartial(e)) || []),
      (t.citations = e.citations?.map((e) => e) || []),
      (t.position =
        e.position !== void 0 && e.position !== null
          ? Cn.fromPartial(e.position)
          : void 0),
      t
    );
  },
};
function En() {
  return {
    id: ``,
    target: void 0,
    comments: [],
    status: 0,
    resolvedBy: void 0,
    resolvedAt: void 0,
  };
}
const Dn = {
    encode(e, t = new u()) {
      (e.id !== `` && t.uint32(10).string(e.id),
        e.target !== void 0 && _n.encode(e.target, t.uint32(18).fork()).join());
      for (let n of e.comments) Tn.encode(n, t.uint32(26).fork()).join();
      return (
        e.status !== 0 && t.uint32(32).int32(e.status),
        e.resolvedBy !== void 0 && t.uint32(42).string(e.resolvedBy),
        e.resolvedAt !== void 0 && t.uint32(50).string(e.resolvedAt),
        t
      );
    },
    decode(e, t) {
      let n = e instanceof d ? e : new d(e),
        r = t === void 0 ? n.len : n.pos + t,
        i = En();
      for (; n.pos < r; ) {
        let e = n.uint32();
        switch (e >>> 3) {
          case 1:
            if (e !== 10) break;
            i.id = n.string();
            continue;
          case 2:
            if (e !== 18) break;
            i.target = _n.decode(n, n.uint32());
            continue;
          case 3:
            if (e !== 26) break;
            i.comments.push(Tn.decode(n, n.uint32()));
            continue;
          case 4:
            if (e !== 32) break;
            i.status = n.int32();
            continue;
          case 5:
            if (e !== 42) break;
            i.resolvedBy = n.string();
            continue;
          case 6:
            if (e !== 50) break;
            i.resolvedAt = n.string();
            continue;
        }
        if ((e & 7) == 4 || e === 0) break;
        n.skip(e & 7);
      }
      return i;
    },
    create(e) {
      return Dn.fromPartial(e ?? {});
    },
    fromPartial(e) {
      let t = En();
      return (
        (t.id = e.id ?? ``),
        (t.target =
          e.target !== void 0 && e.target !== null
            ? _n.fromPartial(e.target)
            : void 0),
        (t.comments = e.comments?.map((e) => Tn.fromPartial(e)) || []),
        (t.status = e.status ?? 0),
        (t.resolvedBy = e.resolvedBy ?? void 0),
        (t.resolvedAt = e.resolvedAt ?? void 0),
        t
      );
    },
  },
  On = (() => {
    if (typeof globalThis < `u`) return globalThis;
    if (typeof self < `u`) return self;
    if (typeof window < `u`) return window;
    if (typeof global < `u`) return global;
    throw `Unable to locate global object`;
  })();
function C(e) {
  let t = On.Number(e.toString());
  if (t > On.Number.MAX_SAFE_INTEGER)
    throw new On.Error(`Value is larger than Number.MAX_SAFE_INTEGER`);
  if (t < On.Number.MIN_SAFE_INTEGER)
    throw new On.Error(`Value is smaller than Number.MIN_SAFE_INTEGER`);
  return t;
}
let kn = (function (e) {
    return (
      (e[(e.LEGEND_POSITION_UNSPECIFIED = 0)] = `LEGEND_POSITION_UNSPECIFIED`),
      (e[(e.LEGEND_POSITION_RIGHT = 1)] = `LEGEND_POSITION_RIGHT`),
      (e[(e.LEGEND_POSITION_LEFT = 2)] = `LEGEND_POSITION_LEFT`),
      (e[(e.LEGEND_POSITION_TOP = 3)] = `LEGEND_POSITION_TOP`),
      (e[(e.LEGEND_POSITION_BOTTOM = 4)] = `LEGEND_POSITION_BOTTOM`),
      (e[(e.LEGEND_POSITION_TOP_RIGHT = 5)] = `LEGEND_POSITION_TOP_RIGHT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  An = (function (e) {
    return (
      (e[(e.BAR_DIRECTION_UNSPECIFIED = 0)] = `BAR_DIRECTION_UNSPECIFIED`),
      (e[(e.BAR_DIRECTION_COLUMN = 1)] = `BAR_DIRECTION_COLUMN`),
      (e[(e.BAR_DIRECTION_BAR = 2)] = `BAR_DIRECTION_BAR`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  jn = (function (e) {
    return (
      (e[(e.BAR_GROUPING_UNSPECIFIED = 0)] = `BAR_GROUPING_UNSPECIFIED`),
      (e[(e.BAR_GROUPING_CLUSTERED = 1)] = `BAR_GROUPING_CLUSTERED`),
      (e[(e.BAR_GROUPING_STACKED = 2)] = `BAR_GROUPING_STACKED`),
      (e[(e.BAR_GROUPING_PERCENT_STACKED = 3)] =
        `BAR_GROUPING_PERCENT_STACKED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Mn = (function (e) {
    return (
      (e[(e.ERROR_BAR_DIRECTION_UNSPECIFIED = 0)] =
        `ERROR_BAR_DIRECTION_UNSPECIFIED`),
      (e[(e.ERROR_BAR_DIRECTION_X = 1)] = `ERROR_BAR_DIRECTION_X`),
      (e[(e.ERROR_BAR_DIRECTION_Y = 2)] = `ERROR_BAR_DIRECTION_Y`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Nn = (function (e) {
    return (
      (e[(e.ERROR_BAR_TYPE_UNSPECIFIED = 0)] = `ERROR_BAR_TYPE_UNSPECIFIED`),
      (e[(e.ERROR_BAR_TYPE_BOTH = 1)] = `ERROR_BAR_TYPE_BOTH`),
      (e[(e.ERROR_BAR_TYPE_PLUS = 2)] = `ERROR_BAR_TYPE_PLUS`),
      (e[(e.ERROR_BAR_TYPE_MINUS = 3)] = `ERROR_BAR_TYPE_MINUS`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Pn = (function (e) {
    return (
      (e[(e.ERROR_BAR_VALUE_TYPE_UNSPECIFIED = 0)] =
        `ERROR_BAR_VALUE_TYPE_UNSPECIFIED`),
      (e[(e.ERROR_BAR_VALUE_TYPE_FIXED_VALUE = 1)] =
        `ERROR_BAR_VALUE_TYPE_FIXED_VALUE`),
      (e[(e.ERROR_BAR_VALUE_TYPE_PERCENTAGE = 2)] =
        `ERROR_BAR_VALUE_TYPE_PERCENTAGE`),
      (e[(e.ERROR_BAR_VALUE_TYPE_STANDARD_DEVIATION = 3)] =
        `ERROR_BAR_VALUE_TYPE_STANDARD_DEVIATION`),
      (e[(e.ERROR_BAR_VALUE_TYPE_STANDARD_ERROR = 4)] =
        `ERROR_BAR_VALUE_TYPE_STANDARD_ERROR`),
      (e[(e.ERROR_BAR_VALUE_TYPE_CUSTOM = 5)] = `ERROR_BAR_VALUE_TYPE_CUSTOM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Fn = (function (e) {
    return (
      (e[(e.TRENDLINE_TYPE_UNSPECIFIED = 0)] = `TRENDLINE_TYPE_UNSPECIFIED`),
      (e[(e.TRENDLINE_TYPE_LINEAR = 1)] = `TRENDLINE_TYPE_LINEAR`),
      (e[(e.TRENDLINE_TYPE_EXPONENTIAL = 2)] = `TRENDLINE_TYPE_EXPONENTIAL`),
      (e[(e.TRENDLINE_TYPE_LOGARITHMIC = 3)] = `TRENDLINE_TYPE_LOGARITHMIC`),
      (e[(e.TRENDLINE_TYPE_POLYNOMIAL = 4)] = `TRENDLINE_TYPE_POLYNOMIAL`),
      (e[(e.TRENDLINE_TYPE_POWER = 5)] = `TRENDLINE_TYPE_POWER`),
      (e[(e.TRENDLINE_TYPE_MOVING_AVERAGE = 6)] =
        `TRENDLINE_TYPE_MOVING_AVERAGE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  In = (function (e) {
    return (
      (e[(e.DATA_LABEL_POSITION_UNSPECIFIED = 0)] =
        `DATA_LABEL_POSITION_UNSPECIFIED`),
      (e[(e.DATA_LABEL_POSITION_OUT_END = 1)] = `DATA_LABEL_POSITION_OUT_END`),
      (e[(e.DATA_LABEL_POSITION_IN_END = 2)] = `DATA_LABEL_POSITION_IN_END`),
      (e[(e.DATA_LABEL_POSITION_CENTER = 3)] = `DATA_LABEL_POSITION_CENTER`),
      (e[(e.DATA_LABEL_POSITION_LEFT = 4)] = `DATA_LABEL_POSITION_LEFT`),
      (e[(e.DATA_LABEL_POSITION_RIGHT = 5)] = `DATA_LABEL_POSITION_RIGHT`),
      (e[(e.DATA_LABEL_POSITION_TOP = 6)] = `DATA_LABEL_POSITION_TOP`),
      (e[(e.DATA_LABEL_POSITION_BOTTOM = 7)] = `DATA_LABEL_POSITION_BOTTOM`),
      (e[(e.DATA_LABEL_POSITION_INSIDE_BASE = 8)] =
        `DATA_LABEL_POSITION_INSIDE_BASE`),
      (e[(e.DATA_LABEL_POSITION_BEST_FIT = 9)] =
        `DATA_LABEL_POSITION_BEST_FIT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Ln = (function (e) {
    return (
      (e[(e.DISPLAY_BLANKS_AS_UNSPECIFIED = 0)] =
        `DISPLAY_BLANKS_AS_UNSPECIFIED`),
      (e[(e.DISPLAY_BLANKS_AS_GAP = 1)] = `DISPLAY_BLANKS_AS_GAP`),
      (e[(e.DISPLAY_BLANKS_AS_ZERO = 2)] = `DISPLAY_BLANKS_AS_ZERO`),
      (e[(e.DISPLAY_BLANKS_AS_SPAN = 3)] = `DISPLAY_BLANKS_AS_SPAN`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Rn = (function (e) {
    return (
      (e[(e.SCATTER_STYLE_UNSPECIFIED = 0)] = `SCATTER_STYLE_UNSPECIFIED`),
      (e[(e.SCATTER_STYLE_LINE_MARKER = 1)] = `SCATTER_STYLE_LINE_MARKER`),
      (e[(e.SCATTER_STYLE_LINE = 2)] = `SCATTER_STYLE_LINE`),
      (e[(e.SCATTER_STYLE_MARKER = 3)] = `SCATTER_STYLE_MARKER`),
      (e[(e.SCATTER_STYLE_SMOOTH = 4)] = `SCATTER_STYLE_SMOOTH`),
      (e[(e.SCATTER_STYLE_SMOOTH_MARKER = 5)] = `SCATTER_STYLE_SMOOTH_MARKER`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  zn = (function (e) {
    return (
      (e[(e.RADAR_STYLE_UNSPECIFIED = 0)] = `RADAR_STYLE_UNSPECIFIED`),
      (e[(e.RADAR_STYLE_STANDARD = 1)] = `RADAR_STYLE_STANDARD`),
      (e[(e.RADAR_STYLE_MARKER = 2)] = `RADAR_STYLE_MARKER`),
      (e[(e.RADAR_STYLE_FILLED = 3)] = `RADAR_STYLE_FILLED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Bn = (function (e) {
    return (
      (e[(e.LINE_GROUPING_UNSPECIFIED = 0)] = `LINE_GROUPING_UNSPECIFIED`),
      (e[(e.LINE_GROUPING_STANDARD = 1)] = `LINE_GROUPING_STANDARD`),
      (e[(e.LINE_GROUPING_STACKED = 2)] = `LINE_GROUPING_STACKED`),
      (e[(e.LINE_GROUPING_PERCENT_STACKED = 3)] =
        `LINE_GROUPING_PERCENT_STACKED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Vn = (function (e) {
    return (
      (e[(e.AREA_GROUPING_UNSPECIFIED = 0)] = `AREA_GROUPING_UNSPECIFIED`),
      (e[(e.AREA_GROUPING_STANDARD = 1)] = `AREA_GROUPING_STANDARD`),
      (e[(e.AREA_GROUPING_STACKED = 2)] = `AREA_GROUPING_STACKED`),
      (e[(e.AREA_GROUPING_PERCENT_STACKED = 3)] =
        `AREA_GROUPING_PERCENT_STACKED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Hn = (function (e) {
    return (
      (e[(e.MAP_AREA_UNSPECIFIED = 0)] = `MAP_AREA_UNSPECIFIED`),
      (e[(e.MAP_AREA_AUTO = 1)] = `MAP_AREA_AUTO`),
      (e[(e.MAP_AREA_WORLD = 2)] = `MAP_AREA_WORLD`),
      (e[(e.MAP_AREA_DATA_ONLY = 3)] = `MAP_AREA_DATA_ONLY`),
      (e[(e.MAP_AREA_REGION = 4)] = `MAP_AREA_REGION`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Un = (function (e) {
    return (
      (e[(e.MAP_PROJECTION_UNSPECIFIED = 0)] = `MAP_PROJECTION_UNSPECIFIED`),
      (e[(e.MAP_PROJECTION_AUTO = 1)] = `MAP_PROJECTION_AUTO`),
      (e[(e.MAP_PROJECTION_MERCATOR = 2)] = `MAP_PROJECTION_MERCATOR`),
      (e[(e.MAP_PROJECTION_MILLER = 3)] = `MAP_PROJECTION_MILLER`),
      (e[(e.MAP_PROJECTION_ALBERS = 4)] = `MAP_PROJECTION_ALBERS`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Wn = (function (e) {
    return (
      (e[(e.MAP_LABEL_LAYOUT_UNSPECIFIED = 0)] =
        `MAP_LABEL_LAYOUT_UNSPECIFIED`),
      (e[(e.MAP_LABEL_LAYOUT_NONE = 1)] = `MAP_LABEL_LAYOUT_NONE`),
      (e[(e.MAP_LABEL_LAYOUT_BEST_FIT = 2)] = `MAP_LABEL_LAYOUT_BEST_FIT`),
      (e[(e.MAP_LABEL_LAYOUT_SHOW_ALL = 3)] = `MAP_LABEL_LAYOUT_SHOW_ALL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Gn = (function (e) {
    return (
      (e[(e.MAP_DATA_LEVEL_UNSPECIFIED = 0)] = `MAP_DATA_LEVEL_UNSPECIFIED`),
      (e[(e.MAP_DATA_LEVEL_AUTO = 1)] = `MAP_DATA_LEVEL_AUTO`),
      (e[(e.MAP_DATA_LEVEL_COUNTRY_OR_REGION = 2)] =
        `MAP_DATA_LEVEL_COUNTRY_OR_REGION`),
      (e[(e.MAP_DATA_LEVEL_STATE_OR_PROVINCE = 3)] =
        `MAP_DATA_LEVEL_STATE_OR_PROVINCE`),
      (e[(e.MAP_DATA_LEVEL_COUNTY = 4)] = `MAP_DATA_LEVEL_COUNTY`),
      (e[(e.MAP_DATA_LEVEL_POSTAL_CODE = 5)] = `MAP_DATA_LEVEL_POSTAL_CODE`),
      (e[(e.MAP_DATA_LEVEL_COUNTRY_OR_REGION_CODE = 6)] =
        `MAP_DATA_LEVEL_COUNTRY_OR_REGION_CODE`),
      (e[(e.MAP_DATA_LEVEL_STATE_CODE = 7)] = `MAP_DATA_LEVEL_STATE_CODE`),
      (e[(e.MAP_DATA_LEVEL_COUNTY_CODE = 8)] = `MAP_DATA_LEVEL_COUNTY_CODE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Kn = (function (e) {
    return (
      (e[(e.MARKER_SYMBOL_UNSPECIFIED = 0)] = `MARKER_SYMBOL_UNSPECIFIED`),
      (e[(e.MARKER_SYMBOL_NONE = 1)] = `MARKER_SYMBOL_NONE`),
      (e[(e.MARKER_SYMBOL_DOT = 2)] = `MARKER_SYMBOL_DOT`),
      (e[(e.MARKER_SYMBOL_CIRCLE = 3)] = `MARKER_SYMBOL_CIRCLE`),
      (e[(e.MARKER_SYMBOL_SQUARE = 4)] = `MARKER_SYMBOL_SQUARE`),
      (e[(e.MARKER_SYMBOL_DIAMOND = 5)] = `MARKER_SYMBOL_DIAMOND`),
      (e[(e.MARKER_SYMBOL_TRIANGLE = 6)] = `MARKER_SYMBOL_TRIANGLE`),
      (e[(e.MARKER_SYMBOL_X = 7)] = `MARKER_SYMBOL_X`),
      (e[(e.MARKER_SYMBOL_STAR = 8)] = `MARKER_SYMBOL_STAR`),
      (e[(e.MARKER_SYMBOL_PLUS = 9)] = `MARKER_SYMBOL_PLUS`),
      (e[(e.MARKER_SYMBOL_DASH = 10)] = `MARKER_SYMBOL_DASH`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  qn = (function (e) {
    return (
      (e[(e.AXIS_POSITION_UNSPECIFIED = 0)] = `AXIS_POSITION_UNSPECIFIED`),
      (e[(e.AXIS_POSITION_LEFT = 1)] = `AXIS_POSITION_LEFT`),
      (e[(e.AXIS_POSITION_RIGHT = 2)] = `AXIS_POSITION_RIGHT`),
      (e[(e.AXIS_POSITION_TOP = 3)] = `AXIS_POSITION_TOP`),
      (e[(e.AXIS_POSITION_BOTTOM = 4)] = `AXIS_POSITION_BOTTOM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Jn = (function (e) {
    return (
      (e[(e.AXIS_ORIENTATION_UNSPECIFIED = 0)] =
        `AXIS_ORIENTATION_UNSPECIFIED`),
      (e[(e.AXIS_ORIENTATION_MIN_MAX = 1)] = `AXIS_ORIENTATION_MIN_MAX`),
      (e[(e.AXIS_ORIENTATION_MAX_MIN = 2)] = `AXIS_ORIENTATION_MAX_MIN`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Yn = (function (e) {
    return (
      (e[(e.TICK_MARK_UNSPECIFIED = 0)] = `TICK_MARK_UNSPECIFIED`),
      (e[(e.TICK_MARK_NONE = 1)] = `TICK_MARK_NONE`),
      (e[(e.TICK_MARK_INSIDE = 2)] = `TICK_MARK_INSIDE`),
      (e[(e.TICK_MARK_OUTSIDE = 3)] = `TICK_MARK_OUTSIDE`),
      (e[(e.TICK_MARK_CROSS = 4)] = `TICK_MARK_CROSS`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Xn = (function (e) {
    return (
      (e[(e.TICK_LABEL_POSITION_UNSPECIFIED = 0)] =
        `TICK_LABEL_POSITION_UNSPECIFIED`),
      (e[(e.TICK_LABEL_POSITION_HIGH = 1)] = `TICK_LABEL_POSITION_HIGH`),
      (e[(e.TICK_LABEL_POSITION_LOW = 2)] = `TICK_LABEL_POSITION_LOW`),
      (e[(e.TICK_LABEL_POSITION_NEXT_TO = 3)] = `TICK_LABEL_POSITION_NEXT_TO`),
      (e[(e.TICK_LABEL_POSITION_NONE = 4)] = `TICK_LABEL_POSITION_NONE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Zn = (function (e) {
    return (
      (e[(e.CROSS_BETWEEN_UNSPECIFIED = 0)] = `CROSS_BETWEEN_UNSPECIFIED`),
      (e[(e.CROSS_BETWEEN_BETWEEN = 1)] = `CROSS_BETWEEN_BETWEEN`),
      (e[(e.CROSS_BETWEEN_MIDPOINT_CATEGORY = 2)] =
        `CROSS_BETWEEN_MIDPOINT_CATEGORY`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Qn = (function (e) {
    return (
      (e[(e.CROSSES_UNSPECIFIED = 0)] = `CROSSES_UNSPECIFIED`),
      (e[(e.CROSSES_AUTO_ZERO = 1)] = `CROSSES_AUTO_ZERO`),
      (e[(e.CROSSES_MIN = 2)] = `CROSSES_MIN`),
      (e[(e.CROSSES_MAX = 3)] = `CROSSES_MAX`),
      (e[(e.CROSSES_AT = 4)] = `CROSSES_AT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  $n = (function (e) {
    return (
      (e[(e.CHART_TYPE_UNSPECIFIED = 0)] = `CHART_TYPE_UNSPECIFIED`),
      (e[(e.CHART_TYPE_AREA_3D = 1)] = `CHART_TYPE_AREA_3D`),
      (e[(e.CHART_TYPE_AREA = 2)] = `CHART_TYPE_AREA`),
      (e[(e.CHART_TYPE_BAR_3D = 3)] = `CHART_TYPE_BAR_3D`),
      (e[(e.CHART_TYPE_BAR = 4)] = `CHART_TYPE_BAR`),
      (e[(e.CHART_TYPE_BUBBLE = 5)] = `CHART_TYPE_BUBBLE`),
      (e[(e.CHART_TYPE_DOUGHNUT = 8)] = `CHART_TYPE_DOUGHNUT`),
      (e[(e.CHART_TYPE_LINE_3D = 12)] = `CHART_TYPE_LINE_3D`),
      (e[(e.CHART_TYPE_LINE = 13)] = `CHART_TYPE_LINE`),
      (e[(e.CHART_TYPE_OF_PIE = 14)] = `CHART_TYPE_OF_PIE`),
      (e[(e.CHART_TYPE_PIE_3D = 15)] = `CHART_TYPE_PIE_3D`),
      (e[(e.CHART_TYPE_PIE = 16)] = `CHART_TYPE_PIE`),
      (e[(e.CHART_TYPE_RADAR = 17)] = `CHART_TYPE_RADAR`),
      (e[(e.CHART_TYPE_SCATTER = 18)] = `CHART_TYPE_SCATTER`),
      (e[(e.CHART_TYPE_STOCK = 20)] = `CHART_TYPE_STOCK`),
      (e[(e.CHART_TYPE_SURFACE_3D = 21)] = `CHART_TYPE_SURFACE_3D`),
      (e[(e.CHART_TYPE_SURFACE = 22)] = `CHART_TYPE_SURFACE`),
      (e[(e.CHART_TYPE_MAP = 23)] = `CHART_TYPE_MAP`),
      (e[(e.CHART_TYPE_HISTOGRAM = 24)] = `CHART_TYPE_HISTOGRAM`),
      (e[(e.CHART_TYPE_PARETO = 25)] = `CHART_TYPE_PARETO`),
      (e[(e.CHART_TYPE_BOX_WHISKER = 26)] = `CHART_TYPE_BOX_WHISKER`),
      (e[(e.CHART_TYPE_WATERFALL = 27)] = `CHART_TYPE_WATERFALL`),
      (e[(e.CHART_TYPE_FUNNEL = 28)] = `CHART_TYPE_FUNNEL`),
      (e[(e.CHART_TYPE_TREEMAP = 29)] = `CHART_TYPE_TREEMAP`),
      (e[(e.CHART_TYPE_SUNBURST = 30)] = `CHART_TYPE_SUNBURST`),
      (e[(e.CHART_TYPE_COMBO = 31)] = `CHART_TYPE_COMBO`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  er = (function (e) {
    return (
      (e[(e.LAYOUT_TARGET_UNSPECIFIED = 0)] = `LAYOUT_TARGET_UNSPECIFIED`),
      (e[(e.LAYOUT_TARGET_INNER = 1)] = `LAYOUT_TARGET_INNER`),
      (e[(e.LAYOUT_TARGET_OUTER = 2)] = `LAYOUT_TARGET_OUTER`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  tr = (function (e) {
    return (
      (e[(e.LAYOUT_MODE_UNSPECIFIED = 0)] = `LAYOUT_MODE_UNSPECIFIED`),
      (e[(e.LAYOUT_MODE_EDGE = 1)] = `LAYOUT_MODE_EDGE`),
      (e[(e.LAYOUT_MODE_FACTOR = 2)] = `LAYOUT_MODE_FACTOR`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  nr = (function (e) {
    return (
      (e[(e.SIZE_REPRESENTS_UNSPECIFIED = 0)] = `SIZE_REPRESENTS_UNSPECIFIED`),
      (e[(e.SIZE_REPRESENTS_AREA = 1)] = `SIZE_REPRESENTS_AREA`),
      (e[(e.SIZE_REPRESENTS_WIDTH = 2)] = `SIZE_REPRESENTS_WIDTH`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  rr = (function (e) {
    return (
      (e[(e.AXIS_KIND_UNSPECIFIED = 0)] = `AXIS_KIND_UNSPECIFIED`),
      (e[(e.AXIS_KIND_CATEGORY = 1)] = `AXIS_KIND_CATEGORY`),
      (e[(e.AXIS_KIND_DATE = 2)] = `AXIS_KIND_DATE`),
      (e[(e.AXIS_KIND_VALUE = 3)] = `AXIS_KIND_VALUE`),
      (e[(e.AXIS_KIND_SERIES = 4)] = `AXIS_KIND_SERIES`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ir = (function (e) {
    return (
      (e[(e.TIME_UNIT_UNSPECIFIED = 0)] = `TIME_UNIT_UNSPECIFIED`),
      (e[(e.TIME_UNIT_DAYS = 1)] = `TIME_UNIT_DAYS`),
      (e[(e.TIME_UNIT_MONTHS = 2)] = `TIME_UNIT_MONTHS`),
      (e[(e.TIME_UNIT_YEARS = 3)] = `TIME_UNIT_YEARS`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ar = (function (e) {
    return (
      (e[(e.PARENT_LABEL_LAYOUT_UNSPECIFIED = 0)] =
        `PARENT_LABEL_LAYOUT_UNSPECIFIED`),
      (e[(e.PARENT_LABEL_LAYOUT_NONE = 1)] = `PARENT_LABEL_LAYOUT_NONE`),
      (e[(e.PARENT_LABEL_LAYOUT_BANNER = 2)] = `PARENT_LABEL_LAYOUT_BANNER`),
      (e[(e.PARENT_LABEL_LAYOUT_OVERLAPPING = 3)] =
        `PARENT_LABEL_LAYOUT_OVERLAPPING`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  or = (function (e) {
    return (
      (e[(e.QUARTILE_METHOD_UNSPECIFIED = 0)] = `QUARTILE_METHOD_UNSPECIFIED`),
      (e[(e.QUARTILE_METHOD_INCLUSIVE = 1)] = `QUARTILE_METHOD_INCLUSIVE`),
      (e[(e.QUARTILE_METHOD_EXCLUSIVE = 2)] = `QUARTILE_METHOD_EXCLUSIVE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  sr = (function (e) {
    return (
      (e[(e.INTERVAL_CLOSED_UNSPECIFIED = 0)] = `INTERVAL_CLOSED_UNSPECIFIED`),
      (e[(e.INTERVAL_CLOSED_LEFT = 1)] = `INTERVAL_CLOSED_LEFT`),
      (e[(e.INTERVAL_CLOSED_RIGHT = 2)] = `INTERVAL_CLOSED_RIGHT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({});
function cr() {
  return {
    title: ``,
    categories: [],
    series: [],
    bbox: void 0,
    type: 0,
    styleIndex: 0,
    id: ``,
    xAxis: void 0,
    yAxis: void 0,
    barDirection: 0,
    hasLegend: !1,
    legend: void 0,
    titleTextStyle: void 0,
    dataLabels: void 0,
    chartFill: void 0,
    chartLine: void 0,
    chartSpaceFill: void 0,
    chartSpaceLine: void 0,
    roundedCorners: void 0,
    chartSpaceTextStyle: void 0,
    dataTable: void 0,
    plotAreaFill: void 0,
    plotAreaLine: void 0,
    plotAreaManualLayout: void 0,
    pivot: void 0,
    pivotOptions: void 0,
    pivotFormats: [],
    mapOptions: void 0,
    style: void 0,
    displayBlanksAs: void 0,
    showDlblsOverMax: void 0,
    view3d: void 0,
    barOptions: void 0,
    lineOptions: void 0,
    areaOptions: void 0,
    pieOptions: void 0,
    ofPieOptions: void 0,
    doughnutOptions: void 0,
    scatterOptions: void 0,
    bubbleOptions: void 0,
    radarOptions: void 0,
    surfaceOptions: void 0,
    chartGroups: [],
    axes: [],
    treemapOptions: void 0,
    boxWhiskerOptions: void 0,
    histogramOptions: void 0,
    waterfallOptions: void 0,
    funnelOptions: void 0,
    titlePosition: void 0,
    titleAlignment: void 0,
    titleOverlay: void 0,
    titleParagraphs: [],
    titleText: void 0,
    titleManualLayout: void 0,
    autoTitleDeleted: void 0,
    userShapes: [],
    externalData: void 0,
  };
}
const lr = {
  encode(e, t = new u()) {
    e.title !== `` && t.uint32(10).string(e.title);
    for (let n of e.categories) t.uint32(18).string(n);
    for (let n of e.series) Vr.encode(n, t.uint32(26).fork()).join();
    (e.bbox !== void 0 && f.encode(e.bbox, t.uint32(34).fork()).join(),
      e.type !== 0 && t.uint32(40).int32(e.type),
      e.styleIndex !== 0 && t.uint32(48).int32(e.styleIndex),
      e.id !== `` && t.uint32(58).string(e.id),
      e.xAxis !== void 0 && D.encode(e.xAxis, t.uint32(66).fork()).join(),
      e.yAxis !== void 0 && D.encode(e.yAxis, t.uint32(74).fork()).join(),
      e.barDirection !== 0 && t.uint32(80).int32(e.barDirection),
      e.hasLegend !== !1 && t.uint32(88).bool(e.hasLegend),
      e.legend !== void 0 && Lr.encode(e.legend, t.uint32(98).fork()).join(),
      e.titleTextStyle !== void 0 &&
        v.encode(e.titleTextStyle, t.uint32(106).fork()).join(),
      e.dataLabels !== void 0 &&
        O.encode(e.dataLabels, t.uint32(114).fork()).join(),
      e.chartFill !== void 0 &&
        g.encode(e.chartFill, t.uint32(122).fork()).join(),
      e.chartLine !== void 0 &&
        x.encode(e.chartLine, t.uint32(130).fork()).join(),
      e.chartSpaceFill !== void 0 &&
        g.encode(e.chartSpaceFill, t.uint32(194).fork()).join(),
      e.chartSpaceLine !== void 0 &&
        x.encode(e.chartSpaceLine, t.uint32(202).fork()).join(),
      e.roundedCorners !== void 0 && t.uint32(208).bool(e.roundedCorners),
      e.chartSpaceTextStyle !== void 0 &&
        v.encode(e.chartSpaceTextStyle, t.uint32(562).fork()).join(),
      e.dataTable !== void 0 &&
        dr.encode(e.dataTable, t.uint32(570).fork()).join(),
      e.plotAreaFill !== void 0 &&
        g.encode(e.plotAreaFill, t.uint32(138).fork()).join(),
      e.plotAreaLine !== void 0 &&
        x.encode(e.plotAreaLine, t.uint32(146).fork()).join(),
      e.plotAreaManualLayout !== void 0 &&
        E.encode(e.plotAreaManualLayout, t.uint32(242).fork()).join(),
      e.pivot !== void 0 && aa.encode(e.pivot, t.uint32(154).fork()).join(),
      e.pivotOptions !== void 0 &&
        sa.encode(e.pivotOptions, t.uint32(162).fork()).join());
    for (let n of e.pivotFormats) la.encode(n, t.uint32(170).fork()).join();
    (e.mapOptions !== void 0 &&
      Mi.encode(e.mapOptions, t.uint32(178).fork()).join(),
      e.style !== void 0 && Ji.encode(e.style, t.uint32(186).fork()).join(),
      e.displayBlanksAs !== void 0 && t.uint32(224).int32(e.displayBlanksAs),
      e.showDlblsOverMax !== void 0 && t.uint32(232).bool(e.showDlblsOverMax),
      e.view3d !== void 0 && fa.encode(e.view3d, t.uint32(330).fork()).join(),
      e.barOptions !== void 0 &&
        zr.encode(e.barOptions, t.uint32(402).fork()).join(),
      e.lineOptions !== void 0 &&
        ii.encode(e.lineOptions, t.uint32(410).fork()).join(),
      e.areaOptions !== void 0 &&
        oi.encode(e.areaOptions, t.uint32(418).fork()).join(),
      e.pieOptions !== void 0 &&
        ci.encode(e.pieOptions, t.uint32(426).fork()).join(),
      e.ofPieOptions !== void 0 &&
        ui.encode(e.ofPieOptions, t.uint32(474).fork()).join(),
      e.doughnutOptions !== void 0 &&
        fi.encode(e.doughnutOptions, t.uint32(434).fork()).join(),
      e.scatterOptions !== void 0 &&
        mi.encode(e.scatterOptions, t.uint32(442).fork()).join(),
      e.bubbleOptions !== void 0 &&
        gi.encode(e.bubbleOptions, t.uint32(450).fork()).join(),
      e.radarOptions !== void 0 &&
        vi.encode(e.radarOptions, t.uint32(458).fork()).join(),
      e.surfaceOptions !== void 0 &&
        bi.encode(e.surfaceOptions, t.uint32(466).fork()).join());
    for (let n of e.chartGroups) Fr.encode(n, t.uint32(482).fork()).join();
    for (let n of e.axes) D.encode(n, t.uint32(506).fork()).join();
    (e.treemapOptions !== void 0 &&
      Ii.encode(e.treemapOptions, t.uint32(354).fork()).join(),
      e.boxWhiskerOptions !== void 0 &&
        Ri.encode(e.boxWhiskerOptions, t.uint32(362).fork()).join(),
      e.histogramOptions !== void 0 &&
        Bi.encode(e.histogramOptions, t.uint32(370).fork()).join(),
      e.waterfallOptions !== void 0 &&
        Wi.encode(e.waterfallOptions, t.uint32(378).fork()).join(),
      e.funnelOptions !== void 0 &&
        Ki.encode(e.funnelOptions, t.uint32(386).fork()).join(),
      e.titlePosition !== void 0 && t.uint32(392).int32(e.titlePosition),
      e.titleAlignment !== void 0 && t.uint32(496).int32(e.titleAlignment),
      e.titleOverlay !== void 0 && t.uint32(520).bool(e.titleOverlay));
    for (let n of e.titleParagraphs) hr.encode(n, t.uint32(514).fork()).join();
    (e.titleText !== void 0 &&
      w.encode(e.titleText, t.uint32(554).fork()).join(),
      e.titleManualLayout !== void 0 &&
        E.encode(e.titleManualLayout, t.uint32(530).fork()).join(),
      e.autoTitleDeleted !== void 0 && t.uint32(536).bool(e.autoTitleDeleted));
    for (let n of e.userShapes) pr.encode(n, t.uint32(546).fork()).join();
    return (
      e.externalData !== void 0 &&
        Hi.encode(e.externalData, t.uint32(490).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = cr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.title = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.categories.push(n.string());
          continue;
        case 3:
          if (e !== 26) break;
          i.series.push(Vr.decode(n, n.uint32()));
          continue;
        case 4:
          if (e !== 34) break;
          i.bbox = f.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 40) break;
          i.type = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.styleIndex = n.int32();
          continue;
        case 7:
          if (e !== 58) break;
          i.id = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.xAxis = D.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.yAxis = D.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 80) break;
          i.barDirection = n.int32();
          continue;
        case 11:
          if (e !== 88) break;
          i.hasLegend = n.bool();
          continue;
        case 12:
          if (e !== 98) break;
          i.legend = Lr.decode(n, n.uint32());
          continue;
        case 13:
          if (e !== 106) break;
          i.titleTextStyle = v.decode(n, n.uint32());
          continue;
        case 14:
          if (e !== 114) break;
          i.dataLabels = O.decode(n, n.uint32());
          continue;
        case 15:
          if (e !== 122) break;
          i.chartFill = g.decode(n, n.uint32());
          continue;
        case 16:
          if (e !== 130) break;
          i.chartLine = x.decode(n, n.uint32());
          continue;
        case 24:
          if (e !== 194) break;
          i.chartSpaceFill = g.decode(n, n.uint32());
          continue;
        case 25:
          if (e !== 202) break;
          i.chartSpaceLine = x.decode(n, n.uint32());
          continue;
        case 26:
          if (e !== 208) break;
          i.roundedCorners = n.bool();
          continue;
        case 70:
          if (e !== 562) break;
          i.chartSpaceTextStyle = v.decode(n, n.uint32());
          continue;
        case 71:
          if (e !== 570) break;
          i.dataTable = dr.decode(n, n.uint32());
          continue;
        case 17:
          if (e !== 138) break;
          i.plotAreaFill = g.decode(n, n.uint32());
          continue;
        case 18:
          if (e !== 146) break;
          i.plotAreaLine = x.decode(n, n.uint32());
          continue;
        case 30:
          if (e !== 242) break;
          i.plotAreaManualLayout = E.decode(n, n.uint32());
          continue;
        case 19:
          if (e !== 154) break;
          i.pivot = aa.decode(n, n.uint32());
          continue;
        case 20:
          if (e !== 162) break;
          i.pivotOptions = sa.decode(n, n.uint32());
          continue;
        case 21:
          if (e !== 170) break;
          i.pivotFormats.push(la.decode(n, n.uint32()));
          continue;
        case 22:
          if (e !== 178) break;
          i.mapOptions = Mi.decode(n, n.uint32());
          continue;
        case 23:
          if (e !== 186) break;
          i.style = Ji.decode(n, n.uint32());
          continue;
        case 28:
          if (e !== 224) break;
          i.displayBlanksAs = n.int32();
          continue;
        case 29:
          if (e !== 232) break;
          i.showDlblsOverMax = n.bool();
          continue;
        case 41:
          if (e !== 330) break;
          i.view3d = fa.decode(n, n.uint32());
          continue;
        case 50:
          if (e !== 402) break;
          i.barOptions = zr.decode(n, n.uint32());
          continue;
        case 51:
          if (e !== 410) break;
          i.lineOptions = ii.decode(n, n.uint32());
          continue;
        case 52:
          if (e !== 418) break;
          i.areaOptions = oi.decode(n, n.uint32());
          continue;
        case 53:
          if (e !== 426) break;
          i.pieOptions = ci.decode(n, n.uint32());
          continue;
        case 59:
          if (e !== 474) break;
          i.ofPieOptions = ui.decode(n, n.uint32());
          continue;
        case 54:
          if (e !== 434) break;
          i.doughnutOptions = fi.decode(n, n.uint32());
          continue;
        case 55:
          if (e !== 442) break;
          i.scatterOptions = mi.decode(n, n.uint32());
          continue;
        case 56:
          if (e !== 450) break;
          i.bubbleOptions = gi.decode(n, n.uint32());
          continue;
        case 57:
          if (e !== 458) break;
          i.radarOptions = vi.decode(n, n.uint32());
          continue;
        case 58:
          if (e !== 466) break;
          i.surfaceOptions = bi.decode(n, n.uint32());
          continue;
        case 60:
          if (e !== 482) break;
          i.chartGroups.push(Fr.decode(n, n.uint32()));
          continue;
        case 63:
          if (e !== 506) break;
          i.axes.push(D.decode(n, n.uint32()));
          continue;
        case 44:
          if (e !== 354) break;
          i.treemapOptions = Ii.decode(n, n.uint32());
          continue;
        case 45:
          if (e !== 362) break;
          i.boxWhiskerOptions = Ri.decode(n, n.uint32());
          continue;
        case 46:
          if (e !== 370) break;
          i.histogramOptions = Bi.decode(n, n.uint32());
          continue;
        case 47:
          if (e !== 378) break;
          i.waterfallOptions = Wi.decode(n, n.uint32());
          continue;
        case 48:
          if (e !== 386) break;
          i.funnelOptions = Ki.decode(n, n.uint32());
          continue;
        case 49:
          if (e !== 392) break;
          i.titlePosition = n.int32();
          continue;
        case 62:
          if (e !== 496) break;
          i.titleAlignment = n.int32();
          continue;
        case 65:
          if (e !== 520) break;
          i.titleOverlay = n.bool();
          continue;
        case 64:
          if (e !== 514) break;
          i.titleParagraphs.push(hr.decode(n, n.uint32()));
          continue;
        case 69:
          if (e !== 554) break;
          i.titleText = w.decode(n, n.uint32());
          continue;
        case 66:
          if (e !== 530) break;
          i.titleManualLayout = E.decode(n, n.uint32());
          continue;
        case 67:
          if (e !== 536) break;
          i.autoTitleDeleted = n.bool();
          continue;
        case 68:
          if (e !== 546) break;
          i.userShapes.push(pr.decode(n, n.uint32()));
          continue;
        case 61:
          if (e !== 490) break;
          i.externalData = Hi.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return lr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = cr();
    return (
      (t.title = e.title ?? ``),
      (t.categories = e.categories?.map((e) => e) || []),
      (t.series = e.series?.map((e) => Vr.fromPartial(e)) || []),
      (t.bbox =
        e.bbox !== void 0 && e.bbox !== null ? f.fromPartial(e.bbox) : void 0),
      (t.type = e.type ?? 0),
      (t.styleIndex = e.styleIndex ?? 0),
      (t.id = e.id ?? ``),
      (t.xAxis =
        e.xAxis !== void 0 && e.xAxis !== null
          ? D.fromPartial(e.xAxis)
          : void 0),
      (t.yAxis =
        e.yAxis !== void 0 && e.yAxis !== null
          ? D.fromPartial(e.yAxis)
          : void 0),
      (t.barDirection = e.barDirection ?? 0),
      (t.hasLegend = e.hasLegend ?? !1),
      (t.legend =
        e.legend !== void 0 && e.legend !== null
          ? Lr.fromPartial(e.legend)
          : void 0),
      (t.titleTextStyle =
        e.titleTextStyle !== void 0 && e.titleTextStyle !== null
          ? v.fromPartial(e.titleTextStyle)
          : void 0),
      (t.dataLabels =
        e.dataLabels !== void 0 && e.dataLabels !== null
          ? O.fromPartial(e.dataLabels)
          : void 0),
      (t.chartFill =
        e.chartFill !== void 0 && e.chartFill !== null
          ? g.fromPartial(e.chartFill)
          : void 0),
      (t.chartLine =
        e.chartLine !== void 0 && e.chartLine !== null
          ? x.fromPartial(e.chartLine)
          : void 0),
      (t.chartSpaceFill =
        e.chartSpaceFill !== void 0 && e.chartSpaceFill !== null
          ? g.fromPartial(e.chartSpaceFill)
          : void 0),
      (t.chartSpaceLine =
        e.chartSpaceLine !== void 0 && e.chartSpaceLine !== null
          ? x.fromPartial(e.chartSpaceLine)
          : void 0),
      (t.roundedCorners = e.roundedCorners ?? void 0),
      (t.chartSpaceTextStyle =
        e.chartSpaceTextStyle !== void 0 && e.chartSpaceTextStyle !== null
          ? v.fromPartial(e.chartSpaceTextStyle)
          : void 0),
      (t.dataTable =
        e.dataTable !== void 0 && e.dataTable !== null
          ? dr.fromPartial(e.dataTable)
          : void 0),
      (t.plotAreaFill =
        e.plotAreaFill !== void 0 && e.plotAreaFill !== null
          ? g.fromPartial(e.plotAreaFill)
          : void 0),
      (t.plotAreaLine =
        e.plotAreaLine !== void 0 && e.plotAreaLine !== null
          ? x.fromPartial(e.plotAreaLine)
          : void 0),
      (t.plotAreaManualLayout =
        e.plotAreaManualLayout !== void 0 && e.plotAreaManualLayout !== null
          ? E.fromPartial(e.plotAreaManualLayout)
          : void 0),
      (t.pivot =
        e.pivot !== void 0 && e.pivot !== null
          ? aa.fromPartial(e.pivot)
          : void 0),
      (t.pivotOptions =
        e.pivotOptions !== void 0 && e.pivotOptions !== null
          ? sa.fromPartial(e.pivotOptions)
          : void 0),
      (t.pivotFormats = e.pivotFormats?.map((e) => la.fromPartial(e)) || []),
      (t.mapOptions =
        e.mapOptions !== void 0 && e.mapOptions !== null
          ? Mi.fromPartial(e.mapOptions)
          : void 0),
      (t.style =
        e.style !== void 0 && e.style !== null
          ? Ji.fromPartial(e.style)
          : void 0),
      (t.displayBlanksAs = e.displayBlanksAs ?? void 0),
      (t.showDlblsOverMax = e.showDlblsOverMax ?? void 0),
      (t.view3d =
        e.view3d !== void 0 && e.view3d !== null
          ? fa.fromPartial(e.view3d)
          : void 0),
      (t.barOptions =
        e.barOptions !== void 0 && e.barOptions !== null
          ? zr.fromPartial(e.barOptions)
          : void 0),
      (t.lineOptions =
        e.lineOptions !== void 0 && e.lineOptions !== null
          ? ii.fromPartial(e.lineOptions)
          : void 0),
      (t.areaOptions =
        e.areaOptions !== void 0 && e.areaOptions !== null
          ? oi.fromPartial(e.areaOptions)
          : void 0),
      (t.pieOptions =
        e.pieOptions !== void 0 && e.pieOptions !== null
          ? ci.fromPartial(e.pieOptions)
          : void 0),
      (t.ofPieOptions =
        e.ofPieOptions !== void 0 && e.ofPieOptions !== null
          ? ui.fromPartial(e.ofPieOptions)
          : void 0),
      (t.doughnutOptions =
        e.doughnutOptions !== void 0 && e.doughnutOptions !== null
          ? fi.fromPartial(e.doughnutOptions)
          : void 0),
      (t.scatterOptions =
        e.scatterOptions !== void 0 && e.scatterOptions !== null
          ? mi.fromPartial(e.scatterOptions)
          : void 0),
      (t.bubbleOptions =
        e.bubbleOptions !== void 0 && e.bubbleOptions !== null
          ? gi.fromPartial(e.bubbleOptions)
          : void 0),
      (t.radarOptions =
        e.radarOptions !== void 0 && e.radarOptions !== null
          ? vi.fromPartial(e.radarOptions)
          : void 0),
      (t.surfaceOptions =
        e.surfaceOptions !== void 0 && e.surfaceOptions !== null
          ? bi.fromPartial(e.surfaceOptions)
          : void 0),
      (t.chartGroups = e.chartGroups?.map((e) => Fr.fromPartial(e)) || []),
      (t.axes = e.axes?.map((e) => D.fromPartial(e)) || []),
      (t.treemapOptions =
        e.treemapOptions !== void 0 && e.treemapOptions !== null
          ? Ii.fromPartial(e.treemapOptions)
          : void 0),
      (t.boxWhiskerOptions =
        e.boxWhiskerOptions !== void 0 && e.boxWhiskerOptions !== null
          ? Ri.fromPartial(e.boxWhiskerOptions)
          : void 0),
      (t.histogramOptions =
        e.histogramOptions !== void 0 && e.histogramOptions !== null
          ? Bi.fromPartial(e.histogramOptions)
          : void 0),
      (t.waterfallOptions =
        e.waterfallOptions !== void 0 && e.waterfallOptions !== null
          ? Wi.fromPartial(e.waterfallOptions)
          : void 0),
      (t.funnelOptions =
        e.funnelOptions !== void 0 && e.funnelOptions !== null
          ? Ki.fromPartial(e.funnelOptions)
          : void 0),
      (t.titlePosition = e.titlePosition ?? void 0),
      (t.titleAlignment = e.titleAlignment ?? void 0),
      (t.titleOverlay = e.titleOverlay ?? void 0),
      (t.titleParagraphs =
        e.titleParagraphs?.map((e) => hr.fromPartial(e)) || []),
      (t.titleText =
        e.titleText !== void 0 && e.titleText !== null
          ? w.fromPartial(e.titleText)
          : void 0),
      (t.titleManualLayout =
        e.titleManualLayout !== void 0 && e.titleManualLayout !== null
          ? E.fromPartial(e.titleManualLayout)
          : void 0),
      (t.autoTitleDeleted = e.autoTitleDeleted ?? void 0),
      (t.userShapes = e.userShapes?.map((e) => pr.fromPartial(e)) || []),
      (t.externalData =
        e.externalData !== void 0 && e.externalData !== null
          ? Hi.fromPartial(e.externalData)
          : void 0),
      t
    );
  },
};
function ur() {
  return {
    showHorizontalBorder: void 0,
    showVerticalBorder: void 0,
    showOutlineBorder: void 0,
    showLegendKey: void 0,
    fill: void 0,
    stroke: void 0,
  };
}
const dr = {
  encode(e, t = new u()) {
    return (
      e.showHorizontalBorder !== void 0 &&
        t.uint32(16).bool(e.showHorizontalBorder),
      e.showVerticalBorder !== void 0 &&
        t.uint32(24).bool(e.showVerticalBorder),
      e.showOutlineBorder !== void 0 && t.uint32(32).bool(e.showOutlineBorder),
      e.showLegendKey !== void 0 && t.uint32(40).bool(e.showLegendKey),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(50).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(58).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ur();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 2:
          if (e !== 16) break;
          i.showHorizontalBorder = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.showVerticalBorder = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.showOutlineBorder = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.showLegendKey = n.bool();
          continue;
        case 6:
          if (e !== 50) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return dr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ur();
    return (
      (t.showHorizontalBorder = e.showHorizontalBorder ?? void 0),
      (t.showVerticalBorder = e.showVerticalBorder ?? void 0),
      (t.showOutlineBorder = e.showOutlineBorder ?? void 0),
      (t.showLegendKey = e.showLegendKey ?? void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      t
    );
  },
};
function fr() {
  return {
    kind: 0,
    fromX: void 0,
    fromY: void 0,
    toX: void 0,
    toY: void 0,
    textStyle: void 0,
    fill: void 0,
    stroke: void 0,
    textBody: void 0,
  };
}
const pr = {
  encode(e, t = new u()) {
    return (
      e.kind !== 0 && t.uint32(8).int32(e.kind),
      e.fromX !== void 0 && t.uint32(17).double(e.fromX),
      e.fromY !== void 0 && t.uint32(25).double(e.fromY),
      e.toX !== void 0 && t.uint32(33).double(e.toX),
      e.toY !== void 0 && t.uint32(41).double(e.toY),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(50).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(58).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(66).fork()).join(),
      e.textBody !== void 0 &&
        br.encode(e.textBody, t.uint32(74).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = fr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.kind = n.int32();
          continue;
        case 2:
          if (e !== 17) break;
          i.fromX = n.double();
          continue;
        case 3:
          if (e !== 25) break;
          i.fromY = n.double();
          continue;
        case 4:
          if (e !== 33) break;
          i.toX = n.double();
          continue;
        case 5:
          if (e !== 41) break;
          i.toY = n.double();
          continue;
        case 6:
          if (e !== 50) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.textBody = br.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return pr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = fr();
    return (
      (t.kind = e.kind ?? 0),
      (t.fromX = e.fromX ?? void 0),
      (t.fromY = e.fromY ?? void 0),
      (t.toX = e.toX ?? void 0),
      (t.toY = e.toY ?? void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.textBody =
        e.textBody !== void 0 && e.textBody !== null
          ? br.fromPartial(e.textBody)
          : void 0),
      t
    );
  },
};
function mr() {
  return { runs: [], textStyle: void 0, paragraphStyle: void 0 };
}
const hr = {
  encode(e, t = new u()) {
    for (let n of e.runs) _r.encode(n, t.uint32(10).fork()).join();
    return (
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join(),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = mr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.runs.push(_r.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return hr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = mr();
    return (
      (t.runs = e.runs?.map((e) => _r.fromPartial(e)) || []),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      t
    );
  },
};
function gr() {
  return { text: ``, textStyle: void 0 };
}
const _r = {
  encode(e, t = new u()) {
    return (
      e.text !== `` && t.uint32(10).string(e.text),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = gr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return _r.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = gr();
    return (
      (t.text = e.text ?? ``),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      t
    );
  },
};
function vr() {
  return {
    richText: void 0,
    stringReference: void 0,
    stringLiteral: void 0,
    textData: void 0,
  };
}
const w = {
  encode(e, t = new u()) {
    return (
      e.richText !== void 0 &&
        br.encode(e.richText, t.uint32(10).fork()).join(),
      e.stringReference !== void 0 &&
        Sr.encode(e.stringReference, t.uint32(18).fork()).join(),
      e.stringLiteral !== void 0 &&
        T.encode(e.stringLiteral, t.uint32(26).fork()).join(),
      e.textData !== void 0 &&
        Dr.encode(e.textData, t.uint32(34).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = vr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.richText = br.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.stringReference = Sr.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.stringLiteral = T.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.textData = Dr.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return w.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = vr();
    return (
      (t.richText =
        e.richText !== void 0 && e.richText !== null
          ? br.fromPartial(e.richText)
          : void 0),
      (t.stringReference =
        e.stringReference !== void 0 && e.stringReference !== null
          ? Sr.fromPartial(e.stringReference)
          : void 0),
      (t.stringLiteral =
        e.stringLiteral !== void 0 && e.stringLiteral !== null
          ? T.fromPartial(e.stringLiteral)
          : void 0),
      (t.textData =
        e.textData !== void 0 && e.textData !== null
          ? Dr.fromPartial(e.textData)
          : void 0),
      t
    );
  },
};
function yr() {
  return { paragraphs: [] };
}
const br = {
  encode(e, t = new u()) {
    for (let n of e.paragraphs) kr.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = yr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.paragraphs.push(kr.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return br.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = yr();
    return (
      (t.paragraphs = e.paragraphs?.map((e) => kr.fromPartial(e)) || []),
      t
    );
  },
};
function xr() {
  return { formula: void 0, cache: void 0 };
}
const Sr = {
  encode(e, t = new u()) {
    return (
      e.formula !== void 0 && t.uint32(10).string(e.formula),
      e.cache !== void 0 && T.encode(e.cache, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = xr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.formula = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.cache = T.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Sr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = xr();
    return (
      (t.formula = e.formula ?? void 0),
      (t.cache =
        e.cache !== void 0 && e.cache !== null
          ? T.fromPartial(e.cache)
          : void 0),
      t
    );
  },
};
function Cr() {
  return { pointCount: void 0, points: [] };
}
const T = {
  encode(e, t = new u()) {
    e.pointCount !== void 0 && t.uint32(8).uint32(e.pointCount);
    for (let n of e.points) Tr.encode(n, t.uint32(18).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Cr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.pointCount = n.uint32();
          continue;
        case 2:
          if (e !== 18) break;
          i.points.push(Tr.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return T.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Cr();
    return (
      (t.pointCount = e.pointCount ?? void 0),
      (t.points = e.points?.map((e) => Tr.fromPartial(e)) || []),
      t
    );
  },
};
function wr() {
  return { index: void 0, value: void 0 };
}
const Tr = {
  encode(e, t = new u()) {
    return (
      e.index !== void 0 && t.uint32(8).uint32(e.index),
      e.value !== void 0 && t.uint32(18).string(e.value),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = wr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.index = n.uint32();
          continue;
        case 2:
          if (e !== 18) break;
          i.value = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Tr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = wr();
    return ((t.index = e.index ?? void 0), (t.value = e.value ?? void 0), t);
  },
};
function Er() {
  return { formula: void 0, value: void 0 };
}
const Dr = {
  encode(e, t = new u()) {
    return (
      e.formula !== void 0 && t.uint32(10).string(e.formula),
      e.value !== void 0 && t.uint32(18).string(e.value),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Er();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.formula = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.value = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Dr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Er();
    return (
      (t.formula = e.formula ?? void 0),
      (t.value = e.value ?? void 0),
      t
    );
  },
};
function Or() {
  return { runs: [], textStyle: void 0, paragraphStyle: void 0 };
}
const kr = {
  encode(e, t = new u()) {
    for (let n of e.runs) jr.encode(n, t.uint32(10).fork()).join();
    return (
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join(),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Or();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.runs.push(jr.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return kr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Or();
    return (
      (t.runs = e.runs?.map((e) => jr.fromPartial(e)) || []),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      t
    );
  },
};
function Ar() {
  return { text: void 0, lineBreak: void 0, field: void 0, textStyle: void 0 };
}
const jr = {
  encode(e, t = new u()) {
    return (
      e.text !== void 0 && t.uint32(10).string(e.text),
      e.lineBreak !== void 0 && t.uint32(24).bool(e.lineBreak),
      e.field !== void 0 && Nr.encode(e.field, t.uint32(34).fork()).join(),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ar();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.lineBreak = n.bool();
          continue;
        case 4:
          if (e !== 34) break;
          i.field = Nr.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return jr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ar();
    return (
      (t.text = e.text ?? void 0),
      (t.lineBreak = e.lineBreak ?? void 0),
      (t.field =
        e.field !== void 0 && e.field !== null
          ? Nr.fromPartial(e.field)
          : void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      t
    );
  },
};
function Mr() {
  return { text: void 0, type: void 0, id: void 0 };
}
const Nr = {
  encode(e, t = new u()) {
    return (
      e.text !== void 0 && t.uint32(10).string(e.text),
      e.type !== void 0 && t.uint32(18).string(e.type),
      e.id !== void 0 && t.uint32(26).string(e.id),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Mr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.type = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.id = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Nr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Mr();
    return (
      (t.text = e.text ?? void 0),
      (t.type = e.type ?? void 0),
      (t.id = e.id ?? void 0),
      t
    );
  },
};
function Pr() {
  return {
    type: 0,
    series: [],
    dataLabels: void 0,
    barOptions: void 0,
    lineOptions: void 0,
    areaOptions: void 0,
    scatterOptions: void 0,
    bubbleOptions: void 0,
    radarOptions: void 0,
    axisIds: [],
  };
}
const Fr = {
  encode(e, t = new u()) {
    e.type !== 0 && t.uint32(8).int32(e.type);
    for (let n of e.series) Vr.encode(n, t.uint32(18).fork()).join();
    (e.dataLabels !== void 0 &&
      O.encode(e.dataLabels, t.uint32(26).fork()).join(),
      e.barOptions !== void 0 &&
        zr.encode(e.barOptions, t.uint32(34).fork()).join(),
      e.lineOptions !== void 0 &&
        ii.encode(e.lineOptions, t.uint32(42).fork()).join(),
      e.areaOptions !== void 0 &&
        oi.encode(e.areaOptions, t.uint32(50).fork()).join(),
      e.scatterOptions !== void 0 &&
        mi.encode(e.scatterOptions, t.uint32(66).fork()).join(),
      e.bubbleOptions !== void 0 &&
        gi.encode(e.bubbleOptions, t.uint32(74).fork()).join(),
      e.radarOptions !== void 0 &&
        vi.encode(e.radarOptions, t.uint32(82).fork()).join(),
      t.uint32(90).fork());
    for (let n of e.axisIds) t.uint32(n);
    return (t.join(), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Pr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.series.push(Vr.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 26) break;
          i.dataLabels = O.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.barOptions = zr.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.lineOptions = ii.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.areaOptions = oi.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.scatterOptions = mi.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.bubbleOptions = gi.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 82) break;
          i.radarOptions = vi.decode(n, n.uint32());
          continue;
        case 11:
          if (e === 88) {
            i.axisIds.push(n.uint32());
            continue;
          }
          if (e === 90) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.axisIds.push(n.uint32());
            continue;
          }
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Fr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Pr();
    return (
      (t.type = e.type ?? 0),
      (t.series = e.series?.map((e) => Vr.fromPartial(e)) || []),
      (t.dataLabels =
        e.dataLabels !== void 0 && e.dataLabels !== null
          ? O.fromPartial(e.dataLabels)
          : void 0),
      (t.barOptions =
        e.barOptions !== void 0 && e.barOptions !== null
          ? zr.fromPartial(e.barOptions)
          : void 0),
      (t.lineOptions =
        e.lineOptions !== void 0 && e.lineOptions !== null
          ? ii.fromPartial(e.lineOptions)
          : void 0),
      (t.areaOptions =
        e.areaOptions !== void 0 && e.areaOptions !== null
          ? oi.fromPartial(e.areaOptions)
          : void 0),
      (t.scatterOptions =
        e.scatterOptions !== void 0 && e.scatterOptions !== null
          ? mi.fromPartial(e.scatterOptions)
          : void 0),
      (t.bubbleOptions =
        e.bubbleOptions !== void 0 && e.bubbleOptions !== null
          ? gi.fromPartial(e.bubbleOptions)
          : void 0),
      (t.radarOptions =
        e.radarOptions !== void 0 && e.radarOptions !== null
          ? vi.fromPartial(e.radarOptions)
          : void 0),
      (t.axisIds = e.axisIds?.map((e) => e) || []),
      t
    );
  },
};
function Ir() {
  return {
    position: 0,
    overlay: void 0,
    textStyle: void 0,
    fill: void 0,
    stroke: void 0,
    manualLayout: void 0,
    deletedEntryIndices: [],
  };
}
const Lr = {
  encode(e, t = new u()) {
    (e.position !== 0 && t.uint32(8).int32(e.position),
      e.overlay !== void 0 && t.uint32(16).bool(e.overlay),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(26).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(34).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(42).fork()).join(),
      e.manualLayout !== void 0 &&
        E.encode(e.manualLayout, t.uint32(50).fork()).join(),
      t.uint32(58).fork());
    for (let n of e.deletedEntryIndices) t.uint32(n);
    return (t.join(), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ir();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.position = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.overlay = n.bool();
          continue;
        case 3:
          if (e !== 26) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.manualLayout = E.decode(n, n.uint32());
          continue;
        case 7:
          if (e === 56) {
            i.deletedEntryIndices.push(n.uint32());
            continue;
          }
          if (e === 58) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.deletedEntryIndices.push(n.uint32());
            continue;
          }
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Lr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ir();
    return (
      (t.position = e.position ?? 0),
      (t.overlay = e.overlay ?? void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.manualLayout =
        e.manualLayout !== void 0 && e.manualLayout !== null
          ? E.fromPartial(e.manualLayout)
          : void 0),
      (t.deletedEntryIndices = e.deletedEntryIndices?.map((e) => e) || []),
      t
    );
  },
};
function Rr() {
  return {
    direction: void 0,
    grouping: void 0,
    varyColors: void 0,
    gapWidth: void 0,
    overlap: void 0,
    gapDepth: void 0,
    bar3dShape: void 0,
  };
}
const zr = {
  encode(e, t = new u()) {
    return (
      e.direction !== void 0 && t.uint32(8).int32(e.direction),
      e.grouping !== void 0 && t.uint32(16).int32(e.grouping),
      e.varyColors !== void 0 && t.uint32(24).bool(e.varyColors),
      e.gapWidth !== void 0 && t.uint32(32).uint32(e.gapWidth),
      e.overlap !== void 0 && t.uint32(40).sint32(e.overlap),
      e.gapDepth !== void 0 && t.uint32(48).uint32(e.gapDepth),
      e.bar3dShape !== void 0 && t.uint32(56).int32(e.bar3dShape),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Rr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.direction = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.grouping = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.varyColors = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.gapWidth = n.uint32();
          continue;
        case 5:
          if (e !== 40) break;
          i.overlap = n.sint32();
          continue;
        case 6:
          if (e !== 48) break;
          i.gapDepth = n.uint32();
          continue;
        case 7:
          if (e !== 56) break;
          i.bar3dShape = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return zr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Rr();
    return (
      (t.direction = e.direction ?? void 0),
      (t.grouping = e.grouping ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      (t.gapWidth = e.gapWidth ?? void 0),
      (t.overlap = e.overlap ?? void 0),
      (t.gapDepth = e.gapDepth ?? void 0),
      (t.bar3dShape = e.bar3dShape ?? void 0),
      t
    );
  },
};
function Br() {
  return {
    id: void 0,
    name: ``,
    values: [],
    formula: ``,
    stringCache: ``,
    categories: [],
    categoryFormula: ``,
    fill: void 0,
    stroke: void 0,
    points: [],
    valuesFormatCode: void 0,
    categoryFormatCode: void 0,
    invertIfNegative: void 0,
    uniqueId: void 0,
    explosion: void 0,
    marker: void 0,
    xValues: [],
    xFormula: ``,
    xValuesFormatCode: void 0,
    bubbleSizes: [],
    bubbleSizeFormula: ``,
    categoryPaths: [],
    dataLabels: void 0,
    dataLabelOverrides: [],
    trendlines: [],
    errorBars: [],
    ownerIndex: void 0,
    axisIds: [],
    categoryIndices: [],
    categoryPointCount: void 0,
    valueIndices: [],
    valuePointCount: void 0,
    bubbleSizesFormatCode: void 0,
    smooth: void 0,
    hidden: void 0,
  };
}
const Vr = {
  encode(e, t = new u()) {
    (e.id !== void 0 && t.uint32(66).string(e.id),
      e.name !== `` && t.uint32(10).string(e.name),
      t.uint32(18).fork());
    for (let n of e.values) t.double(n);
    (t.join(),
      e.formula !== `` && t.uint32(26).string(e.formula),
      e.stringCache !== `` && t.uint32(34).string(e.stringCache));
    for (let n of e.categories) t.uint32(42).string(n);
    (e.categoryFormula !== `` && t.uint32(50).string(e.categoryFormula),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(58).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(74).fork()).join());
    for (let n of e.points) Si.encode(n, t.uint32(82).fork()).join();
    (e.valuesFormatCode !== void 0 && t.uint32(90).string(e.valuesFormatCode),
      e.categoryFormatCode !== void 0 &&
        t.uint32(98).string(e.categoryFormatCode),
      e.invertIfNegative !== void 0 && t.uint32(104).bool(e.invertIfNegative),
      e.uniqueId !== void 0 && t.uint32(114).string(e.uniqueId),
      e.explosion !== void 0 && t.uint32(120).uint32(e.explosion),
      e.marker !== void 0 && A.encode(e.marker, t.uint32(130).fork()).join(),
      t.uint32(138).fork());
    for (let n of e.xValues) t.double(n);
    (t.join(),
      e.xFormula !== `` && t.uint32(146).string(e.xFormula),
      e.xValuesFormatCode !== void 0 &&
        t.uint32(154).string(e.xValuesFormatCode),
      t.uint32(162).fork());
    for (let n of e.bubbleSizes) t.double(n);
    (t.join(),
      e.bubbleSizeFormula !== `` && t.uint32(170).string(e.bubbleSizeFormula));
    for (let n of e.categoryPaths) Pi.encode(n, t.uint32(178).fork()).join();
    e.dataLabels !== void 0 &&
      O.encode(e.dataLabels, t.uint32(186).fork()).join();
    for (let n of e.dataLabelOverrides)
      Ai.encode(n, t.uint32(194).fork()).join();
    for (let n of e.trendlines) Qr.encode(n, t.uint32(202).fork()).join();
    for (let n of e.errorBars) Ur.encode(n, t.uint32(210).fork()).join();
    (e.ownerIndex !== void 0 && t.uint32(216).uint32(e.ownerIndex),
      t.uint32(226).fork());
    for (let n of e.axisIds) t.uint32(n);
    (t.join(), t.uint32(234).fork());
    for (let n of e.categoryIndices) t.uint32(n);
    (t.join(),
      e.categoryPointCount !== void 0 &&
        t.uint32(240).uint32(e.categoryPointCount),
      t.uint32(250).fork());
    for (let n of e.valueIndices) t.uint32(n);
    return (
      t.join(),
      e.valuePointCount !== void 0 && t.uint32(256).uint32(e.valuePointCount),
      e.bubbleSizesFormatCode !== void 0 &&
        t.uint32(266).string(e.bubbleSizesFormatCode),
      e.smooth !== void 0 && t.uint32(272).bool(e.smooth),
      e.hidden !== void 0 && t.uint32(280).bool(e.hidden),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Br();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 8:
          if (e !== 66) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e === 17) {
            i.values.push(n.double());
            continue;
          }
          if (e === 18) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.values.push(n.double());
            continue;
          }
          break;
        case 3:
          if (e !== 26) break;
          i.formula = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.stringCache = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.categories.push(n.string());
          continue;
        case 6:
          if (e !== 50) break;
          i.categoryFormula = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 82) break;
          i.points.push(Si.decode(n, n.uint32()));
          continue;
        case 11:
          if (e !== 90) break;
          i.valuesFormatCode = n.string();
          continue;
        case 12:
          if (e !== 98) break;
          i.categoryFormatCode = n.string();
          continue;
        case 13:
          if (e !== 104) break;
          i.invertIfNegative = n.bool();
          continue;
        case 14:
          if (e !== 114) break;
          i.uniqueId = n.string();
          continue;
        case 15:
          if (e !== 120) break;
          i.explosion = n.uint32();
          continue;
        case 16:
          if (e !== 130) break;
          i.marker = A.decode(n, n.uint32());
          continue;
        case 17:
          if (e === 137) {
            i.xValues.push(n.double());
            continue;
          }
          if (e === 138) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.xValues.push(n.double());
            continue;
          }
          break;
        case 18:
          if (e !== 146) break;
          i.xFormula = n.string();
          continue;
        case 19:
          if (e !== 154) break;
          i.xValuesFormatCode = n.string();
          continue;
        case 20:
          if (e === 161) {
            i.bubbleSizes.push(n.double());
            continue;
          }
          if (e === 162) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.bubbleSizes.push(n.double());
            continue;
          }
          break;
        case 21:
          if (e !== 170) break;
          i.bubbleSizeFormula = n.string();
          continue;
        case 22:
          if (e !== 178) break;
          i.categoryPaths.push(Pi.decode(n, n.uint32()));
          continue;
        case 23:
          if (e !== 186) break;
          i.dataLabels = O.decode(n, n.uint32());
          continue;
        case 24:
          if (e !== 194) break;
          i.dataLabelOverrides.push(Ai.decode(n, n.uint32()));
          continue;
        case 25:
          if (e !== 202) break;
          i.trendlines.push(Qr.decode(n, n.uint32()));
          continue;
        case 26:
          if (e !== 210) break;
          i.errorBars.push(Ur.decode(n, n.uint32()));
          continue;
        case 27:
          if (e !== 216) break;
          i.ownerIndex = n.uint32();
          continue;
        case 28:
          if (e === 224) {
            i.axisIds.push(n.uint32());
            continue;
          }
          if (e === 226) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.axisIds.push(n.uint32());
            continue;
          }
          break;
        case 29:
          if (e === 232) {
            i.categoryIndices.push(n.uint32());
            continue;
          }
          if (e === 234) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.categoryIndices.push(n.uint32());
            continue;
          }
          break;
        case 30:
          if (e !== 240) break;
          i.categoryPointCount = n.uint32();
          continue;
        case 31:
          if (e === 248) {
            i.valueIndices.push(n.uint32());
            continue;
          }
          if (e === 250) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.valueIndices.push(n.uint32());
            continue;
          }
          break;
        case 32:
          if (e !== 256) break;
          i.valuePointCount = n.uint32();
          continue;
        case 33:
          if (e !== 266) break;
          i.bubbleSizesFormatCode = n.string();
          continue;
        case 34:
          if (e !== 272) break;
          i.smooth = n.bool();
          continue;
        case 35:
          if (e !== 280) break;
          i.hidden = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Vr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Br();
    return (
      (t.id = e.id ?? void 0),
      (t.name = e.name ?? ``),
      (t.values = e.values?.map((e) => e) || []),
      (t.formula = e.formula ?? ``),
      (t.stringCache = e.stringCache ?? ``),
      (t.categories = e.categories?.map((e) => e) || []),
      (t.categoryFormula = e.categoryFormula ?? ``),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.points = e.points?.map((e) => Si.fromPartial(e)) || []),
      (t.valuesFormatCode = e.valuesFormatCode ?? void 0),
      (t.categoryFormatCode = e.categoryFormatCode ?? void 0),
      (t.invertIfNegative = e.invertIfNegative ?? void 0),
      (t.uniqueId = e.uniqueId ?? void 0),
      (t.explosion = e.explosion ?? void 0),
      (t.marker =
        e.marker !== void 0 && e.marker !== null
          ? A.fromPartial(e.marker)
          : void 0),
      (t.xValues = e.xValues?.map((e) => e) || []),
      (t.xFormula = e.xFormula ?? ``),
      (t.xValuesFormatCode = e.xValuesFormatCode ?? void 0),
      (t.bubbleSizes = e.bubbleSizes?.map((e) => e) || []),
      (t.bubbleSizeFormula = e.bubbleSizeFormula ?? ``),
      (t.categoryPaths = e.categoryPaths?.map((e) => Pi.fromPartial(e)) || []),
      (t.dataLabels =
        e.dataLabels !== void 0 && e.dataLabels !== null
          ? O.fromPartial(e.dataLabels)
          : void 0),
      (t.dataLabelOverrides =
        e.dataLabelOverrides?.map((e) => Ai.fromPartial(e)) || []),
      (t.trendlines = e.trendlines?.map((e) => Qr.fromPartial(e)) || []),
      (t.errorBars = e.errorBars?.map((e) => Ur.fromPartial(e)) || []),
      (t.ownerIndex = e.ownerIndex ?? void 0),
      (t.axisIds = e.axisIds?.map((e) => e) || []),
      (t.categoryIndices = e.categoryIndices?.map((e) => e) || []),
      (t.categoryPointCount = e.categoryPointCount ?? void 0),
      (t.valueIndices = e.valueIndices?.map((e) => e) || []),
      (t.valuePointCount = e.valuePointCount ?? void 0),
      (t.bubbleSizesFormatCode = e.bubbleSizesFormatCode ?? void 0),
      (t.smooth = e.smooth ?? void 0),
      (t.hidden = e.hidden ?? void 0),
      t
    );
  },
};
function Hr() {
  return {
    direction: 0,
    type: 0,
    valueType: 0,
    noEndCap: void 0,
    value: void 0,
    fill: void 0,
    stroke: void 0,
    plus: void 0,
    minus: void 0,
  };
}
const Ur = {
  encode(e, t = new u()) {
    return (
      e.direction !== 0 && t.uint32(8).int32(e.direction),
      e.type !== 0 && t.uint32(16).int32(e.type),
      e.valueType !== 0 && t.uint32(24).int32(e.valueType),
      e.noEndCap !== void 0 && t.uint32(32).bool(e.noEndCap),
      e.value !== void 0 && t.uint32(41).double(e.value),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(50).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(58).fork()).join(),
      e.plus !== void 0 && Gr.encode(e.plus, t.uint32(66).fork()).join(),
      e.minus !== void 0 && Gr.encode(e.minus, t.uint32(74).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Hr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.direction = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.type = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.valueType = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.noEndCap = n.bool();
          continue;
        case 5:
          if (e !== 41) break;
          i.value = n.double();
          continue;
        case 6:
          if (e !== 50) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.plus = Gr.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.minus = Gr.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ur.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Hr();
    return (
      (t.direction = e.direction ?? 0),
      (t.type = e.type ?? 0),
      (t.valueType = e.valueType ?? 0),
      (t.noEndCap = e.noEndCap ?? void 0),
      (t.value = e.value ?? void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.plus =
        e.plus !== void 0 && e.plus !== null ? Gr.fromPartial(e.plus) : void 0),
      (t.minus =
        e.minus !== void 0 && e.minus !== null
          ? Gr.fromPartial(e.minus)
          : void 0),
      t
    );
  },
};
function Wr() {
  return { values: [], formula: ``, valuesFormatCode: void 0 };
}
const Gr = {
  encode(e, t = new u()) {
    t.uint32(10).fork();
    for (let n of e.values) t.double(n);
    return (
      t.join(),
      e.formula !== `` && t.uint32(18).string(e.formula),
      e.valuesFormatCode !== void 0 && t.uint32(26).string(e.valuesFormatCode),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Wr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e === 9) {
            i.values.push(n.double());
            continue;
          }
          if (e === 10) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.values.push(n.double());
            continue;
          }
          break;
        case 2:
          if (e !== 18) break;
          i.formula = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.valuesFormatCode = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Gr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Wr();
    return (
      (t.values = e.values?.map((e) => e) || []),
      (t.formula = e.formula ?? ``),
      (t.valuesFormatCode = e.valuesFormatCode ?? void 0),
      t
    );
  },
};
function Kr() {
  return {
    x: void 0,
    y: void 0,
    w: void 0,
    h: void 0,
    layoutTarget: void 0,
    xMode: void 0,
    yMode: void 0,
    wMode: void 0,
    hMode: void 0,
  };
}
const E = {
  encode(e, t = new u()) {
    return (
      e.x !== void 0 && t.uint32(9).double(e.x),
      e.y !== void 0 && t.uint32(17).double(e.y),
      e.w !== void 0 && t.uint32(25).double(e.w),
      e.h !== void 0 && t.uint32(33).double(e.h),
      e.layoutTarget !== void 0 && t.uint32(40).int32(e.layoutTarget),
      e.xMode !== void 0 && t.uint32(48).int32(e.xMode),
      e.yMode !== void 0 && t.uint32(56).int32(e.yMode),
      e.wMode !== void 0 && t.uint32(64).int32(e.wMode),
      e.hMode !== void 0 && t.uint32(72).int32(e.hMode),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Kr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 9) break;
          i.x = n.double();
          continue;
        case 2:
          if (e !== 17) break;
          i.y = n.double();
          continue;
        case 3:
          if (e !== 25) break;
          i.w = n.double();
          continue;
        case 4:
          if (e !== 33) break;
          i.h = n.double();
          continue;
        case 5:
          if (e !== 40) break;
          i.layoutTarget = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.xMode = n.int32();
          continue;
        case 7:
          if (e !== 56) break;
          i.yMode = n.int32();
          continue;
        case 8:
          if (e !== 64) break;
          i.wMode = n.int32();
          continue;
        case 9:
          if (e !== 72) break;
          i.hMode = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return E.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Kr();
    return (
      (t.x = e.x ?? void 0),
      (t.y = e.y ?? void 0),
      (t.w = e.w ?? void 0),
      (t.h = e.h ?? void 0),
      (t.layoutTarget = e.layoutTarget ?? void 0),
      (t.xMode = e.xMode ?? void 0),
      (t.yMode = e.yMode ?? void 0),
      (t.wMode = e.wMode ?? void 0),
      (t.hMode = e.hMode ?? void 0),
      t
    );
  },
};
function qr() {
  return {
    text: void 0,
    numberFormatCode: void 0,
    numberFormatSourceLinked: void 0,
    manualLayout: void 0,
    textStyle: void 0,
    fill: void 0,
    stroke: void 0,
    textRuns: [],
  };
}
const Jr = {
  encode(e, t = new u()) {
    (e.text !== void 0 && t.uint32(10).string(e.text),
      e.numberFormatCode !== void 0 && t.uint32(18).string(e.numberFormatCode),
      e.numberFormatSourceLinked !== void 0 &&
        t.uint32(24).bool(e.numberFormatSourceLinked),
      e.manualLayout !== void 0 &&
        E.encode(e.manualLayout, t.uint32(34).fork()).join(),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(42).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(50).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(58).fork()).join());
    for (let n of e.textRuns) Xr.encode(n, t.uint32(66).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = qr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.numberFormatCode = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.numberFormatSourceLinked = n.bool();
          continue;
        case 4:
          if (e !== 34) break;
          i.manualLayout = E.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.textRuns.push(Xr.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Jr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = qr();
    return (
      (t.text = e.text ?? void 0),
      (t.numberFormatCode = e.numberFormatCode ?? void 0),
      (t.numberFormatSourceLinked = e.numberFormatSourceLinked ?? void 0),
      (t.manualLayout =
        e.manualLayout !== void 0 && e.manualLayout !== null
          ? E.fromPartial(e.manualLayout)
          : void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.textRuns = e.textRuns?.map((e) => Xr.fromPartial(e)) || []),
      t
    );
  },
};
function Yr() {
  return { text: ``, textStyle: void 0 };
}
const Xr = {
  encode(e, t = new u()) {
    return (
      e.text !== `` && t.uint32(10).string(e.text),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Yr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Xr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Yr();
    return (
      (t.text = e.text ?? ``),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      t
    );
  },
};
function Zr() {
  return {
    type: 0,
    name: void 0,
    order: void 0,
    period: void 0,
    forward: void 0,
    backward: void 0,
    intercept: void 0,
    displayEquation: void 0,
    displayRSquared: void 0,
    stroke: void 0,
    label: void 0,
  };
}
const Qr = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.name !== void 0 && t.uint32(18).string(e.name),
      e.order !== void 0 && t.uint32(24).uint32(e.order),
      e.period !== void 0 && t.uint32(32).uint32(e.period),
      e.forward !== void 0 && t.uint32(41).double(e.forward),
      e.backward !== void 0 && t.uint32(49).double(e.backward),
      e.intercept !== void 0 && t.uint32(57).double(e.intercept),
      e.displayEquation !== void 0 && t.uint32(64).bool(e.displayEquation),
      e.displayRSquared !== void 0 && t.uint32(72).bool(e.displayRSquared),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(82).fork()).join(),
      e.label !== void 0 && Jr.encode(e.label, t.uint32(90).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Zr();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.name = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.order = n.uint32();
          continue;
        case 4:
          if (e !== 32) break;
          i.period = n.uint32();
          continue;
        case 5:
          if (e !== 41) break;
          i.forward = n.double();
          continue;
        case 6:
          if (e !== 49) break;
          i.backward = n.double();
          continue;
        case 7:
          if (e !== 57) break;
          i.intercept = n.double();
          continue;
        case 8:
          if (e !== 64) break;
          i.displayEquation = n.bool();
          continue;
        case 9:
          if (e !== 72) break;
          i.displayRSquared = n.bool();
          continue;
        case 10:
          if (e !== 82) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.label = Jr.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Qr.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Zr();
    return (
      (t.type = e.type ?? 0),
      (t.name = e.name ?? void 0),
      (t.order = e.order ?? void 0),
      (t.period = e.period ?? void 0),
      (t.forward = e.forward ?? void 0),
      (t.backward = e.backward ?? void 0),
      (t.intercept = e.intercept ?? void 0),
      (t.displayEquation = e.displayEquation ?? void 0),
      (t.displayRSquared = e.displayRSquared ?? void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.label =
        e.label !== void 0 && e.label !== null
          ? Jr.fromPartial(e.label)
          : void 0),
      t
    );
  },
};
function $r() {
  return { fill: void 0, stroke: void 0 };
}
const ei = {
  encode(e, t = new u()) {
    return (
      e.fill !== void 0 && g.encode(e.fill, t.uint32(10).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = $r();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ei.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = $r();
    return (
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      t
    );
  },
};
function ti() {
  return { gapWidth: void 0, upBars: void 0, downBars: void 0 };
}
const ni = {
  encode(e, t = new u()) {
    return (
      e.gapWidth !== void 0 && t.uint32(8).uint32(e.gapWidth),
      e.upBars !== void 0 && ei.encode(e.upBars, t.uint32(18).fork()).join(),
      e.downBars !== void 0 &&
        ei.encode(e.downBars, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ti();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.gapWidth = n.uint32();
          continue;
        case 2:
          if (e !== 18) break;
          i.upBars = ei.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.downBars = ei.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ni.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ti();
    return (
      (t.gapWidth = e.gapWidth ?? void 0),
      (t.upBars =
        e.upBars !== void 0 && e.upBars !== null
          ? ei.fromPartial(e.upBars)
          : void 0),
      (t.downBars =
        e.downBars !== void 0 && e.downBars !== null
          ? ei.fromPartial(e.downBars)
          : void 0),
      t
    );
  },
};
function ri() {
  return {
    grouping: void 0,
    smooth: void 0,
    varyColors: void 0,
    upDownBars: void 0,
    highLowLine: void 0,
    gapDepth: void 0,
  };
}
const ii = {
  encode(e, t = new u()) {
    return (
      e.grouping !== void 0 && t.uint32(8).int32(e.grouping),
      e.smooth !== void 0 && t.uint32(16).bool(e.smooth),
      e.varyColors !== void 0 && t.uint32(24).bool(e.varyColors),
      e.upDownBars !== void 0 &&
        ni.encode(e.upDownBars, t.uint32(34).fork()).join(),
      e.highLowLine !== void 0 &&
        x.encode(e.highLowLine, t.uint32(42).fork()).join(),
      e.gapDepth !== void 0 && t.uint32(48).uint32(e.gapDepth),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ri();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.grouping = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.smooth = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.varyColors = n.bool();
          continue;
        case 4:
          if (e !== 34) break;
          i.upDownBars = ni.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.highLowLine = x.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 48) break;
          i.gapDepth = n.uint32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ii.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ri();
    return (
      (t.grouping = e.grouping ?? void 0),
      (t.smooth = e.smooth ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      (t.upDownBars =
        e.upDownBars !== void 0 && e.upDownBars !== null
          ? ni.fromPartial(e.upDownBars)
          : void 0),
      (t.highLowLine =
        e.highLowLine !== void 0 && e.highLowLine !== null
          ? x.fromPartial(e.highLowLine)
          : void 0),
      (t.gapDepth = e.gapDepth ?? void 0),
      t
    );
  },
};
function ai() {
  return { grouping: void 0, varyColors: void 0, gapDepth: void 0 };
}
const oi = {
  encode(e, t = new u()) {
    return (
      e.grouping !== void 0 && t.uint32(8).int32(e.grouping),
      e.varyColors !== void 0 && t.uint32(16).bool(e.varyColors),
      e.gapDepth !== void 0 && t.uint32(24).uint32(e.gapDepth),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ai();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.grouping = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.varyColors = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.gapDepth = n.uint32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return oi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ai();
    return (
      (t.grouping = e.grouping ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      (t.gapDepth = e.gapDepth ?? void 0),
      t
    );
  },
};
function si() {
  return { firstSliceAngle: void 0, varyColors: void 0 };
}
const ci = {
  encode(e, t = new u()) {
    return (
      e.firstSliceAngle !== void 0 && t.uint32(8).uint32(e.firstSliceAngle),
      e.varyColors !== void 0 && t.uint32(16).bool(e.varyColors),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = si();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.firstSliceAngle = n.uint32();
          continue;
        case 2:
          if (e !== 16) break;
          i.varyColors = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ci.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = si();
    return (
      (t.firstSliceAngle = e.firstSliceAngle ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      t
    );
  },
};
function li() {
  return {
    ofPieType: void 0,
    splitType: void 0,
    splitPosition: void 0,
    gapWidth: void 0,
    secondPieSize: void 0,
    secondaryIndices: [],
    varyColors: void 0,
    serLines: [],
  };
}
const ui = {
  encode(e, t = new u()) {
    (e.ofPieType !== void 0 && t.uint32(8).int32(e.ofPieType),
      e.splitType !== void 0 && t.uint32(16).int32(e.splitType),
      e.splitPosition !== void 0 && t.uint32(25).double(e.splitPosition),
      e.gapWidth !== void 0 && t.uint32(32).uint32(e.gapWidth),
      e.secondPieSize !== void 0 && t.uint32(40).uint32(e.secondPieSize),
      t.uint32(50).fork());
    for (let n of e.secondaryIndices) t.uint32(n);
    (t.join(), e.varyColors !== void 0 && t.uint32(56).bool(e.varyColors));
    for (let n of e.serLines) x.encode(n, t.uint32(66).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = li();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.ofPieType = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.splitType = n.int32();
          continue;
        case 3:
          if (e !== 25) break;
          i.splitPosition = n.double();
          continue;
        case 4:
          if (e !== 32) break;
          i.gapWidth = n.uint32();
          continue;
        case 5:
          if (e !== 40) break;
          i.secondPieSize = n.uint32();
          continue;
        case 6:
          if (e === 48) {
            i.secondaryIndices.push(n.uint32());
            continue;
          }
          if (e === 50) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.secondaryIndices.push(n.uint32());
            continue;
          }
          break;
        case 7:
          if (e !== 56) break;
          i.varyColors = n.bool();
          continue;
        case 8:
          if (e !== 66) break;
          i.serLines.push(x.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ui.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = li();
    return (
      (t.ofPieType = e.ofPieType ?? void 0),
      (t.splitType = e.splitType ?? void 0),
      (t.splitPosition = e.splitPosition ?? void 0),
      (t.gapWidth = e.gapWidth ?? void 0),
      (t.secondPieSize = e.secondPieSize ?? void 0),
      (t.secondaryIndices = e.secondaryIndices?.map((e) => e) || []),
      (t.varyColors = e.varyColors ?? void 0),
      (t.serLines = e.serLines?.map((e) => x.fromPartial(e)) || []),
      t
    );
  },
};
function di() {
  return { holeSize: void 0, firstSliceAngle: void 0, varyColors: void 0 };
}
const fi = {
  encode(e, t = new u()) {
    return (
      e.holeSize !== void 0 && t.uint32(8).uint32(e.holeSize),
      e.firstSliceAngle !== void 0 && t.uint32(16).uint32(e.firstSliceAngle),
      e.varyColors !== void 0 && t.uint32(24).bool(e.varyColors),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = di();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.holeSize = n.uint32();
          continue;
        case 2:
          if (e !== 16) break;
          i.firstSliceAngle = n.uint32();
          continue;
        case 3:
          if (e !== 24) break;
          i.varyColors = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return fi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = di();
    return (
      (t.holeSize = e.holeSize ?? void 0),
      (t.firstSliceAngle = e.firstSliceAngle ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      t
    );
  },
};
function pi() {
  return { style: void 0, varyColors: void 0 };
}
const mi = {
  encode(e, t = new u()) {
    return (
      e.style !== void 0 && t.uint32(8).int32(e.style),
      e.varyColors !== void 0 && t.uint32(16).bool(e.varyColors),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = pi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.style = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.varyColors = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return mi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = pi();
    return (
      (t.style = e.style ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      t
    );
  },
};
function hi() {
  return {
    is3d: void 0,
    scale: void 0,
    showNegative: void 0,
    varyColors: void 0,
    sizeRepresents: void 0,
  };
}
const gi = {
  encode(e, t = new u()) {
    return (
      e.is3d !== void 0 && t.uint32(8).bool(e.is3d),
      e.scale !== void 0 && t.uint32(16).uint32(e.scale),
      e.showNegative !== void 0 && t.uint32(24).bool(e.showNegative),
      e.varyColors !== void 0 && t.uint32(32).bool(e.varyColors),
      e.sizeRepresents !== void 0 && t.uint32(40).int32(e.sizeRepresents),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = hi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.is3d = n.bool();
          continue;
        case 2:
          if (e !== 16) break;
          i.scale = n.uint32();
          continue;
        case 3:
          if (e !== 24) break;
          i.showNegative = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.varyColors = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.sizeRepresents = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return gi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = hi();
    return (
      (t.is3d = e.is3d ?? void 0),
      (t.scale = e.scale ?? void 0),
      (t.showNegative = e.showNegative ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      (t.sizeRepresents = e.sizeRepresents ?? void 0),
      t
    );
  },
};
function _i() {
  return { style: void 0, varyColors: void 0 };
}
const vi = {
  encode(e, t = new u()) {
    return (
      e.style !== void 0 && t.uint32(8).int32(e.style),
      e.varyColors !== void 0 && t.uint32(16).bool(e.varyColors),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = _i();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.style = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.varyColors = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return vi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = _i();
    return (
      (t.style = e.style ?? void 0),
      (t.varyColors = e.varyColors ?? void 0),
      t
    );
  },
};
function yi() {
  return { wireframe: void 0 };
}
const bi = {
  encode(e, t = new u()) {
    return (e.wireframe !== void 0 && t.uint32(8).bool(e.wireframe), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = yi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.wireframe = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return bi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = yi();
    return ((t.wireframe = e.wireframe ?? void 0), t);
  },
};
function xi() {
  return {
    idx: 0,
    fill: void 0,
    stroke: void 0,
    explosion: void 0,
    outerShadow: void 0,
    marker: void 0,
  };
}
const Si = {
  encode(e, t = new u()) {
    return (
      e.idx !== 0 && t.uint32(8).int32(e.idx),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(18).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(26).fork()).join(),
      e.explosion !== void 0 && t.uint32(32).uint32(e.explosion),
      e.outerShadow !== void 0 &&
        Mt.encode(e.outerShadow, t.uint32(42).fork()).join(),
      e.marker !== void 0 && A.encode(e.marker, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = xi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.idx = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 32) break;
          i.explosion = n.uint32();
          continue;
        case 5:
          if (e !== 42) break;
          i.outerShadow = Mt.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.marker = A.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Si.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = xi();
    return (
      (t.idx = e.idx ?? 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.explosion = e.explosion ?? void 0),
      (t.outerShadow =
        e.outerShadow !== void 0 && e.outerShadow !== null
          ? Mt.fromPartial(e.outerShadow)
          : void 0),
      (t.marker =
        e.marker !== void 0 && e.marker !== null
          ? A.fromPartial(e.marker)
          : void 0),
      t
    );
  },
};
function Ci() {
  return { builtInUnit: void 0, customUnit: void 0, label: void 0 };
}
const wi = {
  encode(e, t = new u()) {
    return (
      e.builtInUnit !== void 0 && t.uint32(8).int32(e.builtInUnit),
      e.customUnit !== void 0 && t.uint32(17).double(e.customUnit),
      e.label !== void 0 && Ei.encode(e.label, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ci();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.builtInUnit = n.int32();
          continue;
        case 2:
          if (e !== 17) break;
          i.customUnit = n.double();
          continue;
        case 3:
          if (e !== 26) break;
          i.label = Ei.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return wi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ci();
    return (
      (t.builtInUnit = e.builtInUnit ?? void 0),
      (t.customUnit = e.customUnit ?? void 0),
      (t.label =
        e.label !== void 0 && e.label !== null
          ? Ei.fromPartial(e.label)
          : void 0),
      t
    );
  },
};
function Ti() {
  return {
    textStyle: void 0,
    manualLayout: void 0,
    fill: void 0,
    stroke: void 0,
    chartText: void 0,
  };
}
const Ei = {
  encode(e, t = new u()) {
    return (
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(10).fork()).join(),
      e.manualLayout !== void 0 &&
        E.encode(e.manualLayout, t.uint32(18).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(26).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(34).fork()).join(),
      e.chartText !== void 0 &&
        w.encode(e.chartText, t.uint32(42).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ti();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.manualLayout = E.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.chartText = w.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ei.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ti();
    return (
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.manualLayout =
        e.manualLayout !== void 0 && e.manualLayout !== null
          ? E.fromPartial(e.manualLayout)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.chartText =
        e.chartText !== void 0 && e.chartText !== null
          ? w.fromPartial(e.chartText)
          : void 0),
      t
    );
  },
};
function Di() {
  return {
    textStyle: void 0,
    line: void 0,
    min: void 0,
    max: void 0,
    majorGridlines: void 0,
    minorGridlines: void 0,
    numberFormatCode: void 0,
    numberFormatSourceLinked: void 0,
    majorUnit: void 0,
    minorUnit: void 0,
    position: void 0,
    orientation: void 0,
    majorTickMark: void 0,
    minorTickMark: void 0,
    tickLabelPosition: void 0,
    crossBetween: void 0,
    crosses: void 0,
    crossValue: void 0,
    deleted: void 0,
    title: void 0,
    titleTextStyle: void 0,
    tickLabelInterval: void 0,
    tickMarkInterval: void 0,
    id: void 0,
    kind: void 0,
    crossingAxisId: void 0,
    categoryGapWidth: void 0,
    unit: void 0,
    logBase: void 0,
    baseTimeUnit: void 0,
    majorTimeUnit: void 0,
    minorTimeUnit: void 0,
    titleManualLayout: void 0,
    displayUnits: void 0,
    titleText: void 0,
    titleOverlay: void 0,
    labelOffsetPercent: void 0,
    labelAlignment: void 0,
    noMultiLevelLabels: void 0,
  };
}
const D = {
  encode(e, t = new u()) {
    return (
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(10).fork()).join(),
      e.line !== void 0 && x.encode(e.line, t.uint32(18).fork()).join(),
      e.min !== void 0 && t.uint32(25).double(e.min),
      e.max !== void 0 && t.uint32(33).double(e.max),
      e.majorGridlines !== void 0 &&
        x.encode(e.majorGridlines, t.uint32(42).fork()).join(),
      e.minorGridlines !== void 0 &&
        x.encode(e.minorGridlines, t.uint32(50).fork()).join(),
      e.numberFormatCode !== void 0 && t.uint32(58).string(e.numberFormatCode),
      e.numberFormatSourceLinked !== void 0 &&
        t.uint32(168).bool(e.numberFormatSourceLinked),
      e.majorUnit !== void 0 && t.uint32(65).double(e.majorUnit),
      e.minorUnit !== void 0 && t.uint32(73).double(e.minorUnit),
      e.position !== void 0 && t.uint32(80).int32(e.position),
      e.orientation !== void 0 && t.uint32(88).int32(e.orientation),
      e.majorTickMark !== void 0 && t.uint32(96).int32(e.majorTickMark),
      e.minorTickMark !== void 0 && t.uint32(104).int32(e.minorTickMark),
      e.tickLabelPosition !== void 0 &&
        t.uint32(112).int32(e.tickLabelPosition),
      e.crossBetween !== void 0 && t.uint32(120).int32(e.crossBetween),
      e.crosses !== void 0 && t.uint32(128).int32(e.crosses),
      e.crossValue !== void 0 && t.uint32(137).double(e.crossValue),
      e.deleted !== void 0 && t.uint32(144).bool(e.deleted),
      e.title !== void 0 && t.uint32(154).string(e.title),
      e.titleTextStyle !== void 0 &&
        v.encode(e.titleTextStyle, t.uint32(162).fork()).join(),
      e.tickLabelInterval !== void 0 &&
        t.uint32(176).uint32(e.tickLabelInterval),
      e.tickMarkInterval !== void 0 && t.uint32(184).uint32(e.tickMarkInterval),
      e.id !== void 0 && t.uint32(192).uint32(e.id),
      e.kind !== void 0 && t.uint32(200).int32(e.kind),
      e.crossingAxisId !== void 0 && t.uint32(208).uint32(e.crossingAxisId),
      e.categoryGapWidth !== void 0 && t.uint32(217).double(e.categoryGapWidth),
      e.unit !== void 0 && t.uint32(224).int32(e.unit),
      e.logBase !== void 0 && t.uint32(233).double(e.logBase),
      e.baseTimeUnit !== void 0 && t.uint32(240).int32(e.baseTimeUnit),
      e.majorTimeUnit !== void 0 && t.uint32(248).int32(e.majorTimeUnit),
      e.minorTimeUnit !== void 0 && t.uint32(256).int32(e.minorTimeUnit),
      e.titleManualLayout !== void 0 &&
        E.encode(e.titleManualLayout, t.uint32(266).fork()).join(),
      e.displayUnits !== void 0 &&
        wi.encode(e.displayUnits, t.uint32(274).fork()).join(),
      e.titleText !== void 0 &&
        w.encode(e.titleText, t.uint32(282).fork()).join(),
      e.titleOverlay !== void 0 && t.uint32(288).bool(e.titleOverlay),
      e.labelOffsetPercent !== void 0 &&
        t.uint32(296).uint32(e.labelOffsetPercent),
      e.labelAlignment !== void 0 && t.uint32(304).int32(e.labelAlignment),
      e.noMultiLevelLabels !== void 0 &&
        t.uint32(312).bool(e.noMultiLevelLabels),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Di();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.line = x.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 25) break;
          i.min = n.double();
          continue;
        case 4:
          if (e !== 33) break;
          i.max = n.double();
          continue;
        case 5:
          if (e !== 42) break;
          i.majorGridlines = x.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.minorGridlines = x.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.numberFormatCode = n.string();
          continue;
        case 21:
          if (e !== 168) break;
          i.numberFormatSourceLinked = n.bool();
          continue;
        case 8:
          if (e !== 65) break;
          i.majorUnit = n.double();
          continue;
        case 9:
          if (e !== 73) break;
          i.minorUnit = n.double();
          continue;
        case 10:
          if (e !== 80) break;
          i.position = n.int32();
          continue;
        case 11:
          if (e !== 88) break;
          i.orientation = n.int32();
          continue;
        case 12:
          if (e !== 96) break;
          i.majorTickMark = n.int32();
          continue;
        case 13:
          if (e !== 104) break;
          i.minorTickMark = n.int32();
          continue;
        case 14:
          if (e !== 112) break;
          i.tickLabelPosition = n.int32();
          continue;
        case 15:
          if (e !== 120) break;
          i.crossBetween = n.int32();
          continue;
        case 16:
          if (e !== 128) break;
          i.crosses = n.int32();
          continue;
        case 17:
          if (e !== 137) break;
          i.crossValue = n.double();
          continue;
        case 18:
          if (e !== 144) break;
          i.deleted = n.bool();
          continue;
        case 19:
          if (e !== 154) break;
          i.title = n.string();
          continue;
        case 20:
          if (e !== 162) break;
          i.titleTextStyle = v.decode(n, n.uint32());
          continue;
        case 22:
          if (e !== 176) break;
          i.tickLabelInterval = n.uint32();
          continue;
        case 23:
          if (e !== 184) break;
          i.tickMarkInterval = n.uint32();
          continue;
        case 24:
          if (e !== 192) break;
          i.id = n.uint32();
          continue;
        case 25:
          if (e !== 200) break;
          i.kind = n.int32();
          continue;
        case 26:
          if (e !== 208) break;
          i.crossingAxisId = n.uint32();
          continue;
        case 27:
          if (e !== 217) break;
          i.categoryGapWidth = n.double();
          continue;
        case 28:
          if (e !== 224) break;
          i.unit = n.int32();
          continue;
        case 29:
          if (e !== 233) break;
          i.logBase = n.double();
          continue;
        case 30:
          if (e !== 240) break;
          i.baseTimeUnit = n.int32();
          continue;
        case 31:
          if (e !== 248) break;
          i.majorTimeUnit = n.int32();
          continue;
        case 32:
          if (e !== 256) break;
          i.minorTimeUnit = n.int32();
          continue;
        case 33:
          if (e !== 266) break;
          i.titleManualLayout = E.decode(n, n.uint32());
          continue;
        case 34:
          if (e !== 274) break;
          i.displayUnits = wi.decode(n, n.uint32());
          continue;
        case 35:
          if (e !== 282) break;
          i.titleText = w.decode(n, n.uint32());
          continue;
        case 36:
          if (e !== 288) break;
          i.titleOverlay = n.bool();
          continue;
        case 37:
          if (e !== 296) break;
          i.labelOffsetPercent = n.uint32();
          continue;
        case 38:
          if (e !== 304) break;
          i.labelAlignment = n.int32();
          continue;
        case 39:
          if (e !== 312) break;
          i.noMultiLevelLabels = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return D.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Di();
    return (
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.line =
        e.line !== void 0 && e.line !== null ? x.fromPartial(e.line) : void 0),
      (t.min = e.min ?? void 0),
      (t.max = e.max ?? void 0),
      (t.majorGridlines =
        e.majorGridlines !== void 0 && e.majorGridlines !== null
          ? x.fromPartial(e.majorGridlines)
          : void 0),
      (t.minorGridlines =
        e.minorGridlines !== void 0 && e.minorGridlines !== null
          ? x.fromPartial(e.minorGridlines)
          : void 0),
      (t.numberFormatCode = e.numberFormatCode ?? void 0),
      (t.numberFormatSourceLinked = e.numberFormatSourceLinked ?? void 0),
      (t.majorUnit = e.majorUnit ?? void 0),
      (t.minorUnit = e.minorUnit ?? void 0),
      (t.position = e.position ?? void 0),
      (t.orientation = e.orientation ?? void 0),
      (t.majorTickMark = e.majorTickMark ?? void 0),
      (t.minorTickMark = e.minorTickMark ?? void 0),
      (t.tickLabelPosition = e.tickLabelPosition ?? void 0),
      (t.crossBetween = e.crossBetween ?? void 0),
      (t.crosses = e.crosses ?? void 0),
      (t.crossValue = e.crossValue ?? void 0),
      (t.deleted = e.deleted ?? void 0),
      (t.title = e.title ?? void 0),
      (t.titleTextStyle =
        e.titleTextStyle !== void 0 && e.titleTextStyle !== null
          ? v.fromPartial(e.titleTextStyle)
          : void 0),
      (t.tickLabelInterval = e.tickLabelInterval ?? void 0),
      (t.tickMarkInterval = e.tickMarkInterval ?? void 0),
      (t.id = e.id ?? void 0),
      (t.kind = e.kind ?? void 0),
      (t.crossingAxisId = e.crossingAxisId ?? void 0),
      (t.categoryGapWidth = e.categoryGapWidth ?? void 0),
      (t.unit = e.unit ?? void 0),
      (t.logBase = e.logBase ?? void 0),
      (t.baseTimeUnit = e.baseTimeUnit ?? void 0),
      (t.majorTimeUnit = e.majorTimeUnit ?? void 0),
      (t.minorTimeUnit = e.minorTimeUnit ?? void 0),
      (t.titleManualLayout =
        e.titleManualLayout !== void 0 && e.titleManualLayout !== null
          ? E.fromPartial(e.titleManualLayout)
          : void 0),
      (t.displayUnits =
        e.displayUnits !== void 0 && e.displayUnits !== null
          ? wi.fromPartial(e.displayUnits)
          : void 0),
      (t.titleText =
        e.titleText !== void 0 && e.titleText !== null
          ? w.fromPartial(e.titleText)
          : void 0),
      (t.titleOverlay = e.titleOverlay ?? void 0),
      (t.labelOffsetPercent = e.labelOffsetPercent ?? void 0),
      (t.labelAlignment = e.labelAlignment ?? void 0),
      (t.noMultiLevelLabels = e.noMultiLevelLabels ?? void 0),
      t
    );
  },
};
function Oi() {
  return {
    showValue: void 0,
    position: 0,
    textStyle: void 0,
    leaderLine: void 0,
    fill: void 0,
    stroke: void 0,
    showCategoryName: void 0,
    showSeriesName: void 0,
    showLegendKey: void 0,
    showPercent: void 0,
    showBubbleSize: void 0,
    showLeaderLines: void 0,
    showDataLabelsRange: void 0,
    dataLabelsRangeFormula: void 0,
    showFlagsPresentMask: void 0,
    separator: void 0,
    numberFormatCode: void 0,
    numberFormatSourceLinked: void 0,
    deleted: void 0,
  };
}
const O = {
  encode(e, t = new u()) {
    return (
      e.showValue !== void 0 && t.uint32(8).bool(e.showValue),
      e.position !== 0 && t.uint32(16).int32(e.position),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(26).fork()).join(),
      e.leaderLine !== void 0 &&
        x.encode(e.leaderLine, t.uint32(34).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(42).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(50).fork()).join(),
      e.showCategoryName !== void 0 && t.uint32(56).bool(e.showCategoryName),
      e.showSeriesName !== void 0 && t.uint32(64).bool(e.showSeriesName),
      e.showLegendKey !== void 0 && t.uint32(72).bool(e.showLegendKey),
      e.showPercent !== void 0 && t.uint32(80).bool(e.showPercent),
      e.showBubbleSize !== void 0 && t.uint32(88).bool(e.showBubbleSize),
      e.showLeaderLines !== void 0 && t.uint32(96).bool(e.showLeaderLines),
      e.showDataLabelsRange !== void 0 &&
        t.uint32(104).bool(e.showDataLabelsRange),
      e.dataLabelsRangeFormula !== void 0 &&
        t.uint32(114).string(e.dataLabelsRangeFormula),
      e.showFlagsPresentMask !== void 0 &&
        t.uint32(120).uint32(e.showFlagsPresentMask),
      e.separator !== void 0 && t.uint32(130).string(e.separator),
      e.numberFormatCode !== void 0 && t.uint32(138).string(e.numberFormatCode),
      e.numberFormatSourceLinked !== void 0 &&
        t.uint32(144).bool(e.numberFormatSourceLinked),
      e.deleted !== void 0 && t.uint32(152).bool(e.deleted),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Oi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.showValue = n.bool();
          continue;
        case 2:
          if (e !== 16) break;
          i.position = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.leaderLine = x.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 56) break;
          i.showCategoryName = n.bool();
          continue;
        case 8:
          if (e !== 64) break;
          i.showSeriesName = n.bool();
          continue;
        case 9:
          if (e !== 72) break;
          i.showLegendKey = n.bool();
          continue;
        case 10:
          if (e !== 80) break;
          i.showPercent = n.bool();
          continue;
        case 11:
          if (e !== 88) break;
          i.showBubbleSize = n.bool();
          continue;
        case 12:
          if (e !== 96) break;
          i.showLeaderLines = n.bool();
          continue;
        case 13:
          if (e !== 104) break;
          i.showDataLabelsRange = n.bool();
          continue;
        case 14:
          if (e !== 114) break;
          i.dataLabelsRangeFormula = n.string();
          continue;
        case 15:
          if (e !== 120) break;
          i.showFlagsPresentMask = n.uint32();
          continue;
        case 16:
          if (e !== 130) break;
          i.separator = n.string();
          continue;
        case 17:
          if (e !== 138) break;
          i.numberFormatCode = n.string();
          continue;
        case 18:
          if (e !== 144) break;
          i.numberFormatSourceLinked = n.bool();
          continue;
        case 19:
          if (e !== 152) break;
          i.deleted = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return O.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Oi();
    return (
      (t.showValue = e.showValue ?? void 0),
      (t.position = e.position ?? 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.leaderLine =
        e.leaderLine !== void 0 && e.leaderLine !== null
          ? x.fromPartial(e.leaderLine)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.showCategoryName = e.showCategoryName ?? void 0),
      (t.showSeriesName = e.showSeriesName ?? void 0),
      (t.showLegendKey = e.showLegendKey ?? void 0),
      (t.showPercent = e.showPercent ?? void 0),
      (t.showBubbleSize = e.showBubbleSize ?? void 0),
      (t.showLeaderLines = e.showLeaderLines ?? void 0),
      (t.showDataLabelsRange = e.showDataLabelsRange ?? void 0),
      (t.dataLabelsRangeFormula = e.dataLabelsRangeFormula ?? void 0),
      (t.showFlagsPresentMask = e.showFlagsPresentMask ?? void 0),
      (t.separator = e.separator ?? void 0),
      (t.numberFormatCode = e.numberFormatCode ?? void 0),
      (t.numberFormatSourceLinked = e.numberFormatSourceLinked ?? void 0),
      (t.deleted = e.deleted ?? void 0),
      t
    );
  },
};
function ki() {
  return {
    idx: 0,
    text: void 0,
    position: void 0,
    textStyle: void 0,
    fill: void 0,
    stroke: void 0,
    showValue: void 0,
    showCategoryName: void 0,
    showSeriesName: void 0,
    showLegendKey: void 0,
    showPercent: void 0,
    showBubbleSize: void 0,
    separator: void 0,
    manualLayout: void 0,
    chartText: void 0,
  };
}
const Ai = {
  encode(e, t = new u()) {
    return (
      e.idx !== 0 && t.uint32(8).int32(e.idx),
      e.text !== void 0 && t.uint32(18).string(e.text),
      e.position !== void 0 && t.uint32(24).int32(e.position),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(34).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(42).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(50).fork()).join(),
      e.showValue !== void 0 && t.uint32(56).bool(e.showValue),
      e.showCategoryName !== void 0 && t.uint32(64).bool(e.showCategoryName),
      e.showSeriesName !== void 0 && t.uint32(72).bool(e.showSeriesName),
      e.showLegendKey !== void 0 && t.uint32(80).bool(e.showLegendKey),
      e.showPercent !== void 0 && t.uint32(88).bool(e.showPercent),
      e.showBubbleSize !== void 0 && t.uint32(96).bool(e.showBubbleSize),
      e.separator !== void 0 && t.uint32(106).string(e.separator),
      e.manualLayout !== void 0 &&
        E.encode(e.manualLayout, t.uint32(114).fork()).join(),
      e.chartText !== void 0 &&
        w.encode(e.chartText, t.uint32(122).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ki();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.idx = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.text = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.position = n.int32();
          continue;
        case 4:
          if (e !== 34) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 56) break;
          i.showValue = n.bool();
          continue;
        case 8:
          if (e !== 64) break;
          i.showCategoryName = n.bool();
          continue;
        case 9:
          if (e !== 72) break;
          i.showSeriesName = n.bool();
          continue;
        case 10:
          if (e !== 80) break;
          i.showLegendKey = n.bool();
          continue;
        case 11:
          if (e !== 88) break;
          i.showPercent = n.bool();
          continue;
        case 12:
          if (e !== 96) break;
          i.showBubbleSize = n.bool();
          continue;
        case 13:
          if (e !== 106) break;
          i.separator = n.string();
          continue;
        case 14:
          if (e !== 114) break;
          i.manualLayout = E.decode(n, n.uint32());
          continue;
        case 15:
          if (e !== 122) break;
          i.chartText = w.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ai.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ki();
    return (
      (t.idx = e.idx ?? 0),
      (t.text = e.text ?? void 0),
      (t.position = e.position ?? void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.showValue = e.showValue ?? void 0),
      (t.showCategoryName = e.showCategoryName ?? void 0),
      (t.showSeriesName = e.showSeriesName ?? void 0),
      (t.showLegendKey = e.showLegendKey ?? void 0),
      (t.showPercent = e.showPercent ?? void 0),
      (t.showBubbleSize = e.showBubbleSize ?? void 0),
      (t.separator = e.separator ?? void 0),
      (t.manualLayout =
        e.manualLayout !== void 0 && e.manualLayout !== null
          ? E.fromPartial(e.manualLayout)
          : void 0),
      (t.chartText =
        e.chartText !== void 0 && e.chartText !== null
          ? w.fromPartial(e.chartText)
          : void 0),
      t
    );
  },
};
function ji() {
  return {
    mapArea: void 0,
    projection: void 0,
    labelLayout: void 0,
    dataLevel: void 0,
    showUnknown: void 0,
    onlyRegionsWithData: void 0,
    regionFilter: void 0,
    colorScale: [],
    buckets: void 0,
    classification: void 0,
    colorScaleDetails: void 0,
  };
}
const Mi = {
  encode(e, t = new u()) {
    (e.mapArea !== void 0 && t.uint32(8).int32(e.mapArea),
      e.projection !== void 0 && t.uint32(16).int32(e.projection),
      e.labelLayout !== void 0 && t.uint32(24).int32(e.labelLayout),
      e.dataLevel !== void 0 && t.uint32(32).int32(e.dataLevel),
      e.showUnknown !== void 0 && t.uint32(40).bool(e.showUnknown),
      e.onlyRegionsWithData !== void 0 &&
        t.uint32(48).bool(e.onlyRegionsWithData),
      e.regionFilter !== void 0 && t.uint32(58).string(e.regionFilter));
    for (let n of e.colorScale) m.encode(n, t.uint32(66).fork()).join();
    return (
      e.buckets !== void 0 && t.uint32(72).int32(e.buckets),
      e.classification !== void 0 && t.uint32(80).int32(e.classification),
      e.colorScaleDetails !== void 0 &&
        ra.encode(e.colorScaleDetails, t.uint32(90).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ji();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.mapArea = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.projection = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.labelLayout = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.dataLevel = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.showUnknown = n.bool();
          continue;
        case 6:
          if (e !== 48) break;
          i.onlyRegionsWithData = n.bool();
          continue;
        case 7:
          if (e !== 58) break;
          i.regionFilter = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.colorScale.push(m.decode(n, n.uint32()));
          continue;
        case 9:
          if (e !== 72) break;
          i.buckets = n.int32();
          continue;
        case 10:
          if (e !== 80) break;
          i.classification = n.int32();
          continue;
        case 11:
          if (e !== 90) break;
          i.colorScaleDetails = ra.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Mi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ji();
    return (
      (t.mapArea = e.mapArea ?? void 0),
      (t.projection = e.projection ?? void 0),
      (t.labelLayout = e.labelLayout ?? void 0),
      (t.dataLevel = e.dataLevel ?? void 0),
      (t.showUnknown = e.showUnknown ?? void 0),
      (t.onlyRegionsWithData = e.onlyRegionsWithData ?? void 0),
      (t.regionFilter = e.regionFilter ?? void 0),
      (t.colorScale = e.colorScale?.map((e) => m.fromPartial(e)) || []),
      (t.buckets = e.buckets ?? void 0),
      (t.classification = e.classification ?? void 0),
      (t.colorScaleDetails =
        e.colorScaleDetails !== void 0 && e.colorScaleDetails !== null
          ? ra.fromPartial(e.colorScaleDetails)
          : void 0),
      t
    );
  },
};
function Ni() {
  return { levels: [] };
}
const Pi = {
  encode(e, t = new u()) {
    for (let n of e.levels) t.uint32(10).string(n);
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ni();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.levels.push(n.string());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Pi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ni();
    return ((t.levels = e.levels?.map((e) => e) || []), t);
  },
};
function Fi() {
  return { parentLabelLayout: void 0 };
}
const Ii = {
  encode(e, t = new u()) {
    return (
      e.parentLabelLayout !== void 0 && t.uint32(8).int32(e.parentLabelLayout),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Fi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.parentLabelLayout = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ii.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Fi();
    return ((t.parentLabelLayout = e.parentLabelLayout ?? void 0), t);
  },
};
function Li() {
  return {
    showMeanLine: void 0,
    showMeanMarker: void 0,
    showNonOutliers: void 0,
    showOutliers: void 0,
    quartileMethod: void 0,
  };
}
const Ri = {
  encode(e, t = new u()) {
    return (
      e.showMeanLine !== void 0 && t.uint32(8).bool(e.showMeanLine),
      e.showMeanMarker !== void 0 && t.uint32(16).bool(e.showMeanMarker),
      e.showNonOutliers !== void 0 && t.uint32(24).bool(e.showNonOutliers),
      e.showOutliers !== void 0 && t.uint32(32).bool(e.showOutliers),
      e.quartileMethod !== void 0 && t.uint32(40).int32(e.quartileMethod),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Li();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.showMeanLine = n.bool();
          continue;
        case 2:
          if (e !== 16) break;
          i.showMeanMarker = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.showNonOutliers = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.showOutliers = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.quartileMethod = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ri.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Li();
    return (
      (t.showMeanLine = e.showMeanLine ?? void 0),
      (t.showMeanMarker = e.showMeanMarker ?? void 0),
      (t.showNonOutliers = e.showNonOutliers ?? void 0),
      (t.showOutliers = e.showOutliers ?? void 0),
      (t.quartileMethod = e.quartileMethod ?? void 0),
      t
    );
  },
};
function zi() {
  return {
    intervalClosed: void 0,
    binWidth: void 0,
    binCount: void 0,
    underflow: void 0,
    overflow: void 0,
    aggregated: void 0,
  };
}
const Bi = {
  encode(e, t = new u()) {
    return (
      e.intervalClosed !== void 0 && t.uint32(8).int32(e.intervalClosed),
      e.binWidth !== void 0 && t.uint32(17).double(e.binWidth),
      e.binCount !== void 0 && t.uint32(24).uint32(e.binCount),
      e.underflow !== void 0 && t.uint32(33).double(e.underflow),
      e.overflow !== void 0 && t.uint32(41).double(e.overflow),
      e.aggregated !== void 0 && t.uint32(48).bool(e.aggregated),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = zi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.intervalClosed = n.int32();
          continue;
        case 2:
          if (e !== 17) break;
          i.binWidth = n.double();
          continue;
        case 3:
          if (e !== 24) break;
          i.binCount = n.uint32();
          continue;
        case 4:
          if (e !== 33) break;
          i.underflow = n.double();
          continue;
        case 5:
          if (e !== 41) break;
          i.overflow = n.double();
          continue;
        case 6:
          if (e !== 48) break;
          i.aggregated = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Bi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = zi();
    return (
      (t.intervalClosed = e.intervalClosed ?? void 0),
      (t.binWidth = e.binWidth ?? void 0),
      (t.binCount = e.binCount ?? void 0),
      (t.underflow = e.underflow ?? void 0),
      (t.overflow = e.overflow ?? void 0),
      (t.aggregated = e.aggregated ?? void 0),
      t
    );
  },
};
function Vi() {
  return { artifactId: ``, autoUpdate: void 0 };
}
const Hi = {
  encode(e, t = new u()) {
    return (
      e.artifactId !== `` && t.uint32(10).string(e.artifactId),
      e.autoUpdate !== void 0 && t.uint32(16).bool(e.autoUpdate),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Vi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.artifactId = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.autoUpdate = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Hi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Vi();
    return (
      (t.artifactId = e.artifactId ?? ``),
      (t.autoUpdate = e.autoUpdate ?? void 0),
      t
    );
  },
};
function Ui() {
  return { subtotalIndices: [] };
}
const Wi = {
  encode(e, t = new u()) {
    t.uint32(10).fork();
    for (let n of e.subtotalIndices) t.uint32(n);
    return (t.join(), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ui();
    for (; n.pos < r; ) {
      let e = n.uint32();
      if (e >>> 3 == 1) {
        if (e === 8) {
          i.subtotalIndices.push(n.uint32());
          continue;
        }
        if (e === 10) {
          let e = n.uint32() + n.pos;
          for (; n.pos < e; ) i.subtotalIndices.push(n.uint32());
          continue;
        }
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Wi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ui();
    return ((t.subtotalIndices = e.subtotalIndices?.map((e) => e) || []), t);
  },
};
function Gi() {
  return { gapWidth: void 0 };
}
const Ki = {
  encode(e, t = new u()) {
    return (e.gapWidth !== void 0 && t.uint32(9).double(e.gapWidth), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Gi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 9) break;
          i.gapWidth = n.double();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ki.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Gi();
    return ((t.gapWidth = e.gapWidth ?? void 0), t);
  },
};
function qi() {
  return {
    styleId: void 0,
    colorStyleId: void 0,
    palette: [],
    themeName: void 0,
    colorStyleMethod: void 0,
    chartStyleEntries: [],
    chartStyleMarkerLayout: void 0,
    colorStyleVariations: [],
  };
}
const Ji = {
  encode(e, t = new u()) {
    (e.styleId !== void 0 && t.uint32(8).int32(e.styleId),
      e.colorStyleId !== void 0 && t.uint32(16).int32(e.colorStyleId));
    for (let n of e.palette) m.encode(n, t.uint32(26).fork()).join();
    (e.themeName !== void 0 && t.uint32(34).string(e.themeName),
      e.colorStyleMethod !== void 0 && t.uint32(42).string(e.colorStyleMethod));
    for (let n of e.chartStyleEntries) ta.encode(n, t.uint32(50).fork()).join();
    e.chartStyleMarkerLayout !== void 0 &&
      A.encode(e.chartStyleMarkerLayout, t.uint32(58).fork()).join();
    for (let n of e.colorStyleVariations)
      p.encode(n, t.uint32(66).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = qi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.styleId = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.colorStyleId = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.palette.push(m.decode(n, n.uint32()));
          continue;
        case 4:
          if (e !== 34) break;
          i.themeName = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.colorStyleMethod = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.chartStyleEntries.push(ta.decode(n, n.uint32()));
          continue;
        case 7:
          if (e !== 58) break;
          i.chartStyleMarkerLayout = A.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.colorStyleVariations.push(p.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ji.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = qi();
    return (
      (t.styleId = e.styleId ?? void 0),
      (t.colorStyleId = e.colorStyleId ?? void 0),
      (t.palette = e.palette?.map((e) => m.fromPartial(e)) || []),
      (t.themeName = e.themeName ?? void 0),
      (t.colorStyleMethod = e.colorStyleMethod ?? void 0),
      (t.chartStyleEntries =
        e.chartStyleEntries?.map((e) => ta.fromPartial(e)) || []),
      (t.chartStyleMarkerLayout =
        e.chartStyleMarkerLayout !== void 0 && e.chartStyleMarkerLayout !== null
          ? A.fromPartial(e.chartStyleMarkerLayout)
          : void 0),
      (t.colorStyleVariations =
        e.colorStyleVariations?.map((e) => p.fromPartial(e)) || []),
      t
    );
  },
};
function Yi() {
  return {
    index: void 0,
    modifiers: void 0,
    color: void 0,
    styleColor: void 0,
  };
}
const k = {
  encode(e, t = new u()) {
    return (
      e.index !== void 0 && t.uint32(8).uint32(e.index),
      e.modifiers !== void 0 && t.uint32(18).string(e.modifiers),
      e.color !== void 0 && m.encode(e.color, t.uint32(26).fork()).join(),
      e.styleColor !== void 0 && t.uint32(34).string(e.styleColor),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Yi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.index = n.uint32();
          continue;
        case 2:
          if (e !== 18) break;
          i.modifiers = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.styleColor = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return k.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Yi();
    return (
      (t.index = e.index ?? void 0),
      (t.modifiers = e.modifiers ?? void 0),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.styleColor = e.styleColor ?? void 0),
      t
    );
  },
};
function Xi() {
  return { index: 0, modifiers: void 0, color: void 0, styleColor: void 0 };
}
const Zi = {
  encode(e, t = new u()) {
    return (
      e.index !== 0 && t.uint32(8).int32(e.index),
      e.modifiers !== void 0 && t.uint32(18).string(e.modifiers),
      e.color !== void 0 && m.encode(e.color, t.uint32(26).fork()).join(),
      e.styleColor !== void 0 && t.uint32(34).string(e.styleColor),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Xi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.index = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.modifiers = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.styleColor = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Zi.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Xi();
    return (
      (t.index = e.index ?? 0),
      (t.modifiers = e.modifiers ?? void 0),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.styleColor = e.styleColor ?? void 0),
      t
    );
  },
};
function Qi() {
  return {
    anchor: void 0,
    vertical: void 0,
    rotation: void 0,
    useParagraphSpacing: void 0,
    leftInset: void 0,
    topInset: void 0,
    rightInset: void 0,
    bottomInset: void 0,
    wrap: void 0,
    anchorCenter: void 0,
    autoFit: void 0,
  };
}
const $i = {
  encode(e, t = new u()) {
    return (
      e.anchor !== void 0 && t.uint32(8).int32(e.anchor),
      e.vertical !== void 0 && t.uint32(16).int32(e.vertical),
      e.rotation !== void 0 && t.uint32(24).int32(e.rotation),
      e.useParagraphSpacing !== void 0 &&
        t.uint32(32).bool(e.useParagraphSpacing),
      e.leftInset !== void 0 && t.uint32(40).int32(e.leftInset),
      e.topInset !== void 0 && t.uint32(48).int32(e.topInset),
      e.rightInset !== void 0 && t.uint32(56).int32(e.rightInset),
      e.bottomInset !== void 0 && t.uint32(64).int32(e.bottomInset),
      e.wrap !== void 0 && t.uint32(72).int32(e.wrap),
      e.anchorCenter !== void 0 && t.uint32(80).bool(e.anchorCenter),
      e.autoFit !== void 0 && xt.encode(e.autoFit, t.uint32(90).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Qi();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.anchor = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.vertical = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.rotation = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.useParagraphSpacing = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.leftInset = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.topInset = n.int32();
          continue;
        case 7:
          if (e !== 56) break;
          i.rightInset = n.int32();
          continue;
        case 8:
          if (e !== 64) break;
          i.bottomInset = n.int32();
          continue;
        case 9:
          if (e !== 72) break;
          i.wrap = n.int32();
          continue;
        case 10:
          if (e !== 80) break;
          i.anchorCenter = n.bool();
          continue;
        case 11:
          if (e !== 90) break;
          i.autoFit = xt.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return $i.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Qi();
    return (
      (t.anchor = e.anchor ?? void 0),
      (t.vertical = e.vertical ?? void 0),
      (t.rotation = e.rotation ?? void 0),
      (t.useParagraphSpacing = e.useParagraphSpacing ?? void 0),
      (t.leftInset = e.leftInset ?? void 0),
      (t.topInset = e.topInset ?? void 0),
      (t.rightInset = e.rightInset ?? void 0),
      (t.bottomInset = e.bottomInset ?? void 0),
      (t.wrap = e.wrap ?? void 0),
      (t.anchorCenter = e.anchorCenter ?? void 0),
      (t.autoFit =
        e.autoFit !== void 0 && e.autoFit !== null
          ? xt.fromPartial(e.autoFit)
          : void 0),
      t
    );
  },
};
function ea() {
  return {
    kind: 0,
    modifiers: void 0,
    lineReference: void 0,
    fillReference: void 0,
    effectReference: void 0,
    fontReference: void 0,
    fill: void 0,
    line: void 0,
    textStyle: void 0,
    body: void 0,
    lineWidthScale: void 0,
  };
}
const ta = {
  encode(e, t = new u()) {
    return (
      e.kind !== 0 && t.uint32(8).int32(e.kind),
      e.modifiers !== void 0 && t.uint32(18).string(e.modifiers),
      e.lineReference !== void 0 &&
        k.encode(e.lineReference, t.uint32(26).fork()).join(),
      e.fillReference !== void 0 &&
        k.encode(e.fillReference, t.uint32(34).fork()).join(),
      e.effectReference !== void 0 &&
        k.encode(e.effectReference, t.uint32(42).fork()).join(),
      e.fontReference !== void 0 &&
        Zi.encode(e.fontReference, t.uint32(50).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(58).fork()).join(),
      e.line !== void 0 && x.encode(e.line, t.uint32(66).fork()).join(),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(82).fork()).join(),
      e.body !== void 0 && $i.encode(e.body, t.uint32(90).fork()).join(),
      e.lineWidthScale !== void 0 && t.uint32(98).string(e.lineWidthScale),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ea();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.kind = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.modifiers = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.lineReference = k.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.fillReference = k.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.effectReference = k.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.fontReference = Zi.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.line = x.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 82) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.body = $i.decode(n, n.uint32());
          continue;
        case 12:
          if (e !== 98) break;
          i.lineWidthScale = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ta.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ea();
    return (
      (t.kind = e.kind ?? 0),
      (t.modifiers = e.modifiers ?? void 0),
      (t.lineReference =
        e.lineReference !== void 0 && e.lineReference !== null
          ? k.fromPartial(e.lineReference)
          : void 0),
      (t.fillReference =
        e.fillReference !== void 0 && e.fillReference !== null
          ? k.fromPartial(e.fillReference)
          : void 0),
      (t.effectReference =
        e.effectReference !== void 0 && e.effectReference !== null
          ? k.fromPartial(e.effectReference)
          : void 0),
      (t.fontReference =
        e.fontReference !== void 0 && e.fontReference !== null
          ? Zi.fromPartial(e.fontReference)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.line =
        e.line !== void 0 && e.line !== null ? x.fromPartial(e.line) : void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.body =
        e.body !== void 0 && e.body !== null ? $i.fromPartial(e.body) : void 0),
      (t.lineWidthScale = e.lineWidthScale ?? void 0),
      t
    );
  },
};
function na() {
  return { type: void 0, colors: [] };
}
const ra = {
  encode(e, t = new u()) {
    e.type !== void 0 && t.uint32(8).int32(e.type);
    for (let n of e.colors) m.encode(n, t.uint32(18).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = na();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.colors.push(m.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ra.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = na();
    return (
      (t.type = e.type ?? void 0),
      (t.colors = e.colors?.map((e) => m.fromPartial(e)) || []),
      t
    );
  },
};
function ia() {
  return {
    pivotTableQualifiedName: ``,
    pivotTableName: void 0,
    pivotCacheId: void 0,
    fmtId: void 0,
    pivotTableId: void 0,
  };
}
const aa = {
  encode(e, t = new u()) {
    return (
      e.pivotTableQualifiedName !== `` &&
        t.uint32(10).string(e.pivotTableQualifiedName),
      e.pivotTableName !== void 0 && t.uint32(18).string(e.pivotTableName),
      e.pivotCacheId !== void 0 && t.uint32(24).uint32(e.pivotCacheId),
      e.fmtId !== void 0 && t.uint32(32).uint32(e.fmtId),
      e.pivotTableId !== void 0 && t.uint32(42).string(e.pivotTableId),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ia();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.pivotTableQualifiedName = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.pivotTableName = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.pivotCacheId = n.uint32();
          continue;
        case 4:
          if (e !== 32) break;
          i.fmtId = n.uint32();
          continue;
        case 5:
          if (e !== 42) break;
          i.pivotTableId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return aa.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ia();
    return (
      (t.pivotTableQualifiedName = e.pivotTableQualifiedName ?? ``),
      (t.pivotTableName = e.pivotTableName ?? void 0),
      (t.pivotCacheId = e.pivotCacheId ?? void 0),
      (t.fmtId = e.fmtId ?? void 0),
      (t.pivotTableId = e.pivotTableId ?? void 0),
      t
    );
  },
};
function oa() {
  return {
    dropZonesVisible: void 0,
    showFilterButtons: void 0,
    showCategoryButtons: void 0,
    showDataButtons: void 0,
    showSeriesButtons: void 0,
  };
}
const sa = {
  encode(e, t = new u()) {
    return (
      e.dropZonesVisible !== void 0 && t.uint32(8).bool(e.dropZonesVisible),
      e.showFilterButtons !== void 0 && t.uint32(16).bool(e.showFilterButtons),
      e.showCategoryButtons !== void 0 &&
        t.uint32(24).bool(e.showCategoryButtons),
      e.showDataButtons !== void 0 && t.uint32(32).bool(e.showDataButtons),
      e.showSeriesButtons !== void 0 && t.uint32(40).bool(e.showSeriesButtons),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = oa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.dropZonesVisible = n.bool();
          continue;
        case 2:
          if (e !== 16) break;
          i.showFilterButtons = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.showCategoryButtons = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.showDataButtons = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.showSeriesButtons = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return sa.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = oa();
    return (
      (t.dropZonesVisible = e.dropZonesVisible ?? void 0),
      (t.showFilterButtons = e.showFilterButtons ?? void 0),
      (t.showCategoryButtons = e.showCategoryButtons ?? void 0),
      (t.showDataButtons = e.showDataButtons ?? void 0),
      (t.showSeriesButtons = e.showSeriesButtons ?? void 0),
      t
    );
  },
};
function ca() {
  return { idx: 0, fill: void 0, stroke: void 0, text: void 0 };
}
const la = {
  encode(e, t = new u()) {
    return (
      e.idx !== 0 && t.uint32(8).uint32(e.idx),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(18).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(26).fork()).join(),
      e.text !== void 0 && v.encode(e.text, t.uint32(34).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ca();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.idx = n.uint32();
          continue;
        case 2:
          if (e !== 18) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.text = v.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return la.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ca();
    return (
      (t.idx = e.idx ?? 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      (t.text =
        e.text !== void 0 && e.text !== null ? v.fromPartial(e.text) : void 0),
      t
    );
  },
};
function ua() {
  return { symbol: void 0, size: void 0, fill: void 0, stroke: void 0 };
}
const A = {
  encode(e, t = new u()) {
    return (
      e.symbol !== void 0 && t.uint32(8).int32(e.symbol),
      e.size !== void 0 && t.uint32(16).uint32(e.size),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(26).fork()).join(),
      e.stroke !== void 0 && x.encode(e.stroke, t.uint32(34).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ua();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.symbol = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.size = n.uint32();
          continue;
        case 3:
          if (e !== 26) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.stroke = x.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return A.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ua();
    return (
      (t.symbol = e.symbol ?? void 0),
      (t.size = e.size ?? void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.stroke =
        e.stroke !== void 0 && e.stroke !== null
          ? x.fromPartial(e.stroke)
          : void 0),
      t
    );
  },
};
function da() {
  return {
    rotX: void 0,
    rotY: void 0,
    rightAngleAxes: void 0,
    perspective: void 0,
    heightPercent: void 0,
    depthPercent: void 0,
  };
}
const fa = {
  encode(e, t = new u()) {
    return (
      e.rotX !== void 0 && t.uint32(8).int32(e.rotX),
      e.rotY !== void 0 && t.uint32(16).int32(e.rotY),
      e.rightAngleAxes !== void 0 && t.uint32(24).bool(e.rightAngleAxes),
      e.perspective !== void 0 && t.uint32(32).uint32(e.perspective),
      e.heightPercent !== void 0 && t.uint32(40).uint32(e.heightPercent),
      e.depthPercent !== void 0 && t.uint32(48).uint32(e.depthPercent),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = da();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.rotX = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.rotY = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.rightAngleAxes = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.perspective = n.uint32();
          continue;
        case 5:
          if (e !== 40) break;
          i.heightPercent = n.uint32();
          continue;
        case 6:
          if (e !== 48) break;
          i.depthPercent = n.uint32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return fa.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = da();
    return (
      (t.rotX = e.rotX ?? void 0),
      (t.rotY = e.rotY ?? void 0),
      (t.rightAngleAxes = e.rightAngleAxes ?? void 0),
      (t.perspective = e.perspective ?? void 0),
      (t.heightPercent = e.heightPercent ?? void 0),
      (t.depthPercent = e.depthPercent ?? void 0),
      t
    );
  },
};
let pa = (function (e) {
    return (
      (e[(e.MATH_DISPLAY_MODE_UNSPECIFIED = 0)] =
        `MATH_DISPLAY_MODE_UNSPECIFIED`),
      (e[(e.MATH_DISPLAY_MODE_INLINE = 1)] = `MATH_DISPLAY_MODE_INLINE`),
      (e[(e.MATH_DISPLAY_MODE_BLOCK = 2)] = `MATH_DISPLAY_MODE_BLOCK`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ma = (function (e) {
    return (
      (e[(e.MATH_JUSTIFICATION_UNSPECIFIED = 0)] =
        `MATH_JUSTIFICATION_UNSPECIFIED`),
      (e[(e.MATH_JUSTIFICATION_LEFT = 1)] = `MATH_JUSTIFICATION_LEFT`),
      (e[(e.MATH_JUSTIFICATION_CENTER = 2)] = `MATH_JUSTIFICATION_CENTER`),
      (e[(e.MATH_JUSTIFICATION_RIGHT = 3)] = `MATH_JUSTIFICATION_RIGHT`),
      (e[(e.MATH_JUSTIFICATION_CENTER_GROUP = 4)] =
        `MATH_JUSTIFICATION_CENTER_GROUP`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ha = (function (e) {
    return (
      (e[(e.MATH_TOKEN_KIND_UNSPECIFIED = 0)] = `MATH_TOKEN_KIND_UNSPECIFIED`),
      (e[(e.MATH_TOKEN_KIND_IDENTIFIER = 1)] = `MATH_TOKEN_KIND_IDENTIFIER`),
      (e[(e.MATH_TOKEN_KIND_NUMBER = 2)] = `MATH_TOKEN_KIND_NUMBER`),
      (e[(e.MATH_TOKEN_KIND_OPERATOR = 3)] = `MATH_TOKEN_KIND_OPERATOR`),
      (e[(e.MATH_TOKEN_KIND_TEXT = 4)] = `MATH_TOKEN_KIND_TEXT`),
      (e[(e.MATH_TOKEN_KIND_SYMBOL = 5)] = `MATH_TOKEN_KIND_SYMBOL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ga = (function (e) {
    return (
      (e[(e.MATH_VARIANT_UNSPECIFIED = 0)] = `MATH_VARIANT_UNSPECIFIED`),
      (e[(e.MATH_VARIANT_NORMAL = 1)] = `MATH_VARIANT_NORMAL`),
      (e[(e.MATH_VARIANT_BOLD = 2)] = `MATH_VARIANT_BOLD`),
      (e[(e.MATH_VARIANT_ITALIC = 3)] = `MATH_VARIANT_ITALIC`),
      (e[(e.MATH_VARIANT_BOLD_ITALIC = 4)] = `MATH_VARIANT_BOLD_ITALIC`),
      (e[(e.MATH_VARIANT_SCRIPT = 5)] = `MATH_VARIANT_SCRIPT`),
      (e[(e.MATH_VARIANT_BOLD_SCRIPT = 6)] = `MATH_VARIANT_BOLD_SCRIPT`),
      (e[(e.MATH_VARIANT_FRAKTUR = 7)] = `MATH_VARIANT_FRAKTUR`),
      (e[(e.MATH_VARIANT_DOUBLE_STRUCK = 8)] = `MATH_VARIANT_DOUBLE_STRUCK`),
      (e[(e.MATH_VARIANT_SANS_SERIF = 9)] = `MATH_VARIANT_SANS_SERIF`),
      (e[(e.MATH_VARIANT_BOLD_SANS_SERIF = 10)] =
        `MATH_VARIANT_BOLD_SANS_SERIF`),
      (e[(e.MATH_VARIANT_SANS_SERIF_ITALIC = 11)] =
        `MATH_VARIANT_SANS_SERIF_ITALIC`),
      (e[(e.MATH_VARIANT_SANS_SERIF_BOLD_ITALIC = 12)] =
        `MATH_VARIANT_SANS_SERIF_BOLD_ITALIC`),
      (e[(e.MATH_VARIANT_MONOSPACE = 13)] = `MATH_VARIANT_MONOSPACE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  _a = (function (e) {
    return (
      (e[(e.MATH_FRACTION_KIND_UNSPECIFIED = 0)] =
        `MATH_FRACTION_KIND_UNSPECIFIED`),
      (e[(e.MATH_FRACTION_KIND_BAR = 1)] = `MATH_FRACTION_KIND_BAR`),
      (e[(e.MATH_FRACTION_KIND_SKEWED = 2)] = `MATH_FRACTION_KIND_SKEWED`),
      (e[(e.MATH_FRACTION_KIND_LINEAR = 3)] = `MATH_FRACTION_KIND_LINEAR`),
      (e[(e.MATH_FRACTION_KIND_NO_BAR = 4)] = `MATH_FRACTION_KIND_NO_BAR`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  va = (function (e) {
    return (
      (e[(e.MATH_LIMIT_PLACEMENT_UNSPECIFIED = 0)] =
        `MATH_LIMIT_PLACEMENT_UNSPECIFIED`),
      (e[(e.MATH_LIMIT_PLACEMENT_SUB_SUP = 1)] =
        `MATH_LIMIT_PLACEMENT_SUB_SUP`),
      (e[(e.MATH_LIMIT_PLACEMENT_UNDER_OVER = 2)] =
        `MATH_LIMIT_PLACEMENT_UNDER_OVER`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ya = (function (e) {
    return (
      (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_UNSPECIFIED = 0)] =
        `MATH_MATRIX_COLUMN_JUSTIFICATION_UNSPECIFIED`),
      (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_LEFT = 1)] =
        `MATH_MATRIX_COLUMN_JUSTIFICATION_LEFT`),
      (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_CENTER = 2)] =
        `MATH_MATRIX_COLUMN_JUSTIFICATION_CENTER`),
      (e[(e.MATH_MATRIX_COLUMN_JUSTIFICATION_RIGHT = 3)] =
        `MATH_MATRIX_COLUMN_JUSTIFICATION_RIGHT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ba = (function (e) {
    return (
      (e[(e.MATH_ACCENT_POSITION_UNSPECIFIED = 0)] =
        `MATH_ACCENT_POSITION_UNSPECIFIED`),
      (e[(e.MATH_ACCENT_POSITION_TOP = 1)] = `MATH_ACCENT_POSITION_TOP`),
      (e[(e.MATH_ACCENT_POSITION_BOTTOM = 2)] = `MATH_ACCENT_POSITION_BOTTOM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  xa = (function (e) {
    return (
      (e[(e.MATH_BAR_POSITION_UNSPECIFIED = 0)] =
        `MATH_BAR_POSITION_UNSPECIFIED`),
      (e[(e.MATH_BAR_POSITION_TOP = 1)] = `MATH_BAR_POSITION_TOP`),
      (e[(e.MATH_BAR_POSITION_BOTTOM = 2)] = `MATH_BAR_POSITION_BOTTOM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Sa = (function (e) {
    return (
      (e[(e.MATH_LIMIT_KIND_UNSPECIFIED = 0)] = `MATH_LIMIT_KIND_UNSPECIFIED`),
      (e[(e.MATH_LIMIT_KIND_LOWER = 1)] = `MATH_LIMIT_KIND_LOWER`),
      (e[(e.MATH_LIMIT_KIND_UPPER = 2)] = `MATH_LIMIT_KIND_UPPER`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({});
function Ca() {
  return {
    id: void 0,
    displayMode: void 0,
    paragraphProperties: void 0,
    root: void 0,
  };
}
const wa = {
  encode(e, t = new u()) {
    return (
      e.id !== void 0 && t.uint32(10).string(e.id),
      e.displayMode !== void 0 && t.uint32(16).int32(e.displayMode),
      e.paragraphProperties !== void 0 &&
        Ea.encode(e.paragraphProperties, t.uint32(26).fork()).join(),
      e.root !== void 0 && j.encode(e.root, t.uint32(34).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ca();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.displayMode = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.paragraphProperties = Ea.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.root = j.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return wa.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ca();
    return (
      (t.id = e.id ?? void 0),
      (t.displayMode = e.displayMode ?? void 0),
      (t.paragraphProperties =
        e.paragraphProperties !== void 0 && e.paragraphProperties !== null
          ? Ea.fromPartial(e.paragraphProperties)
          : void 0),
      (t.root =
        e.root !== void 0 && e.root !== null ? j.fromPartial(e.root) : void 0),
      t
    );
  },
};
function Ta() {
  return { justification: void 0 };
}
const Ea = {
  encode(e, t = new u()) {
    return (
      e.justification !== void 0 && t.uint32(8).int32(e.justification),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ta();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.justification = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ea.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ta();
    return ((t.justification = e.justification ?? void 0), t);
  },
};
function Da() {
  return {
    id: void 0,
    style: void 0,
    sequence: void 0,
    token: void 0,
    fraction: void 0,
    radical: void 0,
    scripts: void 0,
    nary: void 0,
    delimited: void 0,
    function: void 0,
    matrix: void 0,
    accent: void 0,
    bar: void 0,
    enclosure: void 0,
    limit: void 0,
    phantom: void 0,
    equationArray: void 0,
  };
}
const j = {
  encode(e, t = new u()) {
    return (
      e.id !== void 0 && t.uint32(10).string(e.id),
      e.style !== void 0 && Na.encode(e.style, t.uint32(18).fork()).join(),
      e.sequence !== void 0 &&
        ka.encode(e.sequence, t.uint32(26).fork()).join(),
      e.token !== void 0 && ja.encode(e.token, t.uint32(34).fork()).join(),
      e.fraction !== void 0 &&
        Fa.encode(e.fraction, t.uint32(42).fork()).join(),
      e.radical !== void 0 && La.encode(e.radical, t.uint32(50).fork()).join(),
      e.scripts !== void 0 && za.encode(e.scripts, t.uint32(58).fork()).join(),
      e.nary !== void 0 && Va.encode(e.nary, t.uint32(66).fork()).join(),
      e.delimited !== void 0 &&
        Ua.encode(e.delimited, t.uint32(74).fork()).join(),
      e.function !== void 0 &&
        Ga.encode(e.function, t.uint32(82).fork()).join(),
      e.matrix !== void 0 && Za.encode(e.matrix, t.uint32(90).fork()).join(),
      e.accent !== void 0 && $a.encode(e.accent, t.uint32(98).fork()).join(),
      e.bar !== void 0 && to.encode(e.bar, t.uint32(106).fork()).join(),
      e.enclosure !== void 0 &&
        ro.encode(e.enclosure, t.uint32(114).fork()).join(),
      e.limit !== void 0 && ao.encode(e.limit, t.uint32(122).fork()).join(),
      e.phantom !== void 0 && so.encode(e.phantom, t.uint32(130).fork()).join(),
      e.equationArray !== void 0 &&
        lo.encode(e.equationArray, t.uint32(138).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Da();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.style = Na.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.sequence = ka.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.token = ja.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.fraction = Fa.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.radical = La.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.scripts = za.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.nary = Va.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.delimited = Ua.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 82) break;
          i.function = Ga.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.matrix = Za.decode(n, n.uint32());
          continue;
        case 12:
          if (e !== 98) break;
          i.accent = $a.decode(n, n.uint32());
          continue;
        case 13:
          if (e !== 106) break;
          i.bar = to.decode(n, n.uint32());
          continue;
        case 14:
          if (e !== 114) break;
          i.enclosure = ro.decode(n, n.uint32());
          continue;
        case 15:
          if (e !== 122) break;
          i.limit = ao.decode(n, n.uint32());
          continue;
        case 16:
          if (e !== 130) break;
          i.phantom = so.decode(n, n.uint32());
          continue;
        case 17:
          if (e !== 138) break;
          i.equationArray = lo.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return j.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Da();
    return (
      (t.id = e.id ?? void 0),
      (t.style =
        e.style !== void 0 && e.style !== null
          ? Na.fromPartial(e.style)
          : void 0),
      (t.sequence =
        e.sequence !== void 0 && e.sequence !== null
          ? ka.fromPartial(e.sequence)
          : void 0),
      (t.token =
        e.token !== void 0 && e.token !== null
          ? ja.fromPartial(e.token)
          : void 0),
      (t.fraction =
        e.fraction !== void 0 && e.fraction !== null
          ? Fa.fromPartial(e.fraction)
          : void 0),
      (t.radical =
        e.radical !== void 0 && e.radical !== null
          ? La.fromPartial(e.radical)
          : void 0),
      (t.scripts =
        e.scripts !== void 0 && e.scripts !== null
          ? za.fromPartial(e.scripts)
          : void 0),
      (t.nary =
        e.nary !== void 0 && e.nary !== null ? Va.fromPartial(e.nary) : void 0),
      (t.delimited =
        e.delimited !== void 0 && e.delimited !== null
          ? Ua.fromPartial(e.delimited)
          : void 0),
      (t.function =
        e.function !== void 0 && e.function !== null
          ? Ga.fromPartial(e.function)
          : void 0),
      (t.matrix =
        e.matrix !== void 0 && e.matrix !== null
          ? Za.fromPartial(e.matrix)
          : void 0),
      (t.accent =
        e.accent !== void 0 && e.accent !== null
          ? $a.fromPartial(e.accent)
          : void 0),
      (t.bar =
        e.bar !== void 0 && e.bar !== null ? to.fromPartial(e.bar) : void 0),
      (t.enclosure =
        e.enclosure !== void 0 && e.enclosure !== null
          ? ro.fromPartial(e.enclosure)
          : void 0),
      (t.limit =
        e.limit !== void 0 && e.limit !== null
          ? ao.fromPartial(e.limit)
          : void 0),
      (t.phantom =
        e.phantom !== void 0 && e.phantom !== null
          ? so.fromPartial(e.phantom)
          : void 0),
      (t.equationArray =
        e.equationArray !== void 0 && e.equationArray !== null
          ? lo.fromPartial(e.equationArray)
          : void 0),
      t
    );
  },
};
function Oa() {
  return { children: [] };
}
const ka = {
  encode(e, t = new u()) {
    for (let n of e.children) j.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Oa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.children.push(j.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ka.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Oa();
    return ((t.children = e.children?.map((e) => j.fromPartial(e)) || []), t);
  },
};
function Aa() {
  return { text: ``, kind: void 0, language: void 0 };
}
const ja = {
  encode(e, t = new u()) {
    return (
      e.text !== `` && t.uint32(10).string(e.text),
      e.kind !== void 0 && t.uint32(16).int32(e.kind),
      e.language !== void 0 && t.uint32(26).string(e.language),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Aa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.kind = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.language = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ja.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Aa();
    return (
      (t.text = e.text ?? ``),
      (t.kind = e.kind ?? void 0),
      (t.language = e.language ?? void 0),
      t
    );
  },
};
function Ma() {
  return {
    bold: void 0,
    italic: void 0,
    fontSize: void 0,
    typeface: void 0,
    language: void 0,
    fill: void 0,
    variant: void 0,
    normalText: void 0,
    literal: void 0,
  };
}
const Na = {
  encode(e, t = new u()) {
    return (
      e.bold !== void 0 && t.uint32(8).bool(e.bold),
      e.italic !== void 0 && t.uint32(16).bool(e.italic),
      e.fontSize !== void 0 && t.uint32(24).int32(e.fontSize),
      e.typeface !== void 0 && t.uint32(34).string(e.typeface),
      e.language !== void 0 && t.uint32(42).string(e.language),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(50).fork()).join(),
      e.variant !== void 0 && t.uint32(56).int32(e.variant),
      e.normalText !== void 0 && t.uint32(64).bool(e.normalText),
      e.literal !== void 0 && t.uint32(72).bool(e.literal),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ma();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.bold = n.bool();
          continue;
        case 2:
          if (e !== 16) break;
          i.italic = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.fontSize = n.int32();
          continue;
        case 4:
          if (e !== 34) break;
          i.typeface = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.language = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 56) break;
          i.variant = n.int32();
          continue;
        case 8:
          if (e !== 64) break;
          i.normalText = n.bool();
          continue;
        case 9:
          if (e !== 72) break;
          i.literal = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Na.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ma();
    return (
      (t.bold = e.bold ?? void 0),
      (t.italic = e.italic ?? void 0),
      (t.fontSize = e.fontSize ?? void 0),
      (t.typeface = e.typeface ?? void 0),
      (t.language = e.language ?? void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.variant = e.variant ?? void 0),
      (t.normalText = e.normalText ?? void 0),
      (t.literal = e.literal ?? void 0),
      t
    );
  },
};
function Pa() {
  return { kind: void 0, numerator: void 0, denominator: void 0 };
}
const Fa = {
  encode(e, t = new u()) {
    return (
      e.kind !== void 0 && t.uint32(8).int32(e.kind),
      e.numerator !== void 0 &&
        j.encode(e.numerator, t.uint32(18).fork()).join(),
      e.denominator !== void 0 &&
        j.encode(e.denominator, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Pa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.kind = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.numerator = j.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.denominator = j.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Fa.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Pa();
    return (
      (t.kind = e.kind ?? void 0),
      (t.numerator =
        e.numerator !== void 0 && e.numerator !== null
          ? j.fromPartial(e.numerator)
          : void 0),
      (t.denominator =
        e.denominator !== void 0 && e.denominator !== null
          ? j.fromPartial(e.denominator)
          : void 0),
      t
    );
  },
};
function Ia() {
  return { degree: void 0, radicand: void 0, hideDegree: void 0 };
}
const La = {
  encode(e, t = new u()) {
    return (
      e.degree !== void 0 && j.encode(e.degree, t.uint32(10).fork()).join(),
      e.radicand !== void 0 && j.encode(e.radicand, t.uint32(18).fork()).join(),
      e.hideDegree !== void 0 && t.uint32(24).bool(e.hideDegree),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ia();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.degree = j.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.radicand = j.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 24) break;
          i.hideDegree = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return La.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ia();
    return (
      (t.degree =
        e.degree !== void 0 && e.degree !== null
          ? j.fromPartial(e.degree)
          : void 0),
      (t.radicand =
        e.radicand !== void 0 && e.radicand !== null
          ? j.fromPartial(e.radicand)
          : void 0),
      (t.hideDegree = e.hideDegree ?? void 0),
      t
    );
  },
};
function Ra() {
  return {
    base: void 0,
    subscript: void 0,
    superscript: void 0,
    presubscript: void 0,
    presuperscript: void 0,
  };
}
const za = {
  encode(e, t = new u()) {
    return (
      e.base !== void 0 && j.encode(e.base, t.uint32(10).fork()).join(),
      e.subscript !== void 0 &&
        j.encode(e.subscript, t.uint32(18).fork()).join(),
      e.superscript !== void 0 &&
        j.encode(e.superscript, t.uint32(26).fork()).join(),
      e.presubscript !== void 0 &&
        j.encode(e.presubscript, t.uint32(34).fork()).join(),
      e.presuperscript !== void 0 &&
        j.encode(e.presuperscript, t.uint32(42).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ra();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.base = j.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.subscript = j.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.superscript = j.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.presubscript = j.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.presuperscript = j.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return za.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ra();
    return (
      (t.base =
        e.base !== void 0 && e.base !== null ? j.fromPartial(e.base) : void 0),
      (t.subscript =
        e.subscript !== void 0 && e.subscript !== null
          ? j.fromPartial(e.subscript)
          : void 0),
      (t.superscript =
        e.superscript !== void 0 && e.superscript !== null
          ? j.fromPartial(e.superscript)
          : void 0),
      (t.presubscript =
        e.presubscript !== void 0 && e.presubscript !== null
          ? j.fromPartial(e.presubscript)
          : void 0),
      (t.presuperscript =
        e.presuperscript !== void 0 && e.presuperscript !== null
          ? j.fromPartial(e.presuperscript)
          : void 0),
      t
    );
  },
};
function Ba() {
  return {
    operator: ``,
    lowerLimit: void 0,
    upperLimit: void 0,
    body: void 0,
    limitPlacement: void 0,
    hideSubscript: void 0,
    hideSuperscript: void 0,
  };
}
const Va = {
  encode(e, t = new u()) {
    return (
      e.operator !== `` && t.uint32(10).string(e.operator),
      e.lowerLimit !== void 0 &&
        j.encode(e.lowerLimit, t.uint32(18).fork()).join(),
      e.upperLimit !== void 0 &&
        j.encode(e.upperLimit, t.uint32(26).fork()).join(),
      e.body !== void 0 && j.encode(e.body, t.uint32(34).fork()).join(),
      e.limitPlacement !== void 0 && t.uint32(40).int32(e.limitPlacement),
      e.hideSubscript !== void 0 && t.uint32(48).bool(e.hideSubscript),
      e.hideSuperscript !== void 0 && t.uint32(56).bool(e.hideSuperscript),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ba();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.operator = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.lowerLimit = j.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.upperLimit = j.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.body = j.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 40) break;
          i.limitPlacement = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.hideSubscript = n.bool();
          continue;
        case 7:
          if (e !== 56) break;
          i.hideSuperscript = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Va.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ba();
    return (
      (t.operator = e.operator ?? ``),
      (t.lowerLimit =
        e.lowerLimit !== void 0 && e.lowerLimit !== null
          ? j.fromPartial(e.lowerLimit)
          : void 0),
      (t.upperLimit =
        e.upperLimit !== void 0 && e.upperLimit !== null
          ? j.fromPartial(e.upperLimit)
          : void 0),
      (t.body =
        e.body !== void 0 && e.body !== null ? j.fromPartial(e.body) : void 0),
      (t.limitPlacement = e.limitPlacement ?? void 0),
      (t.hideSubscript = e.hideSubscript ?? void 0),
      (t.hideSuperscript = e.hideSuperscript ?? void 0),
      t
    );
  },
};
function Ha() {
  return {
    beginDelimiter: void 0,
    separatorDelimiter: void 0,
    endDelimiter: void 0,
    items: [],
    grow: void 0,
    shape: void 0,
  };
}
const Ua = {
  encode(e, t = new u()) {
    (e.beginDelimiter !== void 0 && t.uint32(10).string(e.beginDelimiter),
      e.separatorDelimiter !== void 0 &&
        t.uint32(18).string(e.separatorDelimiter),
      e.endDelimiter !== void 0 && t.uint32(26).string(e.endDelimiter));
    for (let n of e.items) j.encode(n, t.uint32(34).fork()).join();
    return (
      e.grow !== void 0 && t.uint32(40).bool(e.grow),
      e.shape !== void 0 && t.uint32(50).string(e.shape),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ha();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.beginDelimiter = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.separatorDelimiter = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.endDelimiter = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.items.push(j.decode(n, n.uint32()));
          continue;
        case 5:
          if (e !== 40) break;
          i.grow = n.bool();
          continue;
        case 6:
          if (e !== 50) break;
          i.shape = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ua.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ha();
    return (
      (t.beginDelimiter = e.beginDelimiter ?? void 0),
      (t.separatorDelimiter = e.separatorDelimiter ?? void 0),
      (t.endDelimiter = e.endDelimiter ?? void 0),
      (t.items = e.items?.map((e) => j.fromPartial(e)) || []),
      (t.grow = e.grow ?? void 0),
      (t.shape = e.shape ?? void 0),
      t
    );
  },
};
function Wa() {
  return { name: void 0, argument: void 0 };
}
const Ga = {
  encode(e, t = new u()) {
    return (
      e.name !== void 0 && j.encode(e.name, t.uint32(10).fork()).join(),
      e.argument !== void 0 && j.encode(e.argument, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Wa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = j.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.argument = j.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ga.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Wa();
    return (
      (t.name =
        e.name !== void 0 && e.name !== null ? j.fromPartial(e.name) : void 0),
      (t.argument =
        e.argument !== void 0 && e.argument !== null
          ? j.fromPartial(e.argument)
          : void 0),
      t
    );
  },
};
function Ka() {
  return { justification: void 0 };
}
const qa = {
  encode(e, t = new u()) {
    return (
      e.justification !== void 0 && t.uint32(8).int32(e.justification),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ka();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.justification = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return qa.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ka();
    return ((t.justification = e.justification ?? void 0), t);
  },
};
function Ja() {
  return { cells: [] };
}
const Ya = {
  encode(e, t = new u()) {
    for (let n of e.cells) j.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ja();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.cells.push(j.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ya.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ja();
    return ((t.cells = e.cells?.map((e) => j.fromPartial(e)) || []), t);
  },
};
function Xa() {
  return { columns: [], rows: [], columnCount: void 0 };
}
const Za = {
  encode(e, t = new u()) {
    for (let n of e.columns) qa.encode(n, t.uint32(10).fork()).join();
    for (let n of e.rows) Ya.encode(n, t.uint32(18).fork()).join();
    return (e.columnCount !== void 0 && t.uint32(24).int32(e.columnCount), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Xa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.columns.push(qa.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          i.rows.push(Ya.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 24) break;
          i.columnCount = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Za.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Xa();
    return (
      (t.columns = e.columns?.map((e) => qa.fromPartial(e)) || []),
      (t.rows = e.rows?.map((e) => Ya.fromPartial(e)) || []),
      (t.columnCount = e.columnCount ?? void 0),
      t
    );
  },
};
function Qa() {
  return { character: ``, base: void 0, position: void 0 };
}
const $a = {
  encode(e, t = new u()) {
    return (
      e.character !== `` && t.uint32(10).string(e.character),
      e.base !== void 0 && j.encode(e.base, t.uint32(18).fork()).join(),
      e.position !== void 0 && t.uint32(24).int32(e.position),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Qa();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.character = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.base = j.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 24) break;
          i.position = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return $a.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Qa();
    return (
      (t.character = e.character ?? ``),
      (t.base =
        e.base !== void 0 && e.base !== null ? j.fromPartial(e.base) : void 0),
      (t.position = e.position ?? void 0),
      t
    );
  },
};
function eo() {
  return { position: void 0, base: void 0 };
}
const to = {
  encode(e, t = new u()) {
    return (
      e.position !== void 0 && t.uint32(8).int32(e.position),
      e.base !== void 0 && j.encode(e.base, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = eo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.position = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.base = j.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return to.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = eo();
    return (
      (t.position = e.position ?? void 0),
      (t.base =
        e.base !== void 0 && e.base !== null ? j.fromPartial(e.base) : void 0),
      t
    );
  },
};
function no() {
  return {
    body: void 0,
    hideTop: void 0,
    hideBottom: void 0,
    hideLeft: void 0,
    hideRight: void 0,
    strikeHorizontal: void 0,
    strikeVertical: void 0,
    strikeTopLeftToBottomRight: void 0,
    strikeBottomLeftToTopRight: void 0,
  };
}
const ro = {
  encode(e, t = new u()) {
    return (
      e.body !== void 0 && j.encode(e.body, t.uint32(10).fork()).join(),
      e.hideTop !== void 0 && t.uint32(16).bool(e.hideTop),
      e.hideBottom !== void 0 && t.uint32(24).bool(e.hideBottom),
      e.hideLeft !== void 0 && t.uint32(32).bool(e.hideLeft),
      e.hideRight !== void 0 && t.uint32(40).bool(e.hideRight),
      e.strikeHorizontal !== void 0 && t.uint32(48).bool(e.strikeHorizontal),
      e.strikeVertical !== void 0 && t.uint32(56).bool(e.strikeVertical),
      e.strikeTopLeftToBottomRight !== void 0 &&
        t.uint32(64).bool(e.strikeTopLeftToBottomRight),
      e.strikeBottomLeftToTopRight !== void 0 &&
        t.uint32(72).bool(e.strikeBottomLeftToTopRight),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = no();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.body = j.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.hideTop = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.hideBottom = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.hideLeft = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.hideRight = n.bool();
          continue;
        case 6:
          if (e !== 48) break;
          i.strikeHorizontal = n.bool();
          continue;
        case 7:
          if (e !== 56) break;
          i.strikeVertical = n.bool();
          continue;
        case 8:
          if (e !== 64) break;
          i.strikeTopLeftToBottomRight = n.bool();
          continue;
        case 9:
          if (e !== 72) break;
          i.strikeBottomLeftToTopRight = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ro.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = no();
    return (
      (t.body =
        e.body !== void 0 && e.body !== null ? j.fromPartial(e.body) : void 0),
      (t.hideTop = e.hideTop ?? void 0),
      (t.hideBottom = e.hideBottom ?? void 0),
      (t.hideLeft = e.hideLeft ?? void 0),
      (t.hideRight = e.hideRight ?? void 0),
      (t.strikeHorizontal = e.strikeHorizontal ?? void 0),
      (t.strikeVertical = e.strikeVertical ?? void 0),
      (t.strikeTopLeftToBottomRight = e.strikeTopLeftToBottomRight ?? void 0),
      (t.strikeBottomLeftToTopRight = e.strikeBottomLeftToTopRight ?? void 0),
      t
    );
  },
};
function io() {
  return { kind: void 0, base: void 0, limit: void 0 };
}
const ao = {
  encode(e, t = new u()) {
    return (
      e.kind !== void 0 && t.uint32(8).int32(e.kind),
      e.base !== void 0 && j.encode(e.base, t.uint32(18).fork()).join(),
      e.limit !== void 0 && j.encode(e.limit, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = io();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.kind = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.base = j.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.limit = j.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ao.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = io();
    return (
      (t.kind = e.kind ?? void 0),
      (t.base =
        e.base !== void 0 && e.base !== null ? j.fromPartial(e.base) : void 0),
      (t.limit =
        e.limit !== void 0 && e.limit !== null
          ? j.fromPartial(e.limit)
          : void 0),
      t
    );
  },
};
function oo() {
  return {
    body: void 0,
    show: void 0,
    zeroWidth: void 0,
    zeroAscent: void 0,
    zeroDescent: void 0,
  };
}
const so = {
  encode(e, t = new u()) {
    return (
      e.body !== void 0 && j.encode(e.body, t.uint32(10).fork()).join(),
      e.show !== void 0 && t.uint32(16).bool(e.show),
      e.zeroWidth !== void 0 && t.uint32(24).bool(e.zeroWidth),
      e.zeroAscent !== void 0 && t.uint32(32).bool(e.zeroAscent),
      e.zeroDescent !== void 0 && t.uint32(40).bool(e.zeroDescent),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = oo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.body = j.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.show = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.zeroWidth = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.zeroAscent = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.zeroDescent = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return so.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = oo();
    return (
      (t.body =
        e.body !== void 0 && e.body !== null ? j.fromPartial(e.body) : void 0),
      (t.show = e.show ?? void 0),
      (t.zeroWidth = e.zeroWidth ?? void 0),
      (t.zeroAscent = e.zeroAscent ?? void 0),
      (t.zeroDescent = e.zeroDescent ?? void 0),
      t
    );
  },
};
function co() {
  return { rows: [], justification: void 0, baseJustification: void 0 };
}
const lo = {
  encode(e, t = new u()) {
    for (let n of e.rows) j.encode(n, t.uint32(10).fork()).join();
    return (
      e.justification !== void 0 && t.uint32(16).int32(e.justification),
      e.baseJustification !== void 0 &&
        t.uint32(26).string(e.baseJustification),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = co();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.rows.push(j.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 16) break;
          i.justification = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.baseJustification = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return lo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = co();
    return (
      (t.rows = e.rows?.map((e) => j.fromPartial(e)) || []),
      (t.justification = e.justification ?? void 0),
      (t.baseJustification = e.baseJustification ?? void 0),
      t
    );
  },
};
var uo = e({
  AvLst: () => Y,
  BodyProperties: () => Lc,
  Camera3D: () => ss,
  ChartReference: () => fs,
  CodeBlockElement: () => vl,
  CodeBlockKind: () => vo,
  CodeEnvironment: () => bl,
  CodeExecutionMeta: () => gl,
  CodeLineRange: () => ml,
  CodeResult: () => wl,
  CodeThemeRef: () => fl,
  ColorMap: () => Z,
  ColorScheme: () => zo,
  ConditionalTableStyle: () => yc,
  ConditionalTableStyle_Condition: () => bo,
  Connector: () => $s,
  ConnectorLineStyle: () => El,
  ConnectorLineStyle_LineCap: () => So,
  ConnectorLineStyle_LineEnd: () => Q,
  ConnectorLineStyle_LineEndLength: () => Eo,
  ConnectorLineStyle_LineEndType: () => wo,
  ConnectorLineStyle_LineEndWidth: () => To,
  ConnectorLineStyle_LineJoin: () => Co,
  CustomPath: () => ul,
  Effect: () => J,
  EffectStyle: () => Oc,
  EffectType: () => _o,
  Element: () => P,
  ElementPlacement: () => Zs,
  ElementPlacementType: () => mo,
  ElementType: () => go,
  ElementWrap: () => Ys,
  ElementWrapType: () => ho,
  EmbeddedArtifactElement: () => ms,
  EmbeddedFont: () => Mo,
  EmbeddedFontType: () => po,
  FontDefinition: () => Po,
  GlowEffect: () => jc,
  Hyperlink: () => q,
  ImageElement: () => Uc,
  ImageMask: () => X,
  InlineNode: () => wc,
  Layout: () => Zo,
  LightRig3D: () => ls,
  Paragraph: () => G,
  PathArcTo: () => ol,
  PathClose: () => el,
  PathCommand: () => cl,
  PathCubicBezierTo: () => il,
  PathLineTo: () => Qc,
  PathMoveTo: () => Xc,
  PathQuadBezierTo: () => nl,
  Presentation: () => Oo,
  PresentationGuide: () => qo,
  PresentationGuide_GuideOrientation: () => yo,
  PresentationViewProperties: () => Go,
  RectFormula: () => Jc,
  ReflectionEffect: () => Fc,
  Rotation3D: () => L,
  Scene3D: () => ns,
  Script: () => Sl,
  Script_ReturnMode: () => xo,
  Shape3D: () => is,
  Shape3D_Bevel: () => I,
  ShapeElement: () => zc,
  Slide: () => N,
  SlideFurnitureVisibility: () => Yo,
  SmartArtConnection: () => qs,
  SmartArtDataModel: () => Us,
  SmartArtElement: () => gs,
  SmartArtLayoutAlgorithm: () => bs,
  SmartArtLayoutAtom: () => z,
  SmartArtLayoutChoose: () => js,
  SmartArtLayoutChooseBranch: () => Ns,
  SmartArtLayoutConstraint: () => Ls,
  SmartArtLayoutConstraints: () => Fs,
  SmartArtLayoutForEach: () => ks,
  SmartArtLayoutIterator: () => B,
  SmartArtLayoutNode: () => R,
  SmartArtLayoutParameter: () => Ss,
  SmartArtLayoutPresentationOf: () => Ds,
  SmartArtLayoutRule: () => Vs,
  SmartArtLayoutRules: () => zs,
  SmartArtLayoutShape: () => ws,
  SmartArtPoint: () => Gs,
  SoftEdgesEffect: () => Nc,
  StyleReference: () => F,
  TableBorder: () => H,
  TableBorders: () => ac,
  TableCell: () => dc,
  TableCellBorders: () => sc,
  TableCellMargins: () => lc,
  TableCellStyle: () => gc,
  TableCell_Lines: () => U,
  TableElement: () => tc,
  TableProperties: () => V,
  TableRow: () => mc,
  TableStyleDefinition: () => xc,
  TableStylePart: () => W,
  TableStyles: () => Uo,
  TextLevelStyleCollection: () => Ao,
  TextRun: () => K,
  Theme: () => M,
  ThemeColor: () => Vo,
  ThemeObjectDefaults: () => Lo,
  VideoElement: () => Gc,
  protobufPackage: () => fo,
});
const fo = `oaiproto.coworker.pptx`;
let po = (function (e) {
    return (
      (e[(e.EMBEDDED_FONT_TYPE_UNSPECIFIED = 0)] =
        `EMBEDDED_FONT_TYPE_UNSPECIFIED`),
      (e[(e.EMBEDDED_FONT_TYPE_REGULAR = 1)] = `EMBEDDED_FONT_TYPE_REGULAR`),
      (e[(e.EMBEDDED_FONT_TYPE_BOLD = 2)] = `EMBEDDED_FONT_TYPE_BOLD`),
      (e[(e.EMBEDDED_FONT_TYPE_ITALIC = 3)] = `EMBEDDED_FONT_TYPE_ITALIC`),
      (e[(e.EMBEDDED_FONT_TYPE_BOLD_ITALIC = 4)] =
        `EMBEDDED_FONT_TYPE_BOLD_ITALIC`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  mo = (function (e) {
    return (
      (e[(e.ELEMENT_PLACEMENT_TYPE_UNSPECIFIED = 0)] =
        `ELEMENT_PLACEMENT_TYPE_UNSPECIFIED`),
      (e[(e.ELEMENT_PLACEMENT_TYPE_INLINE = 1)] =
        `ELEMENT_PLACEMENT_TYPE_INLINE`),
      (e[(e.ELEMENT_PLACEMENT_TYPE_ANCHORED = 2)] =
        `ELEMENT_PLACEMENT_TYPE_ANCHORED`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  ho = (function (e) {
    return (
      (e[(e.ELEMENT_WRAP_TYPE_UNSPECIFIED = 0)] =
        `ELEMENT_WRAP_TYPE_UNSPECIFIED`),
      (e[(e.ELEMENT_WRAP_TYPE_NONE = 1)] = `ELEMENT_WRAP_TYPE_NONE`),
      (e[(e.ELEMENT_WRAP_TYPE_SQUARE = 2)] = `ELEMENT_WRAP_TYPE_SQUARE`),
      (e[(e.ELEMENT_WRAP_TYPE_TIGHT = 3)] = `ELEMENT_WRAP_TYPE_TIGHT`),
      (e[(e.ELEMENT_WRAP_TYPE_THROUGH = 4)] = `ELEMENT_WRAP_TYPE_THROUGH`),
      (e[(e.ELEMENT_WRAP_TYPE_TOP_AND_BOTTOM = 5)] =
        `ELEMENT_WRAP_TYPE_TOP_AND_BOTTOM`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  go = (function (e) {
    return (
      (e[(e.ELEMENT_TYPE_UNSPECIFIED = 0)] = `ELEMENT_TYPE_UNSPECIFIED`),
      (e[(e.ELEMENT_TYPE_TEXT = 1)] = `ELEMENT_TYPE_TEXT`),
      (e[(e.ELEMENT_TYPE_TEXT_GROUP = 2)] = `ELEMENT_TYPE_TEXT_GROUP`),
      (e[(e.ELEMENT_TYPE_IMAGE = 3)] = `ELEMENT_TYPE_IMAGE`),
      (e[(e.ELEMENT_TYPE_CHART = 4)] = `ELEMENT_TYPE_CHART`),
      (e[(e.ELEMENT_TYPE_SHAPE = 5)] = `ELEMENT_TYPE_SHAPE`),
      (e[(e.ELEMENT_TYPE_CHART_REFERENCE = 6)] =
        `ELEMENT_TYPE_CHART_REFERENCE`),
      (e[(e.ELEMENT_TYPE_IMAGE_REFERENCE = 7)] =
        `ELEMENT_TYPE_IMAGE_REFERENCE`),
      (e[(e.ELEMENT_TYPE_VIDEO_REFERENCE = 8)] =
        `ELEMENT_TYPE_VIDEO_REFERENCE`),
      (e[(e.ELEMENT_TYPE_TABLE = 9)] = `ELEMENT_TYPE_TABLE`),
      (e[(e.ELEMENT_TYPE_GROUP = 10)] = `ELEMENT_TYPE_GROUP`),
      (e[(e.ELEMENT_TYPE_EMBEDDED_ARTIFACT = 11)] =
        `ELEMENT_TYPE_EMBEDDED_ARTIFACT`),
      (e[(e.ELEMENT_TYPE_SMART_ART = 12)] = `ELEMENT_TYPE_SMART_ART`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  _o = (function (e) {
    return (
      (e[(e.EFFECT_TYPE_UNSPECIFIED = 0)] = `EFFECT_TYPE_UNSPECIFIED`),
      (e[(e.EFFECT_TYPE_OUTER_SHADOW = 1)] = `EFFECT_TYPE_OUTER_SHADOW`),
      (e[(e.EFFECT_TYPE_INNER_SHADOW = 2)] = `EFFECT_TYPE_INNER_SHADOW`),
      (e[(e.EFFECT_TYPE_GLOW = 3)] = `EFFECT_TYPE_GLOW`),
      (e[(e.EFFECT_TYPE_REFLECTION = 4)] = `EFFECT_TYPE_REFLECTION`),
      (e[(e.EFFECT_TYPE_SOFT_EDGES = 5)] = `EFFECT_TYPE_SOFT_EDGES`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  vo = (function (e) {
    return (
      (e[(e.CODE_BLOCK_KIND_UNSPECIFIED = 0)] = `CODE_BLOCK_KIND_UNSPECIFIED`),
      (e[(e.CODE_BLOCK_KIND_SOURCE_ONLY = 1)] = `CODE_BLOCK_KIND_SOURCE_ONLY`),
      (e[(e.CODE_BLOCK_KIND_OUTPUT_ONLY = 2)] = `CODE_BLOCK_KIND_OUTPUT_ONLY`),
      (e[(e.CODE_BLOCK_KIND_SOURCE_THEN_OUTPUT = 3)] =
        `CODE_BLOCK_KIND_SOURCE_THEN_OUTPUT`),
      (e[(e.CODE_BLOCK_KIND_SOURCE_OUTPUT_SPLIT = 4)] =
        `CODE_BLOCK_KIND_SOURCE_OUTPUT_SPLIT`),
      (e[(e.CODE_BLOCK_KIND_PREVIEW_ONLY = 5)] =
        `CODE_BLOCK_KIND_PREVIEW_ONLY`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  yo = (function (e) {
    return (
      (e[(e.GUIDE_ORIENTATION_UNSPECIFIED = 0)] =
        `GUIDE_ORIENTATION_UNSPECIFIED`),
      (e[(e.GUIDE_ORIENTATION_HORIZONTAL = 1)] =
        `GUIDE_ORIENTATION_HORIZONTAL`),
      (e[(e.GUIDE_ORIENTATION_VERTICAL = 2)] = `GUIDE_ORIENTATION_VERTICAL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  bo = (function (e) {
    return (
      (e[(e.CONDITION_UNSPECIFIED = 0)] = `CONDITION_UNSPECIFIED`),
      (e[(e.CONDITION_WHOLE_TABLE = 1)] = `CONDITION_WHOLE_TABLE`),
      (e[(e.CONDITION_FIRST_ROW = 2)] = `CONDITION_FIRST_ROW`),
      (e[(e.CONDITION_LAST_ROW = 3)] = `CONDITION_LAST_ROW`),
      (e[(e.CONDITION_FIRST_COLUMN = 4)] = `CONDITION_FIRST_COLUMN`),
      (e[(e.CONDITION_LAST_COLUMN = 5)] = `CONDITION_LAST_COLUMN`),
      (e[(e.CONDITION_BANDED_ROW_ODD = 6)] = `CONDITION_BANDED_ROW_ODD`),
      (e[(e.CONDITION_BANDED_ROW_EVEN = 7)] = `CONDITION_BANDED_ROW_EVEN`),
      (e[(e.CONDITION_BANDED_COLUMN_ODD = 8)] = `CONDITION_BANDED_COLUMN_ODD`),
      (e[(e.CONDITION_BANDED_COLUMN_EVEN = 9)] =
        `CONDITION_BANDED_COLUMN_EVEN`),
      (e[(e.CONDITION_TOP_LEFT_CELL = 10)] = `CONDITION_TOP_LEFT_CELL`),
      (e[(e.CONDITION_TOP_RIGHT_CELL = 11)] = `CONDITION_TOP_RIGHT_CELL`),
      (e[(e.CONDITION_BOTTOM_LEFT_CELL = 12)] = `CONDITION_BOTTOM_LEFT_CELL`),
      (e[(e.CONDITION_BOTTOM_RIGHT_CELL = 13)] = `CONDITION_BOTTOM_RIGHT_CELL`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  xo = (function (e) {
    return (
      (e[(e.RETURN_MODE_UNSPECIFIED = 0)] = `RETURN_MODE_UNSPECIFIED`),
      (e[(e.RETURN_MODE_VALUE = 1)] = `RETURN_MODE_VALUE`),
      (e[(e.RETURN_MODE_OBJECT = 2)] = `RETURN_MODE_OBJECT`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  So = (function (e) {
    return (
      (e[(e.LINE_CAP_UNSPECIFIED = 0)] = `LINE_CAP_UNSPECIFIED`),
      (e[(e.LINE_CAP_FLAT = 1)] = `LINE_CAP_FLAT`),
      (e[(e.LINE_CAP_ROUND = 2)] = `LINE_CAP_ROUND`),
      (e[(e.LINE_CAP_SQUARE = 3)] = `LINE_CAP_SQUARE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Co = (function (e) {
    return (
      (e[(e.LINE_JOIN_UNSPECIFIED = 0)] = `LINE_JOIN_UNSPECIFIED`),
      (e[(e.LINE_JOIN_ROUND = 1)] = `LINE_JOIN_ROUND`),
      (e[(e.LINE_JOIN_BEVEL = 2)] = `LINE_JOIN_BEVEL`),
      (e[(e.LINE_JOIN_MITER = 3)] = `LINE_JOIN_MITER`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  wo = (function (e) {
    return (
      (e[(e.LINE_END_TYPE_UNSPECIFIED = 0)] = `LINE_END_TYPE_UNSPECIFIED`),
      (e[(e.LINE_END_TYPE_NONE = 1)] = `LINE_END_TYPE_NONE`),
      (e[(e.LINE_END_TYPE_TRIANGLE = 2)] = `LINE_END_TYPE_TRIANGLE`),
      (e[(e.LINE_END_TYPE_STEALTH = 3)] = `LINE_END_TYPE_STEALTH`),
      (e[(e.LINE_END_TYPE_DIAMOND = 4)] = `LINE_END_TYPE_DIAMOND`),
      (e[(e.LINE_END_TYPE_OVAL = 5)] = `LINE_END_TYPE_OVAL`),
      (e[(e.LINE_END_TYPE_ARROW = 6)] = `LINE_END_TYPE_ARROW`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  To = (function (e) {
    return (
      (e[(e.LINE_END_WIDTH_UNSPECIFIED = 0)] = `LINE_END_WIDTH_UNSPECIFIED`),
      (e[(e.LINE_END_WIDTH_SMALL = 1)] = `LINE_END_WIDTH_SMALL`),
      (e[(e.LINE_END_WIDTH_MEDIUM = 2)] = `LINE_END_WIDTH_MEDIUM`),
      (e[(e.LINE_END_WIDTH_LARGE = 3)] = `LINE_END_WIDTH_LARGE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({}),
  Eo = (function (e) {
    return (
      (e[(e.LINE_END_LENGTH_UNSPECIFIED = 0)] = `LINE_END_LENGTH_UNSPECIFIED`),
      (e[(e.LINE_END_LENGTH_SMALL = 1)] = `LINE_END_LENGTH_SMALL`),
      (e[(e.LINE_END_LENGTH_MEDIUM = 2)] = `LINE_END_LENGTH_MEDIUM`),
      (e[(e.LINE_END_LENGTH_LARGE = 3)] = `LINE_END_LENGTH_LARGE`),
      (e[(e.UNRECOGNIZED = -1)] = `UNRECOGNIZED`),
      e
    );
  })({});
function Do() {
  return {
    id: void 0,
    slides: [],
    theme: void 0,
    layouts: [],
    charts: [],
    images: [],
    contentReferences: [],
    people: [],
    threads: [],
    fonts: [],
    defaultTextStyle: void 0,
    textStyles: [],
    tableStyles: void 0,
    viewProperties: void 0,
    firstSlideNumber: void 0,
  };
}
const Oo = {
  encode(e, t = new u()) {
    e.id !== void 0 && t.uint32(82).string(e.id);
    for (let n of e.slides) N.encode(n, t.uint32(10).fork()).join();
    e.theme !== void 0 && M.encode(e.theme, t.uint32(18).fork()).join();
    for (let n of e.layouts) Zo.encode(n, t.uint32(26).fork()).join();
    for (let n of e.charts) lr.encode(n, t.uint32(74).fork()).join();
    for (let n of e.images) Jt.encode(n, t.uint32(34).fork()).join();
    for (let n of e.contentReferences) Xt.encode(n, t.uint32(42).fork()).join();
    for (let n of e.people) en.encode(n, t.uint32(90).fork()).join();
    for (let n of e.threads) Dn.encode(n, t.uint32(98).fork()).join();
    for (let n of e.fonts) Po.encode(n, t.uint32(106).fork()).join();
    e.defaultTextStyle !== void 0 &&
      Ao.encode(e.defaultTextStyle, t.uint32(122).fork()).join();
    for (let n of e.textStyles) zt.encode(n, t.uint32(50).fork()).join();
    return (
      e.tableStyles !== void 0 &&
        Uo.encode(e.tableStyles, t.uint32(58).fork()).join(),
      e.viewProperties !== void 0 &&
        Go.encode(e.viewProperties, t.uint32(66).fork()).join(),
      e.firstSlideNumber !== void 0 && t.uint32(112).int32(e.firstSlideNumber),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Do();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 10:
          if (e !== 82) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 10) break;
          i.slides.push(N.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          i.theme = M.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.layouts.push(Zo.decode(n, n.uint32()));
          continue;
        case 9:
          if (e !== 74) break;
          i.charts.push(lr.decode(n, n.uint32()));
          continue;
        case 4:
          if (e !== 34) break;
          i.images.push(Jt.decode(n, n.uint32()));
          continue;
        case 5:
          if (e !== 42) break;
          i.contentReferences.push(Xt.decode(n, n.uint32()));
          continue;
        case 11:
          if (e !== 90) break;
          i.people.push(en.decode(n, n.uint32()));
          continue;
        case 12:
          if (e !== 98) break;
          i.threads.push(Dn.decode(n, n.uint32()));
          continue;
        case 13:
          if (e !== 106) break;
          i.fonts.push(Po.decode(n, n.uint32()));
          continue;
        case 15:
          if (e !== 122) break;
          i.defaultTextStyle = Ao.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.textStyles.push(zt.decode(n, n.uint32()));
          continue;
        case 7:
          if (e !== 58) break;
          i.tableStyles = Uo.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.viewProperties = Go.decode(n, n.uint32());
          continue;
        case 14:
          if (e !== 112) break;
          i.firstSlideNumber = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Oo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Do();
    return (
      (t.id = e.id ?? void 0),
      (t.slides = e.slides?.map((e) => N.fromPartial(e)) || []),
      (t.theme =
        e.theme !== void 0 && e.theme !== null
          ? M.fromPartial(e.theme)
          : void 0),
      (t.layouts = e.layouts?.map((e) => Zo.fromPartial(e)) || []),
      (t.charts = e.charts?.map((e) => lr.fromPartial(e)) || []),
      (t.images = e.images?.map((e) => Jt.fromPartial(e)) || []),
      (t.contentReferences =
        e.contentReferences?.map((e) => Xt.fromPartial(e)) || []),
      (t.people = e.people?.map((e) => en.fromPartial(e)) || []),
      (t.threads = e.threads?.map((e) => Dn.fromPartial(e)) || []),
      (t.fonts = e.fonts?.map((e) => Po.fromPartial(e)) || []),
      (t.defaultTextStyle =
        e.defaultTextStyle !== void 0 && e.defaultTextStyle !== null
          ? Ao.fromPartial(e.defaultTextStyle)
          : void 0),
      (t.textStyles = e.textStyles?.map((e) => zt.fromPartial(e)) || []),
      (t.tableStyles =
        e.tableStyles !== void 0 && e.tableStyles !== null
          ? Uo.fromPartial(e.tableStyles)
          : void 0),
      (t.viewProperties =
        e.viewProperties !== void 0 && e.viewProperties !== null
          ? Go.fromPartial(e.viewProperties)
          : void 0),
      (t.firstSlideNumber = e.firstSlideNumber ?? void 0),
      t
    );
  },
};
function ko() {
  return { levels: [] };
}
const Ao = {
  encode(e, t = new u()) {
    for (let n of e.levels) b.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ko();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.levels.push(b.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ao.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ko();
    return ((t.levels = e.levels?.map((e) => b.fromPartial(e)) || []), t);
  },
};
function jo() {
  return {
    type: 0,
    contentType: ``,
    data: new Uint8Array(),
    subsetted: void 0,
  };
}
const Mo = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(24).int32(e.type),
      e.contentType !== `` && t.uint32(34).string(e.contentType),
      e.data.length !== 0 && t.uint32(42).bytes(e.data),
      e.subsetted !== void 0 && t.uint32(48).bool(e.subsetted),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = jo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 3:
          if (e !== 24) break;
          i.type = n.int32();
          continue;
        case 4:
          if (e !== 34) break;
          i.contentType = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.data = n.bytes();
          continue;
        case 6:
          if (e !== 48) break;
          i.subsetted = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Mo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = jo();
    return (
      (t.type = e.type ?? 0),
      (t.contentType = e.contentType ?? ``),
      (t.data = e.data ?? new Uint8Array()),
      (t.subsetted = e.subsetted ?? void 0),
      t
    );
  },
};
function No() {
  return { name: void 0, altName: void 0, family: void 0, embeddedFonts: [] };
}
const Po = {
  encode(e, t = new u()) {
    (e.name !== void 0 && t.uint32(10).string(e.name),
      e.altName !== void 0 && t.uint32(18).string(e.altName),
      e.family !== void 0 && t.uint32(26).string(e.family));
    for (let n of e.embeddedFonts) Mo.encode(n, t.uint32(34).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = No();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.altName = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.family = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.embeddedFonts.push(Mo.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Po.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = No();
    return (
      (t.name = e.name ?? void 0),
      (t.altName = e.altName ?? void 0),
      (t.family = e.family ?? void 0),
      (t.embeddedFonts = e.embeddedFonts?.map((e) => Mo.fromPartial(e)) || []),
      t
    );
  },
};
function Fo() {
  return {
    colorScheme: void 0,
    backgroundFillStyleList: [],
    fillStyleList: [],
    lineStyleList: [],
    effectStyleList: [],
    fontScheme: void 0,
    name: void 0,
    objectDefaults: void 0,
  };
}
const M = {
  encode(e, t = new u()) {
    e.colorScheme !== void 0 &&
      zo.encode(e.colorScheme, t.uint32(10).fork()).join();
    for (let n of e.backgroundFillStyleList)
      g.encode(n, t.uint32(18).fork()).join();
    for (let n of e.fillStyleList) g.encode(n, t.uint32(58).fork()).join();
    for (let n of e.lineStyleList) x.encode(n, t.uint32(26).fork()).join();
    for (let n of e.effectStyleList) Oc.encode(n, t.uint32(34).fork()).join();
    return (
      e.fontScheme !== void 0 &&
        et.encode(e.fontScheme, t.uint32(42).fork()).join(),
      e.name !== void 0 && t.uint32(50).string(e.name),
      e.objectDefaults !== void 0 &&
        Lo.encode(e.objectDefaults, t.uint32(66).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Fo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.colorScheme = zo.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.backgroundFillStyleList.push(g.decode(n, n.uint32()));
          continue;
        case 7:
          if (e !== 58) break;
          i.fillStyleList.push(g.decode(n, n.uint32()));
          continue;
        case 3:
          if (e !== 26) break;
          i.lineStyleList.push(x.decode(n, n.uint32()));
          continue;
        case 4:
          if (e !== 34) break;
          i.effectStyleList.push(Oc.decode(n, n.uint32()));
          continue;
        case 5:
          if (e !== 42) break;
          i.fontScheme = et.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.name = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.objectDefaults = Lo.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return M.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Fo();
    return (
      (t.colorScheme =
        e.colorScheme !== void 0 && e.colorScheme !== null
          ? zo.fromPartial(e.colorScheme)
          : void 0),
      (t.backgroundFillStyleList =
        e.backgroundFillStyleList?.map((e) => g.fromPartial(e)) || []),
      (t.fillStyleList = e.fillStyleList?.map((e) => g.fromPartial(e)) || []),
      (t.lineStyleList = e.lineStyleList?.map((e) => x.fromPartial(e)) || []),
      (t.effectStyleList =
        e.effectStyleList?.map((e) => Oc.fromPartial(e)) || []),
      (t.fontScheme =
        e.fontScheme !== void 0 && e.fontScheme !== null
          ? et.fromPartial(e.fontScheme)
          : void 0),
      (t.name = e.name ?? void 0),
      (t.objectDefaults =
        e.objectDefaults !== void 0 && e.objectDefaults !== null
          ? Lo.fromPartial(e.objectDefaults)
          : void 0),
      t
    );
  },
};
function Io() {
  return { shape: void 0, line: void 0, text: void 0 };
}
const Lo = {
  encode(e, t = new u()) {
    return (
      e.shape !== void 0 && P.encode(e.shape, t.uint32(10).fork()).join(),
      e.line !== void 0 && P.encode(e.line, t.uint32(18).fork()).join(),
      e.text !== void 0 && P.encode(e.text, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Io();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.shape = P.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.line = P.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.text = P.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Lo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Io();
    return (
      (t.shape =
        e.shape !== void 0 && e.shape !== null
          ? P.fromPartial(e.shape)
          : void 0),
      (t.line =
        e.line !== void 0 && e.line !== null ? P.fromPartial(e.line) : void 0),
      (t.text =
        e.text !== void 0 && e.text !== null ? P.fromPartial(e.text) : void 0),
      t
    );
  },
};
function Ro() {
  return { name: ``, colors: [] };
}
const zo = {
  encode(e, t = new u()) {
    e.name !== `` && t.uint32(10).string(e.name);
    for (let n of e.colors) Vo.encode(n, t.uint32(18).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ro();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.colors.push(Vo.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return zo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ro();
    return (
      (t.name = e.name ?? ``),
      (t.colors = e.colors?.map((e) => Vo.fromPartial(e)) || []),
      t
    );
  },
};
function Bo() {
  return { name: ``, color: void 0 };
}
const Vo = {
  encode(e, t = new u()) {
    return (
      e.name !== `` && t.uint32(10).string(e.name),
      e.color !== void 0 && m.encode(e.color, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Bo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.color = m.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Vo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Bo();
    return (
      (t.name = e.name ?? ``),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      t
    );
  },
};
function Ho() {
  return { defaultStyleId: void 0, outerXml: void 0, definitions: [] };
}
const Uo = {
  encode(e, t = new u()) {
    (e.defaultStyleId !== void 0 && t.uint32(10).string(e.defaultStyleId),
      e.outerXml !== void 0 && t.uint32(18).string(e.outerXml));
    for (let n of e.definitions) xc.encode(n, t.uint32(26).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ho();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.defaultStyleId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.outerXml = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.definitions.push(xc.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Uo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ho();
    return (
      (t.defaultStyleId = e.defaultStyleId ?? void 0),
      (t.outerXml = e.outerXml ?? void 0),
      (t.definitions = e.definitions?.map((e) => xc.fromPartial(e)) || []),
      t
    );
  },
};
function Wo() {
  return {
    gridSpacingCxEmu: void 0,
    gridSpacingCyEmu: void 0,
    slideViewSnapToGrid: void 0,
    slideViewSnapToObjects: void 0,
    slideViewShowGuides: void 0,
  };
}
const Go = {
  encode(e, t = new u()) {
    return (
      e.gridSpacingCxEmu !== void 0 && t.uint32(8).int64(e.gridSpacingCxEmu),
      e.gridSpacingCyEmu !== void 0 && t.uint32(16).int64(e.gridSpacingCyEmu),
      e.slideViewSnapToGrid !== void 0 &&
        t.uint32(24).bool(e.slideViewSnapToGrid),
      e.slideViewSnapToObjects !== void 0 &&
        t.uint32(32).bool(e.slideViewSnapToObjects),
      e.slideViewShowGuides !== void 0 &&
        t.uint32(40).bool(e.slideViewShowGuides),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Wo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.gridSpacingCxEmu = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.gridSpacingCyEmu = $(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.slideViewSnapToGrid = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.slideViewSnapToObjects = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.slideViewShowGuides = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Go.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Wo();
    return (
      (t.gridSpacingCxEmu = e.gridSpacingCxEmu ?? void 0),
      (t.gridSpacingCyEmu = e.gridSpacingCyEmu ?? void 0),
      (t.slideViewSnapToGrid = e.slideViewSnapToGrid ?? void 0),
      (t.slideViewSnapToObjects = e.slideViewSnapToObjects ?? void 0),
      (t.slideViewShowGuides = e.slideViewShowGuides ?? void 0),
      t
    );
  },
};
function Ko() {
  return {
    id: void 0,
    name: void 0,
    orientation: 0,
    position: void 0,
    userDrawn: void 0,
    color: void 0,
  };
}
const qo = {
  encode(e, t = new u()) {
    return (
      e.id !== void 0 && t.uint32(8).uint32(e.id),
      e.name !== void 0 && t.uint32(18).string(e.name),
      e.orientation !== 0 && t.uint32(24).int32(e.orientation),
      e.position !== void 0 && t.uint32(32).int32(e.position),
      e.userDrawn !== void 0 && t.uint32(40).bool(e.userDrawn),
      e.color !== void 0 && m.encode(e.color, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ko();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.id = n.uint32();
          continue;
        case 2:
          if (e !== 18) break;
          i.name = n.string();
          continue;
        case 3:
          if (e !== 24) break;
          i.orientation = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.position = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.userDrawn = n.bool();
          continue;
        case 6:
          if (e !== 50) break;
          i.color = m.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return qo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ko();
    return (
      (t.id = e.id ?? void 0),
      (t.name = e.name ?? void 0),
      (t.orientation = e.orientation ?? 0),
      (t.position = e.position ?? void 0),
      (t.userDrawn = e.userDrawn ?? void 0),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      t
    );
  },
};
function Jo() {
  return {
    slideNumber: void 0,
    header: void 0,
    footer: void 0,
    dateTime: void 0,
  };
}
const Yo = {
  encode(e, t = new u()) {
    return (
      e.slideNumber !== void 0 && t.uint32(8).bool(e.slideNumber),
      e.header !== void 0 && t.uint32(16).bool(e.header),
      e.footer !== void 0 && t.uint32(24).bool(e.footer),
      e.dateTime !== void 0 && t.uint32(32).bool(e.dateTime),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Jo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.slideNumber = n.bool();
          continue;
        case 2:
          if (e !== 16) break;
          i.header = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.footer = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.dateTime = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Yo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Jo();
    return (
      (t.slideNumber = e.slideNumber ?? void 0),
      (t.header = e.header ?? void 0),
      (t.footer = e.footer ?? void 0),
      (t.dateTime = e.dateTime ?? void 0),
      t
    );
  },
};
function Xo() {
  return {
    id: ``,
    innerXml: void 0,
    outerXml: void 0,
    name: ``,
    type: ``,
    background: void 0,
    elements: [],
    bodyLevelStyles: [],
    titleLevelStyles: [],
    otherLevelStyles: [],
    parentLayoutId: ``,
    colorMap: void 0,
    theme: void 0,
    showMasterShapes: void 0,
    showMasterPlaceholderAnimations: void 0,
    matchingName: void 0,
    preserve: void 0,
    userDrawn: void 0,
    furnitureVisibility: void 0,
    slideGuides: [],
  };
}
const Zo = {
  encode(e, t = new u()) {
    (e.id !== `` && t.uint32(10).string(e.id),
      e.innerXml !== void 0 && t.uint32(50).string(e.innerXml),
      e.outerXml !== void 0 && t.uint32(58).string(e.outerXml),
      e.name !== `` && t.uint32(66).string(e.name),
      e.type !== `` && t.uint32(74).string(e.type),
      e.background !== void 0 &&
        h.encode(e.background, t.uint32(82).fork()).join());
    for (let n of e.elements) P.encode(n, t.uint32(90).fork()).join();
    for (let n of e.bodyLevelStyles) b.encode(n, t.uint32(98).fork()).join();
    for (let n of e.titleLevelStyles) b.encode(n, t.uint32(106).fork()).join();
    for (let n of e.otherLevelStyles) b.encode(n, t.uint32(114).fork()).join();
    (e.parentLayoutId !== `` && t.uint32(122).string(e.parentLayoutId),
      e.colorMap !== void 0 &&
        Z.encode(e.colorMap, t.uint32(130).fork()).join(),
      e.theme !== void 0 && M.encode(e.theme, t.uint32(138).fork()).join(),
      e.showMasterShapes !== void 0 && t.uint32(144).bool(e.showMasterShapes),
      e.showMasterPlaceholderAnimations !== void 0 &&
        t.uint32(152).bool(e.showMasterPlaceholderAnimations),
      e.matchingName !== void 0 && t.uint32(162).string(e.matchingName),
      e.preserve !== void 0 && t.uint32(168).bool(e.preserve),
      e.userDrawn !== void 0 && t.uint32(176).bool(e.userDrawn),
      e.furnitureVisibility !== void 0 &&
        Yo.encode(e.furnitureVisibility, t.uint32(186).fork()).join());
    for (let n of e.slideGuides) qo.encode(n, t.uint32(194).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Xo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.innerXml = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.outerXml = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.name = n.string();
          continue;
        case 9:
          if (e !== 74) break;
          i.type = n.string();
          continue;
        case 10:
          if (e !== 82) break;
          i.background = h.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.elements.push(P.decode(n, n.uint32()));
          continue;
        case 12:
          if (e !== 98) break;
          i.bodyLevelStyles.push(b.decode(n, n.uint32()));
          continue;
        case 13:
          if (e !== 106) break;
          i.titleLevelStyles.push(b.decode(n, n.uint32()));
          continue;
        case 14:
          if (e !== 114) break;
          i.otherLevelStyles.push(b.decode(n, n.uint32()));
          continue;
        case 15:
          if (e !== 122) break;
          i.parentLayoutId = n.string();
          continue;
        case 16:
          if (e !== 130) break;
          i.colorMap = Z.decode(n, n.uint32());
          continue;
        case 17:
          if (e !== 138) break;
          i.theme = M.decode(n, n.uint32());
          continue;
        case 18:
          if (e !== 144) break;
          i.showMasterShapes = n.bool();
          continue;
        case 19:
          if (e !== 152) break;
          i.showMasterPlaceholderAnimations = n.bool();
          continue;
        case 20:
          if (e !== 162) break;
          i.matchingName = n.string();
          continue;
        case 21:
          if (e !== 168) break;
          i.preserve = n.bool();
          continue;
        case 22:
          if (e !== 176) break;
          i.userDrawn = n.bool();
          continue;
        case 23:
          if (e !== 186) break;
          i.furnitureVisibility = Yo.decode(n, n.uint32());
          continue;
        case 24:
          if (e !== 194) break;
          i.slideGuides.push(qo.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Zo.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Xo();
    return (
      (t.id = e.id ?? ``),
      (t.innerXml = e.innerXml ?? void 0),
      (t.outerXml = e.outerXml ?? void 0),
      (t.name = e.name ?? ``),
      (t.type = e.type ?? ``),
      (t.background =
        e.background !== void 0 && e.background !== null
          ? h.fromPartial(e.background)
          : void 0),
      (t.elements = e.elements?.map((e) => P.fromPartial(e)) || []),
      (t.bodyLevelStyles =
        e.bodyLevelStyles?.map((e) => b.fromPartial(e)) || []),
      (t.titleLevelStyles =
        e.titleLevelStyles?.map((e) => b.fromPartial(e)) || []),
      (t.otherLevelStyles =
        e.otherLevelStyles?.map((e) => b.fromPartial(e)) || []),
      (t.parentLayoutId = e.parentLayoutId ?? ``),
      (t.colorMap =
        e.colorMap !== void 0 && e.colorMap !== null
          ? Z.fromPartial(e.colorMap)
          : void 0),
      (t.theme =
        e.theme !== void 0 && e.theme !== null
          ? M.fromPartial(e.theme)
          : void 0),
      (t.showMasterShapes = e.showMasterShapes ?? void 0),
      (t.showMasterPlaceholderAnimations =
        e.showMasterPlaceholderAnimations ?? void 0),
      (t.matchingName = e.matchingName ?? void 0),
      (t.preserve = e.preserve ?? void 0),
      (t.userDrawn = e.userDrawn ?? void 0),
      (t.furnitureVisibility =
        e.furnitureVisibility !== void 0 && e.furnitureVisibility !== null
          ? Yo.fromPartial(e.furnitureVisibility)
          : void 0),
      (t.slideGuides = e.slideGuides?.map((e) => qo.fromPartial(e)) || []),
      t
    );
  },
};
function Qo() {
  return {
    index: 0,
    useLayoutId: ``,
    elements: [],
    widthEmu: 0,
    heightEmu: 0,
    innerXml: void 0,
    outerXml: void 0,
    background: void 0,
    id: ``,
    notesSlide: void 0,
    creationId: void 0,
    showMasterShapes: void 0,
    colorMap: void 0,
    show: void 0,
  };
}
const N = {
  encode(e, t = new u()) {
    (e.index !== 0 && t.uint32(8).int32(e.index),
      e.useLayoutId !== `` && t.uint32(18).string(e.useLayoutId));
    for (let n of e.elements) P.encode(n, t.uint32(26).fork()).join();
    return (
      e.widthEmu !== 0 && t.uint32(40).int64(e.widthEmu),
      e.heightEmu !== 0 && t.uint32(48).int64(e.heightEmu),
      e.innerXml !== void 0 && t.uint32(58).string(e.innerXml),
      e.outerXml !== void 0 && t.uint32(66).string(e.outerXml),
      e.background !== void 0 &&
        h.encode(e.background, t.uint32(82).fork()).join(),
      e.id !== `` && t.uint32(90).string(e.id),
      e.notesSlide !== void 0 &&
        N.encode(e.notesSlide, t.uint32(98).fork()).join(),
      e.creationId !== void 0 && t.uint32(106).string(e.creationId),
      e.showMasterShapes !== void 0 && t.uint32(112).bool(e.showMasterShapes),
      e.colorMap !== void 0 &&
        Z.encode(e.colorMap, t.uint32(122).fork()).join(),
      e.show !== void 0 && t.uint32(128).bool(e.show),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Qo();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.index = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.useLayoutId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.elements.push(P.decode(n, n.uint32()));
          continue;
        case 5:
          if (e !== 40) break;
          i.widthEmu = $(n.int64());
          continue;
        case 6:
          if (e !== 48) break;
          i.heightEmu = $(n.int64());
          continue;
        case 7:
          if (e !== 58) break;
          i.innerXml = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.outerXml = n.string();
          continue;
        case 10:
          if (e !== 82) break;
          i.background = h.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.id = n.string();
          continue;
        case 12:
          if (e !== 98) break;
          i.notesSlide = N.decode(n, n.uint32());
          continue;
        case 13:
          if (e !== 106) break;
          i.creationId = n.string();
          continue;
        case 14:
          if (e !== 112) break;
          i.showMasterShapes = n.bool();
          continue;
        case 15:
          if (e !== 122) break;
          i.colorMap = Z.decode(n, n.uint32());
          continue;
        case 16:
          if (e !== 128) break;
          i.show = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return N.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Qo();
    return (
      (t.index = e.index ?? 0),
      (t.useLayoutId = e.useLayoutId ?? ``),
      (t.elements = e.elements?.map((e) => P.fromPartial(e)) || []),
      (t.widthEmu = e.widthEmu ?? 0),
      (t.heightEmu = e.heightEmu ?? 0),
      (t.innerXml = e.innerXml ?? void 0),
      (t.outerXml = e.outerXml ?? void 0),
      (t.background =
        e.background !== void 0 && e.background !== null
          ? h.fromPartial(e.background)
          : void 0),
      (t.id = e.id ?? ``),
      (t.notesSlide =
        e.notesSlide !== void 0 && e.notesSlide !== null
          ? N.fromPartial(e.notesSlide)
          : void 0),
      (t.creationId = e.creationId ?? void 0),
      (t.showMasterShapes = e.showMasterShapes ?? void 0),
      (t.colorMap =
        e.colorMap !== void 0 && e.colorMap !== null
          ? Z.fromPartial(e.colorMap)
          : void 0),
      (t.show = e.show ?? void 0),
      t
    );
  },
};
function $o() {
  return {
    bbox: void 0,
    zIndex: void 0,
    innerXml: void 0,
    outerXml: void 0,
    shape: void 0,
    image: void 0,
    chartReference: void 0,
    video: void 0,
    table: void 0,
    imageReference: void 0,
    codeBlock: void 0,
    embeddedArtifact: void 0,
    smartArt: void 0,
    paragraphs: [],
    name: void 0,
    type: 0,
    placeholderIndex: void 0,
    placeholderType: void 0,
    textStyle: void 0,
    effects: [],
    children: [],
    groupChildBbox: void 0,
    levelsStyles: [],
    fill: void 0,
    line: void 0,
    scene3d: void 0,
    shape3d: void 0,
    imageMask: void 0,
    lineReference: void 0,
    fillReference: void 0,
    effectReference: void 0,
    fontReference: void 0,
    hyperlink: void 0,
    id: ``,
    creationId: void 0,
    placement: void 0,
    connector: void 0,
    citations: [],
    hidden: void 0,
    placeholderHasCustomPrompt: void 0,
    pictureHasPresetGeometry: void 0,
    useBackgroundFill: void 0,
  };
}
const P = {
  encode(e, t = new u()) {
    (e.bbox !== void 0 && f.encode(e.bbox, t.uint32(10).fork()).join(),
      e.zIndex !== void 0 && t.uint32(16).int32(e.zIndex),
      e.innerXml !== void 0 && t.uint32(58).string(e.innerXml),
      e.outerXml !== void 0 && t.uint32(66).string(e.outerXml),
      e.shape !== void 0 && zc.encode(e.shape, t.uint32(34).fork()).join(),
      e.image !== void 0 && Uc.encode(e.image, t.uint32(42).fork()).join(),
      e.chartReference !== void 0 &&
        fs.encode(e.chartReference, t.uint32(146).fork()).join(),
      e.video !== void 0 && Gc.encode(e.video, t.uint32(162).fork()).join(),
      e.table !== void 0 && tc.encode(e.table, t.uint32(170).fork()).join(),
      e.imageReference !== void 0 &&
        _.encode(e.imageReference, t.uint32(26).fork()).join(),
      e.codeBlock !== void 0 &&
        vl.encode(e.codeBlock, t.uint32(74).fork()).join(),
      e.embeddedArtifact !== void 0 &&
        ms.encode(e.embeddedArtifact, t.uint32(290).fork()).join(),
      e.smartArt !== void 0 &&
        gs.encode(e.smartArt, t.uint32(306).fork()).join());
    for (let n of e.paragraphs) G.encode(n, t.uint32(50).fork()).join();
    (e.name !== void 0 && t.uint32(82).string(e.name),
      e.type !== 0 && t.uint32(88).int32(e.type),
      e.placeholderIndex !== void 0 && t.uint32(96).int32(e.placeholderIndex),
      e.placeholderType !== void 0 && t.uint32(106).string(e.placeholderType),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(114).fork()).join());
    for (let n of e.effects) J.encode(n, t.uint32(122).fork()).join();
    for (let n of e.children) P.encode(n, t.uint32(138).fork()).join();
    e.groupChildBbox !== void 0 &&
      f.encode(e.groupChildBbox, t.uint32(330).fork()).join();
    for (let n of e.levelsStyles) b.encode(n, t.uint32(130).fork()).join();
    (e.fill !== void 0 && g.encode(e.fill, t.uint32(154).fork()).join(),
      e.line !== void 0 && x.encode(e.line, t.uint32(242).fork()).join(),
      e.scene3d !== void 0 && ns.encode(e.scene3d, t.uint32(250).fork()).join(),
      e.shape3d !== void 0 && is.encode(e.shape3d, t.uint32(258).fork()).join(),
      e.imageMask !== void 0 &&
        X.encode(e.imageMask, t.uint32(266).fork()).join(),
      e.lineReference !== void 0 &&
        F.encode(e.lineReference, t.uint32(178).fork()).join(),
      e.fillReference !== void 0 &&
        F.encode(e.fillReference, t.uint32(186).fork()).join(),
      e.effectReference !== void 0 &&
        F.encode(e.effectReference, t.uint32(194).fork()).join(),
      e.fontReference !== void 0 &&
        F.encode(e.fontReference, t.uint32(202).fork()).join(),
      e.hyperlink !== void 0 &&
        q.encode(e.hyperlink, t.uint32(210).fork()).join(),
      e.id !== `` && t.uint32(218).string(e.id),
      e.creationId !== void 0 && t.uint32(274).string(e.creationId),
      e.placement !== void 0 &&
        Zs.encode(e.placement, t.uint32(282).fork()).join(),
      e.connector !== void 0 &&
        $s.encode(e.connector, t.uint32(226).fork()).join());
    for (let n of e.citations) t.uint32(234).string(n);
    return (
      e.hidden !== void 0 && t.uint32(296).bool(e.hidden),
      e.placeholderHasCustomPrompt !== void 0 &&
        t.uint32(312).bool(e.placeholderHasCustomPrompt),
      e.pictureHasPresetGeometry !== void 0 &&
        t.uint32(320).bool(e.pictureHasPresetGeometry),
      e.useBackgroundFill !== void 0 && t.uint32(336).bool(e.useBackgroundFill),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = $o();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.bbox = f.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.zIndex = n.int32();
          continue;
        case 7:
          if (e !== 58) break;
          i.innerXml = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.outerXml = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.shape = zc.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.image = Uc.decode(n, n.uint32());
          continue;
        case 18:
          if (e !== 146) break;
          i.chartReference = fs.decode(n, n.uint32());
          continue;
        case 20:
          if (e !== 162) break;
          i.video = Gc.decode(n, n.uint32());
          continue;
        case 21:
          if (e !== 170) break;
          i.table = tc.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.imageReference = _.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.codeBlock = vl.decode(n, n.uint32());
          continue;
        case 36:
          if (e !== 290) break;
          i.embeddedArtifact = ms.decode(n, n.uint32());
          continue;
        case 38:
          if (e !== 306) break;
          i.smartArt = gs.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.paragraphs.push(G.decode(n, n.uint32()));
          continue;
        case 10:
          if (e !== 82) break;
          i.name = n.string();
          continue;
        case 11:
          if (e !== 88) break;
          i.type = n.int32();
          continue;
        case 12:
          if (e !== 96) break;
          i.placeholderIndex = n.int32();
          continue;
        case 13:
          if (e !== 106) break;
          i.placeholderType = n.string();
          continue;
        case 14:
          if (e !== 114) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 15:
          if (e !== 122) break;
          i.effects.push(J.decode(n, n.uint32()));
          continue;
        case 17:
          if (e !== 138) break;
          i.children.push(P.decode(n, n.uint32()));
          continue;
        case 41:
          if (e !== 330) break;
          i.groupChildBbox = f.decode(n, n.uint32());
          continue;
        case 16:
          if (e !== 130) break;
          i.levelsStyles.push(b.decode(n, n.uint32()));
          continue;
        case 19:
          if (e !== 154) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 30:
          if (e !== 242) break;
          i.line = x.decode(n, n.uint32());
          continue;
        case 31:
          if (e !== 250) break;
          i.scene3d = ns.decode(n, n.uint32());
          continue;
        case 32:
          if (e !== 258) break;
          i.shape3d = is.decode(n, n.uint32());
          continue;
        case 33:
          if (e !== 266) break;
          i.imageMask = X.decode(n, n.uint32());
          continue;
        case 22:
          if (e !== 178) break;
          i.lineReference = F.decode(n, n.uint32());
          continue;
        case 23:
          if (e !== 186) break;
          i.fillReference = F.decode(n, n.uint32());
          continue;
        case 24:
          if (e !== 194) break;
          i.effectReference = F.decode(n, n.uint32());
          continue;
        case 25:
          if (e !== 202) break;
          i.fontReference = F.decode(n, n.uint32());
          continue;
        case 26:
          if (e !== 210) break;
          i.hyperlink = q.decode(n, n.uint32());
          continue;
        case 27:
          if (e !== 218) break;
          i.id = n.string();
          continue;
        case 34:
          if (e !== 274) break;
          i.creationId = n.string();
          continue;
        case 35:
          if (e !== 282) break;
          i.placement = Zs.decode(n, n.uint32());
          continue;
        case 28:
          if (e !== 226) break;
          i.connector = $s.decode(n, n.uint32());
          continue;
        case 29:
          if (e !== 234) break;
          i.citations.push(n.string());
          continue;
        case 37:
          if (e !== 296) break;
          i.hidden = n.bool();
          continue;
        case 39:
          if (e !== 312) break;
          i.placeholderHasCustomPrompt = n.bool();
          continue;
        case 40:
          if (e !== 320) break;
          i.pictureHasPresetGeometry = n.bool();
          continue;
        case 42:
          if (e !== 336) break;
          i.useBackgroundFill = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return P.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = $o();
    return (
      (t.bbox =
        e.bbox !== void 0 && e.bbox !== null ? f.fromPartial(e.bbox) : void 0),
      (t.zIndex = e.zIndex ?? void 0),
      (t.innerXml = e.innerXml ?? void 0),
      (t.outerXml = e.outerXml ?? void 0),
      (t.shape =
        e.shape !== void 0 && e.shape !== null
          ? zc.fromPartial(e.shape)
          : void 0),
      (t.image =
        e.image !== void 0 && e.image !== null
          ? Uc.fromPartial(e.image)
          : void 0),
      (t.chartReference =
        e.chartReference !== void 0 && e.chartReference !== null
          ? fs.fromPartial(e.chartReference)
          : void 0),
      (t.video =
        e.video !== void 0 && e.video !== null
          ? Gc.fromPartial(e.video)
          : void 0),
      (t.table =
        e.table !== void 0 && e.table !== null
          ? tc.fromPartial(e.table)
          : void 0),
      (t.imageReference =
        e.imageReference !== void 0 && e.imageReference !== null
          ? _.fromPartial(e.imageReference)
          : void 0),
      (t.codeBlock =
        e.codeBlock !== void 0 && e.codeBlock !== null
          ? vl.fromPartial(e.codeBlock)
          : void 0),
      (t.embeddedArtifact =
        e.embeddedArtifact !== void 0 && e.embeddedArtifact !== null
          ? ms.fromPartial(e.embeddedArtifact)
          : void 0),
      (t.smartArt =
        e.smartArt !== void 0 && e.smartArt !== null
          ? gs.fromPartial(e.smartArt)
          : void 0),
      (t.paragraphs = e.paragraphs?.map((e) => G.fromPartial(e)) || []),
      (t.name = e.name ?? void 0),
      (t.type = e.type ?? 0),
      (t.placeholderIndex = e.placeholderIndex ?? void 0),
      (t.placeholderType = e.placeholderType ?? void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.effects = e.effects?.map((e) => J.fromPartial(e)) || []),
      (t.children = e.children?.map((e) => P.fromPartial(e)) || []),
      (t.groupChildBbox =
        e.groupChildBbox !== void 0 && e.groupChildBbox !== null
          ? f.fromPartial(e.groupChildBbox)
          : void 0),
      (t.levelsStyles = e.levelsStyles?.map((e) => b.fromPartial(e)) || []),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.line =
        e.line !== void 0 && e.line !== null ? x.fromPartial(e.line) : void 0),
      (t.scene3d =
        e.scene3d !== void 0 && e.scene3d !== null
          ? ns.fromPartial(e.scene3d)
          : void 0),
      (t.shape3d =
        e.shape3d !== void 0 && e.shape3d !== null
          ? is.fromPartial(e.shape3d)
          : void 0),
      (t.imageMask =
        e.imageMask !== void 0 && e.imageMask !== null
          ? X.fromPartial(e.imageMask)
          : void 0),
      (t.lineReference =
        e.lineReference !== void 0 && e.lineReference !== null
          ? F.fromPartial(e.lineReference)
          : void 0),
      (t.fillReference =
        e.fillReference !== void 0 && e.fillReference !== null
          ? F.fromPartial(e.fillReference)
          : void 0),
      (t.effectReference =
        e.effectReference !== void 0 && e.effectReference !== null
          ? F.fromPartial(e.effectReference)
          : void 0),
      (t.fontReference =
        e.fontReference !== void 0 && e.fontReference !== null
          ? F.fromPartial(e.fontReference)
          : void 0),
      (t.hyperlink =
        e.hyperlink !== void 0 && e.hyperlink !== null
          ? q.fromPartial(e.hyperlink)
          : void 0),
      (t.id = e.id ?? ``),
      (t.creationId = e.creationId ?? void 0),
      (t.placement =
        e.placement !== void 0 && e.placement !== null
          ? Zs.fromPartial(e.placement)
          : void 0),
      (t.connector =
        e.connector !== void 0 && e.connector !== null
          ? $s.fromPartial(e.connector)
          : void 0),
      (t.citations = e.citations?.map((e) => e) || []),
      (t.hidden = e.hidden ?? void 0),
      (t.placeholderHasCustomPrompt = e.placeholderHasCustomPrompt ?? void 0),
      (t.pictureHasPresetGeometry = e.pictureHasPresetGeometry ?? void 0),
      (t.useBackgroundFill = e.useBackgroundFill ?? void 0),
      t
    );
  },
};
function es() {
  return { index: ``, color: void 0 };
}
const F = {
  encode(e, t = new u()) {
    return (
      e.index !== `` && t.uint32(10).string(e.index),
      e.color !== void 0 && m.encode(e.color, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = es();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.index = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.color = m.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return F.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = es();
    return (
      (t.index = e.index ?? ``),
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      t
    );
  },
};
function ts() {
  return { camera: void 0, lightRig: void 0 };
}
const ns = {
  encode(e, t = new u()) {
    return (
      e.camera !== void 0 && ss.encode(e.camera, t.uint32(10).fork()).join(),
      e.lightRig !== void 0 &&
        ls.encode(e.lightRig, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ts();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.camera = ss.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.lightRig = ls.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ns.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ts();
    return (
      (t.camera =
        e.camera !== void 0 && e.camera !== null
          ? ss.fromPartial(e.camera)
          : void 0),
      (t.lightRig =
        e.lightRig !== void 0 && e.lightRig !== null
          ? ls.fromPartial(e.lightRig)
          : void 0),
      t
    );
  },
};
function rs() {
  return {
    zEmu: void 0,
    extrusionHeightEmu: void 0,
    contourWidthEmu: void 0,
    presetMaterial: void 0,
    bevelTop: void 0,
    bevelBottom: void 0,
    extrusionColor: void 0,
    contourColor: void 0,
  };
}
const is = {
  encode(e, t = new u()) {
    return (
      e.zEmu !== void 0 && t.uint32(8).int64(e.zEmu),
      e.extrusionHeightEmu !== void 0 &&
        t.uint32(16).int64(e.extrusionHeightEmu),
      e.contourWidthEmu !== void 0 && t.uint32(24).int64(e.contourWidthEmu),
      e.presetMaterial !== void 0 && t.uint32(34).string(e.presetMaterial),
      e.bevelTop !== void 0 && I.encode(e.bevelTop, t.uint32(42).fork()).join(),
      e.bevelBottom !== void 0 &&
        I.encode(e.bevelBottom, t.uint32(50).fork()).join(),
      e.extrusionColor !== void 0 &&
        m.encode(e.extrusionColor, t.uint32(58).fork()).join(),
      e.contourColor !== void 0 &&
        m.encode(e.contourColor, t.uint32(66).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = rs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.zEmu = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.extrusionHeightEmu = $(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.contourWidthEmu = $(n.int64());
          continue;
        case 4:
          if (e !== 34) break;
          i.presetMaterial = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.bevelTop = I.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.bevelBottom = I.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.extrusionColor = m.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.contourColor = m.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return is.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = rs();
    return (
      (t.zEmu = e.zEmu ?? void 0),
      (t.extrusionHeightEmu = e.extrusionHeightEmu ?? void 0),
      (t.contourWidthEmu = e.contourWidthEmu ?? void 0),
      (t.presetMaterial = e.presetMaterial ?? void 0),
      (t.bevelTop =
        e.bevelTop !== void 0 && e.bevelTop !== null
          ? I.fromPartial(e.bevelTop)
          : void 0),
      (t.bevelBottom =
        e.bevelBottom !== void 0 && e.bevelBottom !== null
          ? I.fromPartial(e.bevelBottom)
          : void 0),
      (t.extrusionColor =
        e.extrusionColor !== void 0 && e.extrusionColor !== null
          ? m.fromPartial(e.extrusionColor)
          : void 0),
      (t.contourColor =
        e.contourColor !== void 0 && e.contourColor !== null
          ? m.fromPartial(e.contourColor)
          : void 0),
      t
    );
  },
};
function as() {
  return { widthEmu: void 0, heightEmu: void 0, preset: void 0 };
}
const I = {
  encode(e, t = new u()) {
    return (
      e.widthEmu !== void 0 && t.uint32(8).int64(e.widthEmu),
      e.heightEmu !== void 0 && t.uint32(16).int64(e.heightEmu),
      e.preset !== void 0 && t.uint32(26).string(e.preset),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = as();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.widthEmu = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.heightEmu = $(n.int64());
          continue;
        case 3:
          if (e !== 26) break;
          i.preset = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return I.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = as();
    return (
      (t.widthEmu = e.widthEmu ?? void 0),
      (t.heightEmu = e.heightEmu ?? void 0),
      (t.preset = e.preset ?? void 0),
      t
    );
  },
};
function os() {
  return { preset: ``, rotation: void 0 };
}
const ss = {
  encode(e, t = new u()) {
    return (
      e.preset !== `` && t.uint32(10).string(e.preset),
      e.rotation !== void 0 && L.encode(e.rotation, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = os();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.preset = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.rotation = L.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ss.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = os();
    return (
      (t.preset = e.preset ?? ``),
      (t.rotation =
        e.rotation !== void 0 && e.rotation !== null
          ? L.fromPartial(e.rotation)
          : void 0),
      t
    );
  },
};
function cs() {
  return { rig: ``, direction: ``, rotation: void 0 };
}
const ls = {
  encode(e, t = new u()) {
    return (
      e.rig !== `` && t.uint32(10).string(e.rig),
      e.direction !== `` && t.uint32(18).string(e.direction),
      e.rotation !== void 0 && L.encode(e.rotation, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = cs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.rig = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.direction = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.rotation = L.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ls.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = cs();
    return (
      (t.rig = e.rig ?? ``),
      (t.direction = e.direction ?? ``),
      (t.rotation =
        e.rotation !== void 0 && e.rotation !== null
          ? L.fromPartial(e.rotation)
          : void 0),
      t
    );
  },
};
function us() {
  return { latitude: void 0, longitude: void 0, revolution: void 0 };
}
const L = {
  encode(e, t = new u()) {
    return (
      e.latitude !== void 0 && t.uint32(8).int32(e.latitude),
      e.longitude !== void 0 && t.uint32(16).int32(e.longitude),
      e.revolution !== void 0 && t.uint32(24).int32(e.revolution),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = us();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.latitude = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.longitude = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.revolution = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return L.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = us();
    return (
      (t.latitude = e.latitude ?? void 0),
      (t.longitude = e.longitude ?? void 0),
      (t.revolution = e.revolution ?? void 0),
      t
    );
  },
};
function ds() {
  return { id: `` };
}
const fs = {
  encode(e, t = new u()) {
    return (e.id !== `` && t.uint32(10).string(e.id), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ds();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return fs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ds();
    return ((t.id = e.id ?? ``), t);
  },
};
function ps() {
  return { embeddedView: void 0, previewImageReference: void 0 };
}
const ms = {
  encode(e, t = new u()) {
    return (
      e.embeddedView !== void 0 &&
        xe.encode(e.embeddedView, t.uint32(10).fork()).join(),
      e.previewImageReference !== void 0 &&
        _.encode(e.previewImageReference, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ps();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.embeddedView = xe.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.previewImageReference = _.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ms.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ps();
    return (
      (t.embeddedView =
        e.embeddedView !== void 0 && e.embeddedView !== null
          ? xe.fromPartial(e.embeddedView)
          : void 0),
      (t.previewImageReference =
        e.previewImageReference !== void 0 && e.previewImageReference !== null
          ? _.fromPartial(e.previewImageReference)
          : void 0),
      t
    );
  },
};
function hs() {
  return { dataModel: void 0, layoutNode: void 0 };
}
const gs = {
  encode(e, t = new u()) {
    return (
      e.dataModel !== void 0 &&
        Us.encode(e.dataModel, t.uint32(50).fork()).join(),
      e.layoutNode !== void 0 &&
        R.encode(e.layoutNode, t.uint32(90).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = hs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 6:
          if (e !== 50) break;
          i.dataModel = Us.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 90) break;
          i.layoutNode = R.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return gs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = hs();
    return (
      (t.dataModel =
        e.dataModel !== void 0 && e.dataModel !== null
          ? Us.fromPartial(e.dataModel)
          : void 0),
      (t.layoutNode =
        e.layoutNode !== void 0 && e.layoutNode !== null
          ? R.fromPartial(e.layoutNode)
          : void 0),
      t
    );
  },
};
function _s() {
  return { name: void 0, styleLabel: void 0, children: [] };
}
const R = {
  encode(e, t = new u()) {
    (e.name !== void 0 && t.uint32(10).string(e.name),
      e.styleLabel !== void 0 && t.uint32(18).string(e.styleLabel));
    for (let n of e.children) z.encode(n, t.uint32(50).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = _s();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.styleLabel = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.children.push(z.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return R.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = _s();
    return (
      (t.name = e.name ?? void 0),
      (t.styleLabel = e.styleLabel ?? void 0),
      (t.children = e.children?.map((e) => z.fromPartial(e)) || []),
      t
    );
  },
};
function vs() {
  return {
    layoutNode: void 0,
    algorithm: void 0,
    shape: void 0,
    presentationOf: void 0,
    forEach: void 0,
    choose: void 0,
    constraints: void 0,
    rules: void 0,
  };
}
const z = {
  encode(e, t = new u()) {
    return (
      e.layoutNode !== void 0 &&
        R.encode(e.layoutNode, t.uint32(10).fork()).join(),
      e.algorithm !== void 0 &&
        bs.encode(e.algorithm, t.uint32(18).fork()).join(),
      e.shape !== void 0 && ws.encode(e.shape, t.uint32(26).fork()).join(),
      e.presentationOf !== void 0 &&
        Ds.encode(e.presentationOf, t.uint32(34).fork()).join(),
      e.forEach !== void 0 && ks.encode(e.forEach, t.uint32(42).fork()).join(),
      e.choose !== void 0 && js.encode(e.choose, t.uint32(50).fork()).join(),
      e.constraints !== void 0 &&
        Fs.encode(e.constraints, t.uint32(58).fork()).join(),
      e.rules !== void 0 && zs.encode(e.rules, t.uint32(66).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = vs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.layoutNode = R.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.algorithm = bs.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.shape = ws.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.presentationOf = Ds.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.forEach = ks.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.choose = js.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.constraints = Fs.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.rules = zs.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return z.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = vs();
    return (
      (t.layoutNode =
        e.layoutNode !== void 0 && e.layoutNode !== null
          ? R.fromPartial(e.layoutNode)
          : void 0),
      (t.algorithm =
        e.algorithm !== void 0 && e.algorithm !== null
          ? bs.fromPartial(e.algorithm)
          : void 0),
      (t.shape =
        e.shape !== void 0 && e.shape !== null
          ? ws.fromPartial(e.shape)
          : void 0),
      (t.presentationOf =
        e.presentationOf !== void 0 && e.presentationOf !== null
          ? Ds.fromPartial(e.presentationOf)
          : void 0),
      (t.forEach =
        e.forEach !== void 0 && e.forEach !== null
          ? ks.fromPartial(e.forEach)
          : void 0),
      (t.choose =
        e.choose !== void 0 && e.choose !== null
          ? js.fromPartial(e.choose)
          : void 0),
      (t.constraints =
        e.constraints !== void 0 && e.constraints !== null
          ? Fs.fromPartial(e.constraints)
          : void 0),
      (t.rules =
        e.rules !== void 0 && e.rules !== null
          ? zs.fromPartial(e.rules)
          : void 0),
      t
    );
  },
};
function ys() {
  return { type: ``, parameters: [] };
}
const bs = {
  encode(e, t = new u()) {
    e.type !== `` && t.uint32(10).string(e.type);
    for (let n of e.parameters) Ss.encode(n, t.uint32(26).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ys();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.parameters.push(Ss.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return bs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ys();
    return (
      (t.type = e.type ?? ``),
      (t.parameters = e.parameters?.map((e) => Ss.fromPartial(e)) || []),
      t
    );
  },
};
function xs() {
  return { type: ``, value: void 0 };
}
const Ss = {
  encode(e, t = new u()) {
    return (
      e.type !== `` && t.uint32(10).string(e.type),
      e.value !== void 0 && t.uint32(18).string(e.value),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = xs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.value = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ss.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = xs();
    return ((t.type = e.type ?? ``), (t.value = e.value ?? void 0), t);
  },
};
function Cs() {
  return { type: void 0 };
}
const ws = {
  encode(e, t = new u()) {
    return (e.type !== void 0 && t.uint32(10).string(e.type), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Cs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ws.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Cs();
    return ((t.type = e.type ?? void 0), t);
  },
};
function Ts() {
  return { axes: [], pointTypes: [], starts: [], counts: [], steps: [] };
}
const B = {
  encode(e, t = new u()) {
    for (let n of e.axes) t.uint32(10).string(n);
    for (let n of e.pointTypes) t.uint32(18).string(n);
    t.uint32(34).fork();
    for (let n of e.starts) t.int32(n);
    (t.join(), t.uint32(42).fork());
    for (let n of e.counts) t.uint32(n);
    (t.join(), t.uint32(50).fork());
    for (let n of e.steps) t.int32(n);
    return (t.join(), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ts();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.axes.push(n.string());
          continue;
        case 2:
          if (e !== 18) break;
          i.pointTypes.push(n.string());
          continue;
        case 4:
          if (e === 32) {
            i.starts.push(n.int32());
            continue;
          }
          if (e === 34) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.starts.push(n.int32());
            continue;
          }
          break;
        case 5:
          if (e === 40) {
            i.counts.push(n.uint32());
            continue;
          }
          if (e === 42) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.counts.push(n.uint32());
            continue;
          }
          break;
        case 6:
          if (e === 48) {
            i.steps.push(n.int32());
            continue;
          }
          if (e === 50) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.steps.push(n.int32());
            continue;
          }
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return B.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ts();
    return (
      (t.axes = e.axes?.map((e) => e) || []),
      (t.pointTypes = e.pointTypes?.map((e) => e) || []),
      (t.starts = e.starts?.map((e) => e) || []),
      (t.counts = e.counts?.map((e) => e) || []),
      (t.steps = e.steps?.map((e) => e) || []),
      t
    );
  },
};
function Es() {
  return { iterator: void 0 };
}
const Ds = {
  encode(e, t = new u()) {
    return (
      e.iterator !== void 0 && B.encode(e.iterator, t.uint32(10).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Es();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.iterator = B.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ds.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Es();
    return (
      (t.iterator =
        e.iterator !== void 0 && e.iterator !== null
          ? B.fromPartial(e.iterator)
          : void 0),
      t
    );
  },
};
function Os() {
  return { reference: void 0, iterator: void 0, children: [] };
}
const ks = {
  encode(e, t = new u()) {
    (e.reference !== void 0 && t.uint32(18).string(e.reference),
      e.iterator !== void 0 &&
        B.encode(e.iterator, t.uint32(26).fork()).join());
    for (let n of e.children) z.encode(n, t.uint32(34).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Os();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 2:
          if (e !== 18) break;
          i.reference = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.iterator = B.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.children.push(z.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ks.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Os();
    return (
      (t.reference = e.reference ?? void 0),
      (t.iterator =
        e.iterator !== void 0 && e.iterator !== null
          ? B.fromPartial(e.iterator)
          : void 0),
      (t.children = e.children?.map((e) => z.fromPartial(e)) || []),
      t
    );
  },
};
function As() {
  return { branches: [] };
}
const js = {
  encode(e, t = new u()) {
    for (let n of e.branches) Ns.encode(n, t.uint32(18).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = As();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 2:
          if (e !== 18) break;
          i.branches.push(Ns.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return js.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = As();
    return ((t.branches = e.branches?.map((e) => Ns.fromPartial(e)) || []), t);
  },
};
function Ms() {
  return {
    isElse: !1,
    iterator: void 0,
    function: void 0,
    argument: void 0,
    operator: void 0,
    value: void 0,
    children: [],
  };
}
const Ns = {
  encode(e, t = new u()) {
    (e.isElse !== !1 && t.uint32(8).bool(e.isElse),
      e.iterator !== void 0 && B.encode(e.iterator, t.uint32(26).fork()).join(),
      e.function !== void 0 && t.uint32(34).string(e.function),
      e.argument !== void 0 && t.uint32(42).string(e.argument),
      e.operator !== void 0 && t.uint32(50).string(e.operator),
      e.value !== void 0 && t.uint32(58).string(e.value));
    for (let n of e.children) z.encode(n, t.uint32(66).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ms();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.isElse = n.bool();
          continue;
        case 3:
          if (e !== 26) break;
          i.iterator = B.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.function = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.argument = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.operator = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.value = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.children.push(z.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ns.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ms();
    return (
      (t.isElse = e.isElse ?? !1),
      (t.iterator =
        e.iterator !== void 0 && e.iterator !== null
          ? B.fromPartial(e.iterator)
          : void 0),
      (t.function = e.function ?? void 0),
      (t.argument = e.argument ?? void 0),
      (t.operator = e.operator ?? void 0),
      (t.value = e.value ?? void 0),
      (t.children = e.children?.map((e) => z.fromPartial(e)) || []),
      t
    );
  },
};
function Ps() {
  return { constraints: [] };
}
const Fs = {
  encode(e, t = new u()) {
    for (let n of e.constraints) Ls.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ps();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.constraints.push(Ls.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Fs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ps();
    return (
      (t.constraints = e.constraints?.map((e) => Ls.fromPartial(e)) || []),
      t
    );
  },
};
function Is() {
  return {
    type: ``,
    forTarget: void 0,
    forName: void 0,
    pointType: void 0,
    referenceType: void 0,
    referenceFor: void 0,
    referenceForName: void 0,
    referencePointType: void 0,
    operator: void 0,
    value: void 0,
    factor: void 0,
  };
}
const Ls = {
  encode(e, t = new u()) {
    return (
      e.type !== `` && t.uint32(10).string(e.type),
      e.forTarget !== void 0 && t.uint32(18).string(e.forTarget),
      e.forName !== void 0 && t.uint32(26).string(e.forName),
      e.pointType !== void 0 && t.uint32(34).string(e.pointType),
      e.referenceType !== void 0 && t.uint32(42).string(e.referenceType),
      e.referenceFor !== void 0 && t.uint32(50).string(e.referenceFor),
      e.referenceForName !== void 0 && t.uint32(58).string(e.referenceForName),
      e.referencePointType !== void 0 &&
        t.uint32(66).string(e.referencePointType),
      e.operator !== void 0 && t.uint32(74).string(e.operator),
      e.value !== void 0 && t.uint32(81).double(e.value),
      e.factor !== void 0 && t.uint32(89).double(e.factor),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Is();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.forTarget = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.forName = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.pointType = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.referenceType = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.referenceFor = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.referenceForName = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.referencePointType = n.string();
          continue;
        case 9:
          if (e !== 74) break;
          i.operator = n.string();
          continue;
        case 10:
          if (e !== 81) break;
          i.value = n.double();
          continue;
        case 11:
          if (e !== 89) break;
          i.factor = n.double();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ls.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Is();
    return (
      (t.type = e.type ?? ``),
      (t.forTarget = e.forTarget ?? void 0),
      (t.forName = e.forName ?? void 0),
      (t.pointType = e.pointType ?? void 0),
      (t.referenceType = e.referenceType ?? void 0),
      (t.referenceFor = e.referenceFor ?? void 0),
      (t.referenceForName = e.referenceForName ?? void 0),
      (t.referencePointType = e.referencePointType ?? void 0),
      (t.operator = e.operator ?? void 0),
      (t.value = e.value ?? void 0),
      (t.factor = e.factor ?? void 0),
      t
    );
  },
};
function Rs() {
  return { rules: [] };
}
const zs = {
  encode(e, t = new u()) {
    for (let n of e.rules) Vs.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Rs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.rules.push(Vs.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return zs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Rs();
    return ((t.rules = e.rules?.map((e) => Vs.fromPartial(e)) || []), t);
  },
};
function Bs() {
  return {
    type: ``,
    forTarget: void 0,
    forName: void 0,
    value: void 0,
    factor: void 0,
    max: void 0,
  };
}
const Vs = {
  encode(e, t = new u()) {
    return (
      e.type !== `` && t.uint32(10).string(e.type),
      e.forTarget !== void 0 && t.uint32(18).string(e.forTarget),
      e.forName !== void 0 && t.uint32(26).string(e.forName),
      e.value !== void 0 && t.uint32(41).double(e.value),
      e.factor !== void 0 && t.uint32(49).double(e.factor),
      e.max !== void 0 && t.uint32(57).double(e.max),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Bs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.type = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.forTarget = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.forName = n.string();
          continue;
        case 5:
          if (e !== 41) break;
          i.value = n.double();
          continue;
        case 6:
          if (e !== 49) break;
          i.factor = n.double();
          continue;
        case 7:
          if (e !== 57) break;
          i.max = n.double();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Vs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Bs();
    return (
      (t.type = e.type ?? ``),
      (t.forTarget = e.forTarget ?? void 0),
      (t.forName = e.forName ?? void 0),
      (t.value = e.value ?? void 0),
      (t.factor = e.factor ?? void 0),
      (t.max = e.max ?? void 0),
      t
    );
  },
};
function Hs() {
  return { points: [], connections: [] };
}
const Us = {
  encode(e, t = new u()) {
    for (let n of e.points) Gs.encode(n, t.uint32(10).fork()).join();
    for (let n of e.connections) qs.encode(n, t.uint32(18).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Hs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.points.push(Gs.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          i.connections.push(qs.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Us.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Hs();
    return (
      (t.points = e.points?.map((e) => Gs.fromPartial(e)) || []),
      (t.connections = e.connections?.map((e) => qs.fromPartial(e)) || []),
      t
    );
  },
};
function Ws() {
  return { modelId: ``, type: void 0, connectionId: void 0, paragraphs: [] };
}
const Gs = {
  encode(e, t = new u()) {
    (e.modelId !== `` && t.uint32(10).string(e.modelId),
      e.type !== void 0 && t.uint32(18).string(e.type),
      e.connectionId !== void 0 && t.uint32(26).string(e.connectionId));
    for (let n of e.paragraphs) G.encode(n, t.uint32(42).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ws();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.modelId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.type = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.connectionId = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.paragraphs.push(G.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Gs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ws();
    return (
      (t.modelId = e.modelId ?? ``),
      (t.type = e.type ?? void 0),
      (t.connectionId = e.connectionId ?? void 0),
      (t.paragraphs = e.paragraphs?.map((e) => G.fromPartial(e)) || []),
      t
    );
  },
};
function Ks() {
  return {
    modelId: ``,
    type: void 0,
    sourceId: ``,
    destinationId: ``,
    sourcePosition: 0,
    destinationPosition: 0,
    parentTransitionId: void 0,
    siblingTransitionId: void 0,
    presentationId: void 0,
  };
}
const qs = {
  encode(e, t = new u()) {
    return (
      e.modelId !== `` && t.uint32(10).string(e.modelId),
      e.type !== void 0 && t.uint32(18).string(e.type),
      e.sourceId !== `` && t.uint32(26).string(e.sourceId),
      e.destinationId !== `` && t.uint32(34).string(e.destinationId),
      e.sourcePosition !== 0 && t.uint32(40).uint32(e.sourcePosition),
      e.destinationPosition !== 0 && t.uint32(48).uint32(e.destinationPosition),
      e.parentTransitionId !== void 0 &&
        t.uint32(58).string(e.parentTransitionId),
      e.siblingTransitionId !== void 0 &&
        t.uint32(66).string(e.siblingTransitionId),
      e.presentationId !== void 0 && t.uint32(74).string(e.presentationId),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ks();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.modelId = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.type = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.sourceId = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.destinationId = n.string();
          continue;
        case 5:
          if (e !== 40) break;
          i.sourcePosition = n.uint32();
          continue;
        case 6:
          if (e !== 48) break;
          i.destinationPosition = n.uint32();
          continue;
        case 7:
          if (e !== 58) break;
          i.parentTransitionId = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.siblingTransitionId = n.string();
          continue;
        case 9:
          if (e !== 74) break;
          i.presentationId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return qs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ks();
    return (
      (t.modelId = e.modelId ?? ``),
      (t.type = e.type ?? void 0),
      (t.sourceId = e.sourceId ?? ``),
      (t.destinationId = e.destinationId ?? ``),
      (t.sourcePosition = e.sourcePosition ?? 0),
      (t.destinationPosition = e.destinationPosition ?? 0),
      (t.parentTransitionId = e.parentTransitionId ?? void 0),
      (t.siblingTransitionId = e.siblingTransitionId ?? void 0),
      (t.presentationId = e.presentationId ?? void 0),
      t
    );
  },
};
function Js() {
  return { type: 0, side: void 0 };
}
const Ys = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.side !== void 0 && t.uint32(18).string(e.side),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Js();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.side = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Ys.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Js();
    return ((t.type = e.type ?? 0), (t.side = e.side ?? void 0), t);
  },
};
function Xs() {
  return {
    type: 0,
    anchorParagraphId: void 0,
    horizontalRelativeFrom: void 0,
    verticalRelativeFrom: void 0,
    xOffsetEmu: void 0,
    yOffsetEmu: void 0,
    horizontalAlignment: void 0,
    verticalAlignment: void 0,
    wrap: void 0,
    distanceTopEmu: void 0,
    distanceBottomEmu: void 0,
    distanceLeftEmu: void 0,
    distanceRightEmu: void 0,
    behindDocument: void 0,
    layoutInCell: void 0,
    allowOverlap: void 0,
    relativeHeight: void 0,
    locked: void 0,
  };
}
const Zs = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.anchorParagraphId !== void 0 &&
        t.uint32(18).string(e.anchorParagraphId),
      e.horizontalRelativeFrom !== void 0 &&
        t.uint32(26).string(e.horizontalRelativeFrom),
      e.verticalRelativeFrom !== void 0 &&
        t.uint32(34).string(e.verticalRelativeFrom),
      e.xOffsetEmu !== void 0 && t.uint32(40).int64(e.xOffsetEmu),
      e.yOffsetEmu !== void 0 && t.uint32(48).int64(e.yOffsetEmu),
      e.horizontalAlignment !== void 0 &&
        t.uint32(58).string(e.horizontalAlignment),
      e.verticalAlignment !== void 0 &&
        t.uint32(66).string(e.verticalAlignment),
      e.wrap !== void 0 && Ys.encode(e.wrap, t.uint32(74).fork()).join(),
      e.distanceTopEmu !== void 0 && t.uint32(80).int64(e.distanceTopEmu),
      e.distanceBottomEmu !== void 0 && t.uint32(88).int64(e.distanceBottomEmu),
      e.distanceLeftEmu !== void 0 && t.uint32(96).int64(e.distanceLeftEmu),
      e.distanceRightEmu !== void 0 && t.uint32(104).int64(e.distanceRightEmu),
      e.behindDocument !== void 0 && t.uint32(112).bool(e.behindDocument),
      e.layoutInCell !== void 0 && t.uint32(120).bool(e.layoutInCell),
      e.allowOverlap !== void 0 && t.uint32(128).bool(e.allowOverlap),
      e.relativeHeight !== void 0 && t.uint32(136).uint32(e.relativeHeight),
      e.locked !== void 0 && t.uint32(144).bool(e.locked),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Xs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.anchorParagraphId = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.horizontalRelativeFrom = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.verticalRelativeFrom = n.string();
          continue;
        case 5:
          if (e !== 40) break;
          i.xOffsetEmu = $(n.int64());
          continue;
        case 6:
          if (e !== 48) break;
          i.yOffsetEmu = $(n.int64());
          continue;
        case 7:
          if (e !== 58) break;
          i.horizontalAlignment = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.verticalAlignment = n.string();
          continue;
        case 9:
          if (e !== 74) break;
          i.wrap = Ys.decode(n, n.uint32());
          continue;
        case 10:
          if (e !== 80) break;
          i.distanceTopEmu = $(n.int64());
          continue;
        case 11:
          if (e !== 88) break;
          i.distanceBottomEmu = $(n.int64());
          continue;
        case 12:
          if (e !== 96) break;
          i.distanceLeftEmu = $(n.int64());
          continue;
        case 13:
          if (e !== 104) break;
          i.distanceRightEmu = $(n.int64());
          continue;
        case 14:
          if (e !== 112) break;
          i.behindDocument = n.bool();
          continue;
        case 15:
          if (e !== 120) break;
          i.layoutInCell = n.bool();
          continue;
        case 16:
          if (e !== 128) break;
          i.allowOverlap = n.bool();
          continue;
        case 17:
          if (e !== 136) break;
          i.relativeHeight = n.uint32();
          continue;
        case 18:
          if (e !== 144) break;
          i.locked = n.bool();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Zs.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Xs();
    return (
      (t.type = e.type ?? 0),
      (t.anchorParagraphId = e.anchorParagraphId ?? void 0),
      (t.horizontalRelativeFrom = e.horizontalRelativeFrom ?? void 0),
      (t.verticalRelativeFrom = e.verticalRelativeFrom ?? void 0),
      (t.xOffsetEmu = e.xOffsetEmu ?? void 0),
      (t.yOffsetEmu = e.yOffsetEmu ?? void 0),
      (t.horizontalAlignment = e.horizontalAlignment ?? void 0),
      (t.verticalAlignment = e.verticalAlignment ?? void 0),
      (t.wrap =
        e.wrap !== void 0 && e.wrap !== null ? Ys.fromPartial(e.wrap) : void 0),
      (t.distanceTopEmu = e.distanceTopEmu ?? void 0),
      (t.distanceBottomEmu = e.distanceBottomEmu ?? void 0),
      (t.distanceLeftEmu = e.distanceLeftEmu ?? void 0),
      (t.distanceRightEmu = e.distanceRightEmu ?? void 0),
      (t.behindDocument = e.behindDocument ?? void 0),
      (t.layoutInCell = e.layoutInCell ?? void 0),
      (t.allowOverlap = e.allowOverlap ?? void 0),
      (t.relativeHeight = e.relativeHeight ?? void 0),
      (t.locked = e.locked ?? void 0),
      t
    );
  },
};
function Qs() {
  return {
    fromElementId: ``,
    fromIdx: 0,
    toElementId: ``,
    toIdx: 0,
    lineStyle: void 0,
  };
}
const $s = {
  encode(e, t = new u()) {
    return (
      e.fromElementId !== `` && t.uint32(10).string(e.fromElementId),
      e.fromIdx !== 0 && t.uint32(16).int32(e.fromIdx),
      e.toElementId !== `` && t.uint32(26).string(e.toElementId),
      e.toIdx !== 0 && t.uint32(32).int32(e.toIdx),
      e.lineStyle !== void 0 &&
        El.encode(e.lineStyle, t.uint32(42).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Qs();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.fromElementId = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.fromIdx = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.toElementId = n.string();
          continue;
        case 4:
          if (e !== 32) break;
          i.toIdx = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.lineStyle = El.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return $s.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Qs();
    return (
      (t.fromElementId = e.fromElementId ?? ``),
      (t.fromIdx = e.fromIdx ?? 0),
      (t.toElementId = e.toElementId ?? ``),
      (t.toIdx = e.toIdx ?? 0),
      (t.lineStyle =
        e.lineStyle !== void 0 && e.lineStyle !== null
          ? El.fromPartial(e.lineStyle)
          : void 0),
      t
    );
  },
};
function ec() {
  return { rows: [], columnWidths: [], properties: void 0 };
}
const tc = {
  encode(e, t = new u()) {
    for (let n of e.rows) mc.encode(n, t.uint32(10).fork()).join();
    t.uint32(18).fork();
    for (let n of e.columnWidths) t.int32(n);
    return (
      t.join(),
      e.properties !== void 0 &&
        V.encode(e.properties, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ec();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.rows.push(mc.decode(n, n.uint32()));
          continue;
        case 2:
          if (e === 16) {
            i.columnWidths.push(n.int32());
            continue;
          }
          if (e === 18) {
            let e = n.uint32() + n.pos;
            for (; n.pos < e; ) i.columnWidths.push(n.int32());
            continue;
          }
          break;
        case 3:
          if (e !== 26) break;
          i.properties = V.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return tc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ec();
    return (
      (t.rows = e.rows?.map((e) => mc.fromPartial(e)) || []),
      (t.columnWidths = e.columnWidths?.map((e) => e) || []),
      (t.properties =
        e.properties !== void 0 && e.properties !== null
          ? V.fromPartial(e.properties)
          : void 0),
      t
    );
  },
};
function nc() {
  return {
    fill: void 0,
    rightToLeft: void 0,
    firstRow: void 0,
    firstColumn: void 0,
    lastRow: void 0,
    lastColumn: void 0,
    bandedRows: void 0,
    bandedColumns: void 0,
    styleId: void 0,
    effects: [],
    styleXml: void 0,
    alignment: void 0,
    borders: void 0,
    cellMargins: void 0,
    keepTogether: void 0,
    fillReference: void 0,
    effectReference: void 0,
  };
}
const V = {
  encode(e, t = new u()) {
    (e.fill !== void 0 && g.encode(e.fill, t.uint32(10).fork()).join(),
      e.rightToLeft !== void 0 && t.uint32(16).bool(e.rightToLeft),
      e.firstRow !== void 0 && t.uint32(24).bool(e.firstRow),
      e.firstColumn !== void 0 && t.uint32(32).bool(e.firstColumn),
      e.lastRow !== void 0 && t.uint32(40).bool(e.lastRow),
      e.lastColumn !== void 0 && t.uint32(48).bool(e.lastColumn),
      e.bandedRows !== void 0 && t.uint32(56).bool(e.bandedRows),
      e.bandedColumns !== void 0 && t.uint32(64).bool(e.bandedColumns),
      e.styleId !== void 0 && t.uint32(74).string(e.styleId));
    for (let n of e.effects) J.encode(n, t.uint32(82).fork()).join();
    return (
      e.styleXml !== void 0 && t.uint32(90).string(e.styleXml),
      e.alignment !== void 0 && t.uint32(96).int32(e.alignment),
      e.borders !== void 0 && ac.encode(e.borders, t.uint32(106).fork()).join(),
      e.cellMargins !== void 0 &&
        lc.encode(e.cellMargins, t.uint32(114).fork()).join(),
      e.keepTogether !== void 0 && t.uint32(120).bool(e.keepTogether),
      e.fillReference !== void 0 &&
        F.encode(e.fillReference, t.uint32(130).fork()).join(),
      e.effectReference !== void 0 &&
        F.encode(e.effectReference, t.uint32(138).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = nc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.rightToLeft = n.bool();
          continue;
        case 3:
          if (e !== 24) break;
          i.firstRow = n.bool();
          continue;
        case 4:
          if (e !== 32) break;
          i.firstColumn = n.bool();
          continue;
        case 5:
          if (e !== 40) break;
          i.lastRow = n.bool();
          continue;
        case 6:
          if (e !== 48) break;
          i.lastColumn = n.bool();
          continue;
        case 7:
          if (e !== 56) break;
          i.bandedRows = n.bool();
          continue;
        case 8:
          if (e !== 64) break;
          i.bandedColumns = n.bool();
          continue;
        case 9:
          if (e !== 74) break;
          i.styleId = n.string();
          continue;
        case 10:
          if (e !== 82) break;
          i.effects.push(J.decode(n, n.uint32()));
          continue;
        case 11:
          if (e !== 90) break;
          i.styleXml = n.string();
          continue;
        case 12:
          if (e !== 96) break;
          i.alignment = n.int32();
          continue;
        case 13:
          if (e !== 106) break;
          i.borders = ac.decode(n, n.uint32());
          continue;
        case 14:
          if (e !== 114) break;
          i.cellMargins = lc.decode(n, n.uint32());
          continue;
        case 15:
          if (e !== 120) break;
          i.keepTogether = n.bool();
          continue;
        case 16:
          if (e !== 130) break;
          i.fillReference = F.decode(n, n.uint32());
          continue;
        case 17:
          if (e !== 138) break;
          i.effectReference = F.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return V.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = nc();
    return (
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.rightToLeft = e.rightToLeft ?? void 0),
      (t.firstRow = e.firstRow ?? void 0),
      (t.firstColumn = e.firstColumn ?? void 0),
      (t.lastRow = e.lastRow ?? void 0),
      (t.lastColumn = e.lastColumn ?? void 0),
      (t.bandedRows = e.bandedRows ?? void 0),
      (t.bandedColumns = e.bandedColumns ?? void 0),
      (t.styleId = e.styleId ?? void 0),
      (t.effects = e.effects?.map((e) => J.fromPartial(e)) || []),
      (t.styleXml = e.styleXml ?? void 0),
      (t.alignment = e.alignment ?? void 0),
      (t.borders =
        e.borders !== void 0 && e.borders !== null
          ? ac.fromPartial(e.borders)
          : void 0),
      (t.cellMargins =
        e.cellMargins !== void 0 && e.cellMargins !== null
          ? lc.fromPartial(e.cellMargins)
          : void 0),
      (t.keepTogether = e.keepTogether ?? void 0),
      (t.fillReference =
        e.fillReference !== void 0 && e.fillReference !== null
          ? F.fromPartial(e.fillReference)
          : void 0),
      (t.effectReference =
        e.effectReference !== void 0 && e.effectReference !== null
          ? F.fromPartial(e.effectReference)
          : void 0),
      t
    );
  },
};
function rc() {
  return { line: void 0, none: void 0, lineReference: void 0 };
}
const H = {
  encode(e, t = new u()) {
    return (
      e.line !== void 0 && x.encode(e.line, t.uint32(10).fork()).join(),
      e.none !== void 0 && t.uint32(16).bool(e.none),
      e.lineReference !== void 0 &&
        F.encode(e.lineReference, t.uint32(26).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = rc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.line = x.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.none = n.bool();
          continue;
        case 3:
          if (e !== 26) break;
          i.lineReference = F.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return H.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = rc();
    return (
      (t.line =
        e.line !== void 0 && e.line !== null ? x.fromPartial(e.line) : void 0),
      (t.none = e.none ?? void 0),
      (t.lineReference =
        e.lineReference !== void 0 && e.lineReference !== null
          ? F.fromPartial(e.lineReference)
          : void 0),
      t
    );
  },
};
function ic() {
  return {
    top: void 0,
    right: void 0,
    bottom: void 0,
    left: void 0,
    insideHorizontal: void 0,
    insideVertical: void 0,
  };
}
const ac = {
  encode(e, t = new u()) {
    return (
      e.top !== void 0 && H.encode(e.top, t.uint32(10).fork()).join(),
      e.right !== void 0 && H.encode(e.right, t.uint32(18).fork()).join(),
      e.bottom !== void 0 && H.encode(e.bottom, t.uint32(26).fork()).join(),
      e.left !== void 0 && H.encode(e.left, t.uint32(34).fork()).join(),
      e.insideHorizontal !== void 0 &&
        H.encode(e.insideHorizontal, t.uint32(42).fork()).join(),
      e.insideVertical !== void 0 &&
        H.encode(e.insideVertical, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ic();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.top = H.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.right = H.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.bottom = H.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.left = H.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.insideHorizontal = H.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.insideVertical = H.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ac.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ic();
    return (
      (t.top =
        e.top !== void 0 && e.top !== null ? H.fromPartial(e.top) : void 0),
      (t.right =
        e.right !== void 0 && e.right !== null
          ? H.fromPartial(e.right)
          : void 0),
      (t.bottom =
        e.bottom !== void 0 && e.bottom !== null
          ? H.fromPartial(e.bottom)
          : void 0),
      (t.left =
        e.left !== void 0 && e.left !== null ? H.fromPartial(e.left) : void 0),
      (t.insideHorizontal =
        e.insideHorizontal !== void 0 && e.insideHorizontal !== null
          ? H.fromPartial(e.insideHorizontal)
          : void 0),
      (t.insideVertical =
        e.insideVertical !== void 0 && e.insideVertical !== null
          ? H.fromPartial(e.insideVertical)
          : void 0),
      t
    );
  },
};
function oc() {
  return {
    top: void 0,
    right: void 0,
    bottom: void 0,
    left: void 0,
    diagonalDown: void 0,
    diagonalUp: void 0,
  };
}
const sc = {
  encode(e, t = new u()) {
    return (
      e.top !== void 0 && H.encode(e.top, t.uint32(10).fork()).join(),
      e.right !== void 0 && H.encode(e.right, t.uint32(18).fork()).join(),
      e.bottom !== void 0 && H.encode(e.bottom, t.uint32(26).fork()).join(),
      e.left !== void 0 && H.encode(e.left, t.uint32(34).fork()).join(),
      e.diagonalDown !== void 0 &&
        H.encode(e.diagonalDown, t.uint32(42).fork()).join(),
      e.diagonalUp !== void 0 &&
        H.encode(e.diagonalUp, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = oc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.top = H.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.right = H.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.bottom = H.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.left = H.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.diagonalDown = H.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.diagonalUp = H.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return sc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = oc();
    return (
      (t.top =
        e.top !== void 0 && e.top !== null ? H.fromPartial(e.top) : void 0),
      (t.right =
        e.right !== void 0 && e.right !== null
          ? H.fromPartial(e.right)
          : void 0),
      (t.bottom =
        e.bottom !== void 0 && e.bottom !== null
          ? H.fromPartial(e.bottom)
          : void 0),
      (t.left =
        e.left !== void 0 && e.left !== null ? H.fromPartial(e.left) : void 0),
      (t.diagonalDown =
        e.diagonalDown !== void 0 && e.diagonalDown !== null
          ? H.fromPartial(e.diagonalDown)
          : void 0),
      (t.diagonalUp =
        e.diagonalUp !== void 0 && e.diagonalUp !== null
          ? H.fromPartial(e.diagonalUp)
          : void 0),
      t
    );
  },
};
function cc() {
  return { left: void 0, right: void 0, top: void 0, bottom: void 0 };
}
const lc = {
  encode(e, t = new u()) {
    return (
      e.left !== void 0 && t.uint32(8).int32(e.left),
      e.right !== void 0 && t.uint32(16).int32(e.right),
      e.top !== void 0 && t.uint32(24).int32(e.top),
      e.bottom !== void 0 && t.uint32(32).int32(e.bottom),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = cc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.left = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.right = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.top = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.bottom = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return lc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = cc();
    return (
      (t.left = e.left ?? void 0),
      (t.right = e.right ?? void 0),
      (t.top = e.top ?? void 0),
      (t.bottom = e.bottom ?? void 0),
      t
    );
  },
};
function uc() {
  return {
    id: void 0,
    text: ``,
    textStyle: void 0,
    paragraphs: [],
    levelsStyles: [],
    fill: void 0,
    lines: void 0,
    gridSpan: void 0,
    rowSpan: void 0,
    horizontalMerge: void 0,
    verticalMerge: void 0,
    textDirection: void 0,
    marginLeft: void 0,
    marginRight: void 0,
    marginTop: void 0,
    marginBottom: void 0,
    anchor: void 0,
    anchorCenter: void 0,
    horizontalOverflow: void 0,
    elements: [],
  };
}
const dc = {
  encode(e, t = new u()) {
    (e.id !== void 0 && t.uint32(58).string(e.id),
      e.text !== `` && t.uint32(10).string(e.text),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join());
    for (let n of e.paragraphs) G.encode(n, t.uint32(26).fork()).join();
    for (let n of e.levelsStyles) b.encode(n, t.uint32(34).fork()).join();
    (e.fill !== void 0 && g.encode(e.fill, t.uint32(42).fork()).join(),
      e.lines !== void 0 && U.encode(e.lines, t.uint32(50).fork()).join(),
      e.gridSpan !== void 0 && t.uint32(64).int32(e.gridSpan),
      e.rowSpan !== void 0 && t.uint32(72).int32(e.rowSpan),
      e.horizontalMerge !== void 0 && t.uint32(80).bool(e.horizontalMerge),
      e.verticalMerge !== void 0 && t.uint32(88).bool(e.verticalMerge),
      e.textDirection !== void 0 && t.uint32(98).string(e.textDirection),
      e.marginLeft !== void 0 && t.uint32(104).int32(e.marginLeft),
      e.marginRight !== void 0 && t.uint32(112).int32(e.marginRight),
      e.marginTop !== void 0 && t.uint32(120).int32(e.marginTop),
      e.marginBottom !== void 0 && t.uint32(128).int32(e.marginBottom),
      e.anchor !== void 0 && t.uint32(138).string(e.anchor),
      e.anchorCenter !== void 0 && t.uint32(144).bool(e.anchorCenter),
      e.horizontalOverflow !== void 0 &&
        t.uint32(154).string(e.horizontalOverflow));
    for (let n of e.elements) P.encode(n, t.uint32(162).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = uc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 7:
          if (e !== 58) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.paragraphs.push(G.decode(n, n.uint32()));
          continue;
        case 4:
          if (e !== 34) break;
          i.levelsStyles.push(b.decode(n, n.uint32()));
          continue;
        case 5:
          if (e !== 42) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.lines = U.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 64) break;
          i.gridSpan = n.int32();
          continue;
        case 9:
          if (e !== 72) break;
          i.rowSpan = n.int32();
          continue;
        case 10:
          if (e !== 80) break;
          i.horizontalMerge = n.bool();
          continue;
        case 11:
          if (e !== 88) break;
          i.verticalMerge = n.bool();
          continue;
        case 12:
          if (e !== 98) break;
          i.textDirection = n.string();
          continue;
        case 13:
          if (e !== 104) break;
          i.marginLeft = n.int32();
          continue;
        case 14:
          if (e !== 112) break;
          i.marginRight = n.int32();
          continue;
        case 15:
          if (e !== 120) break;
          i.marginTop = n.int32();
          continue;
        case 16:
          if (e !== 128) break;
          i.marginBottom = n.int32();
          continue;
        case 17:
          if (e !== 138) break;
          i.anchor = n.string();
          continue;
        case 18:
          if (e !== 144) break;
          i.anchorCenter = n.bool();
          continue;
        case 19:
          if (e !== 154) break;
          i.horizontalOverflow = n.string();
          continue;
        case 20:
          if (e !== 162) break;
          i.elements.push(P.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return dc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = uc();
    return (
      (t.id = e.id ?? void 0),
      (t.text = e.text ?? ``),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphs = e.paragraphs?.map((e) => G.fromPartial(e)) || []),
      (t.levelsStyles = e.levelsStyles?.map((e) => b.fromPartial(e)) || []),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.lines =
        e.lines !== void 0 && e.lines !== null
          ? U.fromPartial(e.lines)
          : void 0),
      (t.gridSpan = e.gridSpan ?? void 0),
      (t.rowSpan = e.rowSpan ?? void 0),
      (t.horizontalMerge = e.horizontalMerge ?? void 0),
      (t.verticalMerge = e.verticalMerge ?? void 0),
      (t.textDirection = e.textDirection ?? void 0),
      (t.marginLeft = e.marginLeft ?? void 0),
      (t.marginRight = e.marginRight ?? void 0),
      (t.marginTop = e.marginTop ?? void 0),
      (t.marginBottom = e.marginBottom ?? void 0),
      (t.anchor = e.anchor ?? void 0),
      (t.anchorCenter = e.anchorCenter ?? void 0),
      (t.horizontalOverflow = e.horizontalOverflow ?? void 0),
      (t.elements = e.elements?.map((e) => P.fromPartial(e)) || []),
      t
    );
  },
};
function fc() {
  return {
    top: void 0,
    right: void 0,
    bottom: void 0,
    left: void 0,
    diagonalDown: void 0,
    diagonalUp: void 0,
  };
}
const U = {
  encode(e, t = new u()) {
    return (
      e.top !== void 0 && x.encode(e.top, t.uint32(10).fork()).join(),
      e.right !== void 0 && x.encode(e.right, t.uint32(18).fork()).join(),
      e.bottom !== void 0 && x.encode(e.bottom, t.uint32(26).fork()).join(),
      e.left !== void 0 && x.encode(e.left, t.uint32(34).fork()).join(),
      e.diagonalDown !== void 0 &&
        x.encode(e.diagonalDown, t.uint32(42).fork()).join(),
      e.diagonalUp !== void 0 &&
        x.encode(e.diagonalUp, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = fc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.top = x.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.right = x.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.bottom = x.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.left = x.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.diagonalDown = x.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.diagonalUp = x.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return U.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = fc();
    return (
      (t.top =
        e.top !== void 0 && e.top !== null ? x.fromPartial(e.top) : void 0),
      (t.right =
        e.right !== void 0 && e.right !== null
          ? x.fromPartial(e.right)
          : void 0),
      (t.bottom =
        e.bottom !== void 0 && e.bottom !== null
          ? x.fromPartial(e.bottom)
          : void 0),
      (t.left =
        e.left !== void 0 && e.left !== null ? x.fromPartial(e.left) : void 0),
      (t.diagonalDown =
        e.diagonalDown !== void 0 && e.diagonalDown !== null
          ? x.fromPartial(e.diagonalDown)
          : void 0),
      (t.diagonalUp =
        e.diagonalUp !== void 0 && e.diagonalUp !== null
          ? x.fromPartial(e.diagonalUp)
          : void 0),
      t
    );
  },
};
function pc() {
  return { id: void 0, cells: [], heightEmu: void 0 };
}
const mc = {
  encode(e, t = new u()) {
    e.id !== void 0 && t.uint32(26).string(e.id);
    for (let n of e.cells) dc.encode(n, t.uint32(10).fork()).join();
    return (e.heightEmu !== void 0 && t.uint32(16).int32(e.heightEmu), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = pc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 3:
          if (e !== 26) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 10) break;
          i.cells.push(dc.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 16) break;
          i.heightEmu = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return mc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = pc();
    return (
      (t.id = e.id ?? void 0),
      (t.cells = e.cells?.map((e) => dc.fromPartial(e)) || []),
      (t.heightEmu = e.heightEmu ?? void 0),
      t
    );
  },
};
function hc() {
  return {
    textStyle: void 0,
    paragraphStyle: void 0,
    fill: void 0,
    lines: void 0,
    marginLeft: void 0,
    marginRight: void 0,
    marginTop: void 0,
    marginBottom: void 0,
    anchor: void 0,
    textDirection: void 0,
    borders: void 0,
    fillReference: void 0,
  };
}
const gc = {
  encode(e, t = new u()) {
    return (
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(10).fork()).join(),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(18).fork()).join(),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(26).fork()).join(),
      e.lines !== void 0 && U.encode(e.lines, t.uint32(34).fork()).join(),
      e.marginLeft !== void 0 && t.uint32(40).int32(e.marginLeft),
      e.marginRight !== void 0 && t.uint32(48).int32(e.marginRight),
      e.marginTop !== void 0 && t.uint32(56).int32(e.marginTop),
      e.marginBottom !== void 0 && t.uint32(64).int32(e.marginBottom),
      e.anchor !== void 0 && t.uint32(74).string(e.anchor),
      e.textDirection !== void 0 && t.uint32(82).string(e.textDirection),
      e.borders !== void 0 && sc.encode(e.borders, t.uint32(90).fork()).join(),
      e.fillReference !== void 0 &&
        F.encode(e.fillReference, t.uint32(98).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = hc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.lines = U.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 40) break;
          i.marginLeft = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.marginRight = n.int32();
          continue;
        case 7:
          if (e !== 56) break;
          i.marginTop = n.int32();
          continue;
        case 8:
          if (e !== 64) break;
          i.marginBottom = n.int32();
          continue;
        case 9:
          if (e !== 74) break;
          i.anchor = n.string();
          continue;
        case 10:
          if (e !== 82) break;
          i.textDirection = n.string();
          continue;
        case 11:
          if (e !== 90) break;
          i.borders = sc.decode(n, n.uint32());
          continue;
        case 12:
          if (e !== 98) break;
          i.fillReference = F.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return gc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = hc();
    return (
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.lines =
        e.lines !== void 0 && e.lines !== null
          ? U.fromPartial(e.lines)
          : void 0),
      (t.marginLeft = e.marginLeft ?? void 0),
      (t.marginRight = e.marginRight ?? void 0),
      (t.marginTop = e.marginTop ?? void 0),
      (t.marginBottom = e.marginBottom ?? void 0),
      (t.anchor = e.anchor ?? void 0),
      (t.textDirection = e.textDirection ?? void 0),
      (t.borders =
        e.borders !== void 0 && e.borders !== null
          ? sc.fromPartial(e.borders)
          : void 0),
      (t.fillReference =
        e.fillReference !== void 0 && e.fillReference !== null
          ? F.fromPartial(e.fillReference)
          : void 0),
      t
    );
  },
};
function _c() {
  return {
    tableProperties: void 0,
    cellStyle: void 0,
    textStyle: void 0,
    paragraphStyle: void 0,
    spaceBefore: void 0,
    spaceAfter: void 0,
  };
}
const W = {
  encode(e, t = new u()) {
    return (
      e.tableProperties !== void 0 &&
        V.encode(e.tableProperties, t.uint32(10).fork()).join(),
      e.cellStyle !== void 0 &&
        gc.encode(e.cellStyle, t.uint32(18).fork()).join(),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(26).fork()).join(),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(34).fork()).join(),
      e.spaceBefore !== void 0 && t.uint32(40).int32(e.spaceBefore),
      e.spaceAfter !== void 0 && t.uint32(48).int32(e.spaceAfter),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = _c();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.tableProperties = V.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.cellStyle = gc.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 40) break;
          i.spaceBefore = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.spaceAfter = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return W.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = _c();
    return (
      (t.tableProperties =
        e.tableProperties !== void 0 && e.tableProperties !== null
          ? V.fromPartial(e.tableProperties)
          : void 0),
      (t.cellStyle =
        e.cellStyle !== void 0 && e.cellStyle !== null
          ? gc.fromPartial(e.cellStyle)
          : void 0),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      (t.spaceBefore = e.spaceBefore ?? void 0),
      (t.spaceAfter = e.spaceAfter ?? void 0),
      t
    );
  },
};
function vc() {
  return { condition: 0, style: void 0 };
}
const yc = {
  encode(e, t = new u()) {
    return (
      e.condition !== 0 && t.uint32(8).int32(e.condition),
      e.style !== void 0 && W.encode(e.style, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = vc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.condition = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.style = W.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return yc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = vc();
    return (
      (t.condition = e.condition ?? 0),
      (t.style =
        e.style !== void 0 && e.style !== null
          ? W.fromPartial(e.style)
          : void 0),
      t
    );
  },
};
function bc() {
  return {
    id: ``,
    name: ``,
    basedOn: void 0,
    wholeTable: void 0,
    conditionalStyles: [],
  };
}
const xc = {
  encode(e, t = new u()) {
    (e.id !== `` && t.uint32(10).string(e.id),
      e.name !== `` && t.uint32(18).string(e.name),
      e.basedOn !== void 0 && t.uint32(26).string(e.basedOn),
      e.wholeTable !== void 0 &&
        W.encode(e.wholeTable, t.uint32(34).fork()).join());
    for (let n of e.conditionalStyles) yc.encode(n, t.uint32(42).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = bc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.name = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.basedOn = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.wholeTable = W.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.conditionalStyles.push(yc.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return xc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = bc();
    return (
      (t.id = e.id ?? ``),
      (t.name = e.name ?? ``),
      (t.basedOn = e.basedOn ?? void 0),
      (t.wholeTable =
        e.wholeTable !== void 0 && e.wholeTable !== null
          ? W.fromPartial(e.wholeTable)
          : void 0),
      (t.conditionalStyles =
        e.conditionalStyles?.map((e) => yc.fromPartial(e)) || []),
      t
    );
  },
};
function Sc() {
  return {
    id: void 0,
    runs: [],
    textStyle: void 0,
    bulletCharacter: void 0,
    marginLeft: void 0,
    indent: void 0,
    spaceAfter: void 0,
    spaceBefore: void 0,
    styleId: void 0,
    paragraphStyle: void 0,
    docxSectionBreakCarrier: void 0,
    inlineNodes: [],
    level: void 0,
    endParagraphTextStyle: void 0,
  };
}
const G = {
  encode(e, t = new u()) {
    e.id !== void 0 && t.uint32(74).string(e.id);
    for (let n of e.runs) K.encode(n, t.uint32(10).fork()).join();
    (e.textStyle !== void 0 &&
      v.encode(e.textStyle, t.uint32(18).fork()).join(),
      e.bulletCharacter !== void 0 && t.uint32(26).string(e.bulletCharacter),
      e.marginLeft !== void 0 && t.uint32(32).int32(e.marginLeft),
      e.indent !== void 0 && t.uint32(40).int32(e.indent),
      e.spaceAfter !== void 0 && t.uint32(48).int32(e.spaceAfter),
      e.spaceBefore !== void 0 && t.uint32(56).int32(e.spaceBefore),
      e.styleId !== void 0 && t.uint32(66).string(e.styleId),
      e.paragraphStyle !== void 0 &&
        y.encode(e.paragraphStyle, t.uint32(82).fork()).join(),
      e.docxSectionBreakCarrier !== void 0 &&
        t.uint32(88).bool(e.docxSectionBreakCarrier));
    for (let n of e.inlineNodes) wc.encode(n, t.uint32(98).fork()).join();
    return (
      e.level !== void 0 && t.uint32(104).int32(e.level),
      e.endParagraphTextStyle !== void 0 &&
        v.encode(e.endParagraphTextStyle, t.uint32(114).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Sc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 9:
          if (e !== 74) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 10) break;
          i.runs.push(K.decode(n, n.uint32()));
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.bulletCharacter = n.string();
          continue;
        case 4:
          if (e !== 32) break;
          i.marginLeft = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.indent = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.spaceAfter = n.int32();
          continue;
        case 7:
          if (e !== 56) break;
          i.spaceBefore = n.int32();
          continue;
        case 8:
          if (e !== 66) break;
          i.styleId = n.string();
          continue;
        case 10:
          if (e !== 82) break;
          i.paragraphStyle = y.decode(n, n.uint32());
          continue;
        case 11:
          if (e !== 88) break;
          i.docxSectionBreakCarrier = n.bool();
          continue;
        case 12:
          if (e !== 98) break;
          i.inlineNodes.push(wc.decode(n, n.uint32()));
          continue;
        case 13:
          if (e !== 104) break;
          i.level = n.int32();
          continue;
        case 14:
          if (e !== 114) break;
          i.endParagraphTextStyle = v.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return G.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Sc();
    return (
      (t.id = e.id ?? void 0),
      (t.runs = e.runs?.map((e) => K.fromPartial(e)) || []),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.bulletCharacter = e.bulletCharacter ?? void 0),
      (t.marginLeft = e.marginLeft ?? void 0),
      (t.indent = e.indent ?? void 0),
      (t.spaceAfter = e.spaceAfter ?? void 0),
      (t.spaceBefore = e.spaceBefore ?? void 0),
      (t.styleId = e.styleId ?? void 0),
      (t.paragraphStyle =
        e.paragraphStyle !== void 0 && e.paragraphStyle !== null
          ? y.fromPartial(e.paragraphStyle)
          : void 0),
      (t.docxSectionBreakCarrier = e.docxSectionBreakCarrier ?? void 0),
      (t.inlineNodes = e.inlineNodes?.map((e) => wc.fromPartial(e)) || []),
      (t.level = e.level ?? void 0),
      (t.endParagraphTextStyle =
        e.endParagraphTextStyle !== void 0 && e.endParagraphTextStyle !== null
          ? v.fromPartial(e.endParagraphTextStyle)
          : void 0),
      t
    );
  },
};
function Cc() {
  return { textRun: void 0, math: void 0 };
}
const wc = {
  encode(e, t = new u()) {
    return (
      e.textRun !== void 0 && K.encode(e.textRun, t.uint32(10).fork()).join(),
      e.math !== void 0 && wa.encode(e.math, t.uint32(18).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Cc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.textRun = K.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.math = wa.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return wc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Cc();
    return (
      (t.textRun =
        e.textRun !== void 0 && e.textRun !== null
          ? K.fromPartial(e.textRun)
          : void 0),
      (t.math =
        e.math !== void 0 && e.math !== null ? wa.fromPartial(e.math) : void 0),
      t
    );
  },
};
function Tc() {
  return {
    id: void 0,
    text: ``,
    textStyle: void 0,
    hyperlink: void 0,
    citations: [],
    reviewMarkIds: [],
    styleId: void 0,
    fieldType: void 0,
  };
}
const K = {
  encode(e, t = new u()) {
    (e.id !== void 0 && t.uint32(34).string(e.id),
      e.text !== `` && t.uint32(10).string(e.text),
      e.textStyle !== void 0 &&
        v.encode(e.textStyle, t.uint32(18).fork()).join(),
      e.hyperlink !== void 0 &&
        q.encode(e.hyperlink, t.uint32(26).fork()).join());
    for (let n of e.citations) t.uint32(42).string(n);
    for (let n of e.reviewMarkIds) t.uint32(50).string(n);
    return (
      e.styleId !== void 0 && t.uint32(58).string(e.styleId),
      e.fieldType !== void 0 && t.uint32(66).string(e.fieldType),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Tc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 4:
          if (e !== 34) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 10) break;
          i.text = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.textStyle = v.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.hyperlink = q.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.citations.push(n.string());
          continue;
        case 6:
          if (e !== 50) break;
          i.reviewMarkIds.push(n.string());
          continue;
        case 7:
          if (e !== 58) break;
          i.styleId = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.fieldType = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return K.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Tc();
    return (
      (t.id = e.id ?? void 0),
      (t.text = e.text ?? ``),
      (t.textStyle =
        e.textStyle !== void 0 && e.textStyle !== null
          ? v.fromPartial(e.textStyle)
          : void 0),
      (t.hyperlink =
        e.hyperlink !== void 0 && e.hyperlink !== null
          ? q.fromPartial(e.hyperlink)
          : void 0),
      (t.citations = e.citations?.map((e) => e) || []),
      (t.reviewMarkIds = e.reviewMarkIds?.map((e) => e) || []),
      (t.styleId = e.styleId ?? void 0),
      (t.fieldType = e.fieldType ?? void 0),
      t
    );
  },
};
function Ec() {
  return { uri: ``, isExternal: !1, action: `` };
}
const q = {
  encode(e, t = new u()) {
    return (
      e.uri !== `` && t.uint32(10).string(e.uri),
      e.isExternal !== !1 && t.uint32(16).bool(e.isExternal),
      e.action !== `` && t.uint32(26).string(e.action),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ec();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.uri = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.isExternal = n.bool();
          continue;
        case 3:
          if (e !== 26) break;
          i.action = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return q.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ec();
    return (
      (t.uri = e.uri ?? ``),
      (t.isExternal = e.isExternal ?? !1),
      (t.action = e.action ?? ``),
      t
    );
  },
};
function Dc() {
  return { effects: [] };
}
const Oc = {
  encode(e, t = new u()) {
    for (let n of e.effects) J.encode(n, t.uint32(10).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Dc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.effects.push(J.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Oc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Dc();
    return ((t.effects = e.effects?.map((e) => J.fromPartial(e)) || []), t);
  },
};
function kc() {
  return {
    type: 0,
    shadow: void 0,
    glow: void 0,
    reflection: void 0,
    softEdges: void 0,
  };
}
const J = {
  encode(e, t = new u()) {
    return (
      e.type !== 0 && t.uint32(8).int32(e.type),
      e.shadow !== void 0 && Mt.encode(e.shadow, t.uint32(18).fork()).join(),
      e.glow !== void 0 && jc.encode(e.glow, t.uint32(26).fork()).join(),
      e.reflection !== void 0 &&
        Fc.encode(e.reflection, t.uint32(34).fork()).join(),
      e.softEdges !== void 0 &&
        Nc.encode(e.softEdges, t.uint32(42).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = kc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.type = n.int32();
          continue;
        case 2:
          if (e !== 18) break;
          i.shadow = Mt.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.glow = jc.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.reflection = Fc.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.softEdges = Nc.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return J.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = kc();
    return (
      (t.type = e.type ?? 0),
      (t.shadow =
        e.shadow !== void 0 && e.shadow !== null
          ? Mt.fromPartial(e.shadow)
          : void 0),
      (t.glow =
        e.glow !== void 0 && e.glow !== null ? jc.fromPartial(e.glow) : void 0),
      (t.reflection =
        e.reflection !== void 0 && e.reflection !== null
          ? Fc.fromPartial(e.reflection)
          : void 0),
      (t.softEdges =
        e.softEdges !== void 0 && e.softEdges !== null
          ? Nc.fromPartial(e.softEdges)
          : void 0),
      t
    );
  },
};
function Ac() {
  return { color: void 0, radiusEmu: void 0 };
}
const jc = {
  encode(e, t = new u()) {
    return (
      e.color !== void 0 && m.encode(e.color, t.uint32(10).fork()).join(),
      e.radiusEmu !== void 0 && t.uint32(16).int64(e.radiusEmu),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ac();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.color = m.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 16) break;
          i.radiusEmu = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return jc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ac();
    return (
      (t.color =
        e.color !== void 0 && e.color !== null
          ? m.fromPartial(e.color)
          : void 0),
      (t.radiusEmu = e.radiusEmu ?? void 0),
      t
    );
  },
};
function Mc() {
  return { radiusEmu: void 0 };
}
const Nc = {
  encode(e, t = new u()) {
    return (e.radiusEmu !== void 0 && t.uint32(8).int64(e.radiusEmu), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Mc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.radiusEmu = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Nc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Mc();
    return ((t.radiusEmu = e.radiusEmu ?? void 0), t);
  },
};
function Pc() {
  return {
    blurRadiusEmu: void 0,
    startAlpha: void 0,
    startPosition: void 0,
    endAlpha: void 0,
    endPosition: void 0,
    distanceEmu: void 0,
    direction: void 0,
    fadeDirection: void 0,
    horizontalScale: void 0,
    verticalScale: void 0,
    horizontalSkew: void 0,
    verticalSkew: void 0,
    alignment: void 0,
    rotateWithShape: void 0,
    alignmentType: void 0,
  };
}
const Fc = {
  encode(e, t = new u()) {
    return (
      e.blurRadiusEmu !== void 0 && t.uint32(8).int64(e.blurRadiusEmu),
      e.startAlpha !== void 0 && t.uint32(16).int32(e.startAlpha),
      e.startPosition !== void 0 && t.uint32(24).int32(e.startPosition),
      e.endAlpha !== void 0 && t.uint32(32).int32(e.endAlpha),
      e.endPosition !== void 0 && t.uint32(40).int32(e.endPosition),
      e.distanceEmu !== void 0 && t.uint32(48).int64(e.distanceEmu),
      e.direction !== void 0 && t.uint32(56).int32(e.direction),
      e.fadeDirection !== void 0 && t.uint32(64).int32(e.fadeDirection),
      e.horizontalScale !== void 0 && t.uint32(72).int32(e.horizontalScale),
      e.verticalScale !== void 0 && t.uint32(80).int32(e.verticalScale),
      e.horizontalSkew !== void 0 && t.uint32(88).int32(e.horizontalSkew),
      e.verticalSkew !== void 0 && t.uint32(96).int32(e.verticalSkew),
      e.alignment !== void 0 && t.uint32(106).string(e.alignment),
      e.rotateWithShape !== void 0 && t.uint32(112).bool(e.rotateWithShape),
      e.alignmentType !== void 0 && t.uint32(120).int32(e.alignmentType),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Pc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.blurRadiusEmu = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.startAlpha = n.int32();
          continue;
        case 3:
          if (e !== 24) break;
          i.startPosition = n.int32();
          continue;
        case 4:
          if (e !== 32) break;
          i.endAlpha = n.int32();
          continue;
        case 5:
          if (e !== 40) break;
          i.endPosition = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.distanceEmu = $(n.int64());
          continue;
        case 7:
          if (e !== 56) break;
          i.direction = n.int32();
          continue;
        case 8:
          if (e !== 64) break;
          i.fadeDirection = n.int32();
          continue;
        case 9:
          if (e !== 72) break;
          i.horizontalScale = n.int32();
          continue;
        case 10:
          if (e !== 80) break;
          i.verticalScale = n.int32();
          continue;
        case 11:
          if (e !== 88) break;
          i.horizontalSkew = n.int32();
          continue;
        case 12:
          if (e !== 96) break;
          i.verticalSkew = n.int32();
          continue;
        case 13:
          if (e !== 106) break;
          i.alignment = n.string();
          continue;
        case 14:
          if (e !== 112) break;
          i.rotateWithShape = n.bool();
          continue;
        case 15:
          if (e !== 120) break;
          i.alignmentType = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Fc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Pc();
    return (
      (t.blurRadiusEmu = e.blurRadiusEmu ?? void 0),
      (t.startAlpha = e.startAlpha ?? void 0),
      (t.startPosition = e.startPosition ?? void 0),
      (t.endAlpha = e.endAlpha ?? void 0),
      (t.endPosition = e.endPosition ?? void 0),
      (t.distanceEmu = e.distanceEmu ?? void 0),
      (t.direction = e.direction ?? void 0),
      (t.fadeDirection = e.fadeDirection ?? void 0),
      (t.horizontalScale = e.horizontalScale ?? void 0),
      (t.verticalScale = e.verticalScale ?? void 0),
      (t.horizontalSkew = e.horizontalSkew ?? void 0),
      (t.verticalSkew = e.verticalSkew ?? void 0),
      (t.alignment = e.alignment ?? void 0),
      (t.rotateWithShape = e.rotateWithShape ?? void 0),
      (t.alignmentType = e.alignmentType ?? void 0),
      t
    );
  },
};
function Ic() {
  return { anchor: `` };
}
const Lc = {
  encode(e, t = new u()) {
    return (e.anchor !== `` && t.uint32(10).string(e.anchor), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Ic();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.anchor = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Lc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Ic();
    return ((t.anchor = e.anchor ?? ``), t);
  },
};
function Rc() {
  return {
    geometry: 0,
    fill: void 0,
    line: void 0,
    adjustmentList: [],
    rectFormula: void 0,
    customPaths: [],
    customGeometryGuides: [],
  };
}
const zc = {
  encode(e, t = new u()) {
    (e.geometry !== 0 && t.uint32(8).int32(e.geometry),
      e.fill !== void 0 && g.encode(e.fill, t.uint32(42).fork()).join(),
      e.line !== void 0 && x.encode(e.line, t.uint32(50).fork()).join());
    for (let n of e.adjustmentList) Y.encode(n, t.uint32(58).fork()).join();
    e.rectFormula !== void 0 &&
      Jc.encode(e.rectFormula, t.uint32(66).fork()).join();
    for (let n of e.customPaths) ul.encode(n, t.uint32(74).fork()).join();
    for (let n of e.customGeometryGuides)
      Y.encode(n, t.uint32(82).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Rc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.geometry = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.fill = g.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.line = x.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.adjustmentList.push(Y.decode(n, n.uint32()));
          continue;
        case 8:
          if (e !== 66) break;
          i.rectFormula = Jc.decode(n, n.uint32());
          continue;
        case 9:
          if (e !== 74) break;
          i.customPaths.push(ul.decode(n, n.uint32()));
          continue;
        case 10:
          if (e !== 82) break;
          i.customGeometryGuides.push(Y.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return zc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Rc();
    return (
      (t.geometry = e.geometry ?? 0),
      (t.fill =
        e.fill !== void 0 && e.fill !== null ? g.fromPartial(e.fill) : void 0),
      (t.line =
        e.line !== void 0 && e.line !== null ? x.fromPartial(e.line) : void 0),
      (t.adjustmentList = e.adjustmentList?.map((e) => Y.fromPartial(e)) || []),
      (t.rectFormula =
        e.rectFormula !== void 0 && e.rectFormula !== null
          ? Jc.fromPartial(e.rectFormula)
          : void 0),
      (t.customPaths = e.customPaths?.map((e) => ul.fromPartial(e)) || []),
      (t.customGeometryGuides =
        e.customGeometryGuides?.map((e) => Y.fromPartial(e)) || []),
      t
    );
  },
};
function Bc() {
  return { name: ``, formula: `` };
}
const Y = {
  encode(e, t = new u()) {
    return (
      e.name !== `` && t.uint32(10).string(e.name),
      e.formula !== `` && t.uint32(18).string(e.formula),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Bc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.name = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.formula = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Y.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Bc();
    return ((t.name = e.name ?? ``), (t.formula = e.formula ?? ``), t);
  },
};
function Vc() {
  return {
    geometry: ``,
    cropLeft: 0,
    cropTop: 0,
    cropRight: 0,
    cropBottom: 0,
    adjustmentList: [],
  };
}
const X = {
  encode(e, t = new u()) {
    (e.geometry !== `` && t.uint32(10).string(e.geometry),
      e.cropLeft !== 0 && t.uint32(16).uint32(e.cropLeft),
      e.cropTop !== 0 && t.uint32(24).uint32(e.cropTop),
      e.cropRight !== 0 && t.uint32(32).uint32(e.cropRight),
      e.cropBottom !== 0 && t.uint32(40).uint32(e.cropBottom));
    for (let n of e.adjustmentList) Y.encode(n, t.uint32(50).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Vc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.geometry = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.cropLeft = n.uint32();
          continue;
        case 3:
          if (e !== 24) break;
          i.cropTop = n.uint32();
          continue;
        case 4:
          if (e !== 32) break;
          i.cropRight = n.uint32();
          continue;
        case 5:
          if (e !== 40) break;
          i.cropBottom = n.uint32();
          continue;
        case 6:
          if (e !== 50) break;
          i.adjustmentList.push(Y.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return X.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Vc();
    return (
      (t.geometry = e.geometry ?? ``),
      (t.cropLeft = e.cropLeft ?? 0),
      (t.cropTop = e.cropTop ?? 0),
      (t.cropRight = e.cropRight ?? 0),
      (t.cropBottom = e.cropBottom ?? 0),
      (t.adjustmentList = e.adjustmentList?.map((e) => Y.fromPartial(e)) || []),
      t
    );
  },
};
function Hc() {
  return { contentType: ``, data: new Uint8Array(), mask: void 0, alt: `` };
}
const Uc = {
  encode(e, t = new u()) {
    return (
      e.contentType !== `` && t.uint32(10).string(e.contentType),
      e.data.length !== 0 && t.uint32(18).bytes(e.data),
      e.mask !== void 0 && X.encode(e.mask, t.uint32(26).fork()).join(),
      e.alt !== `` && t.uint32(34).string(e.alt),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Hc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.contentType = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.data = n.bytes();
          continue;
        case 3:
          if (e !== 26) break;
          i.mask = X.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.alt = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Uc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Hc();
    return (
      (t.contentType = e.contentType ?? ``),
      (t.data = e.data ?? new Uint8Array()),
      (t.mask =
        e.mask !== void 0 && e.mask !== null ? X.fromPartial(e.mask) : void 0),
      (t.alt = e.alt ?? ``),
      t
    );
  },
};
function Wc() {
  return { contentType: ``, data: new Uint8Array(), mask: void 0, alt: `` };
}
const Gc = {
  encode(e, t = new u()) {
    return (
      e.contentType !== `` && t.uint32(10).string(e.contentType),
      e.data.length !== 0 && t.uint32(18).bytes(e.data),
      e.mask !== void 0 && X.encode(e.mask, t.uint32(26).fork()).join(),
      e.alt !== `` && t.uint32(34).string(e.alt),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Wc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.contentType = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.data = n.bytes();
          continue;
        case 3:
          if (e !== 26) break;
          i.mask = X.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.alt = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Gc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Wc();
    return (
      (t.contentType = e.contentType ?? ``),
      (t.data = e.data ?? new Uint8Array()),
      (t.mask =
        e.mask !== void 0 && e.mask !== null ? X.fromPartial(e.mask) : void 0),
      (t.alt = e.alt ?? ``),
      t
    );
  },
};
function Kc() {
  return {
    accent1: ``,
    accent2: ``,
    accent3: ``,
    accent4: ``,
    accent5: ``,
    accent6: ``,
    bg1: ``,
    bg2: ``,
    tx1: ``,
    tx2: ``,
    hlink: ``,
    folHlink: ``,
  };
}
const Z = {
  encode(e, t = new u()) {
    return (
      e.accent1 !== `` && t.uint32(10).string(e.accent1),
      e.accent2 !== `` && t.uint32(18).string(e.accent2),
      e.accent3 !== `` && t.uint32(26).string(e.accent3),
      e.accent4 !== `` && t.uint32(34).string(e.accent4),
      e.accent5 !== `` && t.uint32(42).string(e.accent5),
      e.accent6 !== `` && t.uint32(50).string(e.accent6),
      e.bg1 !== `` && t.uint32(58).string(e.bg1),
      e.bg2 !== `` && t.uint32(66).string(e.bg2),
      e.tx1 !== `` && t.uint32(74).string(e.tx1),
      e.tx2 !== `` && t.uint32(82).string(e.tx2),
      e.hlink !== `` && t.uint32(90).string(e.hlink),
      e.folHlink !== `` && t.uint32(98).string(e.folHlink),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Kc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.accent1 = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.accent2 = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.accent3 = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.accent4 = n.string();
          continue;
        case 5:
          if (e !== 42) break;
          i.accent5 = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.accent6 = n.string();
          continue;
        case 7:
          if (e !== 58) break;
          i.bg1 = n.string();
          continue;
        case 8:
          if (e !== 66) break;
          i.bg2 = n.string();
          continue;
        case 9:
          if (e !== 74) break;
          i.tx1 = n.string();
          continue;
        case 10:
          if (e !== 82) break;
          i.tx2 = n.string();
          continue;
        case 11:
          if (e !== 90) break;
          i.hlink = n.string();
          continue;
        case 12:
          if (e !== 98) break;
          i.folHlink = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Z.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Kc();
    return (
      (t.accent1 = e.accent1 ?? ``),
      (t.accent2 = e.accent2 ?? ``),
      (t.accent3 = e.accent3 ?? ``),
      (t.accent4 = e.accent4 ?? ``),
      (t.accent5 = e.accent5 ?? ``),
      (t.accent6 = e.accent6 ?? ``),
      (t.bg1 = e.bg1 ?? ``),
      (t.bg2 = e.bg2 ?? ``),
      (t.tx1 = e.tx1 ?? ``),
      (t.tx2 = e.tx2 ?? ``),
      (t.hlink = e.hlink ?? ``),
      (t.folHlink = e.folHlink ?? ``),
      t
    );
  },
};
function qc() {
  return { t: ``, l: ``, r: ``, b: `` };
}
const Jc = {
  encode(e, t = new u()) {
    return (
      e.t !== `` && t.uint32(10).string(e.t),
      e.l !== `` && t.uint32(18).string(e.l),
      e.r !== `` && t.uint32(26).string(e.r),
      e.b !== `` && t.uint32(34).string(e.b),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = qc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.t = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.l = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.r = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.b = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Jc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = qc();
    return (
      (t.t = e.t ?? ``),
      (t.l = e.l ?? ``),
      (t.r = e.r ?? ``),
      (t.b = e.b ?? ``),
      t
    );
  },
};
function Yc() {
  return { x: 0, y: 0 };
}
const Xc = {
  encode(e, t = new u()) {
    return (
      e.x !== 0 && t.uint32(8).int64(e.x),
      e.y !== 0 && t.uint32(16).int64(e.y),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Yc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.x = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.y = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Xc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Yc();
    return ((t.x = e.x ?? 0), (t.y = e.y ?? 0), t);
  },
};
function Zc() {
  return { x: 0, y: 0 };
}
const Qc = {
  encode(e, t = new u()) {
    return (
      e.x !== 0 && t.uint32(8).int64(e.x),
      e.y !== 0 && t.uint32(16).int64(e.y),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Zc();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.x = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.y = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Qc.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Zc();
    return ((t.x = e.x ?? 0), (t.y = e.y ?? 0), t);
  },
};
function $c() {
  return {};
}
const el = {
  encode(e, t = new u()) {
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = $c();
    for (; n.pos < r; ) {
      let e = n.uint32();
      if ((e >>> 3, (e & 7) == 4 || e === 0)) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return el.fromPartial(e ?? {});
  },
  fromPartial(e) {
    return $c();
  },
};
function tl() {
  return { x1: 0, y1: 0, x: 0, y: 0 };
}
const nl = {
  encode(e, t = new u()) {
    return (
      e.x1 !== 0 && t.uint32(8).int64(e.x1),
      e.y1 !== 0 && t.uint32(16).int64(e.y1),
      e.x !== 0 && t.uint32(24).int64(e.x),
      e.y !== 0 && t.uint32(32).int64(e.y),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = tl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.x1 = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.y1 = $(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.x = $(n.int64());
          continue;
        case 4:
          if (e !== 32) break;
          i.y = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return nl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = tl();
    return (
      (t.x1 = e.x1 ?? 0),
      (t.y1 = e.y1 ?? 0),
      (t.x = e.x ?? 0),
      (t.y = e.y ?? 0),
      t
    );
  },
};
function rl() {
  return { x1: 0, y1: 0, x2: 0, y2: 0, x: 0, y: 0 };
}
const il = {
  encode(e, t = new u()) {
    return (
      e.x1 !== 0 && t.uint32(8).int64(e.x1),
      e.y1 !== 0 && t.uint32(16).int64(e.y1),
      e.x2 !== 0 && t.uint32(24).int64(e.x2),
      e.y2 !== 0 && t.uint32(32).int64(e.y2),
      e.x !== 0 && t.uint32(40).int64(e.x),
      e.y !== 0 && t.uint32(48).int64(e.y),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = rl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.x1 = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.y1 = $(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.x2 = $(n.int64());
          continue;
        case 4:
          if (e !== 32) break;
          i.y2 = $(n.int64());
          continue;
        case 5:
          if (e !== 40) break;
          i.x = $(n.int64());
          continue;
        case 6:
          if (e !== 48) break;
          i.y = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return il.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = rl();
    return (
      (t.x1 = e.x1 ?? 0),
      (t.y1 = e.y1 ?? 0),
      (t.x2 = e.x2 ?? 0),
      (t.y2 = e.y2 ?? 0),
      (t.x = e.x ?? 0),
      (t.y = e.y ?? 0),
      t
    );
  },
};
function al() {
  return { widthRadius: 0, heightRadius: 0, startAngle: 0, swingAngle: 0 };
}
const ol = {
  encode(e, t = new u()) {
    return (
      e.widthRadius !== 0 && t.uint32(8).int64(e.widthRadius),
      e.heightRadius !== 0 && t.uint32(16).int64(e.heightRadius),
      e.startAngle !== 0 && t.uint32(24).int64(e.startAngle),
      e.swingAngle !== 0 && t.uint32(32).int64(e.swingAngle),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = al();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.widthRadius = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.heightRadius = $(n.int64());
          continue;
        case 3:
          if (e !== 24) break;
          i.startAngle = $(n.int64());
          continue;
        case 4:
          if (e !== 32) break;
          i.swingAngle = $(n.int64());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ol.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = al();
    return (
      (t.widthRadius = e.widthRadius ?? 0),
      (t.heightRadius = e.heightRadius ?? 0),
      (t.startAngle = e.startAngle ?? 0),
      (t.swingAngle = e.swingAngle ?? 0),
      t
    );
  },
};
function sl() {
  return {
    moveTo: void 0,
    lineTo: void 0,
    close: void 0,
    quadBezTo: void 0,
    cubicBezTo: void 0,
    arcTo: void 0,
  };
}
const cl = {
  encode(e, t = new u()) {
    return (
      e.moveTo !== void 0 && Xc.encode(e.moveTo, t.uint32(10).fork()).join(),
      e.lineTo !== void 0 && Qc.encode(e.lineTo, t.uint32(18).fork()).join(),
      e.close !== void 0 && el.encode(e.close, t.uint32(26).fork()).join(),
      e.quadBezTo !== void 0 &&
        nl.encode(e.quadBezTo, t.uint32(34).fork()).join(),
      e.cubicBezTo !== void 0 &&
        il.encode(e.cubicBezTo, t.uint32(42).fork()).join(),
      e.arcTo !== void 0 && ol.encode(e.arcTo, t.uint32(50).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = sl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.moveTo = Xc.decode(n, n.uint32());
          continue;
        case 2:
          if (e !== 18) break;
          i.lineTo = Qc.decode(n, n.uint32());
          continue;
        case 3:
          if (e !== 26) break;
          i.close = el.decode(n, n.uint32());
          continue;
        case 4:
          if (e !== 34) break;
          i.quadBezTo = nl.decode(n, n.uint32());
          continue;
        case 5:
          if (e !== 42) break;
          i.cubicBezTo = il.decode(n, n.uint32());
          continue;
        case 6:
          if (e !== 50) break;
          i.arcTo = ol.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return cl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = sl();
    return (
      (t.moveTo =
        e.moveTo !== void 0 && e.moveTo !== null
          ? Xc.fromPartial(e.moveTo)
          : void 0),
      (t.lineTo =
        e.lineTo !== void 0 && e.lineTo !== null
          ? Qc.fromPartial(e.lineTo)
          : void 0),
      (t.close =
        e.close !== void 0 && e.close !== null
          ? el.fromPartial(e.close)
          : void 0),
      (t.quadBezTo =
        e.quadBezTo !== void 0 && e.quadBezTo !== null
          ? nl.fromPartial(e.quadBezTo)
          : void 0),
      (t.cubicBezTo =
        e.cubicBezTo !== void 0 && e.cubicBezTo !== null
          ? il.fromPartial(e.cubicBezTo)
          : void 0),
      (t.arcTo =
        e.arcTo !== void 0 && e.arcTo !== null
          ? ol.fromPartial(e.arcTo)
          : void 0),
      t
    );
  },
};
function ll() {
  return { id: void 0, widthEmu: 0, heightEmu: 0, commands: [] };
}
const ul = {
  encode(e, t = new u()) {
    (e.id !== void 0 && t.uint32(34).string(e.id),
      e.widthEmu !== 0 && t.uint32(8).int64(e.widthEmu),
      e.heightEmu !== 0 && t.uint32(16).int64(e.heightEmu));
    for (let n of e.commands) cl.encode(n, t.uint32(26).fork()).join();
    return t;
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = ll();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 4:
          if (e !== 34) break;
          i.id = n.string();
          continue;
        case 1:
          if (e !== 8) break;
          i.widthEmu = $(n.int64());
          continue;
        case 2:
          if (e !== 16) break;
          i.heightEmu = $(n.int64());
          continue;
        case 3:
          if (e !== 26) break;
          i.commands.push(cl.decode(n, n.uint32()));
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ul.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = ll();
    return (
      (t.id = e.id ?? void 0),
      (t.widthEmu = e.widthEmu ?? 0),
      (t.heightEmu = e.heightEmu ?? 0),
      (t.commands = e.commands?.map((e) => cl.fromPartial(e)) || []),
      t
    );
  },
};
function dl() {
  return { themeId: `` };
}
const fl = {
  encode(e, t = new u()) {
    return (e.themeId !== `` && t.uint32(10).string(e.themeId), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = dl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.themeId = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return fl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = dl();
    return ((t.themeId = e.themeId ?? ``), t);
  },
};
function pl() {
  return { start: 0, end: 0 };
}
const ml = {
  encode(e, t = new u()) {
    return (
      e.start !== 0 && t.uint32(8).int32(e.start),
      e.end !== 0 && t.uint32(16).int32(e.end),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = pl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 8) break;
          i.start = n.int32();
          continue;
        case 2:
          if (e !== 16) break;
          i.end = n.int32();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return ml.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = pl();
    return ((t.start = e.start ?? 0), (t.end = e.end ?? 0), t);
  },
};
function hl() {
  return { runtime: ``, exitCode: 0, durationMs: 0, timestampIso8601: `` };
}
const gl = {
  encode(e, t = new u()) {
    return (
      e.runtime !== `` && t.uint32(10).string(e.runtime),
      e.exitCode !== 0 && t.uint32(16).int32(e.exitCode),
      e.durationMs !== 0 && t.uint32(25).double(e.durationMs),
      e.timestampIso8601 !== `` && t.uint32(34).string(e.timestampIso8601),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = hl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.runtime = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.exitCode = n.int32();
          continue;
        case 3:
          if (e !== 25) break;
          i.durationMs = n.double();
          continue;
        case 4:
          if (e !== 34) break;
          i.timestampIso8601 = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return gl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = hl();
    return (
      (t.runtime = e.runtime ?? ``),
      (t.exitCode = e.exitCode ?? 0),
      (t.durationMs = e.durationMs ?? 0),
      (t.timestampIso8601 = e.timestampIso8601 ?? ``),
      t
    );
  },
};
function _l() {
  return { id: ``, kind: 0, theme: void 0, script: void 0 };
}
const vl = {
  encode(e, t = new u()) {
    return (
      e.id !== `` && t.uint32(10).string(e.id),
      e.kind !== 0 && t.uint32(16).int32(e.kind),
      e.theme !== void 0 && fl.encode(e.theme, t.uint32(26).fork()).join(),
      e.script !== void 0 && Sl.encode(e.script, t.uint32(58).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = _l();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 16) break;
          i.kind = n.int32();
          continue;
        case 3:
          if (e !== 26) break;
          i.theme = fl.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.script = Sl.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return vl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = _l();
    return (
      (t.id = e.id ?? ``),
      (t.kind = e.kind ?? 0),
      (t.theme =
        e.theme !== void 0 && e.theme !== null
          ? fl.fromPartial(e.theme)
          : void 0),
      (t.script =
        e.script !== void 0 && e.script !== null
          ? Sl.fromPartial(e.script)
          : void 0),
      t
    );
  },
};
function yl() {
  return { id: ``, language: ``, initSource: `` };
}
const bl = {
  encode(e, t = new u()) {
    return (
      e.id !== `` && t.uint32(10).string(e.id),
      e.language !== `` && t.uint32(18).string(e.language),
      e.initSource !== `` && t.uint32(26).string(e.initSource),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = yl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.id = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.language = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.initSource = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return bl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = yl();
    return (
      (t.id = e.id ?? ``),
      (t.language = e.language ?? ``),
      (t.initSource = e.initSource ?? ``),
      t
    );
  },
};
function xl() {
  return {
    language: ``,
    source: ``,
    returnMode: 0,
    environmentId: ``,
    result: void 0,
    execution: void 0,
  };
}
const Sl = {
  encode(e, t = new u()) {
    return (
      e.language !== `` && t.uint32(10).string(e.language),
      e.source !== `` && t.uint32(18).string(e.source),
      e.returnMode !== 0 && t.uint32(32).int32(e.returnMode),
      e.environmentId !== `` && t.uint32(42).string(e.environmentId),
      e.result !== void 0 && wl.encode(e.result, t.uint32(50).fork()).join(),
      e.execution !== void 0 &&
        gl.encode(e.execution, t.uint32(58).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = xl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 1:
          if (e !== 10) break;
          i.language = n.string();
          continue;
        case 2:
          if (e !== 18) break;
          i.source = n.string();
          continue;
        case 4:
          if (e !== 32) break;
          i.returnMode = n.int32();
          continue;
        case 5:
          if (e !== 42) break;
          i.environmentId = n.string();
          continue;
        case 6:
          if (e !== 50) break;
          i.result = wl.decode(n, n.uint32());
          continue;
        case 7:
          if (e !== 58) break;
          i.execution = gl.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return Sl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = xl();
    return (
      (t.language = e.language ?? ``),
      (t.source = e.source ?? ``),
      (t.returnMode = e.returnMode ?? 0),
      (t.environmentId = e.environmentId ?? ``),
      (t.result =
        e.result !== void 0 && e.result !== null
          ? wl.fromPartial(e.result)
          : void 0),
      (t.execution =
        e.execution !== void 0 && e.execution !== null
          ? gl.fromPartial(e.execution)
          : void 0),
      t
    );
  },
};
function Cl() {
  return { json: void 0, stdout: void 0, refs: [], error: void 0 };
}
const wl = {
  encode(e, t = new u()) {
    (e.json !== void 0 && t.uint32(18).string(e.json),
      e.stdout !== void 0 && t.uint32(26).string(e.stdout));
    for (let n of e.refs) t.uint32(34).string(n);
    return (e.error !== void 0 && t.uint32(42).string(e.error), t);
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Cl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 2:
          if (e !== 18) break;
          i.json = n.string();
          continue;
        case 3:
          if (e !== 26) break;
          i.stdout = n.string();
          continue;
        case 4:
          if (e !== 34) break;
          i.refs.push(n.string());
          continue;
        case 5:
          if (e !== 42) break;
          i.error = n.string();
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return wl.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Cl();
    return (
      (t.json = e.json ?? void 0),
      (t.stdout = e.stdout ?? void 0),
      (t.refs = e.refs?.map((e) => e) || []),
      (t.error = e.error ?? void 0),
      t
    );
  },
};
function Tl() {
  return { cap: void 0, join: void 0, head: void 0, tail: void 0 };
}
const El = {
  encode(e, t = new u()) {
    return (
      e.cap !== void 0 && t.uint32(40).int32(e.cap),
      e.join !== void 0 && t.uint32(48).int32(e.join),
      e.head !== void 0 && Q.encode(e.head, t.uint32(58).fork()).join(),
      e.tail !== void 0 && Q.encode(e.tail, t.uint32(66).fork()).join(),
      t
    );
  },
  decode(e, t) {
    let n = e instanceof d ? e : new d(e),
      r = t === void 0 ? n.len : n.pos + t,
      i = Tl();
    for (; n.pos < r; ) {
      let e = n.uint32();
      switch (e >>> 3) {
        case 5:
          if (e !== 40) break;
          i.cap = n.int32();
          continue;
        case 6:
          if (e !== 48) break;
          i.join = n.int32();
          continue;
        case 7:
          if (e !== 58) break;
          i.head = Q.decode(n, n.uint32());
          continue;
        case 8:
          if (e !== 66) break;
          i.tail = Q.decode(n, n.uint32());
          continue;
      }
      if ((e & 7) == 4 || e === 0) break;
      n.skip(e & 7);
    }
    return i;
  },
  create(e) {
    return El.fromPartial(e ?? {});
  },
  fromPartial(e) {
    let t = Tl();
    return (
      (t.cap = e.cap ?? void 0),
      (t.join = e.join ?? void 0),
      (t.head =
        e.head !== void 0 && e.head !== null ? Q.fromPartial(e.head) : void 0),
      (t.tail =
        e.tail !== void 0 && e.tail !== null ? Q.fromPartial(e.tail) : void 0),
      t
    );
  },
};
function Dl() {
  return { type: 0, width: 0, length: 0 };
}
const Q = {
    encode(e, t = new u()) {
      return (
        e.type !== 0 && t.uint32(8).int32(e.type),
        e.width !== 0 && t.uint32(16).int32(e.width),
        e.length !== 0 && t.uint32(24).int32(e.length),
        t
      );
    },
    decode(e, t) {
      let n = e instanceof d ? e : new d(e),
        r = t === void 0 ? n.len : n.pos + t,
        i = Dl();
      for (; n.pos < r; ) {
        let e = n.uint32();
        switch (e >>> 3) {
          case 1:
            if (e !== 8) break;
            i.type = n.int32();
            continue;
          case 2:
            if (e !== 16) break;
            i.width = n.int32();
            continue;
          case 3:
            if (e !== 24) break;
            i.length = n.int32();
            continue;
        }
        if ((e & 7) == 4 || e === 0) break;
        n.skip(e & 7);
      }
      return i;
    },
    create(e) {
      return Q.fromPartial(e ?? {});
    },
    fromPartial(e) {
      let t = Dl();
      return (
        (t.type = e.type ?? 0),
        (t.width = e.width ?? 0),
        (t.length = e.length ?? 0),
        t
      );
    },
  },
  Ol = (() => {
    if (typeof globalThis < `u`) return globalThis;
    if (typeof self < `u`) return self;
    if (typeof window < `u`) return window;
    if (typeof global < `u`) return global;
    throw `Unable to locate global object`;
  })();
function $(e) {
  let t = Ol.Number(e.toString());
  if (t > Ol.Number.MAX_SAFE_INTEGER)
    throw new Ol.Error(`Value is larger than Number.MAX_SAFE_INTEGER`);
  if (t < Ol.Number.MIN_SAFE_INTEGER)
    throw new Ol.Error(`Value is smaller than Number.MIN_SAFE_INTEGER`);
  return t;
}
export {
  Bn as $,
  ha as A,
  Ge as At,
  nr as B,
  je as Bt,
  xa as C,
  Ie as Ct,
  Sa as D,
  He as Dt,
  ma as E,
  x as Et,
  rr as F,
  Ee as Ft,
  In as G,
  ze as Gt,
  $n as H,
  zt as Ht,
  ir as I,
  Me as It,
  Mn as J,
  pe as Jt,
  O as K,
  Le as Kt,
  An as L,
  Vt as Lt,
  Vn as M,
  Be as Mt,
  Jn as N,
  en as Nt,
  va as O,
  Ue as Ot,
  qn as P,
  _t as Pt,
  kn as Q,
  jn as R,
  Pe as Rt,
  ba as S,
  Fe as St,
  _a as T,
  _ as Tt,
  Zn as U,
  Ae as Ut,
  lr as V,
  v as Vt,
  Qn as W,
  Dn as Wt,
  Pn as X,
  u as Xt,
  Nn as Y,
  d as Yt,
  sr as Z,
  yo as _,
  we as _t,
  Eo as a,
  Un as at,
  M as b,
  g as bt,
  Co as c,
  Rn as ct,
  mo as d,
  ar as dt,
  tr as et,
  go as f,
  Qr as ft,
  Oo as g,
  m as gt,
  G as h,
  Oe as ht,
  So as i,
  Wn as it,
  ga as j,
  Ve as jt,
  ya as k,
  We as kt,
  _o as l,
  Xn as lt,
  q as m,
  De as mt,
  bl as n,
  Hn as nt,
  wo as o,
  Kn as ot,
  ho as p,
  Fn as pt,
  Ln as q,
  ke as qt,
  bo as r,
  Gn as rt,
  To as s,
  zn as st,
  vl as t,
  er as tt,
  P as u,
  Yn as ut,
  xc as v,
  Xt as vt,
  pa as w,
  Jt as wt,
  uo as x,
  Te as xt,
  K as y,
  Re as yt,
  or as z,
  Ne as zt,
};
//# sourceMappingURL=presentation-7b702333b306.js.map
