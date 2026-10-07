import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  APt as n,
  B5t as r,
  BPt as i,
  Bvt as a,
  D$ as o,
  GJt as s,
  Gvt as c,
  Hpt as l,
  Hvt as ee,
  KJt as u,
  ME as d,
  NPt as f,
  Nin as p,
  Oin as m,
  P$ as h,
  PE as g,
  Pdn as _,
  Qcn as v,
  R5t as te,
  Rin as ne,
  Y5t as re,
  ZRt as ie,
  _7t as ae,
  _dn as oe,
  b7t as y,
  cfn as se,
  dDt as ce,
  eln as b,
  f6 as x,
  f7t as le,
  i7t as ue,
  ikt as de,
  jjt as S,
  k7t as C,
  kjt as w,
  lkt as fe,
  m7t as pe,
  mkt as T,
  n7t as me,
  nMt as he,
  oMt as E,
  pDt as ge,
  s7t as _e,
  sfn as D,
  udn as O,
  vtt as k,
  y7t as ve,
  zPt as ye,
  zpt as A,
} from "./app-shared-122c56612a72.js";
import {
  $In as j,
  $qt as be,
  BIt as xe,
  HIn as Se,
  HIt as Ce,
  IIt as M,
  Mqt as N,
  Qc as P,
  Qqt as F,
  RTn as I,
  Ucn as we,
  VIt as L,
  bHt as Te,
  jqt as Ee,
  oJt as De,
  sJt as Oe,
  sl as ke,
  vcn as Ae,
  xHt as je,
  xcn as Me,
  zIt as Ne,
  zTn as Pe,
} from "./app-initial-69cd8dbddec5.js";
import {
  Ef as Fe,
  Xt as Ie,
  Zt as R,
  _i as Le,
  _t as z,
  bi as Re,
  gi as ze,
  gt as Be,
  hi as Ve,
  mi as He,
  pi as Ue,
  wf as We,
  wi as Ge,
} from "./app-primary-1a9a7a89414a.js";
import {
  n as Ke,
  t as B,
} from "./use-chatgpt-composer-controller-2efee23098d6.js";
import { r as V, t as qe } from "./document-title-bf42f134362c.js";
import { n as Je, t as Ye } from "./thread-scroll-layout-a27e9b1586cc.js";
import { c as Xe, d as Ze } from "./state-3dd6c493c3dc.js";
import { t as Qe } from "./composer-placeholder-c3eaaf2836a9.js";
import {
  i as $e,
  n as H,
  r as U,
  t as et,
} from "./suggestions-8fb3ab664abf.js";
function tt(e) {
  let t = (0, at.c)(7),
    { promptItem: n } = e,
    r = ve(de),
    i = ve(fe),
    a;
  t[0] !== r || t[1] !== n.id || t[2] !== i
    ? ((a = JSON.stringify([r, i, n.id])),
      (t[0] = r),
      (t[1] = n.id),
      (t[2] = i),
      (t[3] = a))
    : (a = t[3]);
  let o;
  return (
    t[4] !== n || t[5] !== a
      ? ((o = (0, J.jsx)(W, { promptItem: n }, a)),
        (t[4] = n),
        (t[5] = a),
        (t[6] = o))
      : (o = t[6]),
    o
  );
}
function W(e) {
  let t = (0, at.c)(8),
    { promptItem: n } = e,
    [r] = (0, q.useState)(A),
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
  t[2] !== r || t[3] !== n
    ? ((a = (0, J.jsx)(G, { conversationId: r, promptItem: n })),
      (t[2] = r),
      (t[3] = n),
      (t[4] = a))
    : (a = t[4]);
  let o;
  return (
    t[5] !== i || t[6] !== a
      ? ((o = (0, J.jsx)(y, { scope: Se, value: i, children: a })),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
function G(e) {
  let r = (0, at.c)(116),
    { conversationId: i, promptItem: a } = e,
    s = pe(o),
    c = ve(de),
    l = ve(fe),
    ee = ne(),
    u = ue(),
    d = me(),
    f;
  r[0] === i
    ? (f = r[1])
    : ((f = { conversationId: i }), (r[0] = i), (r[1] = f));
  let p = Ke(f),
    m = ae(Xe, i),
    [h, g] = (0, q.useState)(null),
    [v, te] = (0, q.useState)(!0),
    [re, ie] = (0, q.useState)(!1),
    [y] = (0, q.useState)(rt),
    se;
  (r[2] === y ? (se = r[3]) : ((se = () => y.abort()), (r[2] = y), (r[3] = se)),
    ke(se, y));
  let b = (0, q.useRef)(!1),
    x = (0, q.useRef)(!1),
    le = (0, q.useRef)(!1),
    S = ae(M, i),
    C = (0, q.useRef)(S),
    w = ae(Me, i),
    T = (0, q.useRef)(null),
    [E, ge] = (0, q.useState)(null),
    _e = a.description ?? a.title,
    D;
  r[4] === a.action
    ? (D = r[5])
    : ((D = a.action ?? {
        input_requirements: { source: `camera_or_gallery` },
        strategy: `auto_send`,
      }),
      (r[4] = a.action),
      (r[5] = D));
  let O;
  r[6] === a ? (O = r[7]) : ((O = [a]), (r[6] = a), (r[7] = O));
  let k;
  r[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = []), (r[8] = k))
    : (k = r[8]);
  let ye;
  r[9] !== _e || r[10] !== D || r[11] !== O
    ? ((ye = {
        id: `images_trending_template`,
        title: _e,
        kind: `prompt_collection`,
        presentation: `image_card`,
        action: D,
        items: O,
        capabilities: k,
      }),
      (r[9] = _e),
      (r[10] = D),
      (r[11] = O),
      (r[12] = ye))
    : (ye = r[12]);
  let A = ye,
    j = A.action.input_requirements?.source ?? `prompt_only`,
    be = j !== `prompt_only` && j !== `styles` && j !== `sketch`,
    Se = (0, q.useRef)(!1),
    N,
    P;
  (r[13] !== d || r[14] !== u || r[15] !== s
    ? ((N = () => {
        if (Se.current) return;
        Se.current = !0;
        let e = _({ source: oe(Re).optional() }).safeParse(d.state);
        (e.data?.source != null &&
          u(d, { replace: !0, state: { ...e.data, source: null } }),
          t(s, Le, {
            source:
              e.data?.source ??
              Re.CHATGPT_IMAGE_HOME_NAVIGATION_SOURCE_TYPE_UNSPECIFIED,
          }));
      }),
      (P = [d, u, s]),
      (r[13] = d),
      (r[14] = u),
      (r[15] = s),
      (r[16] = N),
      (r[17] = P))
    : ((N = r[16]), (P = r[17])),
    (0, q.useEffect)(N, P));
  let F;
  r[18] !== c ||
  r[19] !== p ||
  r[20] !== y.signal.aborted ||
  r[21] !== s ||
  r[22] !== l
    ? ((F = function () {
        return (
          !y.signal.aborted &&
          !p.view.isDestroyed &&
          s.get(de) === c &&
          s.get(fe) === l &&
          s.get(n)?.pathname === s.value.pathname
        );
      }),
      (r[18] = c),
      (r[19] = p),
      (r[20] = y.signal.aborted),
      (r[21] = s),
      (r[22] = l),
      (r[23] = F))
    : (F = r[23]);
  let I = F,
    we;
  r[24] !== h || r[25] !== p || r[26] !== I
    ? ((we = function (e) {
        if (!I() || h == null || x.current) return;
        ((x.current = !0), ie(!0));
        let t = !1;
        h.submitPrompt(p.getText(), { fileUploadIds: e })
          .then((e) => {
            ((t = e !== !1), !t && I() && te(!1));
          })
          .finally(() => {
            ((x.current = !1), !t && I() && ie(!1));
          });
      }),
      (r[24] = h),
      (r[25] = p),
      (r[26] = I),
      (r[27] = we))
    : (we = r[27]);
  let L = we,
    Ee;
  r[28] !== h ||
  r[29] !== p ||
  r[30] !== i ||
  r[31] !== I ||
  r[32] !== a.prompt_text ||
  r[33] !== s ||
  r[34] !== L
    ? ((Ee = function () {
        let e = C.current;
        $e(s, h, {
          isRequestCurrent: () => I() && s.get(M, i) === e,
          onUploadComplete: (e) => {
            (p.setPromptText(a.prompt_text), L([e]));
          },
        });
      }),
      (r[28] = h),
      (r[29] = p),
      (r[30] = i),
      (r[31] = I),
      (r[32] = a.prompt_text),
      (r[33] = s),
      (r[34] = L),
      (r[35] = Ee))
    : (Ee = r[35]);
  let Oe = Ee,
    je;
  r[36] !== p ||
  r[37] !== i ||
  r[38] !== A ||
  r[39] !== j ||
  r[40] !== a ||
  r[41] !== s
    ? ((je = function () {
        (0, ot.flushSync)(() => {
          let e = Ce(s, i, a, A, `images`);
          ((C.current = e),
            (b.current = !0),
            j !== `sketch` && p.setPromptText(a.prompt_text));
        });
      }),
      (r[36] = p),
      (r[37] = i),
      (r[38] = A),
      (r[39] = j),
      (r[40] = a),
      (r[41] = s),
      (r[42] = je))
    : (je = r[42]);
  let Fe = je,
    R;
  r[43] !== i || r[44] !== I || r[45] !== s || r[46] !== S || r[47] !== L
    ? ((R = function (e) {
        I() && b.current && C.current === S && s.get(M, i) === S && L(e);
      }),
      (r[43] = i),
      (r[44] = I),
      (r[45] = s),
      (r[46] = S),
      (r[47] = L),
      (r[48] = R))
    : (R = r[48]);
  let z = R,
    Ue;
  r[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ue = (0, J.jsx)(Te.MainContentLayout, { layout: `custom-titlebar` })),
      (r[49] = Ue))
    : (Ue = r[49]);
  let Ge = w || (v && j === `sketch`) || (E?.disabled ?? !0),
    B;
  r[50] === E
    ? (B = r[51])
    : ((B = (e) => {
        let t = e.filter(nt);
        t.length !== 0 && E?.onFilesDropped(t);
      }),
      (r[50] = E),
      (r[51] = B));
  let V;
  r[52] !== h ||
  r[53] !== i ||
  r[54] !== E?.disabled ||
  r[55] !== A ||
  r[56] !== j ||
  r[57] !== I ||
  r[58] !== re ||
  r[59] !== w ||
  r[60] !== y.signal ||
  r[61] !== be ||
  r[62] !== Oe ||
  r[63] !== a ||
  r[64] !== s ||
  r[65] !== Fe ||
  r[66] !== v ||
  r[67] !== L
    ? ((V = v
        ? (0, J.jsx)(it, {
            promptItem: a,
            loading: w || re,
            disabled:
              h == null || (E?.disabled ?? !0) || (be && !h.canOpenImagePicker),
            onTryIt: () => {
              if (!x.current) {
                if ((He(s, `selected`, a, A, `images`), Fe(), j === `sketch`)) {
                  Oe();
                  return;
                }
                if (be) {
                  let e = C.current;
                  h?.openFileDialog(!0, {
                    signal: y.signal,
                    onFilesSelected: () => I() && s.get(M, i) === e,
                  });
                } else L([]);
              }
            },
          })
        : null),
      (r[52] = h),
      (r[53] = i),
      (r[54] = E?.disabled),
      (r[55] = A),
      (r[56] = j),
      (r[57] = I),
      (r[58] = re),
      (r[59] = w),
      (r[60] = y.signal),
      (r[61] = be),
      (r[62] = Oe),
      (r[63] = a),
      (r[64] = s),
      (r[65] = Fe),
      (r[66] = v),
      (r[67] = L),
      (r[68] = V))
    : (V = r[68]);
  let qe;
  r[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((qe = { kind: `home`, hideDisclaimer: !0, overlayPlacement: `bottom` }),
      (r[69] = qe))
    : (qe = r[69]);
  let Je;
  r[70] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Je = [`picture_v2`]), (r[70] = Je))
    : (Je = r[70]);
  let Ze = y.signal,
    H;
  r[71] !== i || r[72] !== s
    ? ((H = () => {
        x.current ||
          t(s, ze, { attachmentCount: he(s.get(Ae, i).filter(Pe).length) });
        let e = s.get(M, i);
        if (e == null) {
          T.current = null;
          return;
        }
        let n = crypto.randomUUID();
        return (
          (T.current =
            x.current || le.current
              ? { selection: e, imageSendUuid: n }
              : null),
          {
            image_feature: `prompt`,
            image_prompt_id: e.item.id,
            image_prompt_group_id: e.group.id,
            image_prompt_group_presentation: e.group.presentation,
            image_send_uuid: n,
            ...((e.item.action ?? e.group.action).input_requirements?.source ===
            `sketch`
              ? { image_gen_flow_tags: [`sketch`] }
              : {}),
            ...(x.current ? { submission_mode: `auto_send` } : {}),
          }
        );
      }),
      (r[71] = i),
      (r[72] = s),
      (r[73] = H))
    : (H = r[73]);
  let U;
  r[74] === S
    ? (U = r[75])
    : ((U = (e) => {
        let t = S == null ? e : xe(S.item, e);
        return ((le.current = t.length === 1 && t[0] === `picture_v2`), t);
      }),
      (r[74] = S),
      (r[75] = U));
  let tt;
  r[76] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((tt = () => te(!1)), (r[76] = tt))
    : (tt = r[76]);
  let W;
  r[77] !== i || r[78] !== I || r[79] !== u || r[80] !== s
    ? ((W = (e) => {
        let t = T.current;
        ((T.current = null),
          I() &&
            (t != null &&
              s.get(M, i) === t.selection &&
              Ve(
                s,
                t.selection.item,
                t.selection.group,
                t.imageSendUuid,
                `images`,
              ),
            Ne(s, i),
            u(ce(e))));
      }),
      (r[77] = i),
      (r[78] = I),
      (r[79] = u),
      (r[80] = s),
      (r[81] = W))
    : (W = r[81]);
  let G;
  r[82] !== m || r[83] !== ee
    ? ((G = Qe(ee, m)), (r[82] = m), (r[83] = ee), (r[84] = G))
    : (G = r[84]);
  let K;
  r[85] !== p ||
  r[86] !== i ||
  r[87] !== z ||
  r[88] !== y.signal ||
  r[89] !== H ||
  r[90] !== U ||
  r[91] !== W ||
  r[92] !== G
    ? ((K = (0, J.jsx)(We, {
        placement: qe,
        children: (0, J.jsx)(Ie, {
          ref: g,
          composerController: p,
          conversationId: i,
          conversationOrigin: null,
          disableAutoFocus: !0,
          hiddenSystemHint: `picture_v2`,
          requiredSystemHints: Je,
          signal: Ze,
          getMessageMetadata: H,
          getSystemHintsForSubmission: U,
          onFileDropTargetChange: ge,
          onFilesSelected: tt,
          onFilesUploaded: z,
          onSubmitAccepted: W,
          placeholder: G,
          showError: !0,
          showImageGenerationRateLimitMessage: !0,
        }),
      })),
      (r[85] = p),
      (r[86] = i),
      (r[87] = z),
      (r[88] = y.signal),
      (r[89] = H),
      (r[90] = U),
      (r[91] = W),
      (r[92] = G),
      (r[93] = K))
    : (K = r[93]);
  let Y;
  r[94] !== v || r[95] !== K
    ? ((Y = (0, J.jsx)(`div`, { hidden: v, children: K })),
      (r[94] = v),
      (r[95] = K),
      (r[96] = Y))
    : (Y = r[96]);
  let st = w || (E?.disabled ?? !0),
    ct = E?.onFilesDropped,
    lt;
  r[97] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((lt = (e) => {
        ((C.current = e),
          (b.current =
            (e?.item.action ?? e?.group.action)?.strategy === `auto_send`),
          e != null && !b.current && (0, ot.flushSync)(() => te(!1)));
      }),
      (r[97] = lt))
    : (lt = r[97]);
  let X;
  r[98] !== h ||
  r[99] !== p ||
  r[100] !== i ||
  r[101] !== z ||
  r[102] !== I ||
  r[103] !== a.id ||
  r[104] !== L ||
  r[105] !== st ||
  r[106] !== ct
    ? ((X = (0, J.jsx)(`section`, {
        className: `px-4`,
        children: (0, J.jsx)(et, {
          trackImpressions: !0,
          conversationId: i,
          composerController: p,
          composer: h,
          disabled: st,
          excludedPromptId: a.id,
          promptPresentation: `dialog`,
          isConversationCurrent: I,
          onSubmitPrompt: L,
          onFilesDropped: ct,
          onReferenceImageSelected: z,
          onUploadSelectionChange: lt,
        }),
      })),
      (r[98] = h),
      (r[99] = p),
      (r[100] = i),
      (r[101] = z),
      (r[102] = I),
      (r[103] = a.id),
      (r[104] = L),
      (r[105] = st),
      (r[106] = ct),
      (r[107] = X))
    : (X = r[107]);
  let Z;
  r[108] !== V || r[109] !== Y || r[110] !== X
    ? ((Z = (0, J.jsxs)(`div`, {
        className: `flex flex-col gap-11 pt-10 pb-24`,
        children: [V, Y, X],
      })),
      (r[108] = V),
      (r[109] = Y),
      (r[110] = X),
      (r[111] = Z))
    : (Z = r[111]);
  let Q;
  return (
    r[112] !== Ge || r[113] !== B || r[114] !== Z
      ? ((Q = (0, J.jsxs)(J.Fragment, {
          children: [
            Ue,
            (0, J.jsx)(De, {
              children: (0, J.jsx)(Ye, {
                scrollOrigin: `top`,
                children: (0, J.jsx)(Be, {
                  className: `mx-auto w-full max-w-3xl`,
                  disabled: Ge,
                  onFilesDropped: B,
                  children: Z,
                }),
              }),
            }),
          ],
        })),
        (r[112] = Ge),
        (r[113] = B),
        (r[114] = Z),
        (r[115] = Q))
      : (Q = r[115]),
    Q
  );
}
function nt(e) {
  return e.type.startsWith(`image/`);
}
function rt() {
  return new AbortController();
}
function it(e) {
  let t = (0, at.c)(38),
    { promptItem: n, disabled: r, loading: i, onTryIt: a } = e,
    o = ne(),
    { lang: s } = _e(),
    c,
    l,
    u;
  if (
    t[0] !== o ||
    t[1] !== s ||
    t[2] !== n.description ||
    t[3] !== n.image_alt ||
    t[4] !== n.image_url ||
    t[5] !== n.image_variant_urls ||
    t[6] !== n.image_variants ||
    t[7] !== n.title
  ) {
    let e = [
        n.image_url,
        ...(n.image_variant_urls ?? []),
        ...(n.image_variants ?? []),
      ].find(K),
      r;
    t[11] === o
      ? (r = t[12])
      : ((r = o.formatMessage({
          id: `image-gen.images-app.trending.breadcrumb.aria_label`,
          defaultMessage: `Images breadcrumb`,
          description: `Accessible label for navigation from an image prompt to Images`,
        })),
        (t[11] = o),
        (t[12] = r));
    let i = s ? `/${s}/images` : `/images`,
      a;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, J.jsx)(p, {
          id: `images.page.title`,
          defaultMessage: `Images`,
          description: `Heading of the image discovery and creation page`,
        })),
        (t[13] = a))
      : (a = t[13]);
    let d;
    t[14] === i
      ? (d = t[15])
      : ((d = (0, J.jsx)(te, {
          className: `inline-flex items-center rounded-full px-3 py-1 text-default hover:bg-surface-secondary focus-visible:bg-surface-secondary`,
          to: i,
          children: a,
        })),
        (t[14] = i),
        (t[15] = d));
    let f;
    t[16] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, J.jsx)(x, {})), (t[16] = f))
      : (f = t[16]);
    let m;
    (t[17] === n.title
      ? (m = t[18])
      : ((m = (0, J.jsx)(`span`, {
          className: `truncate px-2`,
          "aria-current": `page`,
          children: n.title,
        })),
        (t[17] = n.title),
        (t[18] = m)),
      t[19] !== r || t[20] !== d || t[21] !== m
        ? ((u = (0, J.jsxs)(`nav`, {
            "aria-label": r,
            className: `absolute start-4 top-4 z-10 flex max-w-105 items-center text-base leading-5 text-tertiary select-none`,
            children: [d, f, m],
          })),
          (t[19] = r),
          (t[20] = d),
          (t[21] = m),
          (t[22] = u))
        : (u = t[22]),
      (c = `mx-auto mt-12 flex w-full flex-col items-center px-4 text-center`),
      (l = e
        ? (0, J.jsx)(`div`, {
            className: `mb-7 w-full max-w-128 overflow-hidden rounded-3xl bg-surface-secondary shadow-xs`,
            children: (0, J.jsx)(`img`, {
              alt: n.image_alt?.trim() || n.description?.trim() || n.title,
              className: `aspect-[4/3] w-full object-cover`,
              fetchPriority: `high`,
              src: ee(e) ?? e,
            }),
          })
        : null),
      (t[0] = o),
      (t[1] = s),
      (t[2] = n.description),
      (t[3] = n.image_alt),
      (t[4] = n.image_url),
      (t[5] = n.image_variant_urls),
      (t[6] = n.image_variants),
      (t[7] = n.title),
      (t[8] = c),
      (t[9] = l),
      (t[10] = u));
  } else ((c = t[8]), (l = t[9]), (u = t[10]));
  let f = n.description ?? n.title,
    m;
  t[23] === f
    ? (m = t[24])
    : ((m = (0, J.jsx)(`h1`, {
        className: `max-w-180 text-3xl leading-tight font-semibold text-balance text-default`,
        children: f,
      })),
      (t[23] = f),
      (t[24] = m));
  let h;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, J.jsx)(p, {
        id: `image-gen.images-app.trending.cta.try`,
        defaultMessage: `Try it`,
        description: `Button label for trying a trending Images template when logged in`,
      })),
      (t[25] = h))
    : (h = t[25]);
  let g;
  t[26] !== r || t[27] !== i || t[28] !== a
    ? ((g = (0, J.jsx)(`div`, {
        className: `mt-6 flex flex-wrap justify-center gap-3`,
        children: (0, J.jsx)(d, {
          className: `min-w-44 justify-center`,
          color: `primary`,
          size: `beaconAction`,
          radius: `full`,
          disabled: r,
          loading: i,
          onClick: a,
          children: h,
        }),
      })),
      (t[26] = r),
      (t[27] = i),
      (t[28] = a),
      (t[29] = g))
    : (g = t[29]);
  let _;
  t[30] !== c || t[31] !== l || t[32] !== m || t[33] !== g
    ? ((_ = (0, J.jsxs)(`section`, { className: c, children: [l, m, g] })),
      (t[30] = c),
      (t[31] = l),
      (t[32] = m),
      (t[33] = g),
      (t[34] = _))
    : (_ = t[34]);
  let v;
  return (
    t[35] !== u || t[36] !== _
      ? ((v = (0, J.jsxs)(J.Fragment, { children: [u, _] })),
        (t[35] = u),
        (t[36] = _),
        (t[37] = v))
      : (v = t[37]),
    v
  );
}
function K(e) {
  return e?.trim();
}
var at, q, ot, J;
function Y() {
  return (Y = e(() => {
    ((at = D()),
      Ge(),
      E(),
      le(),
      (q = se()),
      (ot = v()),
      m(),
      re(),
      O(),
      je(),
      T(),
      R(),
      we(),
      I(),
      z(),
      Ue(),
      L(),
      c(),
      l(),
      B(),
      ge(),
      Fe(),
      g(),
      k(),
      f(),
      ie(),
      P(),
      j(),
      h(),
      Oe(),
      Je(),
      Ze(),
      U(),
      H(),
      (J = b()));
  }))();
}
var st;
function ct() {
  return (ct = e(() => {
    (le(),
      T(),
      c(),
      ye(),
      u(),
      S(),
      (st = C(s, ({ slug: e, locale: t }, { get: n }) => {
        let r = n(de),
          o = n(fe),
          s = t ?? n(i).locale;
        return {
          queryKey: [`chatgpt-images`, `prompt`, r, o, s, e],
          enabled: r != null && o != null && e != null,
          staleTime: 3e5,
          queryFn: async ({ signal: t }) => {
            if (e == null || r == null) return null;
            try {
              return await a.safeGet(`/images/prompt-items/{item_id}`, {
                additionalHeaders: {
                  "ChatGPT-Account-ID": r,
                  "oai-language": s,
                },
                parameters: {
                  path: { item_id: e },
                  query: { lookup_mode: `display` },
                },
                signal: t,
              });
            } catch (e) {
              if (e instanceof w && e.status === 404) return null;
              throw e;
            }
          },
        };
      })));
  }))();
}
function lt(e) {
  let t = (0, Q.c)(37),
    { locale: n } = e,
    { lang: i, slug: a } = _e(),
    { search: o } = me(),
    s = ne(),
    c;
  t[0] !== n || t[1] !== a
    ? ((c = { slug: a, locale: n }), (t[0] = n), (t[1] = a), (t[2] = c))
    : (c = t[2]);
  let { data: l, isError: ee, isPending: u, refetch: f } = ae(st, c),
    m = i == null ? `` : `/${i}`;
  if (u) {
    let e;
    return (
      t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)(F, { debugName: `Image prompt` })), (t[3] = e))
        : (e = t[3]),
      e
    );
  }
  if (ee && l == null) {
    let e;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(p, {
          id: `images.promptPage.loadError`,
          defaultMessage: `This image prompt couldn't be loaded`,
          description: `Error shown when an Images prompt landing page cannot load its prompt. The Retry button tries the request again.`,
        })),
        (t[4] = e))
      : (e = t[4]);
    let n;
    t[5] === f ? (n = t[6]) : ((n = () => void f()), (t[5] = f), (t[6] = n));
    let r;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, $.jsx)(p, {
          id: `images.catalog.retry`,
          defaultMessage: `Retry`,
          description: `Button on the Images page that retries loading failed image creation prompt collections.`,
        })),
        (t[7] = r))
      : (r = t[7]);
    let i;
    return (
      t[8] === n
        ? (i = t[9])
        : ((i = (0, $.jsx)(Ee, {
            layout: `page`,
            title: e,
            actions: (0, $.jsx)(d, {
              color: `secondary`,
              onClick: n,
              children: r,
            }),
          })),
          (t[8] = n),
          (t[9] = i)),
      i
    );
  }
  if (l == null) {
    let e = `${m}/images`,
      n;
    return (
      t[10] !== o || t[11] !== e
        ? ((n = (0, $.jsx)(r, { replace: !0, to: { pathname: e, search: o } })),
          (t[10] = o),
          (t[11] = e),
          (t[12] = n))
        : (n = t[12]),
      n
    );
  }
  if (
    l.action?.input_requirements?.source === `prompt_only` &&
    l.action.strategy === `prefill_composer` &&
    l.prompt_text.trim().length > 0 &&
    !l.image_url &&
    !l.image_variant_urls?.some(Z) &&
    !l.image_variants?.some(X)
  ) {
    let e, n, i, a;
    if (t[13] !== m || t[14] !== l.prompt_text || t[15] !== o) {
      let s = new URLSearchParams(o);
      for (let e of [
        `hints`,
        `system_hints`,
        `image_suggestion_ref`,
        `image_suggestion_id`,
        `q`,
        `m`,
        `query`,
        `auto_send`,
        `disable_auto_send`,
      ])
        s.delete(e);
      (s.set(`prompt`, l.prompt_text),
        (e = r),
        (a = !0),
        (n = `${m}/`),
        (i = s.toString()),
        (t[13] = m),
        (t[14] = l.prompt_text),
        (t[15] = o),
        (t[16] = e),
        (t[17] = n),
        (t[18] = i),
        (t[19] = a));
    } else ((e = t[16]), (n = t[17]), (i = t[18]), (a = t[19]));
    let s;
    t[20] !== n || t[21] !== i
      ? ((s = { pathname: n, search: i, hash: `#` }),
        (t[20] = n),
        (t[21] = i),
        (t[22] = s))
      : (s = t[22]);
    let c;
    return (
      t[23] !== e || t[24] !== a || t[25] !== s
        ? ((c = (0, $.jsx)(e, { replace: a, to: s })),
          (t[23] = e),
          (t[24] = a),
          (t[25] = s),
          (t[26] = c))
        : (c = t[26]),
      c
    );
  }
  let h;
  t[27] !== s || t[28] !== l.title
    ? ((h = s.formatMessage(
        {
          id: `image-gen.images-app.trending.meta.title`,
          defaultMessage: `{trendTitle} AI Image Generator | ChatGPT`,
          description: `Browser tab title for a ChatGPT Images page about one trending image prompt. Placeholder {trendTitle} is the human-readable trend name shown on the page, such as 'Action figure'. Keep 'ChatGPT' as the brand name.`,
        },
        { trendTitle: l.title },
      )),
      (t[27] = s),
      (t[28] = l.title),
      (t[29] = h))
    : (h = t[29]);
  let g;
  t[30] === h
    ? (g = t[31])
    : ((g = (0, $.jsx)(qe, { title: h })), (t[30] = h), (t[31] = g));
  let _;
  t[32] === l
    ? (_ = t[33])
    : ((_ = (0, $.jsx)(tt, { promptItem: l }, l.id)), (t[32] = l), (t[33] = _));
  let v;
  return (
    t[34] !== g || t[35] !== _
      ? ((v = (0, $.jsxs)($.Fragment, { children: [g, _] })),
        (t[34] = g),
        (t[35] = _),
        (t[36] = v))
      : (v = t[36]),
    v
  );
}
function X(e) {
  return !!e;
}
function Z(e) {
  return !!e;
}
var Q, $;
function ut() {
  return (ut = e(() => {
    ((Q = D()), le(), m(), re(), g(), N(), V(), be(), Y(), ct(), ($ = b()));
  }))();
}
ut();
export { lt as ImagePromptPageRoute };
//# sourceMappingURL=prompt-page-route-541a69c96ff0.js.map
