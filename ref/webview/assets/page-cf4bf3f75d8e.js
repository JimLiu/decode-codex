import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  KJt as n,
  Oin as r,
  Rin as i,
  Y5t as a,
  _7t as o,
  b7t as s,
  cfn as c,
  dDt as l,
  eln as u,
  f7t as d,
  i7t as ee,
  ikt as f,
  lkt as p,
  m7t as m,
  mkt as h,
  pDt as g,
  sfn as _,
  y7t as v,
} from "./app-shared-122c56612a72.js";
import {
  $In as y,
  BIt as b,
  HIn as x,
  IIt as S,
  Mcn as C,
  Ucn as w,
  VIt as T,
  WIt as E,
  zIt as D,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ef as O,
  Xt as k,
  Zt as A,
  _t as j,
  gt as M,
  hi as N,
  pi as P,
  wf as te,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as F,
  t as I,
} from "./use-chatgpt-composer-controller-2efee23098d6.js";
import {
  c as L,
  d as R,
  l as z,
  s as B,
  u as V,
} from "./state-3dd6c493c3dc.js";
import { t as H } from "./composer-placeholder-c3eaaf2836a9.js";
import { n as U, t as W } from "./suggestions-8fb3ab664abf.js";
function G() {
  let e = (0, J.c)(5),
    t = v(f),
    n = v(p),
    r;
  e[0] !== t || e[1] !== n
    ? ((r = JSON.stringify([t, n])), (e[0] = t), (e[1] = n), (e[2] = r))
    : (r = e[2]);
  let i = r,
    a;
  return (
    e[3] === i
      ? (a = e[4])
      : ((a = (0, X.jsx)(K, { accountKey: i }, i)), (e[3] = i), (e[4] = a)),
    a
  );
}
function K(e) {
  let t = (0, J.c)(8),
    { accountKey: n } = e,
    r = o(V, n),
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
    ? ((a = (0, X.jsx)(q, { accountKey: n, conversationId: r }, r)),
      (t[2] = n),
      (t[3] = r),
      (t[4] = a))
    : (a = t[4]);
  let c;
  return (
    t[5] !== i || t[6] !== a
      ? ((c = (0, X.jsx)(s, { scope: x, value: i, children: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
function q(e) {
  let n = (0, J.c)(50),
    { accountKey: r, conversationId: a } = e,
    s = m(t),
    c = i(),
    u = ee(),
    d;
  n[0] === a
    ? (d = n[1])
    : ((d = { conversationId: a }), (n[0] = a), (n[1] = d));
  let f = F(d),
    p = o(L, a),
    [h, g] = (0, Y.useState)(null),
    _ = o(S, a),
    v = (0, Y.useRef)(_),
    y = (0, Y.useRef)(null),
    [x, w] = (0, Y.useState)(null),
    T = x?.disabled ?? !0,
    O;
  n[2] === x
    ? (O = n[3])
    : ((O = (e) => x?.onFilesDropped(e)), (n[2] = x), (n[3] = O));
  let A = x?.disabled ?? !0,
    j = x?.onFilesDropped,
    P;
  n[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => {
        v.current = e;
      }),
      (n[4] = P))
    : (P = n[4]);
  let I;
  n[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = { kind: `thread`, overlayPlacement: `top` }), (n[5] = I))
    : (I = n[5]);
  let R;
  n[6] !== r || n[7] !== s
    ? ((R = (e) => {
        s.get(z, r).conversationId === e && s.set(z, r, B(s));
      }),
      (n[6] = r),
      (n[7] = s),
      (n[8] = R))
    : (R = n[8]);
  let V;
  n[9] !== a || n[10] !== s || n[11] !== _
    ? ((V =
        _ == null
          ? void 0
          : () => {
              if (s.get(S, a) !== _) return;
              let e = crypto.randomUUID(),
                t = _.item.action ?? _.group.action,
                n = b(_.item, s.get(C, a));
              return (
                (y.current =
                  (t.input_requirements?.source === `styles` &&
                    (t.strategy ?? `auto_send`) === `auto_send`) ||
                  (n.length === 1 && n[0] === `picture_v2`)
                    ? { selection: _, imageSendUuid: e }
                    : null),
                {
                  image_feature: `prompt`,
                  image_prompt_id: _.item.id,
                  image_prompt_group_id: _.group.id,
                  image_prompt_group_presentation: _.group.presentation,
                  image_send_uuid: e,
                }
              );
            }),
      (n[9] = a),
      (n[10] = s),
      (n[11] = _),
      (n[12] = V))
    : (V = n[12]);
  let U;
  n[13] === _ ? (U = n[14]) : ((U = void 0), (n[13] = _), (n[14] = U));
  let G;
  n[15] !== r ||
  n[16] !== h ||
  n[17] !== f ||
  n[18] !== a ||
  n[19] !== s ||
  n[20] !== _
    ? ((G = (e) => {
        e.length > 0 &&
          v.current === _ &&
          s.get(z, r).conversationId === a &&
          E(s, a, f, _, { composer: h, fileUploadIds: e });
      }),
      (n[15] = r),
      (n[16] = h),
      (n[17] = f),
      (n[18] = a),
      (n[19] = s),
      (n[20] = _),
      (n[21] = G))
    : (G = n[21]);
  let K;
  n[22] !== p || n[23] !== c
    ? ((K = H(c, p)), (n[22] = p), (n[23] = c), (n[24] = K))
    : (K = n[24]);
  let q;
  n[25] !== r || n[26] !== a || n[27] !== u || n[28] !== s
    ? ((q = (e) => {
        let t = y.current;
        ((y.current = null),
          t != null &&
            s.get(S, a) === t.selection &&
            s.get(z, r).conversationId === a &&
            N(
              s,
              t.selection.item,
              t.selection.group,
              t.imageSendUuid,
              `images`,
            ),
          D(s, a),
          s.set(z, r, B(s)),
          u(l(e)));
      }),
      (n[25] = r),
      (n[26] = a),
      (n[27] = u),
      (n[28] = s),
      (n[29] = q))
    : (q = n[29]);
  let Z;
  n[30] !== f ||
  n[31] !== a ||
  n[32] !== U ||
  n[33] !== G ||
  n[34] !== K ||
  n[35] !== q ||
  n[36] !== R ||
  n[37] !== V
    ? ((Z = {
        kind: `discovery`,
        composer: (0, X.jsx)(te, {
          placement: I,
          children: (0, X.jsx)(k, {
            ref: g,
            composerController: f,
            conversationId: a,
            hiddenSystemHint: `picture_v2`,
            onVoiceStartAccepted: R,
            getMessageMetadata: V,
            getSystemHintsForSubmission: U,
            onFileDropTargetChange: w,
            onFilesUploaded: G,
            placeholder: K,
            onSubmitAccepted: q,
            showError: !0,
            showImageGenerationRateLimitMessage: !0,
          }),
        }),
      }),
      (n[30] = f),
      (n[31] = a),
      (n[32] = U),
      (n[33] = G),
      (n[34] = K),
      (n[35] = q),
      (n[36] = R),
      (n[37] = V),
      (n[38] = Z))
    : (Z = n[38]);
  let Q;
  n[39] !== h ||
  n[40] !== f ||
  n[41] !== a ||
  n[42] !== Z ||
  n[43] !== A ||
  n[44] !== j
    ? ((Q = (0, X.jsx)(W, {
        conversationId: a,
        composerController: f,
        composer: h,
        disabled: A,
        onFilesDropped: j,
        onUploadSelectionChange: P,
        layout: Z,
      })),
      (n[39] = h),
      (n[40] = f),
      (n[41] = a),
      (n[42] = Z),
      (n[43] = A),
      (n[44] = j),
      (n[45] = Q))
    : (Q = n[45]);
  let $;
  return (
    n[46] !== Q || n[47] !== T || n[48] !== O
      ? (($ = (0, X.jsx)(M, { disabled: T, onFilesDropped: O, children: Q })),
        (n[46] = Q),
        (n[47] = T),
        (n[48] = O),
        (n[49] = $))
      : ($ = n[49]),
    $
  );
}
var J, Y, X;
function Z() {
  return (Z = e(() => {
    ((J = _()),
      d(),
      (Y = c()),
      r(),
      a(),
      h(),
      A(),
      w(),
      j(),
      P(),
      T(),
      I(),
      g(),
      O(),
      n(),
      y(),
      R(),
      U(),
      (X = u()));
  }))();
}
Z();
export { G as ImagesPage };
//# sourceMappingURL=page-cf4bf3f75d8e.js.map
