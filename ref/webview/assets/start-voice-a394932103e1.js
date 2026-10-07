import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  GJt as n,
  Hpt as r,
  KJt as i,
  NPt as a,
  Upt as o,
  W7t as s,
  f7t as c,
} from "./app-shared-122c56612a72.js";
import {
  Axn as l,
  B_ as u,
  Exn as d,
  H_ as f,
  Ixn as p,
  Lxn as m,
  U_ as h,
  Vxn as g,
  Wxn as _,
  rSn as v,
} from "./app-initial-69cd8dbddec5.js";
import { a_ as y, o_ as b } from "./app-primary-1a9a7a89414a.js";
import { i as x, n as S } from "./command-state-3569c152063f.js";
async function C(e, n, r, i, a) {
  if (a.aborted || e.get(T) || w(e) || !i()) return !1;
  e.set(T, !0);
  let s = e.get(t);
  try {
    let t = await h(e, n, d.Unknown, a);
    if (t == null) return !1;
    let c = e.get(g),
      l = () =>
        b(
          e,
          { sessionId: c, navigation: s, signal: a },
          () =>
            e.get(u) === t &&
            e.get(t.canShowVoiceModeAction$, n) &&
            !w(e) &&
            i(),
        ),
      f = !1;
    try {
      if (!l()) return !1;
      let i = await t.getVoiceNuxMode(e);
      if (i == null || !l()) return !1;
      o(n) && v(e, n);
      let a = {
        conversationId: n,
        conversation_id: void 0,
        voice_mode: `wingman`,
        eventSource: r.eventSource,
        voice_landing: r.voiceLanding,
        requested_default_model: r.requestedDefaultModel,
      };
      return i === `wingman`
        ? ((f = await t.startVoiceWithIntroduction(e, a, l)), f)
        : ((f = !0), t.dispatchVoiceCommand(e, { type: `START`, args: a }), !0);
    } finally {
      !f && e.get(g) === c && t.clearSessionCreate(e, { resetTimings: !0 });
    }
  } finally {
    e.set(T, !1);
  }
}
function w(e) {
  return (
    e.get(m) ||
    e
      .get(x)
      .some(({ command: e }) => e.type === `START` || e.type === `RESTART`)
  );
}
var T;
function E() {
  return (E = e(() => {
    (c(), a(), f(), i(), y(), S(), p(), l(), r(), _(), (T = s(n, !1)));
  }))();
}
E();
export { C as startVoiceFromStarterPrompt };
//# sourceMappingURL=start-voice-a394932103e1.js.map
