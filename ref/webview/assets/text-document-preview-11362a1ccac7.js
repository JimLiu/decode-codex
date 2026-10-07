const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./preview-feb5db4c78af.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./tooltip-887a44972d4b.js",
      "./helpers-ee511de65035.js",
      "./useStableCallback-882e2fbd4289.js",
      "./DatePicker-8cabde08f47b.js",
      "./PlatformUIKitContext-bcfa568f1b5b.js",
      "./ChevronRight-9285a7eb380e.js",
      "./DatePicker-c4bc775bfdef.css",
      "./runtime-d6103eb57f8b.js",
      "./frame-9a254b18dbb8.js",
      "./Buffer-894a440955a0.js",
      "./boundary-e24a7f3211de.js",
      "./PlatformUIKitProvider-640386cd109b.js",
      "./boundary-6e94c3e52067.css",
      "./SegmentedControl-6dfe9a4ae20b.js",
      "./prism-light-58182810b62b.js",
      "./lib-cf912d5fcfda.js",
      "./extends-df342f7c2e8b.js",
      "./Icon-de66c84a1f6d.js",
      "./NewsPaper-e1801854dfb8.js",
      "./SegmentedControl-1b0cd2c8f252.css",
      "./tooltip-f7cba2b7a258.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  Qun as n,
  TE as r,
  eln as i,
  f7t as a,
  sfn as o,
  wE as s,
  y7t as c,
} from "./app-shared-122c56612a72.js";
import { _m as l, vm as u } from "./app-initial-69cd8dbddec5.js";
import { n as d, t as f } from "./library-preview-enabled-693892261316.js";
import { n as p, t as m } from "./text-document-preview-15d7ca64d62b.js";
function h(e) {
  let t = (0, g.c)(8),
    n =
      e.libraryFile?.libraryArtifactType === `automation_plan`
        ? e.libraryFile
        : void 0,
    r = c(n != null && d),
    i;
  t[0] === e
    ? (i = t[1])
    : ((i = (0, _.jsx)(m, { ...e })), (t[0] = e), (t[1] = i));
  let a = i;
  if (n == null || !r) return a;
  let o;
  t[2] === e
    ? (o = t[3])
    : ((o = (t) => (0, _.jsx)(m, { ...e, previewContent: t })),
      (t[2] = e),
      (t[3] = o));
  let s;
  return (
    t[4] !== n.libraryFileId || t[5] !== a || t[6] !== o
      ? ((s = (0, _.jsx)(
          v,
          { libraryFileId: n.libraryFileId, renderPreview: o, children: a },
          n.libraryFileId,
        )),
        (t[4] = n.libraryFileId),
        (t[5] = a),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
var g, _, v;
function y() {
  return (y = e(() => {
    ((g = o()),
      a(),
      f(),
      p(),
      s(),
      u(),
      (_ = i()),
      t(),
      (v = r(
        () =>
          n(
            () =>
              import(`./preview-feb5db4c78af.js`).then(
                (e) => e.PlanSummaryPreview,
              ),
            __vite__mapDeps([
              0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18,
              19, 20, 21, 22, 23, 24, 25, 26,
            ]),
            import.meta.url,
          ),
        { fallback: (0, _.jsx)(l, {}) },
      )));
  }))();
}
y();
export { h as PlanSummaryTextDocumentPreview };
//# sourceMappingURL=text-document-preview-11362a1ccac7.js.map
