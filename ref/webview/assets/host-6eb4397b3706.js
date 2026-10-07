import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Bvt as r,
  GJt as i,
  GMt as a,
  Gvt as o,
  HMt as s,
  Hpt as c,
  KJt as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  QJt as m,
  Rin as h,
  S0t as g,
  UMt as ee,
  UPt as _,
  US as te,
  Uz as v,
  WMt as ne,
  Y5t as re,
  YPt as ie,
  YS as y,
  ZJt as b,
  ZRt as x,
  ZS as ae,
  Zft as oe,
  _7t as S,
  _tt as se,
  cfn as C,
  cft as w,
  eC as ce,
  eln as T,
  f7t as E,
  iOt as D,
  lkt as le,
  m7t as ue,
  mkt as O,
  n7t as k,
  njt as A,
  oft as j,
  sMt as de,
  sfn as M,
  tC as N,
  ukt as fe,
  vYt as P,
  vtt as F,
  y7t as I,
  zpt as pe,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as L,
  BAn as R,
  D6t as me,
  J3t as z,
  K3t as B,
  Qcn as he,
  Ucn as V,
  X3t as H,
  Y3t as U,
  eyn as W,
  f8t as ge,
  nIt as _e,
  p8t as G,
  q3t as K,
  tyn as ve,
  wAn as ye,
  zAn as q,
} from "./app-initial-69cd8dbddec5.js";
import {
  Gs as J,
  Ws as be,
  h_ as xe,
  m_ as Y,
} from "./app-primary-1a9a7a89414a.js";
function X(e, n, r) {
  t(e, Se[n], { memoryDefaultOff: r });
  let i = e.get(fe);
  e.get(q).count(`moonshine`, `chatgpt_moonshine_nux_v2_modal_${n}`, {
    plan_type: `plan` in i ? i.plan : `unknown`,
  });
}
var Se;
function Ce() {
  return (Ce = e(() => {
    (G(),
      R(),
      O(),
      x(),
      (Se = {
        shown: H,
        closed: B,
        learn_more_clicked: z,
        show_me_clicked: U,
        enable_clicked: K,
      }));
  }))();
}
var we, Te, Ee;
function De() {
  return (De = e(() => {
    ((we = `_bubble_53i8i_1`),
      (Te = `_appear_53i8i_16`),
      (Ee = { bubble: we, appear: Te }));
  }))();
}
function Oe(e) {
  let a = (0, Me.c)(64),
    { accountId: o, userId: s, illustrationSrc: c, onClose: l } = e,
    f =
      c === void 0
        ? `https://persistent.oaistatic.com/moonshine/moonshine_nux_light.jpeg`
        : c,
    p = ue(i),
    _ = h(),
    { data: v } = I(j),
    re = I(fe),
    y = ne(`1542198993`),
    b = ee(`3934129380`),
    x = `plan` in re && re.plan !== de.FREE,
    [S, C] = (0, Z.useState)(!1),
    w = (0, Z.useRef)(!1),
    T = (0, Z.useRef)(!1),
    E = (0, Z.useRef)(!1),
    D;
  a[0] !== o || a[1] !== p || a[2] !== s
    ? ((D = () => p.get(oe) === o && p.get(le) === s),
      (a[0] = o),
      (a[1] = p),
      (a[2] = s),
      (a[3] = D))
    : (D = a[3]);
  let O = D,
    k;
  a[4] !== O || a[5] !== l
    ? ((k = () => {
        O() && l();
      }),
      (a[4] = O),
      (a[5] = l),
      (a[6] = k))
    : (k = a[6]);
  let A = k,
    M;
  a[7] !== O || a[8] !== y || a[9] !== l || a[10] !== p
    ? ((M = () => {
        O() && (l(), X(p, `closed`, y));
      }),
      (a[7] = O),
      (a[8] = y),
      (a[9] = l),
      (a[10] = p),
      (a[11] = M))
    : (M = a[11]);
  let N = M,
    P;
  a[12] !== o || a[13] !== O || a[14] !== y || a[15] !== p
    ? ((P = async () => {
        O() &&
          p.query.getData(j)?.amphoraLocks?.moonshine !== !0 &&
          (X(p, `enable_clicked`, y), await xe(p, o, `moonshine`, !0));
      }),
      (a[12] = o),
      (a[13] = O),
      (a[14] = y),
      (a[15] = p),
      (a[16] = P))
    : (P = a[16]);
  let F;
  a[17] !== _ || a[18] !== O || a[19] !== p
    ? ((F = () => {
        O() &&
          p.get(ie).danger(
            _.formatMessage({
              id: `MoonshineNuxV2Modal.enableErrorToast`,
              defaultMessage: `Couldn’t update memory settings. Try again.`,
              description: `Error toast in the memory expansion announcement after enabling memory fails; the dialog stays open so the user can press Enable to retry.`,
            }),
            {
              errorAnalytics: {
                toastId: `MoonshineNuxV2Modal.enableErrorToast`,
              },
            },
          );
      }),
      (a[17] = _),
      (a[18] = O),
      (a[19] = p),
      (a[20] = F))
    : (F = a[20]);
  let L;
  a[21] !== A || a[22] !== P || a[23] !== F
    ? ((L = { mutationFn: P, onSuccess: A, onError: F }),
      (a[21] = A),
      (a[22] = P),
      (a[23] = F),
      (a[24] = L))
    : (L = a[24]);
  let { mutate: R, isPending: z } = m(L),
    B;
  a[25] !== O || a[26] !== p
    ? ((B = function () {
        !w.current &&
          O() &&
          ((w.current = !0),
          t(p, me, {
            eventId: `moonshine_nux_v2_modal`,
            type: ge.UPSELL_OR_MODAL_TYPE_BLOCKING_INITIAL_MODAL,
          }));
      }),
      (a[25] = O),
      (a[26] = p),
      (a[27] = B))
    : (B = a[27]);
  let V = B,
    H;
  a[28] !== o || a[29] !== O || a[30] !== y || a[31] !== p
    ? ((H = function () {
        if (T.current || !O()) return;
        ((T.current = !0),
          C(!0),
          X(p, `shown`, y),
          t(p, me, {
            eventId: `moonshine_nux_v2_modal_shown`,
            type: ge.UPSELL_OR_MODAL_TYPE_CUSTOM_NUX_MODAL,
          }));
        let e = p.query.snapshot(j);
        (e.setData(Ae),
          r
            .safePost(`/settings/announcement_viewed`, {
              parameters: { query: { announcement_id: be } },
              additionalHeaders: { "ChatGPT-Account-ID": o, [g]: o },
            })
            .then(() => e.invalidate())
            .catch(ke));
      }),
      (a[28] = o),
      (a[29] = O),
      (a[30] = y),
      (a[31] = p),
      (a[32] = H))
    : (H = a[32]);
  let U = H,
    W;
  a[33] !== A ||
  a[34] !== _ ||
  a[35] !== O ||
  a[36] !== y ||
  a[37] !== b ||
  a[38] !== p
    ? ((W = function () {
        if (E.current || !O()) return;
        E.current = !0;
        let e = pe();
        (he(p, e, [`moonshine`]),
          p.set(
            ye,
            { conversationId: e, conversationOrigin: null },
            { slug: b.get(`model`, `gpt-4o`), thinkingEffort: null },
          ),
          A(),
          _e(p, {
            initialChatGptConversationId: e,
            prefillPrompt: _.formatMessage({
              id: `MoonshineNuxV2Modal.describeMePrompt`,
              defaultMessage: `Describe me based on all our chats — make it catchy!`,
              description: `Prompt for the memory nux`,
            }),
            codexAppMode: `chat`,
            selectChat: !0,
            project: null,
          }),
          X(p, `show_me_clicked`, y));
      }),
      (a[33] = A),
      (a[34] = _),
      (a[35] = O),
      (a[36] = y),
      (a[37] = b),
      (a[38] = p),
      (a[39] = W))
    : (W = a[39]);
  let G = W,
    K;
  a[40] !== U || a[41] !== V
    ? ((K = (e) => {
        e != null && (V(), e.complete && e.naturalWidth > 0 && U());
      }),
      (a[40] = U),
      (a[41] = V),
      (a[42] = K))
    : (K = a[42]);
  let q;
  a[43] !== A || a[44] !== f || a[45] !== U || a[46] !== K
    ? ((q = (0, Q.jsx)(`img`, {
        hidden: !0,
        alt: ``,
        src: f,
        ref: K,
        onLoad: U,
        onError: A,
      })),
      (a[43] = A),
      (a[44] = f),
      (a[45] = U),
      (a[46] = K),
      (a[47] = q))
    : (q = a[47]);
  let J;
  a[48] !== N ||
  a[49] !== R ||
  a[50] !== f ||
  a[51] !== S ||
  a[52] !== _ ||
  a[53] !== O ||
  a[54] !== y ||
  a[55] !== x ||
  a[56] !== z ||
  a[57] !== p ||
  a[58] !== v?.amphoraLocks?.moonshine ||
  a[59] !== G
    ? ((J = S
        ? (0, Q.jsxs)(ae, {
            open: !0,
            showDialogClose: !1,
            size: `beacon`,
            variant: `beaconModal`,
            onOpenChange: (e) => {
              e || N();
            },
            children: [
              (0, Q.jsx)(u, {
                className: `absolute end-4 top-4 z-10`,
                color: `ghostMuted`,
                size: `iconCircle`,
                type: `button`,
                "aria-label": _.formatMessage({
                  id: `dialog.close`,
                  defaultMessage: `Close`,
                  description: `Accessible label for the button that closes a dialog`,
                }),
                onClick: N,
                children: (0, Q.jsx)(se, {}),
              }),
              (0, Q.jsxs)(te, {
                as: `form`,
                variant: `chatgpt`,
                className: `select-none`,
                onSubmit: (e) => {
                  (e.preventDefault(),
                    y ? !z && v?.amphoraLocks?.moonshine !== !0 && R() : G());
                },
                children: [
                  (0, Q.jsxs)(`div`, {
                    className: `relative w-full`,
                    children: [
                      (0, Q.jsx)(`img`, {
                        src: f,
                        className: `w-full object-cover object-bottom`,
                        alt: ``,
                        draggable: !1,
                      }),
                      (0, Q.jsx)(`div`, {
                        className: `pointer-events-none absolute inset-0 flex items-center justify-center`,
                        children: (0, Q.jsxs)(`div`, {
                          className: `mx-auto flex max-w-full flex-col items-end gap-2 px-8`,
                          children: [
                            (0, Q.jsx)(`div`, {
                              className: `${Ee.bubble} relative flex w-auto rounded-3xl bg-surface/80 px-5 py-2.5 text-lg backdrop-blur-2xl`,
                              children: (0, Q.jsx)(d, {
                                id: `MoonshineNuxV2Modal.firstBubble`,
                                defaultMessage: `Hey ChatGPT!`,
                                description: `Memory nux first chat bubble`,
                              }),
                            }),
                            (0, Q.jsx)(`div`, {
                              className: `${Ee.bubble} relative flex w-auto rounded-3xl bg-surface/80 px-5 py-2.5 text-lg backdrop-blur-2xl`,
                              children: (0, Q.jsx)(d, {
                                id: `MoonshineNuxV2Modal.secondBubble`,
                                defaultMessage: `Describe me based on our chats`,
                                description: `Memory nux second chat bubble`,
                              }),
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  (0, Q.jsxs)(`div`, {
                    className: `flex flex-col gap-2 p-8`,
                    children: [
                      (0, Q.jsx)(ce, {
                        className: `heading-dialog`,
                        children: (0, Q.jsx)(d, {
                          id: `MoonshineNuxV2Modal.title`,
                          defaultMessage: `Introducing new, improved memory`,
                          description: `Title for the memory nux`,
                        }),
                      }),
                      (0, Q.jsxs)(n, {
                        className: `text-secondary`,
                        children: [
                          y && x
                            ? (0, Q.jsx)(d, {
                                id: `MoonshineNuxV2Modal.subtitleDefaultOff`,
                                defaultMessage: `ChatGPT can now remember more of your past chats to better personalize its responses. Want to change what it knows about you? Just ask.`,
                                description: `Subtitle for the memory nux for users in memory default off cohort`,
                              })
                            : null,
                          y && !x
                            ? (0, Q.jsx)(d, {
                                id: `MoonshineNuxV2Modal.subtitleDefaultOff.freeMoonshine`,
                                defaultMessage: `ChatGPT can now remember your recent chats to better personalize its responses. Want to change what it knows about you? Just ask.`,
                                description: `Subtitle for the memory nux for free users in memory default off cohort`,
                              })
                            : null,
                          !y && x
                            ? (0, Q.jsx)(d, {
                                id: `MoonshineNuxV2Modal.subtitle`,
                                defaultMessage: `ChatGPT can now remember more of your past chats, so you won't need to repeat yourself as often. Want to change what it knows about you? Just ask.`,
                                description: `Subtitle for the memory nux`,
                              })
                            : null,
                          !y && !x
                            ? (0, Q.jsx)(d, {
                                id: `MoonshineNuxV2Modal.subtitle.freeMoonshine`,
                                defaultMessage: `ChatGPT now remembers your recent chats, so you won't need to repeat yourself as often. Want to change what it knows about you? Just ask.`,
                                description: `Subtitle for the memory nux for free users`,
                              })
                            : null,
                        ],
                      }),
                      (0, Q.jsxs)(`div`, {
                        className: `mt-4 flex w-full flex-wrap items-center justify-between gap-3`,
                        children: [
                          (0, Q.jsx)(u, {
                            color: `outlineSurface`,
                            size: `dialogAction`,
                            type: `button`,
                            onClick: (e) => {
                              O() &&
                                (ve({
                                  event: e,
                                  href: `https://help.openai.com/en/articles/8590148-memory-faq#h_f78fa25e47`,
                                  openTarget: `external-browser`,
                                  initiator: `external_link`,
                                }),
                                X(p, `learn_more_clicked`, y));
                            },
                            children: (0, Q.jsx)(d, {
                              id: `MoonshineNuxV2Modal.learnMoreButton`,
                              defaultMessage: `Learn more`,
                              description: `Learn more button on the memory nux`,
                            }),
                          }),
                          (0, Q.jsxs)(`div`, {
                            className: `flex gap-3`,
                            children: [
                              (0, Q.jsx)(u, {
                                color: `outlineSurface`,
                                size: `dialogAction`,
                                type: `button`,
                                onClick: N,
                                children: (0, Q.jsx)(d, {
                                  id: `MoonshineNuxV2Modal.notNowButton`,
                                  defaultMessage: `Not now`,
                                  description: `Not now button on the memory nux`,
                                }),
                              }),
                              y
                                ? (0, Q.jsx)(u, {
                                    color: `outlineSurface`,
                                    size: `dialogAction`,
                                    type: `submit`,
                                    disabled:
                                      z || v?.amphoraLocks?.moonshine === !0,
                                    children: (0, Q.jsx)(d, {
                                      id: `MoonshineNuxV2Modal.enableButton`,
                                      defaultMessage: `Enable`,
                                      description: `Enable button on the memory nux when memory is default off`,
                                    }),
                                  })
                                : (0, Q.jsx)(u, {
                                    color: `primary`,
                                    size: `dialogAction`,
                                    type: `submit`,
                                    children: (0, Q.jsx)(d, {
                                      id: `MoonshineNuxV2Modal.showMeButton`,
                                      defaultMessage: `Show me`,
                                      description: `Show me button on the memory nux`,
                                    }),
                                  }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          })
        : null),
      (a[48] = N),
      (a[49] = R),
      (a[50] = f),
      (a[51] = S),
      (a[52] = _),
      (a[53] = O),
      (a[54] = y),
      (a[55] = x),
      (a[56] = z),
      (a[57] = p),
      (a[58] = v?.amphoraLocks?.moonshine),
      (a[59] = G),
      (a[60] = J))
    : (J = a[60]);
  let Y;
  return (
    a[61] !== q || a[62] !== J
      ? ((Y = (0, Q.jsxs)(Q.Fragment, { children: [q, J] })),
        (a[61] = q),
        (a[62] = J),
        (a[63] = Y))
      : (Y = a[63]),
    Y
  );
}
function ke() {}
function Ae(e) {
  return e == null
    ? e
    : { ...e, eligibleAnnouncements: e.eligibleAnnouncements?.filter(je) };
}
function je(e) {
  return e !== be;
}
var Me, Z, Q;
function Ne() {
  return (Ne = e(() => {
    ((Me = M()),
      G(),
      b(),
      E(),
      P(),
      (Z = C()),
      f(),
      O(),
      V(),
      o(),
      c(),
      w(),
      p(),
      N(),
      y(),
      W(),
      F(),
      _(),
      L(),
      x(),
      l(),
      Y(),
      s(),
      D(),
      J(),
      Ce(),
      De(),
      (Q = T()));
  }))();
}
function Pe(e) {
  let t = (0, Ie.c)(4),
    { children: n } = e,
    r = I(oe),
    i = I(le),
    a;
  return (
    t[0] !== r || t[1] !== n || t[2] !== i
      ? ((a =
          r == null || i == null
            ? n({ announcement: null, isLoading: !1 })
            : (0, $.jsx)(
                Fe,
                { accountId: r, userId: i, children: n },
                `${r}:${i}`,
              )),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i),
        (t[3] = a))
      : (a = t[3]),
    a
  );
}
function Fe(e) {
  let t = (0, Ie.c)(7),
    { accountId: n, userId: r, children: i } = e,
    { data: o, isPending: s } = I(j),
    { data: c, isPending: l } = S(A, n),
    u = ne(`1862054621`),
    d = a(`1862054621`),
    f = a(`1542198993`),
    { pathname: p } = k(),
    [m, h] = (0, Le.useState)(`loading`);
  m !== `hide` && u
    ? h(`hide`)
    : m === `loading` &&
      !(s || l || d || f) &&
      h(
        c?.features?.includes(`moonshine`) === !0 &&
          o?.eligibleAnnouncements?.includes(
            `oai/apps/hasSeenMoonshineNuxV2`,
          ) === !0
          ? `show`
          : `hide`,
      );
  let g;
  if (
    t[0] !== n ||
    t[1] !== i ||
    t[2] !== u ||
    t[3] !== p ||
    t[4] !== m ||
    t[5] !== r
  ) {
    let e = p.startsWith(`/settings`);
    ((g = i({
      isLoading: m === `loading` || (m === `show` && e),
      announcement:
        m !== `show` || u || e
          ? null
          : {
              id: be,
              render: (e) =>
                (0, $.jsx)(Oe, {
                  accountId: n,
                  userId: r,
                  onClose: () => {
                    (h(`hide`), e());
                  },
                }),
            },
    })),
      (t[0] = n),
      (t[1] = i),
      (t[2] = u),
      (t[3] = p),
      (t[4] = m),
      (t[5] = r),
      (t[6] = g));
  } else g = t[6];
  return g;
}
var Ie, Le, $;
function Re() {
  return (Re = e(() => {
    ((Ie = M()),
      E(),
      (Le = C()),
      re(),
      O(),
      v(),
      w(),
      s(),
      J(),
      Ne(),
      ($ = T()));
  }))();
}
Re();
export { Pe as MemoryExpansionAnnouncementHost };
//# sourceMappingURL=host-6eb4397b3706.js.map
