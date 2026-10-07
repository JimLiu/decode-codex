var e = class extends AudioWorkletProcessor {
  frameSize;
  pendingSamples = new Float32Array();
  constructor(e) {
    super();
    let t = n(e) ? e.processorOptions : void 0,
      r = typeof t?.frameDurationMs == `number` ? t.frameDurationMs : 10;
    this.frameSize = Math.max(1, Math.round((sampleRate * r) / 1e3));
  }
  process(e) {
    let n = e[0]?.[0];
    if (!n || n.length === 0) return !0;
    this.pendingSamples = t(this.pendingSamples, n);
    let r = 0;
    for (; this.pendingSamples.length - r >= this.frameSize; ) {
      let e = this.pendingSamples.slice(r, r + this.frameSize);
      (this.port.postMessage(
        { payload: { sampleRate, samples: e }, type: `frame` },
        [e.buffer],
      ),
        (r += this.frameSize));
    }
    return ((this.pendingSamples = this.pendingSamples.slice(r)), !0);
  }
};
function t(e, t) {
  if (e.length === 0) return t.slice();
  let n = new Float32Array(e.length + t.length);
  return (n.set(e), n.set(t, e.length), n);
}
function n(e) {
  return typeof e == `object` && !!e && `processorOptions` in e;
}
registerProcessor(`voice-vad-frame-processor`, e);
//# sourceMappingURL=vad-audio-frame-processor-b6bea101f49a.js.map
