import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Ay as r,
  Bvt as i,
  Din as a,
  Ey as o,
  Fy as s,
  GJt as c,
  GS as ee,
  Gvt as l,
  KJt as u,
  KS as d,
  ME as te,
  My as ne,
  Oin as re,
  PE as f,
  QJt as ie,
  Rin as ae,
  S0t as oe,
  Ty as se,
  UPt as p,
  US as ce,
  WS as le,
  Y5t as m,
  YPt as ue,
  YS as h,
  ZJt as de,
  ZRt as fe,
  ZS as pe,
  Zft as me,
  cfn as g,
  cft as _,
  eC as he,
  eln as ge,
  f7t as v,
  i7t as _e,
  lkt as ve,
  m7t as ye,
  mkt as y,
  n7t as be,
  oft as xe,
  sfn as Se,
  tC as b,
  ukt as x,
  vYt as S,
  y7t as Ce,
} from "./app-shared-122c56612a72.js";
import {
  B3t as C,
  BAn as w,
  D6t as we,
  I3t as T,
  L3t as E,
  R3t as D,
  Uln as O,
  Vln as Te,
  f8t as Ee,
  p8t as k,
  z3t as A,
  zAn as De,
} from "./app-initial-69cd8dbddec5.js";
import {
  Hs as j,
  Us as M,
  h_ as Oe,
  m_ as N,
} from "./app-primary-1a9a7a89414a.js";
function P(e, n, r) {
  (n !== `use_memory_clicked` && t(e, I[n], { variant: r }),
    e
      .get(De)
      .count(`moonshine`, `chatgpt_m3m_nux_modal_${n}`, { plan_type: F(e) }));
}
function ke(e, t) {
  e.get(De).count(`moonshine`, `chatgpt_m3m_memory_setting_changed`, {
    enabled: String(t),
    plan_type: F(e),
    source: `m3m_nux`,
  });
}
function F(e) {
  let t = e.get(x);
  return `plan` in t ? t.plan : `unknown`;
}
var I;
function L() {
  return (L = e(() => {
    (k(),
      w(),
      y(),
      fe(),
      (I = {
        shown: A,
        closed: T,
        learn_more_clicked: E,
        manage_clicked: D,
        turn_off_clicked: C,
      }));
  }))();
}
function R(e) {
  let a = (0, Ne.c)(80),
    {
      accountId: o,
      userId: s,
      remoteCopy: l,
      illustrationSrc: u,
      onPresented: re,
      onClose: f,
    } = e,
    p = u === void 0 ? Pe : u,
    m = ye(c),
    h = ae(),
    de = _e(),
    { data: fe } = Ce(xe),
    [g] = (0, B.useState)(l),
    [_, ge] = (0, B.useState)(`loading`),
    [v, y] = (0, B.useState)(null),
    be = (0, B.useRef)(!1),
    Se = (0, B.useRef)(!1),
    b = g?.variant === `radio_selection` ? `radio_selection` : `text_cta`,
    x = b === `radio_selection`,
    S = x && g?.submit_on_select === !0,
    C = S || g?.is_blocking === !0,
    w = fe?.amphoraLocks?.m3m === !0,
    T;
  a[0] !== o || a[1] !== m || a[2] !== s
    ? ((T = () => m.get(me) === o && m.get(ve) === s),
      (a[0] = o),
      (a[1] = m),
      (a[2] = s),
      (a[3] = T))
    : (T = a[3]);
  let E = T,
    D;
  a[4] === g
    ? (D = a[5])
    : ((D = (e, t) => (typeof g?.[e] == `string` ? g[e] : t)),
      (a[4] = g),
      (a[5] = D));
  let O = D,
    k;
  a[6] !== h || a[7] !== x || a[8] !== O
    ? ((k = O(`title`, h.formatMessage(x ? H.radioTitle : H.textCtaTitle))),
      (a[6] = h),
      (a[7] = x),
      (a[8] = O),
      (a[9] = k))
    : (k = a[9]);
  let A = k,
    M;
  a[10] !== h || a[11] !== x || a[12] !== O
    ? ((M = O(`subtitle`, x ? `` : h.formatMessage(H.textCtaSubtitle))),
      (a[10] = h),
      (a[11] = x),
      (a[12] = O),
      (a[13] = M))
    : (M = a[13]);
  let N = M,
    F;
  a[14] !== o || a[15] !== E || a[16] !== x || a[17] !== m || a[18] !== b
    ? ((F = async (e) =>
        !E() ||
        m.query.getData(xe)?.amphoraLocks?.m3m === !0 ||
        (x && P(m, e ? `use_memory_clicked` : `turn_off_clicked`, b),
        await Oe(m, o, `m3m`, e),
        !E())
          ? !1
          : (ke(m, e), !0)),
      (a[14] = o),
      (a[15] = E),
      (a[16] = x),
      (a[17] = m),
      (a[18] = b),
      (a[19] = F))
    : (F = a[19]);
  let I;
  a[20] !== f || a[21] !== x || a[22] !== m || a[23] !== b
    ? ((I = (e) => {
        e && (x || P(m, `closed`, b), f());
      }),
      (a[20] = f),
      (a[21] = x),
      (a[22] = m),
      (a[23] = b),
      (a[24] = I))
    : (I = a[24]);
  let L;
  a[25] !== h || a[26] !== E || a[27] !== m
    ? ((L = () => {
        E() &&
          m.get(ue).danger(
            h.formatMessage({
              id: `chatGptMemoryMigration.saveError`,
              defaultMessage: `Couldn’t update memory settings. Try again.`,
              description: `Error after a memory migration choice fails to save; the dialog remains open so the user can retry.`,
            }),
            {
              errorAnalytics: { toastId: `chatGptMemoryMigration.saveError` },
            },
          );
      }),
      (a[25] = h),
      (a[26] = E),
      (a[27] = m),
      (a[28] = L))
    : (L = a[28]);
  let R;
  a[29] !== F || a[30] !== I || a[31] !== L
    ? ((R = { mutationFn: F, onSuccess: I, onError: L }),
      (a[29] = F),
      (a[30] = I),
      (a[31] = L),
      (a[32] = R))
    : (R = a[32]);
  let { mutate: z, isPending: U } = ie(R),
    W;
  a[33] !== o || a[34] !== E || a[35] !== re || a[36] !== m || a[37] !== b
    ? ((W = function (e) {
        if (!E() || (re(), ge(e ? `loaded` : `failed`), !e || be.current))
          return;
        ((be.current = !0),
          P(m, `shown`, b),
          m.get(De).count(`default`, `chatgpt.announcement_shown`, {
            id: j,
            type: `announcement`,
          }),
          t(m, we, {
            eventId: `m3m_nux_modal_shown`,
            type: Ee.UPSELL_OR_MODAL_TYPE_CUSTOM_NUX_MODAL,
          }));
        let n = m.query.snapshot(xe);
        i.safePost(`/settings/announcement_viewed`, {
          parameters: { query: { announcement_id: j } },
          additionalHeaders: { "ChatGPT-Account-ID": o, [oe]: o },
        })
          .then(() => {
            E() && n.setData(Me);
          })
          .catch(je);
      }),
      (a[33] = o),
      (a[34] = E),
      (a[35] = re),
      (a[36] = m),
      (a[37] = b),
      (a[38] = W))
    : (W = a[38]);
  let G = W,
    K;
  a[39] !== C ||
  a[40] !== E ||
  a[41] !== U ||
  a[42] !== f ||
  a[43] !== m ||
  a[44] !== b
    ? ((K = function () {
        C || U || !E() || (P(m, `closed`, b), f());
      }),
      (a[39] = C),
      (a[40] = E),
      (a[41] = U),
      (a[42] = f),
      (a[43] = m),
      (a[44] = b),
      (a[45] = K))
    : (K = a[45]);
  let q = K,
    J,
    Y;
  a[46] === G
    ? ((J = a[47]), (Y = a[48]))
    : ((J = () => G(!0)),
      (Y = () => G(!1)),
      (a[46] = G),
      (a[47] = J),
      (a[48] = Y));
  let X;
  a[49] !== E || a[50] !== m
    ? ((X = (e) => {
        e != null &&
          !Se.current &&
          E() &&
          ((Se.current = !0),
          t(m, we, {
            eventId: `m3m_nux_modal`,
            type: Ee.UPSELL_OR_MODAL_TYPE_BLOCKING_INITIAL_MODAL,
          }));
      }),
      (a[49] = E),
      (a[50] = m),
      (a[51] = X))
    : (X = a[51]);
  let Z;
  a[52] !== p || a[53] !== J || a[54] !== Y || a[55] !== X
    ? ((Z = (0, V.jsx)(`img`, {
        hidden: !0,
        src: p,
        alt: ``,
        onLoad: J,
        onError: Y,
        ref: X,
      })),
      (a[52] = p),
      (a[53] = J),
      (a[54] = Y),
      (a[55] = X),
      (a[56] = Z))
    : (Z = a[56]);
  let Q;
  a[57] !== C ||
  a[58] !== q ||
  a[59] !== p ||
  a[60] !== _ ||
  a[61] !== h ||
  a[62] !== E ||
  a[63] !== U ||
  a[64] !== w ||
  a[65] !== de ||
  a[66] !== f ||
  a[67] !== S ||
  a[68] !== x ||
  a[69] !== z ||
  a[70] !== m ||
  a[71] !== v ||
  a[72] !== N ||
  a[73] !== O ||
  a[74] !== A ||
  a[75] !== b
    ? ((Q =
        _ === `loading`
          ? null
          : (0, V.jsxs)(pe, {
              open: !0,
              showDialogClose: !1,
              size: `beacon`,
              onOpenChange: (e) => {
                e || q();
              },
              shouldIgnoreClickOutside: C || U,
              contentProps: {
                onEscapeKeyDown: (e) => {
                  (C || U) && e.preventDefault();
                },
                onOpenAutoFocus: Ae,
              },
              children: [
                _ === `loaded`
                  ? (0, V.jsx)(`img`, {
                      src: p,
                      alt: ``,
                      draggable: !1,
                      className: `h-20 w-full object-cover object-bottom`,
                    })
                  : null,
                (0, V.jsxs)(ce, {
                  as: `form`,
                  className: `select-none`,
                  onSubmit: (e) => {
                    (e.preventDefault(),
                      !U && !w && (!x || v != null) && !S && z(!x || v === !0));
                  },
                  children: [
                    (0, V.jsx)(ee, {
                      title: (0, V.jsx)(he, { children: A }),
                      subtitle: N ? (0, V.jsx)(n, { children: N }) : void 0,
                    }),
                    N
                      ? null
                      : (0, V.jsx)(n, { className: `sr-only`, children: A }),
                    x
                      ? (0, V.jsx)(d, {
                          children: (0, V.jsx)(`fieldset`, {
                            disabled: U || w,
                            role: S ? void 0 : `radiogroup`,
                            "aria-label": A,
                            children: (0, V.jsx)(se, {
                              children: [!0, !1].map((e) => {
                                let t = O(
                                    e
                                      ? `use_memory_title`
                                      : `dont_use_memory_title`,
                                    h.formatMessage(
                                      e
                                        ? H.memoryOnTitle
                                        : H.dontUseMemoryTitle,
                                    ),
                                  ),
                                  n = O(
                                    e
                                      ? `use_memory_description`
                                      : `dont_use_memory_description`,
                                    h.formatMessage(
                                      e
                                        ? H.memoryOnDescription
                                        : H.dontUseMemoryDescription,
                                    ),
                                  );
                                return S
                                  ? (0, V.jsx)(
                                      r,
                                      {
                                        label: t,
                                        description: n,
                                        disabled: U || w,
                                        onClick: () => z(e),
                                      },
                                      String(e),
                                    )
                                  : (0, V.jsx)(
                                      ne,
                                      {
                                        id: `memory-choice-${e}`,
                                        ariaLabel: t,
                                        label: t,
                                        description: n,
                                        name: `memory-migration-choice`,
                                        value: String(e),
                                        checked: v === e,
                                        onChange: () => y(e),
                                      },
                                      String(e),
                                    );
                              }),
                            }),
                          }),
                        })
                      : null,
                    (0, V.jsx)(d, {
                      children: (0, V.jsxs)(`p`, {
                        className: `text-sm text-secondary`,
                        children: [
                          O(`footer`, h.formatMessage(H.footer)),
                          ` `,
                          (0, V.jsx)(Te, {
                            underline: `hover`,
                            href: O(
                              `learn_more_url`,
                              `https://help.openai.com/en/articles/8590148-memory-faq#h_f78fa25e47`,
                            ),
                            initiator: `external_link`,
                            openTarget: `external-browser`,
                            onClick: () => P(m, `learn_more_clicked`, b),
                            children: O(
                              `learn_more`,
                              h.formatMessage(H.learnMoreButton),
                            ),
                          }),
                        ],
                      }),
                    }),
                    S
                      ? null
                      : (0, V.jsx)(d, {
                          spacing: `large`,
                          children: (0, V.jsxs)(le, {
                            children: [
                              x
                                ? null
                                : (0, V.jsx)(te, {
                                    type: `button`,
                                    color: `outlineSurface`,
                                    disabled: U,
                                    onClick: () => {
                                      E() &&
                                        (P(m, `manage_clicked`, b),
                                        f(),
                                        de(`/settings/personalization`));
                                    },
                                    children: O(
                                      `settings_button`,
                                      h.formatMessage(H.settingsButton),
                                    ),
                                  }),
                              (0, V.jsx)(te, {
                                type: `submit`,
                                color: `primary`,
                                loading: U,
                                disabled: U || w || (x && v == null),
                                children: x
                                  ? O(
                                      `save_button`,
                                      h.formatMessage(H.saveButton),
                                    )
                                  : O(
                                      `got_it_button`,
                                      h.formatMessage(H.gotItButton),
                                    ),
                              }),
                            ],
                          }),
                        }),
                  ],
                }),
              ],
            })),
      (a[57] = C),
      (a[58] = q),
      (a[59] = p),
      (a[60] = _),
      (a[61] = h),
      (a[62] = E),
      (a[63] = U),
      (a[64] = w),
      (a[65] = de),
      (a[66] = f),
      (a[67] = S),
      (a[68] = x),
      (a[69] = z),
      (a[70] = m),
      (a[71] = v),
      (a[72] = N),
      (a[73] = O),
      (a[74] = A),
      (a[75] = b),
      (a[76] = Q))
    : (Q = a[76]);
  let $;
  return (
    a[77] !== Z || a[78] !== Q
      ? (($ = (0, V.jsxs)(V.Fragment, { children: [Z, Q] })),
        (a[77] = Z),
        (a[78] = Q),
        (a[79] = $))
      : ($ = a[79]),
    $
  );
}
function Ae(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
}
function je() {}
function Me(e) {
  return e == null
    ? e
    : { ...e, eligibleAnnouncements: e.eligibleAnnouncements?.filter(z) };
}
function z(e) {
  return e !== j;
}
var Ne, B, V, Pe, H;
function U() {
  return (U = e(() => {
    ((Ne = Se()),
      k(),
      de(),
      v(),
      S(),
      (B = g()),
      re(),
      m(),
      w(),
      y(),
      l(),
      _(),
      f(),
      b(),
      h(),
      O(),
      p(),
      fe(),
      u(),
      N(),
      s(),
      o(),
      M(),
      L(),
      (V = ge()),
      (Pe = `https://persistent.oaistatic.com/moonshine/m3m_nux_background.87dc59b8.png`),
      (H = a({
        textCtaTitle: {
          id: `M3mNuxModal.textCtaTitle`,
          defaultMessage: `More relevant, personalized replies`,
          description: `Headline for a Memory migration NUX variant that tells the user ChatGPT can now provide more relevant and personalized replies. Memory is a ChatGPT personalization feature.`,
        },
        radioTitle: {
          id: `M3mNuxModal.radioTitle`,
          defaultMessage: `Get more helpful replies with improved memory`,
          description: `Headline for a Memory migration NUX variant that asks the user to choose whether ChatGPT should use Memory. Memory is a ChatGPT personalization feature.`,
        },
        textCtaSubtitle: {
          id: `M3mNuxModal.textCtaSubtitle`,
          defaultMessage: `ChatGPT is now better at keeping memory up to date, so it can be more helpful, and you can repeat yourself less.`,
          description: `Subtitle for a Memory migration NUX explaining that ChatGPT can keep Memory up to date automatically, reducing how often the user repeats themself.`,
        },
        footer: {
          id: `M3mNuxModal.footer`,
          defaultMessage: `Memory may include sensitive info you provide. You can choose how memory is used in settings.`,
          description: `Footer disclosure for a Memory migration NUX. Memory is a ChatGPT personalization feature, and settings refers to ChatGPT settings.`,
        },
        learnMoreButton: {
          id: `M3mNuxModal.learnMoreButton`,
          defaultMessage: `Learn more`,
          description: `Learn more button on the memory migration nux`,
        },
        settingsButton: {
          id: `M3mNuxModal.settingsButton`,
          defaultMessage: `Settings`,
          description: `Button label in a Memory migration NUX that opens ChatGPT personalization settings.`,
        },
        gotItButton: {
          id: `M3mNuxModal.gotItButton`,
          defaultMessage: `Got it`,
          description: `Primary dismiss button on the NUX modal; enables the improved memory setting and closes the modal after it saves.`,
        },
        memoryOnTitle: {
          id: `M3mNuxModal.memoryOnTitle`,
          defaultMessage: `Use memory`,
          description: `Radio option title in a Memory migration NUX for allowing ChatGPT to use Memory for personalization.`,
        },
        memoryOnDescription: {
          id: `M3mNuxModal.memoryOnDescription`,
          defaultMessage: `ChatGPT will remember info from past chats for more personalized replies`,
          description: `Radio option description in a Memory migration NUX explaining that ChatGPT can remember information from past chats for personalization.`,
        },
        dontUseMemoryTitle: {
          id: `M3mNuxModal.dontUseMemoryTitle`,
          defaultMessage: `Don’t use memory`,
          description: `Radio option title in a Memory migration NUX for not allowing ChatGPT to use Memory for personalization.`,
        },
        dontUseMemoryDescription: {
          id: `M3mNuxModal.dontUseMemoryDescription`,
          defaultMessage: `ChatGPT will forget info from past chats, and provide more generic replies`,
          description: `Radio option description in a Memory migration NUX explaining that ChatGPT will forget past-chat information and provide less personalized replies.`,
        },
        saveButton: {
          id: `M3mNuxModal.saveButton`,
          defaultMessage: `Save`,
          description: `Button label in a Memory migration NUX that saves the user's selected Memory choice.`,
        },
      })));
  }))();
}
function W(e) {
  let t = (0, K.c)(4),
    { children: n } = e,
    r = Ce(me),
    i = Ce(ve),
    a;
  return (
    t[0] !== r || t[1] !== n || t[2] !== i
      ? ((a =
          r == null || i == null
            ? n({ announcement: null, isLoading: !1 })
            : (0, J.jsx)(
                G,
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
function G(e) {
  let t = (0, K.c)(11),
    { accountId: n, userId: r, children: i } = e,
    { data: a, isPending: o } = Ce(xe),
    { pathname: s } = be(),
    [c, ee] = (0, q.useState)(`pending`),
    l;
  t[0] !== a?.eligibleAnnouncements || t[1] !== c
    ? ((l =
        c !== `dismissed` &&
        (c === `presented` ||
          a?.eligibleAnnouncements?.includes(`oai/apps/hasSeenM3mNux`) === !0)),
      (t[0] = a?.eligibleAnnouncements),
      (t[1] = c),
      (t[2] = l))
    : (l = t[2]);
  let u = l,
    d;
  return (
    t[3] !== n ||
    t[4] !== i ||
    t[5] !== a?.eligibleAnnouncementStrings ||
    t[6] !== u ||
    t[7] !== o ||
    t[8] !== s ||
    t[9] !== r
      ? ((d = i({
          isLoading: o || (u && s.startsWith(`/settings`)),
          announcement:
            !u || s.startsWith(`/settings`)
              ? null
              : {
                  id: j,
                  render: (e) =>
                    (0, J.jsx)(R, {
                      accountId: n,
                      userId: r,
                      remoteCopy: a?.eligibleAnnouncementStrings?.[j],
                      onPresented: () => ee(`presented`),
                      onClose: () => {
                        (ee(`dismissed`), e());
                      },
                    }),
                },
        })),
        (t[3] = n),
        (t[4] = i),
        (t[5] = a?.eligibleAnnouncementStrings),
        (t[6] = u),
        (t[7] = o),
        (t[8] = s),
        (t[9] = r),
        (t[10] = d))
      : (d = t[10]),
    d
  );
}
var K, q, J;
function Y() {
  return (Y = e(() => {
    ((K = Se()), v(), (q = g()), m(), y(), _(), M(), U(), (J = ge()));
  }))();
}
Y();
export { W as MemoryMigrationAnnouncementHost };
//# sourceMappingURL=host-c0821c66739e.js.map
