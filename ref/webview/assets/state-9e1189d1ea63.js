import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  DCt as t,
  Hdn as n,
  OCt as r,
  Rdn as i,
  Sdn as a,
  udn as o,
} from "./app-shared-122c56612a72.js";
import {
  BE as s,
  HE as c,
  UE as l,
  VE as u,
  zE as d,
} from "./app-initial-69cd8dbddec5.js";
function f(e, t) {
  if (!URL.canParse(t)) return !1;
  let n = new URL(t),
    { domains: r, urls: i } = w.parse(e);
  return (
    r.some((e) => {
      let t = e.trim().toLowerCase();
      return n.hostname === t || n.hostname.endsWith(`.${t}`);
    }) ||
    i.some((e) => {
      let t = e.trim();
      return URL.canParse(t) && n.href.startsWith(new URL(t).href);
    })
  );
}
function p(e) {
  let {
      bannerDismissedAtMs: t,
      experimentAvailable: n,
      hasImported: r,
      hasSeenBanner: i,
      hasSeenModal: a,
      isPanelSettled: o,
      isVisible: s,
      modalDismissedAtMs: c,
      serviceAvailable: l,
    } = e,
    u = t ?? c;
  return (
    t != null && c != null && (u = Math.max(t, c)),
    {
      cooldownEndsAtMs: u == null ? null : u + C,
      presentation: m(e),
      shouldDiscoverProfiles:
        s &&
        o &&
        l &&
        r === !1 &&
        (i === !1 || c != null || (n && (a === !1 || t != null))),
    }
  );
}
function m({
  bannerAlreadyVisible: e,
  bannerDismissedAtMs: t,
  experimentEnabled: n,
  hasImported: r,
  hasLoadedBrowserPage: i,
  hasSeenBanner: a,
  hasSeenModal: o,
  isModalExperimentAssignment: s,
  isVisible: c,
  modalDismissedAtMs: l,
  nowMs: u,
  profiles: d,
  profilesQuerySucceeded: f,
  serviceAvailable: p,
}) {
  return r !== !1 ||
    a === void 0 ||
    o === void 0 ||
    t === void 0 ||
    l === void 0 ||
    !c ||
    !p ||
    !f ||
    d == null ||
    d.length === 0 ||
    (s && !i && !e)
    ? null
    : t != null && (l == null || t > l)
      ? n && !o && v(t, u)
        ? `modal`
        : null
      : l != null && (t == null || l > t)
        ? v(l, u)
          ? `banner`
          : null
        : n && !o && !e
          ? `modal`
          : !a && !o
            ? `banner`
            : null;
}
function h(e) {
  (e.set(T, !0), e.set(D, Date.now()));
}
function g(e) {
  (e.set(E, !0), e.set(O, Date.now()));
}
function _(e) {
  (e.set(T, !0), e.set(E, !0));
}
function v(e, t) {
  return t - e >= C;
}
var y, b, x, S, C, w, T, E, D, O;
function k() {
  return (k = e(() => {
    (o(),
      t(),
      l(),
      (y = `1161538056`),
      (b = `show_modal`),
      (x = `target_specific_urls`),
      (S = `178837158`),
      (C = 864e5),
      (w = i({ domains: a(n()).catch([]), urls: a(n()).catch([]) }).catch({
        domains: [],
        urls: [],
      })),
      (T = r(c, !1)),
      (E = r(u, !1)),
      (D = r(d, null)),
      (O = r(s, null)));
  }))();
}
export {
  S as a,
  O as c,
  p as d,
  T as f,
  f as h,
  x as i,
  h as l,
  k as m,
  y as n,
  _ as o,
  E as p,
  b as r,
  D as s,
  C as t,
  g as u,
};
//# sourceMappingURL=state-9e1189d1ea63.js.map
