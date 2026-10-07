import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  b as t,
  f as n,
  h as r,
  p as i,
} from "./address-utils-9482ac1b51ec.js";
import { n as a, r as o } from "./merged-range-index-40f5524b9dda.js";
import {
  $b as s,
  Xb as c,
  _x as l,
  ex as u,
  ux as d,
} from "./app-primary-1a9a7a89414a.js";
import {
  h as f,
  l as p,
  o as m,
  r as h,
  t as g,
  v as _,
} from "./draw-drawing-selection-6b6e3e463823.js";
import {
  a as v,
  i as y,
  l as b,
  o as ee,
  u as te,
} from "./freeze-panes-22e6cbb61979.js";
import { l as ne, u as re } from "./artifact-comments-header-48e5c859fc4a.js";
function x(e) {
  let t = [0];
  for (let n of e) t.push((t[t.length - 1] ?? 0) + n);
  return t;
}
function S() {
  return (S = e(() => {}))();
}
function ie(e, t) {
  return {
    r1: Math.min(e.row, t.row),
    c1: Math.min(e.col, t.col),
    r2: Math.max(e.row, t.row),
    c2: Math.max(e.col, t.col),
  };
}
function ae(e) {
  return C({ ...e, sizePx: 6 });
}
function C(e) {
  let t = Math.min(
      Math.max(e.selectionRect.c1, e.selectionRect.c2),
      e.colWidths.length - 1,
    ),
    n = Math.min(
      Math.max(e.selectionRect.r1, e.selectionRect.r2),
      e.rowHeights.length - 1,
    );
  if (t < 0 || n < 0) return null;
  let r = x(e.colWidths),
    i = x(e.rowHeights),
    a = b({
      camera: e.camera,
      worldX: 40 + (r[t + 1] ?? 0),
      worldY: 20 + (i[n + 1] ?? 0),
      freezePanes: e.freezePanes,
      columnWidths: e.colWidths,
      rowHeights: e.rowHeights,
    }),
    o = Math.max(e.camera.k, 2 ** -52),
    s = e.sizePx / o;
  return { left: a.x - s / 2, top: a.y - s / 2, width: s, height: s };
}
function oe(e) {
  let t = C({
      selectionRect: e.selectionRect,
      colWidths: e.colWidths,
      rowHeights: e.rowHeights,
      camera: e.camera,
      freezePanes: e.freezePanes,
      sizePx: 12,
    }),
    n = Math.max(e.camera.k, 2 ** -52);
  return !!(
    t &&
    e.screenX >= t.left * n &&
    e.screenX <= (t.left + t.width) * n &&
    e.screenY >= t.top * n &&
    e.screenY <= (t.top + t.height) * n
  );
}
function w() {
  return (w = e(() => {
    (y(), S(), r());
  }))();
}
function T(e) {
  let { ctx: t } = e,
    { x: n, y: r, width: i, height: a } = e.rect,
    o = Math.max(e.coordinateScale ?? 1, 2 ** -52),
    s = Math.max(0, Math.min(2 / o, i / 2, a / 2));
  ((t.strokeStyle = e.accentStroke),
    (t.lineWidth = 2 / o),
    t.beginPath(),
    t.moveTo(n + s, r),
    t.arcTo(n + i, r, n + i, r + a, s),
    t.arcTo(n + i, r + a, n, r + a, s),
    t.arcTo(n, r + a, n, r, s),
    t.arcTo(n, r, n + i, r, s),
    t.closePath(),
    t.stroke());
}
function E() {
  return (E = e(() => {}))();
}
function D(e) {
  let t = [0];
  for (let n = 0; n < e.length; n += 1) t[n + 1] = (t[n] ?? 0) + (e[n] ?? 0);
  return t;
}
function O(e) {
  let t = Math.max(0, Math.min(e.c1, e.c2)),
    n = Math.min(e.viewColWidths.length - 1, Math.max(e.c1, e.c2)),
    r = Math.max(0, Math.min(e.r1, e.r2)),
    i = Math.min(e.rowHeights.length - 1, Math.max(e.r1, e.r2));
  return t > n || r > i ? null : { cStart: t, cEnd: n, rStart: r, rEnd: i };
}
function se(e) {
  let r = [];
  for (let i of e?.mergedCells ?? []) {
    let e = n(i.startAddress),
      a = t(i.startAddress),
      o = n(i.endAddress),
      s = t(i.endAddress);
    r.push({
      rowMin: Math.min(a, s),
      colMin: Math.min(e, o),
      rowMax: Math.max(a, s),
      colMax: Math.max(e, o),
    });
  }
  return r;
}
function k(e, t, n, r, i, a) {
  let o = Math.max(0, Math.min(a, r / 2, i / 2));
  (e.beginPath(),
    e.moveTo(t + o, n),
    e.arcTo(t + r, n, t + r, n + i, o),
    e.arcTo(t + r, n + i, t, n + i, o),
    e.arcTo(t, n + i, t, n, o),
    e.arcTo(t, n, t + r, n, o),
    e.closePath());
}
function ce(e) {
  let { ctx: t, camera: n } = e,
    r = Math.max(n.k, 2 ** -52),
    i = -n.x / r,
    a = -n.y / r,
    { width: o, height: s, dpr: c } = e.viewportMetrics;
  if (o <= 0 || s <= 0 || c <= 0) return null;
  (t.setTransform(c, 0, 0, c, 0, 0), t.clearRect(0, 0, o, s));
  let l = o / r - 40,
    u = s / r - 20,
    d = l > 0 && u > 0;
  return {
    ctx: t,
    camera: n,
    freezePanes: e.freezePanes,
    viewColWidths: e.viewColWidths,
    rowHeights: e.rowHeights,
    zoom: r,
    scrollLeft: i,
    scrollTop: a,
    viewportW: o,
    viewportH: s,
    gridBodyWidth: l,
    gridBodyHeight: u,
    hasGridBody: d,
    applyGridBodyClip: (e) =>
      d ? (e.beginPath(), e.rect(40, 20, l, u), e.clip(), !0) : !1,
    intersectsGridBody: (e, t, n, r) =>
      d &&
      n > 0 &&
      r > 0 &&
      e + n > 40 &&
      e < 40 + l &&
      t + r > 20 &&
      t < 20 + u,
  };
}
function A(e) {
  let { r1: t, c1: n, r2: r, c2: i } = e.resolveMergedRect(e.selectionRect),
    a = e.resolveMergedRect({
      r1: e.activeCell.row,
      c1: e.activeCell.col,
      r2: e.activeCell.row,
      c2: e.activeCell.col,
    }),
    o = b({
      camera: e.camera,
      worldX: 40 + (e.colOffsets[n] ?? 0),
      worldY: 20 + (e.rowOffsets[t] ?? 0),
      freezePanes: e.freezePanes,
      columnWidths: e.viewColWidths,
      rowHeights: e.rowHeights,
    }),
    s = b({
      camera: e.camera,
      worldX: 40 + (e.colOffsets[a.c1] ?? 0),
      worldY: 20 + (e.rowOffsets[a.r1] ?? 0),
      freezePanes: e.freezePanes,
      columnWidths: e.viewColWidths,
      rowHeights: e.rowHeights,
    });
  return {
    r1: t,
    c1: n,
    r2: r,
    c2: i,
    x: o.x,
    y: o.y,
    w: (e.colOffsets[i + 1] ?? 0) - (e.colOffsets[n] ?? 0),
    h: (e.rowOffsets[r + 1] ?? 0) - (e.rowOffsets[t] ?? 0),
    ax: s.x,
    ay: s.y,
    aw: (e.colOffsets[a.c2 + 1] ?? 0) - (e.colOffsets[a.c1] ?? 0),
    ah: (e.rowOffsets[a.r2 + 1] ?? 0) - (e.rowOffsets[a.r1] ?? 0),
  };
}
function j(e) {
  let t = D(e.viewColWidths),
    n = D(e.rowHeights),
    r = se(e.sheet),
    i = (e) => {
      let t = a({ rowMin: e.r1, rowMax: e.r2, colMin: e.c1, colMax: e.c2 }, r);
      return { r1: t.rowMin, r2: t.rowMax, c1: t.colMin, c2: t.colMax };
    },
    o = {
      r1: Math.min(e.selectionRect.r1, e.selectionRect.r2),
      c1: Math.min(e.selectionRect.c1, e.selectionRect.c2),
      r2: Math.max(e.selectionRect.r1, e.selectionRect.r2),
      c2: Math.max(e.selectionRect.c1, e.selectionRect.c2),
    },
    s =
      e.activeCell == null
        ? { row: o.r1, col: o.c1 }
        : {
            row: Math.max(o.r1, Math.min(e.activeCell.row, o.r2)),
            col: Math.max(o.c1, Math.min(e.activeCell.col, o.c2)),
          },
    c = o,
    l = s;
  e.selectionStart &&
    e.selectionEnd &&
    ((c = {
      r1: Math.min(e.selectionStart.row, e.selectionEnd.row),
      r2: Math.max(e.selectionStart.row, e.selectionEnd.row),
      c1: Math.min(e.selectionStart.col, e.selectionEnd.col),
      c2: Math.max(e.selectionStart.col, e.selectionEnd.col),
    }),
    (l = e.activeCell ?? e.selectionStart));
  let u = A({
    camera: e.camera,
    colOffsets: t,
    freezePanes: e.freezePanes,
    resolveMergedRect: i,
    rowOffsets: n,
    rowHeights: e.rowHeights,
    selectionRect: c,
    activeCell: l,
    viewColWidths: e.viewColWidths,
  });
  return {
    colOffsets: t,
    rowOffsets: n,
    resolveMergedRect: i,
    selectionRect: u,
    clampedRect:
      u &&
      O({
        c1: u.c1,
        c2: u.c2,
        r1: u.r1,
        r2: u.r2,
        viewColWidths: e.viewColWidths,
        rowHeights: e.rowHeights,
      }),
  };
}
function M(e) {
  let { clampedRect: t, selectionRect: n } = j(e);
  if (!n || !t) return null;
  let r = Math.max(e.camera.k, 2 ** -52);
  return { left: n.x * r, top: n.y * r, width: n.w * r, height: n.h * r };
}
function le(e) {
  if (!e.frame.hasGridBody || !e.selectionRect) return;
  let { ctx: t, zoom: n } = e.frame,
    { ax: r, ah: i, aw: a, ay: o, h: s, w: c, x: l, y: u } = e.selectionRect;
  if (
    (t.save(),
    t.scale(n, n),
    e.frame.applyGridBodyClip(t),
    (t.fillStyle = e.accentFill),
    !e.excludeActiveCell)
  ) {
    (t.fillRect(l, u, c, s), t.restore());
    return;
  }
  let d = l + c,
    f = u + s,
    p = r + a,
    m = o + i;
  (o > u && t.fillRect(l, u, c, o - u),
    m < f && t.fillRect(l, m, c, f - m),
    r > l && t.fillRect(l, o, r - l, i),
    p < d && t.fillRect(p, o, d - p, i),
    t.restore());
}
function ue(e) {
  let t = O({
    c1: Number.isFinite(e.range.c1) ? e.range.c1 : 0,
    c2: Number.isFinite(e.range.c2) ? e.range.c2 : e.viewColWidths.length - 1,
    r1: Number.isFinite(e.range.r1) ? e.range.r1 : 0,
    r2: Number.isFinite(e.range.r2) ? e.range.r2 : e.rowHeights.length - 1,
    viewColWidths: e.viewColWidths,
    rowHeights: e.rowHeights,
  });
  return t
    ? {
        x: 40 + (e.colOffsets[t.cStart] ?? 0),
        y: 20 + (e.rowOffsets[t.rStart] ?? 0),
        w: (e.colOffsets[t.cEnd + 1] ?? 0) - (e.colOffsets[t.cStart] ?? 0),
        h: (e.rowOffsets[t.rEnd + 1] ?? 0) - (e.rowOffsets[t.rStart] ?? 0),
      }
    : null;
}
function de(e) {
  if (!e.rangeHighlights?.length || !e.frame.hasGridBody) return;
  let { ctx: t, zoom: n } = e.frame;
  (t.save(), t.scale(n, n), e.frame.applyGridBodyClip(t));
  for (let r of e.rangeHighlights) {
    let i = ue({
      colOffsets: e.colOffsets,
      rowOffsets: e.rowOffsets,
      viewColWidths: e.viewColWidths,
      rowHeights: e.rowHeights,
      range: r,
    });
    if (!i) continue;
    let a = v({
      camera: e.frame.camera,
      worldX: i.x,
      worldY: i.y,
      width: i.w,
      height: i.h,
      freezePanes: e.frame.freezePanes,
      columnWidths: e.viewColWidths,
      rowHeights: e.rowHeights,
    });
    for (let i of a) {
      if (!e.frame.intersectsGridBody(i.x, i.y, i.width, i.height)) continue;
      let a = r.fillAlpha ?? 0.12;
      ((t.fillStyle = me(r.color, a)),
        t.fillRect(i.x, i.y, i.width, i.height),
        r.showBorder !== !1 &&
          (t.save(),
          r.dashed && t.setLineDash([6 / n, 4 / n]),
          (t.strokeStyle = r.color),
          (t.lineWidth = (r.borderWidthPx ?? 2) / n),
          k(t, i.x, i.y, i.width, i.height, (r.borderRadiusPx ?? 2) / n),
          t.stroke(),
          t.restore()));
    }
  }
  t.restore();
}
function N(e, t, n, r, i, a, o) {
  if (o) {
    ne(e, {
      point: { x: n + 2 / a, y: r + 2 / a },
      label: t,
      color: i,
      scale: a,
      style: o,
    });
    return;
  }
  let s = 10 / a,
    c = 4 / a,
    l = 2 / a,
    u = 4 / a;
  (e.save(),
    (e.font = `${s}px system-ui, -apple-system, BlinkMacSystemFont, sans-serif`),
    (e.textBaseline = `top`),
    (e.textAlign = `left`));
  let d = e.measureText(t).width + c * 2,
    f = s + l * 2,
    p = n + 2 / a,
    m = r + 2 / a;
  ((e.fillStyle = i),
    k(e, p, m, d, f, u),
    e.fill(),
    (e.fillStyle = `#ffffff`),
    e.fillText(t, p + c, m + l),
    e.restore());
}
function P(e) {
  if (
    e.awarenessSelections.length === 0 ||
    e.viewColWidths.length === 0 ||
    e.rowHeights.length === 0
  )
    return;
  let { ctx: t, scrollLeft: n, scrollTop: r, zoom: i } = e.frame;
  if ((t.save(), t.scale(i, i), e.frame.applyGridBodyClip(t)))
    for (let a of e.awarenessSelections) {
      if (a.selectedElementIds.length > 0) continue;
      let o = e.resolveMergedRect(a.rect),
        s = O({
          c1: o.c1,
          c2: o.c2,
          r1: o.r1,
          r2: o.r2,
          viewColWidths: e.viewColWidths,
          rowHeights: e.rowHeights,
        });
      if (!s) continue;
      let { cStart: c, cEnd: l, rStart: u, rEnd: d } = s,
        f = 40 + (e.colOffsets[c] ?? 0) - n,
        p = 20 + (e.rowOffsets[u] ?? 0) - r,
        m = (e.colOffsets[l + 1] ?? 0) - (e.colOffsets[c] ?? 0),
        h = (e.rowOffsets[d + 1] ?? 0) - (e.rowOffsets[u] ?? 0);
      if (!e.frame.intersectsGridBody(f, p, m, h)) continue;
      ((t.strokeStyle = a.stroke),
        (t.lineWidth = 2 / i),
        t.setLineDash([]),
        t.strokeRect(f, p, m, h));
      let g = a.status ?? a.label;
      g && N(t, g, f, p, a.stroke, i, e.presenceLabelStyle);
    }
  t.restore();
}
function F(e) {
  if (e.awarenessDrawingSelections.length === 0 || !e.frame.hasGridBody) return;
  let { ctx: t, zoom: n } = e.frame;
  if ((t.save(), t.scale(n, n), e.frame.applyGridBodyClip(t)))
    for (let r of e.awarenessDrawingSelections) {
      let i = r.rotation ?? 0,
        a = Math.abs(i) < 0.001,
        o = (
          a
            ? [
                { x: r.logicalBounds.x, y: r.logicalBounds.y },
                {
                  x: r.logicalBounds.x + r.logicalBounds.width,
                  y: r.logicalBounds.y,
                },
                {
                  x: r.logicalBounds.x + r.logicalBounds.width,
                  y: r.logicalBounds.y + r.logicalBounds.height,
                },
                {
                  x: r.logicalBounds.x,
                  y: r.logicalBounds.y + r.logicalBounds.height,
                },
              ]
            : (() => {
                let e = m({
                  left: r.logicalBounds.x,
                  top: r.logicalBounds.y,
                  width: r.logicalBounds.width,
                  height: r.logicalBounds.height,
                  rotation: i,
                });
                return [e.nw, e.ne, e.se, e.sw];
              })()
        ).map((t) =>
          b({
            camera: e.frame.camera,
            worldX: t.x,
            worldY: t.y,
            freezePanes: e.frame.freezePanes,
            columnWidths: e.frame.viewColWidths,
            rowHeights: e.frame.rowHeights,
          }),
        );
      if (
        ((t.strokeStyle = r.stroke),
        (t.lineWidth = s / n),
        t.setLineDash([]),
        a)
      ) {
        let n = v({
          camera: e.frame.camera,
          worldX: r.logicalBounds.x,
          worldY: r.logicalBounds.y,
          width: r.logicalBounds.width,
          height: r.logicalBounds.height,
          freezePanes: e.frame.freezePanes,
          columnWidths: e.frame.viewColWidths,
          rowHeights: e.frame.rowHeights,
        });
        for (let e of n) t.strokeRect(e.x, e.y, e.width, e.height);
      } else {
        (t.beginPath(), t.moveTo(o[0].x, o[0].y));
        for (let e = 1; e < o.length; e += 1) t.lineTo(o[e].x, o[e].y);
        (t.closePath(), t.stroke());
      }
      let c = r.label ?? r.status;
      c &&
        N(
          t,
          c,
          Math.min(...o.map((e) => e.x)),
          Math.max(...o.map((e) => e.y)) + 4 / n,
          r.stroke,
          n,
          e.presenceLabelStyle,
        );
    }
  t.restore();
}
function I(e) {
  if (!e.frame.hasGridBody || !e.selectionRect) return;
  let { ctx: t, zoom: n } = e.frame;
  (t.save(),
    t.scale(n, n),
    e.frame.applyGridBodyClip(t) &&
      T({
        ctx: t,
        rect: {
          x: e.selectionRect.x,
          y: e.selectionRect.y,
          width: e.selectionRect.w,
          height: e.selectionRect.h,
        },
        accentStroke: e.accentStroke,
        coordinateScale: n,
      }),
    t.restore());
}
function L(e) {
  if (
    !e.frame.hasGridBody ||
    !e.fillPreviewRect ||
    !e.selectionRect ||
    (e.fillPreviewRect.r1 === e.selectionRect.r1 &&
      e.fillPreviewRect.c1 === e.selectionRect.c1 &&
      e.fillPreviewRect.r2 === e.selectionRect.r2 &&
      e.fillPreviewRect.c2 === e.selectionRect.c2)
  )
    return;
  let { ctx: t, zoom: n } = e.frame;
  (t.save(),
    t.scale(n, n),
    e.frame.applyGridBodyClip(t) &&
      T({
        ctx: t,
        rect: {
          x: e.fillPreviewRect.x,
          y: e.fillPreviewRect.y,
          width: e.fillPreviewRect.w,
          height: e.fillPreviewRect.h,
        },
        accentStroke: e.accentStroke,
        coordinateScale: n,
      }),
    t.restore());
}
function R(e) {
  if (!e.frame.hasGridBody) return;
  let t = ae({
    selectionRect: e.selectionRect,
    colWidths: e.frame.viewColWidths,
    rowHeights: e.frame.rowHeights,
    camera: e.frame.camera,
    freezePanes: e.frame.freezePanes,
  });
  if (!t || !e.frame.intersectsGridBody(t.left, t.top, t.width, t.height))
    return;
  let { ctx: n, zoom: r } = e.frame,
    i = 2 / r,
    a = 1 / r,
    o = t.left,
    s = t.top,
    c = t.width,
    l = t.height;
  (n.save(),
    n.scale(r, r),
    e.frame.applyGridBodyClip(n) &&
      ((n.fillStyle = e.accentStroke),
      k(n, o, s, c, l, i),
      n.fill(),
      (n.strokeStyle = `#ffffff`),
      (n.lineWidth = a),
      k(
        n,
        o + a / 2,
        s + a / 2,
        Math.max(0, c - a),
        Math.max(0, l - a),
        Math.max(0, i - a / 2),
      ),
      n.stroke()),
    n.restore());
}
function z(e) {
  if (!e.drawingSelection || !e.frame.hasGridBody) return;
  let { ctx: t, zoom: n } = e.frame,
    { halfVisibleSize: r, visibleSize: i } = f(n),
    a = !e.drawingSelection.lineEndpoints || e.showResizeHandles === !1,
    o = e.drawingSelection.rotation ?? 0,
    s = Math.abs(o) < 0.001,
    l = s
      ? [
          { x: e.drawingSelection.x, y: e.drawingSelection.y },
          {
            x: e.drawingSelection.x + e.drawingSelection.width,
            y: e.drawingSelection.y,
          },
          {
            x: e.drawingSelection.x + e.drawingSelection.width,
            y: e.drawingSelection.y + e.drawingSelection.height,
          },
          {
            x: e.drawingSelection.x,
            y: e.drawingSelection.y + e.drawingSelection.height,
          },
        ]
      : (() => {
          let t = m({
            left: e.drawingSelection.x,
            top: e.drawingSelection.y,
            width: e.drawingSelection.width,
            height: e.drawingSelection.height,
            rotation: o,
          });
          return [t.nw, t.ne, t.se, t.sw];
        })(),
    u = l.map((t) =>
      b({
        camera: e.frame.camera,
        worldX: t.x,
        worldY: t.y,
        freezePanes: e.frame.freezePanes,
        columnWidths: e.frame.viewColWidths,
        rowHeights: e.frame.rowHeights,
      }),
    );
  if ((t.save(), t.scale(n, n), e.frame.applyGridBodyClip(t))) {
    if (
      ((t.strokeStyle = e.accentStroke),
      (t.lineWidth = 1.25 / n),
      t.setLineDash([]),
      e.drawingSelection.lineEndpoints && e.showResizeHandles !== !1)
    ) {
      for (let r of Object.values(e.drawingSelection.lineEndpoints)) {
        let i = b({
          camera: e.frame.camera,
          worldX: r.x,
          worldY: r.y,
          freezePanes: e.frame.freezePanes,
          columnWidths: e.frame.viewColWidths,
          rowHeights: e.frame.rowHeights,
        });
        g(t, i, { zoom: n, strokeStyle: e.accentStroke });
      }
      t.restore();
      return;
    }
    if (s && a) {
      let n = v({
        camera: e.frame.camera,
        worldX: e.drawingSelection.x,
        worldY: e.drawingSelection.y,
        width: e.drawingSelection.width,
        height: e.drawingSelection.height,
        freezePanes: e.frame.freezePanes,
        columnWidths: e.frame.viewColWidths,
        rowHeights: e.frame.rowHeights,
      });
      for (let r of n)
        e.frame.intersectsGridBody(r.x, r.y, r.width, r.height) &&
          t.strokeRect(r.x, r.y, r.width, r.height);
    } else if (u.length === 4 && a) {
      (t.beginPath(), t.moveTo(u[0].x, u[0].y));
      for (let e = 1; e < u.length; e += 1) t.lineTo(u[e].x, u[e].y);
      (t.closePath(), t.stroke());
    }
    if (e.showResizeHandles !== !1) {
      t.fillStyle = c;
      let a = l;
      for (let o of a) {
        let a = v({
          camera: e.frame.camera,
          worldX: o.x - r,
          worldY: o.y - r,
          width: i,
          height: i,
          freezePanes: e.frame.freezePanes,
          columnWidths: e.frame.viewColWidths,
          rowHeights: e.frame.rowHeights,
        });
        for (let r of a)
          e.frame.intersectsGridBody(r.x, r.y, r.width, r.height) &&
            (t.beginPath(),
            t.roundRect(r.x, r.y, r.width, r.height, 2 / n),
            t.fill(),
            t.stroke());
      }
    }
  }
  t.restore();
}
function B(e) {
  if (!e.resizeGuide) return;
  let { ctx: t, viewportH: n, viewportW: r, zoom: i } = e.frame;
  if (
    (t.save(),
    t.scale(i, i),
    (t.strokeStyle = e.accentStroke),
    (t.lineWidth = 1 / i),
    t.setLineDash([4 / i, 3 / i]),
    e.resizeGuide.type === `col`)
  ) {
    let r = b({
      camera: e.frame.camera,
      worldX: e.resizeGuide.pos,
      worldY: 20,
      freezePanes: e.frame.freezePanes,
      columnWidths: e.frame.viewColWidths,
      rowHeights: e.frame.rowHeights,
    }).x;
    (t.beginPath(), t.moveTo(r, 0), t.lineTo(r, n / i), t.stroke());
  } else {
    let n = b({
      camera: e.frame.camera,
      worldX: 40,
      worldY: e.resizeGuide.pos,
      freezePanes: e.frame.freezePanes,
      columnWidths: e.frame.viewColWidths,
      rowHeights: e.frame.rowHeights,
    }).y;
    (t.beginPath(), t.moveTo(0, n), t.lineTo(r / i, n), t.stroke());
  }
  t.restore();
}
function V(e) {
  if (!e.selectionRect) return;
  let { ctx: t, viewportH: n, viewportW: r, zoom: i } = e.frame;
  (t.save(), t.scale(i, i), (t.fillStyle = e.accentFill));
  let a = r / i - 40;
  if (a > 0) {
    (t.save(), t.beginPath(), t.rect(40, 0, a, 20), t.clip());
    for (let n = e.selectionRect.c1; n <= e.selectionRect.c2; n += 1) {
      let r = e.viewColWidths[n] ?? 0,
        a = v({
          camera: e.frame.camera,
          worldX: 40 + (e.colOffsets[n] ?? 0),
          worldY: 0,
          width: r,
          height: 20,
          freezePanes: e.frame.freezePanes,
          columnWidths: e.viewColWidths,
          rowHeights: e.rowHeights,
        });
      for (let n of a)
        (t.fillRect(n.x, n.y, n.width, n.height),
          (t.strokeStyle = e.accentStroke),
          (t.lineWidth = 2.5 / i),
          t.beginPath(),
          t.moveTo(n.x, 20),
          t.lineTo(n.x + n.width, 20),
          t.stroke());
    }
    t.restore();
  }
  let o = n / i - 20;
  if (o > 0) {
    (t.save(), t.beginPath(), t.rect(0, 20, 40, o), t.clip());
    for (let n = e.selectionRect.r1; n <= e.selectionRect.r2; n += 1) {
      let r = e.rowHeights[n] ?? 0,
        a = v({
          camera: e.frame.camera,
          worldX: 0,
          worldY: 20 + (e.rowOffsets[n] ?? 0),
          width: 40,
          height: r,
          freezePanes: e.frame.freezePanes,
          columnWidths: e.viewColWidths,
          rowHeights: e.rowHeights,
        });
      for (let n of a)
        (t.fillRect(n.x, n.y, n.width, n.height),
          (t.strokeStyle = e.accentStroke),
          (t.lineWidth = 2.5 / i),
          t.beginPath(),
          t.moveTo(40, n.y),
          t.lineTo(40, n.y + n.height),
          t.stroke());
    }
    t.restore();
  }
  t.restore();
}
function H(e) {
  if (e.drawingOcclusionRects.length === 0 || !e.frame.hasGridBody) return;
  let { ctx: t, zoom: n } = e.frame,
    r = 1 / Math.max(n, 2 ** -52);
  if ((t.save(), t.scale(n, n), e.frame.applyGridBodyClip(t)))
    for (let n of e.drawingOcclusionRects)
      e.frame.intersectsGridBody(n.x, n.y, n.width, n.height) &&
        t.clearRect(n.x - r, n.y - r, n.width + r * 2, n.height + r * 2);
  t.restore();
}
function fe(e) {
  let {
      colOffsets: t,
      rowOffsets: n,
      resolveMergedRect: r,
      selectionRect: i,
      clampedRect: a,
    } = j({
      camera: e.frame.camera,
      activeCell: e.activeCell,
      selectionRect: e.selectionRect,
      selectionStart: e.selectionStart,
      selectionEnd: e.selectionEnd,
      viewColWidths: e.viewColWidths,
      rowHeights: e.rowHeights,
      freezePanes: e.freezePanes,
      sheet: e.sheet,
    }),
    o = e.fillPreviewRect
      ? A({
          camera: e.frame.camera,
          colOffsets: t,
          freezePanes: e.freezePanes,
          resolveMergedRect: r,
          rowOffsets: n,
          rowHeights: e.rowHeights,
          activeCell: {
            row: Math.min(e.fillPreviewRect.r1, e.fillPreviewRect.r2),
            col: Math.min(e.fillPreviewRect.c1, e.fillPreviewRect.c2),
          },
          selectionRect: {
            r1: Math.min(e.fillPreviewRect.r1, e.fillPreviewRect.r2),
            c1: Math.min(e.fillPreviewRect.c1, e.fillPreviewRect.c2),
            r2: Math.max(e.fillPreviewRect.r1, e.fillPreviewRect.r2),
            c2: Math.max(e.fillPreviewRect.c1, e.fillPreviewRect.c2),
          },
          viewColWidths: e.viewColWidths,
        })
      : null,
    s = e.suppressCellSelection
      ? e.rangeHighlights?.filter((e) => e.visibleWhenCellSelectionSuppressed)
      : e.rangeHighlights;
  de({
    frame: e.frame,
    colOffsets: t,
    rowOffsets: n,
    viewColWidths: e.viewColWidths,
    rowHeights: e.rowHeights,
    rangeHighlights: s,
  });
  let c = e.activeRangeIndex ?? 0,
    l = e.activeCell ?? { row: e.selectionRect.r1, col: e.selectionRect.c1 },
    u = (e.selectionRanges ?? [e.selectionRect]).map((o, s) =>
      s === c
        ? a && i
        : A({
            camera: e.frame.camera,
            colOffsets: t,
            freezePanes: e.freezePanes,
            resolveMergedRect: r,
            rowOffsets: n,
            rowHeights: e.rowHeights,
            selectionRect: o,
            activeCell: l,
            viewColWidths: e.viewColWidths,
          }),
    );
  for (let [r, a] of u.entries()) {
    if (e.suppressCellSelection || !a) continue;
    let s = r === c;
    (le({
      accentFill: e.accentFill,
      frame: e.frame,
      selectionRect: a,
      excludeActiveCell:
        s || (l.row >= a.r1 && l.row <= a.r2 && l.col >= a.c1 && l.col <= a.c2),
    }),
      e.suppressCellSelectionOutline ||
        (I({ accentStroke: e.accentStroke, frame: e.frame, selectionRect: a }),
        s &&
          (L({
            accentStroke: e.accentStroke,
            fillPreviewRect: o,
            frame: e.frame,
            selectionRect: i,
          }),
          e.showFillHandle &&
            R({
              accentStroke: e.accentStroke,
              frame: e.frame,
              selectionRect: i,
            }))),
      V({
        accentFill: e.accentFill,
        accentStroke: e.accentStroke,
        frame: e.frame,
        rowHeights: e.rowHeights,
        rowOffsets: n,
        selectionRect: a,
        viewColWidths: e.viewColWidths,
        colOffsets: t,
      }));
  }
  (P({
    presenceLabelStyle: e.presenceLabelStyle,
    awarenessSelections: e.awarenessSelections ?? [],
    frame: e.frame,
    resolveMergedRect: r,
    rowHeights: e.rowHeights,
    rowOffsets: n,
    viewColWidths: e.viewColWidths,
    colOffsets: t,
  }),
    H({ frame: e.frame, drawingOcclusionRects: e.drawingOcclusionRects ?? [] }),
    F({
      presenceLabelStyle: e.presenceLabelStyle,
      awarenessDrawingSelections: e.awarenessDrawingSelections ?? [],
      frame: e.frame,
    }),
    z({
      accentStroke: e.accentStroke,
      drawingSelection: e.drawingSelection ?? null,
      frame: e.frame,
      showResizeHandles: e.showDrawingHandles,
    }),
    z({
      accentStroke: e.accentStroke,
      drawingSelection: e.chartElementSelection ?? null,
      frame: e.frame,
      showResizeHandles: !1,
    }),
    B({
      accentStroke: e.accentStroke,
      frame: e.frame,
      resizeGuide: e.resizeGuide,
    }));
}
function pe(e) {
  if (!e.overlayCanvas) return;
  let t = e.overlayCanvas.getContext(`2d`);
  if (!t) return;
  let { width: n, height: r, dpr: i } = e.viewportMetrics;
  (n <= 0 || r <= 0 || i <= 0) && e.syncViewportCanvases();
  let a = ce({
    camera: e.camera,
    freezePanes: e.freezePanes,
    ctx: t,
    viewportMetrics: e.viewportMetrics,
    viewColWidths: e.viewColWidths,
    rowHeights: e.rowHeights,
  });
  a &&
    fe({
      presenceLabelStyle: e.presenceLabelStyle,
      frame: a,
      activeCell: e.activeCell,
      selectionRect: e.selectionRect,
      selectionRanges: e.selectionRanges,
      activeRangeIndex: e.activeRangeIndex,
      selectionStart: e.selectionStart,
      selectionEnd: e.selectionEnd,
      awarenessSelections: e.awarenessSelections,
      awarenessDrawingSelections: e.awarenessDrawingSelections,
      rangeHighlights: e.rangeHighlights,
      drawingSelection: e.drawingSelection,
      chartElementSelection: e.chartElementSelection,
      drawingOcclusionRects: e.drawingOcclusionRects,
      viewColWidths: e.viewColWidths,
      rowHeights: e.rowHeights,
      freezePanes: e.freezePanes,
      accentFill: e.accentFill,
      accentStroke: e.accentStroke,
      sheet: e.sheet,
      resizeGuide: e.resizeGuide,
      fillPreviewRect: e.fillPreviewRect,
      showFillHandle: e.showFillHandle,
      showDrawingHandles: e.showDrawingHandles,
      suppressCellSelection: e.suppressCellSelection,
      suppressCellSelectionOutline: e.suppressCellSelectionOutline,
    });
}
function me(e, t) {
  let n = e.trim();
  if (n.startsWith(`rgba(`)) {
    let e = n
      .slice(5, -1)
      .split(`,`)
      .map((e) => e.trim())
      .filter(Boolean);
    if (e.length >= 3) return `rgba(${e[0]}, ${e[1]}, ${e[2]}, ${t})`;
  }
  if (e.startsWith(`#`)) {
    let n = e.slice(1),
      r =
        n.length === 3
          ? n
              .split(``)
              .map((e) => `${e}${e}`)
              .join(``)
          : n;
    if (r.length === 6)
      return `rgba(${Number.parseInt(r.slice(0, 2), 16)}, ${Number.parseInt(r.slice(2, 4), 16)}, ${Number.parseInt(r.slice(4, 6), 16)}, ${t})`;
  }
  return e.startsWith(`rgb(`)
    ? e.replace(`rgb(`, `rgba(`).replace(`)`, `, ${t})`)
    : e;
}
function U() {
  return (U = e(() => {
    (h(), u(), r(), o(), y(), w(), p(), re(), _(), E());
  }))();
}
function he(e) {
  if (e.trimStart().startsWith(`=`)) return e.trimStart();
  let t = e.trim();
  if (!t) return ``;
  if (t.toLowerCase() === `true`) return !0;
  if (t.toLowerCase() === `false`) return !1;
  let n = Number(t);
  return !Number.isNaN(n) && t === String(n) ? n : e;
}
function W(e) {
  return `<table>${e.map((e) => `<tr>${e.map((e) => `<td>${ve(e == null ? `` : String(e))}</td>`).join(``)}</tr>`).join(``)}</table>`;
}
function G(e) {
  let t = e
      .replace(
        /\r\n/g,
        `
`,
      )
      .replace(
        /\r/g,
        `
`,
      )
      .split(
        `
`,
      )
      .map((e) => e.split(`	`)),
    n = t.map((e) => e.map((e) => (e.trimStart().startsWith(`=`) ? e : he(e)))),
    r = t.map((e) =>
      e.map((e) => (e.trimStart().startsWith(`=`) ? e.trimStart() : null)),
    );
  return {
    kind: `copy`,
    source: {
      sheetName: ``,
      range: {
        r1: 0,
        c1: 0,
        r2: Math.max(t.length - 1, 0),
        c2: Math.max(...t.map((e) => e.length), 1) - 1,
      },
    },
    values: n,
    formulas: r,
    plainText: e,
    html: W(n),
  };
}
function ge(e, t) {
  return { ...G(t && t.length > 0 ? t : ye(e)), html: e };
}
function _e(e) {
  return { row: t(e), col: n(e) };
}
function K(e, t) {
  return `${i(t)}${e + 1}`;
}
function ve(e) {
  return e
    .replaceAll(`&`, `&amp;`)
    .replaceAll(`<`, `&lt;`)
    .replaceAll(`>`, `&gt;`)
    .replaceAll(`"`, `&quot;`);
}
function ye(e) {
  if (typeof DOMParser < `u`)
    try {
      let t = new DOMParser().parseFromString(e, `text/html`),
        n = t.querySelector(`table`);
      return n
        ? Array.from(n.rows).map((e) =>
            Array.from(e.cells)
              .map((e) => e.textContent ?? ``)
              .join(`	`),
          ).join(`
`)
        : (t.body?.textContent ?? ``);
    } catch {}
  return e
    .replace(
      /<br\s*\/?>/gi,
      `
`,
    )
    .replace(
      /<\/tr>/gi,
      `
`,
    )
    .replace(/<\/t[dh]>/gi, `	`)
    .replace(/<[^>]+>/g, ``)
    .replace(/&nbsp;/gi, ` `)
    .replace(/&amp;/g, `&`)
    .replace(/&lt;/g, `<`)
    .replace(/&gt;/g, `>`)
    .replace(/&quot;/g, `"`)
    .replace(
      /\t+\n/g,
      `
`,
    )
    .trimEnd();
}
function q() {
  return (q = e(() => {
    r();
  }))();
}
function be(e) {
  if (e.length === 0) return null;
  let t = e[0]?.left ?? 0,
    n = e[0]?.top ?? 0,
    r = t + (e[0]?.width ?? 0),
    i = n + (e[0]?.height ?? 0);
  for (let a of e.slice(1))
    ((t = Math.min(t, a.left)),
      (n = Math.min(n, a.top)),
      (r = Math.max(r, a.left + a.width)),
      (i = Math.max(i, a.top + a.height)));
  return {
    left: t,
    top: n,
    width: Math.max(0, r - t),
    height: Math.max(0, i - n),
  };
}
function xe(e) {
  let t =
    e.startAddress === e.endAddress
      ? e.startAddress
      : `${e.startAddress}:${e.endAddress}`;
  return {
    type: `workbook-range`,
    sheetName: e.sheetName,
    rangeAddress: t,
    rect: { r1: e.startRow, c1: e.startCol, r2: e.endRow, c2: e.endCol },
    rows: e.endRow - e.startRow + 1,
    cols: e.endCol - e.startCol + 1,
  };
}
function J(e) {
  let t = e.selectionSummary.rect;
  return t
    ? {
        type: `workbook-range`,
        sheetName: e.sheetName,
        rangeAddress: e.selectionSummary.rangeAddress,
        rect: { ...t },
        rows: e.selectionSummary.rows,
        cols: e.selectionSummary.cols,
        ...(e.anchorPoint == null ? {} : { anchorPoint: { ...e.anchorPoint } }),
      }
    : null;
}
function Y(e) {
  let t = e.anchorPoint == null ? null : { ...e.anchorPoint };
  return {
    type: `workbook-floating-element`,
    sheetName: e.sheetName,
    elementId: e.selectedFloatingElement.id,
    elementKind: e.selectedFloatingElement.kind,
    logicalBounds: { ...e.selectedFloatingElement.logicalBounds },
    rotation: e.selectedFloatingElement.rotation,
    ...(t == null
      ? {}
      : {
          anchorPoint: t,
          elementOffset: {
            x: t.x - e.selectedFloatingElement.logicalBounds.x,
            y: t.y - e.selectedFloatingElement.logicalBounds.y,
          },
        }),
  };
}
function Se(e) {
  if (e.type === `workbook-range`) return `${e.sheetName}!${e.rangeAddress}`;
  let t =
    e.elementKind === `xlsx-chart`
      ? `Chart`
      : e.elementKind === `xlsx-image`
        ? `Image`
        : `Shape`;
  return `${e.sheetName} · ${t}`;
}
function Ce(e) {
  return {
    r1: e.rect.r1,
    c1: e.rect.c1,
    r2: e.rect.r2,
    c2: e.rect.c2,
    color: e.color,
    dashed: !0,
    fillAlpha: d,
    borderWidthPx: 2,
    borderRadiusPx: 0,
    visibleWhenCellSelectionSuppressed: !0,
  };
}
function we(e, t) {
  return t <= 0 ? 0 : Math.max(0, Math.min(e, t - 1));
}
function X(e, t, n) {
  if (n <= 0 || e <= 0) return 0;
  if (e >= (t[n] ?? 0)) return n - 1;
  let r = 0;
  for (; r < n && (t[r + 1] ?? 0) <= e; ) r += 1;
  return we(r, n);
}
function Te(e) {
  if (e.columnWidths.length === 0 || e.rowHeights.length === 0)
    return { rangeAddress: null, coveredCells: null };
  let t = Math.max(0, e.logicalBounds.left - 40),
    n = Math.max(0, e.logicalBounds.top - 20),
    r = Math.max(t, e.logicalBounds.left + e.logicalBounds.width - 40),
    i = Math.max(n, e.logicalBounds.top + e.logicalBounds.height - 20),
    a = X(t, e.colOffsets, e.columnWidths.length),
    o = X(n, e.rowOffsets, e.rowHeights.length),
    s = X(r, e.colOffsets, e.columnWidths.length),
    c = X(i, e.rowOffsets, e.rowHeights.length),
    l = {
      r1: Math.min(o, c),
      c1: Math.min(a, s),
      r2: Math.max(o, c),
      c2: Math.max(a, s),
    };
  return {
    rangeAddress:
      l.r1 === l.r2 && l.c1 === l.c2
        ? K(l.r1, l.c1)
        : `${K(l.r1, l.c1)}:${K(l.r2, l.c2)}`,
    coveredCells: l,
  };
}
function Z(e) {
  return {
    type: `workbook-drawing-region`,
    sheetName: e.sheetName,
    logicalBounds: { ...e.logicalBounds },
    viewportBounds: { ...e.viewportBounds },
    rangeAddress: e.rangeAddress,
    coveredCells: e.coveredCells == null ? null : { ...e.coveredCells },
  };
}
function Ee(e) {
  return e.rangeAddress
    ? `${e.sheetName}!${e.rangeAddress} · Drawing`
    : `${e.sheetName} · Drawing`;
}
function Q(e) {
  return e.target.type === `workbook-range`
    ? M({
        camera: e.camera,
        freezePanes: e.freezePanes,
        selectionRect: e.target.rect,
        viewColWidths: e.columnWidths,
        rowHeights: e.rowHeights,
        sheet: e.sheet,
      })
    : ke({
        camera: e.camera,
        freezePanes: e.freezePanes,
        columnWidths: e.columnWidths,
        rowHeights: e.rowHeights,
        bounds: {
          left: e.target.logicalBounds.x,
          top: e.target.logicalBounds.y,
          width: e.target.logicalBounds.width,
          height: e.target.logicalBounds.height,
        },
      });
}
function De(e) {
  if (e.target.type === `workbook-range` || e.target.anchorPoint == null)
    return Q(e);
  let t = te({
    camera: e.camera,
    worldX: e.target.anchorPoint.x,
    worldY: e.target.anchorPoint.y,
    freezePanes: e.freezePanes,
    columnWidths: e.columnWidths,
    rowHeights: e.rowHeights,
  });
  return { left: t.x, top: t.y, width: 0, height: 0 };
}
function Oe(e) {
  return e.selectedFloatingElement
    ? Y({
        sheetName: e.sheetName,
        selectedFloatingElement: e.selectedFloatingElement,
        anchorPoint: e.floatingAnchorPoint,
      })
    : J({
        sheetName: e.sheetName,
        selectionSummary: e.selectionSummary,
        anchorPoint: e.rangeAnchorPoint,
      });
}
function ke(e) {
  return be(
    ee({
      camera: e.camera,
      worldX: e.bounds.left,
      worldY: e.bounds.top,
      width: e.bounds.width,
      height: e.bounds.height,
      freezePanes: e.freezePanes,
      columnWidths: e.columnWidths,
      rowHeights: e.rowHeights,
    }).map((e) => ({ left: e.x, top: e.y, width: e.width, height: e.height })),
  );
}
function $() {
  return ($ = e(() => {
    (r(), U(), y(), l(), u(), q());
  }))();
}
export {
  w as C,
  E as S,
  oe as T,
  G as _,
  Ce as a,
  pe as b,
  Ee as c,
  Se as d,
  $ as f,
  ge as g,
  _e as h,
  Y as i,
  De as l,
  q as m,
  xe as n,
  J as o,
  W as p,
  Z as r,
  Te as s,
  Oe as t,
  Q as u,
  M as v,
  ie as w,
  T as x,
  U as y,
};
//# sourceMappingURL=workbook-review-utils-7e5f3b0576a2.js.map
