const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./mapbox-canvas-afe5cab91d81.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./mapbox-gl-ddd5adc04d14.js",
      "./mapbox-gl-7b551759f7b8.js",
      "./mapbox-gl-c0657c087127.css",
      "./mapbox-canvas-e7f16ca8ef74.js",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./map.module-83918237c343.js",
      "./map-3fd5c9f71d81.css",
      "./business-4a38bd94ca2b.js",
      "./fallback-2805016279aa.js",
      "./app-primary-1a9a7a89414a.js",
      "./app-primary-547a6c7b4fb3.css",
      "./citation-pill-1ed11914aefb.js",
      "./emoji-regex-xs-ae6eb0becbe3.js",
      "./chatgpt-mapbox-4c824a19657c.js",
      "./mapbox-canvas-c4f60c3835e8.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $un as n,
  B5t as r,
  BPt as i,
  Bdn as a,
  Bft as o,
  Bvt as s,
  Dqt as c,
  GJt as l,
  Gdn as u,
  Gvt as d,
  HMt as f,
  Hcn as p,
  Hdn as m,
  Hpt as h,
  KJt as g,
  ME as _,
  Nin as v,
  O5t as y,
  Oin as b,
  PE as x,
  Qcn as S,
  Qun as C,
  Rdn as w,
  Rin as T,
  TE as E,
  Ucn as D,
  Vft as O,
  WMt as ee,
  Y5t as k,
  YMt as te,
  ZRt as A,
  ZS as j,
  _7t as ne,
  _tt as M,
  b7t as N,
  cfn as P,
  cft as F,
  dDt as re,
  eC as ie,
  eln as I,
  f7t as L,
  i7t as ae,
  ikt as R,
  jjt as z,
  k7t as B,
  kjt as V,
  kqt as oe,
  lkt as H,
  m7t as se,
  mkt as U,
  oft as ce,
  pDt as le,
  pkt as ue,
  qft as de,
  s7t as fe,
  sfn as W,
  tC as pe,
  udn as me,
  vYt as he,
  vtt as ge,
  wE as _e,
  y7t as ve,
  zPt as ye,
  zft as be,
  zpt as xe,
} from "./app-shared-122c56612a72.js";
import {
  $In as Se,
  $qt as Ce,
  C8 as we,
  Ckn as Te,
  D8 as Ee,
  DZt as De,
  E8 as Oe,
  Eot as ke,
  GFn as Ae,
  H8 as G,
  HIn as je,
  Is as Me,
  Ls as Ne,
  O8 as Pe,
  OZt as Fe,
  Qc as Ie,
  Qqt as Le,
  S8 as Re,
  T8 as ze,
  X6 as Be,
  XOn as Ve,
  Y6 as He,
  YOn as Ue,
  Yat as We,
  Zat as Ge,
  a9 as Ke,
  avn as qe,
  b8 as Je,
  do as Ye,
  fkn as Xe,
  ftt as Ze,
  ivn as Qe,
  lot as $e,
  m9 as et,
  nZt as tt,
  p9 as nt,
  po as rt,
  ptt as it,
  qFn as at,
  s9 as ot,
  sl as st,
  tZt as ct,
  w8 as lt,
  x8 as ut,
  y8 as dt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ef as ft,
  Xt as pt,
  Zt as mt,
  _t as ht,
  av as gt,
  cv as _t,
  gt as vt,
  iv as yt,
  lv as bt,
  ns as xt,
  ts as St,
  wf as Ct,
} from "./app-primary-1a9a7a89414a.js";
import { n as wt, t as Tt } from "./map-91ce3d95180d.js";
import { n as Et, t as Dt } from "./business-4a38bd94ca2b.js";
import { n as Ot, t as kt } from "./image-group-carousel-b1afad6f6d96.js";
import { a as At, n as jt } from "./metadata-5e12b335a2d7.js";
import {
  n as Mt,
  t as Nt,
} from "./use-chatgpt-composer-controller-2efee23098d6.js";
import { n as Pt, t as Ft } from "./chatgpt-entity-panel-22ba63ae5371.js";
import { n as It, t as Lt } from "./entity-sheet-header-24163a1f2132.js";
import { n as Rt, t as zt } from "./entity-actions-a60a31674655.js";
var Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    ((Bt = `_captionBlur_1831b_1`), (Vt = { captionBlur: Bt }));
  }))();
}
function Ut(e) {
  let n = (0, qt.c)(33),
    {
      cards: r,
      isPending: i,
      isError: a,
      disabled: o,
      shouldBlockExternalEgress: s,
      conversationId: c,
      onRetry: u,
      onSelect: d,
    } = e,
    f = se(l),
    p = (0, Jt.useId)(),
    m = (0, Jt.useRef)(null),
    h;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = new Set()), (n[0] = h))
    : (h = n[0]);
  let g = (0, Jt.useRef)(h),
    y;
  n[1] !== c || n[2] !== f
    ? ((y = () => {
        if (m.current == null) return;
        let e = new IntersectionObserver((e) => {
          for (let n of e) {
            let e = n.target.getAttribute(`data-card-id`);
            n.isIntersecting &&
              e != null &&
              !g.current.has(e) &&
              (g.current.add(e),
              t(f, Je, {
                conversationId: c,
                messageId: `local-places-preview`,
              }));
          }
        });
        for (let t of m.current.querySelectorAll(`[data-card-id]`))
          e.observe(t);
        return () => e.disconnect();
      }),
      (n[1] = c),
      (n[2] = f),
      (n[3] = y))
    : (y = n[3]);
  let b;
  if (
    (n[4] !== r || n[5] !== c || n[6] !== i || n[7] !== f
      ? ((b = [r, c, i, f]),
        (n[4] = r),
        (n[5] = c),
        (n[6] = i),
        (n[7] = f),
        (n[8] = b))
      : (b = n[8]),
    (0, Jt.useEffect)(y, b),
    !i && !a && r?.length === 0)
  )
    return null;
  let x = i || void 0,
    S;
  n[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, K.jsx)(v, {
        id: `chatgpt.local_home.for_you_section.heading.accessible_title`,
        defaultMessage: `Prompt suggestions`,
        description: `Visually hidden heading for the Maps prompt-suggestion card grid`,
      })),
      (n[9] = S))
    : (S = n[9]);
  let C;
  n[10] === p
    ? (C = n[11])
    : ((C = (0, K.jsx)(`h2`, { id: p, className: `sr-only`, children: S })),
      (n[10] = p),
      (n[11] = C));
  let w;
  n[12] === i
    ? (w = n[13])
    : ((w = i
        ? (0, K.jsxs)(`div`, {
            role: `status`,
            className: `grid w-full grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4`,
            children: [
              (0, K.jsx)(`span`, {
                className: `sr-only`,
                children: (0, K.jsx)(v, {
                  id: `chatgpt.local_home.for_you_section.loading.prompt_suggestions.aria_label`,
                  defaultMessage: `Loading prompt suggestions`,
                  description: `Accessible status while Maps prompt-suggestion cards load`,
                }),
              }),
              Array.from({ length: 6 }, Wt),
            ],
          })
        : null),
      (n[12] = i),
      (n[13] = w));
  let T;
  n[14] !== a || n[15] !== u
    ? ((T = a
        ? (0, K.jsxs)(`div`, {
            role: `alert`,
            children: [
              (0, K.jsx)(v, {
                id: `maps.home.error`,
                defaultMessage: `Couldn't load recommendations`,
                description: `Error loading Maps recommendations`,
              }),
              (0, K.jsx)(_, {
                color: `secondary`,
                onClick: u,
                children: (0, K.jsx)(v, {
                  id: `maps.home.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading Maps recommendations`,
                }),
              }),
            ],
          })
        : null),
      (n[14] = a),
      (n[15] = u),
      (n[16] = T))
    : (T = n[16]);
  let E;
  n[17] !== r || n[18] !== o || n[19] !== i || n[20] !== d || n[21] !== s
    ? ((E =
        !i &&
        r?.map((e, t) =>
          (0, K.jsx)(
            `div`,
            {
              role: `listitem`,
              className: `min-w-0`,
              children: (0, K.jsxs)(`button`, {
                "data-card-id": e.id,
                type: `button`,
                className: `relative aspect-3/4 w-full cursor-interaction overflow-hidden rounded-2xl bg-media-background text-start select-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none disabled:cursor-default disabled:opacity-70`,
                disabled: o,
                onClick: () => d(e),
                children: [
                  s
                    ? null
                    : (0, K.jsx)(
                        Gt,
                        { urls: e.image_urls, eager: t < 2 },
                        JSON.stringify(e.image_urls),
                      ),
                  (0, K.jsxs)(`div`, {
                    className: `pointer-events-none absolute inset-x-0 bottom-0 flex min-h-14 items-end rounded-b-[inherit] pt-8`,
                    children: [
                      (0, K.jsx)(`div`, {
                        "aria-hidden": `true`,
                        className: `absolute inset-0 rounded-[inherit] bg-linear-to-t from-media-background/80 via-media-background/30 to-transparent`,
                      }),
                      (0, K.jsx)(`h3`, {
                        dir: `auto`,
                        className: `relative m-0 line-clamp-2 w-full px-3 pb-3 text-start text-sm leading-5 font-medium wrap-break-word text-media-foreground [text-box-trim:trim-both]`,
                        children: e.secondary_title || e.primary_title,
                      }),
                    ],
                  }),
                ],
              }),
            },
            e.id,
          ),
        )),
      (n[17] = r),
      (n[18] = o),
      (n[19] = i),
      (n[20] = d),
      (n[21] = s),
      (n[22] = E))
    : (E = n[22]);
  let D;
  n[23] !== p || n[24] !== E
    ? ((D = (0, K.jsx)(`div`, {
        ref: m,
        role: `list`,
        "aria-labelledby": p,
        className: `grid w-full grid-cols-2 gap-3 lg:grid-cols-3 lg:gap-4`,
        children: E,
      })),
      (n[23] = p),
      (n[24] = E),
      (n[25] = D))
    : (D = n[25]);
  let O;
  return (
    n[26] !== p ||
    n[27] !== D ||
    n[28] !== x ||
    n[29] !== C ||
    n[30] !== w ||
    n[31] !== T
      ? ((O = (0, K.jsxs)(`section`, {
          className: `min-w-0`,
          "aria-labelledby": p,
          "aria-busy": x,
          children: [C, w, T, D],
        })),
        (n[26] = p),
        (n[27] = D),
        (n[28] = x),
        (n[29] = C),
        (n[30] = w),
        (n[31] = T),
        (n[32] = O))
      : (O = n[32]),
    O
  );
}
function Wt(e, t) {
  return (0, K.jsx)(
    `div`,
    {
      className: `aspect-3/4 min-w-0 overflow-hidden rounded-2xl bg-surface-secondary`,
      "aria-hidden": `true`,
      children: (0, K.jsx)(Ae, { size: `fill` }),
    },
    t,
  );
}
function Gt(e) {
  let t = (0, qt.c)(3),
    { urls: n, eager: r } = e,
    [i, a] = (0, Jt.useState)(0),
    o = n[i],
    s;
  return (
    t[0] !== r || t[1] !== o
      ? ((s =
          o == null
            ? null
            : (0, K.jsxs)(K.Fragment, {
                children: [
                  (0, K.jsx)(`img`, {
                    className: `absolute inset-0 size-full rounded-[inherit] object-cover`,
                    src: o,
                    alt: ``,
                    fetchPriority: r ? `high` : `auto`,
                    loading: r ? `eager` : `lazy`,
                    decoding: `async`,
                    onError: () => a(Kt),
                  }),
                  (0, K.jsx)(`div`, {
                    "aria-hidden": `true`,
                    className: p(
                      `pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]`,
                      Vt.captionBlur,
                    ),
                    children: (0, K.jsx)(`img`, {
                      className: `size-full object-cover blur-sm`,
                      src: o,
                      alt: ``,
                      loading: r ? `eager` : `lazy`,
                      decoding: `async`,
                    }),
                  }),
                ],
              })),
        (t[0] = r),
        (t[1] = o),
        (t[2] = s))
      : (s = t[2]),
    s
  );
}
function Kt(e) {
  return e + 1;
}
var qt, Jt, K;
function Yt() {
  return (Yt = e(() => {
    ((qt = W()),
      G(),
      D(),
      L(),
      (Jt = P()),
      b(),
      x(),
      at(),
      A(),
      g(),
      Ht(),
      (K = I()));
  }))();
}
async function Xt(e, t, n) {
  if (e.length === 0 || /^en(?:[-_]|$)/i.test(t)) return e;
  let r = [];
  for (let i = 0; i < e.length; i += 3) r.push(Zt(e.slice(i, i + 3), t, n));
  return (await Promise.all(r)).flat();
}
async function Zt(e, t, n) {
  let r = e.flatMap(({ secondary_title: e, prompt: t }) => [e, t]),
    i;
  try {
    ({ text: i } = await s.safePost(`/translation-block/translate`, {
      requestBody: {
        text: r.map((e, t) => `[${t}] ${e}`).join(`
`),
        targetLanguageCode: t,
      },
      signal: n,
    }));
  } catch (t) {
    if (en(t, n)) throw t;
    return e;
  }
  let a = Qt(i, r.length);
  return a == null
    ? e.length > 1
      ? (await Promise.all(e.map((e) => Zt([e], t, n)))).flat()
      : Promise.all(e.map((e) => $t(e, t, n)))
    : e.map((e, t) => ({
        ...e,
        secondary_title: a[t * 2] ?? e.secondary_title,
        prompt: a[t * 2 + 1] ?? e.prompt,
      }));
}
function Qt(e, t) {
  let n = [...e.matchAll(/^\[(\d+)\][ \t]*/gm)];
  if (n.length !== t || n.some((e, t) => e[1] !== String(t))) return null;
  let r = n.map((t, r) => {
    let i = (t.index ?? 0) + t[0].length,
      a = n[r + 1]?.index ?? e.length;
    return e.slice(i, a).trim();
  });
  return r.every(Boolean) ? r : null;
}
async function $t(e, t, n) {
  let r = await Promise.all(
    [e.secondary_title, e.prompt].map(async (e) => {
      try {
        let { text: r } = await s.safePost(`/translation-block/translate`, {
          requestBody: { text: e, targetLanguageCode: t },
          signal: n,
        });
        return r.trim() || e;
      } catch (t) {
        if (en(t, n)) throw t;
        return e;
      }
    }),
  );
  return {
    ...e,
    secondary_title: r[0] ?? e.secondary_title,
    prompt: r[1] ?? e.prompt,
  };
}
function en(e, t) {
  return t.aborted || (e instanceof Error && e.name === `AbortError`);
}
var tn, nn;
function rn() {
  return (rn = e(() => {
    (L(),
      Te(),
      me(),
      U(),
      d(),
      O(),
      ye(),
      g(),
      (tn = w({
        entity_data: a(m(), u()),
        notes: m().nullish(),
        entity_category: m().nullish(),
        extra_params: a(m(), u()).nullish(),
      })),
      (nn = B(l, (e, { get: t }) => {
        let n = t(R),
          r = t(H),
          a = t(i).locale;
        return {
          queryKey: [`maps-home`, n, r, a, e],
          enabled: n != null && r != null,
          staleTime: 0,
          refetchOnMount: !0,
          refetchOnWindowFocus: !0,
          refetchOnReconnect: `always`,
          queryFn: async ({ signal: e }) => {
            let t = await s.safeGet(`/local/home`, {
                additionalHeaders: {
                  "ChatGPT-Account-ID": n ?? ``,
                  "oai-language": a,
                  ...be(n),
                },
                signal: e,
              }),
              r = t.nearby_entities.flatMap((e) => {
                let t = tn.safeParse(e);
                if (!t.success) return [];
                let n = t.data.entity_data,
                  r = { ...t.data.extra_params };
                for (let e of [
                  `location`,
                  `address`,
                  `entity_key`,
                  `entity_lookup_id`,
                ])
                  r[e] == null && n[e] != null && (r[e] = n[e]);
                return (
                  r.entity_key ??
                    ((r.provider = r.provider ?? n.provider),
                    (r.business_id = r.business_id ?? n.id)),
                  Xe({
                    type: `businesses_map`,
                    businesses: [
                      {
                        ...t.data.entity_data,
                        notes: t.data.notes,
                        category: t.data.entity_category,
                        extra_params: r,
                      },
                    ],
                  })
                );
              });
            return {
              cards: await Xt(
                t.personalized_prompts.map((e) => ({
                  ...e,
                  secondary_title: e.secondary_title || e.primary_title,
                })),
                a,
                e,
              ),
              places: r,
              mapCenter: t.map_center,
            };
          },
        };
      })));
  }))();
}
var q, an;
function on() {
  return (on = e(() => {
    (P(),
      (q = I()),
      (an = (e) =>
        (0, q.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 24,
          height: 24,
          fill: `none`,
          viewBox: `0 0 24 24`,
          ...e,
          children: [
            (0, q.jsx)(`path`, {
              fill: `#fff`,
              d: `M9.012 17.15c.917.533 1.913.8 2.988.8a5.771 5.771 0 0 0 2.975-.8 5.978 5.978 0 0 0 2.162-2.162c.534-.917.8-1.913.8-2.988a5.771 5.771 0 0 0-.8-2.975 5.978 5.978 0 0 0-2.162-2.163 5.77 5.77 0 0 0-2.975-.8c-1.075 0-2.07.267-2.988.8A5.978 5.978 0 0 0 6.85 9.025 5.77 5.77 0 0 0 6.05 12c0 1.075.267 2.07.8 2.988a5.978 5.978 0 0 0 2.162 2.162Z`,
            }),
            (0, q.jsx)(`path`, { fill: `#fff`, d: `M13 21V3h-2v18h2Z` }),
            (0, q.jsx)(`path`, {
              fill: `#fff`,
              d: `M21 16.887 3 9.25V7.075l18 7.65v2.162Z`,
            }),
            (0, q.jsx)(`path`, {
              fill: `#F3BF36`,
              d: `M21 16.888V17c0 .775-.171 1.467-.513 2.075a3.576 3.576 0 0 1-1.412 1.425c-.608.333-1.3.5-2.075.5h-4v-3.135a5.714 5.714 0 0 0 1.975-.715 5.965 5.965 0 0 0 2.032-1.957L21 16.888Z`,
            }),
            (0, q.jsx)(`path`, {
              fill: `#FF92CF`,
              d: `m3 9.25 3.212 1.362A5.979 5.979 0 0 0 6.05 12c0 1.075.266 2.07.8 2.987a5.981 5.981 0 0 0 2.163 2.163c.625.364 1.288.6 1.987.716V21H7c-.775 0-1.467-.167-2.075-.5A3.66 3.66 0 0 1 3.5 19.075c-.333-.608-.5-1.3-.5-2.075V9.25Z`,
            }),
            (0, q.jsx)(`path`, {
              fill: `#8AD56F`,
              d: `M11 6.146c-.7.115-1.362.352-1.987.716a5.966 5.966 0 0 0-2.008 1.915L3 7.075V7c0-.775.167-1.467.5-2.075a3.575 3.575 0 0 1 1.425-1.412C5.533 3.17 6.225 3 7 3h4v3.146ZM17 3c.775 0 1.467.171 2.075.513a3.493 3.493 0 0 1 1.412 1.412C20.83 5.533 21 6.225 21 7v7.725l-3.218-1.368c.101-.437.155-.89.155-1.357a5.77 5.77 0 0 0-.8-2.975 5.981 5.981 0 0 0-2.162-2.163A5.716 5.716 0 0 0 13 6.146V3h4Z`,
            }),
            (0, q.jsx)(`path`, {
              fill: `#68C4FF`,
              d: `M10.012 15.425A3.92 3.92 0 0 0 12 15.95a3.85 3.85 0 0 0 1.975-.525 3.993 3.993 0 0 0 1.425-1.438c.358-.608.537-1.27.537-1.987a3.78 3.78 0 0 0-.537-1.975A3.895 3.895 0 0 0 13.975 8.6 3.78 3.78 0 0 0 12 8.063a3.85 3.85 0 0 0-1.988.537 3.99 3.99 0 0 0-1.437 1.425A3.85 3.85 0 0 0 8.05 12c0 .717.175 1.38.525 1.988a4.09 4.09 0 0 0 1.438 1.437Z`,
            }),
          ],
        })));
  }))();
}
var J, sn;
function cn() {
  return (cn = e(() => {
    (P(),
      (J = I()),
      (sn = (e) =>
        (0, J.jsxs)(`svg`, {
          xmlns: `http://www.w3.org/2000/svg`,
          width: 24,
          height: 24,
          fill: `none`,
          viewBox: `0 0 24 24`,
          ...e,
          children: [
            (0, J.jsx)(`path`, {
              fill: `#fff`,
              d: `M9.012 17.15c.917.533 1.913.8 2.988.8a5.771 5.771 0 0 0 2.975-.8 5.978 5.978 0 0 0 2.162-2.162c.534-.917.8-1.913.8-2.988a5.771 5.771 0 0 0-.8-2.975 5.978 5.978 0 0 0-2.162-2.163 5.77 5.77 0 0 0-2.975-.8c-1.075 0-2.07.267-2.988.8A5.978 5.978 0 0 0 6.85 9.025 5.77 5.77 0 0 0 6.05 12c0 1.075.267 2.07.8 2.988a5.978 5.978 0 0 0 2.162 2.162Z`,
            }),
            (0, J.jsx)(`path`, { fill: `#fff`, d: `M13 21V3h-2v18h2Z` }),
            (0, J.jsx)(`path`, {
              fill: `#fff`,
              d: `M21 16.887 3 9.25V7.075l18 7.65v2.162Z`,
            }),
            (0, J.jsx)(`path`, {
              fill: `#FFC93C`,
              d: `M21 16.888V17c0 .775-.171 1.467-.513 2.075a3.576 3.576 0 0 1-1.412 1.425c-.608.333-1.3.5-2.075.5h-4v-3.135a5.714 5.714 0 0 0 1.975-.715 5.965 5.965 0 0 0 2.032-1.957L21 16.888Z`,
            }),
            (0, J.jsx)(`path`, {
              fill: `#FF8BC9`,
              d: `m3 9.25 3.212 1.362A5.979 5.979 0 0 0 6.05 12c0 1.075.266 2.07.8 2.987a5.981 5.981 0 0 0 2.163 2.163c.625.364 1.288.6 1.987.716V21H7c-.775 0-1.467-.167-2.075-.5A3.66 3.66 0 0 1 3.5 19.075c-.333-.608-.5-1.3-.5-2.075V9.25Z`,
            }),
            (0, J.jsx)(`path`, {
              fill: `#7DCC60`,
              d: `M11 6.146c-.7.115-1.362.352-1.987.716a5.966 5.966 0 0 0-2.008 1.915L3 7.075V7c0-.775.167-1.467.5-2.075a3.575 3.575 0 0 1 1.425-1.412C5.533 3.17 6.225 3 7 3h4v3.146ZM17 3c.775 0 1.467.171 2.075.513a3.493 3.493 0 0 1 1.412 1.412C20.83 5.533 21 6.225 21 7v7.725l-3.218-1.368c.101-.437.155-.89.155-1.357a5.77 5.77 0 0 0-.8-2.975 5.981 5.981 0 0 0-2.162-2.163A5.716 5.716 0 0 0 13 6.146V3h4Z`,
            }),
            (0, J.jsx)(`path`, {
              fill: `#2E9EFF`,
              d: `M10.012 15.425A3.92 3.92 0 0 0 12 15.95a3.85 3.85 0 0 0 1.975-.525 3.993 3.993 0 0 0 1.425-1.438c.358-.608.537-1.27.537-1.987a3.78 3.78 0 0 0-.537-1.975A3.895 3.895 0 0 0 13.975 8.6 3.78 3.78 0 0 0 12 8.063a3.85 3.85 0 0 0-1.988.537 3.99 3.99 0 0 0-1.437 1.425A3.85 3.85 0 0 0 8.05 12c0 .717.175 1.38.525 1.988a4.09 4.09 0 0 0 1.438 1.437Z`,
            }),
          ],
        })));
  }))();
}
function ln(e) {
  let t = (0, un.c)(20),
    { locating: n, onEnableLocation: r, onMinimize: i } = e,
    a = T(),
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a.formatMessage({
        id: `chatgpt.local_home.map.location_prompt.close_button.aria_label`,
        defaultMessage: `Minimize location prompt`,
        description: `Accessible label for the close button on the Maps location prompt. Minimizing reveals the interactive map and moves the location suggestion into a small banner above it.`,
      })),
      (t[0] = a),
      (t[1] = o));
  let s;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Y.jsx)(M, {})), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== i || t[4] !== o
    ? ((c = (0, Y.jsx)(_, {
        className: `absolute end-4 top-4`,
        "aria-label": o,
        color: `secondary`,
        size: `iconCircle`,
        radius: `full`,
        onClick: i,
        children: s,
      })),
      (t[3] = i),
      (t[4] = o),
      (t[5] = c))
    : (c = t[5]);
  let l, u;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Y.jsx)(sn, {
        className: `size-11 max-lg:size-8 dark:hidden`,
        "aria-hidden": `true`,
      })),
      (u = (0, Y.jsx)(an, {
        className: `hidden size-11 max-lg:size-8 dark:block`,
        "aria-hidden": `true`,
      })),
      (t[6] = l),
      (t[7] = u))
    : ((l = t[6]), (u = t[7]));
  let d;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Y.jsx)(`h2`, {
        className: `text-2xl leading-8 font-semibold text-default max-lg:text-lg max-lg:leading-6`,
        children: (0, Y.jsx)(v, {
          id: `chatgpt.local_home.map.location_prompt.title`,
          defaultMessage: `A new way to discover places`,
          description: `Inviting headline over the map on the Maps discovery page when the user has not shared precise location. It introduces nearby recommendations.`,
        }),
      })),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Y.jsx)(`p`, {
        className: `text-sm leading-6 text-secondary max-lg:text-xs max-lg:leading-4`,
        children: (0, Y.jsx)(v, {
          id: `chatgpt.local_home.map.location_prompt.description`,
          defaultMessage: `Share location to ask Chat about what's around you, like place recommendations, news, and weather`,
          description: `Supporting text over the map on the Maps discovery page when precise location is unavailable. It explains the benefits of sharing location. Chat refers to ChatGPT; the text may wrap onto multiple lines.`,
        }),
      })),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === a
    ? (p = t[11])
    : ((p = a.formatMessage({
        id: `chatgpt.local_home.map.location_prompt.button.aria_label`,
        defaultMessage: `Turn on precise location to discover places`,
        description: `Accessible label for the Turn on button over the Maps discovery map. It asks for device permission to share precise location for nearby recommendations.`,
      })),
      (t[10] = a),
      (t[11] = p));
  let m;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Y.jsx)(v, {
        id: `chatgpt.local_home.map.location_prompt.button.label`,
        defaultMessage: `Turn on`,
        description: `Short primary button label over the Maps discovery map. Activating it asks the user to share precise location for nearby information.`,
      })),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] !== n || t[14] !== r || t[15] !== p
    ? ((h = (0, Y.jsxs)(`div`, {
        className: `flex max-w-lg flex-col items-center gap-2`,
        children: [
          l,
          u,
          d,
          f,
          (0, Y.jsx)(_, {
            className: `mt-4 max-lg:mt-1`,
            "aria-label": p,
            "aria-busy": n,
            color: `primary`,
            size: `workNux`,
            radius: `full`,
            loading: n,
            onClick: r,
            children: m,
          }),
        ],
      })),
      (t[13] = n),
      (t[14] = r),
      (t[15] = p),
      (t[16] = h))
    : (h = t[16]);
  let g;
  return (
    t[17] !== h || t[18] !== c
      ? ((g = (0, Y.jsxs)(`div`, {
          className: `relative col-start-1 row-start-1 flex min-h-80 items-center justify-center bg-surface/80 px-6 py-16 text-center select-none`,
          children: [c, h],
        })),
        (t[17] = h),
        (t[18] = c),
        (t[19] = g))
      : (g = t[19]),
    g
  );
}
var un, Y;
function dn() {
  return (dn = e(() => {
    ((un = W()), b(), x(), ge(), on(), cn(), (Y = I()));
  }))();
}
function fn(e) {
  let n = (0, mn.c)(21),
    { places: r, mapCenter: i, conversationId: a, impressionsEnabled: o } = e,
    s = se(l),
    [c, u] = (0, X.useState)(!1),
    [d, f] = (0, X.useState)(!1),
    p = (0, X.useRef)(null),
    m,
    h;
  (n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = () => {
        if (p.current == null) return;
        let e = new IntersectionObserver((t) => {
          t.some(pn) && (f(!0), e.disconnect());
        });
        return (e.observe(p.current), () => e.disconnect());
      }),
      (h = []),
      (n[0] = m),
      (n[1] = h))
    : ((m = n[0]), (h = n[1])),
    (0, X.useEffect)(m, h));
  let g = (0, X.useRef)(!1),
    _;
  n[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = new Set()), (n[2] = _))
    : (_ = n[2]);
  let v = (0, X.useRef)(_),
    y;
  n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = new Set()), (n[3] = y))
    : (y = n[3]);
  let b = (0, X.useRef)(y),
    x,
    S;
  (n[4] !== a || n[5] !== o || n[6] !== r || n[7] !== c || n[8] !== s
    ? ((x = () => {
        if (!c || !o) return;
        let e = { conversationId: a, messageId: `local-places-preview` };
        g.current || ((g.current = !0), t(s, Ee, e));
        for (let n of r) {
          let r = typeof n.id == `string` ? n.id : n.name;
          v.current.has(r) || (v.current.add(r), t(s, Oe, e));
        }
      }),
      (S = [c, o, r, s, a]),
      (n[4] = a),
      (n[5] = o),
      (n[6] = r),
      (n[7] = c),
      (n[8] = s),
      (n[9] = x),
      (n[10] = S))
    : ((x = n[9]), (S = n[10])),
    (0, X.useEffect)(x, S));
  let C;
  n[11] !== a ||
  n[12] !== d ||
  n[13] !== o ||
  n[14] !== i ||
  n[15] !== r ||
  n[16] !== c ||
  n[17] !== s
    ? ((C = d
        ? (0, hn.jsx)(Tt, {
            contentReferenceIndex: 0,
            enableFullscreen: !1,
            showEmptyMap: !0,
            ignoreCoordinateOutliers: !0,
            fallbackCenter:
              i == null ? void 0 : { lat: i.latitude, lng: i.longitude },
            reference: { type: `businesses_map`, businesses: r },
            events: {
              onReady: () => u(!0),
              onMapClick: () => {
                t(s, lt, {
                  conversationId: a,
                  messageId: `local-places-preview`,
                });
              },
              onPinClick: () => {
                t(s, ze, {
                  conversationId: a,
                  messageId: `local-places-preview`,
                });
              },
              onCardClick: () => {
                t(s, Re, {
                  conversationId: a,
                  messageId: `local-places-preview`,
                });
              },
              onCardsShown:
                c && o
                  ? (e) => {
                      for (let n of e) {
                        let e = typeof n.id == `string` ? n.id : n.name;
                        b.current.has(e) ||
                          (b.current.add(e),
                          t(s, we, {
                            conversationId: a,
                            messageId: `local-places-preview`,
                          }));
                      }
                    }
                  : void 0,
            },
          })
        : null),
      (n[11] = a),
      (n[12] = d),
      (n[13] = o),
      (n[14] = i),
      (n[15] = r),
      (n[16] = c),
      (n[17] = s),
      (n[18] = C))
    : (C = n[18]);
  let w;
  return (
    n[19] === C
      ? (w = n[20])
      : ((w = (0, hn.jsx)(`div`, {
          ref: p,
          className: `min-h-40`,
          children: C,
        })),
        (n[19] = C),
        (n[20] = w)),
    w
  );
}
function pn(e) {
  return e.isIntersecting;
}
var mn, X, hn;
function gn() {
  return (gn = e(() => {
    ((mn = W()), G(), L(), (X = P()), wt(), A(), g(), (hn = I()));
  }))();
}
function _n(e) {
  return e === `banner`
    ? _t.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_BANNER
    : _t.CHATGPT_PRECISE_LOCATION_ENTRY_POINT_FULLSCREEN_MAP;
}
function vn() {
  return (vn = e(() => {
    bt();
  }))();
}
var yn;
function bn() {
  return (bn = e(() => {
    (L(),
      U(),
      d(),
      ye(),
      g(),
      z(),
      (yn = B(l, (e, { get: t }) => {
        let n = t(R),
          r = t(H),
          a = t(i).locale,
          o = t(ue) && n != null && r != null;
        return {
          queryKey: [`shared-maps-place`, n, r, a, e, o],
          enabled: o,
          staleTime: 0,
          gcTime: 0,
          retry: !1,
          queryFn: async ({ signal: t }) => {
            if (!o || !/^lbe1_[A-Za-z0-9_-]{24}$/.test(e)) return null;
            try {
              let r = await s.safeGet(`/local/entities/{entity_id}`, {
                parameters: { path: { entity_id: e } },
                additionalHeaders: {
                  "ChatGPT-Account-ID": n ?? ``,
                  "oai-language": a,
                },
                signal: t,
              });
              return r.entity_id !== e ||
                r.business.id !== e ||
                (r.business.entity_lookup_id != null &&
                  r.business.entity_lookup_id !== e)
                ? null
                : r.business;
            } catch (e) {
              if (e instanceof V && e.status === 404) return null;
              throw e;
            }
          },
        };
      })));
  }))();
}
function xn(e) {
  let t = (0, Mn.c)(65),
    { entityId: n, onClose: r } = e,
    i = ae(),
    a = T(),
    [o] = (0, Nn.useState)(xe),
    s = (0, Nn.useContext)(Me),
    l = ne(Qe, o),
    { data: u, isPending: d, isError: f, refetch: p } = ne(yn, n),
    m = !l && s !== `restricted`,
    h;
  t[0] === u
    ? (h = t[1])
    : ((h =
        u == null
          ? []
          : [
              ...new Set(
                [
                  We(u),
                  ...(u.selected_images?.map(Tn) ?? []),
                  ...(u.image_urls ?? []),
                  ...(u.reconciled_thumbnails?.map(wn) ?? []),
                  u.image_url,
                ].flatMap(Cn),
              ),
            ].slice(0, 20)),
      (t[0] = u),
      (t[1] = h));
  let g = h,
    b = m && g.length > 0,
    x;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = []), (t[2] = x))
    : (x = t[2]);
  let S;
  t[3] !== o || t[4] !== l
    ? ((S = {
        conversationId: o,
        conversationOrigin: null,
        contentReferences: x,
        hostId: c,
        isStreaming: !1,
        shouldBlockExternalEgress: l,
        turnId: void 0,
      }),
      (t[3] = o),
      (t[4] = l),
      (t[5] = S))
    : (S = t[5]);
  let C = m ? `allow` : `restricted`,
    w;
  t[6] === r
    ? (w = t[7])
    : ((w = (e) => {
        e || r();
      }),
      (t[6] = r),
      (t[7] = w));
  let E;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = { "aria-describedby": void 0 }), (t[8] = E))
    : (E = t[8]);
  let D = b ? `absolute inset-x-0 top-0 z-10` : `-mx-6`,
    O;
  t[9] === a
    ? (O = t[10])
    : ((O = a.formatMessage({
        id: `maps.shared.close`,
        defaultMessage: `Close place`,
        description: `Close the shared place details and return to the Maps or Chat landing page beneath them`,
      })),
      (t[9] = a),
      (t[10] = O));
  let ee;
  t[11] !== u || t[12] !== o || t[13] !== n || t[14] !== m || t[15] !== i
    ? ((ee =
        u == null
          ? void 0
          : (0, Z.jsx)(zt, {
              conversationId: o,
              messageId: void 0,
              place: {
                ...u,
                category: `local_business`,
                extra_params: { entity_lookup_id: n, address: u.address },
              },
              sharedEntityId: n,
              shouldBlockExternalEgress: !m,
              surface: `map_card`,
              allowSavedEntitiesLayerFallback: !0,
              onOpenLibrary: (e) =>
                void i(
                  De(
                    ke({
                      basePath: `/library`,
                      directoryId: e,
                      tab: e == null ? `favorites` : `all`,
                      search: ``,
                      categories: [],
                      sources: [],
                    }),
                    `banner`,
                  ),
                ),
            })),
      (t[11] = u),
      (t[12] = o),
      (t[13] = n),
      (t[14] = m),
      (t[15] = i),
      (t[16] = ee))
    : (ee = t[16]);
  let k;
  t[17] !== b || t[18] !== r || t[19] !== O || t[20] !== ee
    ? ((k = (0, Z.jsx)(Lt, {
        isTransparent: b,
        onClose: r,
        autoFocusClose: !0,
        closeLabel: O,
        leadingAction: ee,
      })),
      (t[17] = b),
      (t[18] = r),
      (t[19] = O),
      (t[20] = ee),
      (t[21] = k))
    : (k = t[21]);
  let te;
  t[22] !== k || t[23] !== D
    ? ((te = (0, Z.jsx)(`div`, { className: D, children: k })),
      (t[22] = k),
      (t[23] = D),
      (t[24] = te))
    : (te = t[24]);
  let A;
  t[25] !== o || t[26] !== b || t[27] !== g
    ? ((A = b
        ? (0, Z.jsx)(kt, {
            conversationId: y(`chatgpt:${o}`),
            presentation: `dialog`,
            images: g.map(Sn),
          })
        : null),
      (t[25] = o),
      (t[26] = b),
      (t[27] = g),
      (t[28] = A))
    : (A = t[28]);
  let M;
  t[29] === u?.name
    ? (M = t[30])
    : ((M =
        u?.name ??
        (0, Z.jsx)(v, {
          id: `maps.shared.title`,
          defaultMessage: `Place details`,
          description: `Accessible title of the shared place dialog while the business is loading or unavailable`,
        })),
      (t[29] = u?.name),
      (t[30] = M));
  let N;
  t[31] === M
    ? (N = t[32])
    : ((N = (0, Z.jsx)(ie, {
        className: `pt-6 text-heading-lg leading-tight font-semibold break-words`,
        children: M,
      })),
      (t[31] = M),
      (t[32] = N));
  let P;
  t[33] !== te || t[34] !== A || t[35] !== N
    ? ((P = (0, Z.jsxs)(`div`, {
        className: `relative shrink-0 px-6`,
        children: [te, A, N],
      })),
      (t[33] = te),
      (t[34] = A),
      (t[35] = N),
      (t[36] = P))
    : (P = t[36]);
  let F;
  t[37] === d
    ? (F = t[38])
    : ((F = d ? (0, Z.jsx)(Le, { debugName: `Shared Maps place` }) : null),
      (t[37] = d),
      (t[38] = F));
  let re;
  t[39] !== f || t[40] !== p
    ? ((re = f
        ? (0, Z.jsxs)(`div`, {
            role: `alert`,
            className: `flex flex-col items-start gap-3`,
            children: [
              (0, Z.jsx)(v, {
                id: `maps.shared.error`,
                defaultMessage: `Couldn't load this place`,
                description: `Error loading the place linked in a shared Maps URL`,
              }),
              (0, Z.jsx)(_, {
                color: `secondary`,
                onClick: () => void p(),
                children: (0, Z.jsx)(v, {
                  id: `maps.shared.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry loading a shared Maps place after a request fails`,
                }),
              }),
            ],
          })
        : null),
      (t[39] = f),
      (t[40] = p),
      (t[41] = re))
    : (re = t[41]);
  let I;
  t[42] !== u || t[43] !== f || t[44] !== d
    ? ((I =
        !d && !f && u == null
          ? (0, Z.jsx)(`p`, {
              role: `status`,
              children: (0, Z.jsx)(v, {
                id: `maps.shared.notFound`,
                defaultMessage: `This place is unavailable`,
                description: `The shared Maps place does not exist or its link is invalid`,
              }),
            })
          : null),
      (t[42] = u),
      (t[43] = f),
      (t[44] = d),
      (t[45] = I))
    : (I = t[45]);
  let L;
  t[46] !== u || t[47] !== f || t[48] !== m
    ? ((L =
        !f && u != null
          ? (0, Z.jsxs)(Z.Fragment, {
              children: [
                (0, Z.jsx)(jt, {
                  business: u,
                  readOnly: !0,
                  fullWidth: !0,
                  showTitle: !1,
                }),
                m ? (0, Z.jsx)(En, { business: u }) : null,
              ],
            })
          : null),
      (t[46] = u),
      (t[47] = f),
      (t[48] = m),
      (t[49] = L))
    : (L = t[49]);
  let R;
  t[50] !== F || t[51] !== re || t[52] !== I || t[53] !== L
    ? ((R = (0, Z.jsxs)(`div`, {
        className: `flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-6 py-6 [overflow-anchor:none]`,
        children: [F, re, I, L],
      })),
      (t[50] = F),
      (t[51] = re),
      (t[52] = I),
      (t[53] = L),
      (t[54] = R))
    : (R = t[54]);
  let z;
  t[55] !== P || t[56] !== R || t[57] !== w
    ? ((z = (0, Z.jsxs)(j, {
        open: !0,
        onOpenChange: w,
        variant: `mediaDetail`,
        size: `xwideTall`,
        contentClassName: `flex flex-col`,
        showDialogClose: !1,
        contentProps: E,
        children: [P, R],
      })),
      (t[55] = P),
      (t[56] = R),
      (t[57] = w),
      (t[58] = z))
    : (z = t[58]);
  let B;
  t[59] !== z || t[60] !== C
    ? ((B = (0, Z.jsx)(Me, { value: C, children: z })),
      (t[59] = z),
      (t[60] = C),
      (t[61] = B))
    : (B = t[61]);
  let V;
  return (
    t[62] !== B || t[63] !== S
      ? ((V = (0, Z.jsx)(Ye, { value: S, children: B })),
        (t[62] = B),
        (t[63] = S),
        (t[64] = V))
      : (V = t[64]),
    V
  );
}
function Sn(e) {
  return { id: e, src: e, type: `generated-image`, status: `completed` };
}
function Cn(e) {
  let t = e == null ? null : Ue(e);
  return t ? [t] : [];
}
function wn(e) {
  return e.image_url;
}
function Tn(e) {
  return e.image_url;
}
function En(e) {
  let t = (0, Mn.c)(19),
    { business: n } = e,
    r = T(),
    i = (0, Nn.useRef)(null),
    { latitude: a, longitude: o } = n;
  if (
    a == null ||
    o == null ||
    !Number.isFinite(a) ||
    !Number.isFinite(o) ||
    Math.abs(a) > 90 ||
    Math.abs(o) > 180
  )
    return null;
  let s;
  t[0] !== n.name || t[1] !== r
    ? ((s = r.formatMessage(
        {
          id: `maps.shared.mapAlt`,
          defaultMessage: `Map showing {placeName}`,
          description: `Alternative text for the map centered on the shared place`,
        },
        { placeName: n.name },
      )),
      (t[0] = n.name),
      (t[1] = r),
      (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== a || t[4] !== o
    ? ((c = { lat: a, lng: o }), (t[3] = a), (t[4] = o), (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = []), (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = { top: 0, right: 0, bottom: 0, left: 0 }), (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] === c
    ? (d = t[9])
    : ((d = (0, Z.jsx)(Pn, {
        contentReferenceIndex: 0,
        conversationId: void 0,
        messageId: void 0,
        isFullscreen: !1,
        readOnly: !0,
        initialZoom: 15,
        fallbackCenter: c,
        places: l,
        selectedBusinessKey: null,
        viewRef: i,
        viewportPadding: u,
        onExpand: jn,
        onOpenEntity: An,
      })),
      (t[8] = c),
      (t[9] = d));
  let f;
  t[10] === n
    ? (f = t[11])
    : ((f = (0, Z.jsx)(`div`, {
        className: `pointer-events-none absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2`,
        children: (0, Z.jsx)(Ye, {
          value: null,
          children: (0, Z.jsx)(Dt, {
            contentReferenceIndex: 0,
            isSelected: !0,
            place: { ...n, category: `local_business` },
            presentation: `marker`,
            onOpenEntity: kn,
          }),
        }),
      })),
      (t[10] = n),
      (t[11] = f));
  let p;
  t[12] !== s || t[13] !== d || t[14] !== f
    ? ((p = (0, Z.jsxs)(`div`, {
        className: `relative h-64 bg-surface-secondary`,
        role: `img`,
        "aria-label": s,
        children: [d, f],
      })),
      (t[12] = s),
      (t[13] = d),
      (t[14] = f),
      (t[15] = p))
    : (p = t[15]);
  let m;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(`p`, {
        className: `bg-surface-secondary px-3 py-2 text-xs text-secondary`,
        children: (0, Z.jsx)(v, {
          id: `maps.shared.mapAttribution`,
          defaultMessage: `Map data: <mapbox>Mapbox</mapbox> and <openStreetMap>OpenStreetMap</openStreetMap>`,
          description: `Legal attribution for the map below shared place details; preserve the Mapbox and OpenStreetMap brand names`,
          values: { mapbox: On, openStreetMap: Dn },
        }),
      })),
      (t[16] = m))
    : (m = t[16]);
  let h;
  return (
    t[17] === p
      ? (h = t[18])
      : ((h = (0, Z.jsxs)(`section`, {
          className: `shrink-0 overflow-hidden rounded-2xl`,
          children: [p, m],
        })),
        (t[17] = p),
        (t[18] = h)),
    h
  );
}
function Dn(e) {
  return (0, Z.jsx)(St, {
    className: `underline`,
    href: `https://www.openstreetmap.org/copyright`,
    initiator: `markdown_link_click`,
    openTarget: `external-browser`,
    children: e,
  });
}
function On(e) {
  return (0, Z.jsx)(St, {
    className: `underline`,
    href: `https://www.mapbox.com/about/maps`,
    initiator: `markdown_link_click`,
    openTarget: `external-browser`,
    children: e,
  });
}
function kn() {}
function An() {}
function jn() {}
var Mn, Nn, Z, Pn;
function Fn() {
  return (Fn = e(() => {
    ((Mn = W()),
      L(),
      he(),
      (Nn = P()),
      b(),
      k(),
      xt(),
      Ot(),
      h(),
      rt(),
      qe(),
      It(),
      Ge(),
      Et(),
      Rt(),
      At(),
      x(),
      pe(),
      _e(),
      $e(),
      Fe(),
      Ce(),
      Ve(),
      Ne(),
      oe(),
      bn(),
      (Z = I()),
      n(),
      (Pn = E(
        async () =>
          (
            await C(
              async () => {
                let { ChatGptMapboxCanvas: e } = await import(
                  `./mapbox-canvas-afe5cab91d81.js`
                );
                return { ChatGptMapboxCanvas: e };
              },
              __vite__mapDeps([
                0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17,
                18, 19,
              ]),
              import.meta.url,
            )
          ).ChatGptMapboxCanvas,
      )));
  }))();
}
function In() {
  let e = (0, Un.c)(15),
    { entityId: t } = fe(),
    n = ae(),
    i = ve(Be),
    a = ve(R),
    o = ve(H);
  if (i == null) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Le, { debugName: `Maps` })), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  if (!i && t == null) {
    let t;
    return (
      e[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(r, { to: `/`, replace: !0 })), (e[1] = t))
        : (t = e[1]),
      t
    );
  }
  let s;
  e[2] !== i || e[3] !== a || e[4] !== o
    ? ((s = i
        ? (0, $.jsx)(Ln, {}, JSON.stringify([a, o]))
        : (0, $.jsx)(N, {
            scope: je,
            value: {
              kind: `new`,
              entrypoint: `home`,
              aeonStartTarget: null,
              browserTabMentionConversationId: null,
              routeConversationId: null,
            },
            children: (0, $.jsx)(nt, { routeProjectId: null }),
          })),
      (e[2] = i),
      (e[3] = a),
      (e[4] = o),
      (e[5] = s))
    : (s = e[5]);
  let c;
  e[6] !== i || e[7] !== a || e[8] !== t || e[9] !== n || e[10] !== o
    ? ((c =
        t == null
          ? null
          : (0, $.jsx)(
              xn,
              {
                entityId: t,
                onClose: () => {
                  n(i ? Ze : `/`, { replace: !0 });
                },
              },
              JSON.stringify([a, o, t]),
            )),
      (e[6] = i),
      (e[7] = a),
      (e[8] = t),
      (e[9] = n),
      (e[10] = o),
      (e[11] = c))
    : (c = e[11]);
  let l;
  return (
    e[12] !== s || e[13] !== c
      ? ((l = (0, $.jsxs)($.Fragment, { children: [s, c] })),
        (e[12] = s),
        (e[13] = c),
        (e[14] = l))
      : (l = e[14]),
    l
  );
}
function Ln() {
  let e = (0, Un.c)(7),
    [t] = (0, Q.useState)(xe),
    n,
    r;
  e[0] === t
    ? ((n = e[1]), (r = e[2]))
    : ((n = {
        kind: `chatgpt`,
        conversationId: t,
        browserTabMentionConversationId: null,
        routeConversationId: null,
      }),
      (r = (0, $.jsx)(Rn, { conversationId: t })),
      (e[0] = t),
      (e[1] = n),
      (e[2] = r));
  let i;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, $.jsx)(Ft, {})), (e[3] = i))
    : (i = e[3]);
  let a;
  return (
    e[4] !== n || e[5] !== r
      ? ((a = (0, $.jsxs)(N, { scope: je, value: n, children: [r, i] })),
        (e[4] = n),
        (e[5] = r),
        (e[6] = a))
      : (a = e[6]),
    a
  );
}
function Rn(e) {
  let n = (0, Un.c)(99),
    { conversationId: r } = e,
    i = se(l),
    a = T(),
    s = te(`2534086513`),
    u;
  n[0] === s
    ? (u = n[1])
    : ((u = s.get(`local_intent_enabled`, !1)), (n[0] = s), (n[1] = u));
  let d = u,
    f = (0, Q.useSyncExternalStore)(de, o, Hn),
    m = te(`4107938382`),
    h = ee(`1957563541`),
    { data: g, isPending: _ } = ve(ce),
    y;
  n[2] !== f || n[3] !== h || n[4] !== m || n[5] !== g?.preciseLocationAllowed
    ? ((y =
        !f &&
        !m.get(`disable_precise_location`, !1) &&
        (h || m.get(`enable_precise_location`, !1)) &&
        g?.preciseLocationAllowed === !0),
      (n[2] = f),
      (n[3] = h),
      (n[4] = m),
      (n[5] = g?.preciseLocationAllowed),
      (n[6] = y))
    : (y = n[6]);
  let b = y,
    x = ee(`4209825986`),
    S = ae(),
    C;
  n[7] === r
    ? (C = n[8])
    : ((C = { conversationId: r }), (n[7] = r), (n[8] = C));
  let w = Mt(C),
    E = ne(Qe, r),
    [D] = (0, Q.useState)(Vn),
    O;
  (n[9] === D ? (O = n[10]) : ((O = () => D.abort()), (n[9] = D), (n[10] = O)),
    st(O, D));
  let [k, A] = (0, Q.useState)(`overlay`),
    {
      data: j,
      isPending: M,
      isError: N,
      refetch: P,
    } = ne(nn, f ? `precise` : `approximate`),
    [F, ie] = (0, Q.useState)(!1),
    [I, L] = (0, Q.useState)(null),
    R = (0, Q.useRef)(!1),
    z = (0, Q.useRef)(!1),
    B,
    V;
  (n[11] !== r || n[12] !== i
    ? ((B = () => {
        z.current ||
          ((z.current = !0), t(i, Pe, { conversationId: r, messageId: Gn }));
      }),
      (V = [i, r]),
      (n[11] = r),
      (n[12] = i),
      (n[13] = B),
      (n[14] = V))
    : ((B = n[13]), (V = n[14])),
    (0, Q.useEffect)(B, V));
  let oe;
  n[15] !== F || n[16] !== i
    ? ((oe = (e) => {
        F || (ie(!0), gt(i, _n(e)).finally(() => ie(!1)));
      }),
      (n[15] = F),
      (n[16] = i),
      (n[17] = oe))
    : (oe = n[17]);
  let H = oe,
    U = b && k === `overlay`,
    le = b && k === `banner`,
    ue;
  n[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ue = []), (n[18] = ue))
    : (ue = n[18]);
  let fe;
  n[19] !== r || n[20] !== E
    ? ((fe = {
        conversationId: r,
        conversationOrigin: null,
        contentReferences: ue,
        hostId: c,
        isStreaming: !1,
        isTemporaryChat: !1,
        messageId: Gn,
        shouldBlockExternalEgress: E,
        turnId: void 0,
      }),
      (n[19] = r),
      (n[20] = E),
      (n[21] = fe))
    : (fe = n[21]);
  let W;
  n[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, $.jsx)(v, {
        id: `chatgpt.places.home.page.title`,
        defaultMessage: `Maps`,
        description: `Heading of the Maps discovery page`,
      })),
      (n[22] = W))
    : (W = n[22]);
  let pe = I?.disabled ?? !0,
    me;
  n[23] === I
    ? (me = n[24])
    : ((me = (e) => I?.onFilesDropped(e)), (n[23] = I), (n[24] = me));
  let he;
  n[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = { kind: `home`, overlayPlacement: `bottom` }), (n[25] = he))
    : (he = n[25]);
  let ge = D.signal,
    _e;
  n[26] === d
    ? (_e = n[27])
    : ((_e = d ? [`The user's query has local intent.`] : void 0),
      (n[26] = d),
      (n[27] = _e));
  let ye;
  n[28] === a
    ? (ye = n[29])
    : ((ye = a.formatMessage({
        id: `chatgpt.places.home.composer.placeholder.nearby`,
        defaultMessage: `Ask ChatGPT what’s nearby`,
        description: `Placeholder inviting a question about nearby places on the Maps discovery page`,
      })),
      (n[28] = a),
      (n[29] = ye));
  let be;
  n[30] !== r || n[31] !== S || n[32] !== i
    ? ((be = (e) => {
        (R.current || t(i, ut, { conversationId: r, messageId: Gn }), S(re(e)));
      }),
      (n[30] = r),
      (n[31] = S),
      (n[32] = i),
      (n[33] = be))
    : (be = n[33]);
  let xe;
  n[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = () => {
        R.current = !1;
      }),
      (n[34] = xe))
    : (xe = n[34]);
  let Se;
  n[35] !== w ||
  n[36] !== r ||
  n[37] !== D.signal ||
  n[38] !== _e ||
  n[39] !== ye ||
  n[40] !== be
    ? ((Se = (0, $.jsx)(Ct, {
        placement: he,
        children: (0, $.jsx)(pt, {
          composerController: w,
          conversationId: r,
          composerLayoutMode: `multiline`,
          isTemporaryChat: !1,
          signal: ge,
          disableDraftPrepare: !0,
          onFileDropTargetChange: L,
          oneTurnDeveloperInstructions: _e,
          placeholder: ye,
          onSubmitAccepted: be,
          onSubmitError: xe,
          showError: !0,
        }),
      })),
      (n[35] = w),
      (n[36] = r),
      (n[37] = D.signal),
      (n[38] = _e),
      (n[39] = ye),
      (n[40] = be),
      (n[41] = Se))
    : (Se = n[41]);
  let Ce;
  n[42] !== pe || n[43] !== me || n[44] !== Se
    ? ((Ce = (0, $.jsx)(vt, {
        disabled: pe,
        onFilesDropped: me,
        children: Se,
      })),
      (n[42] = pe),
      (n[43] = me),
      (n[44] = Se),
      (n[45] = Ce))
    : (Ce = n[45]);
  let we;
  n[46] !== F || n[47] !== le || n[48] !== H
    ? ((we = le
        ? (0, $.jsx)(ct, {
            title: (0, $.jsx)(v, {
              id: `chatgpt.local_home.map.location_banner.title`,
              defaultMessage: `Get better place recommendations on ChatGPT`,
              description: `Headline in the location-sharing banner above the map on the Maps discovery page. The optional banner explains the benefit of sharing precise location without blocking the map.`,
            }),
            content: (0, $.jsx)(v, {
              id: `chatgpt.local_home.map.location_banner.description`,
              defaultMessage: `Share your location to ask Chat for help about what's around you, like place recommendations, news, and weather.`,
              description: `Supporting text in the location-sharing banner above the map on the Maps discovery page. It explains that sharing precise location enables place recommendations, local news, and weather. 'Chat' refers to ChatGPT. This may wrap onto multiple lines and contains no placeholders.`,
            }),
            primaryCtaText: (0, $.jsx)(v, {
              id: `chatgpt.local_home.map.location_banner.button.label`,
              defaultMessage: `Share location`,
              description: `Short primary button label in the location-sharing banner above the map on the Maps discovery page. Activating it asks the user to share precise location for nearby information.`,
            }),
            onPrimaryCtaClick: () => H(`banner`),
            isPrimaryCtaDisabled: F,
            secondaryCtaText: (0, $.jsx)(v, {
              id: `chatgpt.local_home.map.location_banner.dismiss_button.label`,
              defaultMessage: `Not now`,
              description: `Short secondary button label in the location-sharing banner above the map on the Maps discovery page. Activating it hides the location suggestion without requesting permission.`,
            }),
            onSecondaryCtaClick: () => A(`hidden`),
            stackOnNarrow: !0,
          })
        : null),
      (n[46] = F),
      (n[47] = le),
      (n[48] = H),
      (n[49] = we))
    : (we = n[49]);
  let Te = U && `pointer-events-none blur-2xl`,
    Ee;
  n[50] === Te
    ? (Ee = n[51])
    : ((Ee = p(`col-start-1 row-start-1 min-w-0`, Te)),
      (n[50] = Te),
      (n[51] = Ee));
  let De = !_ && !U,
    Oe;
  n[52] === j?.places
    ? (Oe = n[53])
    : ((Oe = j?.places ?? []), (n[52] = j?.places), (n[53] = Oe));
  let ke = j?.mapCenter,
    Ae;
  n[54] !== r || n[55] !== De || n[56] !== Oe || n[57] !== ke
    ? ((Ae = (0, $.jsx)(fn, {
        conversationId: r,
        impressionsEnabled: De,
        places: Oe,
        mapCenter: ke,
      })),
      (n[54] = r),
      (n[55] = De),
      (n[56] = Oe),
      (n[57] = ke),
      (n[58] = Ae))
    : (Ae = n[58]);
  let G;
  n[59] !== U || n[60] !== Ee || n[61] !== Ae
    ? ((G = (0, $.jsx)(`div`, {
        className: Ee,
        "aria-hidden": U,
        inert: U,
        children: Ae,
      })),
      (n[59] = U),
      (n[60] = Ee),
      (n[61] = Ae),
      (n[62] = G))
    : (G = n[62]);
  let je;
  n[63] !== F || n[64] !== U || n[65] !== H
    ? ((je = U
        ? (0, $.jsx)(ln, {
            locating: F,
            onEnableLocation: () => H(`overlay`),
            onMinimize: () => A(`banner`),
          })
        : null),
      (n[63] = F),
      (n[64] = U),
      (n[65] = H),
      (n[66] = je))
    : (je = n[66]);
  let Me;
  n[67] !== G || n[68] !== je
    ? ((Me = (0, $.jsxs)(`div`, {
        className: `relative isolate grid overflow-hidden rounded-3xl bg-surface-secondary`,
        children: [G, je],
      })),
      (n[67] = G),
      (n[68] = je),
      (n[69] = Me))
    : (Me = n[69]);
  let Ne = j?.cards,
    Fe;
  n[70] === P
    ? (Fe = n[71])
    : ((Fe = () => void P()), (n[70] = P), (n[71] = Fe));
  let Ie = I?.disabled ?? !0,
    Le;
  n[72] !== w || n[73] !== r || n[74] !== I?.disabled || n[75] !== i
    ? ((Le = (e) => {
        I?.disabled === !1 &&
          ((R.current = !0),
          t(i, dt, { conversationId: r, messageId: Gn }),
          (0, Wn.flushSync)(() => w.setPromptText(e.prompt)),
          w.eventEmitter.emit(`submit`));
      }),
      (n[72] = w),
      (n[73] = r),
      (n[74] = I?.disabled),
      (n[75] = i),
      (n[76] = Le))
    : (Le = n[76]);
  let Re;
  n[77] !== r ||
  n[78] !== N ||
  n[79] !== M ||
  n[80] !== E ||
  n[81] !== Ne ||
  n[82] !== Fe ||
  n[83] !== Ie ||
  n[84] !== Le
    ? ((Re = (0, $.jsx)(Ut, {
        cards: Ne,
        isPending: M,
        isError: N,
        shouldBlockExternalEgress: E,
        onRetry: Fe,
        conversationId: r,
        disabled: Ie,
        onSelect: Le,
      })),
      (n[77] = r),
      (n[78] = N),
      (n[79] = M),
      (n[80] = E),
      (n[81] = Ne),
      (n[82] = Fe),
      (n[83] = Ie),
      (n[84] = Le),
      (n[85] = Re))
    : (Re = n[85]);
  let ze;
  n[86] !== j || n[87] !== f || n[88] !== x
    ? ((ze =
        x && j != null && j.places.length > 0
          ? (0, $.jsxs)(`section`, {
              className: `flex flex-col gap-3`,
              children: [
                (0, $.jsx)(`h2`, {
                  className: `text-lg font-semibold`,
                  children: f
                    ? (0, $.jsx)(v, {
                        id: `maps.home.nearYou`,
                        defaultMessage: `Near you`,
                        description: `Heading for nearby places on the Maps page when precise location is available`,
                      })
                    : (0, $.jsx)(v, {
                        id: `maps.home.nearbyArea`,
                        defaultMessage: `Places in this area`,
                        description: `Heading for nearby places on the Maps page when only approximate location is available`,
                      }),
                }),
                (0, $.jsx)(`div`, {
                  className: `grid grid-cols-1 gap-3 md:grid-cols-2`,
                  children: j.places.map(zn),
                }),
              ],
            })
          : null),
      (n[86] = j),
      (n[87] = f),
      (n[88] = x),
      (n[89] = ze))
    : (ze = n[89]);
  let Be;
  n[90] !== Ce || n[91] !== we || n[92] !== Me || n[93] !== Re || n[94] !== ze
    ? ((Be = (0, $.jsx)(Ke, {
        headerVariant: `compact`,
        animateContentLayout: !1,
        title: W,
        children: (0, $.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-4 md:gap-11`,
          children: [Ce, we, Me, Re, ze],
        }),
      })),
      (n[90] = Ce),
      (n[91] = we),
      (n[92] = Me),
      (n[93] = Re),
      (n[94] = ze),
      (n[95] = Be))
    : (Be = n[95]);
  let Ve;
  return (
    n[96] !== fe || n[97] !== Be
      ? ((Ve = (0, $.jsx)(Ye, { value: fe, children: Be })),
        (n[96] = fe),
        (n[97] = Be),
        (n[98] = Ve))
      : (Ve = n[98]),
    Ve
  );
}
function zn(e, t) {
  return (0, $.jsx)(
    Dt,
    {
      contentReferenceIndex: t,
      place: e,
      presentation: `card`,
      onOpenEntity: Bn,
    },
    typeof e.id == `string` ? e.id : e.name,
  );
}
function Bn() {}
function Vn() {
  return new AbortController();
}
function Hn() {
  return !1;
}
var Un, Q, Wn, $, Gn;
function Kn() {
  return (Kn = e(() => {
    ((Un = W()),
      G(),
      D(),
      L(),
      (Q = P()),
      (Wn = S()),
      b(),
      k(),
      U(),
      mt(),
      Pt(),
      ht(),
      h(),
      rt(),
      F(),
      qe(),
      Et(),
      He(),
      yt(),
      Nt(),
      le(),
      ft(),
      tt(),
      ot(),
      O(),
      Ce(),
      et(),
      A(),
      Ie(),
      g(),
      Se(),
      oe(),
      f(),
      it(),
      Yt(),
      rn(),
      dn(),
      gn(),
      vn(),
      Fn(),
      ($ = I()),
      (Gn = `local-places-preview`));
  }))();
}
Kn();
export { In as MapsPage };
//# sourceMappingURL=page-4d7f6baf27ef.js.map
