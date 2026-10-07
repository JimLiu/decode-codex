const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./generated-image-gallery-da5eefa8ce63.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./image-loading-state-6a89c07f66ba.js",
      "./image-loading-state-8c612077a546.css",
      "./generated-image-placeholder-6f1e50ba9d0c.js",
      "./generated-image-placeholder-696fd55735f4.css",
      "./generated-image-gallery-layout-500947a6d6c9.js",
      "./generated-image-source-3981c1fd9c6a.js",
      "./generated-image-context-menu-dc7998d82da8.js",
      "./copy-generated-image-to-clipboard-c209b02e6c86.js",
      "./generated-image-gallery-context-menu-1870c9e9b5f2.js",
      "./generated-image-gallery-action-button-16182620ed5f.js",
      "./header-actions-7301dc767b50.js",
      "./image-edit-toolbar-2aedf6299baf.js",
      "./deleted-image-placeholder-b1b63c145756.js",
      "./generated-image-tile-841756bc5c21.js",
      "./generated-image-tile-d114cde9e278.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as t,
  BT as n,
  Nen as r,
  Nin as i,
  Oin as a,
  Qun as o,
  Stn as s,
  TE as c,
  eln as l,
  jen as u,
  sfn as d,
  vtt as f,
  wE as p,
  x4 as m,
  xtn as h,
  zT as g,
} from "./app-shared-122c56612a72.js";
import { Hbt as _, Ubt as v } from "./app-initial-69cd8dbddec5.js";
var y, b;
function x() {
  return (x = e(() => {
    (a(),
      p(),
      (y = l()),
      t(),
      (b = c(
        async () =>
          (
            await o(
              async () => {
                let { GeneratedImageGallery: e } = await import(
                  `./generated-image-gallery-da5eefa8ce63.js`
                );
                return { GeneratedImageGallery: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19, 20,
              ]),
              import.meta.url,
            )
          ).GeneratedImageGallery,
        {
          fallback: (0, y.jsx)(`span`, {
            className: `sr-only`,
            role: `status`,
            children: (0, y.jsx)(i, {
              id: `generatedImageGallery.loading`,
              defaultMessage: `Loading images…`,
              description: `Shown while downloading the conversation image gallery interface`,
            }),
          }),
          errorFallback: (0, y.jsx)(`span`, {
            role: `alert`,
            children: (0, y.jsx)(i, {
              id: `generatedImageGallery.loadError`,
              defaultMessage: `Images could not load. Reload to try again.`,
              description: `Shown when the conversation image gallery interface cannot be downloaded`,
            }),
          }),
        },
      )));
  }))();
}
function S(e) {
  let t = (0, w.c)(19),
    { ref: r, displayText: i, onActivate: a } = e,
    o = n(),
    c;
  t[0] === a
    ? (c = t[1])
    : ((c = (e) => {
        (e.key === `Enter` || e.key === ` `) && (e.preventDefault(), a());
      }),
      (t[0] = a),
      (t[1] = c));
  let l;
  t[2] === o
    ? (l = t[3])
    : ((l = !o && { opacity: 0, width: 0 }), (t[2] = o), (t[3] = l));
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { opacity: 1, width: `1.5rem` }), (t[4] = u))
    : (u = t[4]);
  let d = o ? void 0 : E,
    f;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, T.jsx)(m, {
        className: `inline-block text-default transition-transform duration-basic ease-out group-hover/followup-citation:translate-x-0.5 group-hover/followup-citation:text-info`,
        "data-rtl-flip": ``,
      })),
      (t[5] = f))
    : (f = t[5]);
  let p;
  t[6] !== l || t[7] !== d
    ? ((p = (0, T.jsx)(s.span, {
        "aria-hidden": `true`,
        className: `inline-flex items-center overflow-hidden align-middle`,
        initial: l,
        animate: u,
        transition: d,
        children: f,
      })),
      (t[6] = l),
      (t[7] = d),
      (t[8] = p))
    : (p = t[8]);
  let h;
  t[9] === i ? (h = t[10]) : ((h = v(C(i), {})), (t[9] = i), (t[10] = h));
  let g;
  t[11] === h
    ? (g = t[12])
    : ((g = (0, T.jsx)(`span`, {
        className: `whitespace-normal group-hover/followup-citation:text-info`,
        children: h,
      })),
      (t[11] = h),
      (t[12] = g));
  let _;
  return (
    t[13] !== a || t[14] !== r || t[15] !== c || t[16] !== p || t[17] !== g
      ? ((_ = (0, T.jsxs)(`span`, {
          ref: r,
          className: `group/followup-citation inline cursor-interaction rounded-md align-baseline whitespace-nowrap text-inherit underline decoration-text-tertiary decoration-dotted decoration-[0.5px] underline-offset-[2px] hover:text-info hover:decoration-inherit focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-0 focus-visible:outline-none`,
          role: `button`,
          tabIndex: 0,
          onClick: a,
          onKeyDown: c,
          children: [p, g],
        })),
        (t[13] = a),
        (t[14] = r),
        (t[15] = c),
        (t[16] = p),
        (t[17] = g),
        (t[18] = _))
      : (_ = t[18]),
    _
  );
}
function C(e) {
  let t = (e) =>
    e.map((e) =>
      (e.type === `strong` || e.type === `em`) && e.tokens != null
        ? { ...e, tokens: t(e.tokens) }
        : e.type === `text` || e.type === `escape`
          ? e
          : { type: `text`, raw: e.raw, text: e.raw },
    );
  return t(r.lexInline(e));
}
var w, T, E;
function D() {
  return (D = e(() => {
    ((w = d()),
      h(),
      u(),
      f(),
      g(),
      _(),
      (T = l()),
      (E = { duration: 0.2, ease: [0.22, 0.61, 0.36, 1] }));
  }))();
}
export { x as i, D as n, b as r, S as t };
//# sourceMappingURL=inline-followup-f25473b87029.js.map
