import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as t,
  Aq as n,
  BX as r,
  Cq as i,
  EOt as a,
  Ein as o,
  GJt as s,
  GX as c,
  KJt as l,
  Nq as u,
  Oin as d,
  QG as f,
  Rin as p,
  SOt as m,
  Sq as ee,
  UX as h,
  XNt as g,
  XX as _,
  ZNt as v,
  ZX as te,
  _7t as ne,
  cfn as y,
  eln as b,
  f7t as x,
  hq as S,
  k7t as C,
  mq as re,
  sfn as w,
  wq as ie,
  xq as ae,
} from "./app-shared-122c56612a72.js";
import {
  Gz as oe,
  Kz as se,
  ai as T,
  bu as E,
  ci as ce,
  di as D,
  g$t as O,
  h$t as le,
  mi as k,
  oi as ue,
  pi as de,
  qz as A,
  vbn as j,
  xu as fe,
  ybn as pe,
} from "./app-initial-69cd8dbddec5.js";
var M;
function N() {
  return (N = e(() => {
    M = `` + new URL(`budget-planner-7fc57dcf2653.xlsx`, import.meta.url).href;
  }))();
}
var P;
function F() {
  return (F = e(() => {
    P =
      `` + new URL(`content-calendar-f684eeebe28d.xlsx`, import.meta.url).href;
  }))();
}
var I;
function L() {
  return (L = e(() => {
    I = `` + new URL(`design-review-df0c95705aed.pptx`, import.meta.url).href;
  }))();
}
var R;
function z() {
  return (z = e(() => {
    R = `` + new URL(`meeting-notes-217e093e29da.docx`, import.meta.url).href;
  }))();
}
var B;
function V() {
  return (V = e(() => {
    B =
      `` +
      new URL(`monthly-business-review-aa25b4112c50.pptx`, import.meta.url)
        .href;
  }))();
}
var H;
function U() {
  return (U = e(() => {
    H = `` + new URL(`budget-planner-ddcc27bcc140.png`, import.meta.url).href;
  }))();
}
var W;
function G() {
  return (G = e(() => {
    W = `` + new URL(`content-calendar-addfb8f880a9.png`, import.meta.url).href;
  }))();
}
var K;
function q() {
  return (q = e(() => {
    K = `` + new URL(`design-review-f9653b2f8191.png`, import.meta.url).href;
  }))();
}
var J;
function Y() {
  return (Y = e(() => {
    J = `` + new URL(`meeting-notes-7b6594a27c56.png`, import.meta.url).href;
  }))();
}
var X;
function Z() {
  return (Z = e(() => {
    X =
      `` +
      new URL(`monthly-business-review-22cb5f8fa897.png`, import.meta.url).href;
  }))();
}
var me;
function he() {
  return (he = e(() => {
    me = `` + new URL(`project-brief-1b2fde67dca7.png`, import.meta.url).href;
  }))();
}
var ge;
function _e() {
  return (_e = e(() => {
    ge = `` + new URL(`project-tracker-6cad71e02486.png`, import.meta.url).href;
  }))();
}
var ve;
function ye() {
  return (ye = e(() => {
    ve = `` + new URL(`report-outline-905623fd6794.png`, import.meta.url).href;
  }))();
}
var be;
function xe() {
  return (xe = e(() => {
    be = `` + new URL(`sales-discovery-85b7f00aa916.png`, import.meta.url).href;
  }))();
}
var Se;
function Ce() {
  return (Ce = e(() => {
    Se = `` + new URL(`project-brief-e08b85749970.docx`, import.meta.url).href;
  }))();
}
var we;
function Te() {
  return (Te = e(() => {
    we =
      `` + new URL(`project-tracker-12f7a4dcd6be.xlsx`, import.meta.url).href;
  }))();
}
var Ee;
function De() {
  return (De = e(() => {
    Ee = `` + new URL(`report-outline-d47cda7d5af6.docx`, import.meta.url).href;
  }))();
}
var Oe;
function ke() {
  return (ke = e(() => {
    Oe =
      `` + new URL(`sales-discovery-c8f07eacd6f2.pptx`, import.meta.url).href;
  }))();
}
function Ae(e) {
  return je.filter((t) => t.type === e);
}
var je;
function Me() {
  return (Me = e(() => {
    (d(),
      N(),
      F(),
      L(),
      z(),
      V(),
      U(),
      G(),
      q(),
      Y(),
      Z(),
      he(),
      _e(),
      ye(),
      xe(),
      Ce(),
      Te(),
      De(),
      ke(),
      (je = [
        {
          id: `project-brief`,
          type: `document`,
          name: o({
            id: `home.artifactTemplates.projectBrief`,
            defaultMessage: `Project brief`,
            description: `Title for a document template card`,
          }),
          filename: `project-brief.docx`,
          assetUrl: Se,
          thumbnail: { uri: me, alt: `` },
        },
        {
          id: `meeting-notes`,
          type: `document`,
          name: o({
            id: `home.artifactTemplates.meetingNotes`,
            defaultMessage: `Meeting notes`,
            description: `Title for a document template card`,
          }),
          filename: `meeting-notes.docx`,
          assetUrl: R,
          thumbnail: { uri: J, alt: `` },
        },
        {
          id: `report-outline`,
          type: `document`,
          name: o({
            id: `home.artifactTemplates.reportOutline`,
            defaultMessage: `Report outline`,
            description: `Title for a document template card`,
          }),
          filename: `report-outline.docx`,
          assetUrl: Ee,
          thumbnail: { uri: ve, alt: `` },
        },
        {
          id: `monthly-business-review`,
          type: `presentation`,
          name: o({
            id: `home.artifactTemplates.monthlyBusinessReview`,
            defaultMessage: `Monthly Business Review`,
            description: `Title for a presentation template card`,
          }),
          filename: `monthly-business-review.pptx`,
          assetUrl: B,
          thumbnail: { uri: X, alt: `` },
        },
        {
          id: `sales-discovery`,
          type: `presentation`,
          name: o({
            id: `home.artifactTemplates.salesDiscovery`,
            defaultMessage: `Sales discovery`,
            description: `Title for a presentation template card`,
          }),
          filename: `sales-discovery.pptx`,
          assetUrl: Oe,
          thumbnail: { uri: be, alt: `` },
        },
        {
          id: `design-review`,
          type: `presentation`,
          name: o({
            id: `home.artifactTemplates.designReview`,
            defaultMessage: `Design review`,
            description: `Title for a presentation template card`,
          }),
          filename: `design-review.pptx`,
          assetUrl: I,
          thumbnail: { uri: K, alt: `` },
        },
        {
          id: `project-tracker`,
          type: `spreadsheet`,
          name: o({
            id: `home.artifactTemplates.projectTracker`,
            defaultMessage: `Project tracker`,
            description: `Title for a spreadsheet template card`,
          }),
          filename: `project-tracker.xlsx`,
          assetUrl: we,
          thumbnail: { uri: ge, alt: `` },
        },
        {
          id: `budget-planner`,
          type: `spreadsheet`,
          name: o({
            id: `home.artifactTemplates.budgetPlanner`,
            defaultMessage: `Budget planner`,
            description: `Title for a spreadsheet template card`,
          }),
          filename: `budget-planner.xlsx`,
          assetUrl: M,
          thumbnail: { uri: H, alt: `` },
        },
        {
          id: `content-calendar`,
          type: `spreadsheet`,
          name: o({
            id: `home.artifactTemplates.contentCalendar`,
            defaultMessage: `Content calendar`,
            description: `Title for a spreadsheet template card`,
          }),
          filename: `content-calendar.xlsx`,
          assetUrl: P,
          thumbnail: { uri: W, alt: `` },
        },
      ]));
  }))();
}
function Ne(e) {
  let i = (0, Le.c)(62),
    {
      hostId: a,
      cwd: o,
      categories: s,
      enabled: l,
      onUseSkill: u,
      onUseAsset: d,
      onPrompt: f,
      onCreate: m,
      onClose: h,
      children: g,
    } = e,
    _ = t(a),
    y = p(),
    [b, x] = (0, Re.useState)(null),
    [C] = v(`skills_refresh_nonce`),
    w;
  i[0] === l ? (w = i[1]) : ((w = { enabled: l }), (i[0] = l), (i[1] = w));
  let {
      skills: T,
      isLoading: E,
      isError: D,
      forceReload: O,
    } = pe(o ?? void 0, a, w),
    k;
  i[2] !== l || i[3] !== T
    ? ((k = l ? T : []), (i[2] = l), (i[3] = T), (i[4] = k))
    : (k = i[4]);
  let { data: A, isLoading: j, isError: M, refetch: N } = fe(k, a),
    { isPending: P, mutateAsync: F } = ue(O),
    I;
  if (i[5] !== _ || i[6] !== T) {
    let e;
    (i[8] === _
      ? (e = i[9])
      : ((e = (e) => S(e) != null && ie(e, _)), (i[8] = _), (i[9] = e)),
      (I = new Set(T.filter(e).map(Ie))),
      (i[5] = _),
      (i[6] = T),
      (i[7] = I));
  } else I = i[7];
  let L = I,
    R;
  i[10] === L ? (R = i[11]) : ((R = [...L]), (i[10] = L), (i[11] = R));
  let z;
  i[12] !== a || i[13] !== C || i[14] !== R
    ? ((z = { hostId: a, paths: R, skillsRefreshNonce: C }),
      (i[12] = a),
      (i[13] = C),
      (i[14] = R),
      (i[15] = z))
    : (z = i[15]);
  let { data: B } = ne(ze, z),
    V;
  if (
    i[16] !== E ||
    i[17] !== s ||
    i[18] !== g ||
    i[19] !== B ||
    i[20] !== O ||
    i[21] !== a ||
    i[22] !== y ||
    i[23] !== A ||
    i[24] !== M ||
    i[25] !== j ||
    i[26] !== m ||
    i[27] !== f ||
    i[28] !== d ||
    i[29] !== u ||
    i[30] !== L ||
    i[31] !== N ||
    i[32] !== P ||
    i[33] !== T ||
    i[34] !== D
  ) {
    let e = [],
      t = new Map();
    for (let r of T) {
      let i = A?.get(r.path);
      if (!i) continue;
      let o = te(i.galleryKind);
      if (o == null) continue;
      let s = `${a}:${r.path}`,
        { url: c } = le({
          size: `large`,
          iconLarge: r.interface?.iconLarge,
          basePath: r.path,
          renderCustomSvgAsImage: !0,
        });
      (e.push({
        enabled: r.enabled,
        personal: L.has(r.path),
        template: {
          id: s,
          type: o,
          name: n(r),
          description: r.description,
          thumbnail: c ? { uri: c, alt: `` } : void 0,
          createdAt: B?.get(r.path) ?? void 0,
        },
      }),
        t.set(s, r));
    }
    let o = new Map(),
      l = s.map((t) => {
        let n =
            d == null
              ? []
              : Ae(t).map((e) => {
                  let t = `asset:${e.id}`;
                  return (
                    o.set(t, e),
                    {
                      id: t,
                      type: e.type,
                      name: y.formatMessage(e.name),
                      thumbnail: e.thumbnail,
                    }
                  );
                }),
          i;
        return (
          (i =
            D || M
              ? {
                  status: `error`,
                  message: y.formatMessage({
                    id: `home.artifactTemplates.loadError`,
                    defaultMessage: `Unable to load templates`,
                    description: `Template catalog loading failure`,
                  }),
                }
              : E || j
                ? { status: `loading` }
                : { status: `ready`, data: c(e, t) }),
          {
            id: t,
            label: y.formatMessage(oe[t]),
            icon: `category-${t}`,
            templateTypes: r(t),
            templates:
              i.status === `ready` && i.data.length === 0
                ? { status: `ready`, data: n }
                : i,
          }
        );
      }),
      p;
    i[36] === T ? (p = i[37]) : ((p = T.find(Fe)), (i[36] = T), (i[37] = p));
    let h = p,
      _ = async (e) => {
        let n = t.get(e.id);
        if (n) {
          u(n, e);
          return;
        }
        let r = o.get(e.id);
        r && d && (await d(r));
      },
      v;
    i[38] !== O || i[39] !== N
      ? ((v = async () => {
          (await O(), await N());
        }),
        (i[38] = O),
        (i[39] = N),
        (i[40] = v))
      : (v = i[40]);
    let ne = v,
      b = (e) => {
        let n = t.get(e.id);
        return {
          onEdit:
            n && h
              ? () => {
                  f(re(n));
                }
              : void 0,
          onDelete: n && L.has(n.path) ? () => x(n) : void 0,
        };
      },
      S;
    (i[41] !== y || i[42] !== m || i[43] !== f || i[44] !== h
      ? ((S = h
          ? (e) => {
              (m?.(ee(`local`)),
                f(
                  y.formatMessage(se[e ?? `all`], {
                    templateCreator: ae(`local`),
                  }),
                ));
            }
          : void 0),
        (i[41] = y),
        (i[42] = m),
        (i[43] = f),
        (i[44] = h),
        (i[45] = S))
      : (S = i[45]),
      (V = g({
        groups: l,
        onCreateTemplate: S,
        onRetry: ne,
        onUseTemplate: _,
        templateActions: b,
        disabled: P,
        detail: (e) =>
          (0, Q.jsx)(
            ce,
            {
              template: e,
              path: t.get(e.id)?.path ?? null,
              hostId: a,
              onUse: () => _(e),
              callbacks: b(e),
              disabled: P,
            },
            e.id,
          ),
      })),
      (i[16] = E),
      (i[17] = s),
      (i[18] = g),
      (i[19] = B),
      (i[20] = O),
      (i[21] = a),
      (i[22] = y),
      (i[23] = A),
      (i[24] = M),
      (i[25] = j),
      (i[26] = m),
      (i[27] = f),
      (i[28] = d),
      (i[29] = u),
      (i[30] = L),
      (i[31] = N),
      (i[32] = P),
      (i[33] = T),
      (i[34] = D),
      (i[35] = V));
  } else V = i[35];
  let H = b != null,
    U;
  i[46] === b ? (U = i[47]) : ((U = b ? n(b) : ``), (i[46] = b), (i[47] = U));
  let W;
  i[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (e) => {
        e || x(null);
      }),
      (i[48] = W))
    : (W = i[48]);
  let G;
  i[49] !== a || i[50] !== h || i[51] !== b || i[52] !== F
    ? ((G = () => {
        b &&
          F({ hostId: a, skillPath: b.path }).then((e) => {
            let { success: t } = e;
            t && (x(null), h?.());
          }, Pe);
      }),
      (i[49] = a),
      (i[50] = h),
      (i[51] = b),
      (i[52] = F),
      (i[53] = G))
    : (G = i[53]);
  let K;
  i[54] !== P || i[55] !== G || i[56] !== H || i[57] !== U
    ? ((K = (0, Q.jsx)(de, {
        open: H,
        deleteDisabled: P,
        title: U,
        onOpenChange: W,
        onConfirm: G,
      })),
      (i[54] = P),
      (i[55] = G),
      (i[56] = H),
      (i[57] = U),
      (i[58] = K))
    : (K = i[58]);
  let q;
  return (
    i[59] !== K || i[60] !== V
      ? ((q = (0, Q.jsxs)(Q.Fragment, { children: [V, K] })),
        (i[59] = K),
        (i[60] = V),
        (i[61] = q))
      : (q = i[61]),
    q
  );
}
function Pe() {}
function Fe(e) {
  return (
    e.enabled &&
    (e.name === `template-creator` || e.name.endsWith(`:template-creator`))
  );
}
function Ie(e) {
  return e.path;
}
var Le, Re, Q, ze;
function $() {
  return ($ = e(() => {
    ((Le = w()),
      h(),
      _(),
      x(),
      (Re = y()),
      d(),
      i(),
      A(),
      D(),
      E(),
      T(),
      f(),
      l(),
      g(),
      O(),
      u(),
      j(),
      a(),
      k(),
      Me(),
      (Q = b()),
      (ze = C(s, ({ hostId: e, paths: t, skillsRefreshNonce: n }) => ({
        queryKey: [`artifact-template-skill-creation-times`, e, n, ...t],
        queryFn: async ({ signal: n }) => {
          let r = await Promise.all(
            t.map(async (t) => {
              try {
                let { createdAtMs: r, mtimeMs: i } = await m(
                  `read-file-metadata`,
                  { params: { hostId: e, path: t }, signal: n },
                );
                return [t, r != null && r > 0 ? r : (i ?? null)];
              } catch (e) {
                if (n.aborted) throw e;
                return [t, null];
              }
            }),
          );
          return new Map(r);
        },
        enabled: t.length > 0,
        staleTime: 0,
      }))));
  }))();
}
export { $ as n, Ne as t };
//# sourceMappingURL=local-template-catalog-f1bbfe0b2603.js.map
