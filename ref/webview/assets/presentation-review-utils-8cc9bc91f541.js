import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
function t(e) {
  return {
    left: e.left,
    top: e.top,
    width: e.width,
    height: e.height,
    rotation: e.rotation,
  };
}
function n(e) {
  return { x: e.x, y: e.y };
}
function r(e) {
  return { elementId: e.elementId, frame: t(e.frame) };
}
function i(e) {
  let t = e.selectedElementIds
    .map((t) => e.selectedSlideElementTargets.find((e) => e.id === t))
    .filter((e) => e != null);
  if (t.length === 0) return null;
  let n = t[0];
  if (!n) return null;
  let r = n.frame.left,
    i = n.frame.top,
    a = n.frame.left + n.frame.width,
    o = n.frame.top + n.frame.height;
  for (let e of t.slice(1))
    ((r = Math.min(r, e.frame.left)),
      (i = Math.min(i, e.frame.top)),
      (a = Math.max(a, e.frame.left + e.frame.width)),
      (o = Math.max(o, e.frame.top + e.frame.height)));
  return { left: r, top: i, width: a - r, height: o - i };
}
function a(e, t) {
  let n = { left: t.x, top: t.y, width: 0, height: 0 };
  if (e.kind === `slide`)
    return {
      type: `presentation-region`,
      slideId: e.slideId,
      slideIndex: e.slideIndex,
      slideLabel: e.slideLabel,
      frame: n,
      anchorPoint: t,
      containedElements: [],
    };
  let r = e.frame == null ? n : e.frame;
  return {
    type: `presentation-element-selection`,
    slideId: e.slideId,
    slideIndex: e.slideIndex,
    slideLabel: e.slideLabel,
    elementIds: [e.elementId],
    primaryElementId: e.elementId,
    primaryElementName: e.elementName,
    frame: r,
    anchorPoint: t,
  };
}
function o(e) {
  let r = e.snapshot.slideIds[e.snapshot.selectedSlideIdx];
  if (!r) return null;
  let a = [...(e.elementIds ?? e.snapshot.selectedElementIds)],
    o = e.primaryElementId ?? e.snapshot.primarySelectedElementId ?? null,
    s =
      e.frame ??
      i({
        selectedElementIds: a,
        selectedSlideElementTargets: e.snapshot.selectedSlideElementTargets,
      });
  if (!s || a.length === 0) return null;
  let c =
      o == null
        ? null
        : (e.snapshot.inspector.slideElements.find((e) => e.id === o) ?? null),
    l =
      c == null
        ? null
        : e.snapshot.inspector.slideElements
            .filter((e) => e.kind === c.kind)
            .findIndex((e) => e.id === c.id) + 1;
  return {
    type: `presentation-element-selection`,
    slideId: r,
    slideIndex: e.snapshot.selectedSlideIdx,
    slideLabel:
      e.snapshot.slideLabels[e.snapshot.selectedSlideIdx] ??
      `Slide ${e.snapshot.selectedSlideIdx + 1}`,
    elementIds: a,
    primaryElementId: o,
    primaryElementKind: c?.kind ?? null,
    primaryElementName: c?.name ?? null,
    primaryElementOrdinal: l != null && l > 0 ? l : null,
    frame: t(s),
    ...(e.anchorPoint == null
      ? {}
      : {
          anchorPoint: n(e.anchorPoint),
          primaryElementOffset:
            s == null
              ? null
              : { x: e.anchorPoint.x - s.left, y: e.anchorPoint.y - s.top },
        }),
  };
}
function s(e) {
  let i = e.snapshot.slideIds[e.snapshot.selectedSlideIdx];
  return i
    ? {
        type: `presentation-region`,
        slideId: i,
        slideIndex: e.snapshot.selectedSlideIdx,
        slideLabel:
          e.snapshot.slideLabels[e.snapshot.selectedSlideIdx] ??
          `Slide ${e.snapshot.selectedSlideIdx + 1}`,
        frame: t(e.frame),
        anchorPoint: n(e.anchorPoint),
        containedElements: (e.containedElements ?? []).map(r),
      }
    : null;
}
function c(e) {
  let n = e.snapshot.slideIds[e.snapshot.selectedSlideIdx];
  return n
    ? {
        type: `presentation-drawing-region`,
        slideId: n,
        slideIndex: e.snapshot.selectedSlideIdx,
        slideLabel:
          e.snapshot.slideLabels[e.snapshot.selectedSlideIdx] ??
          `Slide ${e.snapshot.selectedSlideIdx + 1}`,
        frame: t(e.frame),
        viewportBounds: {
          left: e.viewportBounds.left,
          top: e.viewportBounds.top,
          width: e.viewportBounds.width,
          height: e.viewportBounds.height,
        },
        containedElements: (e.containedElements ?? []).map(r),
      }
    : null;
}
function l(e) {
  return e.type === `presentation-region`
    ? e.frame.width === 0 && e.frame.height === 0
      ? `${e.slideLabel} · Point`
      : `${e.slideLabel} · Region`
    : e.elementIds.length === 1
      ? `${e.slideLabel} · ${e.primaryElementId ?? e.elementIds[0]}`
      : `${e.slideLabel} · ${e.elementIds.length} elements`;
}
function u(e) {
  return `${e.slideLabel} · Drawing`;
}
function d(e, n, r) {
  let i = f(e, r);
  return n
    ? {
        left: n.left + i.left * n.scale,
        top: n.top + i.top * n.scale,
        width: i.width * n.scale,
        height: i.height * n.scale,
      }
    : t(i);
}
function f(e, t) {
  if (e.type === `presentation-region` || !t) return e.frame;
  let n = e.elementIds.flatMap((e) => {
    let n = t.get(e);
    return n ? [n] : [];
  });
  return (
    i({ selectedElementIds: e.elementIds, selectedSlideElementTargets: n }) ??
    e.frame
  );
}
function p(e, t, n) {
  let r = e.anchorPoint;
  if (!r) return d(e, t, n);
  let i = f(e, n),
    a = r.x + i.left - e.frame.left,
    o = r.y + i.top - e.frame.top;
  return t
    ? {
        left: t.left + a * t.scale,
        top: t.top + o * t.scale,
        width: 0,
        height: 0,
      }
    : { left: a, top: o, width: 0, height: 0 };
}
function m() {
  return (m = e(() => {}))();
}
export {
  u as a,
  l as c,
  s as i,
  i as l,
  c as n,
  p as o,
  o as r,
  d as s,
  a as t,
  m as u,
};
//# sourceMappingURL=presentation-review-utils-8cc9bc91f541.js.map
