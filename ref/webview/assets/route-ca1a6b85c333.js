import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Ay as r,
  Ey as i,
  FE as a,
  Fy as o,
  GJt as s,
  GS as c,
  HMt as l,
  IE as u,
  KJt as d,
  LE as f,
  ME as p,
  Nin as m,
  Ny as h,
  Oin as g,
  Opt as _,
  PE as v,
  QJt as y,
  RE as b,
  Rin as ee,
  Sin as x,
  Ty as S,
  UPt as C,
  US as te,
  WMt as w,
  WS as ne,
  Y5t as T,
  YMt as re,
  YPt as ie,
  YS as E,
  ZJt as D,
  ZRt as O,
  ZS as k,
  Zft as ae,
  _7t as A,
  cfn as j,
  cft as M,
  d6 as oe,
  d7t as se,
  eC as N,
  eln as P,
  f7t as F,
  gC as I,
  lkt as ce,
  m7t as le,
  mC as ue,
  mkt as L,
  npt as R,
  oft as de,
  sfn as z,
  tC as fe,
  tpt as pe,
  vm as me,
  vtt as he,
  y7t as ge,
  ym as B,
} from "./app-shared-122c56612a72.js";
import {
  CJ as _e,
  JUt as V,
  NWt as ve,
  PWt as H,
  XS as U,
  YUt as W,
  ZS as G,
  aO as ye,
  eyn as K,
  sO as q,
  tyn as J,
  wJ as be,
} from "./app-initial-69cd8dbddec5.js";
import { n as xe, t as Y } from "./availability-4c6c997f349a.js";
import {
  a as Se,
  i as X,
  n as Ce,
  r as we,
  t as Te,
} from "./state-6720cb6ec36d.js";
function Ee(e) {
  let r = (0, Oe.c)(39),
    { accountId: i, onClose: a } = e,
    o = le(s),
    l = ee(),
    { data: u } = ge(de),
    d = (0, ke.useRef)(!1),
    f;
  r[0] !== i || r[1] !== l || r[2] !== o
    ? ((f = async () => {
        let e = o.get(ce),
          t = await we(o, i);
        return o.get(ae) !== i || o.get(ce) !== e
          ? !1
          : t
            ? !0
            : (o.get(ie).danger(
                l.formatMessage({
                  id: `settings.ads.deleteError`,
                  defaultMessage: `Couldn’t delete ads data. Please try again`,
                  description: `Error toast when the request to delete ads history and topics fails`,
                }),
                { errorAnalytics: { toastId: `settings.ads.deleteError` } },
              ),
              !1);
      }),
      (r[0] = i),
      (r[1] = l),
      (r[2] = o),
      (r[3] = f))
    : (f = r[3]);
  let h;
  r[4] === a
    ? (h = r[5])
    : ((h = (e) => {
        e && a();
      }),
      (r[4] = a),
      (r[5] = h));
  let g;
  r[6] !== f || r[7] !== h
    ? ((g = { mutationFn: f, onSuccess: h }),
      (r[6] = f),
      (r[7] = h),
      (r[8] = g))
    : (g = r[8]);
  let { mutate: _, isPending: v } = y(g),
    b;
  r[9] !== v || r[10] !== a || r[11] !== o
    ? ((b = function () {
        v ||
          (d.current ||
            t(o, pe, {
              action: R.ADS_CONTROLS_ACTION_TYPE_CANCEL_DELETE_ADS_DATA,
            }),
          a());
      }),
      (r[9] = v),
      (r[10] = a),
      (r[11] = o),
      (r[12] = b))
    : (b = r[12]);
  let x = b,
    S;
  r[13] === x
    ? (S = r[14])
    : ((S = (e) => {
        e || x();
      }),
      (r[13] = x),
      (r[14] = S));
  let C;
  r[15] !== v || r[16] !== _ || r[17] !== o
    ? ((C = (e) => {
        (e.preventDefault(),
          !v &&
            ((d.current = !0),
            t(o, pe, {
              action: R.ADS_CONTROLS_ACTION_TYPE_CONFIRM_DELETE_ADS_DATA,
            }),
            _()));
      }),
      (r[15] = v),
      (r[16] = _),
      (r[17] = o),
      (r[18] = C))
    : (C = r[18]);
  let w;
  r[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, Z.jsx)(c, {
        title: (0, Z.jsx)(N, {
          children: (0, Z.jsx)(m, {
            id: `settings.ads.deleteDataTitle`,
            defaultMessage: `Delete all ads data?`,
            description: `Title asking the user to confirm permanently deleting ads history and topics`,
          }),
        }),
      })),
      (r[19] = w))
    : (w = r[19]);
  let T;
  r[20] === u?.bazaarPersonalizationUnavailable
    ? (T = r[21])
    : ((T = (0, Z.jsx)(n, {
        children: u?.bazaarPersonalizationUnavailable
          ? (0, Z.jsx)(m, {
              id: `settings.ads.deleteDataDescriptionHistory.confirmation`,
              defaultMessage: `This will permanently delete your ad history. This action cannot be undone.`,
              description: `Warning in the deletion dialog when regional restrictions mean only ad history exists`,
            })
          : (0, Z.jsx)(m, {
              id: `settings.ads.deleteDataDescriptionTopics.confirmation`,
              defaultMessage: `This will permanently delete your ads history and ads topics data. This action cannot be undone.`,
              description: `Body text explaining that deleting ads data permanently removes ads history and the saved list of ad topics used for personalization.`,
            }),
      })),
      (r[20] = u?.bazaarPersonalizationUnavailable),
      (r[21] = T));
  let re;
  r[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = (0, Z.jsx)(m, {
        id: `common.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button`,
      })),
      (r[22] = re))
    : (re = r[22]);
  let E;
  r[23] !== x || r[24] !== v
    ? ((E = (0, Z.jsx)(p, {
        type: `button`,
        color: `secondary`,
        disabled: v,
        onClick: x,
        children: re,
      })),
      (r[23] = x),
      (r[24] = v),
      (r[25] = E))
    : (E = r[25]);
  let D;
  r[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, Z.jsx)(m, {
        id: `settings.ads.deleteDataConfirm`,
        defaultMessage: `Delete`,
        description: `Destructive button to delete ads history and topics`,
      })),
      (r[26] = D))
    : (D = r[26]);
  let O;
  r[27] === v
    ? (O = r[28])
    : ((O = (0, Z.jsx)(p, {
        type: `submit`,
        color: `danger`,
        loading: v,
        children: D,
      })),
      (r[27] = v),
      (r[28] = O));
  let A;
  r[29] !== E || r[30] !== O
    ? ((A = (0, Z.jsxs)(ne, { children: [E, O] })),
      (r[29] = E),
      (r[30] = O),
      (r[31] = A))
    : (A = r[31]);
  let j;
  r[32] !== A || r[33] !== C || r[34] !== T
    ? ((j = (0, Z.jsxs)(te, {
        as: `form`,
        className: `select-none`,
        onSubmit: C,
        children: [w, T, A],
      })),
      (r[32] = A),
      (r[33] = C),
      (r[34] = T),
      (r[35] = j))
    : (j = r[35]);
  let M;
  return (
    r[36] !== j || r[37] !== S
      ? ((M = (0, Z.jsx)(k, { open: !0, onOpenChange: S, children: j })),
        (r[36] = j),
        (r[37] = S),
        (r[38] = M))
      : (M = r[38]),
    M
  );
}
function De(e) {
  let r = (0, Oe.c)(33),
    { optOutEligible: i, onClose: a, onOptOut: o } = e,
    l = le(s),
    u = W(),
    d;
  r[0] === a
    ? (d = r[1])
    : ((d = (e) => {
        e || a();
      }),
      (r[0] = a),
      (r[1] = d));
  let f;
  r[2] === i
    ? (f = r[3])
    : ((f = (0, Z.jsx)(c, {
        title: (0, Z.jsx)(N, {
          children: i
            ? (0, Z.jsx)(m, {
                id: `settings.ads.choicesTitle`,
                defaultMessage: `Choices to go ad-free`,
                description: `Title offering upgrade and reduced usage options for removing ads`,
              })
            : (0, Z.jsx)(m, {
                id: `settings.ads.upgradeTitle`,
                defaultMessage: `Upgrade to go ad-free`,
                description: `Title offering a Plus upgrade to remove ads`,
              }),
        }),
      })),
      (r[2] = i),
      (r[3] = f));
  let h;
  r[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, Z.jsx)(`p`, {
        children: (0, Z.jsx)(m, {
          id: `settings.ads.choicesDescription`,
          defaultMessage: `Ads allow for more messages with ChatGPT`,
          description: `Explains why ads increase available usage in the ad-free choices dialog`,
        }),
      })),
      (r[4] = h))
    : (h = r[4]);
  let g;
  r[5] === i
    ? (g = r[6])
    : ((g = (0, Z.jsx)(n, {
        asChild: !0,
        children: (0, Z.jsxs)(`div`, {
          className: `flex flex-col gap-4 text-sm`,
          children: [
            h,
            (0, Z.jsx)(`p`, {
              children: i
                ? (0, Z.jsx)(m, {
                    id: `settings.ads.choicesOptions`,
                    defaultMessage: `To get full access without ads, upgrade to Plus. Or, you can reduce message limits to remove ads for free.`,
                    description: `Explains the paid upgrade and free reduced-usage options for removing ads`,
                  })
                : (0, Z.jsx)(m, {
                    id: `settings.ads.upgradeOption`,
                    defaultMessage: `To get full access without ads, upgrade to Plus`,
                    description: `Explains that upgrading to Plus removes ads`,
                  }),
            }),
          ],
        }),
      })),
      (r[5] = i),
      (r[6] = g));
  let _;
  r[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Z.jsx)(m, {
        id: `common.cancel`,
        defaultMessage: `Cancel`,
        description: `Cancel button`,
      })),
      (r[7] = _))
    : (_ = r[7]);
  let v;
  r[8] === a
    ? (v = r[9])
    : ((v = (0, Z.jsx)(p, { color: `secondary`, onClick: a, children: _ })),
      (r[8] = a),
      (r[9] = v));
  let y;
  r[10] !== a || r[11] !== o || r[12] !== i || r[13] !== l
    ? ((y =
        i &&
        (0, Z.jsx)(p, {
          color: `secondary`,
          onClick: () => {
            (t(l, pe, {
              action:
                R.ADS_CONTROLS_ACTION_TYPE_CLICK_AD_FREE_REDUCE_MESSAGE_LIMITS,
            }),
              o(),
              a());
          },
          children: (0, Z.jsx)(m, {
            id: `settings.ads.reduceLimits`,
            defaultMessage: `Reduce message limits`,
            description: `Button removing ads for free in exchange for lower message limits`,
          }),
        })),
      (r[10] = a),
      (r[11] = o),
      (r[12] = i),
      (r[13] = l),
      (r[14] = y))
    : (y = r[14]);
  let b;
  r[15] !== a || r[16] !== u || r[17] !== l
    ? ((b = (e) => {
        (t(l, pe, {
          action: R.ADS_CONTROLS_ACTION_TYPE_CLICK_AD_FREE_UPGRADE_TO_PLUS,
        }),
          a(),
          J({
            event: e,
            href: ve({
              openModalLocation: `ads_controls_change_plan`,
              targetPlan: `plus`,
            }),
            initiator: `open_in_browser_bridge`,
            openTarget: `external-browser`,
          }));
      }),
      (r[15] = a),
      (r[16] = u),
      (r[17] = l),
      (r[18] = b))
    : (b = r[18]);
  let ee;
  r[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, Z.jsx)(m, {
        id: `settings.ads.upgradePlus`,
        defaultMessage: `Upgrade to Plus`,
        description: `Button opening ChatGPT Plus pricing from the ad-free choices dialog`,
      })),
      (r[19] = ee))
    : (ee = r[19]);
  let x;
  r[20] === b
    ? (x = r[21])
    : ((x = (0, Z.jsx)(p, { onClick: b, children: ee })),
      (r[20] = b),
      (r[21] = x));
  let S;
  r[22] !== x || r[23] !== v || r[24] !== y
    ? ((S = (0, Z.jsxs)(ne, { children: [v, y, x] })),
      (r[22] = x),
      (r[23] = v),
      (r[24] = y),
      (r[25] = S))
    : (S = r[25]);
  let C;
  r[26] !== S || r[27] !== f || r[28] !== g
    ? ((C = (0, Z.jsxs)(te, { className: `select-none`, children: [f, g, S] })),
      (r[26] = S),
      (r[27] = f),
      (r[28] = g),
      (r[29] = C))
    : (C = r[29]);
  let w;
  return (
    r[30] !== d || r[31] !== C
      ? ((w = (0, Z.jsx)(k, { open: !0, onOpenChange: d, children: C })),
        (r[30] = d),
        (r[31] = C),
        (r[32] = w))
      : (w = r[32]),
    w
  );
}
var Oe, ke, Z;
function Ae() {
  return (Ae = e(() => {
    ((Oe = z()),
      _(),
      D(),
      F(),
      (ke = j()),
      g(),
      L(),
      M(),
      v(),
      fe(),
      E(),
      K(),
      C(),
      H(),
      V(),
      O(),
      d(),
      X(),
      (Z = P()));
  }))();
}
function je(e) {
  let t = (0, ze.c)(22),
    { accountId: n } = e,
    {
      data: r,
      isError: i,
      isPending: a,
      hasNextPage: o,
      isFetchingNextPage: s,
      fetchNextPage: c,
      refetch: l,
    } = A(Te, n),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Q.jsx)(U.Header, {
        title: null,
        subtitle: (0, Q.jsx)(m, {
          id: `settings.ads.historyDescription`,
          defaultMessage: `See the ads you’ve viewed or interacted with. You’re always in control — you can clear your history at any time.`,
          description: `Description above the user's ads history`,
        }),
      })),
      (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] !== i || t[2] !== a || t[3] !== l
    ? ((d =
        (a || i) && (0, Q.jsx)(Re, { isError: i, onRetry: () => void l() })),
      (t[1] = i),
      (t[2] = a),
      (t[3] = l),
      (t[4] = d))
    : (d = t[4]);
  let f;
  t[5] !== r?.pages || t[6] !== i
    ? ((f =
        r?.pages.every(Pe) &&
        !i &&
        (0, Q.jsxs)(`div`, {
          className: `flex flex-col gap-2 text-center text-sm text-secondary`,
          children: [
            (0, Q.jsx)(`p`, {
              children: (0, Q.jsx)(m, {
                id: `settings.ads.historyEmpty`,
                defaultMessage: `No ad history`,
                description: `Empty-state title when the user has no ads history`,
              }),
            }),
            (0, Q.jsx)(`p`, {
              children: (0, Q.jsx)(m, {
                id: `settings.ads.historyEmptyDescription`,
                defaultMessage: `Ads you view in ChatGPT will appear here`,
                description: `Empty-state explanation of what will be included in ads history`,
              }),
            }),
          ],
        })),
      (t[5] = r?.pages),
      (t[6] = i),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] === r?.pages
    ? (p = t[9])
    : ((p = r?.pages.flatMap(Ne).map(Me)), (t[8] = r?.pages), (t[9] = p));
  let h;
  t[10] === p
    ? (h = t[11])
    : ((h = (0, Q.jsx)(S, { children: p })), (t[10] = p), (t[11] = h));
  let g;
  t[12] !== c || t[13] !== o || t[14] !== i || t[15] !== s
    ? ((g =
        !i &&
        (0, Q.jsx)(_e, {
          hasNextPage: o,
          isFetchingNextPage: s,
          onLoadNextPage: () => void c(),
        })),
      (t[12] = c),
      (t[13] = o),
      (t[14] = i),
      (t[15] = s),
      (t[16] = g))
    : (g = t[16]);
  let _;
  return (
    t[17] !== d || t[18] !== f || t[19] !== h || t[20] !== g
      ? ((_ = (0, Q.jsxs)(U, {
          children: [u, (0, Q.jsxs)(U.Content, { children: [d, f, h, g] })],
        })),
        (t[17] = d),
        (t[18] = f),
        (t[19] = h),
        (t[20] = g),
        (t[21] = _))
      : (_ = t[21]),
    _
  );
}
function Me(e) {
  return (0, Q.jsx)(
    h,
    {
      label: (0, Q.jsx)(`span`, {
        children: (0, Q.jsx)(m, {
          id: `settings.ads.historyItem`,
          defaultMessage: `{brand} — {title}`,
          description: `An ads history entry showing the advertiser brand name and ad title`,
          values: {
            brand: e.ad_data.advertiser_brand.name,
            title: e.ad_data.title,
          },
        }),
      }),
      description: (0, Q.jsxs)(`span`, {
        className: `flex gap-2`,
        children: [
          (0, Q.jsx)(`span`, {
            children: (0, Q.jsx)(x, {
              value: e.occurred_at,
              year: `numeric`,
              month: `short`,
              day: `numeric`,
            }),
          }),
          e.action === `viewed` &&
            (0, Q.jsx)(m, {
              id: `settings.ads.viewed`,
              defaultMessage: `Viewed`,
              description: `Label for an ad the user viewed`,
            }),
          e.action === `opened` &&
            (0, Q.jsx)(m, {
              id: `settings.ads.opened`,
              defaultMessage: `Opened`,
              description: `Label for an ad the user opened`,
            }),
        ],
      }),
      control: null,
    },
    e.id,
  );
}
function Ne(e) {
  return e.history;
}
function Pe(e) {
  return e.history.length === 0;
}
function Fe(e) {
  let t = (0, ze.c)(23),
    { accountId: n } = e,
    { data: r } = ge(de),
    {
      data: i,
      isError: a,
      isLoading: o,
      hasNextPage: s,
      isFetchingNextPage: c,
      fetchNextPage: l,
      refetch: u,
    } = A(Ce, n),
    d =
      r != null &&
      r.bazaarPersonalizationEnabled !== !1 &&
      !r.bazaarPersonalizationUnavailable,
    f = d && i?.pages.some(Le);
  if (d && !f && (o || a)) {
    let e;
    t[0] === u ? (e = t[1]) : ((e = () => void u()), (t[0] = u), (t[1] = e));
    let n;
    return (
      t[2] !== a || t[3] !== e
        ? ((n = (0, Q.jsx)(Re, { isError: a, onRetry: e })),
          (t[2] = a),
          (t[3] = e),
          (t[4] = n))
        : (n = t[4]),
      n
    );
  }
  if (!f) {
    let e;
    return (
      t[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsxs)(`div`, {
            className: `flex flex-col gap-2 text-center text-sm text-secondary`,
            children: [
              (0, Q.jsx)(`p`, {
                children: (0, Q.jsx)(m, {
                  id: `settings.ads.topicsEmptyTitle`,
                  defaultMessage: `No topics yet`,
                  description: `Empty-state title in the Ads Topics view indicating the user has no ad topics saved for personalization.`,
                }),
              }),
              (0, Q.jsx)(`p`, {
                children: (0, Q.jsx)(m, {
                  id: `settings.ads.topicsEmptyDescription`,
                  defaultMessage: `ChatGPT may use topics to make ads more relevant. Topics may be based on your activity or feedback on ads.`,
                  description: `Empty-state description explaining that topics are ad categories inferred from the user's activity in ChatGPT or feedback on ads, used for ad personalization.`,
                }),
              }),
            ],
          })),
          (t[5] = e))
        : (e = t[5]),
      e
    );
  }
  let p;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, Q.jsx)(U.Header, {
        title: (0, Q.jsx)(m, {
          id: `settings.ads.topicsListHeader`,
          defaultMessage: `Topics inspired by your activity`,
          description: `Header above the list of ad topics inferred from the user's activity in ChatGPT, including ad feedback and chats if enabled.`,
        }),
        subtitle: (0, Q.jsx)(m, {
          id: `settings.ads.topicsDescription`,
          defaultMessage: `ChatGPT may use these topics to choose ads that are more relevant to you.`,
          description: `Description at the top of the Ads Topics view explaining that these are ad topics, or categories inferred from activity and ad feedback, used for ad personalization.`,
        }),
      })),
      (t[6] = p))
    : (p = t[6]);
  let h;
  t[7] !== a || t[8] !== u
    ? ((h = a && (0, Q.jsx)(Re, { isError: !0, onRetry: () => void u() })),
      (t[7] = a),
      (t[8] = u),
      (t[9] = h))
    : (h = t[9]);
  let g;
  t[10] === i?.pages
    ? (g = t[11])
    : ((g = i?.pages.flatMap(Ie)), (t[10] = i?.pages), (t[11] = g));
  let _;
  t[12] === g
    ? (_ = t[13])
    : ((_ = (0, Q.jsx)(S, { children: g })), (t[12] = g), (t[13] = _));
  let v;
  t[14] !== l || t[15] !== s || t[16] !== a || t[17] !== c
    ? ((v =
        !a &&
        (0, Q.jsx)(_e, {
          hasNextPage: s,
          isFetchingNextPage: c,
          onLoadNextPage: () => void l(),
        })),
      (t[14] = l),
      (t[15] = s),
      (t[16] = a),
      (t[17] = c),
      (t[18] = v))
    : (v = t[18]);
  let y;
  return (
    t[19] !== h || t[20] !== _ || t[21] !== v
      ? ((y = (0, Q.jsxs)(U, {
          children: [p, (0, Q.jsxs)(U.Content, { children: [h, _, v] })],
        })),
        (t[19] = h),
        (t[20] = _),
        (t[21] = v),
        (t[22] = y))
      : (y = t[22]),
    y
  );
}
function Ie(e, t) {
  return e.preferences.map((e, n) =>
    (0, Q.jsx)(h, { label: e.content, control: null }, `${t}:${n}`),
  );
}
function Le(e) {
  return e.preferences.length > 0;
}
function Re(e) {
  let t = (0, ze.c)(3),
    { isError: n, onRetry: r } = e,
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = n
          ? (0, Q.jsxs)(`div`, {
              role: `alert`,
              className: `flex flex-col items-start gap-3 text-sm text-secondary`,
              children: [
                (0, Q.jsx)(m, {
                  id: `settings.ads.loadError`,
                  defaultMessage: `Couldn’t load ads controls. Please try again`,
                  description: `Error shown when ads settings, history, or topics cannot be loaded`,
                }),
                (0, Q.jsx)(p, {
                  color: `secondary`,
                  size: `toolbar`,
                  onClick: r,
                  children: (0, Q.jsx)(m, {
                    id: `common.retry`,
                    defaultMessage: `Retry`,
                    description: `Button to retry an operation after an error`,
                  }),
                }),
              ],
            })
          : (0, Q.jsxs)(`div`, {
              role: `status`,
              className: `flex items-center gap-2 text-sm text-secondary`,
              children: [
                (0, Q.jsx)(a, {}),
                (0, Q.jsx)(m, {
                  id: `settings.ads.loading`,
                  defaultMessage: `Loading ads controls…`,
                  description: `Status while ads settings, history, or topics are being fetched`,
                }),
              ],
            })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
var ze, Q;
function Be() {
  return (Be = e(() => {
    ((ze = z()), F(), g(), M(), v(), be(), u(), G(), o(), i(), X(), (Q = P()));
  }))();
}
function Ve(e) {
  let n = (0, He.c)(83),
    { accountId: i, onBack: a } = e,
    o = le(s),
    c = ee(),
    [l, u] = se(),
    d;
  n[0] === l
    ? (d = n[1])
    : ((d = l.get(`view`) ?? `ads`), (n[0] = l), (n[1] = d));
  let g = d,
    _;
  n[2] === l ? (_ = n[3]) : ((_ = l.get(`adsView`)), (n[2] = l), (n[3] = _));
  let v = _,
    b = g === `ads` && (v === `history` || v === `topics`) ? `ads-${v}` : g,
    { data: x, isError: C, refetch: te } = ge(de),
    ne = w(`1613860123`),
    T = w(`1174206456`),
    E = re(`1648954249`),
    D;
  n[4] !== T || n[5] !== E
    ? ((D =
        !T &&
        (!E.get(`suppress_upsell`, !1) ||
          E.get(
            `allowed_frontend_entry_point_locations_for_upsell_suppression`,
            [],
          ).includes(`ads_controls_change_plan`))),
      (n[4] = T),
      (n[5] = E),
      (n[6] = D))
    : (D = n[6]);
  let O = D,
    [k, A] = (0, Ue.useState)(null),
    j;
  n[7] !== i || n[8] !== c || n[9] !== o
    ? ((j = {
        mutationFn: async (e) => {
          let { feature: t, value: n } = e,
            r = o.get(ce);
          (await Se(o, i, { feature: t, value: n })) ||
            o.get(ae) !== i ||
            o.get(ce) !== r ||
            o.get(ie).danger(
              c.formatMessage({
                id: `settings.ads.updateError`,
                defaultMessage: `Couldn’t update ads controls. Please try again`,
                description: `Error toast when saving an ads personalization or opt-out preference fails`,
              }),
              { errorAnalytics: { toastId: `settings.ads.updateError` } },
            );
        },
      }),
      (n[7] = i),
      (n[8] = c),
      (n[9] = o),
      (n[10] = j))
    : (j = n[10]);
  let { mutate: M, isPending: N } = y(j),
    P = x?.bazaarPersonalizationUnavailable === !0,
    F = ne && x?.freeAdsOptOut === !0,
    I = b === `ads-topics` && x != null && !P && !F,
    L = b === `ads-history` && !F,
    z,
    fe;
  (n[11] !== o || n[12] !== b
    ? ((z = () => {
        b === `ads` &&
          t(o, pe, {
            action: R.ADS_CONTROLS_ACTION_TYPE_SCREEN_SHOWN,
            personalizationSettingsFetched: o.query.getData(de) != null,
          });
      }),
      (fe = [o, b]),
      (n[11] = o),
      (n[12] = b),
      (n[13] = z),
      (n[14] = fe))
    : ((z = n[13]), (fe = n[14])),
    (0, Ue.useEffect)(z, fe));
  let he;
  n[15] === o
    ? (he = n[16])
    : ((he = function (e) {
        t(o, pe, { action: e });
      }),
      (n[15] = o),
      (n[16] = he));
  let B = he,
    _e;
  n[17] !== l || n[18] !== u
    ? ((_e = function (e) {
        let t = new URLSearchParams(l);
        (t.delete(`adsView`),
          e == null ? t.delete(`view`) : t.set(`view`, e),
          u(t));
      }),
      (n[17] = l),
      (n[18] = u),
      (n[19] = _e))
    : (_e = n[19]);
  let V = _e,
    ve;
  n[20] === L
    ? (ve = n[21])
    : ((ve =
        L &&
        (0, $.jsx)(m, {
          id: `settings.ads.historyTitle`,
          defaultMessage: `Ads history`,
          description: `Heading for the list of ads viewed or opened in ChatGPT`,
        })),
      (n[20] = L),
      (n[21] = ve));
  let H;
  n[22] === I
    ? (H = n[23])
    : ((H =
        I &&
        (0, $.jsx)(m, {
          id: `settings.ads.topicsTitle`,
          defaultMessage: `Topics`,
          description: `Heading at the top of the Ads Topics page, which lists ad categories used for ad personalization.`,
        })),
      (n[22] = I),
      (n[23] = H));
  let W;
  n[24] !== L || n[25] !== I
    ? ((W =
        !L &&
        !I &&
        (0, $.jsx)(m, {
          id: `settings.ads.settings.title`,
          defaultMessage: `Ads controls`,
          description: `Heading at the top of the advertising control settings view`,
        })),
      (n[24] = L),
      (n[25] = I),
      (n[26] = W))
    : (W = n[26]);
  let G;
  n[27] !== H || n[28] !== W || n[29] !== ve
    ? ((G = (0, $.jsxs)($.Fragment, { children: [ve, H, W] })),
      (n[27] = H),
      (n[28] = W),
      (n[29] = ve),
      (n[30] = G))
    : (G = n[30]);
  let K;
  n[31] !== V || n[32] !== a || n[33] !== L || n[34] !== I
    ? ((K =
        (L || I || a != null) &&
        (0, $.jsxs)(p, {
          color: `ghostActive`,
          size: `toolbar`,
          onClick: () => (L || I ? V(`ads`) : a?.()),
          children: [
            (0, $.jsx)(f, { className: `rtl:rotate-180`, asset: me }),
            (0, $.jsx)(m, {
              id: `settings.ads.back`,
              defaultMessage: `Back`,
              description: `Button returning from an ads settings page to its parent settings page`,
            }),
          ],
        })),
      (n[31] = V),
      (n[32] = a),
      (n[33] = L),
      (n[34] = I),
      (n[35] = K))
    : (K = n[35]);
  let q;
  n[36] !== C || n[37] !== te || n[38] !== x || n[39] !== L
    ? ((q =
        x == null &&
        !L &&
        (0, $.jsx)(Re, { isError: C, onRetry: () => void te() })),
      (n[36] = C),
      (n[37] = te),
      (n[38] = x),
      (n[39] = L),
      (n[40] = q))
    : (q = n[40]);
  let J;
  n[41] !== i || n[42] !== L
    ? ((J = L && (0, $.jsx)(je, { accountId: i })),
      (n[41] = i),
      (n[42] = L),
      (n[43] = J))
    : (J = n[43]);
  let be;
  n[44] !== i || n[45] !== x || n[46] !== I
    ? ((be = x != null && I && (0, $.jsx)(Fe, { accountId: i })),
      (n[44] = i),
      (n[45] = x),
      (n[46] = I),
      (n[47] = be))
    : (be = n[47]);
  let xe;
  n[48] !== N || n[49] !== B || n[50] !== M || n[51] !== F || n[52] !== x
    ? ((xe =
        x != null &&
        F &&
        (0, $.jsxs)(U, {
          children: [
            (0, $.jsx)(U.Header, {
              title: (0, $.jsx)(m, {
                id: `settings.ads.off`,
                defaultMessage: `Ads are off`,
                description: `Heading in Ads controls when the user has opted out of ads`,
              }),
              subtitle: (0, $.jsx)(m, {
                id: `settings.ads.offDescription`,
                defaultMessage: `You’re using ChatGPT ad-free with reduced usage. Expand your access by upgrading your plan or turning on ads.`,
                description: `Explanation of the reduced usage that comes with the free ad-free option`,
              }),
            }),
            (0, $.jsx)(U.Content, {
              children: (0, $.jsx)(p, {
                loading: N,
                onClick: () => {
                  (B(R.ADS_CONTROLS_ACTION_TYPE_CLICK_TURN_ON_ADS),
                    M({ feature: `free_ads_opt_out`, value: !1 }));
                },
                children: (0, $.jsx)(m, {
                  id: `settings.ads.turnOn`,
                  defaultMessage: `Turn on ads`,
                  description: `Button enabling ads and restoring the user's normal free usage limits`,
                }),
              }),
            }),
          ],
        })),
      (n[48] = N),
      (n[49] = B),
      (n[50] = M),
      (n[51] = F),
      (n[52] = x),
      (n[53] = xe))
    : (xe = n[53]);
  let Y;
  n[54] !== N ||
  n[55] !== B ||
  n[56] !== M ||
  n[57] !== V ||
  n[58] !== F ||
  n[59] !== o ||
  n[60] !== x ||
  n[61] !== O ||
  n[62] !== L ||
  n[63] !== I ||
  n[64] !== P
    ? ((Y =
        !L &&
        !I &&
        !F &&
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(U, {
              children: (0, $.jsx)(U.Content, {
                children: (0, $.jsxs)(S, {
                  children: [
                    (0, $.jsx)(r, {
                      edgeRounding: `surface`,
                      label: (0, $.jsx)(m, {
                        id: `settings.ads.historyLink`,
                        defaultMessage: `History`,
                        description: `Link to the advertising history view`,
                      }),
                      onClick: () => {
                        (B(R.ADS_CONTROLS_ACTION_TYPE_CLICK_HISTORY),
                          V(`ads-history`));
                      },
                      trailing: (0, $.jsx)(oe, {}),
                    }),
                    x != null &&
                      !P &&
                      (0, $.jsx)(r, {
                        edgeRounding: `surface`,
                        label: (0, $.jsx)(m, {
                          id: `settings.ads.topicsLinkLabel`,
                          defaultMessage: `Topics`,
                          description: `Link label in Ads controls that opens the Ads Topics page, which lists ad categories used for ad personalization.`,
                        }),
                        onClick: () => {
                          o.query.getData(de)
                            ?.bazaarPersonalizationUnavailable ||
                            (B(R.ADS_CONTROLS_ACTION_TYPE_CLICK_INTERESTS),
                            V(`ads-topics`));
                        },
                        trailing: (0, $.jsx)(oe, {}),
                      }),
                    x != null &&
                      (0, $.jsx)(h, {
                        label: (0, $.jsx)(m, {
                          id: `settings.ads.deleteDataLabel`,
                          defaultMessage: `Delete ads data`,
                          description: `Label for the destructive button in Ads settings that opens the delete-ads-data confirmation modal. Audience is end users; short, direct label with no placeholders.`,
                        }),
                        description: P
                          ? (0, $.jsx)(m, {
                              id: `settings.ads.deleteDataDescriptionHistory`,
                              defaultMessage: `Delete your ad history associated with you. This won’t delete or change your chats.`,
                              description: `Supporting description under Delete ads data when regional policy makes personalization unavailable; only history is cleared`,
                            })
                          : (0, $.jsx)(m, {
                              id: `settings.ads.deleteDataDescriptionTopics`,
                              defaultMessage: `Clear all ads history and topics data. This won't affect your chats.`,
                              description: `Button description explaining that deleting ads data clears ads history and the saved list of ad topics used for personalization without affecting chats.`,
                            }),
                        control: (0, $.jsx)(p, {
                          color: `danger`,
                          size: `toolbar`,
                          onClick: () => {
                            (B(
                              R.ADS_CONTROLS_ACTION_TYPE_CLICK_DELETE_ADS_DATA,
                            ),
                              A(`delete`));
                          },
                          children: (0, $.jsx)(m, {
                            id: `settings.ads.deleteDataConfirm`,
                            defaultMessage: `Delete`,
                            description: `Destructive button to delete ads history and topics`,
                          }),
                        }),
                      }),
                  ],
                }),
              }),
            }),
            x != null &&
              (0, $.jsxs)(U, {
                children: [
                  (0, $.jsx)(U.Header, {
                    title: (0, $.jsx)(m, {
                      id: `settings.ads.personalizationTitle`,
                      defaultMessage: `Ads personalization`,
                      description: `Heading for advertising personalization settings`,
                    }),
                  }),
                  (0, $.jsx)(U.Content, {
                    children: (0, $.jsx)(S, {
                      children: (0, $.jsx)(h, {
                        label: (0, $.jsx)(m, {
                          id: `settings.ads.personalize`,
                          defaultMessage: `Personalize ads`,
                          description: `Label for the switch that allows ChatGPT to personalize ads using activity and preferences`,
                        }),
                        description: P
                          ? (0, $.jsx)(m, {
                              id: `settings.ads.personalizationUnavailableDescription`,
                              defaultMessage: `Personalized ads currently aren’t available in your region. You’ll still see ads based on limited data like general location, context, and device type.`,
                              description: `Supporting text under the disabled Personalize ads toggle when regional policy makes ad personalization unavailable. It reassures the end user that ads still use only limited contextual and device data.`,
                            })
                          : (0, $.jsx)(m, {
                              id: `settings.ads.personalizeDescription`,
                              defaultMessage: `Allow ChatGPT to use your past chats, activity, and preferences to select ads. Ads may still be based on your current chat.`,
                              description: `Explanation of what the Personalize ads switch permits and that contextual ads remain when disabled`,
                            }),
                        control: (e) =>
                          (0, $.jsx)(ue, {
                            ...e,
                            checked:
                              x.bazaarPersonalizationEnabled !== !1 && !P,
                            disabled: N,
                            "aria-disabled": P || N,
                            onChange: (e) => {
                              if (
                                o.query.getData(de)
                                  ?.bazaarPersonalizationUnavailable
                              ) {
                                B(
                                  R.ADS_CONTROLS_ACTION_TYPE_ATTEMPT_TOGGLE_PERSONALIZE_ADS_WHILE_DISABLED,
                                );
                                return;
                              }
                              (B(
                                e
                                  ? R.ADS_CONTROLS_ACTION_TYPE_TOGGLE_PERSONALIZE_ADS_ON
                                  : R.ADS_CONTROLS_ACTION_TYPE_TOGGLE_PERSONALIZE_ADS_OFF,
                              ),
                                M({
                                  feature: `bazaar_personalization_enabled`,
                                  value: e,
                                }));
                            },
                          }),
                      }),
                    }),
                  }),
                ],
              }),
            x != null &&
              O &&
              (0, $.jsx)(U, {
                children: (0, $.jsx)(U.Content, {
                  children: (0, $.jsx)(S, {
                    children: (0, $.jsx)(h, {
                      label: (0, $.jsx)(m, {
                        id: `settings.ads.changePlanLabel`,
                        defaultMessage: `Change plan to go ad-free`,
                        description: `Row offering plan choices to remove ads`,
                      }),
                      control: (0, $.jsx)(p, {
                        color: `secondary`,
                        size: `toolbar`,
                        disabled: N,
                        onClick: () => {
                          (B(
                            R.ADS_CONTROLS_ACTION_TYPE_CLICK_CHANGE_PLAN_AD_FREE,
                          ),
                            A(`ad-free`));
                        },
                        children: (0, $.jsx)(m, {
                          id: `settings.ads.changePlan`,
                          defaultMessage: `Change plan`,
                          description: `Button opening the ad-free plan choices dialog`,
                        }),
                      }),
                    }),
                  }),
                }),
              }),
          ],
        })),
      (n[54] = N),
      (n[55] = B),
      (n[56] = M),
      (n[57] = V),
      (n[58] = F),
      (n[59] = o),
      (n[60] = x),
      (n[61] = O),
      (n[62] = L),
      (n[63] = I),
      (n[64] = P),
      (n[65] = Y))
    : (Y = n[65]);
  let X;
  n[66] !== i || n[67] !== k
    ? ((X =
        k === `delete` &&
        (0, $.jsx)(Ee, { accountId: i, onClose: () => A(null) })),
      (n[66] = i),
      (n[67] = k),
      (n[68] = X))
    : (X = n[68]);
  let Ce;
  n[69] !== k || n[70] !== M || n[71] !== ne
    ? ((Ce =
        k === `ad-free` &&
        (0, $.jsx)(De, {
          optOutEligible: ne,
          onClose: () => A(null),
          onOptOut: () => M({ feature: `free_ads_opt_out`, value: !0 }),
        })),
      (n[69] = k),
      (n[70] = M),
      (n[71] = ne),
      (n[72] = Ce))
    : (Ce = n[72]);
  let we;
  return (
    n[73] !== G ||
    n[74] !== K ||
    n[75] !== q ||
    n[76] !== J ||
    n[77] !== be ||
    n[78] !== xe ||
    n[79] !== Y ||
    n[80] !== X ||
    n[81] !== Ce
      ? ((we = (0, $.jsxs)(ye, {
          title: G,
          backSlot: K,
          children: [q, J, be, xe, Y, X, Ce],
        })),
        (n[73] = G),
        (n[74] = K),
        (n[75] = q),
        (n[76] = J),
        (n[77] = be),
        (n[78] = xe),
        (n[79] = Y),
        (n[80] = X),
        (n[81] = Ce),
        (n[82] = we))
      : (we = n[82]),
    we
  );
}
var He, Ue, $;
function We() {
  return (We = e(() => {
    ((He = z()),
      _(),
      B(),
      D(),
      F(),
      (Ue = j()),
      g(),
      T(),
      L(),
      M(),
      v(),
      b(),
      he(),
      C(),
      I(),
      O(),
      d(),
      q(),
      G(),
      o(),
      i(),
      l(),
      Ae(),
      Be(),
      X(),
      ($ = P()));
  }))();
}
function Ge(e) {
  let t = (0, Ke.c)(5),
    { onBack: n } = e,
    r = ge(ae),
    i = ge(ce),
    a = ge(Y),
    o;
  return (
    t[0] !== r || t[1] !== a || t[2] !== n || t[3] !== i
      ? ((o =
          r == null || !a
            ? null
            : (0, qe.jsx)(Ve, { accountId: r, onBack: n }, `${r}:${i}`)),
        (t[0] = r),
        (t[1] = a),
        (t[2] = n),
        (t[3] = i),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
var Ke, qe;
function Je() {
  return (Je = e(() => {
    ((Ke = z()), F(), L(), M(), xe(), We(), (qe = P()));
  }))();
}
Je();
export { Ge as AdsControlsSettings };
//# sourceMappingURL=route-ca1a6b85c333.js.map
