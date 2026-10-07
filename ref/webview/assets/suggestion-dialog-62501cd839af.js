import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Bvt as r,
  FE as i,
  GJt as a,
  GS as ee,
  Gvt as o,
  IE as s,
  KJt as c,
  KS as te,
  ME as ne,
  Nin as l,
  Oin as u,
  PE as d,
  QJt as f,
  Rin as p,
  UPt as m,
  US as re,
  WS as ie,
  YPt as h,
  YS as g,
  ZJt as _,
  ZRt as v,
  ZS as ae,
  cdn as y,
  cfn as b,
  cft as x,
  eC as oe,
  eln as S,
  f7t as C,
  ldn as w,
  m7t as T,
  oft as E,
  sfn as D,
  tC as O,
  y7t as k,
} from "./app-shared-122c56612a72.js";
import { Ebn as A, Ubn as j } from "./app-initial-69cd8dbddec5.js";
import {
  a as se,
  i as ce,
  r as le,
} from "./chatgpt_reference_images-1ef80e77bfff.js";
import {
  a as M,
  c as N,
  i as ue,
  l as P,
  o as de,
  r as F,
  s as I,
  t as fe,
  u as L,
} from "./query-5a12c60d5267.js";
import { n as R, t as pe } from "./thumbnail-eebb6c5e5161.js";
import { n as z, t as me } from "./identity-form-df547cb963e2.js";
function B(e) {
  let i = (0, he.c)(71),
    {
      onCancel: o,
      onClose: s,
      referenceImagesAccountId: c,
      suggestionInput: u,
    } = e,
    d = T(a),
    m = p(),
    g = k(fe),
    _ = k(L),
    [v, y] = (0, ge.useState)(u.suggestion.entity_type),
    [b, x] = (0, ge.useState)(u.suggestion.entity_name ?? ``),
    S;
  i[0] !== b || i[1] !== v || i[2] !== m
    ? ((S = v === `self` ? m.formatMessage(N.selfEntityName) : b.trim()),
      (i[0] = b),
      (i[1] = v),
      (i[2] = m),
      (i[3] = S))
    : (S = i[3]);
  let C = S,
    w = g === c,
    E;
  i[4] !== c || i[5] !== d
    ? ((E = () => d.get(fe) === c), (i[4] = c), (i[5] = d), (i[6] = E))
    : (E = i[6]);
  let D = E,
    O;
  i[7] !== v ||
  i[8] !== D ||
  i[9] !== C ||
  i[10] !== c ||
  i[11] !== d ||
  i[12] !== u
    ? ((O = async () => {
        if (!D() || !d.get(L)) return !1;
        let { suggestion: e, event: t, boundMessageId: n } = u;
        return (
          await r.safePost(`/files/library/reference-images`, {
            additionalHeaders: de(c),
            requestBody: {
              entity_description: e.entity_description,
              entity_name: C,
              entity_type: v,
              image_index: e.image_index,
              library_file_id: e.library_file_id,
              request_kind: `suggestion_library`,
              source_conversation_id: t.conversation_id,
              source_message_id: e.source_message_id,
              suggestion_message_id: n,
            },
          }),
          !0
        );
      }),
      (i[7] = v),
      (i[8] = D),
      (i[9] = C),
      (i[10] = c),
      (i[11] = d),
      (i[12] = u),
      (i[13] = O))
    : (O = i[13]);
  let A;
  i[14] !== m ||
  i[15] !== D ||
  i[16] !== C ||
  i[17] !== s ||
  i[18] !== d ||
  i[19] !== u
    ? ((A = (e) => {
        e &&
          D() &&
          d.get(L) &&
          (t(d, le, {
            interactionType:
              ce.CHATGPT_REFERENCE_IMAGES_SUGGESTION_INTERACTION_TYPE_SAVED,
          }),
          ue(d),
          d.get(h).success(m.formatMessage(N.saveSuccess, { name: C })),
          u.onSaved(),
          s());
      }),
      (i[14] = m),
      (i[15] = D),
      (i[16] = C),
      (i[17] = s),
      (i[18] = d),
      (i[19] = u),
      (i[20] = A))
    : (A = i[20]);
  let j;
  i[21] !== O || i[22] !== A
    ? ((j = { mutationFn: O, onSuccess: A }),
      (i[21] = O),
      (i[22] = A),
      (i[23] = j))
    : (j = i[23]);
  let { mutate: se, isPending: M, isError: P, reset: F } = f(j),
    I = !M && _ && w && C.length > 0,
    R;
  i[24] !== M || i[25] !== o
    ? ((R = (e) => !e && !M && o()), (i[24] = M), (i[25] = o), (i[26] = R))
    : (R = i[26]);
  let z;
  i[27] !== I || i[28] !== se
    ? ((z = (e) => {
        (e.preventDefault(), I && se());
      }),
      (i[27] = I),
      (i[28] = se),
      (i[29] = z))
    : (z = i[29]);
  let B;
  i[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = (0, V.jsx)(n, {
        children: (0, V.jsx)(l, { ...N.confirmDescription }),
      })),
      (i[30] = B))
    : (B = i[30]);
  let H;
  i[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, V.jsx)(te, {
        children: (0, V.jsx)(ee, {
          subtitle: B,
          title: (0, V.jsx)(oe, {
            children: (0, V.jsx)(l, { ...N.confirmTitle }),
          }),
        }),
      })),
      (i[31] = H))
    : (H = i[31]);
  let U;
  i[32] === m
    ? (U = i[33])
    : ((U = m.formatMessage(N.suggestionImageAlt)), (i[32] = m), (i[33] = U));
  let W;
  i[34] !== u.suggestion.entity_name ||
  i[35] !== u.suggestion.image_asset_pointer.asset_pointer ||
  i[36] !== U
    ? ((W = (0, V.jsx)(pe, {
        alt: U,
        assetPointer: u.suggestion.image_asset_pointer.asset_pointer,
        name: u.suggestion.entity_name,
        size: `xl`,
      })),
      (i[34] = u.suggestion.entity_name),
      (i[35] = u.suggestion.image_asset_pointer.asset_pointer),
      (i[36] = U),
      (i[37] = W))
    : (W = i[37]);
  let G = M || !_ || !w,
    K;
  i[38] === F
    ? (K = i[39])
    : ((K = (e) => {
        (y(e), F());
      }),
      (i[38] = F),
      (i[39] = K));
  let q;
  i[40] !== b || i[41] !== v || i[42] !== P || i[43] !== G || i[44] !== K
    ? ((q = (0, V.jsx)(me, {
        disabled: G,
        entityName: b,
        entityType: v,
        saveFailed: P,
        onEntityNameChange: x,
        onEntityTypeChange: K,
      })),
      (i[40] = b),
      (i[41] = v),
      (i[42] = P),
      (i[43] = G),
      (i[44] = K),
      (i[45] = q))
    : (q = i[45]);
  let J;
  i[46] === P
    ? (J = i[47])
    : ((J = P
        ? (0, V.jsx)(`p`, {
            className: `text-sm text-danger`,
            role: `alert`,
            children: (0, V.jsx)(l, { ...N.createError }),
          })
        : null),
      (i[46] = P),
      (i[47] = J));
  let Y;
  i[48] !== W || i[49] !== q || i[50] !== J
    ? ((Y = (0, V.jsxs)(te, {
        className: `items-center gap-4`,
        children: [W, q, J],
      })),
      (i[48] = W),
      (i[49] = q),
      (i[50] = J),
      (i[51] = Y))
    : (Y = i[51]);
  let _e;
  i[52] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, V.jsx)(l, { ...N.cancel })), (i[52] = _e))
    : (_e = i[52]);
  let X;
  i[53] !== M || i[54] !== o
    ? ((X = (0, V.jsx)(ne, {
        color: `secondary`,
        disabled: M,
        type: `button`,
        onClick: o,
        children: _e,
      })),
      (i[53] = M),
      (i[54] = o),
      (i[55] = X))
    : (X = i[55]);
  let ve = !I,
    ye;
  i[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ye = (0, V.jsx)(l, { ...N.save })), (i[56] = ye))
    : (ye = i[56]);
  let Z;
  i[57] !== M || i[58] !== ve
    ? ((Z = (0, V.jsx)(ne, {
        disabled: ve,
        loading: M,
        type: `submit`,
        children: ye,
      })),
      (i[57] = M),
      (i[58] = ve),
      (i[59] = Z))
    : (Z = i[59]);
  let Q;
  i[60] !== X || i[61] !== Z
    ? ((Q = (0, V.jsx)(te, {
        children: (0, V.jsxs)(ie, { expandSingleButton: !1, children: [X, Z] }),
      })),
      (i[60] = X),
      (i[61] = Z),
      (i[62] = Q))
    : (Q = i[62]);
  let $;
  i[63] !== Y || i[64] !== Q || i[65] !== z
    ? (($ = (0, V.jsxs)(re, { as: `form`, onSubmit: z, children: [H, Y, Q] })),
      (i[63] = Y),
      (i[64] = Q),
      (i[65] = z),
      (i[66] = $))
    : ($ = i[66]);
  let be;
  return (
    i[67] !== M || i[68] !== $ || i[69] !== R
      ? ((be = (0, V.jsx)(ae, {
          open: !0,
          shouldIgnoreClickOutside: M,
          size: `compact`,
          onOpenChange: R,
          children: $,
        })),
        (i[67] = M),
        (i[68] = $),
        (i[69] = R),
        (i[70] = be))
      : (be = i[70]),
    be
  );
}
var he, ge, V;
function H() {
  return (H = e(() => {
    ((he = D()),
      se(),
      _(),
      C(),
      (ge = b()),
      u(),
      d(),
      O(),
      g(),
      m(),
      v(),
      P(),
      z(),
      I(),
      c(),
      o(),
      F(),
      M(),
      R(),
      (V = S()));
  }))();
}
function U(e) {
  let r = (0, G.c)(50),
    { onClose: o, referenceImagesAccountId: s, ...c } = e,
    u = T(a),
    d = p(),
    { suggestion: f } = c,
    { data: m, isPending: h } = k(E),
    g = k(fe),
    _ = k(L),
    [v, y] = (0, K.useState)(!1),
    b =
      !v &&
      m?.eligibleAnnouncements?.includes(
        `oai/apps/hasSeenReferenceImageFirstUse`,
      ) === !0,
    x =
      f.entity_type === `self`
        ? d.formatMessage(N.selfMention)
        : f.entity_name?.trim() || d.formatMessage(N.reference),
    S = g === s,
    C,
    w;
  (r[0] !== S || r[1] !== o || r[2] !== _
    ? ((C = () => {
        (!S || !_) && o();
      }),
      (w = [S, _, o]),
      (r[0] = S),
      (r[1] = o),
      (r[2] = _),
      (r[3] = C),
      (r[4] = w))
    : ((C = r[3]), (w = r[4])),
    (0, K.useEffect)(C, w));
  let D;
  r[5] !== o || r[6] !== u
    ? ((D = () => {
        (t(u, le, {
          interactionType:
            ce.CHATGPT_REFERENCE_IMAGES_SUGGESTION_INTERACTION_TYPE_CLOSED_WITHOUT_SAVE,
        }),
          o());
      }),
      (r[5] = o),
      (r[6] = u),
      (r[7] = D))
    : (D = r[7]);
  let O = D;
  if (h) {
    let e;
    r[8] === O ? (e = r[9]) : ((e = (e) => !e && O()), (r[8] = O), (r[9] = e));
    let t;
    r[10] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, q.jsxs)(re, {
          className: `items-center justify-center py-12`,
          children: [
            (0, q.jsx)(oe, {
              className: `sr-only`,
              children: (0, q.jsx)(l, { ...N.firstUseTitle }),
            }),
            (0, q.jsx)(i, {}),
          ],
        })),
        (r[10] = t))
      : (t = r[10]);
    let n;
    return (
      r[11] === e
        ? (n = r[12])
        : ((n = (0, q.jsx)(ae, {
            open: !0,
            size: `compact`,
            onOpenChange: e,
            children: t,
          })),
          (r[11] = e),
          (r[12] = n)),
      n
    );
  }
  if (b) {
    let e;
    r[13] === O
      ? (e = r[14])
      : ((e = (e) => !e && O()), (r[13] = O), (r[14] = e));
    let t;
    r[15] === d
      ? (t = r[16])
      : ((t = d.formatMessage(N.suggestionImageAlt)), (r[15] = d), (r[16] = t));
    let i;
    r[17] !== f.entity_name ||
    r[18] !== f.image_asset_pointer.asset_pointer ||
    r[19] !== t
      ? ((i = (0, q.jsx)(pe, {
          alt: t,
          assetPointer: f.image_asset_pointer.asset_pointer,
          name: f.entity_name,
          size: `xl`,
        })),
        (r[17] = f.entity_name),
        (r[18] = f.image_asset_pointer.asset_pointer),
        (r[19] = t),
        (r[20] = i))
      : (i = r[20]);
    let a;
    r[21] === x
      ? (a = r[22])
      : ((a = (0, q.jsx)(`span`, {
          className: `text-sm font-medium select-none`,
          children: (0, q.jsx)(l, {
            ...N.firstUsePreview,
            values: { name: x },
          }),
        })),
        (r[21] = x),
        (r[22] = a));
    let c;
    r[23] !== i || r[24] !== a
      ? ((c = (0, q.jsxs)(`div`, {
          className: `flex w-full flex-col items-center gap-3 rounded-xl bg-surface-secondary p-5`,
          children: [i, a],
        })),
        (r[23] = i),
        (r[24] = a),
        (r[25] = c))
      : (c = r[25]);
    let p;
    r[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, q.jsx)(n, {
          children: (0, q.jsx)(l, { ...N.firstUseDescription }),
        })),
        (r[26] = p))
      : (p = r[26]);
    let m;
    r[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((m = (0, q.jsx)(ee, {
          className: `items-center`,
          subtitle: p,
          subtitleClassName: `text-center`,
          title: (0, q.jsx)(oe, {
            children: (0, q.jsx)(l, { ...N.firstUseTitle }),
          }),
          titleClassName: `text-center`,
        })),
        (r[27] = m))
      : (m = r[27]);
    let h;
    r[28] === c
      ? (h = r[29])
      : ((h = (0, q.jsx)(te, {
          children: (0, q.jsxs)(`div`, {
            className: `flex flex-col items-center gap-4 text-center`,
            children: [c, m],
          }),
        })),
        (r[28] = c),
        (r[29] = h));
    let g = !_ || !S,
      v;
    r[30] !== o || r[31] !== s || r[32] !== u || r[33] !== y
      ? ((v = () => {
          if (u.get(fe) !== s || !u.get(L)) {
            o();
            return;
          }
          (y(!0), A(u).catch(W));
        }),
        (r[30] = o),
        (r[31] = s),
        (r[32] = u),
        (r[33] = y),
        (r[34] = v))
      : (v = r[34]);
    let b;
    r[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((b = (0, q.jsx)(l, { ...N.firstUseTry })), (r[35] = b))
      : (b = r[35]);
    let C;
    r[36] !== g || r[37] !== v
      ? ((C = (0, q.jsx)(te, {
          children: (0, q.jsx)(ie, {
            children: (0, q.jsx)(ne, {
              disabled: g,
              type: `button`,
              onClick: v,
              children: b,
            }),
          }),
        })),
        (r[36] = g),
        (r[37] = v),
        (r[38] = C))
      : (C = r[38]);
    let w;
    r[39] !== h || r[40] !== C
      ? ((w = (0, q.jsxs)(re, { children: [h, C] })),
        (r[39] = h),
        (r[40] = C),
        (r[41] = w))
      : (w = r[41]);
    let T;
    return (
      r[42] !== w || r[43] !== e
        ? ((T = (0, q.jsx)(ae, {
            open: !0,
            size: `compact`,
            onOpenChange: e,
            children: w,
          })),
          (r[42] = w),
          (r[43] = e),
          (r[44] = T))
        : (T = r[44]),
      T
    );
  }
  let j;
  return (
    r[45] !== O || r[46] !== o || r[47] !== s || r[48] !== c
      ? ((j = (0, q.jsx)(B, {
          onCancel: O,
          onClose: o,
          referenceImagesAccountId: s,
          suggestionInput: c,
        })),
        (r[45] = O),
        (r[46] = o),
        (r[47] = s),
        (r[48] = c),
        (r[49] = j))
      : (j = r[49]),
    j
  );
}
function W(e) {
  w.warning(`Failed to acknowledge reference image introduction`, {
    safe: {},
    sensitive: { error: e },
  });
}
var G, K, q;
function J() {
  return (J = e(() => {
    ((G = D()),
      se(),
      C(),
      (K = b()),
      u(),
      d(),
      O(),
      g(),
      s(),
      v(),
      P(),
      I(),
      c(),
      y(),
      j(),
      x(),
      F(),
      H(),
      R(),
      (q = S()));
  }))();
}
J();
export { U as ReferenceImageSuggestionDialog };
//# sourceMappingURL=suggestion-dialog-62501cd839af.js.map
