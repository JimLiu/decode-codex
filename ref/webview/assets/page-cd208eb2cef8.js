import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  KJt as r,
  LE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  RE as l,
  Rin as ee,
  UX as u,
  VX as te,
  XX as d,
  ZRt as f,
  ZX as ne,
  _7t as re,
  cfn as p,
  eln as m,
  f7t as h,
  iet as ie,
  m7t as ae,
  oat as g,
  sat as _,
  sfn as v,
  vtt as y,
  y7t as b,
} from "./app-shared-122c56612a72.js";
import {
  $z as oe,
  Ai as x,
  Bz as S,
  Cnn as C,
  Fz as se,
  Gz as ce,
  Lz as le,
  Mqt as w,
  Mz as T,
  Qz as ue,
  Rz as E,
  Snn as de,
  Xz as D,
  di as O,
  eB as k,
  hen as fe,
  i9 as pe,
  jqt as A,
  ki as me,
  li as he,
  men as j,
  qz as M,
  s9 as N,
  wnn as P,
  xnn as F,
  zz as I,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as L,
  n as ge,
  t as _e,
} from "./library-browse-layout-44c7ded66565.js";
import {
  i as R,
  n as z,
  r as ve,
  t as B,
} from "./space-template-catalog-b9337032e086.js";
function ye(e) {
  let t = (0, V.c)(4),
    { query: n } = e,
    r,
    a;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, H.jsx)(i, { asset: _ })),
      (a = (0, H.jsx)(`h2`, {
        children: (0, H.jsx)(o, {
          id: `search.empty.title`,
          defaultMessage: `No results found`,
          description: `Heading when a search in a content collection has no matching items`,
        }),
      })),
      (t[0] = r),
      (t[1] = a))
    : ((r = t[0]), (a = t[1]));
  let s;
  return (
    t[2] === n
      ? (s = t[3])
      : ((s = (0, H.jsx)(A, {
          className: `select-none`,
          layout: `page`,
          spacing: `default`,
          illustrationSize: `tile`,
          illustration: r,
          title: a,
          description: (0, H.jsx)(o, {
            id: `search.empty.descriptionWithQuery`,
            defaultMessage: `No matches for “{query}”. Try a different search.`,
            description: `Guidance when a search has no matching items. query is the text the user searched for.`,
            values: { query: n },
          }),
        })),
        (t[2] = n),
        (t[3] = s)),
    s
  );
}
var V, H;
function U() {
  return (U = e(() => {
    ((V = v()), g(), s(), l(), w(), (H = m()));
  }))();
}
function W(e) {
  let t = (0, K.c)(4),
    { category: n, search: r, onNavigate: i } = e,
    a;
  return (
    t[0] !== n || t[1] !== i || t[2] !== r
      ? ((a = (0, J.jsx)(B, {
          children: (e) =>
            (0, J.jsx)(
              G,
              { catalog: e, category: n, search: r, onNavigate: i },
              n,
            ),
        })),
        (t[0] = n),
        (t[1] = i),
        (t[2] = r),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function G(e) {
  let r = (0, K.c)(70),
    { catalog: i, category: s, search: c, onNavigate: l } = e,
    u = ae(n),
    d = ee(),
    f = b(fe),
    p = b(S),
    m = re(se, `template-modal`),
    [h, g] = (0, q.useState)(null),
    _;
  r[0] === h ? (_ = r[1]) : ((_ = (e) => e.id === h), (r[0] = h), (r[1] = _));
  let v = i.groups.flatMap(xe).find(_),
    y,
    x,
    w,
    T,
    E;
  if (
    r[2] !== i.groups ||
    r[3] !== s ||
    r[4] !== d ||
    r[5] !== p?.value ||
    r[6] !== f ||
    r[7] !== m ||
    r[8] !== c
  ) {
    x = c.trim().toLocaleLowerCase();
    let e = f ? le(d, p?.value) : [],
      t = e.length > 0 || (m?.length ?? 0) > 0;
    ((y =
      e.some((e) => {
        let { title: t, previewMarkdown: n } = e;
        return `${t} ${n}`.toLocaleLowerCase().includes(x);
      }) ||
      (m?.some((e) => {
        let { title: t, description: n } = e;
        return `${t} ${n ?? ``}`.toLocaleLowerCase().includes(x);
      }) ??
        !1)),
      (E = ue),
      (T = s));
    let n;
    (r[14] !== t || r[15] !== d
      ? ((n = t
          ? [
              {
                id: `page`,
                label: d.formatMessage(ce.page),
                templateTypes: [],
                templates: { status: `ready`, data: [] },
              },
            ]
          : []),
        (r[14] = t),
        (r[15] = d),
        (r[16] = n))
      : (n = r[16]),
      (w = [
        ...n,
        ...i.groups.map((e) =>
          e.templates.status === `ready`
            ? {
                ...e,
                templates: {
                  status: `ready`,
                  data: e.templates.data.filter((e) =>
                    `${e.name} ${e.description ?? ``}`
                      .toLocaleLowerCase()
                      .includes(x),
                  ),
                },
              }
            : e,
        ),
      ]),
      (r[2] = i.groups),
      (r[3] = s),
      (r[4] = d),
      (r[5] = p?.value),
      (r[6] = f),
      (r[7] = m),
      (r[8] = c),
      (r[9] = y),
      (r[10] = x),
      (r[11] = w),
      (r[12] = T),
      (r[13] = E));
  } else ((y = r[9]), (x = r[10]), (w = r[11]), (T = r[12]), (E = r[13]));
  let D;
  r[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = () => g(null)), (r[17] = D))
    : (D = r[17]);
  let O;
  r[18] !== l || r[19] !== c
    ? ((O = (e) => l(e?.id ?? null, c)), (r[18] = l), (r[19] = c), (r[20] = O))
    : (O = r[20]);
  let j;
  r[21] === i
    ? (j = r[22])
    : ((j = (e) => ({
        onRetryLoadTemplates: i.onRetry,
        onCreateTemplate:
          e?.id !== `page` && i.onCreateTemplate
            ? (e) => {
                let t = ne(e?.id ?? ``);
                i.onCreateTemplate?.(t ? te(t) : null);
              }
            : void 0,
      })),
      (r[21] = i),
      (r[22] = j));
  let M;
  r[23] !== w || r[24] !== O || r[25] !== j
    ? ((M = { groups: w, onClose: D, onGalleryGroupSelect: O, callbacks: j }),
      (r[23] = w),
      (r[24] = O),
      (r[25] = j),
      (r[26] = M))
    : (M = r[26]);
  let N;
  r[27] !== T || r[28] !== M
    ? ((N = { initialGroupId: T, config: M }),
      (r[27] = T),
      (r[28] = M),
      (r[29] = N))
    : (N = r[29]);
  let P = E(N),
    I;
  r[30] !== P.model.groups || r[31] !== P.model.selectedGroupId || r[32] !== y
    ? ((I =
        ((P.model.selectedGroupId != null &&
          P.model.selectedGroupId !== `page`) ||
          !y) &&
        P.model.groups
          .filter(
            (e) =>
              P.model.selectedGroupId == null ||
              e.id === P.model.selectedGroupId,
          )
          .every(be)),
      (r[30] = P.model.groups),
      (r[31] = P.model.selectedGroupId),
      (r[32] = y),
      (r[33] = I))
    : (I = r[33]);
  let L = I,
    R;
  r[34] === d
    ? (R = r[35])
    : ((R = d.formatMessage({
        id: `space.templates.search`,
        defaultMessage: `Search templates`,
        description: `Search field for the Space template gallery`,
      })),
      (r[34] = d),
      (r[35] = R));
  let z = R,
    B;
  r[36] === d
    ? (B = r[37])
    : ((B = d.formatMessage({
        id: `space.list.searchPlaceholder`,
        defaultMessage: `Search`,
        description: `Placeholder for the search field on Space home`,
      })),
      (r[36] = d),
      (r[37] = B));
  let V = B,
    H;
  if (L && x) {
    let e;
    (r[38] === c
      ? (e = r[39])
      : ((e = (0, J.jsx)(ye, { query: c })), (r[38] = c), (r[39] = e)),
      (H = e));
  } else {
    let e;
    (r[40] !== i || r[41] !== L || r[42] !== P || r[43] !== u || r[44] !== c
      ? ((e = L
          ? (0, J.jsx)(A, {
              layout: `browse`,
              illustration: (0, J.jsx)(ie, {}),
              title: (0, J.jsx)(o, {
                id: `space.templates.empty`,
                defaultMessage: `No templates yet`,
                description: `Empty state for the Space template gallery`,
              }),
              description: P.model.canCreateTemplate
                ? (0, J.jsx)(o, {
                    id: `space.templates.emptyDescription`,
                    defaultMessage: `Create a template to see it here`,
                    description: `Guidance for an empty Space template gallery`,
                  })
                : void 0,
              actions: P.model.canCreateTemplate
                ? (0, J.jsx)(a, {
                    color: `primary`,
                    size: `toolbar`,
                    disabled: i.disabled || P.model.isActionPending,
                    onClick: () => void P.actions.createTemplate(),
                    children: (0, J.jsx)(o, {
                      id: `space.templates.emptyCreate`,
                      defaultMessage: `Create template`,
                      description: `Button to create a template from the empty Space template gallery`,
                    }),
                  })
                : void 0,
            })
          : (0, J.jsx)(oe, {
              ...P,
              inset: !1,
              renderGroup: (e) =>
                e.id === `page`
                  ? (0, J.jsx)(ve, {
                      inset: !1,
                      inTemplateGallery: !0,
                      expanded: P.model.selectedGroupId === `page`,
                      search: c,
                      selectionSurface:
                        C.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_FULL_PAGE_GALLERY,
                      onSelect: (e) => {
                        t(u, F, {
                          action:
                            de.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_TEMPLATE_SELECTED,
                          category: `page`,
                          templateId: e,
                          selectionSurface:
                            C.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_FULL_PAGE_GALLERY,
                        });
                      },
                      onOpen: () => g(null),
                    })
                  : void 0,
              card: (e) =>
                (0, J.jsx)(me, {
                  template: e,
                  menuModal: !1,
                  disabled: i.disabled,
                  interaction: {
                    kind: `use`,
                    onUse: i.onUseTemplate,
                    menu: { ...i.templateActions(e), onView: () => g(e.id) },
                  },
                }),
            })),
        (r[40] = i),
        (r[41] = L),
        (r[42] = P),
        (r[43] = u),
        (r[44] = c),
        (r[45] = e))
      : (e = r[45]),
      (H = e));
  }
  let U;
  r[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, J.jsx)(o, {
        id: `space.templates.title`,
        defaultMessage: `Templates`,
        description: `Title of the Space template gallery`,
      })),
      (r[46] = U))
    : (U = r[46]);
  let W;
  r[47] !== s || r[48] !== l
    ? ((W = (e) => l(s, e)), (r[47] = s), (r[48] = l), (r[49] = W))
    : (W = r[49]);
  let G;
  r[50] !== i.disabled ||
  r[51] !== P.actions ||
  r[52] !== P.model.canCreateTemplate ||
  r[53] !== P.model.isActionPending
    ? ((G = P.model.canCreateTemplate
        ? (0, J.jsx)(a, {
            color: `primary`,
            size: `dialogAction`,
            disabled: i.disabled || P.model.isActionPending,
            onClick: () => void P.actions.createTemplate(),
            children: (0, J.jsx)(o, {
              id: `space.templates.create`,
              defaultMessage: `New`,
              description: `Action to start creating a template from the Space gallery`,
            }),
          })
        : void 0),
      (r[50] = i.disabled),
      (r[51] = P.actions),
      (r[52] = P.model.canCreateTemplate),
      (r[53] = P.model.isActionPending),
      (r[54] = G))
    : (G = r[54]);
  let Y;
  r[55] !== c || r[56] !== z || r[57] !== V || r[58] !== W || r[59] !== G
    ? ((Y = (0, J.jsx)(ge, {
        searchLabel: z,
        searchPlaceholder: V,
        searchQuery: c,
        onSearchQueryChange: W,
        showViewToggle: !1,
        actions: G,
      })),
      (r[55] = c),
      (r[56] = z),
      (r[57] = V),
      (r[58] = W),
      (r[59] = G),
      (r[60] = Y))
    : (Y = r[60]);
  let X;
  r[61] === P
    ? (X = r[62])
    : ((X = (0, J.jsx)(pe, { inset: !1, children: (0, J.jsx)(k, { ...P }) })),
      (r[61] = P),
      (r[62] = X));
  let Z;
  r[63] !== H || r[64] !== Y || r[65] !== X
    ? ((Z = (0, J.jsx)(_e, {
        stickyNavigation: !1,
        title: U,
        controls: Y,
        navigation: X,
        children: H,
      })),
      (r[63] = H),
      (r[64] = Y),
      (r[65] = X),
      (r[66] = Z))
    : (Z = r[66]);
  let Q = v
      ? (0, J.jsx)(he, {
          open: !0,
          title: v.name,
          onOpenChange: (e) => {
            e || g(null);
          },
          children: i.detail(v),
        })
      : null,
    $;
  return (
    r[67] !== Z || r[68] !== Q
      ? (($ = (0, J.jsxs)(J.Fragment, { children: [Z, Q] })),
        (r[67] = Z),
        (r[68] = Q),
        (r[69] = $))
      : ($ = r[69]),
    $
  );
}
function be(e) {
  return e.templates.status === `ready` && e.templates.data.length === 0;
}
function xe(e) {
  return e.templates.status === `ready` ? e.templates.data : [];
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = v()),
      P(),
      u(),
      d(),
      x(),
      D(),
      h(),
      (q = p()),
      s(),
      M(),
      O(),
      c(),
      y(),
      w(),
      U(),
      N(),
      L(),
      j(),
      R(),
      I(),
      E(),
      T(),
      f(),
      r(),
      z(),
      (J = m()));
  }))();
}
Y();
export { W as TemplateGalleryPage };
//# sourceMappingURL=page-cd208eb2cef8.js.map
