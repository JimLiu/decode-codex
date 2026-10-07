const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./workbook-804662d33673.js",
      "./workbook-6948ac8b06bb.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./linear-679e303fb101.js",
      "./string-963febbec52f.js",
      "./defaultLocale-1a6eeada7f42.js",
      "./init-cd6c1f803e47.js",
      "./ordinal-654830f58ee1.js",
      "./pow-8b9b02ff1564.js",
      "./nice-2b3cc20611af.js",
      "./band-7f9eb19564f9.js",
      "./treemap-4d58692b5de2.js",
      "./Tableau10-232fa539940a.js",
      "./arc-a62fdff23ebe.js",
      "./path-3b8129ebc7ff.js",
      "./constant-363a14bf6d8f.js",
      "./math-de3a0e0db4e2.js",
      "./linear-51abf1a86c3b.js",
      "./line-5171f1d885cc.js",
      "./array-15adaa1bc228.js",
      "./area-76377dfd01aa.js",
      "./pie-f34043ff89c8.js",
      "./catmullRom-b244076d0269.js",
      "./monotone-68fb4f84bd88.js",
      "./expand-f3906952405c.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./presentation-b15e27d58b86.js",
      "./presentation-image-assets-5c37f32aaac7.js",
      "./address-utils-9482ac1b51ec.js",
      "./spreadsheet-d74081890a07.js",
      "./font-metrics-1f28ced166ed.js",
      "./merged-range-index-40f5524b9dda.js",
      "./three.core-cb39b1271a0d.js",
      "./three.module-b65ff644899d.js",
      "./artifact-session-image-references-bd448f94ed2c.js",
      "./core-51383d4e7880.js",
      "./union-2f12e2dfc01f.js",
      "./zipObject-b39425e8947b.js",
      "./map-3ea4bc6d7205.js",
      "./document-e897ffa52506.js",
      "./document-50c351056424.js",
      "./presentation-51f73de314c9.js",
      "./spreadsheet-27c7547746e8.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./walnut-reader-fa5b45b33919.js";
async function a(e, t) {
  switch (t) {
    case `csv`:
      return o(e);
    case `tsv`:
      return o(e, `	`);
    case `docx`:
      return s(e);
    case `pptx`:
      return c(e);
    case `xlsx`:
      return l(e);
    case `ipynb`:
      throw Error(`Notebook preview should use NotebookPreviewPanel`);
    case `pdf`:
    case `tex`:
      throw Error(`PDF preview should use PdfPreviewPanel`);
  }
}
async function o(e, t) {
  let { Workbook: r } = await n(
    async () => {
      let { Workbook: e } = await import(`./workbook-804662d33673.js`);
      return { Workbook: e };
    },
    __vite__mapDeps([
      0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
      21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38,
      39, 40, 41,
    ]),
    import.meta.url,
  );
  return {
    kind: `spreadsheet`,
    proto: (
      await r.fromCSV(
        new TextDecoder().decode(e),
        t == null ? void 0 : { separator: t },
      )
    ).toProto(),
  };
}
async function s(e) {
  let [{ Document: t }, r] = await Promise.all([
    n(
      () => import(`./document-e897ffa52506.js`),
      __vite__mapDeps([42, 43, 2, 27, 3, 4, 28, 29, 32]),
      import.meta.url,
    ),
    i(),
  ]);
  return {
    kind: `document`,
    proto: t.decode(r.DocxReader.ExtractDocxProto(e, !1)),
  };
}
async function c(e) {
  let [{ Presentation: t }, r] = await Promise.all([
    n(
      () => import(`./presentation-51f73de314c9.js`),
      __vite__mapDeps([44, 29, 2, 27, 3, 4, 28]),
      import.meta.url,
    ),
    i(),
  ]);
  return {
    kind: `presentation`,
    proto: t.decode(r.PptxReader.ExtractSlidesProto(e, !1)),
  };
}
async function l(e) {
  let [{ Workbook: t }, r] = await Promise.all([
      n(
        () => import(`./spreadsheet-27c7547746e8.js`),
        __vite__mapDeps([45, 32, 2, 27, 3, 4, 28, 29]),
        import.meta.url,
      ),
      i(),
    ]),
    a = t.decode(r.XlsxReader.ExtractXlsxProto(e, !1));
  for (let e of a.people ?? []) e.displayName ||= e.email || e.initials || e.id;
  return { kind: `spreadsheet`, proto: a };
}
function u() {
  return (u = e(() => {
    (r(), t());
  }))();
}
export { a as n, u as t };
//# sourceMappingURL=artifact-preview-loaders.electron-4d51a0e3ea66.js.map
