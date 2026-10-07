const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./animated-icon-svg-8386a7335666.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./index.umd-4cc76b117d45.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./hello-32885a5730fb.js",
      "./loader-b7cf9a60c18f.js",
      "./memory-footnote-icon-aabfb86bd7e0.js",
      "./sidebar-finances-icon-60f11149b77a.js",
      "./sidebar-images-icon-515d5207fd58.js",
      "./sidebar-library-icon-a6e81a086025.js",
      "./sidebar-more-icon-d710071877e6.js",
      "./sidebar-new-chat-icon-cbd5d32d0c8e.js",
      "./sidebar-plugins-icon-8d185e42c466.js",
      "./sidebar-projects-icon-55225a1c26e6.js",
      "./sidebar-search-icon-dee5b5ecb91c.js",
      "./sidebar-tasks-icon-a5050e1add74.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  BT as r,
  Hcn as i,
  Qun as a,
  TE as o,
  Ucn as s,
  bFt as c,
  cfn as l,
  eln as u,
  sfn as d,
  wE as f,
  zT as p,
} from "./app-shared-122c56612a72.js";
import {
  Ef as m,
  Of as h,
  b$t as g,
  i6 as _,
  r6 as v,
  y$t as y,
} from "./app-initial-69cd8dbddec5.js";
import { m as b, p as x } from "./app-primary-1a9a7a89414a.js";
function S(e) {
  let t = getComputedStyle(e).color;
  if (!t) return null;
  let n = m(t);
  return n == null ? null : Array.from(n, (e) => e / 255);
}
function C(e, t) {
  let n = (0, D.default)(e);
  if (!t) return n;
  let r = (e) => {
      ((e.ty === `fl` || e.ty === `st`) && e?.c?.k && (e.c.k = t),
        Array.isArray(e.it) && e.it.forEach(r));
    },
    i = (e) => {
      (e.ty === 4 && Array.isArray(e.shapes) && e.shapes.forEach(r),
        Array.isArray(e.layers) && e.layers.forEach(i));
    };
  return (i(n), Array.isArray(n.assets) && n.assets.forEach(i), n);
}
function w(e) {
  let t = (0, E.c)(19),
    {
      className: n,
      animation: a,
      animated: o,
      loop: s,
      FallbackIcon: c,
      fallbackIcon: l,
      onComplete: u,
      onReady: d,
    } = e,
    f = o === void 0 || o,
    p = s !== void 0 && s,
    m = (0, O.useRef)(null),
    [h, g] = (0, O.useState)(),
    _ = r(),
    b = A[a],
    C,
    w;
  (t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => {
        let e = m.current;
        if (!e) return;
        let t,
          n = () => {
            let n = S(e),
              r = n?.join(`,`) ?? null;
            t !== r &&
              ((t = r),
              (0, O.startTransition)(() => {
                g(n);
              }));
          };
        n();
        let r = new MutationObserver(n),
          i = { attributes: !0, attributeFilter: [`class`, `style`] };
        return (
          r.observe(document.documentElement, i),
          r.observe(e, i),
          () => {
            r.disconnect();
          }
        );
      }),
      (w = []),
      (t[0] = C),
      (t[1] = w))
    : ((C = t[0]), (w = t[1])),
    (0, O.useEffect)(C, w));
  let T = c ?? y;
  c == null && a === `automation`
    ? (T = v)
    : c == null && a === `hello` && (T = x);
  let D;
  t[2] !== T || t[3] !== l
    ? ((D = l ?? (0, k.jsx)(T, { className: `h-full w-full` })),
      (t[2] = T),
      (t[3] = l),
      (t[4] = D))
    : (D = t[4]);
  let j = D,
    M;
  t[5] === n
    ? (M = t[6])
    : ((M = i(`h-full w-full`, n, `flex items-center justify-center`)),
      (t[5] = n),
      (t[6] = M));
  let N;
  t[7] !== b ||
  t[8] !== f ||
  t[9] !== h ||
  t[10] !== j ||
  t[11] !== p ||
  t[12] !== u ||
  t[13] !== d ||
  t[14] !== _
    ? ((N =
        _ || !f || b == null || h === void 0
          ? j
          : (0, k.jsx)(b, {
              color: h,
              fallback: j,
              loop: p,
              onComplete: u,
              onReady: d,
            })),
      (t[7] = b),
      (t[8] = f),
      (t[9] = h),
      (t[10] = j),
      (t[11] = p),
      (t[12] = u),
      (t[13] = d),
      (t[14] = _),
      (t[15] = N))
    : (N = t[15]);
  let P;
  return (
    t[16] !== M || t[17] !== N
      ? ((P = (0, k.jsx)(`div`, { ref: m, className: M, children: N })),
        (t[16] = M),
        (t[17] = N),
        (t[18] = P))
      : (P = t[18]),
    P
  );
}
function T(e) {
  return o(
    async () => {
      let [{ default: t }, { SvgLottie: n }] = await Promise.all([
        e(),
        a(
          () => import(`./animated-icon-svg-8386a7335666.js`),
          __vite__mapDeps([0, 1, 2, 3, 4]),
          import.meta.url,
        ),
      ]);
      return function ({ color: e, loop: r, onComplete: i, onReady: a }) {
        let o = (0, O.useMemo)(() => C(t, e), [e]);
        return (0, k.jsx)(n, {
          animationData: o,
          autoplay: !0,
          className: `pointer-events-none h-full w-full contain-[paint_style_layout_inline-size]`,
          loop: r,
          onComplete: i,
          onDOMLoaded: a,
        });
      };
    },
    { errorFallback: ({ fallback: e }) => e },
  );
}
var E, D, O, k, A;
function j() {
  return (j = e(() => {
    ((E = d()),
      s(),
      (D = t(c(), 1)),
      (O = l()),
      f(),
      p(),
      _(),
      g(),
      b(),
      h(),
      (k = u()),
      n(),
      (A = {
        automation: null,
        hello: T(() =>
          a(
            () => import(`./hello-32885a5730fb.js`),
            __vite__mapDeps([5, 1]),
            import.meta.url,
          ),
        ),
        loader: T(() =>
          a(
            () => import(`./loader-b7cf9a60c18f.js`),
            __vite__mapDeps([6, 1]),
            import.meta.url,
          ),
        ),
        memory: T(() =>
          a(
            () => import(`./memory-footnote-icon-aabfb86bd7e0.js`),
            __vite__mapDeps([7, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-finances": T(() =>
          a(
            () => import(`./sidebar-finances-icon-60f11149b77a.js`),
            __vite__mapDeps([8, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-images": T(() =>
          a(
            () => import(`./sidebar-images-icon-515d5207fd58.js`),
            __vite__mapDeps([9, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-library": T(() =>
          a(
            () => import(`./sidebar-library-icon-a6e81a086025.js`),
            __vite__mapDeps([10, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-more": T(() =>
          a(
            () => import(`./sidebar-more-icon-d710071877e6.js`),
            __vite__mapDeps([11, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-new-chat": T(() =>
          a(
            () => import(`./sidebar-new-chat-icon-cbd5d32d0c8e.js`),
            __vite__mapDeps([12, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-plugins": T(() =>
          a(
            () => import(`./sidebar-plugins-icon-8d185e42c466.js`),
            __vite__mapDeps([13, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-projects": T(() =>
          a(
            () => import(`./sidebar-projects-icon-55225a1c26e6.js`),
            __vite__mapDeps([14, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-search": T(() =>
          a(
            () => import(`./sidebar-search-icon-dee5b5ecb91c.js`),
            __vite__mapDeps([15, 1]),
            import.meta.url,
          ),
        ),
        "sidebar-tasks": T(() =>
          a(
            () => import(`./sidebar-tasks-icon-a5050e1add74.js`),
            __vite__mapDeps([16, 1]),
            import.meta.url,
          ),
        ),
      }));
  }))();
}
export { j as n, w as t };
//# sourceMappingURL=animated-icon-bca0b8875037.js.map
