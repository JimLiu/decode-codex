import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t({
  containerWidthPx: e,
  imageAspectRatios: t,
  minimumSlotCount: n = 0,
}) {
  let r = t.length,
    i = Math.max(r, n) === 1 ? t[0] : null,
    a = 0;
  e != null && (a = i == null ? Math.max((e - 24) / 4, 0) : e / i);
  let o = t.reduce((e, t) => e + t * a, 0) + Math.max(r - 1, 0) * 8;
  if (i != null || e == null || o <= e)
    return {
      heightPx: a,
      aspectRatio: `natural`,
      maxStartIndex: 0,
      overflowCount: 0,
      visibleCount: r,
    };
  let s = Math.min(r, 4),
    c = Math.max(r - s, 0);
  return {
    heightPx: a,
    aspectRatio: `square`,
    maxStartIndex: c,
    overflowCount: c,
    visibleCount: s,
  };
}
function n() {
  return (n = e(() => {}))();
}
export { n, t };
//# sourceMappingURL=generated-image-gallery-layout-500947a6d6c9.js.map
