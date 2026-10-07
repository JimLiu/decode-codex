addEventListener(`rtctransform`, (e) => {
  let { transformer: t } = e,
    n = t.readable,
    r = t.writable;
  if (n.locked || r.locked) return;
  let i = t.options?.name;
  if (
    i !== `captureOutboundAudioRtpTimestamp` &&
    i !== `captureInboundAudioRtpTimestamp`
  ) {
    n.pipeTo(r).catch(() => {});
    return;
  }
  let a = new TransformStream({
    transform(e, t) {
      let n = e.getMetadata?.()?.rtpTimestamp;
      (Number.isFinite(n) &&
        self.postMessage({
          type:
            i === `captureOutboundAudioRtpTimestamp`
              ? `outbound-audio-rtp-timestamp`
              : `inbound-audio-rtp-timestamp`,
          rtpTimestamp: n,
        }),
        t.enqueue(e));
    },
  });
  n.pipeThrough(a)
    .pipeTo(r)
    .catch(() => {});
});
//# sourceMappingURL=rtp-transform-worker.client-27691be44d13.js.map
