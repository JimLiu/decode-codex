import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Hcn as t,
  LE as n,
  ME as r,
  Oin as i,
  PE as a,
  RE as o,
  Rin as ee,
  Ucn as s,
  _x as c,
  cfn as l,
  eln as u,
  mf as d,
  pf as f,
  sfn as p,
  vx as m,
} from "./app-shared-122c56612a72.js";
import { Ma as h, Na as g } from "./app-initial-69cd8dbddec5.js";
import { n as _, t as te } from "./generated-image-placeholder-6f1e50ba9d0c.js";
import { n as v, t as y } from "./generated-image-source-3981c1fd9c6a.js";
var b, x;
function S() {
  return (S = e(() => {
    ((b = l()), (x = (0, b.createContext)(null)));
  }))();
}
function C(e) {
  let i = (0, D.c)(56),
    {
      ref: a,
      conversationId: o,
      firstPhotoFallbackSrc: s,
      imageAssetResolver: l,
      images: u,
      onOpenImage: d,
      onArrowClick: p,
      presentation: m,
    } = e,
    h = m === void 0 ? `sidebar` : m,
    g = ee(),
    _ = (0, O.useContext)(x),
    te = (0, O.useRef)(null),
    v = (0, O.useRef)(null),
    y = (0, O.useRef)(null),
    b;
  i[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = new Map()), (i[0] = b))
    : (b = i[0]);
  let S = (0, O.useRef)(b),
    C;
  (i[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => ({ getThumbnail: (e) => S.current.get(e) ?? null })),
      (i[1] = C))
    : (C = i[1]),
    (0, O.useImperativeHandle)(a, C));
  let [A, j] = (0, O.useState)(0),
    [ne, M] = (0, O.useState)(null),
    N;
  i[2] === ne
    ? (N = i[3])
    : ((N = (e) => e.id === ne), (i[2] = ne), (i[3] = N));
  let P = u.findIndex(N),
    F = u[P],
    I = Math.min(A, u.length - 1),
    L;
  i[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (e) => {
        let t = te.current;
        if (t == null) return;
        let n = E(t, e);
        ((v.current = Math.abs(t.scrollLeft - n) <= 1 ? null : n),
          t.scrollTo({ left: n }),
          j(e));
      }),
      (i[4] = L))
    : (L = i[4]);
  let R = L,
    z;
  i[5] === u.length
    ? (z = i[6])
    : ((z = (e) => {
        let t = 0,
          n = 1 / 0;
        for (let r = 0; r < u.length; r += 1) {
          let i = Math.abs(E(e, r) - e.scrollLeft);
          i < n && ((n = i), (t = r));
        }
        j(t);
      }),
      (i[5] = u.length),
      (i[6] = z));
  let B = z,
    re = h === `sidebar` && `mb-5`,
    V;
  i[7] === re ? (V = i[8]) : ((V = t(`-mx-6`, re)), (i[7] = re), (i[8] = V));
  let ie = h === `dialog` ? `h-56 sm:h-64` : `aspect-5/4`,
    H;
  i[9] === ie
    ? (H = i[10])
    : ((H = t(`group relative overflow-hidden select-none`, ie)),
      (i[9] = ie),
      (i[10] = H));
  let U;
  i[11] === g
    ? (U = i[12])
    : ((U = g.formatMessage({
        id: `chatgpt.imageGroup.photos`,
        defaultMessage: `Photos`,
        description: `Accessible name for the photo carousel in a ChatGPT entity details panel`,
      })),
      (i[11] = g),
      (i[12] = U));
  let W;
  i[13] === g
    ? (W = i[14])
    : ((W = g.formatMessage({
        id: `chatgpt.imageGroup.carouselRole`,
        defaultMessage: `carousel`,
        description: `Accessible role description for the horizontally navigable photo carousel in a ChatGPT entity details panel`,
      })),
      (i[13] = g),
      (i[14] = W));
  let G;
  i[15] !== u.length || i[16] !== R || i[17] !== I
    ? ((G = (e) => {
        if (
          !(e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) &&
          (e.key === `ArrowRight` || e.key === `ArrowLeft`)
        ) {
          (e.preventDefault(), e.stopPropagation());
          let t = getComputedStyle(e.currentTarget).direction === `rtl`;
          R(
            e.key === (t ? `ArrowLeft` : `ArrowRight`)
              ? (I + 1) % u.length
              : Math.max(0, I - 1),
          );
        }
      }),
      (i[15] = u.length),
      (i[16] = R),
      (i[17] = I),
      (i[18] = G))
    : (G = i[18]);
  let K, q;
  i[19] === B
    ? ((K = i[20]), (q = i[21]))
    : ((K = (e) => {
        let t = e.currentTarget,
          n = v.current;
        if (n != null) {
          Math.abs(t.scrollLeft - n) <= 1 && (v.current = null);
          return;
        }
        B(t);
      }),
      (q = (e) => {
        ((v.current = null), B(e.currentTarget));
      }),
      (i[19] = B),
      (i[20] = K),
      (i[21] = q));
  let J, Y;
  i[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((J = () => {
        v.current = null;
      }),
      (Y = () => {
        v.current = null;
      }),
      (i[22] = J),
      (i[23] = Y))
    : ((J = i[22]), (Y = i[23]));
  let ae = u.map((e, t) =>
      (0, k.jsx)(
        w,
        {
          conversationId: o,
          fallbackSrc: t === 0 ? s : void 0,
          image: e,
          imageAssetResolver: l,
          imageNumber: t + 1,
          imageRef: (t) => {
            if (t != null)
              return (
                S.current.set(e.id, t),
                () => {
                  S.current.get(e.id) === t && S.current.delete(e.id);
                }
              );
          },
          single: u.length === 1,
          presentation: h,
          onOpen: (n) => {
            d == null ? ((y.current = n), M(e.id)) : d(t);
          },
        },
        e.id,
      ),
    ),
    X;
  i[24] !== K || i[25] !== q || i[26] !== J || i[27] !== Y || i[28] !== ae
    ? ((X = (0, k.jsx)(`div`, {
        ref: te,
        className: `relative hide-scrollbar flex h-full snap-x snap-mandatory gap-0.5 overflow-x-auto scroll-smooth motion-reduce:scroll-auto`,
        onScroll: K,
        onScrollEnd: q,
        onPointerDown: J,
        onWheel: Y,
        children: ae,
      })),
      (i[24] = K),
      (i[25] = q),
      (i[26] = J),
      (i[27] = Y),
      (i[28] = ae),
      (i[29] = X))
    : (X = i[29]);
  let Z;
  i[30] !== u || i[31] !== g || i[32] !== p || i[33] !== R || i[34] !== I
    ? ((Z =
        u.length > 1
          ? (0, k.jsxs)(k.Fragment, {
              children: [
                (0, k.jsxs)(`div`, {
                  className: `pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 justify-between opacity-0 group-focus-within:opacity-100 group-hover:opacity-100`,
                  children: [
                    (0, k.jsx)(r, {
                      className: t(
                        `pointer-events-auto`,
                        I === 0 && `invisible`,
                      ),
                      "aria-label": g.formatMessage({
                        id: `chatgpt.imageGroup.previousPhoto`,
                        defaultMessage: `Previous photo`,
                        description: `Accessible label for the previous photo button in a ChatGPT entity photo carousel`,
                      }),
                      color: `mediaSolid`,
                      radius: `full`,
                      size: `inputIcon`,
                      onClick: () => {
                        let e = Math.max(0, I - 1);
                        (e !== I && p?.(`previous`, e), R(e));
                      },
                      children: (0, k.jsx)(n, {
                        className: `rtl:rotate-180`,
                        asset: f,
                      }),
                    }),
                    (0, k.jsx)(r, {
                      className: `pointer-events-auto`,
                      "aria-label": g.formatMessage({
                        id: `chatgpt.imageGroup.nextPhoto`,
                        defaultMessage: `Next photo`,
                        description: `Accessible label for the next photo button in a ChatGPT entity photo carousel`,
                      }),
                      color: `mediaSolid`,
                      radius: `full`,
                      size: `inputIcon`,
                      onClick: () => {
                        let e = (I + 1) % u.length;
                        (e !== I && p?.(`next`, e), R(e));
                      },
                      children: (0, k.jsx)(n, {
                        className: `rtl:rotate-180`,
                        asset: c,
                      }),
                    }),
                  ],
                }),
                u.length <= 20
                  ? (0, k.jsx)(`div`, {
                      className: `absolute inset-x-0 bottom-3 flex justify-center`,
                      children: (0, k.jsx)(`div`, {
                        className: `flex gap-2 rounded-full bg-media-background/60 p-1`,
                        children: u.map((e, n) =>
                          (0, k.jsx)(
                            `button`,
                            {
                              className: t(
                                `size-1.5 cursor-interaction rounded-full bg-media-foreground focus-visible:outline-2 focus-visible:outline-ring`,
                                n !== I && `opacity-60`,
                              ),
                              "aria-label": g.formatMessage(
                                {
                                  id: `chatgpt.imageGroup.goToPhoto`,
                                  defaultMessage: `Go to photo {number}`,
                                  description: `Accessible label for a photo carousel position indicator; number is the one-based photo position`,
                                },
                                { number: n + 1 },
                              ),
                              "aria-current": n === I ? `true` : void 0,
                              type: `button`,
                              onClick: () => R(n),
                            },
                            e.id,
                          ),
                        ),
                      }),
                    })
                  : null,
              ],
            })
          : null),
      (i[30] = u),
      (i[31] = g),
      (i[32] = p),
      (i[33] = R),
      (i[34] = I),
      (i[35] = Z))
    : (Z = i[35]);
  let Q;
  i[36] !== _ ||
  i[37] !== H ||
  i[38] !== U ||
  i[39] !== W ||
  i[40] !== G ||
  i[41] !== X ||
  i[42] !== Z
    ? ((Q = (0, k.jsxs)(`div`, {
        ref: _,
        className: H,
        "data-entity-photos": !0,
        "aria-label": U,
        "aria-roledescription": W,
        role: `region`,
        onKeyDown: G,
        children: [X, Z],
      })),
      (i[36] = _),
      (i[37] = H),
      (i[38] = U),
      (i[39] = W),
      (i[40] = G),
      (i[41] = X),
      (i[42] = Z),
      (i[43] = Q))
    : (Q = i[43]);
  let $;
  i[44] !== o ||
  i[45] !== l ||
  i[46] !== u ||
  i[47] !== y ||
  i[48] !== F ||
  i[49] !== P ||
  i[50] !== M
    ? (($ =
        F == null
          ? null
          : (0, k.jsx)(T, {
              conversationId: o,
              image: F,
              imageAssetResolver: l,
              imageNumber: P + 1,
              onClose: () => M(null),
              onCloseAutoFocus: (e) => {
                (e.preventDefault(), y.current?.focus());
              },
              onPreviousImage: P > 0 ? () => M(u[P - 1].id) : void 0,
              onNextImage: P < u.length - 1 ? () => M(u[P + 1].id) : void 0,
            })),
      (i[44] = o),
      (i[45] = l),
      (i[46] = u),
      (i[47] = y),
      (i[48] = F),
      (i[49] = P),
      (i[50] = M),
      (i[51] = $))
    : ($ = i[51]);
  let oe;
  return (
    i[52] !== Q || i[53] !== $ || i[54] !== V
      ? ((oe = (0, k.jsxs)(`div`, {
          className: V,
          "data-testid": `chatgpt-image-group-carousel`,
          children: [Q, $],
        })),
        (i[52] = Q),
        (i[53] = $),
        (i[54] = V),
        (i[55] = oe))
      : (oe = i[55]),
    oe
  );
}
function w(e) {
  let n = (0, D.c)(34),
    {
      conversationId: r,
      fallbackSrc: i,
      image: a,
      imageAssetResolver: o,
      imageNumber: s,
      imageRef: c,
      onOpen: l,
      single: u,
      presentation: d,
    } = e,
    f = ee(),
    [p, m] = (0, O.useState)(null),
    h = a.previewSrc ?? a.src,
    g;
  n[0] !== r || n[1] !== o || n[2] !== h
    ? ((g = {
        src: h,
        conversationId: r,
        imageAssetResolver: o,
        shouldLoadFileDataUrl: !1,
      }),
      (n[0] = r),
      (n[1] = o),
      (n[2] = h),
      (n[3] = g))
    : (g = n[3]);
  let { previewSrc: _ } = v(g),
    y = i != null && (_ == null || p !== _),
    b = u && `w-full`,
    x = !u && (d === `dialog` ? `w-2/3` : `max-w-19/20`),
    S;
  n[4] !== b || n[5] !== x
    ? ((S = t(
        `relative h-full shrink-0 snap-center cursor-interaction overflow-hidden bg-surface-secondary first:snap-start last:snap-end focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring`,
        b,
        x,
      )),
      (n[4] = b),
      (n[5] = x),
      (n[6] = S))
    : (S = n[6]);
  let C;
  n[7] !== i ||
  n[8] !== a.height ||
  n[9] !== a.width ||
  n[10] !== d ||
  n[11] !== u
    ? ((C =
        u || d === `dialog`
          ? void 0
          : {
              aspectRatio:
                i == null ? `${a.width ?? 1}/${a.height ?? 1}` : `5/4`,
            }),
      (n[7] = i),
      (n[8] = a.height),
      (n[9] = a.width),
      (n[10] = d),
      (n[11] = u),
      (n[12] = C))
    : (C = n[12]);
  let w;
  n[13] !== s || n[14] !== f
    ? ((w = f.formatMessage(
        {
          id: `chatgpt.imageGroup.openPhoto`,
          defaultMessage: `Open photo {number}`,
          description: `Accessible label for opening a full-size image from a ChatGPT entity photo carousel; number is the one-based photo position`,
        },
        { number: s },
      )),
      (n[13] = s),
      (n[14] = f),
      (n[15] = w))
    : (w = n[15]);
  let T;
  n[16] === l
    ? (T = n[17])
    : ((T = (e) => l(e.currentTarget)), (n[16] = l), (n[17] = T));
  let E;
  n[18] !== i || n[19] !== c || n[20] !== _ || n[21] !== y
    ? ((E =
        _ == null
          ? (0, k.jsx)(te, { className: `h-full w-full` })
          : (0, k.jsx)(`img`, {
              ref: y ? void 0 : c,
              className: `h-full w-full object-cover`,
              src: _,
              alt: ``,
              draggable: !1,
              loading: i == null ? `lazy` : `eager`,
              referrerPolicy: `no-referrer`,
              onLoad: () => m(_),
            })),
      (n[18] = i),
      (n[19] = c),
      (n[20] = _),
      (n[21] = y),
      (n[22] = E))
    : (E = n[22]);
  let A;
  n[23] !== i || n[24] !== c || n[25] !== y
    ? ((A = y
        ? (0, k.jsx)(`img`, {
            ref: c,
            className: `pointer-events-none absolute inset-0 h-full w-full object-cover`,
            src: i,
            alt: ``,
            "aria-hidden": !0,
            draggable: !1,
            fetchPriority: `high`,
            loading: `eager`,
            referrerPolicy: `no-referrer`,
          })
        : null),
      (n[23] = i),
      (n[24] = c),
      (n[25] = y),
      (n[26] = A))
    : (A = n[26]);
  let j;
  return (
    n[27] !== A ||
    n[28] !== S ||
    n[29] !== C ||
    n[30] !== w ||
    n[31] !== T ||
    n[32] !== E
      ? ((j = (0, k.jsxs)(`button`, {
          className: S,
          style: C,
          "aria-label": w,
          type: `button`,
          onClick: T,
          children: [E, A],
        })),
        (n[27] = A),
        (n[28] = S),
        (n[29] = C),
        (n[30] = w),
        (n[31] = T),
        (n[32] = E),
        (n[33] = j))
      : (j = n[33]),
    j
  );
}
function T(e) {
  let t = (0, D.c)(16),
    {
      conversationId: n,
      image: r,
      imageAssetResolver: i,
      imageNumber: a,
      onClose: o,
      onCloseAutoFocus: s,
      onNextImage: c,
      onPreviousImage: l,
    } = e,
    u = ee(),
    d;
  t[0] !== n || t[1] !== r.src || t[2] !== i
    ? ((d = {
        src: r.src,
        conversationId: n,
        imageAssetResolver: i,
        shouldLoadFileDataUrl: !1,
      }),
      (t[0] = n),
      (t[1] = r.src),
      (t[2] = i),
      (t[3] = d))
    : (d = t[3]);
  let { previewSrc: f } = v(d);
  if (f == null) return null;
  let p;
  t[4] !== a || t[5] !== u
    ? ((p = u.formatMessage(
        {
          id: `chatgpt.imageGroup.photoAlt`,
          defaultMessage: `Photo {number}`,
          description: `Alt text for a full-size photo in the ChatGPT entity image viewer; number is the one-based photo position`,
        },
        { number: a },
      )),
      (t[4] = a),
      (t[5] = u),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === o
    ? (m = t[8])
    : ((m = (e) => {
        e || o();
      }),
      (t[7] = o),
      (t[8] = m));
  let g;
  return (
    t[9] !== s ||
    t[10] !== c ||
    t[11] !== l ||
    t[12] !== f ||
    t[13] !== p ||
    t[14] !== m
      ? ((g = (0, k.jsx)(h, {
          alt: p,
          src: f,
          showDownload: !1,
          imageReferrerPolicy: `no-referrer`,
          open: !0,
          onCloseAutoFocus: s,
          onOpenChange: m,
          onNextImage: c,
          onPreviousImage: l,
        })),
        (t[9] = s),
        (t[10] = c),
        (t[11] = l),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m),
        (t[15] = g))
      : (g = t[15]),
    g
  );
}
function E(e, t) {
  let n = e.children.item(t);
  if (!(n instanceof HTMLElement)) return 0;
  let r = getComputedStyle(e).direction === `rtl`,
    i = e.scrollWidth - e.clientWidth,
    a = n.offsetLeft - (e.clientWidth - n.offsetWidth) / 2;
  return (
    t === 0
      ? (a = 0)
      : t === e.children.length - 1 &&
        (a = r ? n.offsetLeft : n.offsetLeft + n.offsetWidth - e.clientWidth),
    r ? Math.max(-i, Math.min(0, a)) : Math.max(0, Math.min(i, a))
  );
}
var D, O, k;
function A() {
  return (A = e(() => {
    ((D = p()),
      d(),
      m(),
      s(),
      (O = l()),
      i(),
      a(),
      o(),
      _(),
      y(),
      g(),
      S(),
      (k = u()));
  }))();
}
export { S as i, A as n, x as r, C as t };
//# sourceMappingURL=image-group-carousel-b1afad6f6d96.js.map
