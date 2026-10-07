import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $n as t,
  ADt as n,
  Din as r,
  Dqt as i,
  GJt as a,
  Got as o,
  Gq as s,
  Gt as c,
  Hcn as l,
  Ht as u,
  KJt as d,
  Kt as f,
  LE as p,
  ME as ee,
  Mi as m,
  Nin as h,
  Oin as g,
  PE as _,
  RE as v,
  Rin as y,
  UX as b,
  Ucn as x,
  Uq as S,
  Ut as C,
  VX as w,
  Vt as T,
  Wot as te,
  Wt as E,
  Y5t as D,
  _7t as ne,
  cfn as O,
  eln as k,
  er as A,
  f7t as j,
  i7t as re,
  ji as M,
  kqt as N,
  l6 as ie,
  m7t as P,
  s6 as ae,
  sfn as F,
  vtt as I,
  y7t as L,
  zDt as oe,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as R,
  Bz as se,
  Cnn as ce,
  Fz as le,
  Hz as z,
  Iz as ue,
  Lz as de,
  Mz as B,
  Rz as V,
  Vz as H,
  aB as U,
  hen as fe,
  iB as W,
  men as G,
  nIt as K,
  rB as pe,
  wnn as q,
  zz as J,
} from "./app-initial-69cd8dbddec5.js";
import { n as me } from "./base-carousel-b4b1c32fa90a.js";
import { n as he, t as ge } from "./local-template-catalog-f1bbfe0b2603.js";
import { n as _e, r as ve } from "./document-baf329830b4f.js";
import {
  a as ye,
  i as be,
  n as xe,
  o as Se,
  r as Ce,
  s as we,
  t as Te,
} from "./template-page-creation-194087c1008f.js";
function Ee(e) {
  let t = (0, De.c)(74),
    {
      onOpen: n,
      onSelect: r,
      selectionSurface: i,
      inset: o,
      expanded: s,
      inTemplateGallery: c,
      search: u,
      children: d,
    } = e,
    f = i === void 0 ? ce.CODEX_SPACES_TEMPLATE_SELECTION_SURFACE_MODAL : i,
    m = o === void 0 || o,
    g = s !== void 0 && s,
    _ = c !== void 0 && c,
    v = u === void 0 ? `` : u,
    b = P(a),
    x = L(fe),
    S = L(oe).status === `allowed`,
    C = ne(le, `template-modal`),
    w = L(ue),
    T = L(Ce),
    E = y(),
    D = re(),
    O = (0, Oe.useId)(),
    k = pe(),
    A;
  t[0] === E
    ? (A = t[1])
    : ((A = E.formatMessage(X.prefilledHeading)), (t[0] = E), (t[1] = A));
  let j = A;
  if (_) {
    let e;
    (t[2] === E
      ? (e = t[3])
      : ((e = E.formatMessage(X.galleryHeading)), (t[2] = E), (t[3] = e)),
      (j = e));
  } else if (S) {
    let e;
    (t[4] === E
      ? (e = t[5])
      : ((e = E.formatMessage(X.heading)), (t[4] = E), (t[5] = e)),
      (j = e));
  }
  let M = L(se),
    N,
    F,
    I,
    R,
    z,
    B,
    V,
    H,
    U,
    G;
  if (
    t[6] !== k ||
    t[7] !== d ||
    t[8] !== M?.value ||
    t[9] !== x ||
    t[10] !== g ||
    t[11] !== j ||
    t[12] !== O ||
    t[13] !== _ ||
    t[14] !== m ||
    t[15] !== E ||
    t[16] !== w ||
    t[17] !== D ||
    t[18] !== n ||
    t[19] !== r ||
    t[20] !== T ||
    t[21] !== C ||
    t[22] !== b ||
    t[23] !== v ||
    t[24] !== f ||
    t[25] !== S
  ) {
    V = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e = v.trim().toLocaleLowerCase(),
        i = C?.filter((t) => {
          let { title: n, description: r } = t;
          return `${n} ${r ?? ``}`.toLocaleLowerCase().includes(e);
        }),
        a = x
          ? de(E, M?.value).filter((t) => {
              let { title: n, previewMarkdown: r } = t;
              return `${n} ${r}`.toLocaleLowerCase().includes(e);
            })
          : [];
      if (!i?.length && a.length === 0) {
        let e;
        (t[36] !== d || t[37] !== w
          ? ((e = d?.(!1, w) ?? null), (t[36] = d), (t[37] = w), (t[38] = e))
          : (e = t[38]),
          (V = e));
        break bb0;
      }
      (t[39] !== d || t[40] !== m || t[41] !== w
        ? ((N = d?.(!0, w)),
          (I = l(
            m && `p-6 pb-3 [@media(max-width:48rem)]:px-4`,
            !m && N && `pb-6`,
          )),
          (t[39] = d),
          (t[40] = m),
          (t[41] = w),
          (t[42] = N),
          (t[43] = I))
        : ((N = t[42]), (I = t[43])),
        (R = g ? j : void 0),
        (z = g ? void 0 : O),
        t[44] !== k ||
        t[45] !== g ||
        t[46] !== O ||
        t[47] !== _ ||
        t[48] !== E ||
        t[49] !== S
          ? ((B =
              !g &&
              (0, Y.jsxs)(`div`, {
                className: `mb-3 flex items-start justify-between gap-2`,
                children: [
                  (0, Y.jsxs)(`div`, {
                    className: `flex min-w-0 flex-col gap-1`,
                    children: [
                      (0, Y.jsxs)(`h3`, {
                        id: O,
                        className: l(
                          `tortilla-gallery-group-heading m-0 font-semibold`,
                          _ ? `body-md` : `text-sm`,
                        ),
                        children: [
                          _ && (0, Y.jsx)(h, { ...X.galleryHeading }),
                          !_ && S && (0, Y.jsx)(h, { ...X.heading }),
                          !_ && !S && (0, Y.jsx)(h, { ...X.prefilledHeading }),
                        ],
                      }),
                      (0, Y.jsxs)(`p`, {
                        className: l(
                          `m-0`,
                          _
                            ? `body-sm text-secondary`
                            : `text-xs text-tertiary`,
                        ),
                        children: [
                          !S &&
                            (0, Y.jsx)(h, {
                              id: `space.pageTemplates.nonWorkByline`,
                              defaultMessage: `Start with a Page template and make it your own`,
                              description: `Caption for Page templates in the Space gallery or landing page when automated Work setup is unavailable. Selecting a template creates an editable Page with sample content and places an unsent suggested message in Page chat.`,
                            }),
                          S &&
                            _ &&
                            (0, Y.jsx)(h, {
                              id: `space.pageTemplates.galleryByline`,
                              defaultMessage: `Collaborate with ChatGPT and your teammates to create powerful, auto-updating pages`,
                              description: `Caption below the Pages category heading in the Space template gallery modal. Explains that teammates can collaborate with ChatGPT on Pages that update automatically.`,
                            }),
                          S &&
                            !_ &&
                            (0, Y.jsx)(h, {
                              id: `space.pageTemplates.pluginsByline`,
                              defaultMessage: `Create pages using knowledge from Slack, Gmail, Teams, and more`,
                              description: `Caption below Start with your data in the Space Templates gallery. Explains that these Page templates can use any connected apps, and can prompt for connection in chat. Preserve Slack, Gmail and Teams as brand names. This is informational text, not a link or a connection button.`,
                            }),
                        ],
                      }),
                    ],
                  }),
                  _ &&
                    (k.model.canPrevious || k.model.canNext) &&
                    (0, Y.jsxs)(`div`, {
                      className: `flex shrink-0 items-center gap-1`,
                      children: [
                        (0, Y.jsx)(ee, {
                          type: `button`,
                          color: `ghostActive`,
                          size: `toolbar`,
                          uniform: !0,
                          "aria-label": E.formatMessage(W.previousTemplates, {
                            category: E.formatMessage(X.galleryHeading),
                          }),
                          disabled: !k.model.canPrevious,
                          onClick: k.actions.previous,
                          children: (0, Y.jsx)(ae, {
                            className: `rtl:rotate-180`,
                          }),
                        }),
                        (0, Y.jsx)(ee, {
                          type: `button`,
                          color: `ghostActive`,
                          size: `toolbar`,
                          uniform: !0,
                          "aria-label": E.formatMessage(W.nextTemplates, {
                            category: E.formatMessage(X.galleryHeading),
                          }),
                          disabled: !k.model.canNext,
                          onClick: k.actions.next,
                          children: (0, Y.jsx)(ie, {
                            className: `rtl:rotate-180`,
                          }),
                        }),
                      ],
                    }),
                ],
              })),
            (t[44] = k),
            (t[45] = g),
            (t[46] = O),
            (t[47] = _),
            (t[48] = E),
            (t[49] = S),
            (t[50] = B))
          : (B = t[50]),
        (H = _ && !g ? k.actions.viewportRef : void 0));
      let o = g
        ? `grid grid-cols-5 overflow-visible [@media(30rem<width<=48rem)]:grid-cols-3 [@media(max-width:30rem)]:grid-cols-2 *:min-w-0`
        : `horizontal-scroll-fade-mask horizontal-scroll-fade-mask-eased flex scrollbar-none overflow-x-auto overscroll-x-contain *:min-w-36 *:flex-[0_0_calc((100%-3rem)/5)] [&::-webkit-scrollbar]:hidden`;
      (t[51] === o
        ? (U = t[52])
        : ((U = l(`tortilla-gallery-tiles -m-2 min-w-0 gap-3 p-3`, o)),
          (t[51] = o),
          (t[52] = U)),
        (G = i?.map((e) =>
          (0, Y.jsx)(
            be,
            {
              suggestion: e,
              surface: `gallery`,
              selectionSurface: f,
              onOpen: n,
            },
            e.id,
          ),
        )));
      let s;
      (t[53] !== E ||
      t[54] !== D ||
      t[55] !== n ||
      t[56] !== r ||
      t[57] !== T ||
      t[58] !== b
        ? ((s = (e) => {
            let {
              id: t,
              title: i,
              prompt: a,
              prefillPrompt: o,
              previewMarkdown: s,
              previewDocument: c,
              setupQuestion: l,
            } = e;
            return (0, Y.jsx)(
              Se,
              {
                preview: (0, Y.jsxs)(`div`, {
                  className: `flex h-full min-h-0 flex-col`,
                  children: [
                    (0, Y.jsx)(`div`, {
                      className: `px-3 pt-3`,
                      children:
                        ke[t] ??
                        (0, Y.jsx)(p, {
                          asset: te,
                          className: `text-secondary`,
                        }),
                    }),
                    (0, Y.jsx)(`div`, {
                      className: `min-h-0 flex-1`,
                      children: (0, Y.jsx)(_e, {
                        pageId: `space-template-preview-${t}`,
                        document: { title: i, markdown: s, units: c },
                      }),
                    }),
                  ],
                }),
                disabled: T,
                onClick: () => {
                  (r?.(t),
                    xe({
                      scope: b,
                      title: i,
                      prompt: a,
                      prefillPrompt: o,
                      initialDocument: c,
                      setupQuestion: l,
                      revealSetupComment:
                        t === `project-home` || t === `project-tracker`,
                      navigate: D,
                      intl: E,
                      onOpen: n,
                    }));
                },
                children: i,
              },
              t,
            );
          }),
          (t[53] = E),
          (t[54] = D),
          (t[55] = n),
          (t[56] = r),
          (t[57] = T),
          (t[58] = b),
          (t[59] = s))
        : (s = t[59]),
        (F = a.map(s)));
    }
    ((t[6] = k),
      (t[7] = d),
      (t[8] = M?.value),
      (t[9] = x),
      (t[10] = g),
      (t[11] = j),
      (t[12] = O),
      (t[13] = _),
      (t[14] = m),
      (t[15] = E),
      (t[16] = w),
      (t[17] = D),
      (t[18] = n),
      (t[19] = r),
      (t[20] = T),
      (t[21] = C),
      (t[22] = b),
      (t[23] = v),
      (t[24] = f),
      (t[25] = S),
      (t[26] = N),
      (t[27] = F),
      (t[28] = I),
      (t[29] = R),
      (t[30] = z),
      (t[31] = B),
      (t[32] = V),
      (t[33] = H),
      (t[34] = U),
      (t[35] = G));
  } else
    ((N = t[26]),
      (F = t[27]),
      (I = t[28]),
      (R = t[29]),
      (z = t[30]),
      (B = t[31]),
      (V = t[32]),
      (H = t[33]),
      (U = t[34]),
      (G = t[35]));
  if (V !== Symbol.for(`react.early_return_sentinel`)) return V;
  let K;
  t[60] !== F || t[61] !== H || t[62] !== U || t[63] !== G
    ? ((K = (0, Y.jsxs)(`div`, { ref: H, className: U, children: [G, F] })),
      (t[60] = F),
      (t[61] = H),
      (t[62] = U),
      (t[63] = G),
      (t[64] = K))
    : (K = t[64]);
  let q;
  t[65] !== I || t[66] !== R || t[67] !== z || t[68] !== B || t[69] !== K
    ? ((q = (0, Y.jsxs)(`section`, {
        className: I,
        "aria-label": R,
        "aria-labelledby": z,
        children: [B, K],
      })),
      (t[65] = I),
      (t[66] = R),
      (t[67] = z),
      (t[68] = B),
      (t[69] = K),
      (t[70] = q))
    : (q = t[70]);
  let J;
  return (
    t[71] !== N || t[72] !== q
      ? ((J = (0, Y.jsxs)(Y.Fragment, { children: [q, N] })),
        (t[71] = N),
        (t[72] = q),
        (t[73] = J))
      : (J = t[73]),
    J
  );
}
var De, Oe, Y, ke, X;
function Z() {
  return (Z = e(() => {
    ((De = F()),
      q(),
      A(),
      o(),
      m(),
      c(),
      C(),
      T(),
      me(),
      U(),
      x(),
      j(),
      (Oe = O()),
      g(),
      D(),
      n(),
      _(),
      v(),
      I(),
      ve(),
      d(),
      G(),
      we(),
      J(),
      V(),
      ye(),
      B(),
      Te(),
      (Y = k()),
      (ke = {
        "project-home": (0, Y.jsx)(p, {
          asset: M,
          className: `text-content-pink`,
        }),
        "project-tracker": (0, Y.jsx)(p, {
          asset: f,
          className: `text-content-blue`,
        }),
        "to-do-list": (0, Y.jsx)(p, {
          asset: t,
          className: `text-content-green`,
        }),
        "feedback-tracker": (0, Y.jsx)(p, {
          asset: E,
          className: `text-content-orange`,
        }),
        faq: (0, Y.jsx)(p, { asset: u, className: `text-content-purple` }),
      }),
      (X = r({
        heading: {
          id: `space.pageTemplates.heading`,
          defaultMessage: `Start with your data`,
          description: `Heading for Page templates that use the user's connected apps and selected sources`,
        },
        prefilledHeading: {
          id: `space.pageTemplates.prefilledHeading`,
          defaultMessage: `Start with a template`,
          description: `Heading above Page templates on the Space landing page for users without automated Work setup. Selecting one creates an editable Page with sample content and an unsent suggested chat message.`,
        },
        galleryHeading: {
          id: `space.pageTemplates.galleryHeading`,
          defaultMessage: `Pages`,
          description: `Short category heading for collaborative, auto-updating Page templates in the Space template gallery modal, alongside the other template categories.`,
        },
      })));
  }))();
}
function Ae(e) {
  let t = (0, je.c)(8),
    n,
    r;
  t[0] === e
    ? ((n = t[1]), (r = t[2]))
    : (({ onUseTemplate: n, ...r } = e), (t[0] = e), (t[1] = n), (t[2] = r));
  let a;
  t[3] === n
    ? (a = t[4])
    : ((a = (e, t) => n(t, e.path)), (t[3] = n), (t[4] = a));
  let o;
  return (
    t[5] !== r || t[6] !== a
      ? ((o = (0, Me.jsx)(ge, {
          ...r,
          enabled: !0,
          hostId: i,
          cwd: null,
          onUseSkill: a,
        })),
        (t[5] = r),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var je, Me;
function Ne() {
  return (Ne = e(() => {
    ((je = F()), he(), N(), (Me = k()));
  }))();
}
function Pe(e) {
  let t = (0, Fe.c)(12),
    { children: n, onOpenDraft: r, onTemplateSelected: i } = e,
    o = P(a),
    c = y(),
    l;
  t[0] !== r || t[1] !== o
    ? ((l = (e, t) => {
        let n = t === void 0 ? `file` : t;
        (r?.(),
          K(o, {
            codexAppMode: `chat`,
            prefillPrompt: e,
            prefillPromptFormat: `markdown`,
            libraryFileCreation: n === `file` || void 0,
            startInSidebar: !0,
            selectChat: !0,
          }));
      }),
      (t[0] = r),
      (t[1] = o),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = [`presentation`, `spreadsheet`, `document`]), (t[3] = d))
    : (d = t[3]);
  let f;
  t[4] !== c || t[5] !== i || t[6] !== u
    ? ((f = (e, t) => {
        i?.(e);
        let n = w(e.type) === `document`;
        u(
          n
            ? c.formatMessage(
                {
                  id: `space.templates.useTemplate.pagePrompt`,
                  defaultMessage: `Use the {templateName} template to create a native Page in Space. Adapt its content and structure to Page blocks, not a Word document, Google Doc, or downloadable file. Save the result as a Page in Space and return its link.`,
                  description: `Editable chat prompt after selecting a document template in Space. Requests a native Space Page rather than a file. templateName is a Markdown link to the selected template. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                },
                { templateName: s(e.name, t) },
              )
            : c.formatMessage(
                {
                  id: `home.artifactTemplates.useTemplate.prompt`,
                  defaultMessage: `Use the {templateName} template.`,
                  description: `Composer text added after selecting an artifact template`,
                },
                { templateName: s(e.name, t) },
              ),
          n ? `page` : `file`,
        );
      }),
      (t[4] = c),
      (t[5] = i),
      (t[6] = u),
      (t[7] = f))
    : (f = t[7]);
  let p;
  return (
    t[8] !== n || t[9] !== u || t[10] !== f
      ? ((p = (0, Q.jsx)(H, {
          children: (0, Q.jsx)(Ae, {
            categories: d,
            onPrompt: u,
            onUseTemplate: f,
            children: n,
          }),
        })),
        (t[8] = n),
        (t[9] = u),
        (t[10] = f),
        (t[11] = p))
      : (p = t[11]),
    p
  );
}
var Fe, Q;
function $() {
  return ($ = e(() => {
    ((Fe = F()), b(), j(), g(), z(), S(), R(), d(), Ne(), (Q = k()));
  }))();
}
export { Z as i, $ as n, Ee as r, Pe as t };
//# sourceMappingURL=space-template-catalog-b9337032e086.js.map
