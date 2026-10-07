import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as ee,
  $S as t,
  $o as n,
  Bvt as te,
  GJt as ne,
  Gvt as r,
  Hcn as re,
  KJt as i,
  LE as ie,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  Qo as ae,
  RE as l,
  Rin as oe,
  UPt as u,
  US as se,
  Ucn as d,
  WS as ce,
  YPt as le,
  YS as ue,
  ZRt as de,
  ZS as fe,
  Zo as f,
  cfn as pe,
  eC as me,
  eln as p,
  es as m,
  f7t as h,
  m7t as he,
  ns as ge,
  sfn as g,
  tC as _,
  ts as _e,
  y7t as ve,
} from "./app-shared-122c56612a72.js";
import { mln as v, vln as ye } from "./app-initial-69cd8dbddec5.js";
import {
  a as be,
  n as xe,
  t as Se,
} from "./chatgpt_reference_images-1ef80e77bfff.js";
import {
  a as y,
  c as b,
  i as Ce,
  l as we,
  o as Te,
  r as x,
  s as S,
  t as C,
  u as w,
} from "./query-5a12c60d5267.js";
import { n as T, t as Ee } from "./thumbnail-eebb6c5e5161.js";
import { n as De, t as Oe } from "./identity-form-df547cb963e2.js";
import { n as ke, t as E } from "./save-manual-reference-77986b5550ef.js";
function D(e) {
  let r = (0, Ae.c)(107),
    { onClose: i, referenceImage: s, referenceImagesAccountId: c } = e,
    l = he(ne),
    u = oe(),
    d = ye(),
    ue = ve(C),
    de = ve(w),
    f;
  r[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = { details: b.detailsDescription, edit: b.confirmDescription }),
      (r[0] = f))
    : (f = r[0]);
  let pe = f,
    p = (0, O.useRef)(null),
    m = (0, O.useRef)(null),
    [h, g] = (0, O.useState)(`details`),
    [_, _e] = (0, O.useState)(s.entity_type),
    [v, be] = (0, O.useState)(s.entity_type === `self` ? `` : s.entity_name),
    [y, we] = (0, O.useState)(null),
    [x, S] = (0, O.useState)(!1),
    [T, De] = (0, O.useState)(!1),
    E = de && ue === c,
    D;
  r[1] !== v || r[2] !== _ || r[3] !== u
    ? ((D = _ === `self` ? u.formatMessage(b.selfEntityName) : v.trim()),
      (r[1] = v),
      (r[2] = _),
      (r[3] = u),
      (r[4] = D))
    : (D = r[4]);
  let A = D,
    j;
  r[5] !== u || r[6] !== s.entity_name || r[7] !== s.entity_type
    ? ((j =
        s.entity_type === `self`
          ? u.formatMessage(b.entitySelf)
          : s.entity_name),
      (r[5] = u),
      (r[6] = s.entity_name),
      (r[7] = s.entity_type),
      (r[8] = j))
    : (j = r[8]);
  let M = j,
    N = y?.previewUrl,
    Me =
      y != null || _ !== s.entity_type || (_ !== `self` && A !== s.entity_name),
    P = h === `delete` || (h === `edit` && Me && A.length > 0),
    Ne,
    Pe;
  (r[9] !== E || r[10] !== i
    ? ((Ne = () => {
        E || (m.current?.abort(), i());
      }),
      (Pe = [E, i]),
      (r[9] = E),
      (r[10] = i),
      (r[11] = Ne),
      (r[12] = Pe))
    : ((Ne = r[11]), (Pe = r[12])),
    (0, O.useEffect)(Ne, Pe));
  let Fe, Ie;
  (r[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Fe = () => () => m.current?.abort()),
      (Ie = []),
      (r[13] = Fe),
      (r[14] = Ie))
    : ((Fe = r[13]), (Ie = r[14])),
    (0, O.useEffect)(Fe, Ie));
  let Le, Re;
  (r[15] === N
    ? ((Le = r[16]), (Re = r[17]))
    : ((Le = () => () => {
        N != null && URL.revokeObjectURL(N);
      }),
      (Re = [N]),
      (r[15] = N),
      (r[16] = Le),
      (r[17] = Re)),
    (0, O.useEffect)(Le, Re));
  let ze;
  r[18] !== s.entity_name || r[19] !== s.entity_type
    ? ((ze = () => {
        (_e(s.entity_type),
          be(s.entity_type === `self` ? `` : s.entity_name),
          we(null),
          S(!1),
          g(`details`));
      }),
      (r[18] = s.entity_name),
      (r[19] = s.entity_type),
      (r[20] = ze))
    : (ze = r[20]);
  let F = ze,
    I;
  r[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (e) => {
        let ee = e.currentTarget.files?.[0];
        ee != null &&
          (we({
            file: ee,
            previewUrl: URL.createObjectURL(ee),
            idempotencyKey: crypto.randomUUID(),
          }),
          S(!1));
      }),
      (r[21] = I))
    : (I = r[21]);
  let Be = I,
    Ve;
  r[22] !== P ||
  r[23] !== M ||
  r[24] !== _ ||
  r[25] !== u ||
  r[26] !== h ||
  r[27] !== A ||
  r[28] !== i ||
  r[29] !== s.id ||
  r[30] !== c ||
  r[31] !== y ||
  r[32] !== l
    ? ((Ve = async (e) => {
        if ((e.preventDefault(), m.current != null || !P)) return;
        if (!l.get(w) || l.get(C) !== c) {
          i();
          return;
        }
        let t = new AbortController();
        m.current = t;
        let n = () => {
            if ((t.signal.throwIfAborted(), !l.get(w) || l.get(C) !== c))
              throw Error(`Reference image access changed`);
          },
          ne = {
            additionalHeaders: Te(c),
            parameters: { path: { reference_image_id: s.id } },
            signal: t.signal,
          };
        (De(!0), S(!1));
        try {
          let e = h === `delete`;
          (h === `edit` &&
            (y == null
              ? (await te.safePatch(
                  `/files/library/reference-images/{reference_image_id}`,
                  { ...ne, requestBody: { entity_name: A, entity_type: _ } },
                ),
                n())
              : (e =
                  (
                    await ke(l, y, {
                      accountId: c,
                      entityName: A,
                      entityType: _,
                      onUploaded: we,
                      signal: t.signal,
                      assertActive: n,
                    })
                  ).id !== s.id)),
            e &&
              (await te.safeDelete(
                `/files/library/reference-images/{reference_image_id}`,
                ne,
              )),
            n(),
            h === `edit` &&
              ee(l, Se, {
                interactionType:
                  xe.CHATGPT_REFERENCE_IMAGES_LIBRARY_INTERACTION_TYPE_EDITED,
              }),
            l
              .get(le)
              .success(
                u.formatMessage(
                  h === `delete` ? b.deleteSuccess : b.updateSuccess,
                  { name: h === `delete` ? M : A },
                ),
              ),
            i());
        } catch {
          t.signal.aborted || (!l.get(w) || l.get(C) !== c ? i() : S(!0));
        }
        ((m.current = null),
          t.signal.aborted || De(!1),
          l.get(w) && l.get(C) === c && (await Ce(l)));
      }),
      (r[22] = P),
      (r[23] = M),
      (r[24] = _),
      (r[25] = u),
      (r[26] = h),
      (r[27] = A),
      (r[28] = i),
      (r[29] = s.id),
      (r[30] = c),
      (r[31] = y),
      (r[32] = l),
      (r[33] = Ve))
    : (Ve = r[33]);
  let He = Ve,
    L;
  r[34] === i
    ? (L = r[35])
    : ((L = (e) => !e && m.current == null && i()), (r[34] = i), (r[35] = L));
  let R;
  r[36] === He
    ? (R = r[37])
    : ((R = (e) => void He(e)), (r[36] = He), (r[37] = R));
  let Ue = h === `edit` ? `ps-2.5` : `ps-6`,
    z;
  r[38] === Ue
    ? (z = r[39])
    : ((z = re(
        `flex items-center border-b border-subtle py-5 pe-2.5 select-none`,
        Ue,
      )),
      (r[38] = Ue),
      (r[39] = z));
  let B;
  r[40] !== u || r[41] !== T || r[42] !== h || r[43] !== F
    ? ((B =
        h === `edit`
          ? (0, k.jsx)(a, {
              "aria-label": u.formatMessage(b.back),
              color: `ghost`,
              disabled: T,
              size: `entityHeader`,
              type: `button`,
              onClick: F,
              children: (0, k.jsx)(ie, { asset: n }),
            })
          : null),
      (r[40] = u),
      (r[41] = T),
      (r[42] = h),
      (r[43] = F),
      (r[44] = B))
    : (B = r[44]);
  let We = je[h],
    V;
  r[45] === We
    ? (V = r[46])
    : ((V = (0, k.jsx)(me, {
        className: `text-lg font-normal`,
        children: (0, k.jsx)(o, { ...We }),
      })),
      (r[45] = We),
      (r[46] = V));
  let Ge = h === `edit` ? `sr-only` : `text-xs text-tertiary`,
    H;
  r[47] !== d || r[48] !== h
    ? ((H =
        h === `delete` && d
          ? (0, k.jsx)(o, { ...b.deleteDescriptionSpace })
          : null),
      (r[47] = d),
      (r[48] = h),
      (r[49] = H))
    : (H = r[49]);
  let U;
  r[50] !== d || r[51] !== h
    ? ((U =
        h === `delete` && !d
          ? (0, k.jsx)(o, { ...b.deleteDescription })
          : null),
      (r[50] = d),
      (r[51] = h),
      (r[52] = U))
    : (U = r[52]);
  let W;
  r[53] === h
    ? (W = r[54])
    : ((W = h === `delete` ? null : (0, k.jsx)(o, { ...pe[h] })),
      (r[53] = h),
      (r[54] = W));
  let G;
  r[55] !== Ge || r[56] !== H || r[57] !== U || r[58] !== W
    ? ((G = (0, k.jsxs)(t, { className: Ge, children: [H, U, W] })),
      (r[55] = Ge),
      (r[56] = H),
      (r[57] = U),
      (r[58] = W),
      (r[59] = G))
    : (G = r[59]);
  let K;
  r[60] !== V || r[61] !== G
    ? ((K = (0, k.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-1`,
        children: [V, G],
      })),
      (r[60] = V),
      (r[61] = G),
      (r[62] = K))
    : (K = r[62]);
  let q;
  r[63] === u
    ? (q = r[64])
    : ((q = u.formatMessage({
        id: `chatgptConversations.referenceImages.closeDialog`,
        defaultMessage: `Close dialog`,
        description: `Accessible label for closing the saved reference image dialog`,
      })),
      (r[63] = u),
      (r[64] = q));
  let Ke;
  r[65] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ke = (0, k.jsx)(ie, { asset: ae })), (r[65] = Ke))
    : (Ke = r[65]);
  let J;
  r[66] !== T || r[67] !== i || r[68] !== q
    ? ((J = (0, k.jsx)(a, {
        "aria-label": q,
        color: `ghost`,
        disabled: T,
        size: `entityHeader`,
        type: `button`,
        onClick: i,
        children: Ke,
      })),
      (r[66] = T),
      (r[67] = i),
      (r[68] = q),
      (r[69] = J))
    : (J = r[69]);
  let Y;
  r[70] !== z || r[71] !== B || r[72] !== K || r[73] !== J
    ? ((Y = (0, k.jsxs)(`div`, { className: z, children: [B, K, J] })),
      (r[70] = z),
      (r[71] = B),
      (r[72] = K),
      (r[73] = J),
      (r[74] = Y))
    : (Y = r[74]);
  let X;
  r[75] !== M ||
  r[76] !== v ||
  r[77] !== _ ||
  r[78] !== x ||
  r[79] !== u ||
  r[80] !== E ||
  r[81] !== T ||
  r[82] !== h ||
  r[83] !== N ||
  r[84] !== s.asset_pointer ||
  r[85] !== s.content_url ||
  r[86] !== s.thumbnail_url
    ? ((X =
        h === `delete`
          ? null
          : (0, k.jsxs)(`div`, {
              className: `flex flex-col items-center gap-6 px-6 pt-6 pb-4`,
              children: [
                (0, k.jsxs)(`div`, {
                  className: `relative`,
                  children: [
                    (0, k.jsx)(Ee, {
                      alt: ``,
                      assetPointer: N == null ? s.asset_pointer : null,
                      fallbackUrl: N ?? s.thumbnail_url ?? s.content_url,
                      name: M,
                      size: `preview`,
                    }),
                    h === `edit`
                      ? (0, k.jsxs)(k.Fragment, {
                          children: [
                            (0, k.jsx)(`input`, {
                              ref: p,
                              accept: `image/jpeg,image/png,image/webp`,
                              hidden: !0,
                              tabIndex: -1,
                              type: `file`,
                              onChange: Be,
                            }),
                            (0, k.jsx)(`div`, {
                              className: `absolute end-1 bottom-1 rounded-full bg-surface`,
                              children: (0, k.jsx)(a, {
                                uniform: !0,
                                "aria-label": u.formatMessage(b.replacePhoto),
                                color: `outlineSurface`,
                                disabled: T || !E,
                                size: `dialog`,
                                type: `button`,
                                onClick: () => {
                                  p.current != null &&
                                    ((p.current.value = ``), p.current.click());
                                },
                                children: (0, k.jsx)(ie, { asset: ge }),
                              }),
                            }),
                          ],
                        })
                      : null,
                  ],
                }),
                h === `details`
                  ? (0, k.jsx)(`p`, {
                      className: `max-w-full text-center text-2xl font-semibold wrap-anywhere`,
                      children: M,
                    })
                  : (0, k.jsx)(Oe, {
                      disabled: T || !E,
                      entityName: v,
                      entityType: _,
                      saveFailed: x,
                      onEntityNameChange: be,
                      onEntityTypeChange: _e,
                    }),
              ],
            })),
      (r[75] = M),
      (r[76] = v),
      (r[77] = _),
      (r[78] = x),
      (r[79] = u),
      (r[80] = E),
      (r[81] = T),
      (r[82] = h),
      (r[83] = N),
      (r[84] = s.asset_pointer),
      (r[85] = s.content_url),
      (r[86] = s.thumbnail_url),
      (r[87] = X))
    : (X = r[87]);
  let Z;
  r[88] !== x || r[89] !== h
    ? ((Z = x
        ? (0, k.jsx)(`div`, {
            className: `px-6`,
            children: (0, k.jsx)(`p`, {
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, k.jsx)(o, {
                ...(h === `delete` ? b.deleteError : b.updateError),
              }),
            }),
          })
        : null),
      (r[88] = x),
      (r[89] = h),
      (r[90] = Z))
    : (Z = r[90]);
  let Q;
  r[91] !== P || r[92] !== E || r[93] !== T || r[94] !== h || r[95] !== F
    ? ((Q = (0, k.jsx)(`div`, {
        className: `p-6`,
        children: (0, k.jsx)(ce, {
          expandSingleButton: !1,
          children:
            h === `details`
              ? (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(a, {
                      className: `flex-1`,
                      color: `outlineSurface`,
                      size: `beaconAction`,
                      type: `button`,
                      onClick: () => g(`delete`),
                      children: (0, k.jsx)(`span`, {
                        className: `text-danger`,
                        children: (0, k.jsx)(o, {
                          id: `chatgptConversations.referenceImages.deleteAction`,
                          defaultMessage: `Delete`,
                          description: `Button that opens confirmation to delete a saved reference image`,
                        }),
                      }),
                    }),
                    (0, k.jsx)(a, {
                      className: `flex-1`,
                      color: `outlineSurface`,
                      size: `beaconAction`,
                      type: `button`,
                      onClick: () => g(`edit`),
                      children: (0, k.jsx)(o, { ...b.edit }),
                    }),
                  ],
                })
              : (0, k.jsxs)(k.Fragment, {
                  children: [
                    (0, k.jsx)(a, {
                      className: `flex-1`,
                      color: `outlineSurface`,
                      size: `beaconAction`,
                      disabled: T,
                      type: `button`,
                      onClick: F,
                      children: (0, k.jsx)(o, { ...b.cancel }),
                    }),
                    (0, k.jsx)(a, {
                      className: `flex-1`,
                      color: h === `delete` ? `dangerSolid` : `primary`,
                      size: `beaconAction`,
                      disabled: T || !E || !P,
                      loading: T,
                      type: `submit`,
                      children: (0, k.jsx)(o, {
                        ...(h === `delete` ? b.deleteReference : b.save),
                      }),
                    }),
                  ],
                }),
        }),
      })),
      (r[91] = P),
      (r[92] = E),
      (r[93] = T),
      (r[94] = h),
      (r[95] = F),
      (r[96] = Q))
    : (Q = r[96]);
  let $;
  r[97] !== R || r[98] !== Y || r[99] !== X || r[100] !== Z || r[101] !== Q
    ? (($ = (0, k.jsxs)(se, {
        as: `form`,
        size: `viewport`,
        variant: `chatgpt`,
        onSubmit: R,
        children: [Y, X, Z, Q],
      })),
      (r[97] = R),
      (r[98] = Y),
      (r[99] = X),
      (r[100] = Z),
      (r[101] = Q),
      (r[102] = $))
    : ($ = r[102]);
  let qe;
  return (
    r[103] !== T || r[104] !== L || r[105] !== $
      ? ((qe = (0, k.jsx)(fe, {
          open: !0,
          shouldIgnoreClickOutside: T,
          showDialogClose: !1,
          size: `beacon`,
          variant: `chatgpt`,
          onOpenChange: L,
          children: $,
        })),
        (r[103] = T),
        (r[104] = L),
        (r[105] = $),
        (r[106] = qe))
      : (qe = r[106]),
    qe
  );
}
var Ae, O, k, je;
function A() {
  return (A = e(() => {
    ((Ae = g()),
      be(),
      m(),
      _e(),
      f(),
      d(),
      h(),
      (O = pe()),
      s(),
      c(),
      _(),
      ue(),
      l(),
      u(),
      v(),
      de(),
      we(),
      De(),
      S(),
      i(),
      r(),
      x(),
      y(),
      E(),
      T(),
      (k = p()),
      (je = {
        details: b.detailsTitle,
        edit: b.editTitle,
        delete: b.deleteTitle,
      }));
  }))();
}
A();
export { D as ReferenceImageManageDialog };
//# sourceMappingURL=manage-dialog-2c043cd119e5.js.map
