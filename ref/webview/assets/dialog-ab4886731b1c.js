import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $3 as t,
  BS as n,
  Bvt as r,
  Din as i,
  FE as a,
  G8 as o,
  GJt as ee,
  GS as te,
  Gvt as s,
  IE as c,
  KJt as l,
  KS as u,
  ME as d,
  MKt as f,
  Nin as p,
  Oin as m,
  PE as h,
  Q3 as ne,
  QJt as re,
  QT as g,
  Rin as ie,
  UPt as _,
  US as ae,
  VS as v,
  XT as oe,
  XUt as se,
  YPt as ce,
  YS as y,
  ZJt as b,
  _Yt as le,
  cfn as x,
  dYt as ue,
  eC as de,
  eln as S,
  f7t as C,
  gYt as w,
  j5 as fe,
  m7t as pe,
  ret as me,
  sfn as T,
  tC as E,
  uYt as D,
  vtt as O,
} from "./app-shared-122c56612a72.js";
import {
  Fvt as he,
  Hvt as k,
  Uln as A,
  Uvt as j,
  Vln as M,
  Vvt as ge,
  bX as N,
  eyn as P,
  tyn as _e,
  yX as ve,
  zvt as F,
} from "./app-initial-69cd8dbddec5.js";
import {
  _ as ye,
  g as be,
  t as I,
  v as xe,
  y as Se,
} from "./src-fedac4a6fc4d.js";
import { n as L, t as Ce } from "./linkedin-106908054055.js";
import { n as R, t as we } from "./twitter-a07b5b990006.js";
import {
  a as Te,
  i as Ee,
  n as z,
  o as B,
  r as De,
  s as Oe,
  t as ke,
  u as V,
} from "./username-validation-ce0f39e9eb31.js";
function Ae(e) {
  let t = (0, U.c)(3),
    { page: n } = e,
    r = F(n.display_settings),
    i =
      r.showUsageStatistics ||
      r.showInsights ||
      (r.showActivityGraph &&
        n.workspace_display_settings?.activity_enabled !== !1)
        ? `yes`
        : `no`,
    a = r.showTopPlugins && n.top_plugins != null ? `yes` : `no`,
    o;
  return (
    t[0] !== i || t[1] !== a
      ? ((o = (0, W.jsx)(p, {
          id: `profile.sharing.public.includedSectionGroupsWithHelp`,
          defaultMessage: `Includes your profile details{usage, select, yes {, usage} other {}}{plugins, select, yes {, plugins} other {}} and showcase. <link>Learn more</link>`,
          description: `Supporting sentence below Anyone with a link in the personal profile sharing dialog, describing what visitors can see. Profile details (name, username, photo, bio) and showcase (featured sites and skills) are always included. The usage selector is yes when any usage statistics, activity graph, or usage insights section is shared, otherwise no. The plugins selector is yes when most-used plugins are shared, otherwise no. The link opens a Help Center article about profiles. Keep the category names short. Translate the complete sentence and adapt punctuation or order as needed for all four combinations, including when both optional categories are absent.`,
          values: { usage: i, plugins: a, link: H },
        })),
        (t[0] = i),
        (t[1] = a),
        (t[2] = o))
      : (o = t[2]),
    o
  );
}
function H(e) {
  return (0, W.jsx)(M, {
    appearance: `secondary`,
    href: `https://help.openai.com/articles/20001539`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
    children: e,
  });
}
var U, W;
function G() {
  return (G = e(() => {
    ((U = T()), m(), A(), k(), (W = S()));
  }))();
}
function K(e) {
  let i = (0, je.c)(52),
    {
      accountId: s,
      userId: c,
      username: l,
      imageUrl: f,
      isWorkspace: m,
      onClose: h,
    } = e,
    g = pe(ee),
    _ = ie(),
    v = le(),
    y = j(s, c),
    b;
  i[0] !== s || i[1] !== l || i[2] !== c
    ? ((b = j(s, c, l)), (i[0] = s), (i[1] = l), (i[2] = c), (i[3] = b))
    : (b = i[3]);
  let { data: x, isError: S, refetch: C } = ue(b),
    w;
  i[4] !== x || i[5] !== g
    ? ((w = Oe(g, x)), (i[4] = x), (i[5] = g), (i[6] = w))
    : (w = i[6]);
  let T = w,
    [E, D] = (0, q.useState)(!1),
    [O, k] = (0, q.useState)(!1),
    A = (0, q.useRef)(!1),
    M = JSON.stringify(y.queryKey),
    N;
  i[7] === M ? (N = i[8]) : ((N = { id: M }), (i[7] = M), (i[8] = N));
  let P;
  i[9] !== T || i[10] !== v || i[11] !== y
    ? ((P = async () => (await v.cancelQueries({ queryKey: y.queryKey }), T)),
      (i[9] = T),
      (i[10] = v),
      (i[11] = y),
      (i[12] = P))
    : (P = i[12]);
  let F;
  i[13] === s
    ? (F = i[14])
    : ((F = (e) =>
        r.safePatch(`/profiles/me`, {
          additionalHeaders: { "ChatGPT-Account-ID": s },
          requestBody: { profile_visibility: e },
        })),
      (i[13] = s),
      (i[14] = F));
  let I;
  i[15] !== v || i[16] !== y || i[17] !== g
    ? ((I = (e, t, n) => {
        (n?.saved(t),
          v.setQueriesData({ queryKey: y.queryKey }, (e) =>
            e == null || !e.is_self
              ? e
              : {
                  ...e,
                  page: {
                    ...e.page,
                    visibility: { ...e.page.visibility, value: t },
                  },
                },
          ),
          g.get(ce).success(
            (0, J.jsx)(p, {
              id: `profile.sharing.visibilityUpdated`,
              defaultMessage: `Visibility updated`,
              description: `Success toast after the profile visibility setting has been saved`,
            }),
            { variant: `successNeutral`, hasCloseButton: !1 },
          ));
      }),
      (i[15] = v),
      (i[16] = y),
      (i[17] = g),
      (i[18] = I))
    : (I = i[18]);
  let L;
  i[19] !== N || i[20] !== P || i[21] !== F || i[22] !== I
    ? ((L = { scope: N, onMutate: P, mutationFn: F, onSuccess: I }),
      (i[19] = N),
      (i[20] = P),
      (i[21] = F),
      (i[22] = I),
      (i[23] = L))
    : (L = i[23]);
  let { mutate: R, isPending: z, isError: B, variables: V } = re(L),
    H = x?.profile_details.username ?? null,
    U;
  i[24] === H ? (U = i[25]) : ((U = De(H)), (i[24] = H), (i[25] = U));
  let W = U,
    G;
  i[26] === H ? (G = i[27]) : ((G = ke(H)), (i[26] = H), (i[27] = G));
  let K = G,
    X = x?.page.visibility,
    Z =
      H && W && (m || X?.value === `public`)
        ? `https://chatgpt.com/u/${encodeURIComponent(H)}`
        : null,
    Q;
  i[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Q = (0, J.jsx)(u, {
        children: (0, J.jsx)(te, {
          title: (0, J.jsx)(de, {
            children: (0, J.jsx)(p, {
              id: `profile.sharing.title`,
              defaultMessage: `Share your profile`,
              description: `Title of the dialog for choosing who can view your profile and copying or sharing its link`,
            }),
          }),
        }),
      })),
      (i[28] = Q))
    : (Q = i[28]);
  let $;
  return (
    i[29] !== T ||
    i[30] !== K ||
    i[31] !== E ||
    i[32] !== O ||
    i[33] !== f ||
    i[34] !== _ ||
    i[35] !== S ||
    i[36] !== z ||
    i[37] !== B ||
    i[38] !== W ||
    i[39] !== m ||
    i[40] !== R ||
    i[41] !== h ||
    i[42] !== x ||
    i[43] !== C ||
    i[44] !== D ||
    i[45] !== k ||
    i[46] !== Z ||
    i[47] !== c ||
    i[48] !== H ||
    i[49] !== V ||
    i[50] !== X
      ? (($ = (0, J.jsxs)(ae, {
          className: `select-none`,
          size: `viewport`,
          children: [
            Q,
            (0, J.jsx)(u, {
              spacing: `large`,
              children:
                x == null
                  ? (0, J.jsx)(`div`, {
                      className: `flex flex-col gap-2 text-sm`,
                      children: S
                        ? (0, J.jsxs)(J.Fragment, {
                            children: [
                              (0, J.jsx)(`div`, {
                                role: `alert`,
                                children: (0, J.jsx)(p, {
                                  id: `profile.sharing.loadError`,
                                  defaultMessage: `Couldn’t load sharing settings`,
                                  description: `Error in the profile sharing dialog when permissions could not be loaded`,
                                }),
                              }),
                              (0, J.jsx)(d, {
                                color: `secondary`,
                                onClick: () => void C(),
                                children: (0, J.jsx)(p, {
                                  id: `profile.sharing.retry`,
                                  defaultMessage: `Try again`,
                                  description: `Button to retry loading profile sharing settings`,
                                }),
                              }),
                            ],
                          })
                        : (0, J.jsxs)(`div`, {
                            role: `status`,
                            children: [
                              (0, J.jsx)(a, {}),
                              (0, J.jsx)(`span`, {
                                className: `sr-only`,
                                children: (0, J.jsx)(p, {
                                  id: `profile.sharing.loading`,
                                  defaultMessage: `Loading sharing settings`,
                                  description: `Accessible status while profile sharing permissions load`,
                                }),
                              }),
                            ],
                          }),
                    })
                  : (0, J.jsx)(xe, {
                      thumbnailLabel: (0, J.jsx)(p, {
                        id: `profile.sharing.thumbnail`,
                        defaultMessage: `Profile thumbnail`,
                        description: `Label above a preview of the person's profile photo and chosen photo shape in the profile sharing dialog`,
                      }),
                      thumbnail: (0, J.jsx)(ve, {
                        alt: ``,
                        colorKey: c,
                        name:
                          x.profile_details.display_name ??
                          (H == null ? null : he(H).localUsername),
                        shape: ge(x.profile_details.photo_frame_style),
                        size: `profile`,
                        src: f,
                      }),
                      workspaceNotice: m
                        ? (0, J.jsx)(p, {
                            id: `profile.sharing.workspaceVisibility`,
                            defaultMessage: `Your workspace profile is only visible to members of this workspace`,
                            description: `Explanation in the profile sharing dialog that only members of the current workspace can view this profile`,
                          })
                        : null,
                      audienceLabel: (0, J.jsx)(p, {
                        id: `profile.sharing.audience`,
                        defaultMessage: `Who can see your profile`,
                        description: `Heading above audience choices in the profile sharing dialog. The choices determine who can view this profile.`,
                      }),
                      renderAudienceOption: (e) =>
                        (0, J.jsxs)(
                          `div`,
                          {
                            className: `flex flex-col`,
                            children: [
                              (0, J.jsx)(d, {
                                "aria-describedby":
                                  e === `public`
                                    ? `profile-sharing-public-description`
                                    : void 0,
                                "aria-pressed": X?.value === e,
                                color:
                                  e === `public` && X?.value === e
                                    ? `ghostAccentSubtle`
                                    : `ghostSubtle`,
                                disabled:
                                  !x.is_self ||
                                  !x.can_edit ||
                                  !X?.can_edit ||
                                  !X.selectable_options?.includes(e) ||
                                  (e === `public` && !W) ||
                                  z,
                                className: `-mx-2`,
                                radius: `large`,
                                size: `settingsOption`,
                                onClick: () => {
                                  e !== X?.value && (T?.selected(e), R(e));
                                },
                                children: (0, J.jsxs)(be, {
                                  icon:
                                    e === `private`
                                      ? (0, J.jsx)(fe, {})
                                      : (0, J.jsx)(o, {}),
                                  label: (0, J.jsx)(p, { ...Y[e] }),
                                  isPublicSelected:
                                    e === `public` && X?.value === e,
                                  children: [
                                    z && V === e && (0, J.jsx)(a, {}),
                                    X?.value === e &&
                                      (0, J.jsx)(t, {
                                        className: `text-default`,
                                      }),
                                  ],
                                }),
                              }),
                              e === `public` &&
                                (0, J.jsx)(ye, {
                                  id: `profile-sharing-public-description`,
                                  children: (0, J.jsx)(Ae, { page: x.page }),
                                }),
                            ],
                          },
                          e,
                        ),
                      feedback: (0, J.jsxs)(J.Fragment, {
                        children: [
                          !m &&
                            X?.restriction_reason === `enterprise_membership` &&
                            (0, J.jsx)(`p`, {
                              className: `text-sm text-secondary`,
                              children: (0, J.jsx)(p, {
                                id: `profile.sharing.enterpriseMembershipRestriction`,
                                defaultMessage: `Sharing your personal profile is disabled because you’re a member of an Enterprise workspace`,
                                description: `Explanation in the profile sharing dialog when Enterprise workspace membership prevents the user from sharing their personal profile`,
                              }),
                            }),
                          K != null &&
                            (0, J.jsx)(`div`, {
                              className: `text-sm text-danger`,
                              role: `alert`,
                              children: (0, J.jsx)(p, {
                                ...Ee.blockedSuffix,
                                values: { suffix: K },
                              }),
                            }),
                          B &&
                            (0, J.jsx)(`div`, {
                              className: `text-sm text-danger`,
                              role: `alert`,
                              children: (0, J.jsx)(p, {
                                id: `profile.sharing.saveError`,
                                defaultMessage: `Couldn’t update visibility. Try again`,
                                description: `Error after saving profile visibility fails; the previous audience remains selected`,
                              }),
                            }),
                        ],
                      }),
                      copyLink:
                        Z == null
                          ? null
                          : (0, J.jsx)(d, {
                              "aria-label": _.formatMessage({
                                id: `profile.sharing.copyLink`,
                                defaultMessage: `Copy profile link`,
                                description: `Button to copy the displayed profile URL to the clipboard`,
                              }),
                              "aria-busy": O || void 0,
                              "aria-disabled": O || E || void 0,
                              color: `secondary`,
                              size: `toolbar`,
                              onClick: () => {
                                A.current ||
                                  E ||
                                  ((A.current = !0),
                                  k(!0),
                                  T?.copyClicked(),
                                  n(Z).then((e) => {
                                    ((A.current = !1),
                                      k(!1),
                                      D(e),
                                      T?.copied(e),
                                      e && setTimeout(() => D(!1), 2e3));
                                  }));
                              },
                              children: (0, J.jsx)(Se, {
                                url: Z,
                                children: E
                                  ? (0, J.jsxs)(`span`, {
                                      className: `flex items-center gap-1`,
                                      role: `status`,
                                      children: [
                                        (0, J.jsx)(ne, {}),
                                        (0, J.jsx)(p, {
                                          id: `profile.sharing.copied`,
                                          defaultMessage: `Copied`,
                                          description: `Confirmation after the profile link has been copied successfully`,
                                        }),
                                      ],
                                    })
                                  : (0, J.jsx)(me, {}),
                              }),
                            }),
                      socialActions:
                        Z == null || m
                          ? null
                          : [
                              {
                                label: Y.x,
                                Icon: we,
                                url: `https://x.com/intent/post`,
                                destination: `x`,
                              },
                              {
                                label: Y.linkedin,
                                Icon: Ce,
                                url: `https://www.linkedin.com/sharing/share-offsite/`,
                                destination: `linkedin`,
                              },
                              {
                                label: Y.reddit,
                                Icon: Te,
                                url: `https://www.reddit.com/submit`,
                                destination: `reddit`,
                              },
                            ].map((e) => {
                              let {
                                label: t,
                                Icon: n,
                                url: r,
                                destination: i,
                              } = e;
                              return (0, J.jsx)(
                                oe,
                                {
                                  cloneCustomTrigger: !0,
                                  tooltipContent: (0, J.jsx)(p, { ...t }),
                                  children: (0, J.jsx)(d, {
                                    className: `min-w-0 flex-1 justify-center`,
                                    "aria-label": _.formatMessage(t),
                                    color: `outline`,
                                    radius: `full`,
                                    size: `dialogGhost`,
                                    onClick: (e) => {
                                      (T?.shared(
                                        i,
                                        se.CODEX_PROFILE_SHARING_RESULT_CLICKED,
                                      ),
                                        T?.shared(
                                          i,
                                          se.CODEX_PROFILE_SHARING_RESULT_REQUESTED,
                                        ),
                                        h(),
                                        _e({
                                          event: e,
                                          href: `${r}?url=${encodeURIComponent(Z)}`,
                                          initiator: `open_in_browser_bridge`,
                                          openTarget: `external-browser`,
                                        }));
                                    },
                                    children: (0, J.jsx)(n, {
                                      "aria-hidden": !0,
                                      className: `icon-sm`,
                                    }),
                                  }),
                                },
                                r,
                              );
                            }),
                    }),
            }),
          ],
        })),
        (i[29] = T),
        (i[30] = K),
        (i[31] = E),
        (i[32] = O),
        (i[33] = f),
        (i[34] = _),
        (i[35] = S),
        (i[36] = z),
        (i[37] = B),
        (i[38] = W),
        (i[39] = m),
        (i[40] = R),
        (i[41] = h),
        (i[42] = x),
        (i[43] = C),
        (i[44] = D),
        (i[45] = k),
        (i[46] = Z),
        (i[47] = c),
        (i[48] = H),
        (i[49] = V),
        (i[50] = X),
        (i[51] = $))
      : ($ = i[51]),
    $
  );
}
var je, q, J, Y;
function X() {
  return (X = e(() => {
    ((je = T()),
      f(),
      I(),
      b(),
      D(),
      w(),
      C(),
      (q = x()),
      m(),
      s(),
      N(),
      h(),
      E(),
      y(),
      P(),
      O(),
      c(),
      _(),
      g(),
      L(),
      B(),
      R(),
      l(),
      v(),
      V(),
      k(),
      z(),
      G(),
      (J = S()),
      (Y = i({
        private: {
          id: `profile.sharing.private`,
          defaultMessage: `Only visible to you`,
          description: `Profile sharing option that makes the personal profile private`,
        },
        public: {
          id: `profile.sharing.public`,
          defaultMessage: `Anyone with a link`,
          description: `Profile sharing option that makes the personal profile publicly accessible`,
        },
        x: {
          id: `profile.sharing.x`,
          defaultMessage: `Share on X`,
          description: `Accessible label for opening X with a draft containing the profile link`,
        },
        linkedin: {
          id: `profile.sharing.linkedin`,
          defaultMessage: `Share on LinkedIn`,
          description: `Accessible label for opening LinkedIn with a draft containing the profile link`,
        },
        reddit: {
          id: `profile.sharing.reddit`,
          defaultMessage: `Share on Reddit`,
          description: `Accessible label for opening Reddit with a draft containing the profile link`,
        },
      })));
  }))();
}
X();
export { K as ProfileShareDialogContent };
//# sourceMappingURL=dialog-ab4886731b1c.js.map
