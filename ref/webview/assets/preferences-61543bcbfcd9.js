import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DCt as t,
  OCt as n,
  aqt as r,
  rqt as i,
} from "./app-shared-122c56612a72.js";
function a(e, t, r) {
  return n(e, t, {
    coerceStoredValue: (e) =>
      e == null ? t : r?.coerceStoredValue == null ? e : r.coerceStoredValue(e),
  });
}
function o() {
  return (o = e(() => {
    t();
  }))();
}
function s(e) {
  return e === `none` || e === `asr` || e === `volume`;
}
function c(e) {
  return s(e) ? e : e === `server_transcription` ? `asr` : `volume`;
}
function l() {
  let e = i(`voiceDuckingControl`);
  return e === `server_transcription` || e === `microphone`
    ? c(e)
    : s(e)
      ? e
      : void 0;
}
function u(e) {
  return typeof e != `number` || !Number.isFinite(e)
    ? -10
    : Math.min(0, Math.max(-60, Math.round(e)));
}
function d() {
  let e = i(`voiceDuckingDecibels`);
  return e == null ? void 0 : u(e);
}
function f(e) {
  let t = typeof e == `string` && e.trim() !== `` ? Number(e) : e;
  return typeof t == `number` && Number.isFinite(t)
    ? Math.max(1, Math.min(60, Math.trunc(t)))
    : 8;
}
var p, m, h, g;
function _() {
  return (_ = e(() => {
    (r(),
      t(),
      o(),
      (p = n(`oai/apps/voiceLastUsed`, null)),
      n(`jump-to-shade`, null),
      (m = a(`oai/apps/voiceModelSlug`, ``)),
      a(`voiceDuckingControl`, `volume`),
      n(`voiceDuckingDecibels`, -10, { coerceStoredValue: u }),
      (h = a(`voiceErleInformedDuckingEnabled`, !0)),
      (g = n(`voiceErleConfiguredDuckingDepthDb`, 8, {
        coerceStoredValue: f,
      })));
  }))();
}
export { d as a, m as c, u as i, h as n, _ as o, l as r, p as s, g as t };
//# sourceMappingURL=preferences-61543bcbfcd9.js.map
