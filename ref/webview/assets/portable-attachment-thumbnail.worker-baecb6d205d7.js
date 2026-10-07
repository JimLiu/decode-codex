self.onmessage = ({ data: t }) => {
  e(t)
    .then((e) => self.postMessage(e))
    .catch(() => self.postMessage(null));
};
async function e(e) {
  if (e.importKind === `pdf`) return t(e);
  let [{ installPopcornFontFaces: r }, { installPresetShapeDefinitions: i }] =
    await Promise.all([
      import(`./font-face-utils-eca0e79564ff.js`),
      import(`./preset-shape-definitions-206d68d3ba96.js`),
    ]);
  if (
    (await r(e.fonts), i(), e.importKind === `csv` || e.importKind === `tsv`)
  ) {
    let [{ Workbook: t }, { renderWorkbook: n }] = await Promise.all([
      import(`./presentation-2d2953ab876c.js`).then((e) => e.r),
      import(`./workbook-export-133809f15456.js`),
    ]);
    return n(
      await t.fromCSV(
        new TextDecoder().decode(e.bytes),
        e.importKind === `tsv` ? { separator: `	` } : void 0,
      ),
      {
        sheetIndex: 0,
        center: `A1`,
        width: e.size,
        height: Math.round((e.size * 9) / 16),
        headers: !1,
        scale: 1,
      },
    );
  }
  let { getPopcornWalnutReaderExports: a } = await import(
      `./walnut-reader.worker-f89300d4d450.js`
    ),
    o = await a(new URL(e.resourceBaseUrl));
  switch (e.importKind) {
    case `pptx`: {
      let [{ Presentation: t }, { Presentation: r }, i] = await Promise.all([
          import(`./presentation-7b702333b306.js`).then((e) => e.x),
          import(`./presentation-2d2953ab876c.js`).then((e) => e.n),
          import(`./presentation-2d2953ab876c.js`).then((e) => e.K),
        ]),
        a = r.load(t.decode(o.PptxReader.ExtractSlidesProto(e.bytes, !1))),
        s = a.slides.items[0];
      if (s == null) return null;
      let { canvas: c, context: l } = n(s.frame.width, s.frame.height, e.size);
      return (
        await i.drawSlideToCtx(s, a, l, []),
        c.convertToBlob({ type: `image/png` })
      );
    }
    case `docx`: {
      let [{ Document: t }, { DocumentModel: r }, i] = await Promise.all([
          import(`./document-b438fa947b39.js`).then((e) => e.r),
          import(`./document-model-5c69a6a854ee.js`),
          import(`./draw-document-to-ctx-7e9cc2763202.js`).then((e) => e.n),
        ]),
        a = r.load(t.decode(o.DocxReader.ExtractDocxProto(e.bytes, !1))),
        s = new OffscreenCanvas(1, 1).getContext(`2d`);
      if (s == null) return null;
      let c = i.layoutDocumentPages(a, s)[0];
      if (c == null) return null;
      let l = await i.preloadDocumentImageBitmaps(a, [c]);
      try {
        let { canvas: t, context: r } = n(c.widthPx, c.heightPx, e.size),
          {
            chartsById: o,
            pageBackgroundFill: s,
            themeMap: u,
          } = a.pagePaintContext;
        return (
          i.paintRenderedDocumentPage(r, c, u, o, s, l, void 0, {
            drawPageOutline: !1,
          }),
          await t.convertToBlob({ type: `image/png` })
        );
      } finally {
        for (let e of l.values()) e.close();
      }
    }
    case `xlsx`: {
      let [{ Workbook: t }, { Workbook: n }, { renderWorkbook: r }] =
        await Promise.all([
          import(`./spreadsheet-df79eb6d3926.js`).then((e) => e.T),
          import(`./presentation-2d2953ab876c.js`).then((e) => e.r),
          import(`./workbook-export-133809f15456.js`),
        ]);
      return r(n.load(t.decode(o.XlsxReader.ExtractXlsxProto(e.bytes, !1))), {
        sheetIndex: 0,
        center: `A1`,
        width: e.size,
        height: Math.round((e.size * 9) / 16),
        headers: !1,
        scale: 1,
      });
    }
    case `ipynb`:
    case `tex`:
      return null;
  }
}
async function t({ bytes: e, pdfWorkerSrc: t, size: n }) {
  if (t == null) throw Error(`PDF thumbnail worker source unavailable`);
  let i = await import(`./pdf-bdee6a2dd2ae.js`),
    a = new Worker(t, { type: `module` });
  try {
    i.GlobalWorkerOptions.workerPort = a;
    let t = i.getDocument({
      data: e,
      CanvasFactory: r,
      disableFontFace: !0,
      isEvalSupported: !1,
    });
    try {
      let e = await (await t.promise).getPage(1),
        r = e.getViewport({ scale: 1 }),
        i = Math.min(1, n / Math.max(r.width, r.height)),
        a = new OffscreenCanvas(
          Math.max(1, Math.round(r.width * i)),
          Math.max(1, Math.round(r.height * i)),
        ),
        o = a.getContext(`2d`);
      if (o == null) throw Error(`Thumbnail canvas unavailable`);
      return (
        await e.render({
          canvas: null,
          canvasContext: o,
          viewport: e.getViewport({ scale: i }),
        }).promise,
        await a.convertToBlob({ type: `image/png` })
      );
    } finally {
      await t.destroy();
    }
  } finally {
    a.terminate();
  }
}
function n(e, t, n) {
  if (!Number.isFinite(e) || !Number.isFinite(t) || e <= 0 || t <= 0)
    throw Error(`Thumbnail page dimensions invalid`);
  let r = Math.min(1, n / Math.max(e, t)),
    i = new OffscreenCanvas(
      Math.max(1, Math.round(e * r)),
      Math.max(1, Math.round(t * r)),
    ),
    a = i.getContext(`2d`);
  if (a == null) throw Error(`Thumbnail canvas unavailable`);
  return (a.scale(r, r), { canvas: i, context: a });
}
var r = class {
  create(e, t) {
    if (e <= 0 || t <= 0 || e * t > 16777216)
      throw Error(`Thumbnail intermediate canvas too large`);
    let n = new OffscreenCanvas(e, t),
      r = n.getContext(`2d`);
    if (r == null) throw Error(`Thumbnail canvas unavailable`);
    return { canvas: n, context: r };
  }
  reset(e, t, n) {
    if (t <= 0 || n <= 0 || t * n > 16777216)
      throw Error(`Thumbnail intermediate canvas too large`);
    ((e.canvas.width = t), (e.canvas.height = n));
  }
  destroy(e) {
    ((e.canvas.width = 0), (e.canvas.height = 0));
  }
};
//# sourceMappingURL=portable-attachment-thumbnail.worker-baecb6d205d7.js.map
