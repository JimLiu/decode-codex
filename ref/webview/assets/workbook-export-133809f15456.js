import {
  Q as e,
  W as t,
  Z as n,
  a as r,
  at as i,
  c as a,
  ct as o,
  d as s,
  et as c,
  f as l,
  i as u,
  it as d,
  l as f,
  lt as p,
  nt as m,
  o as h,
  ot as g,
  q as _,
  rt as v,
  s as y,
  st as b,
  tt as x,
  u as S,
} from "./presentation-2d2953ab876c.js";
function C(e, t, n) {
  let r = t === `jpeg` ? `image/jpeg` : `image/png`,
    i = typeof n == `number` && n >= 0 && n <= 1 ? n : void 0;
  if (typeof e.convertToBlob != `function`)
    throw Error(`OffscreenCanvas.convertToBlob is required for export.`);
  return e.convertToBlob({ type: r, quality: i });
}
function w(e, t) {
  let n = e.trim();
  if (!n) throw Error(`Center cell cannot be empty.`);
  let { sheetName: r, ref: i } = p(n);
  if (r && r !== t) throw Error(`Center sheet "${r}" does not match "${t}"`);
  let a = o(i);
  if (!a) throw Error(`Invalid center address "${e}"`);
  return { row: a.bounds.startRow, col: a.bounds.startCol };
}
function T(e, t = {}) {
  let n = t.format ?? `png`;
  return E(e, { ...t, format: n });
}
async function E(i, o = {}) {
  if (o.format === `layout`) {
    if (
      (`center` in o && o.center !== void 0) ||
      (`width` in o && o.width !== void 0) ||
      (`height` in o && o.height !== void 0)
    )
      throw Error(
        `Layout export does not support center, width, or height options.`,
      );
    return h(i, { ...o, format: `layout` });
  }
  if (o.range && o.center)
    throw Error(`Provide either range or center, not both.`);
  if (o.center && (!o.width || !o.height))
    throw Error(`Center rendering requires width and height in pixels.`);
  let s =
      typeof o.scale == `number` && Number.isFinite(o.scale) && o.scale > 0
        ? o.scale
        : 1,
    c = o.headers !== !1;
  i.recalculate();
  let l = i.toProto(),
    u =
      (l.sheets?.length ?? 0) > 0
        ? i.worksheets.getActiveWorksheet().name
        : void 0,
    d = n(l),
    f = e(l.theme);
  if (o.format === `pdf`) {
    let e = A(l, o, u),
      n = e.map((e) =>
        O({
          workbook: i,
          target: e,
          options: o,
          styleInfos: d,
          themeMap: f,
          scale: s,
        }),
      );
    if (o.pageSizing === `uniform` && !o.range && !o.center) {
      let t = b(D(n.map(r)));
      n = e.map((e) =>
        O({
          workbook: i,
          target: e,
          options: { ...o, range: t },
          styleInfos: d,
          themeMap: f,
          scale: s,
        }),
      );
    }
    let a = c ? 40 : 0,
      p = c ? 20 : 0,
      m = n.map((e) => ({
        width: Math.max(1, Math.round(e.dataW + a)),
        height: Math.max(1, Math.round(e.dataH + p)),
      })),
      h =
        o.pageSizing === `uniform`
          ? {
              width: Math.max(...m.map(({ width: e }) => e)),
              height: Math.max(...m.map(({ height: e }) => e)),
            }
          : void 0,
      g = e.map((e, t) => {
        let r = n[t],
          a = m[t];
        if (!r || !a)
          throw Error(`Missing PDF render metrics for sheet ${e.sheetName}.`);
        let o = h?.width ?? a.width,
          l = h?.height ?? a.height;
        return {
          width: o * s,
          height: l * s,
          draw: async (t) => {
            await k({
              ctx: t,
              workbook: i,
              sheetName: e.sheetName,
              metrics: r,
              styleInfos: d,
              themeMap: f,
              headers: c,
              scale: s,
            });
          },
        };
      });
    return t(g, { pointsPerPixel: 0.75 / s });
  }
  let p = a(o, l, u),
    { sheetName: m } = p,
    g = O({
      workbook: i,
      target: p,
      options: o,
      styleInfos: d,
      themeMap: f,
      scale: s,
    }),
    { dataW: _, dataH: v } = g,
    y = c ? 40 : 0,
    x = c ? 20 : 0,
    w = Math.max(1, Math.round((_ + y) * s)),
    T = Math.max(1, Math.round((v + x) * s)),
    E = S(w, T),
    j = E.getContext(`2d`);
  if (!j) throw Error(`Canvas 2D context unavailable for sheet export.`);
  return (
    j.save(),
    (j.fillStyle = `#ffffff`),
    j.fillRect(0, 0, w, T),
    j.restore(),
    await k({
      ctx: j,
      workbook: i,
      sheetName: m,
      metrics: g,
      styleInfos: d,
      themeMap: f,
      headers: c,
      scale: s,
    }),
    C(E, o.format ?? `png`, o.quality)
  );
}
function D(e) {
  let t = e[0];
  if (!t) throw Error(`Cannot build a uniform PDF page range without sheets.`);
  return e.slice(1).reduce(
    (e, t) => ({
      startRow: Math.min(e.startRow, t.startRow),
      startCol: Math.min(e.startCol, t.startCol),
      endRow: Math.max(e.endRow, t.endRow),
      endCol: Math.max(e.endCol, t.endCol),
    }),
    t,
  );
}
function O(e) {
  let { workbook: t, target: n, styleInfos: r, themeMap: i, scale: a } = e,
    { sheet: o, sheetName: c } = n;
  if (e.options.range) {
    let n = y(e.options.range, c),
      r = Math.max(0, Math.min(n.startCol, n.endCol)),
      i = Math.max(n.startCol, n.endCol),
      a = Math.max(0, Math.min(n.startRow, n.endRow)),
      u = Math.max(n.startRow, n.endRow),
      { colWidths: d, rowHeights: f } = l({
        workbook: t,
        sheet: o,
        sheetName: c,
        maxCols: Math.max(i + 1, 1),
        maxRows: Math.max(u + 1, 1),
      }),
      p = s(d),
      m = s(f);
    return {
      colWidths: d,
      rowHeights: f,
      scrollX: p[r] ?? 0,
      scrollY: m[a] ?? 0,
      dataW: (p[i + 1] ?? 0) - (p[r] ?? 0),
      dataH: (m[u + 1] ?? 0) - (m[a] ?? 0),
    };
  }
  if (e.options.center) {
    let n = e.options.width ?? 0,
      r = e.options.height ?? 0;
    if (!Number.isFinite(n) || n <= 0 || !Number.isFinite(r) || r <= 0)
      throw Error(`Center rendering requires width and height in pixels.`);
    let { col: i, row: a } = w(e.options.center, c),
      u = Math.max(500, i + 50),
      d = Math.max(500, a + 200),
      { colWidths: f, rowHeights: p } = l({
        workbook: t,
        sheet: o,
        sheetName: c,
        maxCols: u,
        maxRows: d,
      }),
      m = s(f),
      h = s(p),
      g = (m[i] ?? 0) + (f[i] ?? 0) / 2,
      _ = (h[a] ?? 0) + (p[a] ?? 0) / 2,
      v = Math.max(1, Math.round(n)),
      y = Math.max(1, Math.round(r));
    return {
      colWidths: f,
      rowHeights: p,
      scrollX: Math.max(0, Math.round(g - v / 2)),
      scrollY: Math.max(0, Math.round(_ - y / 2)),
      dataW: v,
      dataH: y,
    };
  }
  return f({
    sheet: o,
    styleInfos: r,
    themeMap: i,
    scale: a,
    granolaWorkbook: t,
    autoCrop: e.options.autoCrop,
  });
}
async function k(e) {
  let {
      ctx: t,
      workbook: n,
      sheetName: r,
      metrics: a,
      styleInfos: o,
      themeMap: l,
      headers: f,
      scale: p,
    } = e,
    {
      colWidths: h,
      rowHeights: y,
      scrollX: b,
      scrollY: S,
      dataW: C,
      dataH: w,
    } = a,
    T = g(n);
  t.save();
  try {
    if ((p !== 1 && t.scale(p, p), r)) {
      let e = n.worksheets.getItem(r),
        a = s(h),
        o = s(y),
        l = C + (f ? 0 : 40),
        p = w + (f ? 0 : 20),
        g = t.getTransform(),
        _ = Math.max(Math.hypot(g.a, g.b), Math.hypot(g.c, g.d)),
        T = {
          columnOffsets: a,
          rowOffsets: o,
          scrollX: b,
          scrollY: S,
          viewportWidth: l,
          viewportHeight: p,
        },
        E = () => {
          let t = d(e, a, o, b, S, l, p);
          for (let n of x(e, a, o, b, S, l, p)) t.add(n);
          return t;
        };
      for (;;) {
        let t = E();
        await u(n, { imageIds: t });
        let r = E();
        if (r.size !== t.size || [...r].some((e) => !t.has(e))) continue;
        (await m(e, T), await i(e, a, o, b, S, l, p, _));
        let s = E();
        if (
          s.size === t.size &&
          [...s].every((e) => t.has(e)) &&
          c(e, T) &&
          v(e, a, o, b, S, l, p, _)
        )
          break;
      }
    }
    _(
      t,
      n,
      r,
      h,
      y,
      b,
      S,
      C,
      w,
      null,
      null,
      1,
      o,
      {},
      new Set(),
      new Set(),
      !1,
      l,
      !1,
      void 0,
      void 0,
      void 0,
      { showHeaders: f },
      void 0,
    );
  } finally {
    (t.restore(), T());
  }
}
function A(e, t, n) {
  if (t.sheet !== void 0 || t.sheetName != null || t.sheetIndex != null)
    return [a(t, e, n)];
  let r = t.range ?? t.center;
  if (r) {
    let { sheetName: i } = p(r);
    if (i) return [a({ ...t, sheetName: i }, e, n)];
  }
  let i = e.sheets ?? [];
  if (i.length === 0) throw Error(`Cannot export workbook without any sheets.`);
  return i.map((e, t) => ({
    sheet: e,
    sheetIndex: t,
    sheetName: e.name ?? `Sheet${t + 1}`,
  }));
}
export { E as exportWorkbook, T as renderWorkbook };
//# sourceMappingURL=workbook-export-133809f15456.js.map
