import { t as e } from "./rolldown-runtime-2d059c5e81f4.js";
var t = e((e, t) => {
  ((t.path = `valdi_core/src/utils/Buffer`),
    Object.defineProperty(e, "__esModule", { value: !0 }),
    (e.Buffer = void 0),
    (e.Buffer = class {
      constructor(e) {
        let t = new ArrayBuffer(e);
        ((this.array = new DataView(t)), (this.pos = 0));
      }
      inner() {
        return this.array.buffer;
      }
      empty() {
        return !this.pos;
      }
      rewind() {
        this.pos = 0;
      }
      size() {
        return this.pos;
      }
      ensureCapacity(e) {
        let t = this.array;
        if (e < t.byteLength) return t;
        let n = new ArrayBuffer(Math.max(t.byteLength * 2, e));
        new Uint8Array(n).set(new Uint8Array(t.buffer));
        let r = new DataView(n);
        return ((this.array = r), r);
      }
      putUint32(e) {
        let t = this.pos;
        (this.ensureCapacity(t + 4).setUint32(t, e, !0), (this.pos = t + 4));
      }
      putUint32_2(e, t) {
        let n = this.pos,
          r = this.ensureCapacity(n + 8);
        (r.setUint32(n, e, !0), r.setUint32(n + 4, t, !0), (this.pos = n + 8));
      }
      putUint32_3(e, t, n) {
        let r = this.pos,
          i = this.ensureCapacity(r + 12);
        (i.setUint32(r, e, !0),
          i.setUint32(r + 4, t, !0),
          i.setUint32(r + 8, n, !0),
          (this.pos = r + 12));
      }
      putUint32_4(e, t, n, r) {
        let i = this.pos,
          a = this.ensureCapacity(i + 16);
        (a.setUint32(i, e, !0),
          a.setUint32(i + 4, t, !0),
          a.setUint32(i + 8, n, !0),
          a.setUint32(i + 12, r, !0),
          (this.pos = i + 16));
      }
      putUint32_5(e, t, n, r, i) {
        let a = this.pos,
          o = this.ensureCapacity(a + 20);
        (o.setUint32(a, e, !0),
          o.setUint32(a + 4, t, !0),
          o.setUint32(a + 8, n, !0),
          o.setUint32(a + 12, r, !0),
          o.setUint32(a + 16, i, !0),
          (this.pos = a + 20));
      }
      putFloat64(e) {
        let t = this.pos;
        (this.ensureCapacity(t + 8).setFloat64(t, e, !0), (this.pos = t + 8));
      }
    }));
});
export { t };
//# sourceMappingURL=Buffer-894a440955a0.js.map
