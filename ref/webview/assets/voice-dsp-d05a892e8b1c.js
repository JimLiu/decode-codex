const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./silero-vad-a0a5be0ef8bf.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  GJt as r,
  KJt as i,
  Kun as a,
  Qun as o,
  _B as s,
  cdn as c,
  iDt as l,
  ldn as u,
  nDt as d,
  vB as f,
} from "./app-shared-122c56612a72.js";
import { Axn as p, Oxn as ee, ZIt as te } from "./app-initial-69cd8dbddec5.js";
import { r as ne, t as re } from "./timing-signals-86861dc5de38.js";
import { i as m, n as ie, r as ae, t as h } from "./contracts-96b363340ff1.js";
import { i as g, n as _, o as v, t as oe } from "./preferences-61543bcbfcd9.js";
import { a as se, i as ce, n as y, t as b } from "./dsp-d87849a08e87.js";
function le(e) {
  let t = e.get(f, C)?.get(w, void 0);
  return ue(t) ? t : T;
}
function ue(e) {
  return typeof e == `string` && S.some((t) => t === e);
}
function de(e) {
  return e?.label ?? ``;
}
function fe(e) {
  let t = Reflect.get(e ?? {}, `sinkId`);
  return typeof t == `string` ? t : void 0;
}
function x(e, t, n) {
  if (n) return e.find((e) => e.kind === t && e.deviceId === n);
}
function pe(e) {
  return x(e, `audiooutput`, E);
}
function me(e, t) {
  let { deviceId: n, groupId: r } = t.getSettings();
  return (
    x(e, `audioinput`, n) ??
    e.find((e) => e.kind === `audioinput` && !!r && e.groupId === r)
  );
}
function he(
  e,
  { audioElement: t, audioOutputDeviceId: n, devices: r, microphoneTrack: i },
) {
  switch (e) {
    case `everywhere`:
      return !0;
    case `nowhere`:
      return !1;
    case `no_bluetooth`:
    case `only_speakerphone`: {
      if (!r || i?.readyState !== `live`) return !1;
      let e = me(r, i),
        a = n ?? fe(t) ?? E,
        o = a === `` || a === E ? pe(r) : x(r, `audiooutput`, a),
        s = i.getSettings().groupId || e?.groupId,
        c = o?.groupId;
      if (!s || !c || s !== c) return !1;
      let l = i.label || de(e),
        u = de(o);
      if (!l || !u) return !1;
      let d = `${l} ${u}`;
      if (O.test(d)) return !1;
      let f = D.test(d),
        p = k.test(l) && A.test(u);
      return f || p;
    }
  }
}
var S, C, w, T, E, D, O, k, A;
function j() {
  return (j = e(() => {
    (s(),
      (S = [`only_speakerphone`, `no_bluetooth`, `everywhere`, `nowhere`]),
      (C = `2433713709`),
      (w = `ducking_device_policy`),
      (T = `everywhere`),
      (E = `default`),
      (D =
        /\b(built[- ]?in|builtin|internal|integrated|macbook|microphone array)\b/i),
      (O =
        /\b(bluetooth|air ?pods?|headphones?|headsets?|ear ?buds?|buds|hands[- ]?free|usb|hdmi|display|monitor|jabra|poly|plantronics|bose|sony|beats|shokz|anker|galaxy buds|pixel buds)\b/i),
      (k = /\b(mic|microphone|input)\b/i),
      (A = /\b(speaker|speakers|output)\b/i));
  }))();
}
function ge(e) {
  let t;
  return (
    e.forEach((e) => {
      if (e.type !== `media-source` || e.kind !== `audio`) return;
      let n = e.echoReturnLossEnhancement;
      typeof n == `number` &&
        Number.isFinite(n) &&
        (t = t == null ? n : Math.max(t, n));
    }),
    t
  );
}
function _e(e, t, n) {
  let r = Math.min(M, Math.max(0, e)),
    i = Math.min(1, Math.max(0, t / Math.max(1, n)));
  return M - (M - r) * i;
}
var M, N, P;
function F() {
  return (F = e(() => {
    (ce(),
      (M = 1),
      (N = 500),
      (P = class {
        scope;
        options;
        active = !1;
        pollTimeoutId = null;
        pollSequence = 0;
        constructor(e, t) {
          ((this.scope = e), (this.options = t), this.scope.set(se, null));
        }
        start() {
          this.active || ((this.active = !0), this.pollErleStats());
        }
        stop() {
          ((this.active = !1),
            (this.pollSequence += 1),
            this.pollTimeoutId != null &&
              (window.clearTimeout(this.pollTimeoutId),
              (this.pollTimeoutId = null)));
        }
        destroy() {
          this.stop();
        }
        async pollErleStats() {
          if (!this.active) return;
          let e = ++this.pollSequence,
            t = this.options.getStatsReport();
          if (!t) {
            this.scheduleNextPoll(e);
            return;
          }
          try {
            let n = await t;
            if (!this.active || e !== this.pollSequence) return;
            let r = ge(n);
            if (r != null) {
              this.scope.set(se, r);
              let e = _e(
                this.options.configuredDuckedVolume,
                r,
                this.options.erleDbForConfiguredDuckingDepth,
              );
              this.options.triggerVolumeChange(e);
            }
          } catch {
          } finally {
            this.scheduleNextPoll(e);
          }
        }
        scheduleNextPoll(e) {
          this.active &&
            e === this.pollSequence &&
            (this.pollTimeoutId = window.setTimeout(() => {
              ((this.pollTimeoutId = null), this.pollErleStats());
            }, N));
        }
      }));
  }))();
}
function I(e) {
  if (typeof e == `number`) return Number.isFinite(e) ? e : NaN;
  if (typeof e != `string` || e.trim() === ``) return NaN;
  let t = Number(e);
  return Number.isFinite(t) ? t : NaN;
}
function L(e, t, n) {
  let r = I(e);
  return Number.isFinite(r) ? Math.max(0, Math.min(t, Math.trunc(r))) : n;
}
function ve(e) {
  let t = I(e);
  return Number.isFinite(t) ? Math.max(1, Math.min(60, Math.trunc(t))) : 8;
}
var R, z, B, ye, be, xe, Se, Ce, we, Te, V, Ee, De, H;
function U() {
  return (U = e(() => {
    (s(),
      v(),
      j(),
      F(),
      (R = `2433713709`),
      (z = `ducking_ducked_remote_volume_db`),
      (B = `ducking_duck_inactive_hold_ms`),
      (ye = `ducking_duck_minimum_duration_ms`),
      (be = `ducking_restoration_duration_ms`),
      (xe = `ducking_restoration_steps`),
      (Se = 300),
      (Ce = 750),
      (we = 1e3),
      (Te = 20),
      (V = 1e4),
      (Ee = 100),
      (De = class {
        isErleInformedDuckingEnabled(e) {
          return e.get(_);
        }
        setErleInformedDuckingEnabled(e, t) {
          e.set(_, t);
        }
        getErleDbForConfiguredDuckingDepth(e) {
          return e.get(oe);
        }
        setErleDbForConfiguredDuckingDepth(e, t) {
          e.set(oe, ve(t));
        }
        getStatsigDuckingDevicePolicy(e) {
          return le(e);
        }
        getDuckingDevicePolicyManualOverride(e) {}
        getDuckingDevicePolicy(e) {
          return (
            this.getDuckingDevicePolicyManualOverride(e) ??
            this.getStatsigDuckingDevicePolicy(e)
          );
        }
        getStatsigDuckingConfig(e) {
          let t = e.get(f, R);
          return {
            duckInactiveHoldMs: L(t?.get(B, void 0), V, Se),
            duckMinimumDurationMs: L(t?.get(ye, void 0), V, Ce),
            restorationDurationMs: L(t?.get(be, void 0), V, we),
            restorationSteps: L(t?.get(xe, void 0), Ee, Te),
            duckedRemoteVolumeDb: g(t?.get(z, void 0)),
            duckingDevicePolicy: this.getDuckingDevicePolicy(e),
          };
        }
      }),
      (H = new De()));
  }))();
}
function Oe() {
  if (typeof window > `u`) return;
  let e = window.AudioContext ?? Reflect.get(window, `webkitAudioContext`);
  return ke(e) ? e : void 0;
}
function ke(e) {
  return typeof e == `function`;
}
var Ae;
function je() {
  return (je = e(() => {
    Ae =
      `` +
      new URL(`vad-audio-frame-processor-b6bea101f49a.js`, import.meta.url)
        .href;
  }))();
}
function Me(e) {
  return (0, Ne.default)(e) && `then` in e && typeof e.then == `function`;
}
var Ne, W;
function G() {
  return (G = e(() => {
    ((Ne = t(a(), 1)),
      je(),
      (W = class {
        options;
        onActivityChange;
        onUnavailable;
        aboveSince = null;
        active = !1;
        audioContext = null;
        belowSince = null;
        detector = null;
        latestHandledSampleSequence = 0;
        node = null;
        sampleGeneration = 0;
        sampleSequence = 0;
        silentGain = null;
        source = null;
        track = null;
        handleTrackEnded = () => {
          this.stop();
        };
        constructor(e, t, n) {
          ((this.options = e),
            (this.onActivityChange = t),
            (this.onUnavailable = n));
        }
        attachTrack(e) {
          if (
            this.track === e ||
            (this.stop(), (this.track = e), e?.readyState !== `live`)
          )
            return;
          let t = Oe();
          t &&
            (e.addEventListener(`ended`, this.handleTrackEnded),
            this.start(e, t).catch(() => {}));
        }
        stop({ notify: e = !0 } = {}) {
          ((this.sampleGeneration += 1),
            this.track?.removeEventListener(`ended`, this.handleTrackEnded),
            this.source?.disconnect(),
            this.node?.disconnect(),
            this.node &&
              ((this.node.port.onmessage = null), this.node.port.close()),
            this.silentGain?.disconnect(),
            (this.source = null),
            (this.node = null),
            (this.silentGain = null),
            this.detector?.reset(),
            (this.aboveSince = null),
            (this.belowSince = null),
            (this.track = null),
            (this.latestHandledSampleSequence = 0),
            (this.sampleSequence = 0),
            (this.audioContext &&=
              (this.audioContext.close().catch(() => {}), null)),
            this.setActive(!1, e));
        }
        destroy() {
          (this.stop({ notify: !1 }),
            this.detector?.destroy(),
            (this.detector = null));
        }
        async start(e, t) {
          let n = this.sampleGeneration,
            r = null;
          try {
            let i = new t({ latencyHint: `interactive` });
            ((this.audioContext = i), i.resume?.().catch(() => {}));
            let a = this.detector ?? (r = await this.options.detectorFactory());
            if (n !== this.sampleGeneration) return;
            if (e.readyState !== `live`) {
              this.stop();
              return;
            }
            if (
              (await i.audioWorklet.addModule(Ae), n !== this.sampleGeneration)
            )
              return;
            if (e.readyState !== `live`) {
              this.stop();
              return;
            }
            ((this.detector = a),
              (r = null),
              (this.source = i.createMediaStreamSource(new MediaStream([e]))),
              (this.node = new AudioWorkletNode(
                i,
                `voice-vad-frame-processor`,
                {
                  numberOfInputs: 1,
                  numberOfOutputs: 1,
                  outputChannelCount: [1],
                  processorOptions: {
                    frameDurationMs: this.options.frameDurationMs,
                  },
                },
              )),
              (this.node.port.onmessage = (e) => {
                e.data.type === `frame` &&
                  e.data.payload?.samples instanceof Float32Array &&
                  typeof e.data.payload.sampleRate == `number` &&
                  this.sampleTrackFrame(
                    e.data.payload.samples,
                    e.data.payload.sampleRate,
                  );
              }),
              (this.silentGain = i.createGain()),
              (this.silentGain.gain.value = 0),
              this.source.connect(this.node),
              this.node.connect(this.silentGain),
              this.silentGain.connect(i.destination));
          } catch {
            (r?.destroy(),
              (r = null),
              n === this.sampleGeneration &&
                (this.stop({ notify: !1 }),
                this.detector?.destroy(),
                (this.detector = null),
                this.onUnavailable()));
          } finally {
            r?.destroy();
          }
        }
        sampleTrackFrame(e, t) {
          if (!this.trackIsAudible()) {
            ((this.aboveSince = null),
              (this.belowSince = null),
              this.setActive(!1));
            return;
          }
          let n = this.sampleGeneration,
            r = ++this.sampleSequence,
            i;
          try {
            i = this.detector?.isSpeech(e, t);
          } catch {
            this.handleDetectorUnavailable();
            return;
          }
          if (Me(i)) {
            i.then(
              (e) => {
                n !== this.sampleGeneration ||
                  r < this.latestHandledSampleSequence ||
                  !this.trackIsAudible() ||
                  ((this.latestHandledSampleSequence = r),
                  this.handleActiveSample(e));
              },
              () => {
                n === this.sampleGeneration && this.handleDetectorUnavailable();
              },
            );
            return;
          }
          ((this.latestHandledSampleSequence = r),
            this.handleActiveSample(i ?? null));
        }
        handleActiveSample(e) {
          if (e == null) return;
          let t = performance.now();
          if (e) {
            ((this.aboveSince = this.aboveSince ?? t),
              (this.belowSince = null),
              !this.active &&
                t - this.aboveSince >= this.options.attackMs &&
                this.setActive(!0));
            return;
          }
          ((this.belowSince = this.belowSince ?? t),
            (this.aboveSince = null),
            this.active &&
              t - this.belowSince >= this.options.releaseMs &&
              this.setActive(!1));
        }
        handleDetectorUnavailable() {
          (this.stop({ notify: !1 }),
            this.detector?.destroy(),
            (this.detector = null),
            this.onUnavailable());
        }
        setActive(e, t = !0) {
          this.active !== e &&
            ((this.active = e), t && this.onActivityChange(e));
        }
        trackIsAudible() {
          let e = this.track?.enabled ?? !0;
          return this.track?.readyState === `live` && e && !this.track.muted;
        }
      }));
  }))();
}
function Pe(e) {
  let t = g(e);
  return t <= -60 ? 0 : 10 ** (t / 20);
}
function K(e) {
  if (!(0, Y.default)(e) || !(`author` in e) || !(`content` in e)) return !1;
  let { author: t, content: n } = e;
  if (
    !(0, Y.default)(t) ||
    !(`role` in t) ||
    t.role !== `user` ||
    !(0, Y.default)(n) ||
    !(`content_type` in n) ||
    n.content_type !== `multimodal_text` ||
    !(`parts` in n) ||
    !Array.isArray(n.parts) ||
    n.parts.length !== 1
  )
    return !1;
  let [r] = n.parts;
  return (
    (0, Y.default)(r) &&
    `content_type` in r &&
    r.content_type === `audio_transcription` &&
    `direction` in r &&
    r.direction === `in`
  );
}
function Fe(e) {
  if (K(e)) return !0;
  if (!(0, Y.default)(e)) return !1;
  if (`message` in e && K(e.message)) return !0;
  if (!(`payload` in e) || !(0, Y.default)(e.payload)) return !1;
  let t = e.payload;
  return K(t) || (`message` in t && K(t.message));
}
function q(e) {
  return Number.isFinite(e) ? Math.min(Z, Math.max(0, e)) : X;
}
function Ie(e) {
  return e === `server_transcription` ? `asr` : `volume`;
}
function J({
  duckingDevicePolicy: e,
  manualDuckingControl: t,
  userActivitySource: n,
}) {
  if (t) return t;
  if (!e) return Ie(n);
  if (e === `everywhere`) return `volume`;
  if (e === `nowhere`) return `none`;
}
function Le({
  audioElement: e,
  audioOutputDeviceId: t,
  devices: n,
  duckingDevicePolicy: r,
  manualDuckingControl: i,
  microphoneTrack: a,
  userActivitySource: o,
}) {
  return (
    J({
      duckingDevicePolicy: r,
      manualDuckingControl: i,
      userActivitySource: o,
    }) ||
    (r
      ? he(r, {
          audioElement: e,
          audioOutputDeviceId: t,
          devices: n,
          microphoneTrack: a,
        })
        ? `volume`
        : `none`
      : Ie(o))
  );
}
function Re(e) {
  u.error(`Error applying delta`, { safe: {}, sensitive: { error: e } });
}
async function ze(e) {
  let { SileroVoiceActivityDetector: t } = await o(
    async () => {
      let { SileroVoiceActivityDetector: e } = await import(
        `./silero-vad-a0a5be0ef8bf.js`
      );
      return { SileroVoiceActivityDetector: e };
    },
    __vite__mapDeps([0, 1, 2, 3]),
    import.meta.url,
  );
  return new t(e);
}
var Y, X, Z, Be, Ve, He, Ue, We, Q, Ge, Ke;
function qe() {
  return (qe = e(() => {
    (l(),
      (Y = t(a(), 1)),
      c(),
      ce(),
      v(),
      p(),
      G(),
      j(),
      F(),
      n(),
      (X = Pe(-10)),
      (Z = 1),
      (Be = 500),
      (Ve = 0),
      (He = 0),
      (Ue = 0),
      (We = 0),
      (Q = `default`),
      (Ge = 10),
      (Ke = class {
        scope;
        audioElement = null;
        audioOutputDeviceId;
        appliedPlaybackVolume = Z;
        cachedMediaDevices = null;
        mediaDevicesPromise = null;
        chatMessageDeltaDecoder = new d(Re);
        currentDucked = !1;
        duckStartedAtMs = null;
        duckingControl = `none`;
        duckingControlEvaluationId = 0;
        duckingDevicePolicy;
        duckingStatusKey = null;
        duckInactiveHoldMs;
        duckMinimumDurationMs;
        duckedVolumeFromConfig;
        targetDuckedVolume;
        erleInformedDuckingVolumeController;
        manualDuckingControl;
        microphoneTrack = null;
        onDuckingChange;
        onUserSpeakingChange;
        restorationRampTimeoutIds = [];
        restorationDurationMs;
        restorationSteps;
        restorationTimeoutId = null;
        userActivitySource;
        userActivityActive = !1;
        userSpeaking = !1;
        microphoneMonitor = null;
        transcriptionInactivityTimeoutId = null;
        transcriptionInactivityMs;
        vadType;
        handleDeviceChange = () => {
          this.invalidateMediaDevices();
        };
        constructor(e, t = {}) {
          ((this.scope = e),
            this.scope.set(b, null),
            (this.duckingDevicePolicy = t.duckingDevicePolicy),
            (this.duckInactiveHoldMs = t.duckInactiveHoldMs ?? Ve),
            (this.duckMinimumDurationMs = t.duckMinimumDurationMs ?? He),
            (this.duckedVolumeFromConfig = q(t.duckedVolume ?? X)),
            (this.erleInformedDuckingVolumeController = t.erleStatsReportReader
              ? new P(e, {
                  configuredDuckedVolume: this.duckedVolumeFromConfig,
                  erleDbForConfiguredDuckingDepth:
                    t.erleDbForConfiguredDuckingDepth ?? 8,
                  getStatsReport: t.erleStatsReportReader,
                  triggerVolumeChange: (e) => {
                    ((this.targetDuckedVolume = q(e)),
                      this.currentDucked &&
                        this.shouldDuckForCurrentActivitySource() &&
                        this.setPlaybackVolume(this.targetDuckedVolume));
                  },
                })
              : void 0),
            (this.targetDuckedVolume = this.getInitialTargetDuckedVolume()),
            this.scope.set(y, {
              appliedPlaybackVolume: this.appliedPlaybackVolume,
              configuredDuckedVolume: this.duckedVolumeFromConfig,
              isErleInformedDuckingEnabled:
                this.erleInformedDuckingVolumeController != null,
            }),
            (this.onDuckingChange = t.onDuckingChange),
            (this.onUserSpeakingChange = t.onUserSpeakingChange),
            (this.restorationDurationMs = t.restorationDurationMs ?? Ue),
            (this.restorationSteps = t.restorationSteps ?? We),
            (this.transcriptionInactivityMs =
              t.transcriptionInactivityMs ?? Be),
            (this.userActivitySource = t.userActivitySource ?? `microphone`),
            (this.manualDuckingControl = t.manualDuckingControl),
            (this.vadType =
              this.userActivitySource === `microphone` ? `silero_v6` : void 0),
            (this.duckingControl =
              J({
                duckingDevicePolicy: this.duckingDevicePolicy,
                manualDuckingControl: this.manualDuckingControl,
                userActivitySource: this.userActivitySource,
              }) ?? `none`),
            this.userActivitySource === `microphone` &&
              (this.microphoneMonitor = new W(
                {
                  attackMs: t.userAttackMs ?? 0,
                  detectorFactory: () => ze(e),
                  frameDurationMs: Ge,
                  releaseMs: t.userReleaseMs ?? 0,
                },
                (e) => {
                  (this.setUserSpeaking(e),
                    (this.userActivityActive = e),
                    this.updateDucking());
                },
                () => {
                  (this.setUserSpeaking(!1),
                    (this.userActivityActive = !1),
                    this.restoreDucking(!1));
                },
              )),
            typeof navigator < `u` &&
              navigator.mediaDevices?.addEventListener?.(
                `devicechange`,
                this.handleDeviceChange,
              ),
            this.scheduleDuckingControlEvaluation());
        }
        attachAudioElement(e) {
          (this.audioElement !== e &&
            (this.restoreAttachedAudioElementVolume(), (this.audioElement = e)),
            this.applyVolumeForCurrentState(),
            this.scheduleDuckingControlEvaluation());
        }
        attachMicrophoneTrack(e) {
          (this.microphoneTrack !== e &&
            ((this.cachedMediaDevices = null),
            (this.mediaDevicesPromise = null)),
            (this.microphoneTrack = e),
            this.microphoneMonitor?.attachTrack(e),
            this.updateDucking(),
            this.scheduleDuckingControlEvaluation());
        }
        setAudioOutputDeviceId(e) {
          this.audioOutputDeviceId !== e &&
            ((this.audioOutputDeviceId = e),
            this.scheduleDuckingControlEvaluation());
        }
        handleServerVoiceMessage(e) {
          this.duckingControl === `asr` &&
            this.hasUserAudioTranscription(e) &&
            ((this.userActivityActive = !0),
            this.updateDucking(),
            this.resetTranscriptionInactivityTimeout());
        }
        reset() {
          let e = this.currentDucked;
          (this.microphoneMonitor?.stop({ notify: !1 }),
            (this.chatMessageDeltaDecoder = new d(Re)),
            this.clearTranscriptionInactivityTimeout(),
            this.clearRestorationDelay(),
            this.clearRestorationRamp(),
            this.setUserSpeaking(!1),
            (this.userActivityActive = !1),
            (this.currentDucked = !1),
            (this.duckStartedAtMs = null),
            this.erleInformedDuckingVolumeController?.stop(),
            (this.targetDuckedVolume = this.getInitialTargetDuckedVolume()),
            this.setPlaybackVolume(Z),
            e && this.onDuckingChange?.(!1));
        }
        dispose() {
          (this.reset(),
            typeof navigator < `u` &&
              navigator.mediaDevices?.removeEventListener?.(
                `devicechange`,
                this.handleDeviceChange,
              ),
            (this.duckingControlEvaluationId += 1),
            this.erleInformedDuckingVolumeController?.destroy(),
            this.microphoneMonitor?.destroy(),
            (this.audioElement = null),
            this.scope.set(b, null),
            this.scope.set(y, null));
        }
        applyDuckingControl(e) {
          let t = this.duckingControl;
          ((this.duckingControl = e),
            e !== `asr` && this.clearTranscriptionInactivityTimeout(),
            t !== e &&
              this.userActivitySource === `server_transcription` &&
              (this.userActivityActive = !1),
            this.updateDucking());
        }
        applyVolumeForCurrentState() {
          this.setPlaybackVolume(
            this.currentDucked
              ? this.targetDuckedVolume
              : this.appliedPlaybackVolume,
          );
        }
        async getMediaDevices() {
          if (this.cachedMediaDevices) return this.cachedMediaDevices;
          if (typeof navigator > `u`) return [];
          if (this.mediaDevicesPromise) return this.mediaDevicesPromise;
          let e = (
            navigator.mediaDevices?.enumerateDevices?.() ?? Promise.resolve([])
          )
            .then(
              (t) => (
                this.mediaDevicesPromise === e &&
                  ((this.cachedMediaDevices = t),
                  (this.mediaDevicesPromise = null)),
                t
              ),
            )
            .catch((t) => {
              throw (
                this.mediaDevicesPromise === e &&
                  (this.mediaDevicesPromise = null),
                t
              );
            });
          return ((this.mediaDevicesPromise = e), e);
        }
        clearRestorationDelay() {
          this.restorationTimeoutId != null &&
            (window.clearTimeout(this.restorationTimeoutId),
            (this.restorationTimeoutId = null));
        }
        clearRestorationRamp() {
          for (let e of this.restorationRampTimeoutIds) window.clearTimeout(e);
          this.restorationRampTimeoutIds = [];
        }
        clearTranscriptionInactivityTimeout() {
          this.transcriptionInactivityTimeoutId != null &&
            (window.clearTimeout(this.transcriptionInactivityTimeoutId),
            (this.transcriptionInactivityTimeoutId = null));
        }
        getPayload(e) {
          return `payload` in e && (0, Y.default)(e.payload) ? e.payload : null;
        }
        getInitialTargetDuckedVolume() {
          return this.erleInformedDuckingVolumeController == null
            ? this.duckedVolumeFromConfig
            : Z;
        }
        hasUserAudioTranscription(e) {
          let t = this.parseServerVoiceMessage(e);
          if (!t) return !1;
          if (Fe(t)) return !0;
          if (!(`type` in t)) return !1;
          if (t.type === ee.UserTranscriptionText) return !0;
          if (t.type !== ee.ChatMessageDelta) return !1;
          let n = this.getPayload(t);
          return !n || !(`delta` in n)
            ? !1
            : Fe(this.chatMessageDeltaDecoder.applyDelta(n.delta));
        }
        parseServerVoiceMessage(e) {
          try {
            let t = JSON.parse(e);
            return (0, Y.default)(t) ? t : null;
          } catch {
            return null;
          }
        }
        resetTranscriptionInactivityTimeout() {
          (this.clearTranscriptionInactivityTimeout(),
            (this.transcriptionInactivityTimeoutId = window.setTimeout(() => {
              ((this.userActivityActive = !1), this.updateDucking());
            }, this.transcriptionInactivityMs)));
        }
        invalidateMediaDevices() {
          ((this.cachedMediaDevices = null),
            (this.mediaDevicesPromise = null),
            this.scheduleDuckingControlEvaluation());
        }
        scheduleDuckingControlEvaluation() {
          let e = ++this.duckingControlEvaluationId,
            t = J({
              duckingDevicePolicy: this.duckingDevicePolicy,
              manualDuckingControl: this.manualDuckingControl,
              userActivitySource: this.userActivitySource,
            });
          if (t) {
            (this.applyDuckingControl(t), this.notifyDuckingStatus(t));
            return;
          }
          this.getMediaDevices()
            .then((e) => ({
              devices: e,
              duckingControl: Le({
                audioElement: this.audioElement,
                audioOutputDeviceId: this.audioOutputDeviceId,
                devices: e,
                duckingDevicePolicy: this.duckingDevicePolicy,
                manualDuckingControl: this.manualDuckingControl,
                microphoneTrack: this.microphoneTrack,
                userActivitySource: this.userActivitySource,
              }),
            }))
            .then(({ devices: t, duckingControl: n }) => {
              e === this.duckingControlEvaluationId &&
                (this.applyDuckingControl(n), this.notifyDuckingStatus(n, t));
            })
            .catch(() => {
              e === this.duckingControlEvaluationId &&
                (this.applyDuckingControl(`none`),
                this.notifyDuckingStatus(`none`));
            });
        }
        notifyDuckingStatus(e, t) {
          if (
            (!this.duckingDevicePolicy && !this.manualDuckingControl) ||
            this.microphoneTrack?.readyState !== `live`
          )
            return;
          let n = this.microphoneTrack.label || void 0,
            r = Reflect.get(this.audioElement ?? {}, `sinkId`),
            i =
              this.audioOutputDeviceId ??
              (typeof r == `string` ? r : void 0) ??
              Q,
            a = i === `` || i === Q ? Q : i,
            o =
              t?.find((e) => e.kind === `audiooutput` && e.deviceId === a)
                ?.label || void 0,
            s = [
              e,
              this.duckingDevicePolicy,
              this.manualDuckingControl,
              n,
              o,
              this.vadType,
            ].join(`|`);
          this.duckingStatusKey !== s &&
            ((this.duckingStatusKey = s),
            this.scope.set(b, {
              audioOutputLabel: o,
              duckingDevicePolicy: this.duckingDevicePolicy,
              isVolumeDuckingEnabled: e === `volume`,
              manualDuckingControl: this.manualDuckingControl,
              microphoneLabel: n,
              vadType: this.vadType,
            }));
        }
        restoreAttachedAudioElementVolume() {
          this.audioElement && (this.audioElement.volume = Z);
        }
        restoreDucking(e) {
          this.clearRestorationDelay();
          let t = this.appliedPlaybackVolume,
            n = this.currentDucked;
          if (
            ((this.currentDucked = !1),
            (this.duckStartedAtMs = null),
            this.erleInformedDuckingVolumeController?.stop(),
            (this.targetDuckedVolume = this.getInitialTargetDuckedVolume()),
            n && this.onDuckingChange?.(!1),
            e &&
              t < Z &&
              this.restorationSteps > 0 &&
              this.restorationDurationMs > 0)
          ) {
            this.clearRestorationRamp();
            let e = Math.max(
              1,
              this.restorationDurationMs / this.restorationSteps,
            );
            for (let n = 1; n <= this.restorationSteps; n++) {
              let r = window.setTimeout(() => {
                let e = n / this.restorationSteps,
                  r = t + (Z - t) * e;
                (this.setPlaybackVolume(n === this.restorationSteps ? Z : r),
                  n === this.restorationSteps &&
                    (this.restorationRampTimeoutIds = []));
              }, e * n);
              this.restorationRampTimeoutIds.push(r);
            }
            return;
          }
          (this.clearRestorationRamp(), this.setPlaybackVolume(Z));
        }
        setPlaybackVolume(e) {
          ((this.appliedPlaybackVolume = q(e)),
            this.scope.set(y, {
              appliedPlaybackVolume: this.appliedPlaybackVolume,
              configuredDuckedVolume: this.duckedVolumeFromConfig,
              isErleInformedDuckingEnabled:
                this.erleInformedDuckingVolumeController != null,
            }),
            this.audioElement &&
              (this.audioElement.volume = this.appliedPlaybackVolume));
        }
        setUserSpeaking(e) {
          this.userSpeaking !== e &&
            ((this.userSpeaking = e), this.onUserSpeakingChange?.(e));
        }
        updateDucking() {
          if (!this.shouldDuckForCurrentActivitySource()) {
            this.restoreDucking(!1);
            return;
          }
          if (this.userActivityActive) {
            (this.clearRestorationDelay(),
              this.clearRestorationRamp(),
              this.currentDucked ||
                ((this.currentDucked = !0),
                (this.duckStartedAtMs = performance.now()),
                this.onDuckingChange?.(!0)),
              this.erleInformedDuckingVolumeController?.start(),
              this.setPlaybackVolume(this.targetDuckedVolume));
            return;
          }
          if (!this.currentDucked || this.restorationTimeoutId != null) return;
          let e = performance.now(),
            t = (this.duckStartedAtMs ?? e) + this.duckMinimumDurationMs,
            n = e + this.duckInactiveHoldMs,
            r = Math.max(t, n) - e;
          if (r <= 0) {
            this.restoreDucking(!0);
            return;
          }
          this.restorationTimeoutId = window.setTimeout(() => {
            ((this.restorationTimeoutId = null),
              this.userActivityActive || this.restoreDucking(!0));
          }, r);
        }
        shouldDuckForCurrentActivitySource() {
          return (
            (this.userActivitySource === `microphone` &&
              this.duckingControl === `volume`) ||
            (this.userActivitySource === `server_transcription` &&
              this.duckingControl === `asr`)
          );
        }
      }));
  }))();
}
var Je, $, Ye, Xe;
function Ze() {
  return (Ze = e(() => {
    (G(),
      n(),
      (Je = 10),
      ($ = 20),
      (Ye = 800),
      (Xe = class {
        monitor;
        constructor(e, t, n) {
          this.monitor = new W(
            {
              attackMs: $,
              detectorFactory: async () => {
                let { SileroVoiceActivityDetector: t } = await o(
                  async () => {
                    let { SileroVoiceActivityDetector: e } = await import(
                      `./silero-vad-a0a5be0ef8bf.js`
                    );
                    return { SileroVoiceActivityDetector: e };
                  },
                  __vite__mapDeps([0, 1, 2, 3]),
                  import.meta.url,
                );
                return new t(e);
              },
              frameDurationMs: Je,
              releaseMs: Ye,
            },
            t,
            n,
          );
        }
        attachTrack(e) {
          this.monitor.attachTrack(e);
        }
        stop(e) {
          this.monitor.stop(e);
        }
        destroy() {
          this.monitor.destroy();
        }
      }));
  }))();
}
var Qe;
function $e() {
  return ($e = e(() => {
    (m(),
      (Qe = (e, t) => {
        let n = {
          id: e.id,
          source: t.source,
          name: t.name,
          userName: t.userName,
          media: e.kind === `audio` ? h.Audio : h.Video,
          origin: t.origin,
          track: e,
          get isMuted() {
            return !e.enabled || e.muted;
          },
          get isSystemMuted() {
            return e.muted;
          },
          setMuted: (r) => {
            ((e.enabled = !r), t.mutedCb?.(n.isMuted, n.isSystemMuted));
          },
          onEnded: (t) => {
            e.onended = t;
          },
          offEnded: (t) => {
            e.onended = null;
          },
        };
        return (
          (e.onmute = () => {
            t.mutedCb?.(n.isMuted, n.isSystemMuted);
          }),
          (e.onunmute = () => {
            t.mutedCb?.(n.isMuted, n.isSystemMuted);
          }),
          t.mutedCb?.(n.isMuted, n.isSystemMuted),
          n
        );
      }));
  }))();
}
var et;
function tt() {
  return (tt = e(() => {
    (i(),
      re(),
      (et = class e {
        static AUDIO_STREAM_HANDOFF_TTL_MS = 2e3;
        static states = new WeakMap();
        static getState(e) {
          let t = e.chain.get(r.id) ?? e.node,
            n = this.states.get(t);
          return (
            n ??
              ((n = {
                mediaDevicesPromises: [],
                cachedAudioStreamForHandoff: null,
              }),
              this.states.set(t, n)),
            n
          );
        }
        static getAudioDeviceId(e) {
          return (e.getAudioTracks?.() ?? [])[0]?.getSettings().deviceId;
        }
        static getExactAudioDeviceIdFromConstraints(e) {
          let t = e?.audio;
          if (t && t !== !0 && typeof t == `object`) {
            let e = t.deviceId;
            if (!e) return;
            if (typeof e == `string`) return e;
            if (Array.isArray(e)) return;
            if (typeof e == `object` && `exact` in e) {
              let t = e.exact;
              return typeof t == `string` || Array.isArray(t) ? t : void 0;
            }
          }
        }
        static stopAndClearCachedAudioStreamForHandoff(t) {
          let n = e.getState(t).cachedAudioStreamForHandoff;
          n &&
            (n.timeoutId && clearTimeout(n.timeoutId),
            n.stream.getTracks().forEach((e) => {
              e.readyState === `live` && e.stop();
            }),
            (e.getState(t).cachedAudioStreamForHandoff = null));
        }
        static cacheAudioStreamForHandoff(t, n) {
          e.stopAndClearCachedAudioStreamForHandoff(t);
          let r = e.getAudioDeviceId(n),
            i = setTimeout(() => {
              e.stopAndClearCachedAudioStreamForHandoff(t);
            }, e.AUDIO_STREAM_HANDOFF_TTL_MS);
          e.getState(t).cachedAudioStreamForHandoff = {
            stream: n,
            deviceId: r,
            timeoutId: i,
          };
        }
        static consumeCachedAudioStreamForHandoff(t, n) {
          let r = e.getState(t).cachedAudioStreamForHandoff;
          return !r ||
            (n &&
              (!r.deviceId ||
                (Array.isArray(n)
                  ? !n.includes(r.deviceId)
                  : r.deviceId !== n)))
            ? null
            : (r.timeoutId && clearTimeout(r.timeoutId),
              (e.getState(t).cachedAudioStreamForHandoff = null),
              r.stream);
        }
        static consumeUserMedia(t, ...n) {
          let r = n[0],
            i = !!r?.video;
          if (r?.audio && !i) {
            let n = e.getExactAudioDeviceIdFromConstraints(r),
              i = n
                ? e.consumeCachedAudioStreamForHandoff(t, n)
                : e.consumeCachedAudioStreamForHandoff(t);
            if (i)
              return (
                t.set(ne, !0),
                e.getState(t).mediaDevicesPromises.push(Promise.resolve(i)),
                Promise.resolve(i)
              );
          }
          return e.getUserMedia(t, n[0]);
        }
        static getUserMedia(t, n) {
          let r = navigator.mediaDevices.getUserMedia(n);
          return (e.getState(t).mediaDevicesPromises.push(r), r);
        }
        static getDisplayMedia(t, ...n) {
          let r = navigator.mediaDevices.getDisplayMedia(...n);
          return (e.getState(t).mediaDevicesPromises.push(r), r);
        }
        static closeAllStreams(t) {
          e.stopAndClearCachedAudioStreamForHandoff(t);
          let n = e.getState(t).mediaDevicesPromises.map((e) =>
            e.then(
              (e) => {
                e.getTracks().forEach((e) => {
                  e.readyState === `live` && e.stop();
                });
              },
              () => {},
            ),
          );
          return ((e.getState(t).mediaDevicesPromises = []), Promise.all(n));
        }
      }));
  }))();
}
function nt(e) {
  return H.getStatsigDuckingDevicePolicy(e) === `nowhere`
    ? {}
    : { echoCancellation: !0 };
}
function rt() {
  return (rt = e(() => {
    (v(), U());
  }))();
}
function it() {
  return at;
}
var at;
function ot() {
  return (ot = e(() => {
    (m(),
      U(),
      qe(),
      j(),
      F(),
      Ze(),
      $e(),
      tt(),
      rt(),
      (at = {
        DUCKING_DEVICE_POLICY_VALUES: S,
        DEFAULT_ERLE_DB_FOR_CONFIGURED_DUCKING_DEPTH: 8,
        ERLE_DB_FOR_CONFIGURED_DUCKING_DEPTH_STEP: 1,
        MIN_ERLE_DB_FOR_CONFIGURED_DUCKING_DEPTH: 1,
        MAX_ERLE_DB_FOR_CONFIGURED_DUCKING_DEPTH: 60,
        dspConfigManager: H,
        AssistantPlaybackDucker: Ke,
        getVoiceDuckingVolume: Pe,
        resolveAssistantPlaybackDuckingControl: Le,
        AssistantSpeakingMonitor: Xe,
        LocalMediaManager: et,
        AVMTrackMediaType: h,
        AVMTrackOriginType: ie,
        AVMTrackSourceType: ae,
        mediaStreamTrackToAVMTrack: Qe,
        getAudioContextConstructor: Oe,
        getSafeAudioDeviceId: te,
        getAudioConstraintsOverride$: nt,
      }));
  }))();
}
ot();
export { it as initializeVoiceDsp };
//# sourceMappingURL=voice-dsp-d05a892e8b1c.js.map
