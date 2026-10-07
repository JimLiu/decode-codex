import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  Bpt as n,
  Din as r,
  Dqt as i,
  FE as a,
  G8 as o,
  GJt as s,
  Gjt as c,
  Hpt as l,
  IE as u,
  KJt as d,
  KS as f,
  M5 as p,
  ME as m,
  Nin as h,
  Oin as g,
  PE as _,
  Rin as ee,
  UPt as v,
  Wjt as te,
  YPt as ne,
  YS as re,
  ZRt as y,
  ajt as b,
  cdn as x,
  cfn as S,
  cjt as ie,
  dYt as ae,
  eln as oe,
  f7t as C,
  f9 as w,
  ftt as se,
  ikt as ce,
  k4 as le,
  kqt as ue,
  ldn as de,
  m7t as fe,
  mkt as pe,
  sfn as me,
  uYt as he,
  vtt as ge,
  w5 as _e,
  y7t as ve,
} from "./app-shared-122c56612a72.js";
import {
  AEt as ye,
  B7 as T,
  CEt as be,
  DEt as xe,
  EEt as Se,
  Er as Ce,
  GTt as we,
  H7 as Te,
  HTt as Ee,
  KTt as De,
  N2 as Oe,
  P2 as E,
  SEt as ke,
  TEt as Ae,
  Tr as D,
  VTt as je,
  WTt as Me,
  _Et as O,
  aEt as Ne,
  aTn as Pe,
  cEt as Fe,
  dc as Ie,
  eyn as Le,
  fEt as Re,
  fc as ze,
  gEt as Be,
  hEt as k,
  iEt as Ve,
  jEt as A,
  kEt as He,
  lEt as Ue,
  lc as j,
  nEt as We,
  nTn as Ge,
  nZt as M,
  oEt as Ke,
  or as N,
  sEt as qe,
  sr as P,
  tZt as F,
  tyn as Je,
  uc as Ye,
  vDn as Xe,
  xEt as Ze,
  yDn as Qe,
} from "./app-initial-69cd8dbddec5.js";
import { n as $e, t as et } from "./link-copied-toast-6adfe4dfed19.js";
import { f as tt, i as nt } from "./chatgpt_image_lightbox-600530866e50.js";
import { n as I, t as rt } from "./thread-dialog-79eabe65f2ab.js";
import { n as L, t as it } from "./thread-preview-cc2592482f88.js";
import {
  n as at,
  r as R,
} from "./chatgpt-conversation-share-preview-ad485d54a54b.js";
import { a as ot, n as z, r as st } from "./image-analytics-faa579278a34.js";
import { n as ct, t as B } from "./linkedin-106908054055.js";
async function lt(
  e,
  {
    images: t,
    intl: n,
    serverConversationId: r,
    isParagen: a = !1,
    logIndividualDownloads: o = !0,
  },
) {
  let s = 0;
  for (let [c, l] of t.entries()) {
    if (l.src == null || l.status !== `completed` || l.isPreview) continue;
    r != null && a && st(e, r, l, `download`, `paragen`);
    let u = l.src;
    r != null &&
      (u = await P({
        conversationId: null,
        absoluteImageFilePath: null,
        hostId: i,
        imageAssetResolver: Oe(r),
        queryClient: e.queryClient,
        src: l.src,
      }));
    let d = D(l).downloadExtension ?? Ye(u ?? l.src) ?? `png`,
      f = j(n, d),
      p = !1;
    if (
      u != null &&
      (await ze({
        downloadSrc: u,
        onDownloaded: () => {
          ((p = !0), r != null && !a && o && st(e, r, l, `download`));
        },
        suggestedFilename:
          t.length > 1 ? f.replace(/\.[^.]+$/, `-${c + 1}.${d}`) : f,
      }))
    ) {
      if (!p) return `cancelled`;
      s++;
      continue;
    }
    return (
      e.get(ne).danger(
        n.formatMessage({
          id: `imageSidePanel.downloadFailure`,
          defaultMessage: `Could not download image`,
          description: `Error shown when the image toolbar download fails.`,
        }),
        { errorAnalytics: { toastId: `imageSidePanel.downloadFailure` } },
      ),
      `failed`
    );
  }
  return s > 0 ? `downloaded` : `empty`;
}
function ut() {
  return (ut = e(() => {
    (v(), N(), Ce(), Ie(), ue(), E(), z());
  }))();
}
function V(e) {
  let t = (0, G.c)(2),
    { includeConversationAudience: n } = e;
  if (n !== void 0 && n) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, K.jsx)(h, {
            id: `chatgptConversations.shareDialog.conversationMemoryDisclosure`,
            defaultMessage: `Anyone with this link can access messages up to this point. Memory sources won't be shared with viewers. <learnMore>Learn more</learnMore>`,
            description: `Audience and privacy explanation in the personal ChatGPT conversation sharing dialog. The link includes messages through the selected point, but does not give viewers access to the underlying Memory sources. The learnMore tag links to the shared-links help article.`,
            values: { learnMore: U },
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let r;
  return (
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, K.jsx)(h, {
          id: `chatgptConversations.shareDialog.memoryDisclosure`,
          defaultMessage: `Memory sources won't be shared with viewers. <learnMore>Learn more</learnMore>`,
          description: `Privacy disclosure in ChatGPT content-sharing dialogs for personal and workspace accounts. Underlying Memory sources are not included in what recipients can view. The learnMore tag links to the shared-links help article.`,
          values: { learnMore: H },
        })),
        (t[1] = r))
      : (r = t[1]),
    r
  );
}
function H(e) {
  return (0, K.jsx)(W, { children: e });
}
function U(e) {
  return (0, K.jsx)(W, { children: e });
}
function W({ children: e }) {
  return null;
}
var G, K;
function dt() {
  return (dt = e(() => {
    ((G = me()), g(), (K = oe()));
  }))();
}
function ft(e) {
  let t = (0, pt.c)(21),
    {
      copyLabel: n,
      copyDisabled: r,
      isBusy: i,
      isDownloading: o,
      socialDestinationsDisabled: s,
      showSocialDestinations: c,
      onCopy: l,
      onDownload: u,
      onSocialShare: d,
    } = e,
    f = o !== void 0 && o,
    p = ee(),
    h;
  t[0] !== r || t[1] !== n || t[2] !== l
    ? ((h = {
        id: `copy`,
        disabled: r,
        icon: _e,
        label: n,
        onClick: l,
        type: `submit`,
      }),
      (t[0] = r),
      (t[1] = n),
      (t[2] = l),
      (t[3] = h))
    : (h = t[3]);
  let g;
  t[4] !== p || t[5] !== d || t[6] !== c || t[7] !== s
    ? ((g = c
        ? [
            {
              id: `x`,
              disabled: s,
              icon: se,
              label: p.formatMessage({
                id: `chatgptConversations.shareDialog.destination.x.label`,
                defaultMessage: `X`,
                description: `Short destination label below a circular button in a ChatGPT post sharing dialog for a conversation, response, or generated image. Selecting it opens X's post composer with the public post URL. Other destinations are Copy link, LinkedIn, and Reddit.`,
              }),
              onClick: (e) => d(`x`, e),
              type: `button`,
            },
            {
              id: `linkedin`,
              disabled: s,
              icon: B,
              label: p.formatMessage({
                id: `chatgptConversations.shareDialog.destination.linkedin.label`,
                defaultMessage: `LinkedIn`,
                description: `Short destination label below a circular button in a ChatGPT post sharing dialog for a conversation, response, or generated image. Selecting it opens LinkedIn's post composer with the public post URL. Other destinations are Copy link, X, and Reddit.`,
              }),
              onClick: (e) => d(`linkedin`, e),
              type: `button`,
            },
            {
              id: `reddit`,
              disabled: s,
              icon: w,
              label: p.formatMessage({
                id: `chatgptConversations.shareDialog.destination.reddit.label`,
                defaultMessage: `Reddit`,
                description: `Short destination label below a circular button in a ChatGPT post sharing dialog for a conversation, response, or generated image. Selecting it opens Reddit's submission form with the public post URL. Other destinations are Copy link, X, and LinkedIn.`,
              }),
              onClick: (e) => d(`reddit`, e),
              type: `button`,
            },
          ]
        : []),
      (t[4] = p),
      (t[5] = d),
      (t[6] = c),
      (t[7] = s),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] !== p || t[10] !== f || t[11] !== u
    ? ((_ =
        u == null
          ? []
          : [
              {
                id: `download`,
                disabled: f,
                icon: le,
                label: p.formatMessage({
                  id: `chatgptConversations.shareDialog.destination.download.label`,
                  defaultMessage: `Download`,
                  description: `Short label below a circular button in the generated-image Share dialog. Saves the selected image, or all images in the selected series, to the user's device without creating a shared link.`,
                }),
                onClick: u,
                type: `button`,
              },
            ]),
      (t[9] = p),
      (t[10] = f),
      (t[11] = u),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] !== h || t[14] !== g || t[15] !== _
    ? ((v = [h, ...g, ..._]),
      (t[13] = h),
      (t[14] = g),
      (t[15] = _),
      (t[16] = v))
    : (v = t[16]);
  let te = v,
    ne;
  return (
    t[17] !== te || t[18] !== i || t[19] !== f
      ? ((ne = (0, q.jsx)(`div`, {
          className: `flex w-full flex-wrap justify-center gap-x-6 gap-y-4`,
          children: te.map((e) => {
            let {
              id: t,
              disabled: n,
              icon: r,
              label: o,
              onClick: s,
              type: c,
            } = e;
            return (0, q.jsx)(
              T,
              {
                extension: t === `download`,
                children: (0, q.jsxs)(m, {
                  "aria-label": o,
                  "aria-busy": (t === `copy` && i) || (t === `download` && f),
                  color: `shareDestination`,
                  disabled: n,
                  size: `shareDestination`,
                  type: c,
                  onClick: s,
                  children: [
                    (0, q.jsx)(`span`, {
                      className: `share-destination-icon flex size-11 items-center justify-center rounded-full`,
                      children:
                        (t === `copy` && i) || (t === `download` && f)
                          ? (0, q.jsx)(a, {
                              as: `span`,
                              className: `size-[17px]`,
                            })
                          : (0, q.jsx)(r, { "aria-hidden": `true` }),
                    }),
                    (0, q.jsx)(`span`, {
                      className: `w-full text-center text-xs whitespace-nowrap text-default select-none`,
                      "aria-live": t === `copy` ? `polite` : void 0,
                      children: o,
                    }),
                  ],
                }),
              },
              t,
            );
          }),
        })),
        (t[17] = te),
        (t[18] = i),
        (t[19] = f),
        (t[20] = ne))
      : (ne = t[20]),
    ne
  );
}
var pt, q;
function mt() {
  return (mt = e(() => {
    ((pt = me()), g(), _(), ge(), u(), Te(), ct(), (q = oe()));
  }))();
}
function ht(e) {
  let t = (0, Dt.c)(12),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ accountId: n, onClose: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = ve(ce) === n,
    o,
    s;
  (t[4] !== a || t[5] !== r
    ? ((o = () => {
        a || r();
      }),
      (s = [a, r]),
      (t[4] = a),
      (t[5] = r),
      (t[6] = o),
      (t[7] = s))
    : ((o = t[6]), (s = t[7])),
    (0, Ot.useEffect)(o, s));
  let c;
  return (
    t[8] !== a || t[9] !== r || t[10] !== i
      ? ((c = a ? (0, Y.jsx)(J, { ...i, onClose: r }) : null),
        (t[8] = a),
        (t[9] = r),
        (t[10] = i),
        (t[11] = c))
      : (c = t[11]),
    c
  );
}
function J(e) {
  let r = (0, Dt.c)(193),
    {
      currentNodeId: i,
      image: a,
      recoveryShareLink: o,
      messageIds: c,
      onClose: l,
      previewTurns: u,
      privacyNotices: d,
      prompt: f,
      receiverShareLink: p,
      response: m,
      serverConversationId: g,
      shareSessionId: _,
      source: v,
      title: re,
      widget: y,
    } = e,
    b = fe(s),
    x = ee(),
    [S, ie] = (0, Ot.useState)(p ?? o ?? null),
    [oe] = (0, Ot.useState)(bt),
    C = _ ?? oe,
    [w, se] = (0, Ot.useState)(`idle`),
    [ce, le] = (0, Ot.useState)(o == null ? null : `copy-failed`),
    [ue, pe] = (0, Ot.useState)(!1),
    me;
  r[0] === g
    ? (me = r[1])
    : ((me = [`chatgpt-conversation-share`, g]), (r[0] = g), (r[1] = me));
  let he = me,
    ge =
      o == null &&
      p == null &&
      f == null &&
      a == null &&
      c == null &&
      y == null,
    _e;
  r[2] !== i || r[3] !== g
    ? ((_e = () => Ue({ conversationId: g, currentNodeId: i })),
      (r[2] = i),
      (r[3] = g),
      (r[4] = _e))
    : (_e = r[4]);
  let ve;
  r[5] !== he || r[6] !== ge || r[7] !== _e
    ? ((ve = {
        enabled: ge,
        queryFn: _e,
        queryKey: he,
        retry: !1,
        staleTime: te.ONE_MINUTE,
      }),
      (r[5] = he),
      (r[6] = ge),
      (r[7] = _e),
      (r[8] = ve))
    : (ve = r[8]);
  let { data: T, error: Se, isLoading: Ce } = ae(ve),
    Te;
  r[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = {
        enabled: !1,
        queryFn: yt,
        queryKey: [`accounts`, `check`],
        staleTime: te.ONE_MINUTE,
      }),
      (r[9] = Te))
    : (Te = r[9]);
  let { data: Ee } = ae(Te),
    E = a != null,
    D = p != null,
    O = (a?.additionalImages?.length ?? 0) > 0,
    Ie;
  r[10] !== a || r[11] !== g || r[12] !== C
    ? ((Ie = Oe(n(g), void 0, a != null && a.previewSrc == null ? C : void 0)),
      (r[10] = a),
      (r[11] = g),
      (r[12] = C),
      (r[13] = Ie))
    : (Ie = r[13]);
  let { src: Le, isLoading: ze } = Pe(
      a != null && (O || a.previewSrc == null) ? (a.item.src ?? ``) : ``,
      Ie,
    ),
    k = a != null && a.previewSrc == null && Le == null,
    A = O ? `image_series` : `single_image`,
    j = c != null || y != null || p?.contentType === `message`,
    Ge = y?.metadata.widgetType === `visualization`,
    M = f != null,
    N = E || j || M,
    P = N || !1,
    F = `conversation`;
  Ge
    ? (F = `widget`)
    : E
      ? (F = O ? `images` : `image`)
      : j
        ? (F = `message`)
        : M && (F = `prompt`);
  let Ye;
  r[14] !== d || r[15] !== m
    ? ((Ye = m == null ? d : Re(m)), (r[14] = d), (r[15] = m), (r[16] = Ye))
    : (Ye = r[16]);
  let Qe = Ye,
    et = E || ((!N || j) && Qe?.hasImageReference === !0),
    tt;
  r[17] === re ? (tt = r[18]) : ((tt = Xe(re)), (r[17] = re), (r[18] = tt));
  let I = tt,
    L = !N && T?.is_public === !0 && T.is_visible === !0,
    R = S?.shareLinkUrl ?? (L ? T.share_url : null),
    z = !N && S == null && L && T.current_node_id !== i,
    st;
  r[19] === Ee
    ? (st = r[20])
    : ((st = Ee?.accounts?.find((e) => e.id === Ee.account_ordering?.[0])),
      (r[19] = Ee),
      (r[20] = st));
  let ct = st,
    B;
  r[21] !== ct || r[22] !== S || r[23] !== T
    ? ((B = `unknown`),
      S == null
        ? T == null
          ? ct != null &&
            (B = ct.structure === `workspace` ? `workspace` : `public`)
          : (B = T.share_url.includes(`/share/e/`) ? `workspace` : `public`)
        : (B = S.isWorkspaceOnly ? `workspace` : `public`),
      (r[21] = ct),
      (r[22] = S),
      (r[23] = T),
      (r[24] = B))
    : (B = r[24]);
  let ut = B === `workspace`,
    V = w === `creating`,
    H = !N && Ce,
    U = ce;
  U == null &&
    Se != null &&
    (U = Se instanceof We ? `blocked` : `create-failed`);
  let W,
    G = X.description,
    K = X.publicLinkAudience;
  if (Ge) {
    let e;
    (r[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.widgetTitle })), (r[25] = e))
      : (e = r[25]),
      (W = e));
  } else if (E) {
    let e;
    (r[26] !== I || r[27] !== O
      ? ((e =
          I == null
            ? (0, Y.jsx)(h, { ...(O ? X.imagesTitle : X.imageTitle) })
            : (0, Y.jsx)(Y.Fragment, { children: I })),
        (r[26] = I),
        (r[27] = O),
        (r[28] = e))
      : (e = r[28]),
      (W = e));
  } else if (j) {
    let e;
    (r[29] === I
      ? (e = r[30])
      : ((e =
          I == null
            ? (0, Y.jsx)(h, { ...X.messageTitle })
            : (0, Y.jsx)(Y.Fragment, { children: I })),
        (r[29] = I),
        (r[30] = e)),
      (W = e));
  } else if (M) {
    let e;
    (r[31] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.promptTitle })), (r[31] = e))
      : (e = r[31]),
      (W = e));
  } else {
    if (P) {
      let e;
      (r[32] === I
        ? (e = r[33])
        : ((e = I == null ? void 0 : (0, Y.jsx)(Y.Fragment, { children: I })),
          (r[32] = I),
          (r[33] = e)),
        (W = e));
    }
    ut
      ? (G = d?.isProjectConversation
          ? X.workspaceProjectDescription
          : X.workspaceDescription)
      : T?.is_anonymous === !1
        ? (G = X.attributedDescription)
        : d?.isProjectConversation && (G = X.projectDescription);
  }
  ut && (K = et ? X.workspaceImageRightsAudience : X.workspaceLinkAudience);
  let dt = w === `copied` ? X.copied : X.copyLink;
  z ? (dt = X.updateLink) : R == null && w !== `copied` && (dt = X.createLink);
  let pt;
  r[34] !== x || r[35] !== w
    ? ((pt =
        w === `copied`
          ? x.formatMessage(X.copied)
          : x.formatMessage(X.copyLink)),
      (r[34] = x),
      (r[35] = w),
      (r[36] = pt))
    : (pt = r[36]);
  let q = pt,
    mt;
  r[37] !== x || r[38] !== b
    ? ((mt = function (e, t) {
        let n = e instanceof We ? `blocked` : t;
        n !== `blocked` &&
          de.warning(`chatgpt_conversation_share_failed`, {
            safe: { stage: n },
            sensitive: { error: e },
          });
        let r;
        bb326: switch (n) {
          case `blocked`:
            r = x.formatMessage(X.shareBlocked);
            break bb326;
          case `copy-failed`:
            r = x.formatMessage(X.shareCopyFailed);
            break bb326;
          case `create-failed`:
            r = x.formatMessage(X.shareCreateFailed);
        }
        return (
          le(n),
          se(`idle`),
          b.get(ne).danger(r, {
            errorAnalytics: {
              toastId: {
                "copy-failed": `failed_to_copy_share_link`,
                "create-failed": `failed_to_generate_share_link`,
                blocked: `chatgptConversationShareDialog.shareBlocked`,
              }[n],
            },
          }),
          n
        );
      }),
      (r[37] = x),
      (r[38] = b),
      (r[39] = mt))
    : (mt = r[39]);
  let ht = mt,
    J,
    Z,
    Q;
  r[40] !== E ||
  r[41] !== j ||
  r[42] !== M ||
  r[43] !== D ||
  r[44] !== p ||
  r[45] !== v ||
  r[46] !== y
    ? ((J = D
        ? ke.CHATGPT_SHARE_FLOW_ACTOR_RECEIVER
        : ke.CHATGPT_SHARE_FLOW_ACTOR_SHARER),
      (Q = D
        ? ye.CHATGPT_SHARE_FLOW_SOURCE_RECEIVER_HEADER
        : (v ?? ye.CHATGPT_SHARE_FLOW_SOURCE_CONVERSATION_MENU)),
      p == null
        ? y == null
          ? E
            ? ((Z = be.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_IMAGE_SHARE),
              (Q =
                v ?? ye.CHATGPT_SHARE_FLOW_SOURCE_IMAGE_PREVIEW_INLINE_ACTION))
            : j
              ? ((Z = be.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_MESSAGE_SLICE),
                (Q = ye.CHATGPT_SHARE_FLOW_SOURCE_MESSAGE_INLINE_ACTION))
              : M &&
                ((Z = be.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_PROMPT),
                (Q = v ?? ye.CHATGPT_SHARE_FLOW_SOURCE_MESSAGE_INLINE_ACTION))
          : ((Z = be.CHATGPT_SHARE_FLOW_ATTACHMENT_TYPE_WIDGET),
            (Q = ye.CHATGPT_SHARE_FLOW_SOURCE_WIDGET_INLINE_ACTION))
        : (Z = p.attachmentType),
      (r[40] = E),
      (r[41] = j),
      (r[42] = M),
      (r[43] = D),
      (r[44] = p),
      (r[45] = v),
      (r[46] = y),
      (r[47] = J),
      (r[48] = Z),
      (r[49] = Q))
    : ((J = r[47]), (Z = r[48]), (Q = r[49]));
  let $ =
      p?.contentType === `message` || N
        ? Ae.CHATGPT_SHARE_FLOW_CONTENT_TYPE_POST_SLICE
        : Ae.CHATGPT_SHARE_FLOW_CONTENT_TYPE_SHARED_CONVERSATION,
    kt;
  r[50] !== S ||
  r[51] !== i ||
  r[52] !== L ||
  r[53] !== T ||
  r[54] !== a ||
  r[55] !== E ||
  r[56] !== N ||
  r[57] !== M ||
  r[58] !== z ||
  r[59] !== c ||
  r[60] !== f ||
  r[61] !== b ||
  r[62] !== g ||
  r[63] !== he ||
  r[64] !== re ||
  r[65] !== y
    ? ((kt = async function () {
        let e =
          S ??
          (L
            ? {
                currentNodeId: T.current_node_id,
                shareLinkId: T.share_id,
                shareLinkUrl: T.share_url,
              }
            : null);
        if (e != null && !z) return e;
        let n;
        return (
          (n = E
            ? await b.queryClient.fetchQuery({
                queryFn: async () => {
                  let e = await Ve({
                    additionalImages: a.additionalImages,
                    conversationId: g,
                    image: a.item,
                  });
                  return (a.isDirectLightboxShare && t(b, nt, {}), e);
                },
                queryKey: [
                  `chatgpt-image-share`,
                  g,
                  a.item.id,
                  a.item.src,
                  a.additionalImages?.map(vt),
                ],
                staleTime: 1 / 0,
              })
            : y == null
              ? c == null
                ? M
                  ? await b.queryClient.fetchQuery({
                      queryFn: () =>
                        Ke({ conversationId: g, messageId: f.messageId }),
                      queryKey: [`chatgpt-prompt-share`, g, f.messageId],
                      staleTime: 1 / 0,
                    })
                  : await Fe({
                      conversationId: g,
                      currentNodeId: i,
                      existingShareLink: T,
                      title: re,
                    })
                : await b.queryClient.fetchQuery({
                    queryFn: () =>
                      Ne({
                        conversationId: g,
                        currentNodeId: i,
                        messageIds: c,
                      }),
                    queryKey: [`chatgpt-message-share`, g, i],
                    staleTime: 1 / 0,
                  })
              : await qe(y.attachment)),
          ie(n),
          T != null &&
            !N &&
            b.queryClient.setQueryData(he, {
              ...T,
              current_node_id: i,
              is_public: !0,
              is_visible: !0,
            }),
          n
        );
      }),
      (r[50] = S),
      (r[51] = i),
      (r[52] = L),
      (r[53] = T),
      (r[54] = a),
      (r[55] = E),
      (r[56] = N),
      (r[57] = M),
      (r[58] = z),
      (r[59] = c),
      (r[60] = f),
      (r[61] = b),
      (r[62] = g),
      (r[63] = he),
      (r[64] = re),
      (r[65] = y),
      (r[66] = kt))
    : (kt = r[66]);
  let At = kt,
    jt;
  r[67] !== J ||
  r[68] !== Z ||
  r[69] !== $ ||
  r[70] !== S ||
  r[71] !== At ||
  r[72] !== L ||
  r[73] !== T ||
  r[74] !== k ||
  r[75] !== D ||
  r[76] !== z ||
  r[77] !== V ||
  r[78] !== l ||
  r[79] !== ht ||
  r[80] !== b ||
  r[81] !== g ||
  r[82] !== R ||
  r[83] !== C ||
  r[84] !== Q ||
  r[85] !== P ||
  r[86] !== y?.metadata
    ? ((jt = async function () {
        if (V || k) return;
        let e = je(b, {
          actor: J,
          attachmentType: Z,
          widgetMetadata: y?.metadata,
          contentType: $,
          conversationId: D ? void 0 : g,
          shareId: S?.shareLinkId ?? (L ? T.share_id : void 0),
          shareSessionId: C,
          source: Q,
          usedExistingLink: R != null && !z,
        });
        (le(null), se(`creating`));
        let t = R == null || z ? `create-failed` : `copy-failed`,
          n = S;
        try {
          let r = await At();
          ((n = r), (t = `copy-failed`));
          let i = r.shareLinkUrl,
            a;
          if (((a = await Be(i)), !a)) {
            (e({ result: `copy-failed`, shareId: r.shareLinkId }),
              ht(
                Error(`Failed to copy ChatGPT conversation share link`),
                `copy-failed`,
              ));
            return;
          }
          (e({ result: `link-copied`, shareId: r.shareLinkId }),
            se(`copied`),
            P || ($e(b), l()));
        } catch (r) {
          let i = r,
            a = ht(i, t);
          e(
            a === `create-failed`
              ? { result: a, error: i }
              : { result: a, shareId: n?.shareLinkId },
          );
        }
      }),
      (r[67] = J),
      (r[68] = Z),
      (r[69] = $),
      (r[70] = S),
      (r[71] = At),
      (r[72] = L),
      (r[73] = T),
      (r[74] = k),
      (r[75] = D),
      (r[76] = z),
      (r[77] = V),
      (r[78] = l),
      (r[79] = ht),
      (r[80] = b),
      (r[81] = g),
      (r[82] = R),
      (r[83] = C),
      (r[84] = Q),
      (r[85] = P),
      (r[86] = y?.metadata),
      (r[87] = jt))
    : (jt = r[87]);
  let Mt = jt,
    Nt;
  r[88] !== J ||
  r[89] !== Z ||
  r[90] !== $ ||
  r[91] !== S ||
  r[92] !== I ||
  r[93] !== At ||
  r[94] !== L ||
  r[95] !== T ||
  r[96] !== A ||
  r[97] !== E ||
  r[98] !== k ||
  r[99] !== M ||
  r[100] !== D ||
  r[101] !== z ||
  r[102] !== V ||
  r[103] !== ht ||
  r[104] !== b ||
  r[105] !== B ||
  r[106] !== w ||
  r[107] !== C ||
  r[108] !== Q ||
  r[109] !== y?.metadata
    ? ((Nt = async function (e, t) {
        if (V || k || B !== `public`) return;
        (t.preventDefault(),
          !D && !M && De(b, e, E ? A : void 0),
          we(b, {
            actor: J,
            attachmentType: Z,
            widgetMetadata: y?.metadata,
            contentType: $,
            destination: Et(e),
            shareId: S?.shareLinkId ?? (L && !z ? T.share_id : void 0),
            shareSessionId: C,
            source: Q,
          }),
          le(null));
        let n = w;
        se(`creating`);
        let r;
        try {
          r = await At();
        } catch (e) {
          let t = e;
          (t instanceof We ||
            Me(b, {
              actor: J,
              attachmentType: Z,
              widgetMetadata: y?.metadata,
              contentType: $,
              shareSessionId: C,
              source: Q,
            }),
            ht(t, `create-failed`));
          return;
        }
        if (r.isWorkspaceOnly === !0) {
          se(n);
          return;
        }
        let i = Tt(e, r.shareLinkUrl, I);
        (Je({
          event: t,
          href: i,
          initiator: `open_in_browser_bridge`,
          openTarget: `external-browser`,
        }),
          se(n));
      }),
      (r[88] = J),
      (r[89] = Z),
      (r[90] = $),
      (r[91] = S),
      (r[92] = I),
      (r[93] = At),
      (r[94] = L),
      (r[95] = T),
      (r[96] = A),
      (r[97] = E),
      (r[98] = k),
      (r[99] = M),
      (r[100] = D),
      (r[101] = z),
      (r[102] = V),
      (r[103] = ht),
      (r[104] = b),
      (r[105] = B),
      (r[106] = w),
      (r[107] = C),
      (r[108] = Q),
      (r[109] = y?.metadata),
      (r[110] = Nt))
    : (Nt = r[110]);
  let Pt = Nt,
    Ft;
  r[111] !== Z ||
  r[112] !== $ ||
  r[113] !== a ||
  r[114] !== A ||
  r[115] !== x ||
  r[116] !== ue ||
  r[117] !== k ||
  r[118] !== b ||
  r[119] !== g ||
  r[120] !== C ||
  r[121] !== Q
    ? ((Ft = async function () {
        if (a == null || ue || k) return;
        De(b, `download`, A);
        let e = [a.item, ...(a.additionalImages ?? [])].filter(_t);
        e.length !== 0 &&
          (pe(!0),
          t(b, xe, {
            action: Ze.CHATGPT_SHARE_FLOW_ACTION_DOWNLOAD_SELECTED,
            actor: ke.CHATGPT_SHARE_FLOW_ACTOR_SHARER,
            attachmentType: Z,
            contentType: $,
            conversationId: g,
            shareSessionId: C,
            sheetType: He.CHATGPT_SHARE_FLOW_SHEET_TYPE_CUSTOM,
            source: Q,
          }),
          await lt(b, {
            images: e,
            intl: x,
            serverConversationId: n(g),
            logIndividualDownloads: !1,
          })
            .then((e) => {
              e === `downloaded` && ot(b, g, a.item);
            })
            .finally(() => {
              pe(!1);
            }));
      }),
      (r[111] = Z),
      (r[112] = $),
      (r[113] = a),
      (r[114] = A),
      (r[115] = x),
      (r[116] = ue),
      (r[117] = k),
      (r[118] = b),
      (r[119] = g),
      (r[120] = C),
      (r[121] = Q),
      (r[122] = Ft))
    : (Ft = r[122]);
  let It = Ft,
    Lt;
  if (O) {
    let e = 1 + (a?.additionalImages?.length ?? 0),
      t;
    (r[123] === e
      ? (t = r[124])
      : ((t = (0, Y.jsx)(h, {
          id: `chatgptConversations.shareDialog.imageSeriesCount`,
          defaultMessage: `Sharing {imageCount} images together`,
          description: `Subtitle beneath the generated-image share modal title after choosing to share a series. imageCount is the number of images included in the link, always greater than one. This informs the user that all listed images are shared together.`,
          values: { imageCount: e },
        })),
        (r[123] = e),
        (r[124] = t)),
      (Lt = t));
  } else if (!P) {
    let e;
    (r[125] === G
      ? (e = r[126])
      : ((e = (0, Y.jsx)(h, { ...G })), (r[125] = G), (r[126] = e)),
      (Lt = e));
  }
  let Rt;
  r[127] !== K || r[128] !== P
    ? ((Rt = P ? void 0 : (0, Y.jsx)(h, { ...K })),
      (r[127] = K),
      (r[128] = P),
      (r[129] = Rt))
    : (Rt = r[129]);
  let zt;
  r[130] === dt
    ? (zt = r[131])
    : ((zt = (0, Y.jsx)(h, { ...dt })), (r[130] = dt), (r[131] = zt));
  let Bt = H || k || U === `blocked`,
    Vt = V || H,
    Ht = !P && V,
    Ut = P ? gt : void 0,
    Wt = P ? `share` : void 0,
    Gt;
  r[132] !== U ||
  r[133] !== It ||
  r[134] !== Pt ||
  r[135] !== a ||
  r[136] !== A ||
  r[137] !== ue ||
  r[138] !== H ||
  r[139] !== E ||
  r[140] !== k ||
  r[141] !== M ||
  r[142] !== D ||
  r[143] !== V ||
  r[144] !== q ||
  r[145] !== b ||
  r[146] !== B ||
  r[147] !== P
    ? ((Gt = P
        ? (0, Y.jsx)(ft, {
            copyLabel: q,
            copyDisabled: H || V || k || U === `blocked`,
            isBusy: V || H,
            isDownloading: ue,
            socialDestinationsDisabled:
              H || V || k || B !== `public` || U === `blocked`,
            showSocialDestinations: B === `public`,
            onDownload:
              a == null || k
                ? void 0
                : () => {
                    It();
                  },
            onCopy: () => {
              !D && !M && De(b, `copy`, E ? A : void 0);
            },
            onSocialShare: (e, t) => {
              Pt(e, t);
            },
          })
        : void 0),
      (r[132] = U),
      (r[133] = It),
      (r[134] = Pt),
      (r[135] = a),
      (r[136] = A),
      (r[137] = ue),
      (r[138] = H),
      (r[139] = E),
      (r[140] = k),
      (r[141] = M),
      (r[142] = D),
      (r[143] = V),
      (r[144] = q),
      (r[145] = b),
      (r[146] = B),
      (r[147] = P),
      (r[148] = Gt))
    : (Gt = r[148]);
  let Kt;
  r[149] !== a ||
  r[150] !== x ||
  r[151] !== ze ||
  r[152] !== O ||
  r[153] !== Ge ||
  r[154] !== u ||
  r[155] !== f ||
  r[156] !== Le ||
  r[157] !== m ||
  r[158] !== g ||
  r[159] !== y
    ? ((Kt =
        a == null
          ? (0, Y.jsxs)(Y.Fragment, {
              children: [
                y != null &&
                  Ge &&
                  (0, Y.jsx)(it, {
                    ariaLabel: x.formatMessage({
                      id: `shareDialog.widget.previewLabel`,
                      defaultMessage: `Preview of the shared widget`,
                      description: `Accessible description of the non-interactive selected-widget preview in a ChatGPT widget sharing dialog.`,
                    }),
                    variant: `response`,
                    children: y.preview,
                  }),
                y != null &&
                  !Ge &&
                  (0, Y.jsx)(it, { variant: `response`, children: y.preview }),
                y == null &&
                  (0, Y.jsx)(at, {
                    prompt: f,
                    response: m,
                    serverConversationId: g,
                    turns: u,
                  }),
              ],
            })
          : (0, Y.jsx)(it, {
              ariaLabel: O ? x.formatMessage(X.imagesPreview) : a.alt,
              variant: `image`,
              children:
                O || a.previewSrc == null
                  ? (0, Y.jsx)(St, { src: Le, isLoading: ze })
                  : (0, Y.jsx)(`img`, {
                      alt: a.alt,
                      className: `block size-full object-contain`,
                      referrerPolicy: `no-referrer`,
                      src: a.previewSrc,
                    }),
            })),
      (r[149] = a),
      (r[150] = x),
      (r[151] = ze),
      (r[152] = O),
      (r[153] = Ge),
      (r[154] = u),
      (r[155] = f),
      (r[156] = Le),
      (r[157] = m),
      (r[158] = g),
      (r[159] = y),
      (r[160] = Kt))
    : (Kt = r[160]);
  let qt;
  r[161] !== F || r[162] !== B || r[163] !== et || r[164] !== P
    ? ((qt = P
        ? (0, Y.jsx)(xt, {
            audience: B,
            contentType: F,
            showImageRightsNotice: et,
          })
        : void 0),
      (r[161] = F),
      (r[162] = B),
      (r[163] = et),
      (r[164] = P),
      (r[165] = qt))
    : (qt = r[165]);
  let Jt;
  r[166] !== U || r[167] !== R
    ? ((Jt =
        U == null
          ? void 0
          : {
              content: (0, Y.jsx)(wt, { error: U }),
              copyUrl: U === `copy-failed` ? R : void 0,
              preventsSharing: U === `blocked`,
            }),
      (r[166] = U),
      (r[167] = R),
      (r[168] = Jt))
    : (Jt = r[168]);
  let Yt = et && !ut && !E,
    Xt = !N || j,
    Zt;
  r[169] !== Qe || r[170] !== Yt || r[171] !== Xt
    ? ((Zt = (0, Y.jsx)(Ct, {
        showImageRightsNotice: Yt,
        showContentNotices: Xt,
        privacyNotices: Qe,
      })),
      (r[169] = Qe),
      (r[170] = Yt),
      (r[171] = Xt),
      (r[172] = Zt))
    : (Zt = r[172]);
  let Qt;
  r[173] === Mt
    ? (Qt = r[174])
    : ((Qt = () => {
        Mt();
      }),
      (r[173] = Mt),
      (r[174] = Qt));
  let $t;
  return (
    r[175] !== W ||
    r[176] !== I ||
    r[177] !== l ||
    r[178] !== Lt ||
    r[179] !== Rt ||
    r[180] !== zt ||
    r[181] !== Bt ||
    r[182] !== Vt ||
    r[183] !== Ht ||
    r[184] !== Ut ||
    r[185] !== Wt ||
    r[186] !== Gt ||
    r[187] !== Kt ||
    r[188] !== qt ||
    r[189] !== Jt ||
    r[190] !== Zt ||
    r[191] !== Qt
      ? (($t = (0, Y.jsx)(rt, {
          threadTitle: I,
          title: W,
          subtitle: Lt,
          audience: Rt,
          actionLabel: zt,
          actionDisabled: Bt,
          isBusy: Vt,
          isDismissalDisabled: Ht,
          onOpenAutoFocus: Ut,
          size: Wt,
          footer: Gt,
          preview: Kt,
          info: qt,
          error: Jt,
          notices: Zt,
          onClose: l,
          onSubmit: Qt,
        })),
        (r[175] = W),
        (r[176] = I),
        (r[177] = l),
        (r[178] = Lt),
        (r[179] = Rt),
        (r[180] = zt),
        (r[181] = Bt),
        (r[182] = Vt),
        (r[183] = Ht),
        (r[184] = Ut),
        (r[185] = Wt),
        (r[186] = Gt),
        (r[187] = Kt),
        (r[188] = qt),
        (r[189] = Jt),
        (r[190] = Zt),
        (r[191] = Qt),
        (r[192] = $t))
      : ($t = r[192]),
    $t
  );
}
function gt(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
}
function _t(e) {
  return e.src != null && e.status === `completed` && !e.isPreview;
}
function vt(e) {
  return [e.id, e.src];
}
function yt() {
  return b.safeGet(`/wham/accounts/check`);
}
function bt() {
  return crypto.randomUUID();
}
function xt(e) {
  let t = (0, Dt.c)(41),
    { audience: n, contentType: r, showImageRightsNotice: i } = e,
    a = n === `workspace` ? p : o,
    s,
    c;
  if (n === `workspace`) {
    let e;
    if (
      (t[0] !== r || t[1] !== i
        ? ((e = (0, Y.jsxs)(Y.Fragment, {
            children: [
              null,
              (0, Y.jsx)(Y.Fragment, {
                children: i
                  ? (0, Y.jsx)(h, {
                      ...X.workspaceImageRightsAudience,
                      values: { contentType: r },
                    })
                  : (0, Y.jsx)(h, { ...X.workspaceLinksVisible }),
              }),
            ],
          })),
          (t[0] = r),
          (t[1] = i),
          (t[2] = e))
        : (e = t[2]),
      (c = e),
      r === `widget`)
    ) {
      let e;
      (t[3] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToWidget })), (t[3] = e))
        : (e = t[3]),
        (s = e));
    } else if (r === `images`) {
      let e;
      (t[4] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToImages })), (t[4] = e))
        : (e = t[4]),
        (s = e));
    } else if (r === `image`) {
      let e;
      (t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToImage })), (t[5] = e))
        : (e = t[5]),
        (s = e));
    } else if (r === `message`) {
      let e;
      (t[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToMessage })), (t[6] = e))
        : (e = t[6]),
        (s = e));
    } else if (r === `prompt`) {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToPrompt })), (t[7] = e))
        : (e = t[7]),
        (s = e));
    } else {
      let e;
      (t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToConversation })), (t[8] = e))
        : (e = t[8]),
        (s = e));
    }
  } else if (n === `unknown`) {
    if (r === `images`) {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, {
            id: `chatgptConversations.shareDialog.imagesRightsDisclaimer`,
            defaultMessage: `Confirm you have the rights to share these images.`,
            description: `Legal-permission reminder below the heading when sharing a generated-image series before the link audience is known. Asks the user to confirm permission to share every selected image. Shown as a standalone notice.`,
          })),
          (t[9] = e))
        : (e = t[9]),
        (c = e));
    } else if (r === `image`) {
      let e;
      (t[10] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.imageLicenseDisclaimer })), (t[10] = e))
        : (e = t[10]),
        (c = e));
    }
    if (r === `widget`) {
      let e;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToWidget })), (t[11] = e))
        : (e = t[11]),
        (s = e));
    } else if (r === `images`) {
      let e;
      (t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToImages })), (t[12] = e))
        : (e = t[12]),
        (s = e));
    } else if (r === `image`) {
      let e;
      (t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToImage })), (t[13] = e))
        : (e = t[13]),
        (s = e));
    } else if (r === `message`) {
      let e;
      (t[14] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToMessage })), (t[14] = e))
        : (e = t[14]),
        (s = e));
    } else if (r === `prompt`) {
      let e;
      (t[15] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToPrompt })), (t[15] = e))
        : (e = t[15]),
        (s = e));
    } else {
      let e;
      (t[16] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Y.jsx)(h, { ...X.shareLinkToConversation })), (t[16] = e))
        : (e = t[16]),
        (s = e));
    }
  } else if (r === `widget`) {
    let e;
    (t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.sharePublicLinkToWidget })), (t[17] = e))
      : (e = t[17]),
      (s = e));
    let n;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Y.jsxs)(Y.Fragment, {
          children: [
            null,
            (0, Y.jsx)(Y.Fragment, {
              children: (0, Y.jsx)(h, { ...X.widgetPublicLinkAudience }),
            }),
          ],
        })),
        (t[18] = n))
      : (n = t[18]),
      (c = n));
  } else if (r === `images`) {
    let e;
    (t[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.sharePublicLinkToImages })), (t[19] = e))
      : (e = t[19]),
      (s = e));
    let n;
    (t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Y.jsxs)(Y.Fragment, {
          children: [
            null,
            (0, Y.jsx)(Y.Fragment, {
              children: (0, Y.jsx)(h, { ...X.imagesPublicLinkAudience }),
            }),
          ],
        })),
        (t[20] = n))
      : (n = t[20]),
      (c = n));
  } else if (r === `image`) {
    let e;
    (t[21] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.sharePublicLinkToImage })), (t[21] = e))
      : (e = t[21]),
      (s = e));
    let n;
    (t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Y.jsxs)(Y.Fragment, {
          children: [
            null,
            (0, Y.jsx)(Y.Fragment, {
              children: (0, Y.jsx)(h, { ...X.imagePublicLinkAudience }),
            }),
          ],
        })),
        (t[22] = n))
      : (n = t[22]),
      (c = n));
  } else if (r === `message`) {
    let e;
    (t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.sharePublicLinkToMessage })), (t[23] = e))
      : (e = t[23]),
      (s = e));
    let n;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Y.jsxs)(Y.Fragment, {
          children: [
            null,
            (0, Y.jsx)(Y.Fragment, {
              children: (0, Y.jsx)(h, { ...X.messagePublicLinkAudience }),
            }),
          ],
        })),
        (t[24] = n))
      : (n = t[24]),
      (c = n));
  } else if (r === `prompt`) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, {
          id: `chatgptConversations.shareDialog.prompt.info.title.public`,
          defaultMessage: `Share a public link to this prompt`,
          description: `Heading below the prompt preview in the ChatGPT sharing dialog for a personal account. It introduces the public link and social sharing actions for the selected user prompt.`,
        })),
        (t[25] = e))
      : (e = t[25]),
      (s = e));
    let n;
    (t[26] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Y.jsxs)(Y.Fragment, {
          children: [
            null,
            (0, Y.jsx)(Y.Fragment, {
              children: (0, Y.jsx)(h, {
                id: `chatgptConversations.shareDialog.prompt.info.description.public`,
                defaultMessage: `Anyone with this link can access this prompt`,
                description: `Audience explanation below the public-link heading in the ChatGPT prompt sharing dialog in the desktop app and extension. It tells the person sharing that anyone with the link can access the selected user prompt.`,
              }),
            }),
          ],
        })),
        (t[26] = n))
      : (n = t[26]),
      (c = n));
  } else {
    let e;
    (t[27] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Y.jsx)(h, { ...X.sharePublicLinkToConversation })),
        (t[27] = e))
      : (e = t[27]),
      (s = e));
    let n;
    (t[28] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Y.jsx)(V, { includeConversationAudience: !0 })), (t[28] = n))
      : (n = t[28]),
      (c = n));
  }
  let l;
  t[29] !== a || t[30] !== n
    ? ((l =
        n === `unknown`
          ? null
          : (0, Y.jsx)(a, {
              className: n === `public` ? `relative -start-px` : void 0,
              "aria-hidden": `true`,
            })),
      (t[29] = a),
      (t[30] = n),
      (t[31] = l))
    : (l = t[31]);
  let u;
  t[32] !== l || t[33] !== s
    ? ((u = (0, Y.jsxs)(`div`, {
        className: `flex items-center gap-1 text-xs leading-4 font-bold text-default`,
        children: [l, s],
      })),
      (t[32] = l),
      (t[33] = s),
      (t[34] = u))
    : (u = t[34]);
  let d;
  t[35] === c
    ? (d = t[36])
    : ((d =
        c == null
          ? null
          : (0, Y.jsx)(`div`, {
              className: `mt-1.5 text-xs leading-4 text-codex-description browser:text-secondary`,
              children: c,
            })),
      (t[35] = c),
      (t[36] = d));
  let m;
  return (
    t[37] !== u || t[38] !== d || t[39] !== null
      ? ((m = (0, Y.jsx)(f, {
          spacing: `large`,
          children: (0, Y.jsxs)(`div`, {
            className: `w-full text-start select-none`,
            children: [u, d, null],
          }),
        })),
        (t[37] = u),
        (t[38] = d),
        (t[39] = null),
        (t[40] = m))
      : (m = t[40]),
    m
  );
}
function St(e) {
  let t = (0, Dt.c)(4),
    { src: n, isLoading: r } = e;
  if (n != null) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e = (0, Y.jsx)(`img`, {
            alt: ``,
            className: `block size-full object-contain`,
            referrerPolicy: `no-referrer`,
            src: n,
          })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let i;
  return (
    t[2] === r
      ? (i = t[3])
      : ((i = (0, Y.jsx)(`div`, {
          className: `flex h-full items-center justify-center gap-2 text-sm text-secondary`,
          children: r
            ? (0, Y.jsx)(a, { className: `icon-sm` })
            : (0, Y.jsx)(h, { ...X.imageUnavailable }),
        })),
        (t[2] = r),
        (t[3] = i)),
    i
  );
}
function Ct(e) {
  let t = (0, Dt.c)(16),
    { showImageRightsNotice: n, showContentNotices: r, privacyNotices: i } = e,
    a;
  t[0] !== i?.hasUnsupportedCodeInterpreterContent || t[1] !== r
    ? ((a =
        r && i?.hasUnsupportedCodeInterpreterContent
          ? (0, Y.jsx)(f, {
              children: (0, Y.jsx)(F, {
                content: (0, Y.jsx)(h, { ...X.filesNotShared }),
                variant: `privacyNotice`,
              }),
            })
          : null),
      (t[0] = i?.hasUnsupportedCodeInterpreterContent),
      (t[1] = r),
      (t[2] = a))
    : (a = t[2]);
  let o;
  t[3] !== i?.hasPersonalizedSources || t[4] !== r
    ? ((o =
        r && i?.hasPersonalizedSources
          ? (0, Y.jsx)(f, {
              children: (0, Y.jsx)(F, {
                content: (0, Y.jsx)(h, { ...X.personalizedSourcesPrivate }),
                variant: `privacyNotice`,
              }),
            })
          : null),
      (t[3] = i?.hasPersonalizedSources),
      (t[4] = r),
      (t[5] = o))
    : (o = t[5]);
  let s;
  t[6] !== i?.hasScreenshotReference || t[7] !== r
    ? ((s =
        r && i?.hasScreenshotReference
          ? (0, Y.jsx)(f, {
              children: (0, Y.jsx)(F, {
                content: (0, Y.jsx)(h, { ...X.screenshotDisclaimer }),
                variant: `privacyNotice`,
              }),
            })
          : null),
      (t[6] = i?.hasScreenshotReference),
      (t[7] = r),
      (t[8] = s))
    : (s = t[8]);
  let c;
  t[9] === n
    ? (c = t[10])
    : ((c = n
        ? (0, Y.jsx)(f, {
            children: (0, Y.jsx)(`p`, {
              className: `text-sm text-secondary select-none`,
              children: (0, Y.jsx)(h, { ...X.imageLicenseDisclaimer }),
            }),
          })
        : null),
      (t[9] = n),
      (t[10] = c));
  let l;
  return (
    t[11] !== a || t[12] !== o || t[13] !== s || t[14] !== c
      ? ((l = (0, Y.jsxs)(Y.Fragment, { children: [a, o, s, c] })),
        (t[11] = a),
        (t[12] = o),
        (t[13] = s),
        (t[14] = c),
        (t[15] = l))
      : (l = t[15]),
    l
  );
}
function wt(e) {
  let t = (0, Dt.c)(3),
    { error: n } = e;
  switch (n) {
    case `blocked`: {
      let e;
      return (
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(h, { ...X.shareBlocked })), (t[0] = e))
          : (e = t[0]),
        e
      );
    }
    case `copy-failed`: {
      let e;
      return (
        t[1] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(h, { ...X.shareCopyFailed })), (t[1] = e))
          : (e = t[1]),
        e
      );
    }
    case `create-failed`: {
      let e;
      return (
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((e = (0, Y.jsx)(h, { ...X.shareCreateFailed })), (t[2] = e))
          : (e = t[2]),
        e
      );
    }
  }
}
function Tt(e, t, n) {
  let r = encodeURIComponent(t),
    i = encodeURIComponent(n ?? ``);
  switch (e) {
    case `linkedin`:
      return `https://www.linkedin.com/shareArticle?url=${r}&text=${i}`;
    case `reddit`:
      return `https://www.reddit.com/submit?url=${r}&title=${i}`;
    case `x`:
      return `https://twitter.com/intent/tweet?url=${r}&text=${i}`;
  }
}
function Et(e) {
  switch (e) {
    case `linkedin`:
      return Se.CHATGPT_SHARE_FLOW_DESTINATION_LINKEDIN;
    case `reddit`:
      return Se.CHATGPT_SHARE_FLOW_DESTINATION_REDDIT;
    case `x`:
      return Se.CHATGPT_SHARE_FLOW_DESTINATION_TWITTER;
  }
}
var Dt, Ot, Y, X;
function Z() {
  return (Z = e(() => {
    ((Dt = me()),
      tt(),
      A(),
      he(),
      C(),
      (Ot = S()),
      g(),
      pe(),
      M(),
      re(),
      Le(),
      ge(),
      u(),
      v(),
      y(),
      d(),
      et(),
      O(),
      I(),
      L(),
      Ge(),
      x(),
      c(),
      ie(),
      E(),
      k(),
      R(),
      Qe(),
      Ee(),
      l(),
      ut(),
      z(),
      dt(),
      mt(),
      (Y = oe()),
      (X = r({
        widgetTitle: {
          id: `chatgptConversations.widgetShare.title`,
          defaultMessage: `Share this widget`,
          description: `Heading of the dialog opened by Share on a generated Recharts widget. The dialog previews the selected widget and offers actions to share its link.`,
        },
        sharePublicLinkToWidget: {
          id: `chatgptConversations.widgetShare.publicTitle`,
          defaultMessage: `Share a public link to this widget`,
          description: `Public audience disclosure above the sharing actions for a generated Recharts widget. Shown for personal accounts; workspace-only sharing has a separate disclosure.`,
        },
        shareLinkToWidget: {
          id: `chatgptConversations.widgetShare.linkTitle`,
          defaultMessage: `Share a link to this widget`,
          description: `Title in the Recharts widget sharing disclosure when the link is workspace-only or its audience is not yet known. Does not describe the link as public.`,
        },
        widgetPublicLinkAudience: {
          id: `chatgptConversations.widgetShare.publicAudience`,
          defaultMessage: `Anyone with this link can access this widget`,
          description: `Explanation below the public-link disclosure in the Recharts widget sharing dialog. Tells the sender who can view the shared widget.`,
        },
        attributedDescription: {
          id: `chatgptConversations.shareDialog.attributedDescription`,
          defaultMessage: `Your name is visible with this shared chat`,
          description: `Description in the ChatGPT conversation share dialog when an existing shared link includes the author's name instead of being anonymous`,
        },
        copyLink: {
          id: `chatgptConversations.shareDialog.copyLink`,
          defaultMessage: `Copy link`,
          description: `Button label for copying an existing ChatGPT conversation share link`,
        },
        copied: {
          id: `chatgptConversations.shareDialog.destination.copy.copied`,
          defaultMessage: `Copied`,
          description: `Short confirmation label below the copy-link destination in a ChatGPT post sharing dialog after a public conversation, response, or generated-image URL was copied successfully. The other destinations are X, LinkedIn, and Reddit.`,
        },
        createLink: {
          id: `chatgptConversations.shareDialog.createLink`,
          defaultMessage: `Create link`,
          description: `Button label for creating and copying a ChatGPT conversation share link`,
        },
        description: {
          id: `chatgptConversations.shareDialog.description`,
          defaultMessage: `Your name and any messages you add after sharing stay private`,
          description: `Description in the ChatGPT conversation share dialog explaining what stays private`,
        },
        imageLicenseDisclaimer: {
          id: `chatgptConversations.shareDialog.imageLicenseDisclaimer`,
          defaultMessage: `Confirm you have the rights to share this image.`,
          description: `Legal-permission reminder in the ChatGPT conversation or generated-image share dialog. Asks the user to confirm they have the rights to share the image. Shown as a standalone notice with no placeholders.`,
        },
        imageTitle: {
          id: `chatgptConversations.shareDialog.imageTitle`,
          defaultMessage: `Share image`,
          description: `Title of the ChatGPT share dialog when sharing one generated image without the surrounding conversation`,
        },
        imagesTitle: {
          id: `chatgptConversations.shareDialog.imagesTitle`,
          defaultMessage: `Share images`,
          description: `Title of the ChatGPT share dialog when sharing all images from one generation without the surrounding conversation`,
        },
        imagesPreview: {
          id: `chatgptConversations.shareDialog.imagesPreview`,
          defaultMessage: `Preview of the first shared image`,
          description: `Accessible description of the cover image in the dialog for sharing all images from one ChatGPT generation`,
        },
        imageUnavailable: {
          id: `chatgptConversations.shareDialog.imageUnavailable`,
          defaultMessage: `Image preview unavailable`,
          description: `Placeholder inside the cropped ChatGPT sharing preview when an image cannot be loaded safely. This does not change whether the image is included in the shared chat.`,
        },
        sharePublicLinkToImages: {
          id: `chatgptConversations.shareDialog.sharePublicLinkToImages`,
          defaultMessage: `Share a public link to these images`,
          description: `Title in the personal ChatGPT share dialog when sharing all images from one generation`,
        },
        shareLinkToImages: {
          id: `chatgptConversations.shareDialog.shareLinkToImages`,
          defaultMessage: `Share a link to these images`,
          description: `Title in the ChatGPT share dialog when sharing all images from one generation and public access is not confirmed`,
        },
        imagesPublicLinkAudience: {
          id: `chatgptConversations.shareDialog.imagesPublicLinkAudience`,
          defaultMessage: `Anyone with this link can access these images. Confirm you have the rights to share these images.`,
          description: `Audience and legal-permission reminder in the personal ChatGPT dialog for sharing multiple generated images. Explains that anyone with the link can view the images and asks the user to confirm permission to share them. Both sentences appear in one paragraph.`,
        },
        sharePublicLinkToImage: {
          id: `chatgptConversations.shareDialog.sharePublicLinkToImage`,
          defaultMessage: `Share a public link to this image`,
          description: `Title in the redesigned personal ChatGPT image share dialog info block`,
        },
        shareLinkToImage: {
          id: `chatgptConversations.shareDialog.shareLinkToImage`,
          defaultMessage: `Share a link to this image`,
          description: `Title in the redesigned workspace ChatGPT image share dialog info block`,
        },
        sharePublicLinkToMessage: {
          id: `chatgptConversations.shareDialog.sharePublicLinkToMessage`,
          defaultMessage: `Share a public link to this message`,
          description: `Title in the redesigned personal ChatGPT response share dialog info block`,
        },
        sharePublicLinkToConversation: {
          id: `chatgptConversations.shareDialog.sharePublicLinkToConversation`,
          defaultMessage: `Share a public link to this conversation`,
          description: `Title in the redesigned personal ChatGPT conversation share dialog info block`,
        },
        shareLinkToMessage: {
          id: `chatgptConversations.shareDialog.shareLinkToMessage`,
          defaultMessage: `Share a link to this message`,
          description: `Title in the redesigned workspace ChatGPT response share dialog info block`,
        },
        shareLinkToConversation: {
          id: `chatgptConversations.shareDialog.shareLinkToConversation`,
          defaultMessage: `Share a link to this conversation`,
          description: `Title in the redesigned workspace ChatGPT conversation share dialog info block`,
        },
        imagePublicLinkAudience: {
          id: `chatgptConversations.shareDialog.imagePublicLinkAudience`,
          defaultMessage: `Anyone with this link can access this image. Confirm you have the rights to share this image.`,
          description: `Audience and legal-permission reminder below the heading in the personal ChatGPT image-sharing dialog. Explains that anyone with the link can view the image and asks the user to confirm permission to share it. Both sentences appear in one paragraph.`,
        },
        messagePublicLinkAudience: {
          id: `chatgptConversations.shareDialog.messagePublicLinkAudience`,
          defaultMessage: `Anyone with this link can access this message`,
          description: `Audience explanation in the personal ChatGPT share dialog`,
        },
        workspaceImageRightsAudience: {
          id: `chatgptConversations.shareDialog.workspaceImageRightsAudienceWithContentType`,
          defaultMessage: `Links are visible to workspace members only. {contentType, select, images {Confirm you have the rights to share these images.} other {Confirm you have the rights to share this image.}}`,
          description: `Audience and legal-permission reminder in the ChatGPT workspace sharing dialog. Only workspace members can view the link. contentType is images for a generated-image series, image for one generated image, message, or conversation. Both sentences appear in one paragraph.`,
        },
        workspaceLinksVisible: {
          id: `chatgptConversations.shareDialog.workspaceLinksVisible`,
          defaultMessage: `Links are visible to workspace members only`,
          description: `Subtitle in a redesigned workspace ChatGPT post share dialog info block`,
        },
        workspaceLinksVisibleWithLearnMore: {
          id: `chatgptConversations.shareDialog.workspaceLinksVisibleWithLearnMore`,
          defaultMessage: `Links are visible to workspace members only. <learnMore>Learn more</learnMore>`,
          description: `Audience explanation when sharing a response or image within a workspace. The learnMore tag links to shared-links help in merged web.`,
        },
        messageTitle: {
          id: `chatgptConversations.shareDialog.messageTitle`,
          defaultMessage: `Share response`,
          description: `Short title of the ChatGPT response share dialog opened after a user selects Share beneath one completed assistant response. The dialog creates a link to only that response.`,
        },
        shareLinkToPrompt: {
          id: `chatgptConversations.shareDialog.prompt.info.title.restricted`,
          defaultMessage: `Share a link to this prompt`,
          description: `Heading below the prompt preview in the ChatGPT sharing dialog when the link is restricted to workspace members or its audience is not yet known. It introduces the sharing actions for the selected user prompt without claiming public access.`,
        },
        promptTitle: {
          id: `chatgptConversations.shareDialog.promptTitle`,
          defaultMessage: `Share prompt`,
          description: `Title of the ChatGPT share dialog when sharing one selected user prompt without the surrounding conversation`,
        },
        filesNotShared: {
          id: `chatgptConversations.shareDialog.filesNotShared`,
          defaultMessage: `Images and files in this chat won't be shown in the public link.`,
          description: `Privacy notice in the ChatGPT conversation share dialog when the chat contains code-interpreter images or downloadable files that the public link cannot show. Standalone sentence with no placeholders.`,
        },
        personalizedSourcesPrivate: {
          id: `chatgptConversations.shareDialog.personalizedSourcesPrivate`,
          defaultMessage: `Personalized sources used in this chat, like memories, past chats, custom instructions, apps, and files, stay private.`,
          description: `Privacy notice in the ChatGPT conversation share dialog when answers used personalized sources. It reassures the user that those underlying sources are not exposed to link viewers. Standalone sentence with no placeholders.`,
        },
        projectDescription: {
          id: `chatgptConversations.shareDialog.projectDescription`,
          defaultMessage: `Your name, uploaded files, custom instructions, and any messages you add after sharing stay private.`,
          description: `Privacy description in the ChatGPT conversation share dialog for a personal-account project chat. It lists project and author data that a public shared link does not expose. Standalone sentence with no placeholders.`,
        },
        publicLinkAudience: {
          id: `chatgptConversations.shareDialog.publicLinkAudience`,
          defaultMessage: `Anyone with the link can view this chat`,
          description: `Audience note in the ChatGPT conversation share dialog preview card`,
        },
        shareBlocked: {
          id: `chatgptConversations.shareDialog.shareBlocked`,
          defaultMessage: `This conversation can't be shared`,
          description: `Error shown when a ChatGPT conversation share link is blocked by moderation`,
        },
        shareCopyFailed: {
          id: `chatgptConversations.shareDialog.shareCopyFailed`,
          defaultMessage: `Share link created, but it could not be copied`,
          description: `Inline error and toast in the ChatGPT conversation share dialog shown after a public link was created but all clipboard copy methods failed`,
        },
        shareCreateFailed: {
          id: `chatgptConversations.shareDialog.shareCreateFailed`,
          defaultMessage: `Could not create share link`,
          description: `Inline error and toast in the ChatGPT conversation share dialog shown when creating a public link fails before clipboard copying begins`,
        },
        screenshotDisclaimer: {
          id: `chatgptConversations.shareDialog.screenshotDisclaimer`,
          defaultMessage: `Screenshots may contain sensitive information.`,
          description: `Privacy warning in the ChatGPT conversation share dialog when the chat contains screenshot citations. It reminds the user to review sensitive screenshot content before sharing. Standalone sentence with no placeholders.`,
        },
        updateLink: {
          id: `chatgptConversations.shareDialog.updateLink`,
          defaultMessage: `Update link`,
          description: `Button label for updating an existing ChatGPT conversation share link to include the latest visible messages before copying it`,
        },
        workspaceDescription: {
          id: `chatgptConversations.shareDialog.workspaceDescription`,
          defaultMessage: `Any messages you add after sharing will be visible to members of your workspace`,
          description: `Description in the ChatGPT workspace conversation share dialog explaining that later conversation messages remain visible to workspace members`,
        },
        workspaceLinkAudience: {
          id: `chatgptConversations.shareDialog.workspaceLinkAudience`,
          defaultMessage: `Links are visible to workspace members only`,
          description: `Audience note in the ChatGPT workspace conversation or prompt share dialog explaining that the shared link is restricted to members of the current workspace`,
        },
        workspaceProjectDescription: {
          id: `chatgptConversations.shareDialog.workspaceProjectDescription`,
          defaultMessage: `Any messages you add after sharing will be visible to members of your workspace. Project files and custom instructions won’t be accessible via the shared link.`,
          description: `Privacy description in the ChatGPT conversation share dialog for a workspace project chat. It contrasts later-message visibility with project files and custom instructions that link viewers cannot access. Standalone two-sentence notice with no placeholders.`,
        },
      })));
  }))();
}
export { ut as a, lt as i, ht as n, Z as r, J as t };
//# sourceMappingURL=chatgpt-conversation-share-dialog-c26bfdde9bfb.js.map
