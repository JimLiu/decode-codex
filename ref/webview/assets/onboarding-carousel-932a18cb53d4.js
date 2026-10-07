import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  ME as r,
  Nin as i,
  Oin as a,
  PE as o,
  R7t as s,
  Rin as c,
  UT as l,
  WT as u,
  _7t as d,
  cfn as f,
  eln as p,
  f7t as m,
  m7t as h,
  sfn as g,
  y7t as _,
} from "./app-shared-122c56612a72.js";
import {
  Acn as ee,
  HIt as te,
  IIt as ne,
  Ucn as v,
  VIt as y,
  Wxn as b,
  iAn as x,
  uAn as S,
} from "./app-initial-69cd8dbddec5.js";
import { n as C, t as w } from "./option-carousel-d7d3114e1bf5.js";
import {
  n as T,
  t as E,
} from "./chatgpt-conversation-composer-context-bcfa568f1b5b.js";
import {
  a as D,
  c as O,
  i as re,
  n as ie,
  o as k,
  r as A,
  s as j,
} from "./prompts-b1dd031014c8.js";
import {
  i as M,
  n as N,
  r as P,
  t as F,
} from "./uploads-integration-rail-199ad85756d8.js";
function I(e) {
  let n = (0, R.c)(48),
    { conversationId: a, disabled: o } = e,
    s = h(t),
    l = c(),
    f = (0, z.useContext)(E),
    p = f?.conversationId === a ? f.composer : null,
    m = _(V),
    { isError: g, refetch: v } = _(k),
    { isError: y, refetch: b } = _(j),
    C = _(u),
    T = d(x, a),
    D = d(ne, a),
    [O, A] = (0, z.useState)(!1),
    M;
  n[0] !== p || n[1] !== o || n[2] !== T
    ? ((M = o || S(T) || p == null),
      (n[0] = p),
      (n[1] = o),
      (n[2] = T),
      (n[3] = M))
    : (M = n[3]);
  let N = M,
    I = O && D != null,
    H;
  n[4] !== N || n[5] !== p || n[6] !== a || n[7] !== I
    ? ((H = I
        ? (0, B.jsx)(F, {
            conversationId: a,
            disabled: N,
            uploadDisabled: !p?.canOpenImagePicker,
            onBack: () => A(!1),
            onUpload: () => p?.openFileDialog(!0),
            onRecentImageSelected: () => p?.focus(),
          })
        : null),
      (n[4] = N),
      (n[5] = p),
      (n[6] = a),
      (n[7] = I),
      (n[8] = H))
    : (H = n[8]);
  let U;
  n[9] !== g || n[10] !== m.length || n[11] !== v || n[12] !== b || n[13] !== y
    ? ((U =
        m.length === 0 && (g || y)
          ? (0, B.jsxs)(`div`, {
              role: `alert`,
              className: `flex flex-wrap items-center gap-2 text-sm text-secondary`,
              children: [
                (0, B.jsx)(i, {
                  id: `images.catalog.loadError`,
                  defaultMessage: `Some image prompts couldn't be loaded`,
                  description: `Error above image creation prompt cards when the catalog or styles request fails. The neighboring Retry button reloads the missing prompts.`,
                }),
                (0, B.jsx)(r, {
                  color: `secondary`,
                  onClick: () => {
                    (v(), b());
                  },
                  children: (0, B.jsx)(i, {
                    id: `images.catalog.retry`,
                    defaultMessage: `Retry`,
                    description: `Button on the Images page that retries loading failed image creation prompt collections.`,
                  }),
                }),
              ],
            })
          : null),
      (n[9] = g),
      (n[10] = m.length),
      (n[11] = v),
      (n[12] = b),
      (n[13] = y),
      (n[14] = U))
    : (U = n[14]);
  let W;
  n[15] === l
    ? (W = n[16])
    : ((W = l.formatMessage({
        id: `images.onboarding.suggestions`,
        defaultMessage: `Image ideas`,
        description: `Accessible label for the image style cards below the image creation onboarding reply.`,
      })),
      (n[15] = l),
      (n[16] = W));
  let G;
  n[17] === l
    ? (G = n[18])
    : ((G = l.formatMessage({
        id: `images.onboarding.previous`,
        defaultMessage: `Previous image ideas`,
        description: `Show the previous page of onboarding image style cards.`,
      })),
      (n[17] = l),
      (n[18] = G));
  let K;
  n[19] === l
    ? (K = n[20])
    : ((K = l.formatMessage({
        id: `images.onboarding.next`,
        defaultMessage: `Next image ideas`,
        description: `Show the next page of onboarding image style cards.`,
      })),
      (n[19] = l),
      (n[20] = K));
  let q = N || !p?.canOpenImagePicker,
    J;
  n[21] === p
    ? (J = n[22])
    : ((J = () => p?.openFileDialog(!0)), (n[21] = p), (n[22] = J));
  let Y;
  n[23] !== q || n[24] !== J
    ? ((Y = (0, B.jsx)(P, { disabled: q, layout: `carousel`, onUpload: J })),
      (n[23] = q),
      (n[24] = J),
      (n[25] = Y))
    : (Y = n[25]);
  let X;
  n[26] !== N ||
  n[27] !== p ||
  n[28] !== a ||
  n[29] !== m ||
  n[30] !== I ||
  n[31] !== s ||
  n[32] !== D?.item
    ? ((X = m.map((e) => {
        let { item: t, group: n } = e,
          r = { ...n, items: m.filter((e) => e.group.id === n.id).map(L) };
        return (0, B.jsx)(
          `div`,
          {
            className: `flex w-[calc((100%-3rem)/5)] min-w-32 shrink-0 snap-start flex-col gap-1`,
            children: (0, B.jsx)(ie, {
              item: t,
              group: r,
              presentation: `image_card`,
              surface: `home`,
              visible: !I,
              disabled: N || p?.prefillImagePrompt == null,
              onBeforeSelect: () => {
                let e = re(s.get(ee, a), t.prompt_text, D?.item.prompt_text);
                return p?.prefillImagePrompt?.(e) ?? !1;
              },
              onSelect: () => {
                te(s, a, t, r, `onboarding`);
                let e = (t.action ?? n.action).input_requirements?.source;
                A(e != null && e !== `prompt_only`);
              },
            }),
          },
          `${n.id}:${t.id}`,
        );
      })),
      (n[26] = N),
      (n[27] = p),
      (n[28] = a),
      (n[29] = m),
      (n[30] = I),
      (n[31] = s),
      (n[32] = D?.item),
      (n[33] = X))
    : (X = n[33]);
  let Z;
  n[34] !== C ||
  n[35] !== X ||
  n[36] !== W ||
  n[37] !== G ||
  n[38] !== K ||
  n[39] !== Y
    ? ((Z = (0, B.jsxs)(w, {
        layout: `gallery`,
        header: null,
        ariaLabel: W,
        backLabel: G,
        forwardLabel: K,
        shouldUseReducedMotion: C,
        children: [Y, X],
      })),
      (n[34] = C),
      (n[35] = X),
      (n[36] = W),
      (n[37] = G),
      (n[38] = K),
      (n[39] = Y),
      (n[40] = Z))
    : (Z = n[40]);
  let Q;
  n[41] !== I || n[42] !== Z || n[43] !== U
    ? ((Q = (0, B.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-4`,
        hidden: I,
        children: [U, Z],
      })),
      (n[41] = I),
      (n[42] = Z),
      (n[43] = U),
      (n[44] = Q))
    : (Q = n[44]);
  let $;
  return (
    n[45] !== Q || n[46] !== H
      ? (($ = (0, B.jsxs)(B.Fragment, { children: [H, Q] })),
        (n[45] = Q),
        (n[46] = H),
        (n[47] = $))
      : ($ = n[47]),
    $
  );
}
function L(e) {
  return e.item;
}
var R, z, B, V;
function H() {
  return (H = e(() => {
    ((R = g()),
      m(),
      (z = f()),
      a(),
      T(),
      v(),
      y(),
      b(),
      o(),
      C(),
      n(),
      l(),
      O(),
      D(),
      A(),
      M(),
      N(),
      (B = p()),
      (V = s(t, ({ get: e }) => {
        let { data: t } = e(k),
          { data: n } = e(j),
          r = {
            id: `image_suggestions`,
            title: ``,
            presentation: `image_card`,
            action: {},
            items: n?.image_suggestions ?? void 0,
          };
        function i(e) {
          return (e ?? []).flatMap((e) =>
            (e.items ?? []).flatMap((t) =>
              t.prompt_text.trim() &&
              [
                t.image_url,
                ...(t.image_variant_urls ?? []),
                ...(t.image_variants ?? []),
              ].some((e) => e?.trim()) &&
              (t.action ?? e.action).input_requirements?.source !== `sketch`
                ? [{ item: t, group: e }]
                : [],
            ),
          );
        }
        let a = i([r]),
          o = new Set(n?.styles?.map((e) => e.id)),
          s = i(t?.groups),
          c = s.filter(({ item: e }) => o.has(e.id));
        return a.length > 0
          ? a.slice(0, 6)
          : (c.length > 0 ? c : s).slice(0, 6);
      })));
  }))();
}
H();
export { I as OnboardingImageCarousel };
//# sourceMappingURL=onboarding-carousel-932a18cb53d4.js.map
