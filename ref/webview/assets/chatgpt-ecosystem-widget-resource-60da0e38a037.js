import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Ayt as n,
  Lun as r,
  P7t as i,
  Uyt as a,
  a9t as o,
  f7t as s,
  o9t as c,
} from "./app-shared-122c56612a72.js";
import {
  Lpt as l,
  Npt as u,
  _nt as d,
  bnt as f,
} from "./app-initial-69cd8dbddec5.js";
import { n as p, r as m } from "./resource-27ea7383abad.js";
import { r as h } from "./inline-height-de22080375ee.js";
import {
  n as g,
  t as _,
} from "./chatgpt-ecosystem-widget-queries-b7ce1c1f6c4c.js";
function v(e) {
  return e != null && `widget` in e;
}
function y(e) {
  let { csp: t, height_hint: n, html: r, prefers_border: i } = e.widget,
    a = e.resource ?? {
      contents: [
        {
          _meta: {
            "openai/ui": {
              availableDisplayModes: e.widget.available_display_modes ?? void 0,
              preferredDisplayMode: e.widget.preferred_display_mode ?? void 0,
            },
            "openai/widgetCSP":
              t == null
                ? void 0
                : {
                    base_uri_domains: t.base_uri_domains ?? [],
                    connect_domains: t.connect_domains ?? [],
                    frame_domains: t.frame_domains ?? [],
                    resource_domains: t.resource_domains ?? [],
                  },
            "openai/widgetHeightHint": n ?? void 0,
            "openai/widgetMinFrameHeight": b(e),
            "openai/widgetDomain": e.widget.domain ?? void 0,
            "openai/widgetPrefersBorder": i ?? !1,
          },
          mimeType: `text/html+skybridge`,
          text: r,
          uri: e.request.template,
        },
      ],
    },
    o = p(a);
  if (o?.kind !== `html`)
    throw Error(`The app returned an unsupported widget resource.`);
  return {
    ...o,
    resourceKey: e.resourceKey,
    resourceQuery: e.resourceQuery,
    widget: e.widget,
    appIcon: {
      alt: e.widget.name ?? void 0,
      logoUrl: e.widget.logo_url,
      logoDarkUrl: e.widget.logo_url_dark,
    },
    fitWidth: !1,
    widthHint: e.widget.width_hint ?? void 0,
  };
}
function b(e) {
  let t = e.widget.height_hint;
  return e.mcpAppHostAdapter.pluginSuggestions != null ||
    (e.widget.is_verified_first_party === !0 && t != null && t > 0 && t < 200)
    ? 0
    : void 0;
}
function x() {
  return (x = e(() => {
    (h(), m());
  }))();
}
var S, C, w;
function T() {
  return (T = e(() => {
    (c(),
      (S = t(r(), 1)),
      s(),
      u(),
      d(),
      a(),
      g(),
      x(),
      (C = i(n, ({ mcpAppId: e, resourceKey: t }, { get: n }) => {
        let r = n(f, e),
          i = r?.sessionId == null ? null : r.content,
          a = i?.resource;
        return t != null && i != null && v(a) && a.resourceKey === t
          ? a.widget
          : null;
      })),
      (w = i(
        n,
        (e, { get: t }) => {
          let n = t(_, e),
            r = n.data == null ? t(f, e.mcpAppId) : null,
            i = r?.content,
            a = i?.resource,
            s =
              r?.sessionId != null &&
              i != null &&
              v(a) &&
              a.resourceKey != null &&
              a.resourceQuery != null &&
              o([a.resourceQuery]) === o([e]) &&
              t(l, i.resourceIdentity) === `current`
                ? {
                    widget: a.widget,
                    resourceKey: a.resourceKey,
                    resourceIdentity: i.resourceIdentity,
                  }
                : void 0,
            c = n.data ?? s;
          return {
            ...n,
            data: c == null ? void 0 : { ...c, resourceQuery: e },
          };
        },
        { autoDispose: !0, isEqual: S.default },
      )));
  }))();
}
export { y as a, b as i, w as n, x as o, T as r, v as s, C as t };
//# sourceMappingURL=chatgpt-ecosystem-widget-resource-60da0e38a037.js.map
