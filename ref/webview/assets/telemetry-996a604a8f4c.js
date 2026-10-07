import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  eln as t,
  jR as n,
  lA as r,
  sA as i,
} from "./app-shared-122c56612a72.js";
import {
  ALt as a,
  g$t as o,
  jLt as s,
  p$t as c,
} from "./app-initial-69cd8dbddec5.js";
import { n as l, t as u } from "./site-preview-d32d91decbe9.js";
function d(e) {
  if (e.kind === `site`)
    return {
      title: e.site.title,
      description: e.site.description ?? null,
      icon: (0, f.jsx)(u, {
        screenshotUrl: e.site.thumbnail_url ?? null,
        viewMode: `list`,
      }),
    };
  if (`localSkill` in e) {
    let t = c(e.localSkill);
    return {
      title: e.localSkill.interface?.displayName || e.localSkill.name,
      description: n(e.localSkill),
      icon: (0, f.jsx)(t, { className: `size-9` }),
    };
  }
  let t = e.pin.icon;
  return (
    t &&
      !t.startsWith(`data:`) &&
      (t = `data:${
        [
          [`PHN2Zy`, `image/svg+xml`],
          [`PD94bWw`, `image/svg+xml`],
          [`/9j/`, `image/jpeg`],
          [`R0lGOD`, `image/gif`],
          [`UklGR`, `image/webp`],
        ].find(([e]) => t?.startsWith(e))?.[1] ?? `image/png`
      };base64,${t}`),
    {
      title: e.pin.title,
      description: e.pin.description ?? null,
      icon: (0, f.jsx)(`span`, {
        className: `flex size-9 shrink-0 items-center justify-center`,
        children: t
          ? (0, f.jsx)(
              a,
              {
                alt: ``,
                src: t,
                className: `size-9`,
                fallback: (0, f.jsx)(p, { className: `size-9` }),
              },
              t,
            )
          : (0, f.jsx)(p, { className: `size-9` }),
      }),
    }
  );
}
var f, p;
function m() {
  return (m = e(() => {
    (s(), o(), l(), (f = t()), (p = c()));
  }))();
}
function h(e, t) {
  r(e).count(`default`, `profiles_v2.plugin_resolution_result`, { result: t });
}
function g(e, t) {
  r(e).count(`default`, `profiles_v2.showcase_save_result`, { result: t });
}
function _(e, t, n) {
  r(e).count(`default`, `profiles_v2.profile_load_result`, {
    result: t,
    view: n,
  });
}
function v(e, t) {
  r(e).count(`default`, `profiles_v2.skill_install_result`, { result: t });
}
function y(e, t) {
  r(e).count(`default`, `profiles_v2.photo_save_result`, { result: t });
}
function b(e, t) {
  r(e).count(`default`, `profiles_v2.photo_processing_result`, { result: t });
}
function x(e, t) {
  r(e).count(`default`, `profiles_v2.share_card_processing_result`, {
    result: t,
  });
}
function S() {
  return (S = e(() => {
    i();
  }))();
}
export {
  _ as a,
  v as c,
  h as i,
  d as l,
  b as n,
  x as o,
  y as r,
  g as s,
  S as t,
  m as u,
};
//# sourceMappingURL=telemetry-996a604a8f4c.js.map
