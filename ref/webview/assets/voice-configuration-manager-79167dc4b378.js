import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  APt as t,
  B7t as n,
  GJt as r,
  Hdn as i,
  KJt as a,
  Ldn as o,
  NPt as s,
  QMt as c,
  R7t as l,
  Rdn as u,
  Sdn as d,
  Tdn as f,
  W7t as p,
  X5t as m,
  Y5t as h,
  ZMt as ee,
  _B as te,
  _dn as ne,
  cft as re,
  f7t as g,
  lkt as _,
  mkt as v,
  oft as y,
  tNt as b,
  udn as ie,
  vB as x,
} from "./app-shared-122c56612a72.js";
import {
  BSn as S,
  Dpn as C,
  Ixn as w,
  Lxn as T,
  Opn as E,
  QSn as D,
  WSn as ae,
  bbt as oe,
  ybt as O,
} from "./app-initial-69cd8dbddec5.js";
import { Cs as se, Ts as ce } from "./app-primary-1a9a7a89414a.js";
import { n as le, t as k } from "./command-state-3569c152063f.js";
import { c as A, o as j } from "./preferences-61543bcbfcd9.js";
var M;
function N() {
  return (N = e(() => {
    (g(), a(), c(), (M = l(r, ({ get: e }) => !1)));
  }))();
}
var P, F, I;
function L() {
  return (L = e(() => {
    (g(),
      a(),
      (P = p(r, !1)),
      (F = p(r, !1)),
      (I = {
        setTomatoHint: (e, t) => e.set(P, t),
        getTomatoHint: (e) => e.get(P),
        setPotatoHint: (e, t) => e.set(F, t),
        getPotatoHint: (e) => e.get(F),
      }));
  }))();
}
function R(e) {
  return e === `wm`;
}
function z() {
  return (z = e(() => {}))();
}
function B(e) {
  let n = e.get(t)?.pathname;
  return n != null && m(`/scheduled`, n) != null;
}
function V(e) {
  let t = e.get(y).data?.voiceMode;
  return J.find((e) => e === t);
}
function H(e, t) {
  if (t == null || !D(t)) return !1;
  let n = e.get(C, t).data;
  return n != null && n.gizmo.gizmo_snorlax_type == null && !ae(n);
}
var U, W, G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    (g(),
      h(),
      ie(),
      v(),
      E(),
      S(),
      ce(),
      re(),
      s(),
      a(),
      te(),
      c(),
      N(),
      le(),
      j(),
      w(),
      L(),
      oe(),
      (U = `2688454279`),
      (W = `2438435464`),
      (G = `no_auth_bidi_enabled`),
      (K = `no_auth_bidi_composer_enabled`),
      (q = u({
        rollout_policy: ne([
          `unavailable`,
          `available_opt_in`,
          `available_default`,
        ])
          .optional()
          .catch(void 0),
        rollout_version: o()
          .optional()
          .catch(void 0),
        home_takeover_enabled: f()
          .optional()
          .catch(void 0),
        home_takeover_animation_enabled: f()
          .optional()
          .catch(void 0),
        voice_model_picker_available: f()
          .optional()
          .catch(void 0),
        incall_voice_model_picker_available: f()
          .optional()
          .catch(void 0),
        incall_banner_enabled: f()
          .optional()
          .catch(void 0),
        unavailable_upsell_policy: i()
          .optional()
          .catch(void 0),
        wingman_model_name: i()
          .optional()
          .catch(void 0),
        wingman_model_picker_default_display_name: i()
          .optional()
          .catch(void 0),
        wingman_model_picker_alternative_options: d(
          u({ display_name: i().optional(), slug: i() }),
        )
          .optional()
          .catch(void 0),
        projects_enabled: f()
          .optional()
          .catch(void 0),
      })),
      (J = [`wingman`, `advanced`, `standard`]),
      (Y = n(r, (e, { scope: t }) => t)),
      (X = class {
        readPolicyConfig(e) {
          let t = q.safeParse(e.get(x, U)?.value ?? {});
          return t.success ? t.data : {};
        }
        shouldShowWingmanComingSoon(e, t) {
          if (t !== `vp`) return !1;
          let n = this.readPolicyConfig(e);
          return (
            n.rollout_policy === `unavailable` &&
            n.unavailable_upsell_policy === `coming_soon`
          );
        }
        wingmanModelName(e) {
          return this.readPolicyConfig(e).wingman_model_name || `GPT Live 1`;
        }
        wingmanDisplayName(e, t) {
          let n = this.readPolicyConfig(e);
          return t == null || t.length === 0
            ? n.wingman_model_picker_default_display_name || `Live`
            : this.getWingmanAlternativeOptions(e).find(
                ({ slug: e }) => e === t,
              )?.display_name || t;
        }
        policyVersion(e) {
          let t = this.readPolicyConfig(e).rollout_version;
          return typeof t == `number` && Number.isInteger(t) && t >= 0
            ? t
            : void 0;
        }
        isInCallVoiceModelPickerAvailable(e) {
          return !!this.readPolicyConfig(e).incall_voice_model_picker_available;
        }
        normalizeFeatherTransportOnlyVoiceMode(e, t) {
          return I.getPotatoHint(e) && t === `standard` ? `advanced` : t;
        }
        legacyResolvedVoice$(e) {
          return (e.get(se).data?.disabled_tools?.includes(`advanced_voice`) ??
            !1)
            ? `standard`
            : `advanced`;
        }
        legacyResolvedVoice(e) {
          return this.legacyResolvedVoice$(e.get(Y, void 0));
        }
        policyResolvedVoice$(e, { disableNoAuthBidiExposureLog: t } = {}) {
          let n = this.readPolicyConfig(e),
            r = n.rollout_policy;
          if (e.get(_) == null) {
            let n = t ?? !0;
            return !this.isWingmanUnsupportedContext(e) &&
              r === `available_default` &&
              e.get(b)?.getLayer(W, { disableExposureLog: n }).get(G, !1)
              ? `wingman`
              : void 0;
          }
          if (e.get(M)) return `wingman`;
          let i = V(e),
            a = e.get(y).data?.voiceModePolicyVersion,
            o = n.rollout_version;
          return r === `unavailable`
            ? i === `wingman`
              ? `advanced`
              : this.normalizeFeatherTransportOnlyVoiceMode(e, i)
            : r === `available_opt_in`
              ? this.normalizeFeatherTransportOnlyVoiceMode(e, i)
              : r === `available_default`
                ? i === `standard` ||
                  (a != null && typeof o == `number` && a >= o)
                  ? this.normalizeFeatherTransportOnlyVoiceMode(e, i)
                  : `wingman`
                : this.normalizeFeatherTransportOnlyVoiceMode(
                    e,
                    i === `wingman` ? `advanced` : i,
                  );
        }
        policyResolvedVoice(e, t = {}) {
          return this.policyResolvedVoice$(e.get(Y, void 0), t);
        }
        isWmOptionAvailable(e) {
          if (e.get(M)) return !0;
          let t = this.readPolicyConfig(e).rollout_policy;
          return t === `available_opt_in` || t === `available_default`;
        }
        isNoAuthBidiEnabled(e, { disableNoAuthBidiExposureLog: t = !1 } = {}) {
          return (
            e.get(_) == null &&
            this.policyResolvedVoice(e, { disableNoAuthBidiExposureLog: t }) ===
              `wingman`
          );
        }
        exposeNoAuthBidiExperiment(e) {
          e.get(b)?.getLayer(W).get(G, !1);
        }
        isNoAuthBidiComposerEnabled(
          e,
          { disableNoAuthBidiExposureLog: t = !1 } = {},
        ) {
          return (
            this.isNoAuthBidiEnabled(e, { disableNoAuthBidiExposureLog: t }) &&
            !!e.get(b)?.getLayer(W, { disableExposureLog: t }).get(K, !1)
          );
        }
        getWingmanAlternativeOptions(e) {
          return (
            this.readPolicyConfig(e).wingman_model_picker_alternative_options ??
            []
          );
        }
        getBaseVoiceOptions(e) {
          return this.isWmOptionAvailable(e)
            ? J.map((e) => ({ modelSlug: ``, voiceModel: e }))
            : [
                { modelSlug: ``, voiceModel: `advanced` },
                { modelSlug: ``, voiceModel: `standard` },
              ];
        }
        getVoiceExtraOptions(e) {
          return this.isWmOptionAvailable(e)
            ? this.getWingmanAlternativeOptions(e).map(({ slug: e }) => ({
                modelSlug: e,
                voiceModel: `wingman`,
              }))
            : [];
        }
        getVoiceOptions(e) {
          return [
            ...this.getBaseVoiceOptions(e),
            ...this.getVoiceExtraOptions(e),
          ];
        }
        resolveVoiceOption$(e, t) {
          let n = e.get(A),
            r = this.getVoiceOptions(e);
          return (
            r.find((e) => e.voiceModel === t && e.modelSlug === n) ??
            r.find((e) => e.voiceModel === t && e.modelSlug.length === 0) ?? {
              modelSlug: ``,
              voiceModel: t,
            }
          );
        }
        setLocalModelSlug(e, t) {
          e.set(A, t);
        }
        tcLoggingEnabled(e) {
          return I.getTomatoHint(e);
        }
        voicePath(e, t, n) {
          let r = `/realtime`;
          return this.sessionType(e, n) === `wm`
            ? `${r}/wm`
            : `${r}/vp${t === `standard` ? `s` : ``}`;
        }
        isWingmanUnsupportedContext(e, t) {
          let n = t === void 0 ? O(e) : t;
          return (n != null && !this.isBidiProjectContextEnabled(e, n)) || B(e);
        }
        isBidiProjectContextEnabled(e, t) {
          return (
            (t === void 0 ? H(e, O(e)) : H(e, t)) &&
            this.readPolicyConfig(e).projects_enabled === !0
          );
        }
        sessionType(e, t) {
          return this.sessionType$(e.get(Y, void 0), t);
        }
        sessionType$(e, t) {
          if (this.isWingmanUnsupportedContext(e, t)) return `vp`;
          let n = ee(e, `2860872286`),
            r = I.getPotatoHint(e);
          if (n || r) return `wm`;
          let i = this.policyResolvedVoice$(e);
          return i === `standard` || i === `advanced`
            ? `vp`
            : i === `wingman`
              ? `wm`
              : `vp`;
        }
        isStandardVoiceSelected(e) {
          return this.isStandardVoiceSelected$(e.get(Y, void 0));
        }
        isStandardVoiceSelected$(e) {
          let t = this.policyResolvedVoice$(e);
          return t
            ? t === `standard`
            : this.normalizeFeatherTransportOnlyVoiceMode(
                e,
                this.legacyResolvedVoice$(e),
              ) === `standard`;
        }
        shouldDisableProjectMove(e) {
          return e.get(Y, void 0).get(T) && R(this.sessionType(e));
        }
        normalizeVoiceModeForUnsupportedContext(e, t, n = !1) {
          return (n || this.isWingmanUnsupportedContext(e)) && t === `wingman`
            ? `advanced`
            : t;
        }
        requestedVoiceMode(e, t, n) {
          let r,
            i = n != null && !this.isBidiProjectContextEnabled(e, n),
            a = this.policyResolvedVoice(e);
          return (
            a && (r = a),
            (r =
              r ??
              t ??
              (this.isStandardVoiceSelected(e) ? `standard` : `advanced`)),
            (r = this.normalizeFeatherTransportOnlyVoiceMode(e, r)),
            this.normalizeVoiceModeForUnsupportedContext(e, r, i)
          );
        }
        reportedVoiceMode(
          e,
          {
            voiceMode: t,
            sessionType: n = this.sessionType(e),
            reason: r,
            voiceBackend: i,
          },
        ) {
          return r === k.IgnoredMicrophonePrompt ||
            r === k.DeniedMicrophonePrompt
            ? `no-microphone`
            : J.find((e) => e === i) || (R(n) ? `wingman` : (t ?? `(unknown)`));
        }
        speakingListeningTrigger(e) {
          return this.sessionType(e) === `vp` ? `server` : `energy`;
        }
      }),
      (Z = l(r, ({ scope: e }) => {
        let t = Q.policyResolvedVoice$(e);
        return !Q.isWingmanUnsupportedContext(e) && t === `wingman`;
      })),
      (Q = new X()));
  }))();
}
export { R as a, z as i, Z as n, M as o, Q as r, N as s, $ as t };
//# sourceMappingURL=voice-configuration-manager-79167dc4b378.js.map
