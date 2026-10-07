const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./index.umd-513c5db43e17.js",
      "./index.umd-4cc76b117d45.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $un as n,
  Oin as r,
  Qun as i,
  Rin as a,
  cfn as o,
  eln as s,
} from "./app-shared-122c56612a72.js";
import { n as c, t as l } from "./imagegen-thumbnail-host-5856c7f45012.js";
import { n as u, t as d } from "./learning-block-time-loop-b6cb74cababb.js";
var f, p, m, h, g, _, v, y, b, x, S, C;
function w() {
  return (w = e(() => {
    ((f = o()),
      r(),
      c(),
      (p = s()),
      (m = `https://persistent.oaistatic.com`),
      (h = `https://staging1pstatic.blob.core.windows.net/persistent`),
      (g = `learning-block-default-v1`),
      (_ = /^[a-z0-9]+(?:-[a-z0-9]+)*-v[1-9][0-9]*$/),
      (v = new Set([`blue`, `green`, `yellow`, `orange`, `purple`, `pink`])),
      (y = () => (typeof __STAGING__ < `u` && __STAGING__ ? h : m)),
      (b = (e) => {
        if (typeof document > `u`) return { accent: `blue`, theme: `light` };
        let t = document.documentElement,
          n = e?.closest(`[data-chat-theme]`) ?? t,
          r =
            e?.closest(
              `[data-theme="dark"], [data-theme="light"], .dark, .light`,
            ) ?? t,
          i = n.dataset.chatTheme?.toLowerCase();
        return {
          accent: i != null && v.has(i) ? i : `blue`,
          theme:
            r.dataset.theme === `dark` ||
            (r.dataset.theme !== `light` && r.classList.contains(`dark`))
              ? `dark`
              : `light`,
        };
      }),
      (x = (e, { accent: t, theme: n }, r) => {
        let i = `${r}/learning-block-thumbnails/${e}/${t}/${n}`;
        return {
          oneX: `${i}@1x.webp`,
          twoX: `${i}@2x.webp`,
          threeX: `${i}@3x.webp`,
        };
      }),
      (S = ({ ariaLabel: e }) =>
        (0, p.jsxs)(`svg`, {
          "aria-label": e,
          className: `text-token-text-primary block size-full`,
          fill: `none`,
          role: `img`,
          viewBox: `0 0 80 80`,
          children: [
            (0, p.jsx)(`path`, {
              d: `M40 39c-6-7-14-8-22-6v23c8-3 16-2 22 3 6-5 14-6 22-3V33c-8-2-16-1-22 6Z`,
              stroke: `currentColor`,
              strokeLinejoin: `round`,
              strokeWidth: `2.5`,
            }),
            (0, p.jsx)(`path`, {
              d: `M40 39v20`,
              stroke: `currentColor`,
              strokeWidth: `2.5`,
            }),
            (0, p.jsx)(`path`, {
              d: `m40 15 2 7 7 2-7 2-2 7-2-7-7-2 7-2 2-7Z`,
              fill: `currentColor`,
            }),
          ],
        })),
      (C = ({ assetKey: e, ariaLabel: t }) => {
        "use forget";
        let n = a(),
          r = (0, f.useContext)(l),
          i = (0, f.useRef)(null),
          [o, s] = (0, f.useState)(b),
          [c, u] = (0, f.useState)(() => new Set()),
          d = e === `learning-block-default-v1` ? m : y(),
          h = [x(e, o, d), x(e, o, m), x(g, o, m)].find((e) => !c.has(e.oneX));
        if (
          ((0, f.useLayoutEffect)(() => {
            if (
              !(
                !r.allowNetworkRequests ||
                (r.onImageLoadStart == null && r.onImageLoad == null)
              )
            ) {
              if (!h) {
                r.onImageLoad?.();
                return;
              }
              (r.onImageLoadStart?.(),
                i.current?.complete &&
                  i.current.naturalWidth > 0 &&
                  r.onImageLoad?.());
            }
          }, [
            r.allowNetworkRequests,
            r.onImageLoad,
            r.onImageLoadStart,
            h?.oneX,
          ]),
          (0, f.useEffect)(() => {
            if (typeof document > `u`) return;
            let e = document.documentElement,
              t = () => {
                let e = b(i.current);
                s((t) =>
                  t.accent === e.accent && t.theme === e.theme ? t : e,
                );
              },
              n = new MutationObserver(t),
              r = new Set([e]),
              a = i.current?.closest(`[data-chat-theme]`),
              o = i.current?.closest(
                `[data-theme="dark"], [data-theme="light"], .dark, .light`,
              );
            (a && r.add(a), o && r.add(o));
            for (let e of r)
              n.observe(e, {
                attributeFilter: [`class`, `data-chat-theme`, `data-theme`],
                attributes: !0,
              });
            return (
              t(),
              () => {
                n.disconnect();
              }
            );
          }, []),
          !_.test(e))
        )
          return null;
        let v =
          t ??
          n.formatMessage({
            id: `learningBlock.imagegenThumbnail.altText`,
            defaultMessage: `Learning block preview`,
          });
        return !r.allowNetworkRequests || !h
          ? (0, p.jsx)(S, { ariaLabel: v })
          : (0, p.jsx)(`img`, {
              ref: i,
              alt: v,
              className: `block size-full object-contain`,
              onError: () => u((e) => new Set(e).add(h.oneX)),
              onLoad: r.onImageLoad,
              src: h.oneX,
              srcSet: `${h.oneX} 1x,${h.twoX} 2x,${h.threeX} 3x`,
            });
      }));
  }))();
}
var T, E;
function D() {
  return (D = e(() => {
    ((T = (e, t) => {
      let n = e.nm ? t.get(e.nm) : void 0,
        r = e.t?.d?.k,
        i = e.layers?.map((e) => T(e, t));
      return n == null || !r
        ? i
          ? { ...e, layers: i }
          : e
        : {
            ...e,
            layers: i,
            t: {
              ...e.t,
              d: {
                ...e.t?.d,
                k: r.map((e) => ({ ...e, s: { ...e.s, t: n } })),
              },
            },
          };
    }),
      (E = (e, t, n) => {
        let r = new Map(
          Object.entries(e.meta?.textLayerNames ?? {}).flatMap(([e, n]) => {
            let r = t[e];
            return r == null ? [] : [[n, r]];
          }),
        );
        return r.size === 0 && !n
          ? e
          : {
              ...e,
              layers: r.size > 0 ? e.layers?.map((e) => T(e, r)) : e.layers,
              assets: e.assets?.map((e) => {
                let t =
                  r.size > 0 && e.layers
                    ? { ...e, layers: e.layers.map((e) => T(e, r)) }
                    : e;
                if (!e.p || !n) return t;
                let i = e.p.split(`/`).at(-1),
                  a = n[e.p] ?? (i ? n[i] : void 0);
                return a ? { ...t, e: 1, p: a, u: `` } : t;
              }),
            };
      }));
  }))();
}
var O, k, A, j;
function M() {
  return (M = e(() => {
    ((O = `_surface_12gw2_1`),
      (k = `_animation_12gw2_73`),
      (A = `_animated_12gw2_78`),
      (j = { surface: O, animation: k, animated: A }));
  }))();
}
var N, P;
function F() {
  return (F = e(() => {
    ((N = o()),
      (P = (e, t) => {
        let [n, r] = (0, N.useState)();
        return (
          (0, N.useEffect)(() => {
            if (!t) return;
            let n = new AbortController();
            return (
              (async () => {
                for (let t = 0; t < 2; t += 1)
                  try {
                    let t = await fetch(e, { signal: n.signal });
                    if (!t.ok)
                      throw Error(
                        `Failed to load Lottie animation (${t.status}).`,
                      );
                    let i = await t.json();
                    n.signal.aborted ||
                      r({ data: i, status: `loaded`, url: e });
                    return;
                  } catch (i) {
                    if (n.signal.aborted) return;
                    t === 1 &&
                      (console.error(
                        `Failed to load Lottie animation "${e}" after retry.`,
                        i,
                      ),
                      r({ status: `failed`, url: e }));
                  }
              })(),
              () => n.abort()
            );
          }, [t, e]),
          n?.url === e ? n : void 0
        );
      }));
  }))();
}
var I, L, R, z, B, V;
function H() {
  return (H = e(() => {
    ((I = o()),
      w(),
      u(),
      D(),
      M(),
      F(),
      (L = s()),
      n(),
      (R = (0, I.lazy)(async () => {
        let e = (
          await i(
            () =>
              import(`./index.umd-513c5db43e17.js`).then((e) => t(e.default)),
            __vite__mapDeps([0, 1, 2, 3, 4]),
            import.meta.url,
          )
        ).default;
        return { default: e.default ?? e };
      })),
      (z = ({ ariaLabel: e, children: t }) =>
        (0, L.jsx)(`div`, {
          className: `flex h-full w-full items-center justify-center`,
          "data-learning-block-responsive-image": !0,
          "data-learning-block-responsive-lottie": !0,
          children: (0, L.jsx)(`div`, {
            "aria-label": e,
            className: j.surface,
            role: e ? `img` : void 0,
            children: t,
          }),
        })),
      (B = (0, I.memo)(function ({
        animationData: e,
        ariaLabel: t,
        assetsPath: n,
        frame: r,
        imageAssetUrls: i,
        textReplacements: a,
      }) {
        "use no forget";
        let o = (0, I.useRef)(null),
          s = (0, I.useMemo)(() => E(e, a, i), [e, i, a]),
          c = (0, I.useCallback)(() => {
            o.current?.goToAndStop(r, !0);
          }, [r]);
        return (
          (0, I.useEffect)(c, [c]),
          (0, L.jsx)(z, {
            ariaLabel: t,
            children: (0, L.jsx)(I.Suspense, {
              fallback: null,
              children: (0, L.jsx)(R, {
                animationData: s,
                "aria-hidden": `true`,
                assetsPath: n?.replace(/\/?$/, `/`),
                autoplay: !1,
                className: j.animation,
                loop: !1,
                lottieRef: o,
                onDOMLoaded: c,
              }),
            }),
          })
        );
      })),
      (V = ({
        animationUrl: e,
        ariaLabel: t,
        assetsPath: n,
        imageAssetUrls: r,
        mode: i = `animated`,
        textReplacements: a = {},
        thumbnailAssetKey: o,
        presentationMode: s = `standard`,
      }) => {
        "use forget";
        let c = s === `thumbnail`,
          l = P(e, !c),
          u = o ?? `learning-block-default-v1`;
        if (c) return (0, L.jsx)(C, { assetKey: u, ariaLabel: t });
        if (!l) return (0, L.jsx)(z, { ariaLabel: t });
        if (l.status === `failed`)
          return (0, L.jsx)(z, {
            children: (0, L.jsx)(C, { assetKey: u, ariaLabel: t }),
          });
        let f = l.data,
          p = {
            animationData: f,
            ariaLabel: t,
            assetsPath: n,
            imageAssetUrls: r,
            textReplacements: a,
          };
        if (i === `static`) return (0, L.jsx)(B, { ...p, frame: f.ip });
        let m = Math.max(f.fr, 1),
          h = f.ip,
          g = Math.max(h, f.op - 1);
        return (0, L.jsx)(`div`, {
          className: j.animated,
          "data-learning-block-responsive-lottie": !0,
          children: (0, L.jsx)(d, {
            durationSeconds: Math.max(f.op - h, 1) / m,
            loop: !1,
            timeStepSeconds: 1 / m,
            children: ({ time: e }) =>
              (0, L.jsx)(B, {
                ...p,
                frame: Math.min(h + Math.round(e * m), g),
              }),
          }),
        });
      }));
  }))();
}
export { H as n, V as t };
//# sourceMappingURL=responsive-lottie-visualization-3249109c874f.js.map
