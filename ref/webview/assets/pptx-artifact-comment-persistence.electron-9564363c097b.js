const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./presentation-51f73de314c9.js",
      "./presentation-b15e27d58b86.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import { $un as t, Qun as n } from "./app-shared-122c56612a72.js";
import { n as r, t as i } from "./walnut-reader-fa5b45b33919.js";
function a(e) {
  let t = new Map(),
    n = e.slides.map((e) => {
      let n = new Map();
      return (t.set(e.id, n), { ...e, elements: o(e.elements, n) });
    }),
    r = (e) => {
      if (!e) return e;
      let n = t.get(e.slideId)?.get(e.elementId);
      return n === void 0 ? e : { ...e, elementId: n };
    };
  return {
    ...e,
    slides: n,
    layouts: e.layouts.map((e) => ({
      ...e,
      elements: o(e.elements, new Map()),
    })),
    threads: e.threads.map((e) =>
      e.target
        ? {
            ...e,
            target: {
              ...e.target,
              element: r(e.target.element),
              textRange: r(e.target.textRange),
            },
          }
        : e,
    ),
  };
}
function o(e, t) {
  let n = [],
    r = (e) => {
      (n.push(e), e.children.forEach(r));
    };
  e.forEach(r);
  let i = n.filter((e) => Number(e.id) > 4294967295);
  if (i.length === 0) return e;
  let a = new Set(n.map((e) => Number(e.id))),
    o = 2;
  for (let e of i) {
    for (; a.has(o); ) o += 1;
    (t.set(e.id, String(o)), a.add(o++));
  }
  let s = (e) => {
    let n = { ...e, id: t.get(e.id) ?? e.id, children: e.children.map(s) };
    return (
      e.connector &&
        (n.connector = {
          ...e.connector,
          fromElementId:
            t.get(e.connector.fromElementId) ?? e.connector.fromElementId,
          toElementId:
            t.get(e.connector.toElementId) ?? e.connector.toElementId,
        }),
      n
    );
  };
  return e.map(s);
}
async function s(e) {
  let [{ Presentation: t }, r] = await Promise.all([
      n(
        () => import(`./presentation-51f73de314c9.js`),
        __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
        import.meta.url,
      ),
      i(),
    ]),
    o = r.PptxExport.ExportProtoToPptx(t.encode(a(e)).finish());
  if (o.length === 0) throw Error(`Walnut PPTX export produced no bytes`);
  return o;
}
function c() {
  return (c = e(() => {
    (r(), t());
  }))();
}
export { c as n, s as t };
//# sourceMappingURL=pptx-artifact-comment-persistence.electron-9564363c097b.js.map
