import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  Bvt as n,
  GJt as r,
  Gjt as i,
  Gvt as a,
  KJt as o,
  QMt as s,
  Rdn as c,
  S0t as l,
  Tdn as u,
  Wjt as d,
  Zft as f,
  aAt as p,
  cft as m,
  f7t as h,
  j7t as g,
  lAt as _,
  lkt as v,
  mkt as y,
  oAt as b,
  sAt as x,
  udn as S,
  vYt as C,
} from "./app-shared-122c56612a72.js";
function w({ country: e, region: t, regionCode: n }) {
  let r = e?.trim().toUpperCase();
  if (!r) return !0;
  if (r === `CA`) {
    let e = t?.trim().toLowerCase(),
      r = n?.trim().toUpperCase();
    return (!e && !r) || r === `QC` || e === `quebec` || e === `québec`;
  }
  return E.has(r);
}
function T(e) {
  return D.has(e?.trim().toUpperCase() ?? ``);
}
var E, D;
function O() {
  return (O = e(() => {
    ((E = new Set(
      `AD AI AL AT AW AX BE BG BL BM BQ BV CH CO CW CY CZ DE DK EC EE ES FI FK FO FR GB GF GG GI GL GP GR GS HR HU IC IE IM IO IS IT JE KR KY LI LT LU LV MC MD ME MF MK MQ MS MT NC NL NO PF PL PM PN PT RE RO RS SE SH SI SJ SK SM SX TC TF TH VA VG VN WF YT`.split(
        ` `,
      ),
    )),
      (D = new Set([`BR`, `CA`, `ID`, `IN`, `JP`, `MX`, `SG`, `ZA`])));
  }))();
}
function k({
  location: e,
  personalizationEnabled: t,
  globalPrivacyControlEnabled: n,
}) {
  let r = A(n),
    i;
  return (
    t && (i = !r && R(`personalization`)),
    {
      analytics: !r && R(`analytics`),
      marketing: !r && R(`marketing`),
      personalization: i,
      isConsentRequired: r || w(e),
    }
  );
}
function A(e) {
  return (
    e &&
    typeof navigator < `u` &&
    Reflect.get(navigator, `globalPrivacyControl`) === !0
  );
}
function j(e, t) {
  return A(t) ? { analytics: !1, marketing: !1, personalization: !1 } : e;
}
function M(e, t) {
  P(
    { ...j(e, t.globalPrivacyControlEnabled), isConsentRequired: !1 },
    t.personalizationEnabled,
    !0,
  );
}
function N(e, t) {
  P(e, t, !1);
}
function P(e, t, n) {
  let r = z();
  for (let i of V) {
    if (i === `personalization` && !t) continue;
    let a = e[i];
    if (n && a == null) continue;
    let o;
    (a != null && (o = a ? `true` : `false`),
      r.domain != null &&
        window.location.hostname !== `chatgpt.com` &&
        x(B[i], void 0),
      (n || p(B[i]) !== o) && x(B[i], o, r));
  }
  let i = t
      ? [e.analytics, e.marketing, e.personalization]
      : [e.analytics, e.marketing],
    a;
  ((n || i.every((e) => e != null)) &&
    (a = i.every((e) => e === !0) ? `true` : `false`),
    r.domain != null &&
      window.location.hostname !== `chatgpt.com` &&
      x(`oai-allow-ne`, void 0),
    (n || p(`oai-allow-ne`) !== a) && x(`oai-allow-ne`, a, r));
}
function F() {
  x(`oai-logged-out-consent-chosen`, `true`, z());
}
function I() {
  return p(`oai-cbi`) === `true`;
}
function L() {
  x(`oai-cbi`, `true`, { maxAge: void 0 });
}
function R(e) {
  let t = p(B[e]);
  return t == null ? null : t === `true`;
}
function z() {
  let e = window.location.hostname;
  return {
    maxAge: H,
    sameSite: `lax`,
    domain:
      e === `chatgpt.com` || e.endsWith(`.chatgpt.com`)
        ? `.chatgpt.com`
        : void 0,
  };
}
var B, V, H;
function U() {
  return (U = e(() => {
    (b(),
      O(),
      (B = {
        analytics: `oai_consent_analytics`,
        marketing: `oai_consent_marketing`,
        personalization: `oai_consent_personalization`,
      }),
      (V = [`analytics`, `marketing`, `personalization`]),
      (H = 15552e3));
  }))();
}
var W, G;
function K() {
  return (K = e(() => {
    (h(),
      C(),
      S(),
      y(),
      U(),
      o(),
      s(),
      b(),
      _(),
      i(),
      a(),
      m(),
      (W = c({
        granular_consent: c({
          analytics: u().nullish(),
          marketing: u().nullish(),
          personalization: u().nullish(),
        }).nullish(),
        is_consent_required: u(),
      }).transform(({ granular_consent: e, is_consent_required: t }) => ({
        analytics: e?.analytics ?? null,
        isConsentRequired: t,
        marketing: e?.marketing ?? null,
        personalization: e?.personalization ?? null,
      }))),
      (G = g(r, ({ get: e }) => {
        let r = e(f),
          i = e(v),
          a = e(t, `3157804138`),
          o = e(t, `500337272`),
          s = r == null ? void 0 : { "ChatGPT-Account-ID": r, [l]: r };
        return {
          queryKey: [`chatgpt-user-granular-consent`, r, i, a, o],
          enabled: r != null && i != null,
          staleTime: d.ONE_MINUTE,
          queryFn: async ({ signal: e }) => {
            let t;
            try {
              t = W.parse(
                await n.safeGet(`/user_granular_consent`, {
                  signal: e,
                  additionalHeaders: s,
                }),
              );
            } catch (t) {
              throw (e.throwIfAborted(), t);
            }
            return t;
          },
        };
      })));
  }))();
}
export {
  L as a,
  A as c,
  M as d,
  O as f,
  N as i,
  F as l,
  K as n,
  U as o,
  T as p,
  j as r,
  I as s,
  G as t,
  k as u,
};
//# sourceMappingURL=chatgpt-user-granular-consent-59f8f0d85999.js.map
