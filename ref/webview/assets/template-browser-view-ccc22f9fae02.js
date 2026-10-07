import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  Din as t,
  Oin as n,
  Rin as r,
  UX as i,
  WX as a,
  cfn as o,
  eln as s,
  f7t as c,
  htt as l,
  m7t as u,
  sfn as d,
  vtt as f,
} from "./app-shared-122c56612a72.js";
import {
  $In as p,
  ARt as m,
  Ai as h,
  Cbt as g,
  HIn as _,
  Id as v,
  Lf as y,
  MRt as b,
  Nf as x,
  Pd as S,
  Qt as C,
  Qz as w,
  SRt as T,
  Sbt as E,
  TRt as ee,
  Xz as D,
  Yz as O,
  Zt as te,
  cB as k,
  ki as A,
  nB as j,
  oB as M,
  rB as N,
  sB as P,
  wRt as F,
  xRt as I,
} from "./app-initial-69cd8dbddec5.js";
import { n as L, t as R } from "./base-carousel-b4b1c32fa90a.js";
var z;
function B() {
  return (B = e(() => {
    (n(),
      (z = t({
        title: {
          id: `tortilla.carousel.title`,
          defaultMessage: `Templates`,
          description: `Heading and accessible region name for the template carousel above the composer.`,
        },
        create: {
          id: `tortilla.carousel.create`,
          defaultMessage: `Create template`,
          description: `Header action in the template carousel. Inserts the host's template creation prompt.`,
        },
        viewAll: {
          id: `tortilla.carousel.viewAll`,
          defaultMessage: `View all`,
          description: `Label on the square final carousel tile. Opens the template gallery.`,
        },
        previous: {
          id: `tortilla.carousel.previous`,
          defaultMessage: `Previous templates`,
          description: `Accessible label for the button that scrolls backward in the template carousel.`,
        },
        next: {
          id: `tortilla.carousel.next`,
          defaultMessage: `Next templates`,
          description: `Accessible label for the button that scrolls forward in the template carousel.`,
        },
        loading: {
          id: `tortilla.carousel.loading`,
          defaultMessage: `Loading templates`,
          description: `Screen reader status while carousel templates load.`,
        },
        error: {
          id: `tortilla.carousel.error`,
          defaultMessage: `Templates couldn't load`,
          description: `Template carousel loading failure. Keep short.`,
        },
        retry: {
          id: `tortilla.carousel.retry`,
          defaultMessage: `Try again`,
          description: `Button to retry loading the template carousel.`,
        },
        empty: {
          id: `tortilla.carousel.empty`,
          defaultMessage: `No templates yet`,
          description: `Template carousel status after loading succeeds with no templates or fallbacks.`,
        },
        actionError: {
          id: `tortilla.carousel.actionError`,
          defaultMessage: `That action couldn't be completed. Please try again.`,
          description: `Safe inline feedback when a host-supplied carousel action fails.`,
        },
      })));
  }))();
}
function V(e) {
  let t = N(),
    n = (0, H.useRef)(!1),
    [r, i] = (0, H.useState)(!1),
    [a, o] = (0, H.useState)(!1);
  async function s(e) {
    if (e && !n.current) {
      ((n.current = !0), i(!0), o(!1));
      try {
        await e();
      } catch {
        o(!0);
      } finally {
        ((n.current = !1), i(!1));
      }
    }
  }
  return {
    model: {
      templates: e.templates,
      loadingTemplateType: e.loadingTemplateType,
      carousel: t.model,
      canCreate: e.onCreateTemplate !== void 0,
      canRetry: e.onRetry !== void 0,
      isActionPending: r,
      hasActionError: a,
    },
    actions: {
      carousel: t.actions,
      viewAll: () => s(e.onViewAll),
      createTemplate: () => s(e.onCreateTemplate),
      retry: () => s(e.onRetry),
    },
  };
}
var H;
function U() {
  return (U = e(() => {
    ((H = o()), j());
  }))();
}
function ne({ model: e, actions: t, card: n, className: r, headerActions: i }) {
  let { Button: o, Skeleton: s, icons: c } = k(),
    l = P(),
    u = c[`chevron-left`],
    d = c[`chevron-right`],
    f = c.shapes;
  return (0, W.jsxs)(`section`, {
    "aria-busy": e.templates.status === `loading`,
    className: `tortilla-template-carousel min-w-0 rounded-3xl border border-default bg-(--color-surface-elevated-secondary) p-4 text-(--color-text) ${r ?? ``}`,
    children: [
      (0, W.jsxs)(`header`, {
        className: `tortilla-template-carousel-header mb-4 flex min-w-0 items-center gap-2`,
        children: [
          (0, W.jsx)(`h2`, {
            className: `tortilla-template-carousel-title me-auto text-sm font-normal`,
            children: l(z.title),
          }),
          e.canCreate &&
            (0, W.jsx)(o, {
              type: `button`,
              color: `outlineGhost`,
              size: `composer`,
              disabled: e.isActionPending,
              onClick: () => {
                t.createTemplate();
              },
              className: `tortilla-template-carousel-create`,
              children: l(z.create),
            }),
          (0, W.jsxs)(`div`, {
            className: `tortilla-template-carousel-navigation flex items-center gap-1`,
            children: [
              (0, W.jsx)(o, {
                className: `tortilla-template-carousel-previous`,
                type: `button`,
                color: `ghostActive`,
                size: `toolbar`,
                uniform: !0,
                "aria-label": l(z.previous),
                disabled: !e.carousel.canPrevious,
                onClick: t.carousel.previous,
                children: (0, W.jsx)(u, {
                  "aria-hidden": !0,
                  className: `rtl:rotate-180`,
                }),
              }),
              (0, W.jsx)(o, {
                className: `tortilla-template-carousel-next`,
                type: `button`,
                color: `ghostActive`,
                size: `toolbar`,
                uniform: !0,
                "aria-label": l(z.next),
                disabled: !e.carousel.canNext,
                onClick: t.carousel.next,
                children: (0, W.jsx)(d, {
                  "aria-hidden": !0,
                  className: `rtl:rotate-180`,
                }),
              }),
            ],
          }),
          i,
        ],
      }),
      (0, W.jsxs)(R, {
        viewportRef: t.carousel.viewportRef,
        label: l(z.title),
        children: [
          e.templates.status === `ready` &&
            e.templates.data.map((e) =>
              (0, W.jsx)(
                `div`,
                {
                  "data-portrait": a(e.type),
                  className: `tortilla-template-carousel-card w-60 shrink-0 data-[portrait=true]:w-[calc(8.5rem*179/204)]`,
                  children: n(e),
                },
                e.id,
              ),
            ),
          e.templates.status === `loading` &&
            (0, W.jsx)(`output`, {
              "aria-label": l(z.loading),
              className: `tortilla-template-carousel-loading flex gap-4`,
              children: [0, 1, 2].map((t) =>
                (0, W.jsxs)(
                  `div`,
                  {
                    "aria-hidden": !0,
                    "data-portrait":
                      e.loadingTemplateType !== void 0 &&
                      a(e.loadingTemplateType),
                    className: `tortilla-template-carousel-skeleton flex w-60 shrink-0 flex-col gap-2 pb-2 data-[portrait=true]:w-[calc(8.5rem*179/204)]`,
                    children: [
                      (0, W.jsx)(s, { className: `h-34 w-full rounded-xl` }),
                      (0, W.jsx)(`div`, {
                        className: `flex h-5 items-center`,
                        children: (0, W.jsx)(s, {
                          className: `h-4 w-3/4 rounded`,
                        }),
                      }),
                    ],
                  },
                  t,
                ),
              ),
            }),
          e.templates.status === `error` &&
            (0, W.jsxs)(`output`, {
              className: `tortilla-template-carousel-error flex min-h-34 w-full shrink-0 flex-col items-center justify-center gap-3 text-center text-sm`,
              children: [
                (0, W.jsx)(`span`, { children: l(z.error) }),
                e.canRetry &&
                  (0, W.jsx)(o, {
                    size: `medium`,
                    type: `button`,
                    color: `secondary`,
                    disabled: e.isActionPending,
                    onClick: () => {
                      t.retry();
                    },
                    className: `tortilla-template-carousel-retry`,
                    children: l(z.retry),
                  }),
              ],
            }),
          e.templates.status === `ready` &&
            e.templates.data.length === 0 &&
            (0, W.jsx)(`output`, {
              className: `tortilla-template-carousel-empty flex h-34 w-60 shrink-0 items-center text-sm`,
              children: l(z.empty),
            }),
          (e.templates.status === `loading` ||
            (e.templates.status === `ready` && e.templates.data.length > 0)) &&
            (0, W.jsxs)(`div`, {
              className: `tortilla-template-carousel-view-all flex w-34 shrink-0 flex-col items-start gap-2 pb-2 text-start text-sm select-none`,
              children: [
                (0, W.jsx)(o, {
                  size: `dialogGhost`,
                  type: `button`,
                  color: `ghostActive`,
                  "aria-label": l(z.viewAll),
                  disabled: e.isActionPending,
                  onClick: () => {
                    t.viewAll();
                  },
                  className: `tortilla-template-carousel-view-all-preview flex! size-34! items-center justify-center rounded-xl! bg-(--color-surface-secondary) p-0!`,
                  children: (0, W.jsx)(f, { "aria-hidden": !0 }),
                }),
                (0, W.jsx)(`span`, {
                  className: `tortilla-template-carousel-view-all-label font-normal text-(--color-text)`,
                  "aria-hidden": `true`,
                  children: l(z.viewAll),
                }),
              ],
            }),
        ],
      }),
      e.hasActionError &&
        (0, W.jsx)(`p`, {
          role: `alert`,
          className: `tortilla-template-carousel-action-error mt-2 text-sm`,
          children: l(z.actionError),
        }),
    ],
  });
}
var W;
function G() {
  return (G = e(() => {
    (i(), L(), M(), B(), (W = s()), U());
  }))();
}
function K(e) {
  let t = (0, q.c)(54),
    {
      category: n,
      visible: i,
      placement: a,
      groups: o,
      galleryOpen: s,
      setGalleryOpen: c,
      closeBrowser: d,
      onCreateTemplate: f,
      onRetry: p,
      onUseTemplate: h,
      templateActions: b,
      disabled: x,
      detail: S,
    } = e,
    C = a === void 0 ? `top` : a,
    w = u(_),
    { Button: T } = k(),
    E = r(),
    D = g(),
    O;
  (t[0] !== d || t[1] !== w || t[2] !== D.view.state
    ? ((O = (e) => {
        e.key !== `Escape` ||
          e.defaultPrevented ||
          v(D.view.state) ||
          (e.target instanceof Element &&
            e.target.closest(
              `[role="dialog"],[role="menu"],[data-codex-escape-boundary]`,
            ) != null) ||
          (e.preventDefault(),
          e.stopPropagation(),
          F(w, m.CODEX_ARTIFACT_TEMPLATE_CAROUSEL_DISMISS_REASON_ESCAPE),
          d());
      }),
      (t[0] = d),
      (t[1] = w),
      (t[2] = D.view.state),
      (t[3] = O))
    : (O = t[3]),
    y(D.view.dom, O, w.value.kind === `chatgpt` && i && !s));
  let [j, M] = (0, J.useState)(null),
    N;
  t[4] !== n || t[5] !== o
    ? ((N = o.find((e) => e.id === n)?.templates ?? { status: `loading` }),
      (t[4] = n),
      (t[5] = o),
      (t[6] = N))
    : (N = t[6]);
  let P;
  t[7] === c
    ? (P = t[8])
    : ((P = () => {
        (M(null), c(!0));
      }),
      (t[7] = c),
      (t[8] = P));
  let L;
  t[9] !== n || t[10] !== f
    ? ((L = f ? () => f(n) : void 0), (t[9] = n), (t[10] = f), (t[11] = L))
    : (L = t[11]);
  let R;
  t[12] !== n || t[13] !== p || t[14] !== N || t[15] !== P || t[16] !== L
    ? ((R = {
        loadingTemplateType: n,
        templates: N,
        onViewAll: P,
        onCreateTemplate: L,
        onRetry: p,
      }),
      (t[12] = n),
      (t[13] = p),
      (t[14] = N),
      (t[15] = P),
      (t[16] = L),
      (t[17] = R))
    : (R = t[17]);
  let z = V(R),
    B = (0, J.useRef)(null),
    H,
    U;
  (t[18] !== n || t[19] !== w || t[20] !== i
    ? ((H = () => {
        i &&
          (B.current !== n || w.get(I) == null) &&
          ((B.current = n), ee(w, n));
      }),
      (U = [i, n, w]),
      (t[18] = n),
      (t[19] = w),
      (t[20] = i),
      (t[21] = H),
      (t[22] = U))
    : ((H = t[21]), (U = t[22])),
    (0, J.useEffect)(H, U));
  let W;
  t[23] !== x || t[24] !== s || t[25] !== h || t[26] !== b
    ? ((W = (e, t, n) =>
        (0, Y.jsx)(A, {
          template: e,
          variant: t,
          menuModal: s,
          disabled: x,
          interaction: {
            kind: `use`,
            onUse: h,
            menu: { ...b(e), onView: () => n(e) },
          },
        })),
      (t[23] = x),
      (t[24] = s),
      (t[25] = h),
      (t[26] = b),
      (t[27] = W))
    : (W = t[27]);
  let G = W,
    K;
  t[28] === c
    ? (K = t[29])
    : ((K = (e) => {
        (M(e.id), c(!0));
      }),
      (t[28] = c),
      (t[29] = K));
  let X = K,
    Z;
  t[30] !== T ||
  t[31] !== G ||
  t[32] !== z ||
  t[33] !== d ||
  t[34] !== w ||
  t[35] !== s ||
  t[36] !== E ||
  t[37] !== C ||
  t[38] !== X ||
  t[39] !== i
    ? ((Z =
        i && !s
          ? (0, Y.jsx)(te, {
              isActive: !0,
              placement: C,
              spacing: `compact`,
              children: (0, Y.jsx)(ne, {
                ...z,
                card: (e) => G(e, `carousel`, X),
                headerActions: (0, Y.jsx)(T, {
                  type: `button`,
                  color: `ghostActive`,
                  size: `toolbar`,
                  uniform: !0,
                  "aria-label": E.formatMessage({
                    id: `home.artifactTemplates.close`,
                    defaultMessage: `Close templates`,
                    description: `Accessible label for closing the artifact template picker`,
                  }),
                  onClick: () => {
                    (F(
                      w,
                      m.CODEX_ARTIFACT_TEMPLATE_CAROUSEL_DISMISS_REASON_CLOSE_BUTTON,
                    ),
                      d());
                  },
                  children: (0, Y.jsx)(l, {}),
                }),
              }),
            })
          : null),
      (t[30] = T),
      (t[31] = G),
      (t[32] = z),
      (t[33] = d),
      (t[34] = w),
      (t[35] = s),
      (t[36] = E),
      (t[37] = C),
      (t[38] = X),
      (t[39] = i),
      (t[40] = Z))
    : (Z = t[40]);
  let Q;
  t[41] !== G ||
  t[42] !== n ||
  t[43] !== S ||
  t[44] !== s ||
  t[45] !== o ||
  t[46] !== j ||
  t[47] !== f ||
  t[48] !== p ||
  t[49] !== c
    ? ((Q = s
        ? (0, Y.jsx)(re, {
            category: n,
            groups: o,
            initialTemplateId: j,
            setGalleryOpen: c,
            onCreateTemplate: f,
            onRetry: p,
            card: G,
            detail: S,
          })
        : null),
      (t[41] = G),
      (t[42] = n),
      (t[43] = S),
      (t[44] = s),
      (t[45] = o),
      (t[46] = j),
      (t[47] = f),
      (t[48] = p),
      (t[49] = c),
      (t[50] = Q))
    : (Q = t[50]);
  let $;
  return (
    t[51] !== Z || t[52] !== Q
      ? (($ = (0, Y.jsxs)(Y.Fragment, { children: [Z, Q] })),
        (t[51] = Z),
        (t[52] = Q),
        (t[53] = $))
      : ($ = t[53]),
    $
  );
}
function re(e) {
  let t = (0, q.c)(28),
    {
      category: n,
      groups: r,
      initialTemplateId: i,
      setGalleryOpen: a,
      onCreateTemplate: o,
      onRetry: s,
      card: c,
      detail: l,
    } = e,
    u;
  if (t[0] !== n || t[1] !== r) {
    let e;
    (t[3] === n
      ? (e = t[4])
      : ((e = (e) => e.id === n), (t[3] = n), (t[4] = e)),
      (u = r.filter(e)),
      (t[0] = n),
      (t[1] = r),
      (t[2] = u));
  } else u = t[2];
  let d;
  t[5] === a ? (d = t[6]) : ((d = () => a(!1)), (t[5] = a), (t[6] = d));
  let f;
  t[7] !== n || t[8] !== o
    ? ((f = o ? () => (o(n), `close`) : void 0),
      (t[7] = n),
      (t[8] = o),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] !== s || t[11] !== f
    ? ((p = { onCreateTemplate: f, onRetryLoadTemplates: s }),
      (t[10] = s),
      (t[11] = f),
      (t[12] = p))
    : (p = t[12]);
  let m;
  t[13] !== u || t[14] !== d || t[15] !== p
    ? ((m = { groups: u, onClose: d, callbacks: p }),
      (t[13] = u),
      (t[14] = d),
      (t[15] = p),
      (t[16] = m))
    : (m = t[16]);
  let h;
  t[17] !== n || t[18] !== i || t[19] !== m
    ? ((h = { initialGroupId: n, initialTemplateId: i, config: m }),
      (t[17] = n),
      (t[18] = i),
      (t[19] = m),
      (t[20] = h))
    : (h = t[20]);
  let g = w(h),
    _;
  t[21] !== c || t[22] !== g.actions.viewTemplate
    ? ((_ = (e) => c(e, `default`, g.actions.viewTemplate)),
      (t[21] = c),
      (t[22] = g.actions.viewTemplate),
      (t[23] = _))
    : (_ = t[23]);
  let v;
  return (
    t[24] !== l || t[25] !== g || t[26] !== _
      ? ((v = (0, Y.jsx)(O, { open: !0, ...g, card: _, detail: l })),
        (t[24] = l),
        (t[25] = g),
        (t[26] = _),
        (t[27] = v))
      : (v = t[27]),
    v
  );
}
var q, J, Y;
function X() {
  return (X = e(() => {
    ((q = d()),
      b(),
      M(),
      h(),
      G(),
      D(),
      c(),
      (J = o()),
      n(),
      C(),
      S(),
      E(),
      x(),
      f(),
      p(),
      T(),
      (Y = s()));
  }))();
}
export { X as n, K as t };
//# sourceMappingURL=template-browser-view-ccc22f9fae02.js.map
