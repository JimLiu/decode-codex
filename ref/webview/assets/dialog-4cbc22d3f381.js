import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  GJt as n,
  KJt as r,
  Oin as i,
  Rin as a,
  UX as o,
  VX as s,
  XX as c,
  ZRt as l,
  ZX as u,
  _7t as d,
  eln as f,
  f7t as p,
  m7t as m,
  sfn as h,
  y7t as g,
} from "./app-shared-122c56612a72.js";
import {
  Ai as _,
  Bz as v,
  Cnn as y,
  Fz as b,
  Gz as x,
  Lz as S,
  Mz as C,
  Qz as w,
  Rz as T,
  Snn as E,
  Xz as D,
  Yz as O,
  hen as k,
  ki as A,
  men as j,
  qz as M,
  wnn as N,
  xnn as P,
  zz as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  i as I,
  n as L,
  r as R,
  t as z,
} from "./space-template-catalog-b9337032e086.js";
function B(e) {
  let r = (0, H.c)(10),
    { onClose: i, selectedGroupId: a, onGalleryGroupSelect: o } = e,
    c = m(n),
    l;
  r[0] === c
    ? (l = r[1])
    : ((l = (e) => {
        t(c, P, {
          action: E.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_TEMPLATE_SELECTED,
          category: s(e.type) ?? void 0,
          selectionSurface: y.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_MODAL,
        });
      }),
      (r[0] = c),
      (r[1] = l));
  let u;
  r[2] !== i || r[3] !== o || r[4] !== a
    ? ((u = (e) =>
        (0, U.jsx)(V, {
          catalog: e,
          onClose: i,
          selectedGroupId: a,
          onGalleryGroupSelect: o,
        })),
      (r[2] = i),
      (r[3] = o),
      (r[4] = a),
      (r[5] = u))
    : (u = r[5]);
  let d;
  return (
    r[6] !== i || r[7] !== l || r[8] !== u
      ? ((d = (0, U.jsx)(z, {
          onOpenDraft: i,
          onTemplateSelected: l,
          children: u,
        })),
        (r[6] = i),
        (r[7] = l),
        (r[8] = u),
        (r[9] = d))
      : (d = r[9]),
    d
  );
}
function V(e) {
  let r = (0, H.c)(34),
    { catalog: i, onClose: o, selectedGroupId: c, onGalleryGroupSelect: l } = e,
    f = m(n),
    p = a(),
    h = g(k),
    _ = g(v),
    C = d(b, `template-modal`),
    T;
  r[0] !== p || r[1] !== _?.value || r[2] !== h || r[3] !== C?.length
    ? ((T = (h && S(p, _?.value).length > 0) || (C?.length ?? 0) > 0),
      (r[0] = p),
      (r[1] = _?.value),
      (r[2] = h),
      (r[3] = C?.length),
      (r[4] = T))
    : (T = r[4]);
  let D = T,
    j;
  r[5] !== D || r[6] !== p
    ? ((j = D
        ? [
            {
              id: `page`,
              label: p.formatMessage(x.page),
              templateTypes: [],
              templates: { status: `ready`, data: [] },
            },
          ]
        : []),
      (r[5] = D),
      (r[6] = p),
      (r[7] = j))
    : (j = r[7]);
  let M;
  r[8] !== i.groups || r[9] !== j
    ? ((M = [...j, ...i.groups]), (r[8] = i.groups), (r[9] = j), (r[10] = M))
    : (M = r[10]);
  let N;
  r[11] !== i || r[12] !== f
    ? ((N = (e) => ({
        onRetryLoadTemplates: i.onRetry,
        onCreateTemplate:
          e?.id !== `page` && i.onCreateTemplate
            ? (e) => {
                let n = u(e?.id ?? ``);
                (t(f, P, {
                  action:
                    E.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_CREATE_TEMPLATE_SELECTED,
                  category: (n ? s(n) : `all`) ?? void 0,
                }),
                  i.onCreateTemplate?.(n ? s(n) : null));
              }
            : void 0,
      })),
      (r[11] = i),
      (r[12] = f),
      (r[13] = N))
    : (N = r[13]);
  let F;
  r[14] !== o || r[15] !== l || r[16] !== M || r[17] !== N
    ? ((F = { onGalleryGroupSelect: l, groups: M, onClose: o, callbacks: N }),
      (r[14] = o),
      (r[15] = l),
      (r[16] = M),
      (r[17] = N),
      (r[18] = F))
    : (F = r[18]);
  let I;
  r[19] !== c || r[20] !== F
    ? ((I = { selectedGroupId: c, config: F }),
      (r[19] = c),
      (r[20] = F),
      (r[21] = I))
    : (I = r[21]);
  let L = w(I),
    z;
  r[22] !== L || r[23] !== o || r[24] !== f
    ? ((z = (e) =>
        e.id === `page`
          ? (0, U.jsx)(R, {
              onOpen: o,
              inTemplateGallery: !0,
              onSelect: (e) => {
                t(f, P, {
                  action:
                    E.CODEX_SPACES_TEMPLATE_GALLERY_ACTION_TEMPLATE_SELECTED,
                  category: `page`,
                  templateId: e,
                  selectionSurface:
                    y.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_MODAL,
                });
              },
              inset: !1,
              expanded: L.model.selectedGroupId === `page`,
            })
          : void 0),
      (r[22] = L),
      (r[23] = o),
      (r[24] = f),
      (r[25] = z))
    : (z = r[25]);
  let B;
  r[26] !== i || r[27] !== L
    ? ((B = (e) =>
        (0, U.jsx)(A, {
          template: e,
          menuModal: !0,
          disabled: i.disabled,
          interaction: {
            kind: `use`,
            onUse: i.onUseTemplate,
            menu: {
              ...i.templateActions(e),
              onView: () => L.actions.viewTemplate(e),
            },
          },
        })),
      (r[26] = i),
      (r[27] = L),
      (r[28] = B))
    : (B = r[28]);
  let V;
  return (
    r[29] !== i.detail || r[30] !== L || r[31] !== z || r[32] !== B
      ? ((V = (0, U.jsx)(O, {
          open: !0,
          ...L,
          renderGroup: z,
          card: B,
          detail: i.detail,
        })),
        (r[29] = i.detail),
        (r[30] = L),
        (r[31] = z),
        (r[32] = B),
        (r[33] = V))
      : (V = r[33]),
    V
  );
}
var H, U;
function W() {
  return (W = e(() => {
    ((H = h()),
      N(),
      o(),
      c(),
      _(),
      D(),
      p(),
      i(),
      M(),
      j(),
      I(),
      F(),
      T(),
      C(),
      l(),
      r(),
      L(),
      (U = f()));
  }))();
}
W();
export { B as TemplateGalleryDialog };
//# sourceMappingURL=dialog-4cbc22d3f381.js.map
