import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $Rt as n,
  Bvt as r,
  D7 as i,
  GJt as a,
  Gvt as o,
  Hpt as s,
  KJt as c,
  KT as l,
  L7t as u,
  ME as d,
  Nin as f,
  Oin as p,
  PE as m,
  QMt as h,
  Rin as g,
  UT as _,
  WT as v,
  Y5t as y,
  ZRt as b,
  _7t as x,
  b7t as S,
  c6 as C,
  cE as w,
  cfn as T,
  d6 as E,
  d7t as D,
  dDt as O,
  eln as k,
  f7t as A,
  i7t as j,
  ikt as M,
  k7t as N,
  lE as ee,
  lkt as P,
  m7t as F,
  mkt as I,
  pDt as L,
  qT as te,
  sfn as R,
  vtt as z,
  y7t as ne,
  zpt as B,
} from "./app-shared-122c56612a72.js";
import {
  $In as V,
  HIn as H,
  Jf as U,
  Mqt as W,
  XFt as G,
  YFt as K,
  Yf as re,
  a9 as ie,
  jqt as ae,
  s9 as oe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ef as se,
  Xt as ce,
  Zt as le,
  _t as ue,
  gt as de,
  wf as fe,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as pe,
  t as me,
} from "./use-chatgpt-composer-controller-2efee23098d6.js";
import { r as he, t as ge } from "./document-title-bf42f134362c.js";
var _e, ve, ye, be, xe;
function Se() {
  return (Se = e(() => {
    ((_e = (function (e) {
      return (
        (e.CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_UNSPECIFIED = `CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_UNSPECIFIED`),
        (e.CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_CAROUSEL = `CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_CAROUSEL`),
        (e.CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_GRID = `CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_GRID`),
        (e.UNRECOGNIZED = `UNRECOGNIZED`),
        e
      );
    })({})),
      (ve = {
        $type: `protobuf_analytics_events.v1.ChatgptShoppingHomeImpression`,
      }),
      (ye = {
        $type: `protobuf_analytics_events.v1.ChatgptShoppingHomePromptImpression`,
      }),
      (be = {
        $type: `protobuf_analytics_events.v1.ChatgptShoppingHomePromptSelected`,
      }),
      (xe = {
        $type: `protobuf_analytics_events.v1.ChatgptShoppingHomePromptSent`,
      }));
  }))();
}
function Ce(e) {
  n(e, ve, {});
}
function we(e, t) {
  n(e, ye, De(t));
}
function Te(e, t) {
  n(e, be, De(t));
}
function Ee(e, t) {
  n(e, xe, { ...De(t), shoppingSendUuid: t.shoppingSendUuid });
}
function De(e) {
  let t;
  return (
    e.promptGroupKind === `carousel`
      ? (t = _e.CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_CAROUSEL)
      : e.promptGroupKind === `grid` &&
        (t = _e.CHATGPT_SHOPPING_HOME_PROMPT_GROUP_KIND_GRID),
    {
      promptId: e.promptId,
      promptGroupId: e.promptGroupId,
      position: e.position,
      promptGroupKind: t,
    }
  );
}
function Oe() {
  return (Oe = e(() => {
    (Se(), b());
  }))();
}
function ke(e) {
  let t = (0, je.c)(35),
    {
      item: n,
      context: r,
      hero: o,
      active: s,
      clone: c,
      disabled: l,
      onSelect: u,
    } = e,
    d = o !== void 0 && o,
    p = s !== void 0 && s,
    m = c !== void 0 && c,
    h = F(a),
    g = (0, q.useRef)(!1),
    [_, v] = (0, q.useState)(null),
    y;
  t[0] !== m || t[1] !== r || t[2] !== h
    ? ((y = () => {
        !g.current && !m && ((g.current = !0), we(h, r));
      }),
      (t[0] = m),
      (t[1] = r),
      (t[2] = h),
      (t[3] = y))
    : (y = t[3]);
  let b = y,
    x = (0, q.useEffectEvent)(b),
    S;
  t[4] !== p || t[5] !== x
    ? ((S = () => {
        p && x();
      }),
      (t[4] = p),
      (t[5] = x),
      (t[6] = S))
    : (S = t[6]);
  let C;
  (t[7] === p ? (C = t[8]) : ((C = [p]), (t[7] = p), (t[8] = C)),
    (0, q.useEffect)(S, C));
  let w;
  t[9] !== d || t[10] !== b
    ? ((w = (e) => {
        if (e == null || d || g.current) return;
        let t = new IntersectionObserver(
          (e) => {
            e.some(Ae) && (b(), t.disconnect());
          },
          { threshold: 0.5 },
        );
        return (t.observe(e), () => t.disconnect());
      }),
      (t[9] = d),
      (t[10] = b),
      (t[11] = w))
    : (w = t[11]);
  let T = `group/use relative flex w-full cursor-interaction flex-col overflow-hidden rounded-2xl bg-surface-secondary text-start outline-none select-none focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-ring ${d ? `aspect-[2/1] md:aspect-[2.5/1]` : `aspect-[3/4]`}`,
    E = m ? -1 : void 0,
    D;
  t[12] !== r || t[13] !== l || t[14] !== n || t[15] !== u
    ? ((D = () => {
        l || u(n, r);
      }),
      (t[12] = r),
      (t[13] = l),
      (t[14] = n),
      (t[15] = u),
      (t[16] = D))
    : (D = t[16]);
  let O;
  t[17] !== _ || t[18] !== n.image_url
    ? ((O =
        n.image_url && _ !== n.image_url
          ? (0, J.jsx)(`img`, {
              className: `h-full w-full object-cover`,
              src: n.image_url,
              alt: ``,
              loading: `lazy`,
              draggable: !1,
              onError: () => v(n.image_url),
            })
          : (0, J.jsx)(`div`, {
              className: `flex h-full w-full items-center justify-center text-tertiary`,
              children: (0, J.jsx)(i, {}),
            })),
      (t[17] = _),
      (t[18] = n.image_url),
      (t[19] = O))
    : (O = t[19]);
  let k;
  t[20] === d
    ? (k = t[21])
    : ((k = d
        ? (0, J.jsx)(`div`, {
            className: `absolute start-3 top-3`,
            children: (0, J.jsx)(K, {
              children: (0, J.jsx)(f, {
                id: `shopping-home-carousel-try-it-pill`,
                defaultMessage: `Try it`,
                description: `Short CTA pill in the top-left of a Shopping home carousel card. Means 'Try this shopping idea' by running this suggestion or prompt, not 'try the product.' Imperative tone. Space-limited label.`,
              }),
            }),
          })
        : null),
      (t[20] = d),
      (t[21] = k));
  let A = d
      ? `line-clamp-2 w-full text-start text-xl font-medium wrap-break-word`
      : `line-clamp-2 w-full text-start text-sm leading-5 font-medium wrap-break-word`,
    j;
  t[22] !== n.title || t[23] !== A
    ? ((j = (0, J.jsx)(`div`, {
        className: `pointer-events-none absolute inset-x-0 bottom-0 flex min-h-14 items-end bg-linear-to-t from-media-background/80 via-media-background/30 to-transparent px-3 pt-8 pb-3 text-media-foreground`,
        children: (0, J.jsx)(`span`, { className: A, children: n.title }),
      })),
      (t[22] = n.title),
      (t[23] = A),
      (t[24] = j))
    : (j = t[24]);
  let M;
  return (
    t[25] !== l ||
    t[26] !== n.title ||
    t[27] !== D ||
    t[28] !== O ||
    t[29] !== k ||
    t[30] !== j ||
    t[31] !== w ||
    t[32] !== T ||
    t[33] !== E
      ? ((M = (0, J.jsxs)(`button`, {
          ref: w,
          className: T,
          type: `button`,
          "aria-label": n.title,
          "aria-disabled": l,
          tabIndex: E,
          onClick: D,
          children: [O, k, j],
        })),
        (t[25] = l),
        (t[26] = n.title),
        (t[27] = D),
        (t[28] = O),
        (t[29] = k),
        (t[30] = j),
        (t[31] = w),
        (t[32] = T),
        (t[33] = E),
        (t[34] = M))
      : (M = t[34]),
    M
  );
}
function Ae(e) {
  return e.isIntersecting && e.intersectionRatio >= 0.5;
}
var je, q, J;
function Me() {
  return (Me = e(() => {
    ((je = R()), A(), (q = T()), p(), G(), z(), c(), Oe(), (J = k()));
  }))();
}
function Ne(e) {
  let t = (0, Pe.c)(70),
    { group: n, disabled: r, onSelect: i } = e,
    a = g(),
    o = ne(v),
    s = (0, Y.useRef)(null),
    c = (0, Y.useRef)(0),
    [l, u] = (0, Y.useState)(0),
    [f, p] = (0, Y.useState)(!1),
    [m, h] = (0, Y.useState)(!1),
    [_, y] = (0, Y.useState)(!1),
    b = n.items.length,
    x = b > 1,
    S;
  t[0] !== b || t[1] !== n.items || t[2] !== x
    ? ((S = x ? [n.items[b - 1], ...n.items, n.items[0]] : n.items),
      (t[0] = b),
      (t[1] = n.items),
      (t[2] = x),
      (t[3] = S))
    : (S = t[3]);
  let w = S,
    T;
  t[4] !== b || t[5] !== x
    ? ((T = (e) => {
        if (((s.current = e), e == null || !x)) return;
        let t = () => {
            let t = getComputedStyle(e).direction === `rtl` ? -1 : 1;
            e.scrollTo({
              left: t * (c.current + 1) * e.clientWidth,
              behavior: `instant`,
            });
          },
          n = () => {
            if (e.clientWidth === 0) return;
            let n = Math.round(Math.abs(e.scrollLeft) / e.clientWidth) - 1;
            (n < 0 || n >= b) && t();
          };
        t();
        let r = new ResizeObserver(t);
        return (
          r.observe(e),
          e.addEventListener(`scrollend`, n),
          () => {
            (r.disconnect(),
              e.removeEventListener(`scrollend`, n),
              (s.current = null));
          }
        );
      }),
      (t[4] = b),
      (t[5] = x),
      (t[6] = T))
    : (T = t[6]);
  let D = ee(T),
    O;
  t[7] === o
    ? (O = t[8])
    : ((O = (e) => {
        let t = s.current;
        if (t == null) return;
        let n = getComputedStyle(t).direction === `rtl` ? -1 : 1;
        t.scrollTo({
          left: n * (c.current + 1 + e) * t.clientWidth,
          behavior: o ? `instant` : `smooth`,
        });
      }),
      (t[7] = o),
      (t[8] = O));
  let k = O,
    A;
  t[9] === k ? (A = t[10]) : ((A = () => k(1)), (t[9] = k), (t[10] = A));
  let j = (0, Y.useEffectEvent)(A),
    M;
  t[11] !== j ||
  t[12] !== m ||
  t[13] !== f ||
  t[14] !== x ||
  t[15] !== _ ||
  t[16] !== o
    ? ((M = () => {
        if (!x || o || f || m || _) return;
        let e = window.setTimeout(j, 5e3);
        return () => window.clearTimeout(e);
      }),
      (t[11] = j),
      (t[12] = m),
      (t[13] = f),
      (t[14] = x),
      (t[15] = _),
      (t[16] = o),
      (t[17] = M))
    : (M = t[17]);
  let N;
  (t[18] !== l ||
  t[19] !== m ||
  t[20] !== f ||
  t[21] !== x ||
  t[22] !== _ ||
  t[23] !== o
    ? ((N = [l, x, o, f, m, _]),
      (t[18] = l),
      (t[19] = m),
      (t[20] = f),
      (t[21] = x),
      (t[22] = _),
      (t[23] = o),
      (t[24] = N))
    : (N = t[24]),
    (0, Y.useEffect)(M, N));
  let P, F, I, L, te, R, z;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = () => p(!0)),
      (R = () => {
        (p(!1), y(!1));
      }),
      (z = () => h(!0)),
      (P = (e) => {
        e.currentTarget.contains(e.relatedTarget) || h(!1);
      }),
      (F = () => y(!0)),
      (I = () => y(!1)),
      (L = () => y(!1)),
      (t[25] = P),
      (t[26] = F),
      (t[27] = I),
      (t[28] = L),
      (t[29] = te),
      (t[30] = R),
      (t[31] = z))
    : ((P = t[25]),
      (F = t[26]),
      (I = t[27]),
      (L = t[28]),
      (te = t[29]),
      (R = t[30]),
      (z = t[31]));
  let B;
  t[32] === a
    ? (B = t[33])
    : ((B = a.formatMessage({
        id: `shopping.home.carousel.roleDescription`,
        defaultMessage: `carousel`,
        description: `Accessible role description for a horizontally scrolling set of featured shopping suggestions.`,
      })),
      (t[32] = a),
      (t[33] = B));
  let V;
  t[34] === a
    ? (V = t[35])
    : ((V = a.formatMessage({
        id: `shopping.home.carousel.label`,
        defaultMessage: `Shopping home carousel`,
        description: `Accessible label for the carousel of featured shopping suggestions on the Shopping home page.`,
      })),
      (t[34] = a),
      (t[35] = V));
  let H;
  t[36] !== b || t[37] !== x
    ? ((H = (e) => {
        let t = e.currentTarget;
        if (!x || t.clientWidth === 0) return;
        let n =
          (Math.round(Math.abs(t.scrollLeft) / t.clientWidth) - 1 + b) % b;
        ((c.current = n), u(n));
      }),
      (t[36] = b),
      (t[37] = x),
      (t[38] = H))
    : (H = t[38]);
  let U;
  if (
    t[39] !== l ||
    t[40] !== b ||
    t[41] !== r ||
    t[42] !== n.id ||
    t[43] !== n.kind ||
    t[44] !== x ||
    t[45] !== i ||
    t[46] !== w
  ) {
    let e;
    (t[48] !== l ||
    t[49] !== b ||
    t[50] !== r ||
    t[51] !== n.id ||
    t[52] !== n.kind ||
    t[53] !== x ||
    t[54] !== i ||
    t[55] !== w.length
      ? ((e = (e, t) => {
          let a = x && (t === 0 || t === w.length - 1),
            o = x ? (t - 1 + b) % b : t;
          return (0, X.jsx)(
            `div`,
            {
              className: `min-w-0 shrink-0 basis-full snap-start`,
              "aria-hidden": a || o !== l,
              inert: !a && o !== l,
              children: (0, X.jsx)(ke, {
                item: e,
                context: {
                  promptId: e.id,
                  promptGroupId: n.id,
                  promptGroupKind: n.kind,
                  position: o,
                },
                hero: !0,
                active: !a && o === l,
                clone: a,
                disabled: r,
                onSelect: i,
              }),
            },
            `${a ? `clone` : `item`}:${e.id}:${t}`,
          );
        }),
        (t[48] = l),
        (t[49] = b),
        (t[50] = r),
        (t[51] = n.id),
        (t[52] = n.kind),
        (t[53] = x),
        (t[54] = i),
        (t[55] = w.length),
        (t[56] = e))
      : (e = t[56]),
      (U = w.map(e)),
      (t[39] = l),
      (t[40] = b),
      (t[41] = r),
      (t[42] = n.id),
      (t[43] = n.kind),
      (t[44] = x),
      (t[45] = i),
      (t[46] = w),
      (t[47] = U));
  } else U = t[47];
  let W;
  t[57] !== D || t[58] !== B || t[59] !== V || t[60] !== H || t[61] !== U
    ? ((W = (0, X.jsx)(`div`, {
        ref: D,
        className: `hide-scrollbar flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain`,
        role: `group`,
        "aria-roledescription": B,
        "aria-label": V,
        onScroll: H,
        children: U,
      })),
      (t[57] = D),
      (t[58] = B),
      (t[59] = V),
      (t[60] = H),
      (t[61] = U),
      (t[62] = W))
    : (W = t[62]);
  let G;
  t[63] !== a || t[64] !== x || t[65] !== k
    ? ((G = x
        ? (0, X.jsxs)(`div`, {
            className: `pointer-events-none absolute inset-x-0 top-1/2 z-10 flex -translate-y-1/2 justify-between px-1`,
            children: [
              (0, X.jsx)(d, {
                className: `pointer-events-auto`,
                color: `outlineSurface`,
                radius: `full`,
                size: `dialog`,
                uniform: !0,
                "aria-label": a.formatMessage({
                  id: `shopping.home.carousel.previous`,
                  defaultMessage: `Previous shopping suggestion`,
                  description: `Accessible label for the control showing the previous featured shopping suggestion.`,
                }),
                onClick: () => k(-1),
                children: (0, X.jsx)(C, {}),
              }),
              (0, X.jsx)(d, {
                className: `pointer-events-auto`,
                color: `outlineSurface`,
                radius: `full`,
                size: `dialog`,
                uniform: !0,
                "aria-label": a.formatMessage({
                  id: `shopping.home.carousel.next`,
                  defaultMessage: `Next shopping suggestion`,
                  description: `Accessible label for the control showing the next featured shopping suggestion.`,
                }),
                onClick: () => k(1),
                children: (0, X.jsx)(E, {}),
              }),
            ],
          })
        : null),
      (t[63] = a),
      (t[64] = x),
      (t[65] = k),
      (t[66] = G))
    : (G = t[66]);
  let K;
  return (
    t[67] !== W || t[68] !== G
      ? ((K = (0, X.jsxs)(`div`, {
          className: `relative min-w-0`,
          onPointerEnter: te,
          onPointerLeave: R,
          onFocusCapture: z,
          onBlurCapture: P,
          onPointerDown: F,
          onPointerUp: I,
          onPointerCancel: L,
          children: [W, G],
        })),
        (t[67] = W),
        (t[68] = G),
        (t[69] = K))
      : (K = t[69]),
    K
  );
}
var Pe, Y, X;
function Fe() {
  return (Fe = e(() => {
    ((Pe = R()), A(), (Y = T()), p(), m(), z(), _(), w(), Me(), (X = k()));
  }))();
}
function Ie(e, t) {
  let n = e
      .map((e) => ({
        ...e,
        items: e.items.flatMap((t) => {
          let n = t.action ?? e.action;
          return n.input_requirements != null &&
            n.input_requirements.source !== `prompt_only`
            ? []
            : [
                {
                  ...t,
                  action: { ...n, strategy: n.strategy ?? `auto_send` },
                  system_hint: t.system_hint ?? e.system_hint ?? null,
                  dev_hint: t.dev_hint ?? e.dev_hint ?? null,
                },
              ];
        }),
      }))
      .filter((e) => e.items.length > 0),
    r = n.findIndex((e) => e.kind === `carousel`),
    i = n.findIndex((e) => e.kind === `grid`);
  if (r === -1 || i === -1) return n;
  let a = n[r],
    o = n[i];
  if (
    [
      `back-to-school-shopping`,
      `fathers-day-gift-ideas`,
      `graduation-gift-ideas`,
    ].includes(a.id)
  )
    return n;
  let s = o.items.length % t;
  if (s === 0) return n;
  let c = t - s;
  return (
    a.items.length > c && c <= s
      ? ((n[r] = { ...a, items: a.items.slice(0, -c) }),
        (n[i] = { ...o, items: [...o.items, ...a.items.slice(-c)] }))
      : ((n[r] = { ...a, items: [...a.items, ...o.items.slice(-s)] }),
        (n[i] = { ...o, items: o.items.slice(0, -s) })),
    n
  );
}
var Le;
function Re() {
  return (Re = e(() => {
    (A(),
      I(),
      o(),
      c(),
      h(),
      (Le = N(a, (e, { get: n }) => {
        let i = n(M);
        return {
          queryKey: [`shopping-home`, i, n(P), e],
          enabled: n(t, `1008193688`),
          staleTime: 3e5,
          queryFn: ({ signal: t }) =>
            r.safeGet(`/shopping/home`, {
              additionalHeaders:
                i == null ? void 0 : { "ChatGPT-Account-ID": i },
              parameters: e == null ? void 0 : { query: { campaign: e } },
              signal: t,
            }),
        };
      })));
  }))();
}
function ze(e) {
  let t = (0, He.c)(35),
    { campaign: n, composer: r, disabled: i, onSelect: a } = e,
    o = i !== void 0 && i,
    { data: s, isPending: c, isError: l, refetch: u } = x(Le, n),
    p = te(`(min-width: 768px)`),
    m,
    h,
    g,
    _,
    v,
    y,
    b,
    S;
  if (
    t[0] !== r ||
    t[1] !== s ||
    t[2] !== o ||
    t[3] !== l ||
    t[4] !== c ||
    t[5] !== a ||
    t[6] !== u ||
    t[7] !== p
  ) {
    let e = s == null ? void 0 : Ie(s.groups, p ? 3 : 2);
    ((b = `flex min-w-0 flex-col gap-8 pb-32 md:pb-0`),
      t[16] === r
        ? (S = t[17])
        : ((S = (0, Z.jsx)(`div`, {
            className: `fixed inset-x-0 bottom-0 z-10 bg-surface px-4 pt-4 pb-[max(env(safe-area-inset-bottom),--spacing(4))] md:static md:px-0 md:py-0`,
            children: (0, Z.jsx)(`div`, {
              className: `mx-auto w-full max-w-3xl`,
              children: r,
            }),
          })),
          (t[16] = r),
          (t[17] = S)),
      (m = `flex min-w-0 flex-col gap-8`),
      (h = c),
      t[18] !== l || t[19] !== u
        ? ((g = l
            ? (0, Z.jsxs)(`div`, {
                role: `alert`,
                className: `flex flex-wrap items-center gap-2 text-sm text-secondary`,
                children: [
                  (0, Z.jsx)(f, {
                    id: `shopping.home.catalog.loadError`,
                    defaultMessage: `Shopping suggestions couldn't be loaded`,
                    description: `Error on the Shopping home page when its suggested shopping prompts cannot load. Users can retry or write their own prompt.`,
                  }),
                  (0, Z.jsx)(d, {
                    color: `secondary`,
                    onClick: () => void u(),
                    children: (0, Z.jsx)(f, {
                      id: `shopping.home.catalog.retry`,
                      defaultMessage: `Retry`,
                      description: `Button that retries loading suggested shopping prompts on the Shopping home page.`,
                    }),
                  }),
                ],
              })
            : null),
          (t[18] = l),
          (t[19] = u),
          (t[20] = g))
        : (g = t[20]),
      t[21] !== s || t[22] !== c
        ? ((_ =
            c && s == null
              ? (0, Z.jsxs)(`div`, {
                  className: `flex flex-col gap-8`,
                  "aria-hidden": !0,
                  children: [
                    (0, Z.jsx)(U, {
                      className: `aspect-[2/1] rounded-2xl md:aspect-[2.5/1]`,
                    }),
                    (0, Z.jsx)(`div`, {
                      className: `grid grid-cols-2 gap-4 md:grid-cols-3`,
                      children: Array.from({ length: 6 }, Ve),
                    }),
                  ],
                })
              : null),
          (t[21] = s),
          (t[22] = c),
          (t[23] = _))
        : (_ = t[23]),
      (v =
        e?.length === 0 && !l
          ? (0, Z.jsx)(ae, {
              title: (0, Z.jsx)(f, {
                id: `shopping.home.catalog.empty`,
                defaultMessage: `What are you shopping for?`,
                description: `Empty state title on Shopping home when there are no suggested prompts. Invites the user to describe what they want to buy.`,
              }),
              description: (0, Z.jsx)(f, {
                id: `shopping.home.catalog.emptyDescription`,
                defaultMessage: `Tell ChatGPT what you're looking for`,
                description: `Instruction in Shopping home's empty suggestions state, directing the user to write their own shopping request in the composer.`,
              }),
            })
          : null),
      (y = e?.map((e) =>
        (0, Z.jsx)(
          `section`,
          {
            "aria-label": e.title,
            children:
              e.kind === `carousel`
                ? (0, Z.jsx)(
                    Ne,
                    { group: e, disabled: o, onSelect: a },
                    e.items.map(Be).join(`:`),
                  )
                : (0, Z.jsx)(`div`, {
                    className: `grid grid-cols-2 gap-4 md:grid-cols-3`,
                    children: e.items.map((t, n) =>
                      (0, Z.jsx)(
                        ke,
                        {
                          item: t,
                          context: {
                            promptId: t.id,
                            promptGroupId: e.id,
                            promptGroupKind: e.kind,
                            position: n,
                          },
                          disabled: o,
                          onSelect: a,
                        },
                        t.id,
                      ),
                    ),
                  }),
          },
          e.id,
        ),
      )),
      (t[0] = r),
      (t[1] = s),
      (t[2] = o),
      (t[3] = l),
      (t[4] = c),
      (t[5] = a),
      (t[6] = u),
      (t[7] = p),
      (t[8] = m),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b),
      (t[15] = S));
  } else
    ((m = t[8]),
      (h = t[9]),
      (g = t[10]),
      (_ = t[11]),
      (v = t[12]),
      (y = t[13]),
      (b = t[14]),
      (S = t[15]));
  let C;
  t[24] !== m ||
  t[25] !== h ||
  t[26] !== g ||
  t[27] !== _ ||
  t[28] !== v ||
  t[29] !== y
    ? ((C = (0, Z.jsxs)(`div`, {
        className: m,
        "aria-busy": h,
        children: [g, _, v, y],
      })),
      (t[24] = m),
      (t[25] = h),
      (t[26] = g),
      (t[27] = _),
      (t[28] = v),
      (t[29] = y),
      (t[30] = C))
    : (C = t[30]);
  let w;
  return (
    t[31] !== C || t[32] !== b || t[33] !== S
      ? ((w = (0, Z.jsxs)(`div`, { className: b, children: [S, C] })),
        (t[31] = C),
        (t[32] = b),
        (t[33] = S),
        (t[34] = w))
      : (w = t[34]),
    w
  );
}
function Be(e) {
  return e.id;
}
function Ve(e, t) {
  return (0, Z.jsx)(U, { className: `aspect-[3/4] rounded-2xl` }, t);
}
var He, Z;
function Ue() {
  return (Ue = e(() => {
    ((He = R()), A(), p(), m(), W(), re(), l(), Me(), Fe(), Re(), (Z = k()));
  }))();
}
function We() {
  let e = (0, qe.c)(13),
    t = g(),
    n = ne(M),
    r = ne(P),
    i;
  e[0] !== n || e[1] !== r
    ? ((i = JSON.stringify([n, r])), (e[0] = n), (e[1] = r), (e[2] = i))
    : (i = e[2]);
  let a = i,
    o;
  e[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, $.jsx)(f, {
        id: `shopping.home.title`,
        defaultMessage: `Try shopping on ChatGPT`,
        description: `Promotional headline at the top of the Shopping home inviting users to try the Shopping feature within the app. Use an inviting CTA tone; 'shopping' includes browsing/searching/comparing/buying products.`,
      })),
      (e[3] = o))
    : (o = e[3]);
  let s;
  e[4] === t
    ? (s = e[5])
    : ((s = t.formatMessage({
        id: `shopping.home.documentTitle`,
        defaultMessage: `Shopping | ChatGPT`,
        description: `Browser tab title for the Shopping discovery page in ChatGPT`,
      })),
      (e[4] = t),
      (e[5] = s));
  let c;
  e[6] === s
    ? (c = e[7])
    : ((c = (0, $.jsx)(ge, { title: s })), (e[6] = s), (e[7] = c));
  let l;
  e[8] === a
    ? (l = e[9])
    : ((l = (0, $.jsx)(Ge, { accountKey: a }, a)), (e[8] = a), (e[9] = l));
  let u;
  return (
    e[10] !== c || e[11] !== l
      ? ((u = (0, $.jsxs)(ie, {
          title: o,
          headerVariant: `compact`,
          contentWidth: `wide`,
          animateContentLayout: !1,
          children: [c, l],
        })),
        (e[10] = c),
        (e[11] = l),
        (e[12] = u))
      : (u = e[12]),
    u
  );
}
function Ge(e) {
  let t = (0, qe.c)(8),
    { accountKey: n } = e,
    r = x(Je, n),
    i;
  t[0] === r
    ? (i = t[1])
    : ((i = {
        kind: `chatgpt`,
        conversationId: r,
        browserTabMentionConversationId: null,
        routeConversationId: null,
      }),
      (t[0] = r),
      (t[1] = i));
  let a;
  t[2] !== n || t[3] !== r
    ? ((a = (0, $.jsx)(Ke, { accountKey: n, conversationId: r }, r)),
      (t[2] = n),
      (t[3] = r),
      (t[4] = a))
    : (a = t[4]);
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, $.jsx)(S, { scope: H, value: i, children: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function Ke(e) {
  let t = (0, qe.c)(38),
    { accountKey: n, conversationId: r } = e,
    i = F(a),
    o = g(),
    s = j(),
    [c] = D(),
    l;
  t[0] === r
    ? (l = t[1])
    : ((l = { conversationId: r }), (t[0] = r), (t[1] = l));
  let u = pe(l),
    [d, f] = (0, Q.useState)(null),
    [p, m] = (0, Q.useState)(null),
    h = (0, Q.useRef)(!1),
    _ = (0, Q.useRef)(null),
    v,
    y;
  (t[2] === i
    ? ((v = t[3]), (y = t[4]))
    : ((v = () => {
        h.current || ((h.current = !0), Ce(i));
      }),
      (y = [i]),
      (t[2] = i),
      (t[3] = v),
      (t[4] = y)),
    (0, Q.useEffect)(v, y));
  let b;
  t[5] === c ? (b = t[6]) : ((b = c.get(`campaign`)), (t[5] = c), (t[6] = b));
  let x = d == null || (p?.disabled ?? !0),
    S = p?.disabled ?? !0,
    C;
  t[7] === p
    ? (C = t[8])
    : ((C = (e) => p?.onFilesDropped(e)), (t[7] = p), (t[8] = C));
  let w;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = { kind: `home`, hideDisclaimer: !0, overlayPlacement: `bottom` }),
      (t[9] = w))
    : (w = t[9]);
  let T;
  t[10] === o
    ? (T = t[11])
    : ((T = o.formatMessage({
        id: `composer.placeholder.mercuryMode`,
        defaultMessage: `Shop for anything`,
        description: `Placeholder text in the ChatGPT composer, for when shopping mode is enabled`,
      })),
      (t[10] = o),
      (t[11] = T));
  let E;
  t[12] !== u || t[13] !== i
    ? ((E = () => {
        let e = _.current;
        (Ee(i, {
          ...(e?.prompt === u.getText().trim() ? e.context : void 0),
          shoppingSendUuid: crypto.randomUUID(),
        }),
          (_.current = null));
      }),
      (t[12] = u),
      (t[13] = i),
      (t[14] = E))
    : (E = t[14]);
  let k;
  t[15] !== n || t[16] !== s || t[17] !== i
    ? ((k = (e) => {
        (i.set(Je, n, B()), s(O(e)));
      }),
      (t[15] = n),
      (t[16] = s),
      (t[17] = i),
      (t[18] = k))
    : (k = t[18]);
  let A;
  t[19] !== u || t[20] !== r || t[21] !== E || t[22] !== k || t[23] !== T
    ? ((A = (0, $.jsx)(fe, {
        placement: w,
        children: (0, $.jsx)(ce, {
          ref: f,
          composerController: u,
          conversationId: r,
          composerLayoutMode: `multiline`,
          hideSecondaryControls: !0,
          onFileDropTargetChange: m,
          placeholder: T,
          onSubmitAttempt: E,
          onSubmitAccepted: k,
          showVoiceStage: !1,
          showError: !0,
        }),
      })),
      (t[19] = u),
      (t[20] = r),
      (t[21] = E),
      (t[22] = k),
      (t[23] = T),
      (t[24] = A))
    : (A = t[24]);
  let M;
  t[25] !== A || t[26] !== S || t[27] !== C
    ? ((M = (0, $.jsx)(de, { disabled: S, onFilesDropped: C, children: A })),
      (t[25] = A),
      (t[26] = S),
      (t[27] = C),
      (t[28] = M))
    : (M = t[28]);
  let N;
  t[29] !== d || t[30] !== u || t[31] !== i
    ? ((N = (e, t) => {
        Te(i, t);
        let n = e.prompt_text.trim();
        if (n && d != null) {
          if ((u.setPromptText(n), e.action.strategy === `prefill_composer`)) {
            ((_.current = null),
              u.focus(),
              u.view.dom.scrollIntoView({ block: `center` }));
            return;
          }
          ((_.current = { prompt: n, context: t }),
            d.submitPrompt(n, { fileUploadIds: [] }));
        }
      }),
      (t[29] = d),
      (t[30] = u),
      (t[31] = i),
      (t[32] = N))
    : (N = t[32]);
  let ee;
  return (
    t[33] !== M || t[34] !== N || t[35] !== b || t[36] !== x
      ? ((ee = (0, $.jsx)(ze, {
          campaign: b,
          disabled: x,
          composer: M,
          onSelect: N,
        })),
        (t[33] = M),
        (t[34] = N),
        (t[35] = b),
        (t[36] = x),
        (t[37] = ee))
      : (ee = t[37]),
    ee
  );
}
var qe, Q, $, Je;
function Ye() {
  return (Ye = e(() => {
    ((qe = R()),
      A(),
      (Q = T()),
      p(),
      y(),
      I(),
      le(),
      ue(),
      s(),
      me(),
      L(),
      se(),
      oe(),
      he(),
      c(),
      V(),
      Oe(),
      Ue(),
      ($ = k()),
      (Je = u(a, (e) => B())));
  }))();
}
Ye();
export { We as ShoppingHomePage };
//# sourceMappingURL=page-2f013044098a.js.map
