import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { jjt as t, kjt as n } from "./app-shared-122c56612a72.js";
import { Ixn as r } from "./app-initial-69cd8dbddec5.js";
import {
  Bn as i,
  Un as a,
  Vn as o,
  Wn as s,
} from "./app-primary-1a9a7a89414a.js";
import { t as c } from "./timing-signals-86861dc5de38.js";
function l(e, t) {
  let r = `dil-speech:${crypto.randomUUID()}`,
    i = d(t),
    c = !1,
    l = { status: `idle`, available: i.text.length > 0, error: null },
    f = new Set(),
    p = (e) => {
      (e.status !== l.status ||
        e.available !== l.available ||
        e.error !== l.error) &&
        ((l = e), f.forEach((e) => e()));
    },
    m = () => o(e, r);
  return {
    getSnapshot: () => l,
    subscribe: (e) => (f.add(e), () => f.delete(e)),
    play: () => {
      if (c || !l.available || l.status !== `idle`) return;
      let t = i;
      (u(t),
        p({ ...l, error: null }),
        s(e, {
          playbackId: r,
          synthesizeAudio: (e) =>
            a(
              {
                text: t.text,
                pronunciation_hint: t.pronunciationHint,
                pronunciation_language: t.language,
                speed: t.playbackSpeed,
                source: t.source,
                version: t.version,
              },
              { signal: e },
            ),
          onStatusChange: (e) => p({ ...l, status: e }),
          onError: (e, t) => {
            let r = {
              failureStage:
                e instanceof n && e.responseStatus != null ? `response` : t,
              httpStatus:
                e instanceof n ? (e.responseStatus ?? void 0) : void 0,
              errorCode: e instanceof n ? e.errorCode : void 0,
            };
            p({ ...l, error: r });
          },
        }));
    },
    stop: m,
    setSource: (e) => {
      if (c) return;
      let t = d(e),
        { source: n, ...r } = i,
        { source: a, ...o } = t;
      ((i = t),
        JSON.stringify(r) !== JSON.stringify(o) &&
          (m(),
          p({ status: `idle`, available: i.text.length > 0, error: null })));
    },
    dispose: () => {
      ((c = !0), m(), p({ ...l, available: !1 }), f.clear());
    },
  };
}
function u(e) {
  let t = e.source?.trim().toLowerCase(),
    n = `unknown`;
  t != null &&
    t.length <= 64 &&
    /^[a-z][a-z0-9_]*$/.test(t) &&
    (n = f.has(t) ? t : `other`);
  let r = e.version?.trim();
  return {
    source: n,
    ...(e.language ? { language: e.language } : {}),
    ...(r && /^[a-zA-Z0-9_.-]{1,64}$/.test(r) ? { version: r } : {}),
    ...(e.playbackSpeed == null ? {} : { playbackSpeed: e.playbackSpeed }),
  };
}
function d(e) {
  let t = e.language?.trim().toLowerCase().replaceAll(`_`, `-`);
  return {
    text: e.text.trim(),
    pronunciationHint: e.pronunciationHint?.trim() || void 0,
    language:
      t &&
      t !== `auto` &&
      t !== `unknown` &&
      t.length <= 63 &&
      /^[a-z]{1,8}(?:-[a-z0-9]{1,8}){0,7}$/.test(t)
        ? t
        : void 0,
    playbackSpeed:
      e.playbackSpeed != null &&
      Number.isFinite(e.playbackSpeed) &&
      e.playbackSpeed >= 0.25 &&
      e.playbackSpeed <= 4
        ? e.playbackSpeed
        : void 0,
    version: e.version || void 0,
    source: e.source,
  };
}
var f;
function p() {
  return (p = e(() => {
    (r(),
      c(),
      t(),
      i(),
      (f = new Set([
        `flashcards`,
        `pronunciation`,
        `language_learning`,
        `translation`,
        `translate_app`,
      ])));
  }))();
}
export { p as n, l as t };
//# sourceMappingURL=speech-synthesizer-d748dc17e27a.js.map
