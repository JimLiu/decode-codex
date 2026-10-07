import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GS as t,
  Hcn as n,
  KS as r,
  Nin as i,
  Oin as a,
  Rin as o,
  US as s,
  Ucn as c,
  WS as l,
  YS as u,
  ZS as d,
  bE as f,
  cfn as p,
  eC as m,
  eln as h,
  sfn as g,
  tC as _,
  xE as v,
} from "./app-shared-122c56612a72.js";
var y;
function b() {
  return (b = e(() => {
    y = `https://help.openai.com/articles/20001047-ads-in-chatgpt`;
  }))();
}
var x, S, C, w, T, E, D, O, k, A, j, M, N;
function P() {
  return (P = e(() => {
    ((x = `_4acLK3d7Dr`),
      (S = `_rcrqiyYebZ`),
      (C = `_xY1k6Uy2-U`),
      (w = `_AUkW6JueT3`),
      (T = `_oNZtLwvjae`),
      (E = `_ruDnE9Uhxj`),
      (D = `_JLZs9NhZzH`),
      (O = `_JIqVKKsy-p`),
      (k = `_PZRjiuA4D0`),
      (A = `_DKBZWeHNGi`),
      (j = `_L74ugoylFw`),
      (M = `_OSPT5mEE4B`),
      (N = {
        adsFormatsTitle: x,
        adsFormatsContent: S,
        adsFormatsAdvertiserList: C,
        adsFormatsAdvertiserRow: w,
        adsFormatsAdvertiserDetails: T,
        adsFormatsAdvertiserFavicon: E,
        adsFormatsAdvertiserText: D,
        adsFormatsAdvertiserName: O,
        adsFormatsSecondaryText: k,
        adsFormatsLink: A,
        adsFormatsSection: j,
        adsFormatsSectionTitle: M,
      }));
  }))();
}
function F(e) {
  try {
    return new URL(e).host;
  } catch {
    return null;
  }
}
function I(e) {
  switch (e.type) {
    case `single_advertiser_ad_unit`:
      return [e.advertiser_brand];
    case `multi_advertiser_ad_unit`:
      return e.ads.map((e) => e.advertiser_brand);
  }
}
var L, R, ee, te, z, ne, re;
function ie() {
  return (ie = e(() => {
    ((L = g()),
      a(),
      b(),
      P(),
      (R = h()),
      (ee = (e) => {
        "use forget";
        let t = (0, L.c)(18),
          {
            aboutAdContent: n,
            adsContent: r,
            personalizationUnavailable: a,
            onLearnMoreClick: o,
            primitives: s,
          } = e,
          c = a !== void 0 && a,
          { Favicon: l, FormattedText: u, Link: d } = s,
          f;
        t[0] !== n?.advertiser_brands || t[1] !== r
          ? ((f = n?.advertiser_brands ?? I(r)),
            (t[0] = n?.advertiser_brands),
            (t[1] = r),
            (t[2] = f))
          : (f = t[2]);
        let p = f,
          m;
        t[3] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((m = (0, R.jsx)(i, {
              id: `bazaar.about.advertiserHeader`,
              defaultMessage: `Sponsored by`,
            })),
            (t[3] = m))
          : (m = t[3]);
        let h;
        t[4] !== l || t[5] !== p
          ? ((h = p?.map((e) =>
              (0, R.jsx)(
                `div`,
                {
                  className: N.adsFormatsAdvertiserRow,
                  children: (0, R.jsxs)(`div`, {
                    className: N.adsFormatsAdvertiserDetails,
                    children: [
                      (0, R.jsx)(
                        l,
                        { brand: e, className: N.adsFormatsAdvertiserFavicon },
                        e.favicon_url ?? e.url,
                      ),
                      (0, R.jsxs)(`div`, {
                        className: N.adsFormatsAdvertiserText,
                        children: [
                          (0, R.jsx)(`span`, {
                            className: N.adsFormatsAdvertiserName,
                            children: e.name,
                          }),
                          (0, R.jsx)(`span`, { children: F(e.url) }),
                        ],
                      }),
                    ],
                  }),
                },
                e.name,
              ),
            )),
            (t[4] = l),
            (t[5] = p),
            (t[6] = h))
          : (h = t[6]);
        let g;
        t[7] === h
          ? (g = t[8])
          : ((g = (0, R.jsx)(z, {
              title: m,
              children: (0, R.jsx)(`div`, {
                className: N.adsFormatsAdvertiserList,
                children: h,
              }),
            })),
            (t[7] = h),
            (t[8] = g));
        let _;
        t[9] !== u ||
        t[10] !== d ||
        t[11] !== n?.sections ||
        t[12] !== o ||
        t[13] !== c
          ? ((_ = c
              ? (0, R.jsx)(te, { onLearnMoreClick: o, Link: d })
              : (n?.sections?.map((e, t) =>
                  (0, R.jsx)(
                    z,
                    {
                      title: e.title,
                      children: (0, R.jsx)(u, {
                        className: N.adsFormatsSecondaryText,
                        useSafeUrls: !1,
                        children: e.body_markdown,
                      }),
                    },
                    t,
                  ),
                ) ??
                (0, R.jsxs)(R.Fragment, {
                  children: [
                    (0, R.jsx)(z, {
                      title: (0, R.jsx)(i, {
                        id: `IlBCX1`,
                        defaultMessage: `Why you’re seeing this ad`,
                      }),
                      children: (0, R.jsx)(i, {
                        id: `chatgpt.ads.transparency_modal.why_section.body`,
                        defaultMessage: `This ad may be matched to broad topics from this chat or your past chats. <link>Learn more</link>`,
                        values: {
                          link: (e) =>
                            (0, R.jsx)(d, {
                              to: `https://help.openai.com/articles/20001047-ads-in-chatgpt`,
                              className: N.adsFormatsLink,
                              onClick: o,
                              children: e,
                            }),
                        },
                      }),
                    }),
                    (0, R.jsx)(z, {
                      title: (0, R.jsx)(i, {
                        id: `nHpm20`,
                        defaultMessage: `What’s shared with advertisers`,
                      }),
                      children: (0, R.jsx)(i, {
                        id: `DGYIUo`,
                        defaultMessage: `Advertisers only receive broad, non-identifying stats about how their ad performed — like total views or clicks.`,
                      }),
                    }),
                    (0, R.jsx)(z, {
                      title: (0, R.jsx)(i, {
                        id: `6NU2yL`,
                        defaultMessage: `Your data is kept private`,
                      }),
                      children: (0, R.jsx)(i, {
                        id: `PNdAH6`,
                        defaultMessage: `Your chats and personal information aren’t shared with advertisers.`,
                      }),
                    }),
                  ],
                }))),
            (t[9] = u),
            (t[10] = d),
            (t[11] = n?.sections),
            (t[12] = o),
            (t[13] = c),
            (t[14] = _))
          : (_ = t[14]);
        let v;
        return (
          t[15] !== g || t[16] !== _
            ? ((v = (0, R.jsxs)(`div`, {
                className: N.adsFormatsContent,
                children: [g, _],
              })),
              (t[15] = g),
              (t[16] = _),
              (t[17] = v))
            : (v = t[17]),
          v
        );
      }),
      (te = (e) => {
        "use forget";
        let t = (0, L.c)(8),
          { onLearnMoreClick: n, Link: r } = e,
          a;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((a = (0, R.jsx)(i, {
              id: `bazaar.aboutAd.personalizationUnavailable.why.title`,
              defaultMessage: `Why you’re seeing this ad`,
            })),
            (t[0] = a))
          : (a = t[0]);
        let o;
        t[1] !== r || t[2] !== n
          ? ((o = (0, R.jsx)(z, {
              title: a,
              children: (0, R.jsx)(i, {
                id: `bazaar.aboutAd.personalizationUnavailable.why.body`,
                defaultMessage: `This ad matched the limited data that’s used to deliver you ads, like general location, context, and device type. <link>Learn more</link>`,
                values: {
                  link: (e) =>
                    (0, R.jsx)(r, {
                      to: y,
                      className: N.adsFormatsLink,
                      onClick: n,
                      children: e,
                    }),
                },
              }),
            })),
            (t[1] = r),
            (t[2] = n),
            (t[3] = o))
          : (o = t[3]);
        let s;
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((s = (0, R.jsx)(z, {
              title: (0, R.jsx)(i, {
                id: `bazaar.aboutAd.personalizationUnavailable.shared.title`,
                defaultMessage: `What’s shared with advertisers`,
              }),
              children: (0, R.jsx)(i, {
                id: `bazaar.aboutAd.personalizationUnavailable.shared.body`,
                defaultMessage: `Advertisers only receive broad, non-identifying stats about how their ad performed — like total views or clicks.`,
              }),
            })),
            (t[4] = s))
          : (s = t[4]);
        let c;
        t[5] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((c = (0, R.jsx)(z, {
              title: (0, R.jsx)(i, {
                id: `bazaar.aboutAd.personalizationUnavailable.private.title`,
                defaultMessage: `Your data is kept private`,
              }),
              children: (0, R.jsx)(i, {
                id: `bazaar.aboutAd.personalizationUnavailable.private.body`,
                defaultMessage: `Your chats and personal information aren’t shared with advertisers.`,
              }),
            })),
            (t[5] = c))
          : (c = t[5]);
        let l;
        return (
          t[6] === o
            ? (l = t[7])
            : ((l = (0, R.jsxs)(R.Fragment, { children: [o, s, c] })),
              (t[6] = o),
              (t[7] = l)),
          l
        );
      }),
      (z = (e) => {
        "use forget";
        let t = (0, L.c)(7),
          { title: n, children: r } = e,
          i;
        t[0] === n
          ? (i = t[1])
          : ((i = (0, R.jsx)(`h3`, {
              className: N.adsFormatsSectionTitle,
              children: n,
            })),
            (t[0] = n),
            (t[1] = i));
        let a;
        t[2] === r
          ? (a = t[3])
          : ((a = (0, R.jsx)(`div`, {
              className: N.adsFormatsSecondaryText,
              children: r,
            })),
            (t[2] = r),
            (t[3] = a));
        let o;
        return (
          t[4] !== i || t[5] !== a
            ? ((o = (0, R.jsxs)(`div`, {
                className: N.adsFormatsSection,
                children: [i, a],
              })),
              (t[4] = i),
              (t[5] = a),
              (t[6] = o))
            : (o = t[6]),
          o
        );
      }),
      (ne = (e) => {
        "use forget";
        let t = (0, L.c)(5),
          { personalizationUnavailable: n, title: r } = e,
          a;
        t[0] !== n || t[1] !== r
          ? ((a = n
              ? (0, R.jsx)(i, {
                  id: `bazaar.aboutAd.personalizationUnavailable.title`,
                  defaultMessage: `About this ad`,
                })
              : (r ??
                (0, R.jsx)(i, {
                  id: `I9R7dd`,
                  defaultMessage: `About this ad`,
                }))),
            (t[0] = n),
            (t[1] = r),
            (t[2] = a))
          : (a = t[2]);
        let o;
        return (
          t[3] === a
            ? (o = t[4])
            : ((o = (0, R.jsx)(`span`, {
                className: N.adsFormatsTitle,
                children: a,
              })),
              (t[3] = a),
              (t[4] = o)),
          o
        );
      }),
      (re = () => {
        "use forget";
        let e = (0, L.c)(1),
          t;
        return (
          e[0] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((t = (0, R.jsx)(i, {
                id: `zPgVnK`,
                defaultMessage: `Go ad-free`,
              })),
              (e[0] = t))
            : (t = e[0]),
          t
        );
      }));
  }))();
}
var ae, oe, se, B;
function ce() {
  return (ce = e(() => {
    ((ae = `_Gm6MPyExZD`),
      (oe = `_WD44Qa3rcJ`),
      (se = `_JX2_yJN0ta`),
      (B = {
        adsFormatsCustomFeedbackModalForm: ae,
        adsFormatsCustomFeedbackModalTextarea: oe,
        adsFormatsCustomFeedbackModalTextarea2: se,
      }));
  }))();
}
function le(e) {
  return {
    title: e.formatMessage({
      id: `bazaar.customFeedbackModal.title`,
      defaultMessage: `Share feedback on this ad`,
    }),
    sendLabel: e.formatMessage({
      id: `bazaar.customFeedbackModal.send`,
      defaultMessage: `Send`,
    }),
  };
}
var ue, de, fe, pe;
function V() {
  return (V = e(() => {
    ((ue = g()),
      c(),
      (de = p()),
      ce(),
      (fe = h()),
      (pe = (e) => {
        "use forget";
        let t = (0, ue.c)(18),
          {
            formId: r,
            feedbackText: i,
            onFeedbackTextChange: a,
            onSubmit: o,
            label: s,
          } = e,
          c = (0, de.useId)(),
          l;
        t[0] === i ? (l = t[1]) : ((l = i.trim()), (t[0] = i), (t[1] = l));
        let u = l,
          d = u.length === 0,
          f;
        t[2] !== d || t[3] !== o || t[4] !== u
          ? ((f = (e) => {
              (e.preventDefault(), !d && o(u));
            }),
            (t[2] = d),
            (t[3] = o),
            (t[4] = u),
            (t[5] = f))
          : (f = t[5]);
        let p;
        t[6] === a
          ? (p = t[7])
          : ((p = (e) => a(e.target.value)), (t[6] = a), (t[7] = p));
        let m;
        t[8] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((m = n(
              B.adsFormatsCustomFeedbackModalTextarea,
              B.adsFormatsCustomFeedbackModalTextarea2,
            )),
            (t[8] = m))
          : (m = t[8]);
        let h;
        t[9] !== i || t[10] !== s || t[11] !== p || t[12] !== c
          ? ((h = (0, fe.jsx)(`textarea`, {
              id: c,
              "aria-label": s,
              name: c,
              rows: 5,
              value: i,
              onChange: p,
              className: m,
            })),
            (t[9] = i),
            (t[10] = s),
            (t[11] = p),
            (t[12] = c),
            (t[13] = h))
          : (h = t[13]);
        let g;
        return (
          t[14] !== r || t[15] !== f || t[16] !== h
            ? ((g = (0, fe.jsx)(`form`, {
                id: r,
                className: B.adsFormatsCustomFeedbackModalForm,
                onSubmit: f,
                children: h,
              })),
              (t[14] = r),
              (t[15] = f),
              (t[16] = h),
              (t[17] = g))
            : (g = t[17]),
          g
        );
      }));
  }))();
}
var me, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, H;
function je() {
  return (je = e(() => {
    ((me = `_GQxHKf9gdY`),
      (he = `_C3AzHdHPvB`),
      (ge = `_hpXIW1uw-u`),
      (_e = `_IlbUEcqn1Z`),
      (ve = `_9A1CTzVTJk`),
      (ye = `_3SmLKG7qif`),
      (be = `_5yMYqFNjTu`),
      (xe = `_RqZc_itJrV`),
      (Se = `_oIyz2KqLo9`),
      (Ce = `_0PHT8JoVLy`),
      (we = `_G_TwLbzkMd`),
      (Te = `_EK4ziC3j9t`),
      (Ee = `_9Z8OgEsDtC`),
      (De = `_GDbuzKeTAC`),
      (Oe = `_OgOFFBVctB`),
      (ke = `_jjIYbvDP-9`),
      (Ae = `_psSNKKqOrS`),
      (H = {
        adsFormatsFeedbackFlowDiv: me,
        adsFormatsFeedbackFlowCloseButton: he,
        adsFormatsFeedbackFlowBazaarBox: ge,
        adsFormatsFeedbackFlowDiv2: _e,
        adsFormatsFeedbackFlowH3: ve,
        adsFormatsFeedbackFlowButton: ye,
        adsFormatsFeedbackFlowCloseButton2: be,
        adsFormatsFeedbackFlowDiv3: xe,
        adsFormatsFeedbackFlowP: Se,
        adsFormatsFeedbackFlowDiv4: Ce,
        adsFormatsFeedbackFlowDiv5: we,
        adsFormatsFeedbackFlowDiv6: Te,
        adsFormatsFeedbackFlowDiv7: Ee,
        adsFormatsFeedbackFlowButton2: De,
        adsFormatsFeedbackFlowButton3: Oe,
        adsFormatsFeedbackFlowP2: ke,
        adsFormatsFeedbackFlowP3: Ae,
      }));
  }))();
}
function Me(e, t) {
  return (0, U.jsx)(
    `div`,
    {
      className: `${H.adsFormatsFeedbackFlowDiv6} skeleton-child`,
      "aria-hidden": !0,
    },
    t,
  );
}
var Ne, U, Pe;
function Fe() {
  return (Fe = e(() => {
    ((Ne = g()),
      a(),
      je(),
      (U = h()),
      (Pe = (e) => {
        "use forget";
        let t = (0, Ne.c)(43),
          {
            feedbackType: n,
            data: r,
            isPending: a,
            viewState: s,
            selectedOptionId: c,
            complete: l,
            onUndo: u,
            onClickOption: d,
            onSomethingElseClick: f,
            onReportClick: p,
            submitImmediately: m,
            undoEnabled: h,
            shouldShowGoAdFreeUpsell: g,
            onUpsellClick: _,
            disableGoAdFreeButton: v,
            goAdFreeDisabledTooltip: y,
            primitives: b,
          } = e,
          x = o(),
          { Button: S, CloseButton: C, Tooltip: w, Box: T } = b,
          E;
        t[0] === _ ? (E = t[1]) : ((E = () => _?.()), (t[0] = _), (t[1] = E));
        let D;
        t[2] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, U.jsx)(i, {
              id: `bazaar.feedback.upgrade`,
              defaultMessage: `Go ad-free`,
            })),
            (t[2] = D))
          : (D = t[2]);
        let O;
        t[3] !== S || t[4] !== v || t[5] !== E
          ? ((O = (0, U.jsx)(S, { disabled: v, onClick: E, children: D })),
            (t[3] = S),
            (t[4] = v),
            (t[5] = E),
            (t[6] = O))
          : (O = t[6]);
        let k = O;
        if (s === `completed`) return null;
        if (s === `confirm-submit`) {
          let e;
          t[7] === Symbol.for(`react.memo_cache_sentinel`)
            ? ((e = (0, U.jsx)(i, {
                id: `Ojct+h`,
                defaultMessage: `Thanks for your feedback`,
              })),
              (t[7] = e))
            : (e = t[7]);
          let n;
          return (
            t[8] !== C || t[9] !== l
              ? ((n = (0, U.jsxs)(`div`, {
                  className: H.adsFormatsFeedbackFlowDiv,
                  role: `status`,
                  "aria-live": `polite`,
                  children: [
                    e,
                    (0, U.jsx)(C, {
                      onClick: l,
                      className: H.adsFormatsFeedbackFlowCloseButton,
                    }),
                  ],
                })),
                (t[8] = C),
                (t[9] = l),
                (t[10] = n))
              : (n = t[10]),
            n
          );
        }
        let A;
        t[11] !== n || t[12] !== x
          ? ((A =
              n === `ads-hidden`
                ? x.formatMessage({
                    id: `bazaar.feedback.inline.title.hidden`,
                    defaultMessage: `Ad hidden`,
                  })
                : n === `ads-not-interested`
                  ? x.formatMessage({
                      id: `bazaar.feedback.inline.title.not_interested`,
                      defaultMessage: `Not interested`,
                    })
                  : x.formatMessage({
                      id: `bazaar.feedback.inline.title.reported`,
                      defaultMessage: `Ad reported`,
                    })),
            (t[11] = n),
            (t[12] = x),
            (t[13] = A))
          : (A = t[13]);
        let j = A,
          M;
        t[14] === j
          ? (M = t[15])
          : ((M = (0, U.jsx)(`h3`, {
              className: H.adsFormatsFeedbackFlowH3,
              children: j,
            })),
            (t[14] = j),
            (t[15] = M));
        let N;
        t[16] !== C || t[17] !== l || t[18] !== x || t[19] !== u || t[20] !== h
          ? ((N = h
              ? (0, U.jsx)(`button`, {
                  type: `button`,
                  className: H.adsFormatsFeedbackFlowButton,
                  onClick: () => {
                    (l(), u?.());
                  },
                  children: (0, U.jsx)(i, {
                    id: `bazaar.feedback.undo`,
                    defaultMessage: `Undo`,
                  }),
                })
              : (0, U.jsx)(C, {
                  onClick: l,
                  "aria-label": x.formatMessage({
                    id: `Ai4CeH`,
                    defaultMessage: `Close without feedback`,
                  }),
                  className: H.adsFormatsFeedbackFlowCloseButton2,
                })),
            (t[16] = C),
            (t[17] = l),
            (t[18] = x),
            (t[19] = u),
            (t[20] = h),
            (t[21] = N))
          : (N = t[21]);
        let P;
        t[22] !== M || t[23] !== N
          ? ((P = (0, U.jsxs)(`div`, {
              className: H.adsFormatsFeedbackFlowDiv2,
              children: [M, N],
            })),
            (t[22] = M),
            (t[23] = N),
            (t[24] = P))
          : (P = t[24]);
        let F;
        t[25] !== w ||
        t[26] !== r ||
        t[27] !== n ||
        t[28] !== y ||
        t[29] !== x ||
        t[30] !== a ||
        t[31] !== d ||
        t[32] !== p ||
        t[33] !== f ||
        t[34] !== c ||
        t[35] !== g ||
        t[36] !== m ||
        t[37] !== k
          ? ((F = a
              ? (0, U.jsxs)(`div`, {
                  className: `${H.adsFormatsFeedbackFlowDiv3} group skeleton`,
                  children: [
                    (0, U.jsx)(`p`, {
                      className: H.adsFormatsFeedbackFlowP,
                      children: (0, U.jsx)(`div`, {
                        className: `${H.adsFormatsFeedbackFlowDiv4} skeleton-child`,
                        "aria-hidden": !0,
                      }),
                    }),
                    (0, U.jsx)(`div`, {
                      className: H.adsFormatsFeedbackFlowDiv5,
                      children: Array.from({ length: 3 }).map(Me),
                    }),
                  ],
                })
              : r
                ? (0, U.jsxs)(U.Fragment, {
                    children: [
                      r.preamble &&
                        (0, U.jsx)(`p`, {
                          className: H.adsFormatsFeedbackFlowP,
                          children: r.preamble,
                        }),
                      (0, U.jsxs)(`div`, {
                        className: H.adsFormatsFeedbackFlowDiv7,
                        role: m ? `group` : `radiogroup`,
                        "aria-label": x.formatMessage({
                          id: `1r6MDU`,
                          defaultMessage: `Options`,
                        }),
                        children: [
                          r.options.map((e) =>
                            (0, U.jsx)(
                              `button`,
                              {
                                type: `button`,
                                role: m ? void 0 : `radio`,
                                "aria-checked": m ? void 0 : e.id === c,
                                className: H.adsFormatsFeedbackFlowButton2,
                                onClick: () => d(e.id),
                                children: e.text,
                              },
                              e.id,
                            ),
                          ),
                          !m && n === `ads-hidden`
                            ? (0, U.jsx)(`button`, {
                                type: `button`,
                                className: H.adsFormatsFeedbackFlowButton3,
                                onClick: p,
                                children: (0, U.jsx)(i, {
                                  id: `bazaar.ad.action.report`,
                                  defaultMessage: `Report this ad`,
                                }),
                              })
                            : null,
                          (0, U.jsx)(`button`, {
                            type: `button`,
                            className: H.adsFormatsFeedbackFlowButton3,
                            onClick: f,
                            children: (0, U.jsx)(i, {
                              id: `bazaar.ad.action.other`,
                              defaultMessage: `Other`,
                            }),
                          }),
                        ],
                      }),
                      (0, U.jsx)(`p`, {
                        className: H.adsFormatsFeedbackFlowP2,
                        children: (0, U.jsx)(i, {
                          id: `kLUR1M`,
                          defaultMessage: `Feedback will be used to improve the ads experience and help make ads more relevant to you.`,
                        }),
                      }),
                      !m && g
                        ? (0, U.jsx)(`div`, {
                            children: y
                              ? (0, U.jsx)(w, {
                                  label: y,
                                  wide: !0,
                                  labelTextAlign: `left`,
                                  children: k,
                                })
                              : k,
                          })
                        : null,
                    ],
                  })
                : (0, U.jsx)(`p`, {
                    className: H.adsFormatsFeedbackFlowP3,
                    children: (0, U.jsx)(i, {
                      id: `bazaar.feedback.inline.unavailable`,
                      defaultMessage: `Feedback options aren't available right now.`,
                    }),
                  })),
            (t[25] = w),
            (t[26] = r),
            (t[27] = n),
            (t[28] = y),
            (t[29] = x),
            (t[30] = a),
            (t[31] = d),
            (t[32] = p),
            (t[33] = f),
            (t[34] = c),
            (t[35] = g),
            (t[36] = m),
            (t[37] = k),
            (t[38] = F))
          : (F = t[38]);
        let I;
        return (
          t[39] !== T || t[40] !== P || t[41] !== F
            ? ((I = (0, U.jsxs)(T, {
                role: `status`,
                "aria-live": `polite`,
                className: H.adsFormatsFeedbackFlowBazaarBox,
                children: [P, F],
              })),
              (t[39] = T),
              (t[40] = P),
              (t[41] = F),
              (t[42] = I))
            : (I = t[42]),
          I
        );
      }));
  }))();
}
var Ie, Le, Re, ze, Be, Ve, He, Ue, We, Ge, Ke, W;
function qe() {
  return (qe = e(() => {
    ((Ie = `_iDWXy63ii7`),
      (Le = `__QlryrD3iY`),
      (Re = `_rQTRs9uk8S`),
      (ze = `_2si5FJ60No`),
      (Be = `_0-erHyheB8`),
      (Ve = `_J0UVlHBTJQ`),
      (He = `_KIGhuR8BHh`),
      (Ue = `_KEk6M5EjGG`),
      (We = `_eew_H_Rsk7`),
      (Ge = `_FZ0C8AJDGN`),
      (Ke = `_daqFuJeUBj`),
      (W = {
        adsFormatsHideFeedbackModalDiv: Ie,
        adsFormatsHideFeedbackModalP: Le,
        adsFormatsHideFeedbackModalDiv2: Re,
        adsFormatsHideFeedbackModalH3: ze,
        adsFormatsHideFeedbackModalDiv3: Be,
        adsFormatsHideFeedbackModalDiv4: Ve,
        adsFormatsHideFeedbackModalDiv5: He,
        adsFormatsHideFeedbackModalDiv6: Ue,
        adsFormatsHideFeedbackModalDiv7: We,
        adsFormatsHideFeedbackModalButton: Ge,
        adsFormatsHideFeedbackModalP2: Ke,
      }));
  }))();
}
function Je(e, t, n) {
  let r = t === `ads-hidden`,
    i = t === `ads-not-interested`;
  return {
    title: r
      ? e.formatMessage({
          id: `bazaar.hideFeedbackModal.title`,
          defaultMessage: `Ad hidden`,
        })
      : i
        ? e.formatMessage({
            id: `bazaar.notInterestedFeedbackModal.title`,
            defaultMessage: `Not interested`,
          })
        : e.formatMessage({
            id: `bazaar.reportFeedbackModal.title`,
            defaultMessage: `Ad reported`,
          }),
    description: r
      ? e.formatMessage({
          id: `bazaar.hideFeedbackModal.description`,
          defaultMessage: `You'll see fewer ads like this. Please tell us why you hid this ad.`,
        })
      : i
        ? e.formatMessage({
            id: `bazaar.notInterestedFeedbackModal.description`,
            defaultMessage: `We’ll show you fewer ads like this.`,
          })
        : e.formatMessage({
            id: `bazaar.reportFeedbackModal.description`,
            defaultMessage: `Thanks. Your report helps us improve ads.`,
          }),
    prompt:
      r || i
        ? e.formatMessage({
            id: `bazaar.ad.feedback.question.fewer_ads`,
            defaultMessage: `Why do you want to see fewer ads like this?`,
          })
        : e.formatMessage({
            id: `bazaar.ad.feedback.question.report`,
            defaultMessage: `What’s wrong with this ad?`,
          }),
    primaryButtonTitle: n
      ? e.formatMessage({
          id: `bazaar.feedbackModal.button.undo`,
          defaultMessage: `Undo`,
        })
      : e.formatMessage({
          id: `bazaar.hideFeedbackModal.button.done`,
          defaultMessage: `Done`,
        }),
  };
}
function Ye(e) {
  "use forget";
  let t = (0, Ze.c)(23),
    {
      data: n,
      isPending: r,
      feedbackType: a,
      undoEnabled: s,
      onClickOption: c,
      onSomethingElseClick: l,
      onReport: u,
    } = e,
    d = o(),
    f;
  t[0] !== a || t[1] !== d || t[2] !== s
    ? ((f = Je(d, a, s)), (t[0] = a), (t[1] = d), (t[2] = s), (t[3] = f))
    : (f = t[3]);
  let { description: p, prompt: m } = f,
    h = a === `ads-hidden`,
    g;
  t[4] === p
    ? (g = t[5])
    : ((g = (0, G.jsx)(`p`, {
        className: W.adsFormatsHideFeedbackModalP,
        children: p,
      })),
      (t[4] = p),
      (t[5] = g));
  let _;
  t[6] === m
    ? (_ = t[7])
    : ((_ = (0, G.jsx)(`h3`, {
        className: W.adsFormatsHideFeedbackModalH3,
        children: m,
      })),
      (t[6] = m),
      (t[7] = _));
  let v;
  t[8] !== n ||
  t[9] !== d ||
  t[10] !== h ||
  t[11] !== r ||
  t[12] !== c ||
  t[13] !== u ||
  t[14] !== l ||
  t[15] !== s
    ? ((v = r
        ? (0, G.jsxs)(`div`, {
            className: `${W.adsFormatsHideFeedbackModalDiv3} group skeleton`,
            children: [
              (0, G.jsx)(`div`, {
                className: `${W.adsFormatsHideFeedbackModalDiv4} skeleton-child`,
                "aria-hidden": !0,
              }),
              (0, G.jsx)(`div`, {
                className: W.adsFormatsHideFeedbackModalDiv5,
                children: Array.from({ length: 3 }).map(Xe),
              }),
            ],
          })
        : n
          ? (0, G.jsxs)(`div`, {
              className: W.adsFormatsHideFeedbackModalDiv7,
              role: `group`,
              "aria-label": d.formatMessage({
                id: `bazaar.hideFeedbackModal.feedback.options.label`,
                defaultMessage: `Ad feedback options`,
              }),
              children: [
                n.options.map((e) =>
                  (0, G.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: W.adsFormatsHideFeedbackModalButton,
                      onClick: () => c(e.id),
                      children: e.text,
                    },
                    e.id,
                  ),
                ),
                (0, G.jsx)(`button`, {
                  type: `button`,
                  className: W.adsFormatsHideFeedbackModalButton,
                  onClick: l,
                  children: (0, G.jsx)(i, {
                    id: `bazaar.ad.action.other`,
                    defaultMessage: `Other`,
                  }),
                }),
                !s && h
                  ? (0, G.jsx)(`button`, {
                      type: `button`,
                      className: W.adsFormatsHideFeedbackModalButton,
                      onClick: u,
                      children: (0, G.jsx)(i, {
                        id: `bazaar.ad.action.report`,
                        defaultMessage: `Report this ad`,
                      }),
                    })
                  : null,
              ],
            })
          : (0, G.jsx)(`p`, {
              className: W.adsFormatsHideFeedbackModalP2,
              children: (0, G.jsx)(i, {
                id: `bazaar.hideFeedbackModal.feedback.unavailable`,
                defaultMessage: `Feedback options aren't available right now.`,
              }),
            })),
      (t[8] = n),
      (t[9] = d),
      (t[10] = h),
      (t[11] = r),
      (t[12] = c),
      (t[13] = u),
      (t[14] = l),
      (t[15] = s),
      (t[16] = v))
    : (v = t[16]);
  let y;
  t[17] !== _ || t[18] !== v
    ? ((y = (0, G.jsxs)(`div`, {
        className: W.adsFormatsHideFeedbackModalDiv2,
        children: [_, v],
      })),
      (t[17] = _),
      (t[18] = v),
      (t[19] = y))
    : (y = t[19]);
  let b;
  return (
    t[20] !== g || t[21] !== y
      ? ((b = (0, G.jsxs)(`div`, {
          className: W.adsFormatsHideFeedbackModalDiv,
          children: [g, y],
        })),
        (t[20] = g),
        (t[21] = y),
        (t[22] = b))
      : (b = t[22]),
    b
  );
}
function Xe(e, t) {
  return (0, G.jsx)(
    `div`,
    {
      className: `${W.adsFormatsHideFeedbackModalDiv6} skeleton-child`,
      "aria-hidden": !0,
    },
    t,
  );
}
var Ze, G;
function Qe() {
  return (Qe = e(() => {
    ((Ze = g()), a(), qe(), (G = h()));
  }))();
}
var $e, et, tt, nt, rt;
function it() {
  return (it = e(() => {
    (($e = `_chGt0ootS1`),
      (et = `_0mSrqBhPg3`),
      (tt = `_4owIUiNLIL`),
      (nt = `_OE2PUTHVam`),
      (rt = {
        adsFormatsOnboardingDiv: $e,
        adsFormatsOnboardingButton: et,
        adsFormatsOnboardingSpan: tt,
        adsFormatsOnboardingChevronRightSmIcon: nt,
      }));
  }))();
}
var at, K, ot;
function st() {
  return (st = e(() => {
    ((at = g()),
      a(),
      it(),
      (K = h()),
      (ot = (e) => {
        "use forget";
        let t = (0, at.c)(13),
          {
            personalizationUnavailable: n,
            impressionRef: r,
            onIntent: a,
            onClick: o,
            IntentTrigger: s,
            ChevronRightSmIcon: c,
          } = e,
          l = n !== void 0 && n,
          u;
        t[0] !== c || t[1] !== l
          ? ((u = l
              ? (0, K.jsx)(i, {
                  id: `bazaar.ad.onboarding.label.personalizationUnavailable`,
                  defaultMessage: `Ads do not influence the answers you get from ChatGPT. Your chats stay private. <link>Learn about ads</link>`,
                  values: {
                    link: (e) =>
                      (0, K.jsxs)(`span`, {
                        className: rt.adsFormatsOnboardingSpan,
                        children: [
                          e,
                          (0, K.jsx)(c, {
                            className:
                              rt.adsFormatsOnboardingChevronRightSmIcon,
                          }),
                        ],
                      }),
                  },
                })
              : (0, K.jsx)(i, {
                  id: `bazaar.ad.onboarding.label`,
                  defaultMessage: `Ads do not influence the answers you get from ChatGPT. Your chats stay private. <link>Learn about ads and personalization</link>`,
                  values: {
                    link: (e) =>
                      (0, K.jsxs)(`span`, {
                        className: rt.adsFormatsOnboardingSpan,
                        children: [
                          e,
                          (0, K.jsx)(c, {
                            className:
                              rt.adsFormatsOnboardingChevronRightSmIcon,
                          }),
                        ],
                      }),
                  },
                })),
            (t[0] = c),
            (t[1] = l),
            (t[2] = u))
          : (u = t[2]);
        let d;
        t[3] !== o || t[4] !== u
          ? ((d = (0, K.jsx)(`button`, {
              className: `${rt.adsFormatsOnboardingButton} group`,
              onClick: o,
              children: u,
            })),
            (t[3] = o),
            (t[4] = u),
            (t[5] = d))
          : (d = t[5]);
        let f;
        t[6] !== s || t[7] !== a || t[8] !== d
          ? ((f = (0, K.jsx)(s, { onIntent: a, children: d })),
            (t[6] = s),
            (t[7] = a),
            (t[8] = d),
            (t[9] = f))
          : (f = t[9]);
        let p;
        return (
          t[10] !== r || t[11] !== f
            ? ((p = (0, K.jsx)(`div`, {
                ref: r,
                className: rt.adsFormatsOnboardingDiv,
                children: f,
              })),
              (t[10] = r),
              (t[11] = f),
              (t[12] = p))
            : (p = t[12]),
          p
        );
      }));
  }))();
}
var ct, lt, ut, dt, ft, pt, mt, ht, gt, _t, vt, yt, bt, xt, St, Ct, wt, q;
function Tt() {
  return (Tt = e(() => {
    ((ct = `_O-zm8XILa4`),
      (lt = `_pE9b5I3Lly`),
      (ut = `_xtQynZbsZf`),
      (dt = `_VJ_MMpVhrp`),
      (ft = `_uZ7qkMDFwj`),
      (pt = `_x1zifDljR5`),
      (mt = `_rJE9X-1aW6`),
      (ht = `_TOxfy5BY8B`),
      (gt = `_OP0gpmhwQy`),
      (_t = `_T5DXwysNRe`),
      (vt = `_iaD6-eqIVM`),
      (yt = `_x1Sve-pPox`),
      (bt = `_4Uz5T0Lrhu`),
      (xt = `_J3LKt5mfiA`),
      (St = `_eOV7MMYgQB`),
      (Ct = `_dMh7eve7JR`),
      (wt = `_-dNog6v7Ta`),
      (q = {
        adsFormatsOnboardingSectionsSectionBullet: ct,
        adsFormatsOnboardingSectionsLink: lt,
        adsFormatsOnboardingModalCloseButton: ut,
        adsFormatsSectionPanelDiv: dt,
        adsFormatsSectionPanelDiv2: ft,
        adsFormatsSectionPanelImg: pt,
        adsFormatsSectionPanelDiv3: mt,
        adsFormatsSectionPanelDiv4: ht,
        adsFormatsSectionPanelH3: gt,
        adsFormatsSectionPanelP: _t,
        adsFormatsSectionPanelUl: vt,
        adsFormatsSectionBulletLi: yt,
        adsFormatsSectionBulletIcon: bt,
        adsFormatsOnboardingSectionMarkersDiv: xt,
        adsFormatsOnboardingSectionMarkersButton: St,
        adsFormatsOnboardingSectionMarkersButton2: Ct,
        adsFormatsOnboardingSectionMarkersButton3: wt,
      }));
  }))();
}
function Et(e) {
  "use forget";
  let t = (0, Dt.c)(17),
    { headerImage: n, title: r, description: i, children: a } = e,
    o;
  t[0] === n
    ? (o = t[1])
    : ((o = (0, Y.jsx)(`div`, {
        className: q.adsFormatsSectionPanelDiv2,
        children: (0, Y.jsx)(`img`, {
          src: n,
          className: q.adsFormatsSectionPanelImg,
          alt: ``,
        }),
      })),
      (t[0] = n),
      (t[1] = o));
  let s;
  t[2] === r
    ? (s = t[3])
    : ((s = (0, Y.jsx)(`h3`, {
        className: q.adsFormatsSectionPanelH3,
        children: r,
      })),
      (t[2] = r),
      (t[3] = s));
  let c;
  t[4] === i
    ? (c = t[5])
    : ((c =
        i &&
        (0, Y.jsx)(`p`, { className: q.adsFormatsSectionPanelP, children: i })),
      (t[4] = i),
      (t[5] = c));
  let l;
  t[6] !== s || t[7] !== c
    ? ((l = (0, Y.jsxs)(`div`, {
        className: q.adsFormatsSectionPanelDiv4,
        children: [s, c],
      })),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l))
    : (l = t[8]);
  let u;
  t[9] === a
    ? (u = t[10])
    : ((u =
        a &&
        (0, Y.jsx)(`ul`, {
          className: q.adsFormatsSectionPanelUl,
          children: a,
        })),
      (t[9] = a),
      (t[10] = u));
  let d;
  t[11] !== l || t[12] !== u
    ? ((d = (0, Y.jsxs)(`div`, {
        className: q.adsFormatsSectionPanelDiv3,
        children: [l, u],
      })),
      (t[11] = l),
      (t[12] = u),
      (t[13] = d))
    : (d = t[13]);
  let f;
  return (
    t[14] !== o || t[15] !== d
      ? ((f = (0, Y.jsxs)(`div`, {
          className: q.adsFormatsSectionPanelDiv,
          children: [o, d],
        })),
        (t[14] = o),
        (t[15] = d),
        (t[16] = f))
      : (f = t[16]),
    f
  );
}
function J(e) {
  "use forget";
  let t = (0, Dt.c)(8),
    { icon: r, className: i, children: a } = e,
    o;
  t[0] === i
    ? (o = t[1])
    : ((o = n(q.adsFormatsSectionBulletLi, i)), (t[0] = i), (t[1] = o));
  let s;
  t[2] === r
    ? (s = t[3])
    : ((s = (0, Y.jsx)(r, { className: q.adsFormatsSectionBulletIcon })),
      (t[2] = r),
      (t[3] = s));
  let c;
  return (
    t[4] !== a || t[5] !== o || t[6] !== s
      ? ((c = (0, Y.jsxs)(`li`, { className: o, children: [s, a] })),
        (t[4] = a),
        (t[5] = o),
        (t[6] = s),
        (t[7] = c))
      : (c = t[7]),
    c
  );
}
var Dt, Y, Ot, kt, At, jt, Mt;
function Nt() {
  return (Nt = e(() => {
    ((Dt = g()),
      c(),
      a(),
      b(),
      Tt(),
      (Y = h()),
      (Ot = (function (e) {
        return (
          (e[(e.ANSWERS_TRUST = 0)] = `ANSWERS_TRUST`),
          (e[(e.DATA_PRIVATE = 1)] = `DATA_PRIVATE`),
          (e[(e.PRIVATELY_PERSONALIZED = 2)] = `PRIVATELY_PERSONALIZED`),
          (e[(e.TRANSPARENCY_CONTROL = 3)] = `TRANSPARENCY_CONTROL`),
          e
        );
      })({})),
      (kt = [0, 1, 2, 3]),
      (At = (e) => {
        "use forget";
        let t = (0, Dt.c)(89),
          {
            activeIndex: n,
            onboardingImages: r,
            isPersonalizationUnavailable: a,
            shouldShowGoAdFreeUpsell: o,
            goAdFreeUrl: s,
            onSettingsClick: c,
            onUpsellClick: l,
            onLearnMoreClick: u,
            onClose: d,
            onSelect: f,
            icons: p,
            CloseButton: m,
            Link: h,
          } = e,
          {
            arrowUpCircle: g,
            chat: _,
            clock: v,
            cross: b,
            eyeOff: x,
            info: S,
            laptop: C,
            mapPin: w,
            thumbMixed: T,
            trash: E,
          } = p,
          D,
          O;
        t[0] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((D = (0, Y.jsx)(i, {
              id: `u7QO7k`,
              defaultMessage: `Answers you can trust`,
            })),
            (O = (0, Y.jsx)(i, {
              id: `GeyWOx`,
              defaultMessage: `We don’t let advertisers influence what ChatGPT says. When we do show ads, they’re always separate and labeled.`,
            })),
            (t[0] = D),
            (t[1] = O))
          : ((D = t[0]), (O = t[1]));
        let k;
        t[2] === r.trust
          ? (k = t[3])
          : ((k = (0, Y.jsx)(
              Et,
              { headerImage: r.trust, title: D, description: O },
              0,
            )),
            (t[2] = r.trust),
            (t[3] = k));
        let A, j;
        t[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((A = (0, Y.jsx)(i, {
              id: `jX41Yh`,
              defaultMessage: `Your data stays private`,
            })),
            (j = (0, Y.jsx)(i, {
              id: `AhTZRz`,
              defaultMessage: `Advertisers never see your chats, history, memories, or personal details.`,
            })),
            (t[4] = A),
            (t[5] = j))
          : ((A = t[4]), (j = t[5]));
        let M;
        t[6] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((M = (0, Y.jsx)(i, {
              id: `MKbfJd`,
              defaultMessage: `Chats and history`,
            })),
            (t[6] = M))
          : (M = t[6]);
        let N;
        t[7] === b
          ? (N = t[8])
          : ((N = (0, Y.jsx)(J, {
              className: q.adsFormatsOnboardingSectionsSectionBullet,
              icon: b,
              children: M,
            })),
            (t[7] = b),
            (t[8] = N));
        let P;
        t[9] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((P = (0, Y.jsx)(i, { id: `C4XnJ3`, defaultMessage: `Memories` })),
            (t[9] = P))
          : (P = t[9]);
        let F;
        t[10] === b
          ? (F = t[11])
          : ((F = (0, Y.jsx)(J, {
              className: q.adsFormatsOnboardingSectionsSectionBullet,
              icon: b,
              children: P,
            })),
            (t[10] = b),
            (t[11] = F));
        let I;
        t[12] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((I = (0, Y.jsx)(i, {
              id: `bazaar.ad.onboarding.privacy.nameEmail`,
              defaultMessage: `Name and email`,
            })),
            (t[12] = I))
          : (I = t[12]);
        let L;
        t[13] === b
          ? (L = t[14])
          : ((L = (0, Y.jsx)(J, {
              className: q.adsFormatsOnboardingSectionsSectionBullet,
              icon: b,
              children: I,
            })),
            (t[13] = b),
            (t[14] = L));
        let R;
        t[15] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((R = (0, Y.jsx)(i, {
              id: `bazaar.ad.onboarding.privacy.locationIpAddress`,
              defaultMessage: `Location and IP address`,
            })),
            (t[15] = R))
          : (R = t[15]);
        let ee;
        t[16] === b
          ? (ee = t[17])
          : ((ee = (0, Y.jsx)(J, {
              className: q.adsFormatsOnboardingSectionsSectionBullet,
              icon: b,
              children: R,
            })),
            (t[16] = b),
            (t[17] = ee));
        let te;
        t[18] !== r.privacy ||
        t[19] !== L ||
        t[20] !== ee ||
        t[21] !== N ||
        t[22] !== F
          ? ((te = (0, Y.jsxs)(
              Et,
              {
                headerImage: r.privacy,
                title: A,
                description: j,
                children: [N, F, L, ee],
              },
              1,
            )),
            (t[18] = r.privacy),
            (t[19] = L),
            (t[20] = ee),
            (t[21] = N),
            (t[22] = F),
            (t[23] = te))
          : (te = t[23]);
        let z;
        t[24] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((z = (0, Y.jsx)(i, {
              id: `wJexvp`,
              defaultMessage: `What shapes the ads you see`,
            })),
            (t[24] = z))
          : (z = t[24]);
        let ne;
        t[25] !== h || t[26] !== a || t[27] !== u || t[28] !== c
          ? ((ne = a
              ? (0, Y.jsx)(i, {
                  id: `bazaar.ad.onboarding.personalizationUnavailable.description`,
                  defaultMessage: `You’ll get ads based on limited data that stays only on ChatGPT. Personalized ads aren’t available in your region yet. <link>Learn more</link>`,
                  values: {
                    link: (e) =>
                      (0, Y.jsx)(h, {
                        to: y,
                        target: `_blank`,
                        onClick: () => u?.(2),
                        className: q.adsFormatsOnboardingSectionsLink,
                        children: e,
                      }),
                  },
                })
              : (0, Y.jsx)(i, {
                  id: `cvScNt`,
                  defaultMessage: `You’ll get relevant ads using information that stays only on ChatGPT. Manage personalization anytime in <link>settings</link>.`,
                  values: {
                    link: (e) =>
                      (0, Y.jsx)(`span`, {
                        onClick: c,
                        onKeyDown: (e) => {
                          (e.key === `Enter` || e.key === ` `) && c?.();
                        },
                        className: q.adsFormatsOnboardingSectionsLink,
                        role: `link`,
                        tabIndex: 0,
                        children: e,
                      }),
                  },
                })),
            (t[25] = h),
            (t[26] = a),
            (t[27] = u),
            (t[28] = c),
            (t[29] = ne))
          : (ne = t[29]);
        let re;
        t[30] !== _ ||
        t[31] !== v ||
        t[32] !== C ||
        t[33] !== w ||
        t[34] !== T ||
        t[35] !== a
          ? ((re = a
              ? (0, Y.jsxs)(Y.Fragment, {
                  children: [
                    (0, Y.jsx)(J, {
                      icon: _,
                      children: (0, Y.jsx)(i, {
                        id: `bazaar.ad.onboarding.personalizationUnavailable.currentChat`,
                        defaultMessage: `The topic of your current chat`,
                      }),
                    }),
                    (0, Y.jsx)(J, {
                      icon: C,
                      children: (0, Y.jsx)(i, {
                        id: `bazaar.ad.onboarding.personalizationUnavailable.device`,
                        defaultMessage: `Basic info about your device`,
                      }),
                    }),
                    (0, Y.jsx)(J, {
                      icon: w,
                      children: (0, Y.jsx)(i, {
                        id: `bazaar.ad.onboarding.personalizationUnavailable.location`,
                        defaultMessage: `Your general location, if applicable`,
                      }),
                    }),
                  ],
                })
              : (0, Y.jsxs)(Y.Fragment, {
                  children: [
                    (0, Y.jsx)(J, {
                      icon: _,
                      children: (0, Y.jsx)(i, {
                        id: `vyUeZ8`,
                        defaultMessage: `What you’re discussing now`,
                      }),
                    }),
                    (0, Y.jsx)(J, {
                      icon: T,
                      children: (0, Y.jsx)(i, {
                        id: `9X+Kmt`,
                        defaultMessage: `Ads you hide or engage with`,
                      }),
                    }),
                    (0, Y.jsx)(J, {
                      icon: v,
                      children: (0, Y.jsx)(i, {
                        id: `S9D6CI`,
                        defaultMessage: `Your past chats and memory`,
                      }),
                    }),
                  ],
                })),
            (t[30] = _),
            (t[31] = v),
            (t[32] = C),
            (t[33] = w),
            (t[34] = T),
            (t[35] = a),
            (t[36] = re))
          : (re = t[36]);
        let ie;
        t[37] !== r.personalization || t[38] !== ne || t[39] !== re
          ? ((ie = (0, Y.jsx)(
              Et,
              {
                headerImage: r.personalization,
                title: z,
                description: ne,
                children: re,
              },
              2,
            )),
            (t[37] = r.personalization),
            (t[38] = ne),
            (t[39] = re),
            (t[40] = ie))
          : (ie = t[40]);
        let ae;
        t[41] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ae = (0, Y.jsx)(i, {
              id: `TZ5hXX`,
              defaultMessage: `Transparency and control`,
            })),
            (t[41] = ae))
          : (ae = t[41]);
        let oe;
        t[42] !== h || t[43] !== u
          ? ((oe = (0, Y.jsx)(i, {
              id: `QFJ7RI`,
              defaultMessage: `You’re in control of the ads you see and how your data is used. <link>Learn more</link>`,
              values: {
                link: (e) =>
                  (0, Y.jsx)(h, {
                    to: y,
                    target: `_blank`,
                    onClick: () => u?.(3),
                    className: q.adsFormatsOnboardingSectionsLink,
                    children: e,
                  }),
              },
            })),
            (t[42] = h),
            (t[43] = u),
            (t[44] = oe))
          : (oe = t[44]);
        let se;
        t[45] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((se = (0, Y.jsx)(i, {
              id: `YDoeRV`,
              defaultMessage: `Hide ads you’re not interested in`,
            })),
            (t[45] = se))
          : (se = t[45]);
        let B;
        t[46] === x
          ? (B = t[47])
          : ((B = (0, Y.jsx)(J, { icon: x, children: se })),
            (t[46] = x),
            (t[47] = B));
        let ce;
        t[48] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ce = (0, Y.jsx)(i, {
              id: `PLNAzK`,
              defaultMessage: `See why an ad was shown to you`,
            })),
            (t[48] = ce))
          : (ce = t[48]);
        let le;
        t[49] === S
          ? (le = t[50])
          : ((le = (0, Y.jsx)(J, { icon: S, children: ce })),
            (t[49] = S),
            (t[50] = le));
        let ue;
        t[51] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((ue = (0, Y.jsx)(i, {
              id: `lOimhT`,
              defaultMessage: `Delete your ad data anytime`,
            })),
            (t[51] = ue))
          : (ue = t[51]);
        let de;
        t[52] === E
          ? (de = t[53])
          : ((de = (0, Y.jsx)(J, { icon: E, children: ue })),
            (t[52] = E),
            (t[53] = de));
        let fe;
        t[54] !== h || t[55] !== s || t[56] !== a || t[57] !== l || t[58] !== o
          ? ((fe = a
              ? (0, Y.jsx)(i, {
                  id: `bazaar.ad.onboarding.personalizationUnavailable.transparency.goAdFree`,
                  defaultMessage: `Go <link>ad-free</link>`,
                  values: {
                    link: (e) =>
                      (0, Y.jsx)(h, {
                        to: s,
                        target: `_blank`,
                        className: q.adsFormatsOnboardingSectionsLink,
                        children: e,
                      }),
                  },
                })
              : (0, Y.jsx)(i, {
                  id: `zaMBO4`,
                  defaultMessage: `Go ad-free with <link>ChatGPT Plus</link>`,
                  values: {
                    link: (e) =>
                      o
                        ? (0, Y.jsx)(`span`, {
                            onClick: l,
                            onKeyDown: (e) => {
                              (e.key === `Enter` || e.key === ` `) && l?.();
                            },
                            className: q.adsFormatsOnboardingSectionsLink,
                            role: `link`,
                            tabIndex: 0,
                            children: e,
                          })
                        : (0, Y.jsx)(Y.Fragment, { children: e }),
                  },
                })),
            (t[54] = h),
            (t[55] = s),
            (t[56] = a),
            (t[57] = l),
            (t[58] = o),
            (t[59] = fe))
          : (fe = t[59]);
        let pe;
        t[60] !== g || t[61] !== fe
          ? ((pe = (0, Y.jsx)(J, { icon: g, children: fe })),
            (t[60] = g),
            (t[61] = fe),
            (t[62] = pe))
          : (pe = t[62]);
        let V;
        t[63] !== r.transparency ||
        t[64] !== oe ||
        t[65] !== B ||
        t[66] !== le ||
        t[67] !== de ||
        t[68] !== pe
          ? ((V = (0, Y.jsxs)(
              Et,
              {
                headerImage: r.transparency,
                title: ae,
                description: oe,
                children: [B, le, de, pe],
              },
              3,
            )),
            (t[63] = r.transparency),
            (t[64] = oe),
            (t[65] = B),
            (t[66] = le),
            (t[67] = de),
            (t[68] = pe),
            (t[69] = V))
          : (V = t[69]);
        let me;
        t[70] !== te || t[71] !== ie || t[72] !== V || t[73] !== k
          ? ((me = [k, te, ie, V]),
            (t[70] = te),
            (t[71] = ie),
            (t[72] = V),
            (t[73] = k),
            (t[74] = me))
          : (me = t[74]);
        let he = me,
          ge;
        t[75] !== m || t[76] !== d
          ? ((ge = (0, Y.jsx)(m, {
              className: q.adsFormatsOnboardingModalCloseButton,
              onClick: d,
            })),
            (t[75] = m),
            (t[76] = d),
            (t[77] = ge))
          : (ge = t[77]);
        let _e;
        t[78] !== n || t[79] !== he
          ? ((_e = he.map((e, t) =>
              (0, Y.jsx)(`div`, { hidden: n !== t, children: e }, t),
            )),
            (t[78] = n),
            (t[79] = he),
            (t[80] = _e))
          : (_e = t[80]);
        let ve;
        t[81] !== n || t[82] !== f || t[83] !== he.length
          ? ((ve = (0, Y.jsx)(jt, {
              count: he.length,
              activeIndex: n,
              onSelect: f,
            })),
            (t[81] = n),
            (t[82] = f),
            (t[83] = he.length),
            (t[84] = ve))
          : (ve = t[84]);
        let ye;
        return (
          t[85] !== ge || t[86] !== _e || t[87] !== ve
            ? ((ye = (0, Y.jsxs)(Y.Fragment, { children: [ge, _e, ve] })),
              (t[85] = ge),
              (t[86] = _e),
              (t[87] = ve),
              (t[88] = ye))
            : (ye = t[88]),
          ye
        );
      }),
      (jt = (e) => {
        "use forget";
        let t = (0, Dt.c)(7),
          { count: r, activeIndex: i, onSelect: a } = e,
          s = o(),
          c;
        t[0] === r
          ? (c = t[1])
          : ((c = Array.from({ length: r })), (t[0] = r), (t[1] = c));
        let l;
        return (
          t[2] !== i || t[3] !== s || t[4] !== a || t[5] !== c
            ? ((l = (0, Y.jsx)(`div`, {
                className: q.adsFormatsOnboardingSectionMarkersDiv,
                children: c.map((e, t) =>
                  (0, Y.jsx)(
                    `button`,
                    {
                      type: `button`,
                      className: n(
                        q.adsFormatsOnboardingSectionMarkersButton,
                        i === t
                          ? q.adsFormatsOnboardingSectionMarkersButton2
                          : q.adsFormatsOnboardingSectionMarkersButton3,
                      ),
                      "aria-label": s.formatMessage(
                        {
                          id: `/WtnCk`,
                          defaultMessage: `Go to section {sectionIndex}`,
                        },
                        { sectionIndex: t + 1 },
                      ),
                      onClick: () => a(t),
                    },
                    t,
                  ),
                ),
              })),
              (t[2] = i),
              (t[3] = s),
              (t[4] = a),
              (t[5] = c),
              (t[6] = l))
            : (l = t[6]),
          l
        );
      }),
      (Mt = (e) => {
        "use forget";
        let t = (0, Dt.c)(2),
          { isLastPage: n } = e,
          r;
        return (
          t[0] === n
            ? (r = t[1])
            : ((r = n
                ? (0, Y.jsx)(i, { id: `XWZUuk`, defaultMessage: `Done` })
                : (0, Y.jsx)(i, { id: `K5S/6O`, defaultMessage: `Next` })),
              (t[0] = n),
              (t[1] = r)),
          r
        );
      }));
  }))();
}
function Pt() {
  return (Pt = e(() => {
    (g(), h());
  }))();
}
function Ft() {
  return (Ft = e(() => {
    (g(), h());
  }))();
}
var It,
  Lt,
  Rt,
  zt,
  Bt,
  Vt,
  Ht,
  Ut,
  Wt,
  Gt,
  Kt,
  qt,
  Jt,
  Yt,
  Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  X;
function Tn() {
  return (Tn = e(() => {
    ((It = `_VfB2DQKsgs`),
      (Lt = `_GWzWu2pU2o`),
      (Rt = `_TzwQAROg67`),
      (zt = `_4m8Ib1eB15`),
      (Bt = `_IIunWGRn_0`),
      (Vt = `_tri3mWkv6w`),
      (Ht = `_yscmWkWXBo`),
      (Ut = `_0D93aOE_IH`),
      (Wt = `_QkwfbEPR-C`),
      (Gt = `_XImWR2l8vT`),
      (Kt = `_BXcFBXSHc4`),
      (qt = `_3pyHpsdnQg`),
      (Jt = `_j9JbmLndBc`),
      (Yt = `_mdNxbw-XXW`),
      (Xt = `_nFSr1x8M-Y`),
      (Zt = `_MEQdwmMn3X`),
      (Qt = `_db6T61b_uQ`),
      ($t = `_EVWqvK6s7s`),
      (en = `_vn33M31q7L`),
      (tn = `_aFmvcPsUT9`),
      (nn = `_BthawesRtM`),
      (rn = `_u80xFcv-5y`),
      (an = `_mEORboeove`),
      (on = `_MGsw8smErN`),
      (sn = `_F7-pXMs2NR`),
      (cn = `_dp-MKbSMw6`),
      (ln = `_s4nLtkgVNs`),
      (un = `_hbGArn4w6V`),
      (dn = `_EsVtEf-ad4`),
      (fn = `_GqUB9Vk5gs`),
      (pn = `_ZV8uXhxUjw`),
      (mn = `_P88UXhdVZA`),
      (hn = `_CBynP2j3Tk`),
      (gn = `_E-eRDFVSNQ`),
      (_n = `_t9R7bZstN-`),
      (vn = `_8yb7gAIylh`),
      (yn = `_BiSsNORWMX`),
      (bn = `_gRLEZJAFWT`),
      (xn = `_Mv4cubMeAt`),
      (Sn = `_Giqh-BWBP4`),
      (Cn = `_EJglQuNPYa`),
      (wn = `_4Dvq18Epma`),
      (X = {
        adsFormatsConsentModalDiv: It,
        adsFormatsConsentModalDiv2: Lt,
        adsFormatsConsentModalDiv3: Rt,
        adsFormatsConsentModalDiv4: zt,
        adsFormatsConsentModalDiv5: Bt,
        adsFormatsConsentModalDiv6: Vt,
        adsFormatsConsentModalH2: Ht,
        adsFormatsConsentModalP: Ut,
        adsFormatsConsentModalDiv7: Wt,
        adsFormatsConsentModalDiv8: Gt,
        adsFormatsConsentModalButton: Kt,
        adsFormatsConsentModalDiv9: qt,
        adsFormatsConsentModalDiv10: Jt,
        adsFormatsConsentModalDiv11: Yt,
        adsFormatsConsentModalDiv12: Xt,
        adsFormatsConsentModalDesktopArtworkDiv: Zt,
        adsFormatsConsentModalDesktopArtworkDiv2: Qt,
        adsFormatsConsentModalDesktopArtworkDiv3: $t,
        adsFormatsConsentModalDesktopArtworkDiv4: en,
        adsFormatsConsentModalDesktopArtworkDiv5: tn,
        adsFormatsConsentModalDesktopArtworkDiv6: nn,
        adsFormatsConsentModalDesktopArtworkDiv7: rn,
        adsFormatsConsentModalDesktopArtworkDiv8: an,
        adsFormatsConsentModalDesktopArtworkDiv9: on,
        adsFormatsConsentModalDesktopArtworkDiv10: sn,
        adsFormatsConsentModalDesktopArtworkImg: cn,
        adsFormatsConsentModalDesktopArtworkDiv11: ln,
        adsFormatsConsentModalDesktopArtworkDiv12: un,
        adsFormatsConsentModalDesktopArtworkDiv13: dn,
        adsFormatsLearnMoreLinkA: fn,
        adsFormatsConsentChoiceButtonButton: pn,
        adsFormatsConsentOptionLabel: mn,
        adsFormatsConsentOptionInput: hn,
        adsFormatsConsentOptionSpan: gn,
        adsFormatsConsentOptionSpan2: _n,
        adsFormatsConsentOptionSpan3: vn,
        adsFormatsConsentOptionSpan4: yn,
        adsFormatsConsentOptionSpan5: bn,
        adsFormatsConsentOptionSpan6: xn,
        adsFormatsConsentOptionSpan7: Sn,
        adsFormatsConsentOptionSpan8: Cn,
        adsFormatsConsentOptionSpan9: wn,
      }));
  }))();
}
function En(e) {
  "use forget";
  let t = (0, Fn.c)(40),
    {
      consentModalVariant: n,
      isTwoStepModal: r,
      isSaving: a,
      selection: s,
      onSelectionChange: c,
      onSave: l,
      firstAdImage: u,
      secondAdImage: d,
      Button: f,
    } = e,
    p = o(),
    m = (0, In.useId)(),
    h;
  t[0] !== n || t[1] !== p
    ? ((h = On(p, n)), (t[0] = n), (t[1] = p), (t[2] = h))
    : (h = t[2]);
  let g = h,
    _;
  t[3] !== n || t[4] !== p
    ? ((_ =
        n === `option_5`
          ? p.formatMessage({
              id: `bazaar.consentModal.personalized.title.option5`,
              defaultMessage: `Get personalized ads`,
            })
          : p.formatMessage({
              id: `bazaar.consentModal.personalized.title`,
              defaultMessage: `Personalized ads`,
            })),
      (t[3] = n),
      (t[4] = p),
      (t[5] = _))
    : (_ = t[5]);
  let v = _,
    y;
  t[6] !== n || t[7] !== p
    ? ((y =
        n === `option_5`
          ? p.formatMessage({
              id: `bazaar.consentModal.generic.title.option5`,
              defaultMessage: `Keep generic ads`,
            })
          : p.formatMessage({
              id: `bazaar.consentModal.generic.title`,
              defaultMessage: `Generic ads`,
            })),
      (t[6] = n),
      (t[7] = p),
      (t[8] = y))
    : (y = t[8]);
  let b = y,
    x;
  t[9] !== u || t[10] !== d
    ? ((x = (0, Z.jsx)(Dn, { firstAdImage: u, secondAdImage: d })),
      (t[9] = u),
      (t[10] = d),
      (t[11] = x))
    : (x = t[11]);
  let S = `${X.adsFormatsConsentModalDiv2} ${r ? X.adsFormatsConsentModalDiv3 : X.adsFormatsConsentModalDiv4}`,
    C = r ? X.adsFormatsConsentModalDiv5 : X.adsFormatsConsentModalDiv6,
    w;
  t[12] === g
    ? (w = t[13])
    : ((w = (0, Z.jsx)(`h2`, {
        className: X.adsFormatsConsentModalH2,
        children: g,
      })),
      (t[12] = g),
      (t[13] = w));
  let T;
  t[14] !== n || t[15] !== r
    ? ((T = r
        ? (0, Z.jsx)(`p`, {
            className: X.adsFormatsConsentModalP,
            children:
              n === `option_5`
                ? (0, Z.jsx)(i, {
                    id: `bazaar.consentModal.subtitle.option5`,
                    defaultMessage: `You can control this anytime in Settings.`,
                  })
                : (0, Z.jsx)(i, {
                    id: `bazaar.consentModal.subtitle`,
                    defaultMessage: `Choose whether to personalize ads you see. You can change your settings anytime.`,
                  }),
          })
        : null),
      (t[14] = n),
      (t[15] = r),
      (t[16] = T))
    : (T = t[16]);
  let E;
  t[17] !== C || t[18] !== w || t[19] !== T
    ? ((E = (0, Z.jsxs)(`div`, { className: C, children: [w, T] })),
      (t[17] = C),
      (t[18] = w),
      (t[19] = T),
      (t[20] = E))
    : (E = t[20]);
  let D;
  t[21] !== f ||
  t[22] !== n ||
  t[23] !== b ||
  t[24] !== p ||
  t[25] !== a ||
  t[26] !== r ||
  t[27] !== l ||
  t[28] !== c ||
  t[29] !== v ||
  t[30] !== m ||
  t[31] !== s
    ? ((D = r
        ? (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsxs)(`div`, {
                role: `radiogroup`,
                "aria-label": p.formatMessage({
                  id: `bazaar.consentModal.radioGroupLabel`,
                  defaultMessage: `Ad personalization choice`,
                }),
                className: X.adsFormatsConsentModalDiv7,
                children: [
                  (0, Z.jsx)(Pn, {
                    ariaLabel: v,
                    name: m,
                    value: `personalized`,
                    checked: s === `personalized`,
                    onChange: c,
                    title: v,
                    description: (0, Z.jsx)(kn, { variant: n }),
                  }),
                  (0, Z.jsx)(Pn, {
                    ariaLabel: b,
                    name: m,
                    value: `generic`,
                    checked: s === `generic`,
                    onChange: c,
                    title: b,
                    description:
                      n === `option_5`
                        ? (0, Z.jsx)(i, {
                            id: `bazaar.consentModal.generic.description.option5`,
                            defaultMessage: `You’ll continue seeing ads based on limited information like location, time of day, topic of your current chat, and device type. Ads may be less relevant to you.`,
                          })
                        : (0, Z.jsx)(i, {
                            id: `bazaar.consentModal.generic.description`,
                            defaultMessage: `See ads based on limited information like location, time of day, current conversation, and device type. Ads may be less relevant to you.`,
                          }),
                  }),
                ],
              }),
              (0, Z.jsx)(`div`, {
                className: X.adsFormatsConsentModalDiv8,
                children: (0, Z.jsx)(f, {
                  as: `button`,
                  color: `primary`,
                  size: `large`,
                  loading: a,
                  disabled: s == null,
                  onClick: () => {
                    s != null && l(s);
                  },
                  className: X.adsFormatsConsentModalButton,
                  children: (0, Z.jsx)(i, {
                    id: `bazaar.consentModal.save`,
                    defaultMessage: `Save`,
                  }),
                }),
              }),
            ],
          })
        : (0, Z.jsxs)(Z.Fragment, {
            children: [
              (0, Z.jsxs)(`div`, {
                className: `${X.adsFormatsConsentModalDiv9} ${n === `option_4` ? X.adsFormatsConsentModalDiv10 : X.adsFormatsConsentModalDiv11}`,
                children: [
                  (0, Z.jsx)(`p`, { children: (0, Z.jsx)(An, { variant: n }) }),
                  (0, Z.jsx)(`p`, {
                    children: (0, Z.jsx)(i, {
                      id: `bazaar.consentModal.oneStep.conversationsPrivate`,
                      defaultMessage: `Your conversations are never shared with advertisers. You can change this any time.`,
                    }),
                  }),
                ],
              }),
              (0, Z.jsxs)(`div`, {
                className: X.adsFormatsConsentModalDiv12,
                children: [
                  (0, Z.jsx)(Mn, {
                    Button: f,
                    choice: `personalized`,
                    isSaving: a,
                    onClick: l,
                    variant: n,
                  }),
                  (0, Z.jsx)(Mn, {
                    Button: f,
                    choice: `generic`,
                    isSaving: a,
                    onClick: l,
                    variant: n,
                  }),
                ],
              }),
            ],
          })),
      (t[21] = f),
      (t[22] = n),
      (t[23] = b),
      (t[24] = p),
      (t[25] = a),
      (t[26] = r),
      (t[27] = l),
      (t[28] = c),
      (t[29] = v),
      (t[30] = m),
      (t[31] = s),
      (t[32] = D))
    : (D = t[32]);
  let O;
  t[33] !== D || t[34] !== S || t[35] !== E
    ? ((O = (0, Z.jsxs)(`div`, { className: S, children: [E, D] })),
      (t[33] = D),
      (t[34] = S),
      (t[35] = E),
      (t[36] = O))
    : (O = t[36]);
  let k;
  return (
    t[37] !== O || t[38] !== x
      ? ((k = (0, Z.jsxs)(`div`, {
          className: X.adsFormatsConsentModalDiv,
          children: [x, O],
        })),
        (t[37] = O),
        (t[38] = x),
        (t[39] = k))
      : (k = t[39]),
    k
  );
}
function Dn(e) {
  let t = (0, Fn.c)(12),
    { firstAdImage: n, secondAdImage: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = (0, Z.jsx)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv2,
      })),
      (t[0] = i))
    : (i = t[0]);
  let a;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Z.jsx)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv3,
        children: (0, Z.jsx)(`div`, {
          className: X.adsFormatsConsentModalDesktopArtworkDiv4,
          children: (0, Z.jsx)(`div`, {
            className: X.adsFormatsConsentModalDesktopArtworkDiv5,
          }),
        }),
      })),
      (t[1] = a))
    : (a = t[1]);
  let o;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Z.jsxs)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv7,
        children: [
          (0, Z.jsx)(`div`, {
            className: X.adsFormatsConsentModalDesktopArtworkDiv8,
          }),
          (0, Z.jsx)(`div`, {
            className: X.adsFormatsConsentModalDesktopArtworkDiv9,
          }),
          (0, Z.jsx)(`div`, {
            className: X.adsFormatsConsentModalDesktopArtworkDiv10,
          }),
        ],
      })),
      (t[2] = o))
    : (o = t[2]);
  let s;
  t[3] === n
    ? (s = t[4])
    : ((s = (0, Z.jsxs)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv6,
        children: [
          o,
          (0, Z.jsx)(`img`, {
            src: n,
            alt: ``,
            draggable: !1,
            className: X.adsFormatsConsentModalDesktopArtworkImg,
          }),
        ],
      })),
      (t[3] = n),
      (t[4] = s));
  let c;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, Z.jsx)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv11,
        children: (0, Z.jsx)(`div`, {
          className: X.adsFormatsConsentModalDesktopArtworkDiv12,
        }),
      })),
      (t[5] = c))
    : (c = t[5]);
  let l;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, Z.jsxs)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv7,
        children: [
          (0, Z.jsx)(`div`, {
            className: X.adsFormatsConsentModalDesktopArtworkDiv8,
          }),
          (0, Z.jsx)(`div`, {
            className: X.adsFormatsConsentModalDesktopArtworkDiv9,
          }),
        ],
      })),
      (t[6] = l))
    : (l = t[6]);
  let u;
  t[7] === r
    ? (u = t[8])
    : ((u = (0, Z.jsxs)(`div`, {
        className: X.adsFormatsConsentModalDesktopArtworkDiv13,
        children: [
          l,
          (0, Z.jsx)(`img`, {
            src: r,
            alt: ``,
            draggable: !1,
            className: X.adsFormatsConsentModalDesktopArtworkImg,
          }),
        ],
      })),
      (t[7] = r),
      (t[8] = u));
  let d;
  return (
    t[9] !== s || t[10] !== u
      ? ((d = (0, Z.jsxs)(`div`, {
          className: X.adsFormatsConsentModalDesktopArtworkDiv,
          children: [i, a, s, c, u],
        })),
        (t[9] = s),
        (t[10] = u),
        (t[11] = d))
      : (d = t[11]),
    d
  );
}
function On(e, t) {
  return t === `option_5`
    ? e.formatMessage({
        id: `bazaar.consentModal.title.option5`,
        defaultMessage: `Make ads more relevant for you`,
      })
    : t === `option_2`
      ? e.formatMessage({
          id: `bazaar.consentModal.title.control`,
          defaultMessage: `You control your ads experience`,
        })
      : e.formatMessage({
          id: `bazaar.consentModal.title`,
          defaultMessage: `Make ads relevant for you`,
        });
}
function kn(e) {
  let t = (0, Fn.c)(2),
    { variant: n } = e;
  if (n === `option_5`) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Z.jsx)(i, {
            id: `bazaar.consentModal.personalized.description.option5`,
            defaultMessage: `You’ll see more relevant ads based on your activity and preferences. Your chats will remain private and will never be shared with advertisers. <link>Learn more</link>.`,
            values: { link: jn },
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let r;
  return (
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((r = (0, Z.jsx)(i, {
          id: `bazaar.consentModal.personalized.description`,
          defaultMessage: `See relevant ads based on your conversations, interactions, and preferences. Your conversations stay private and are never shared with advertisers. <link>Learn more</link>.`,
          values: { link: jn },
        })),
        (t[1] = r))
      : (r = t[1]),
    r
  );
}
function An(e) {
  let t = (0, Fn.c)(2),
    { variant: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r =
          n === `option_4`
            ? (0, Z.jsx)(i, {
                id: `bazaar.consentModal.oneStep.personalizedGeneric.description`,
                defaultMessage: `Allow OpenAI to use information about your conversations, interactions, and preferences across ChatGPT and our services to show you personalized ads instead of generic ads. <link>Learn more</link>.`,
                values: { link: jn },
              })
            : (0, Z.jsx)(i, {
                id: `bazaar.consentModal.oneStep.allow.description`,
                defaultMessage: `To show more relevant ads, allow OpenAI to use information about your conversations, interactions, and preferences across ChatGPT and our services to personalize the ads you see. <link>Learn more</link>.`,
                values: { link: jn },
              })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
function jn(e) {
  let t = (0, Fn.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, Z.jsx)(`a`, {
          href: y,
          target: `_blank`,
          rel: `noreferrer noopener`,
          className: X.adsFormatsLearnMoreLinkA,
          children: e,
        })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Mn(e) {
  "use forget";
  let t = (0, Fn.c)(11),
    { Button: n, choice: r, isSaving: i, onClick: a, variant: o } = e,
    s;
  t[0] !== r || t[1] !== a
    ? ((s = () => a(r)), (t[0] = r), (t[1] = a), (t[2] = s))
    : (s = t[2]);
  let c;
  t[3] !== r || t[4] !== o
    ? ((c = (0, Z.jsx)(Nn, { choice: r, variant: o })),
      (t[3] = r),
      (t[4] = o),
      (t[5] = c))
    : (c = t[5]);
  let l;
  return (
    t[6] !== n || t[7] !== i || t[8] !== s || t[9] !== c
      ? ((l = (0, Z.jsx)(n, {
          as: `button`,
          color: `secondary`,
          size: `large`,
          fullWidth: !0,
          loading: i,
          disabled: i,
          onClick: s,
          className: X.adsFormatsConsentChoiceButtonButton,
          children: c,
        })),
        (t[6] = n),
        (t[7] = i),
        (t[8] = s),
        (t[9] = c),
        (t[10] = l))
      : (l = t[10]),
    l
  );
}
function Nn(e) {
  let t = (0, Fn.c)(4),
    { choice: n, variant: r } = e;
  if (r === `option_4`) {
    let e;
    return (
      t[0] === n
        ? (e = t[1])
        : ((e =
            n === `personalized`
              ? (0, Z.jsx)(i, {
                  id: `bazaar.consentModal.oneStep.personalizedGeneric.personalized`,
                  defaultMessage: `Continue with personalized ads`,
                })
              : (0, Z.jsx)(i, {
                  id: `bazaar.consentModal.oneStep.personalizedGeneric.generic`,
                  defaultMessage: `Continue with generic ads`,
                })),
          (t[0] = n),
          (t[1] = e)),
      e
    );
  }
  let a;
  return (
    t[2] === n
      ? (a = t[3])
      : ((a =
          n === `personalized`
            ? (0, Z.jsx)(i, {
                id: `bazaar.consentModal.oneStep.allow.personalized`,
                defaultMessage: `Allow`,
              })
            : (0, Z.jsx)(i, {
                id: `bazaar.consentModal.oneStep.allow.generic`,
                defaultMessage: `Don’t allow`,
              })),
        (t[2] = n),
        (t[3] = a)),
    a
  );
}
function Pn(e) {
  "use forget";
  let t = (0, Fn.c)(25),
    {
      ariaLabel: n,
      checked: r,
      description: i,
      name: a,
      onChange: o,
      title: s,
      value: c,
    } = e,
    l;
  t[0] !== o || t[1] !== c
    ? ((l = () => o(c)), (t[0] = o), (t[1] = c), (t[2] = l))
    : (l = t[2]);
  let u;
  t[3] !== r || t[4] !== a || t[5] !== l || t[6] !== c
    ? ((u = (0, Z.jsx)(`input`, {
        type: `radio`,
        name: a,
        value: c,
        checked: r,
        onChange: l,
        className: X.adsFormatsConsentOptionInput,
      })),
      (t[3] = r),
      (t[4] = a),
      (t[5] = l),
      (t[6] = c),
      (t[7] = u))
    : (u = t[7]);
  let d = `${X.adsFormatsConsentOptionSpan} ${r ? X.adsFormatsConsentOptionSpan2 : X.adsFormatsConsentOptionSpan3}`,
    f = `${X.adsFormatsConsentOptionSpan4} ${r ? X.adsFormatsConsentOptionSpan5 : X.adsFormatsConsentOptionSpan6}`,
    p;
  t[8] === f
    ? (p = t[9])
    : ((p = (0, Z.jsx)(`span`, { className: f })), (t[8] = f), (t[9] = p));
  let m;
  t[10] !== d || t[11] !== p
    ? ((m = (0, Z.jsx)(`span`, { className: d, children: p })),
      (t[10] = d),
      (t[11] = p),
      (t[12] = m))
    : (m = t[12]);
  let h;
  t[13] === s
    ? (h = t[14])
    : ((h = (0, Z.jsx)(`span`, {
        className: X.adsFormatsConsentOptionSpan8,
        children: s,
      })),
      (t[13] = s),
      (t[14] = h));
  let g;
  t[15] === i
    ? (g = t[16])
    : ((g = (0, Z.jsx)(`span`, {
        className: X.adsFormatsConsentOptionSpan9,
        children: i,
      })),
      (t[15] = i),
      (t[16] = g));
  let _;
  t[17] !== h || t[18] !== g
    ? ((_ = (0, Z.jsxs)(`span`, {
        className: X.adsFormatsConsentOptionSpan7,
        children: [h, g],
      })),
      (t[17] = h),
      (t[18] = g),
      (t[19] = _))
    : (_ = t[19]);
  let v;
  return (
    t[20] !== n || t[21] !== u || t[22] !== m || t[23] !== _
      ? ((v = (0, Z.jsxs)(`label`, {
          "aria-label": n,
          className: X.adsFormatsConsentOptionLabel,
          children: [u, m, _],
        })),
        (t[20] = n),
        (t[21] = u),
        (t[22] = m),
        (t[23] = _),
        (t[24] = v))
      : (v = t[24]),
    v
  );
}
var Fn, In, Z;
function Ln() {
  return (Ln = e(() => {
    ((Fn = g()), (In = p()), a(), b(), Tn(), (Z = h()));
  }))();
}
var Rn, zn;
function Bn() {
  return (Bn = e(() => {
    ((Rn = `_bGgLTOnvLu`), (zn = { adsFormatsAdSelectionConfigRoot: Rn }));
  }))();
}
function Vn({
  ads: e,
  onAdvance: t,
  onClose: n,
  selectedAdToken: r,
  setSelectedAdToken: a,
  title: o,
  primitives: s,
}) {
  let {
    Button: c,
    Header: l,
    RadioRoot: u,
    RadioItem: d,
    RadioIndicator: f,
  } = s;
  return {
    body: (0, Q.jsxs)(Q.Fragment, {
      children: [
        (0, Q.jsx)(l, {
          header: (0, Q.jsx)(i, {
            id: `bazaar.reportAdModal.selectAd.header`,
            defaultMessage: `Please tell us which ad you want to report`,
          }),
        }),
        (0, Q.jsx)(u, {
          value: r,
          onValueChange: a,
          className: zn.adsFormatsAdSelectionConfigRoot,
          children: e.map((e, t) =>
            (0, Q.jsx)(
              d,
              {
                value: e.adDataToken,
                checked: r === e.adDataToken,
                onSelect: () => a(e.adDataToken),
                label:
                  e.displayName ||
                  (0, Q.jsx)(i, {
                    id: `bazaar.reportAdModal.selectAd.fallbackLabel`,
                    defaultMessage: `Ad {position}`,
                    values: { position: t + 1 },
                  }),
                children: (0, Q.jsx)(f, {}),
              },
              e.adDataToken,
            ),
          ),
        }),
      ],
    }),
    primaryButton: (0, Q.jsx)(c, {
      color: `primary`,
      onClick: t,
      disabled: !r,
      children: (0, Q.jsx)(i, { id: `vS+mDE`, defaultMessage: `Next` }),
    }),
    secondaryButton: (0, Q.jsx)(c, {
      color: `secondary`,
      onClick: n,
      children: (0, Q.jsx)(i, { id: `03LewM`, defaultMessage: `Cancel` }),
    }),
    title: o,
  };
}
var Q;
function Hn() {
  return (Hn = e(() => {
    (a(), Bn(), (Q = h()));
  }))();
}
function Un() {
  return (Un = e(() => {
    h();
  }))();
}
function Wn() {
  return (Wn = e(() => {
    (ie(), V(), Fe(), Qe(), st(), Nt(), Pt(), Ft(), Ln(), Hn(), Un());
  }))();
}
var Gn, Kn;
function qn() {
  return (qn = e(() => {
    ((Gn = `_scope_161pk_5`), (Kn = { scope: Gn }));
  }))();
}
function Jn(e) {
  let i = (0, Zn.c)(20),
    { title: a, children: o, footer: c, onClose: u, pending: f } = e,
    p = f !== void 0 && f,
    h = v() && `dark`,
    g;
  i[0] === h ? (g = i[1]) : ((g = n(Kn.scope, h)), (i[0] = h), (i[1] = g));
  let _;
  i[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = { "aria-describedby": void 0 }), (i[2] = _))
    : (_ = i[2]);
  let y;
  i[3] !== u || i[4] !== p
    ? ((y = (e) => {
        !e && !p && u();
      }),
      (i[3] = u),
      (i[4] = p),
      (i[5] = y))
    : (y = i[5]);
  let b;
  i[6] === a
    ? (b = i[7])
    : ((b = (0, $.jsx)(r, {
        children: (0, $.jsx)(t, {
          title: (0, $.jsx)(m, { children: a }),
          titleSize: `dialog`,
        }),
      })),
      (i[6] = a),
      (i[7] = b));
  let x;
  i[8] === o
    ? (x = i[9])
    : ((x = (0, $.jsx)(r, { children: o })), (i[8] = o), (i[9] = x));
  let S;
  i[10] === c
    ? (S = i[11])
    : ((S = (0, $.jsx)(r, { children: (0, $.jsx)(l, { children: c }) })),
      (i[10] = c),
      (i[11] = S));
  let C;
  i[12] !== b || i[13] !== x || i[14] !== S
    ? ((C = (0, $.jsxs)(s, { className: `gap-4`, children: [b, x, S] })),
      (i[12] = b),
      (i[13] = x),
      (i[14] = S),
      (i[15] = C))
    : (C = i[15]);
  let w;
  return (
    i[16] !== g || i[17] !== y || i[18] !== C
      ? ((w = (0, $.jsx)(d, {
          open: !0,
          variant: `chatgpt`,
          size: `wide`,
          contentClassName: g,
          contentProps: _,
          onOpenChange: y,
          children: C,
        })),
        (i[16] = g),
        (i[17] = y),
        (i[18] = C),
        (i[19] = w))
      : (w = i[19]),
    w
  );
}
function Yn() {
  let e = (0, Zn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`p`, {
          role: `alert`,
          className: `text-sm text-codex-description`,
          children: (0, $.jsx)(i, {
            id: `chatgpt.ads.controls.actionUnavailable`,
            defaultMessage: `We couldn’t complete this action. Please try again later`,
            description: `Error shown in an advertisement control dialog when a server action fails or cannot be safely attributed to the displayed ad. It does not indicate that feedback or a report was submitted.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
function Xn() {
  let e = (0, Zn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(`p`, {
          role: `status`,
          className: `text-sm text-codex-description`,
          children: (0, $.jsx)(i, {
            id: `chatgpt.ads.controls.loading`,
            defaultMessage: `Loading…`,
            description: `Status in an advertisement control dialog while its server-owned settings or disclosure are loading.`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Zn, $;
function Qn() {
  return (Qn = e(() => {
    ((Zn = g()), c(), a(), _(), u(), f(), qn(), ($ = h()));
  }))();
}
export {
  re as A,
  Pe as C,
  V as D,
  le as E,
  ee as O,
  Qe as S,
  pe as T,
  Nt as _,
  qn as a,
  Ye as b,
  Vn as c,
  On as d,
  Ln as f,
  At as g,
  Mt as h,
  Qn as i,
  ie as j,
  ne as k,
  Hn as l,
  Ot as m,
  Yn as n,
  Kn as o,
  kt as p,
  Xn as r,
  Wn as s,
  Jn as t,
  En as u,
  ot as v,
  Fe as w,
  Je as x,
  st as y,
};
//# sourceMappingURL=control-dialog-e570c5e51b56.js.map
