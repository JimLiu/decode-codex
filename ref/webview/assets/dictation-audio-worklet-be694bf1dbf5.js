var e = class extends AudioWorkletProcessor {
  buffer = new Float32Array(2048);
  length = 0;
  stopped = !1;
  constructor() {
    (super(),
      (this.port.onmessage = (e) => {
        if (!this.stopped) {
          if (typeof e.data != `string`) {
            (this.flush(), this.port.postMessage(e.data));
            return;
          }
          ((this.stopped = !0), this.flush(), this.port.postMessage(`stopped`));
        }
      }));
  }
  process(e) {
    if (this.stopped) return !1;
    let t = e[0]?.[0];
    if (t == null) return !0;
    for (let e = 0; e < t.length; ) {
      let n = Math.min(t.length - e, this.buffer.length - this.length);
      (this.buffer.set(t.subarray(e, e + n), this.length),
        (this.length += n),
        (e += n),
        this.length === this.buffer.length && this.flush());
    }
    return !0;
  }
  flush() {
    if (this.length === 0) return;
    let e = this.buffer.slice(0, this.length);
    (this.port.postMessage(e, [e.buffer]), (this.length = 0));
  }
};
registerProcessor(`dictation-audio`, e);
//# sourceMappingURL=dictation-audio-worklet-be694bf1dbf5.js.map
