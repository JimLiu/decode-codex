import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  D7 as t,
  GJt as n,
  Hcn as r,
  J7 as i,
  KJt as a,
  ME as o,
  Nin as s,
  Oin as c,
  P4 as l,
  PE as u,
  Rin as d,
  UT as f,
  Ucn as p,
  WT as m,
  _7t as h,
  eln as g,
  f7t as _,
  ikt as v,
  lkt as y,
  m7t as b,
  mkt as x,
  sfn as S,
  vtt as C,
  y7t as w,
} from "./app-shared-122c56612a72.js";
import {
  Jf as T,
  STn as E,
  Ucn as D,
  Yf as O,
  aTn as k,
  nTn as A,
  vcn as j,
  yTn as M,
} from "./app-initial-69cd8dbddec5.js";
import { n as N, t as P } from "./option-carousel-d7d3114e1bf5.js";
import { n as F, r as I, t as L } from "./recent-uploads-98b9e88d43ac.js";
function R(e) {
  let t = (0, z.c)(8),
    { disabled: n, layout: a, onUpload: o } = e,
    c =
      a === `carousel`
        ? `w-[calc((100%-3rem)/5)] min-w-32 shrink-0 snap-start`
        : `w-full`,
    l;
  t[0] === c
    ? (l = t[1])
    : ((l = r(
        `relative flex aspect-[4/5] cursor-interaction items-center justify-center rounded-3xl bg-primary-ghost-hover text-secondary outline-none select-none focus-visible:outline-2 focus-visible:outline-ring enabled:hover:bg-primary-ghost-focus disabled:cursor-default disabled:opacity-40`,
        c,
      )),
      (t[0] = c),
      (t[1] = l));
  let u;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, B.jsx)(i, {})), (t[2] = u))
    : (u = t[2]);
  let d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, B.jsx)(`span`, {
        className: `absolute inset-x-0 bottom-0 p-3 text-start text-sm leading-5`,
        children: (0, B.jsx)(s, {
          id: `images.reference.upload`,
          defaultMessage: `Upload a photo`,
          description: `Button to choose a new reference photo from the device for image creation`,
        }),
      })),
      (t[3] = d))
    : (d = t[3]);
  let f;
  return (
    t[4] !== n || t[5] !== o || t[6] !== l
      ? ((f = (0, B.jsxs)(`button`, {
          type: `button`,
          className: l,
          disabled: n,
          onClick: o,
          children: [u, d],
        })),
        (t[4] = n),
        (t[5] = o),
        (t[6] = l),
        (t[7] = f))
      : (f = t[7]),
    f
  );
}
var z, B;
function V() {
  return (V = e(() => {
    ((z = S()), p(), c(), C(), (B = g()));
  }))();
}
function H(e) {
  let t = (0, W.c)(37),
    {
      conversationId: i,
      disabled: a,
      uploadDisabled: c,
      layout: u,
      signal: f,
      onBack: p,
      onUpload: g,
      onRecentImageSelected: _,
    } = e,
    x = u === void 0 ? `carousel` : u,
    S = b(n),
    C = d(),
    E = w(v),
    D = w(y),
    O = w(m),
    { data: k, isPending: A, isError: M, refetch: N } = h(I, !0),
    F = h(j, i),
    z;
  t[0] !== E ||
  t[1] !== i ||
  t[2] !== a ||
  t[3] !== C ||
  t[4] !== x ||
  t[5] !== _ ||
  t[6] !== S ||
  t[7] !== f?.aborted ||
  t[8] !== D
    ? ((z = (e, t) => {
        let n = `image-reference:${e.file_id}:`,
          r = `${n}${crypto.randomUUID()}`,
          o = S.get(j, i);
        if (
          a ||
          f?.aborted ||
          E == null ||
          D == null ||
          E !== S.get(v) ||
          D !== S.get(y)
        )
          return;
        let s = o.find((t) => t.status === `ready` && t.id === e.file_id);
        if (x === `recents` && s != null) {
          _(s.uploadId);
          return;
        }
        if (
          o.some(
            (t) =>
              (t.status === `ready` && t.id === e.file_id) ||
              (t.uploadId.startsWith(n) && t.status === `uploading`),
          )
        )
          return;
        let c = C.formatMessage(
          {
            id: `images.reference.photoName`,
            defaultMessage: `Photo {position}`,
            description: `Name for a recently uploaded reference photo on the Images page. Position is its one-based position in the recent photos list.`,
          },
          { position: t + 1 },
        );
        (S.set(j, i, (t) => [
          ...t.filter((e) => !e.uploadId.startsWith(n)),
          { ...L(e, c), uploadId: r, status: `ready` },
        ]),
          _(r));
      }),
      (t[0] = E),
      (t[1] = i),
      (t[2] = a),
      (t[3] = C),
      (t[4] = x),
      (t[5] = _),
      (t[6] = S),
      (t[7] = f?.aborted),
      (t[8] = D),
      (t[9] = z))
    : (z = t[9]);
  let B = z;
  if (x === `recents` && !A && !M && k?.items.length === 0) return null;
  let V;
  t[10] !== k?.items ||
  t[11] !== a ||
  t[12] !== C ||
  t[13] !== A ||
  t[14] !== x ||
  t[15] !== B ||
  t[16] !== O ||
  t[17] !== F
    ? ((V = A
        ? Array.from({ length: 4 }, (e, t) =>
            (0, G.jsx)(
              T,
              {
                className: r(
                  x === `recents`
                    ? `aspect-square w-18 min-w-0 rounded-xl corner-superellipse/1.1`
                    : `aspect-[4/5] w-[calc((100%-3rem)/5)] min-w-32 shrink-0 rounded-2xl`,
                  x === `recents` && t === 3 && `hidden sm:block`,
                ),
              },
              t,
            ),
          )
        : (x === `recents` ? k?.items.slice(0, 4) : k?.items)?.map((e, t) => {
            let n = F.find(
                (t) =>
                  t.uploadId.startsWith(`image-reference:${e.file_id}:`) ||
                  (t.status === `ready` && t.id === e.file_id),
              ),
              i = C.formatMessage(
                {
                  id: `imagegen.composer.suggestions.upload.aria_label`,
                  defaultMessage: `Recent upload {index}`,
                  description: `Accessible label for a recent upload thumbnail in the image generation composer suggestions uploads tab.`,
                },
                { index: t + 1 },
              );
            return (0, G.jsxs)(
              `div`,
              {
                className: r(
                  `flex-col gap-1`,
                  x === `recents`
                    ? `w-18 min-w-0`
                    : `w-[calc((100%-3rem)/5)] min-w-32 shrink-0 snap-start`,
                  x === `recents` && t === 3 ? `hidden sm:flex` : `flex`,
                ),
                children: [
                  (0, G.jsx)(`button`, {
                    type: `button`,
                    className: r(
                      `relative flex cursor-interaction items-center justify-center overflow-hidden bg-surface-secondary text-tertiary outline-none focus-visible:outline-2 focus-visible:outline-ring disabled:cursor-default`,
                      x === `recents`
                        ? `aspect-square w-full rounded-xl corner-superellipse/1.1`
                        : `aspect-[4/5] w-full rounded-2xl`,
                      x === `recents` &&
                        !O &&
                        `transition-transform duration-basic ease-enter-snappy enabled:hover:scale-105 enabled:active:scale-95`,
                    ),
                    "aria-label": i,
                    disabled:
                      a ||
                      (n != null &&
                        n.status !== `error` &&
                        (x !== `recents` || n.status !== `ready`)),
                    onClick: () => B(e, t),
                    children: (0, G.jsx)(U, { image: e }),
                  }),
                  n?.status === `error`
                    ? (0, G.jsx)(`span`, {
                        role: `alert`,
                        className: `text-xs text-secondary`,
                        children: (0, G.jsx)(s, {
                          id: `images.reference.photoError`,
                          defaultMessage: `Couldn't attach photo`,
                          description: `Short error below a recent reference photo when retrieving its attachment details fails. Selecting the photo retries.`,
                        }),
                      })
                    : null,
                ],
              },
              e.file_id,
            );
          })),
      (t[10] = k?.items),
      (t[11] = a),
      (t[12] = C),
      (t[13] = A),
      (t[14] = x),
      (t[15] = B),
      (t[16] = O),
      (t[17] = F),
      (t[18] = V))
    : (V = t[18]);
  let H = V,
    K = x === `recents` && `mt-5`,
    q;
  t[19] === K
    ? (q = t[20])
    : ((q = r(`flex min-w-0 flex-col gap-3`, K)), (t[19] = K), (t[20] = q));
  let J;
  t[21] !== M || t[22] !== N
    ? ((J = M
        ? (0, G.jsxs)(`div`, {
            role: `alert`,
            className: `flex flex-wrap items-center gap-2 text-sm text-secondary`,
            children: [
              (0, G.jsx)(s, {
                id: `images.reference.loadError`,
                defaultMessage: `Recent photos couldn't be loaded`,
                description: `Error above the recent reference-photo list on the Images page when fetching photo history fails. Uploading a new image remains available.`,
              }),
              (0, G.jsx)(o, {
                color: `ghostSecondary`,
                onClick: () => void N(),
                children: (0, G.jsx)(s, {
                  id: `images.reference.retry`,
                  defaultMessage: `Retry`,
                  description: `Retry loading recent reference photos on the Images creation page`,
                }),
              }),
            ],
          })
        : null),
      (t[21] = M),
      (t[22] = N),
      (t[23] = J))
    : (J = t[23]);
  let Y;
  t[24] !== a ||
  t[25] !== C ||
  t[26] !== x ||
  t[27] !== p ||
  t[28] !== g ||
  t[29] !== H ||
  t[30] !== O ||
  t[31] !== c
    ? ((Y =
        x === `recents`
          ? (0, G.jsxs)(G.Fragment, {
              children: [
                (0, G.jsx)(`h2`, {
                  className: `box-trim-0.5 text-base leading-relaxed font-medium text-tertiary select-none`,
                  children: (0, G.jsx)(s, {
                    id: `images.reference.recents`,
                    defaultMessage: `Recents`,
                    description: `Heading above recently uploaded photos in the image prompt dialog`,
                  }),
                }),
                (0, G.jsx)(`div`, { className: `flex gap-2`, children: H }),
              ],
            })
          : (0, G.jsxs)(P, {
              layout: `gallery`,
              ariaLabel: C.formatMessage({
                id: `images.reference.photos`,
                defaultMessage: `Reference photos`,
                description: `Accessible label for the image creation photo upload carousel`,
              }),
              backLabel: C.formatMessage({
                id: `images.reference.previous`,
                defaultMessage: `Previous photos`,
                description: `Show the previous page of recent reference photos`,
              }),
              forwardLabel: C.formatMessage({
                id: `images.reference.next`,
                defaultMessage: `Next photos`,
                description: `Show the next page of recent reference photos`,
              }),
              shouldUseReducedMotion: O,
              header: (0, G.jsxs)(`div`, {
                className: `flex items-center gap-3 select-none`,
                children: [
                  p == null
                    ? null
                    : (0, G.jsx)(o, {
                        color: `outlineSurface`,
                        size: `dialog`,
                        radius: `full`,
                        uniform: !0,
                        "aria-label": C.formatMessage({
                          id: `images.reference.back`,
                          defaultMessage: `Back to suggestions`,
                          description: `Return from reference photos to image prompt suggestions without clearing the composer`,
                        }),
                        onClick: p,
                        children: (0, G.jsx)(l, {}),
                      }),
                  (0, G.jsx)(`h2`, {
                    className: `text-base font-medium text-default`,
                    children: (0, G.jsx)(s, {
                      id: `images.reference.attach`,
                      defaultMessage: `Attach a photo`,
                      description: `Heading above the photo upload carousel on the Images page`,
                    }),
                  }),
                ],
              }),
              children: [
                (0, G.jsx)(R, {
                  disabled: a || c,
                  layout: `carousel`,
                  onUpload: g,
                }),
                H,
              ],
            })),
      (t[24] = a),
      (t[25] = C),
      (t[26] = x),
      (t[27] = p),
      (t[28] = g),
      (t[29] = H),
      (t[30] = O),
      (t[31] = c),
      (t[32] = Y))
    : (Y = t[32]);
  let X;
  return (
    t[33] !== q || t[34] !== J || t[35] !== Y
      ? ((X = (0, G.jsxs)(`section`, { className: q, children: [J, Y] })),
        (t[33] = q),
        (t[34] = J),
        (t[35] = Y),
        (t[36] = X))
      : (X = t[36]),
    X
  );
}
function U(e) {
  let n = (0, W.c)(12),
    { image: r } = e,
    i = w(v),
    a = w(y),
    o = i ?? `unscoped`,
    s = a ?? `unscoped`,
    c;
  n[0] !== o || n[1] !== s
    ? ((c = [`chatgpt-images-recent-upload`, o, s]),
      (n[0] = o),
      (n[1] = s),
      (n[2] = c))
    : (c = n[2]);
  let l;
  n[3] === r.download_url
    ? (l = n[4])
    : ((l = async () => ({
        kind: `available`,
        ...M({ download_url: r.download_url }),
      })),
      (n[3] = r.download_url),
      (n[4] = l));
  let u;
  n[5] !== c || n[6] !== l
    ? ((u = { cacheKey: c, resolveAsset: l, useDownloadUrlAsImageSrc: !0 }),
      (n[5] = c),
      (n[6] = l),
      (n[7] = u))
    : (u = n[7]);
  let { src: d, isError: f } = k(r.download_url, u);
  if (d == null) {
    let e;
    return (
      n[8] === f
        ? (e = n[9])
        : ((e = f
            ? (0, G.jsx)(t, {})
            : (0, G.jsx)(T, { className: `size-full` })),
          (n[8] = f),
          (n[9] = e)),
      e
    );
  }
  let p;
  return (
    n[10] === d
      ? (p = n[11])
      : ((p = (0, G.jsx)(`img`, {
          className: `absolute inset-0 size-full object-cover`,
          src: d,
          alt: ``,
          loading: `lazy`,
        })),
        (n[10] = d),
        (n[11] = p)),
    p
  );
}
var W, G;
function K() {
  return (K = e(() => {
    ((W = S()),
      p(),
      _(),
      c(),
      x(),
      D(),
      E(),
      F(),
      u(),
      C(),
      O(),
      N(),
      a(),
      f(),
      A(),
      V(),
      (G = g()));
  }))();
}
export { V as i, K as n, R as r, H as t };
//# sourceMappingURL=uploads-integration-rail-199ad85756d8.js.map
