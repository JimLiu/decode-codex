import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { eln as t } from "./app-shared-122c56612a72.js";
import { RBn as n, jHn as r, tUn as i } from "./app-initial-69cd8dbddec5.js";
import { d as a, l as o } from "./codex-diff-css-4ba7916df144.js";
function s({
  file: e,
  renderCustomHeader: t,
  renderHeaderPrefix: i,
  renderHeaderFilenameSuffix: a,
  renderHeaderMetadata: s,
  renderAnnotation: l,
  lineAnnotations: u,
  renderGutterUtility: d,
  getHoveredLine: f,
  getAnnotationSlotName: p = n,
}) {
  let m = t?.(e),
    h = i?.(e),
    g = a?.(e),
    _ = s?.(e);
  return (0, c.jsxs)(c.Fragment, {
    children: [
      m == null
        ? (0, c.jsxs)(c.Fragment, {
            children: [
              h != null &&
                (0, c.jsx)(`div`, { slot: `header-prefix`, children: h }),
              g != null &&
                (0, c.jsx)(`div`, {
                  slot: `header-filename-suffix`,
                  children: g,
                }),
              _ != null &&
                (0, c.jsx)(`div`, { slot: `header-metadata`, children: _ }),
            ],
          })
        : (0, c.jsx)(`div`, { slot: r, children: m }),
      l != null &&
        u?.map((e, t) => (0, c.jsx)(`div`, { slot: p(e), children: l(e) }, t)),
      d != null &&
        (0, c.jsx)(`div`, {
          slot: `gutter-utility-slot`,
          style: o,
          children: d(f),
        }),
    ],
  });
}
var c;
function l() {
  return (l = e(() => {
    (i(), a(), (c = t()));
  }))();
}
export { s as n, l as t };
//# sourceMappingURL=renderFileChildren-79cce54f7131.js.map
