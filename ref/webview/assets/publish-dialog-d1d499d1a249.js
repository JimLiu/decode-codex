import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  GJt as n,
  HMt as r,
  KJt as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  US as l,
  YS as u,
  ZS as d,
  eC as f,
  eln as p,
  f7t as m,
  m7t as h,
  qMt as g,
  sfn as _,
  tC as v,
} from "./app-shared-122c56612a72.js";
import {
  FWt as y,
  JUt as b,
  PWt as x,
  YUt as S,
} from "./app-initial-69cd8dbddec5.js";
var C;
function w() {
  return (w = e(() => {
    C = `` + new URL(`build-site-63fcb45f2a46.png`, import.meta.url).href;
  }))();
}
function T(e) {
  let t = (0, D.c)(10),
    { currentPlan: r, sourceThreadId: i, onCancel: a } = e,
    o = h(n),
    s = g(),
    c = S(),
    l;
  t[0] !== s ||
  t[1] !== r ||
  t[2] !== a ||
  t[3] !== c ||
  t[4] !== o ||
  t[5] !== i
    ? ((l = y(s, k)
        ? (e) => {
            (a(),
              c({
                scope: o,
                currentPlan: r,
                defaultTab: `personal`,
                event: e,
                chatGptContext: {
                  openModalLocation: k,
                  checkoutOriginProductExperience: `work`,
                  targetPlan: `plus`,
                  upsellContextId: `work`,
                  sourceThreadId: i,
                },
                source: `work_mode_upsell`,
              }));
          }
        : void 0),
      (t[0] = s),
      (t[1] = r),
      (t[2] = a),
      (t[3] = c),
      (t[4] = o),
      (t[5] = i),
      (t[6] = l))
    : (l = t[6]);
  let u;
  return (
    t[7] !== a || t[8] !== l
      ? ((u = (0, O.jsx)(E, { onCancel: a, onUpgrade: l })),
        (t[7] = a),
        (t[8] = l),
        (t[9] = u))
      : (u = t[9]),
    u
  );
}
function E(e) {
  let n = (0, D.c)(12),
    { onCancel: r, onUpgrade: i } = e,
    s;
  n[0] === r
    ? (s = n[1])
    : ((s = (e) => {
        e || r();
      }),
      (n[0] = r),
      (n[1] = s));
  let c;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, O.jsxs)(`div`, {
        className: `relative h-49 shrink-0 overflow-hidden select-none`,
        children: [
          (0, O.jsx)(`div`, {
            "aria-hidden": !0,
            className: `absolute inset-0 bg-linear-to-b from-purple/30 to-transparent`,
          }),
          (0, O.jsx)(`img`, {
            alt: ``,
            className: `pointer-events-none absolute start-1/2 top-9 h-auto w-[403px] max-w-[90%] -translate-x-1/2 sm:top-3 rtl:translate-x-1/2`,
            height: 647,
            src: C,
            width: 942,
          }),
          (0, O.jsx)(`div`, {
            "aria-hidden": !0,
            className: `pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-surface-elevated-secondary from-25% via-surface-elevated-secondary/80 to-transparent`,
          }),
        ],
      })),
      (n[2] = c))
    : (c = n[2]);
  let u;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, O.jsx)(f, {
        className: `text-xl font-semibold`,
        children: (0, O.jsx)(o, {
          id: `sitesPreview.share.title`,
          defaultMessage: `Ready to share your site?`,
          description: `Title of the upgrade prompt opened by Share on a saved Sites preview`,
        }),
      })),
      (n[3] = u))
    : (u = n[3]);
  let p;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, O.jsx)(t, {
        className: `text-sm leading-5 text-default`,
        children: (0, O.jsx)(o, {
          id: `sitesPreview.share.description`,
          defaultMessage: `Upgrade to share your website, add secure user accounts and persistent data, use a custom domain, and collaborate with others`,
          description: `Describes the paid Sites features in the preview upgrade prompt`,
        }),
      })),
      (n[4] = p))
    : (p = n[4]);
  let m;
  n[5] === i
    ? (m = n[6])
    : ((m =
        i == null
          ? null
          : (0, O.jsx)(a, {
              color: `primary`,
              size: `dialogAction`,
              type: `button`,
              onClick: i,
              children: (0, O.jsx)(o, {
                id: `sitesPreview.share.upgrade`,
                defaultMessage: `Upgrade to publish`,
                description: `Opens subscription pricing from the saved website preview's upgrade dialog`,
              }),
            })),
      (n[5] = i),
      (n[6] = m));
  let h;
  n[7] === m
    ? (h = n[8])
    : ((h = (0, O.jsxs)(l, {
        variant: `chatgpt`,
        children: [
          c,
          (0, O.jsxs)(`div`, {
            className: `flex flex-col items-center gap-6 p-6 text-center select-none`,
            children: [u, p, m],
          }),
        ],
      })),
      (n[7] = m),
      (n[8] = h));
  let g;
  return (
    n[9] !== s || n[10] !== h
      ? ((g = (0, O.jsx)(d, {
          open: !0,
          size: `default`,
          variant: `promotional`,
          onOpenChange: s,
          children: h,
        })),
        (n[9] = s),
        (n[10] = h),
        (n[11] = g))
      : (g = n[11]),
    g
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = _()),
      m(),
      s(),
      c(),
      v(),
      u(),
      x(),
      b(),
      i(),
      r(),
      w(),
      (O = p()),
      (k = `tpp work toggle upsell`));
  }))();
}
A();
export { T as SitesPreviewPublishDialog };
//# sourceMappingURL=publish-dialog-d1d499d1a249.js.map
