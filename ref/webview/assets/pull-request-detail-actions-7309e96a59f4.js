import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  CEt as r,
  Cst as i,
  EEt as a,
  FE as o,
  GJt as s,
  GS as c,
  IE as l,
  KJt as u,
  KS as d,
  LE as f,
  ME as p,
  MKt as m,
  MS as h,
  Mst as g,
  NS as _,
  Nin as v,
  Nst as y,
  Oin as b,
  PE as x,
  QT as S,
  RE as C,
  Rin as w,
  Sst as T,
  UPt as E,
  US as D,
  WS as O,
  XT as k,
  YPt as A,
  YS as j,
  ZRt as M,
  ZS as N,
  _7t as P,
  cC as F,
  cfn as I,
  dWt as L,
  eC as R,
  eln as z,
  f7t as B,
  j1t as V,
  jEt as H,
  m7t as U,
  oC as W,
  pC as G,
  r9 as K,
  sfn as q,
  tC as J,
  uWt as Y,
  vYt as ee,
  vtt as te,
} from "./app-shared-122c56612a72.js";
import {
  BK as ne,
  DK as re,
  Ju as ie,
  KAn as ae,
  qAn as oe,
  qu as se,
  zK as ce,
} from "./app-initial-69cd8dbddec5.js";
import {
  a as le,
  o as ue,
  t as de,
  u as fe,
} from "./pull-request-actions-f432cd136d63.js";
import { o as pe, s as me } from "./pull-request-detail-model-96f9ca58cc1d.js";
import { n as he, t as ge } from "./pull-request-status-label-dc742d3ef8f6.js";
function _e(e, { action: n, item: r, surface: i }) {
  t(e, Y, { action: n, surface: i, state: ve(r), isAuthor: r.isAuthor });
}
function ve(e) {
  return `canonical` in e
    ? e.state === `closed`
      ? `closed`
      : re({
          canMerge: e.canMerge,
          ciStatus: e.ciStatus,
          hasMergeConflicts: e.mergeBlocker === `conflicts`,
          status:
            e.state === `merged` ? `merged` : e.isDraft ? `draft` : `open`,
        })
    : e.state;
}
function ye(e, { item: n, surface: r }) {
  t(e, L, { surface: r, state: n.state, isAuthor: n.isAuthor });
}
function X() {
  return (X = e(() => {
    (m(), M());
  }))();
}
function be(e) {
  let t = (0, xe.c)(78),
    {
      allowManualMergeWhenAutoMergeEnabled: n,
      autoMergeDisabled: r,
      color: i,
      isAutoMergeDisabling: a,
      isAutoMergeEnabled: s,
      isAutoMergeEnabling: c,
      isAutoMergePending: l,
      isDraft: u,
      isMergePending: d,
      mergeDisabled: f,
      mergeDisabledMessage: m,
      menuItem: g,
      open: _,
      size: y,
      onAutoMergeChange: b,
      onMerge: x,
      onOpenChange: S,
    } = e,
    C = n !== void 0 && n,
    T = i === void 0 ? `secondary` : i,
    E = g !== void 0 && g,
    D = y === void 0 ? `medium` : y,
    O = w(),
    A = D === `medium` ? `w-full justify-center py-3` : void 0;
  if (d || c || a) {
    let e;
    if (d) {
      let n;
      (t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Z.jsx)(v, {
            id: `pullRequestsPage.detail.actions.merging`,
            defaultMessage: `Merging…`,
            description: `Status shown while a pull request is being merged`,
          })),
          (t[0] = n))
        : (n = t[0]),
        (e = n));
    } else if (c) {
      let n;
      (t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Z.jsx)(v, {
            id: `pullRequestsPage.detail.actions.enablingAutoMerge`,
            defaultMessage: `Enabling auto-merge…`,
            description: `Status shown while pull request auto-merge is being enabled`,
          })),
          (t[1] = n))
        : (n = t[1]),
        (e = n));
    } else {
      let n;
      (t[2] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, Z.jsx)(v, {
            id: `pullRequestsPage.detail.actions.disablingAutoMerge`,
            defaultMessage: `Disabling auto-merge…`,
            description: `Status shown while pull request auto-merge is being disabled`,
          })),
          (t[2] = n))
        : (n = t[2]),
        (e = n));
    }
    let n;
    return (
      t[3] !== A || t[4] !== T || t[5] !== e || t[6] !== E || t[7] !== D
        ? ((n = E
            ? (0, Z.jsx)(F.Item, {
                LeftIcon: o,
                "aria-busy": !0,
                "aria-live": `polite`,
                disabled: !0,
                focusableWhenDisabled: !0,
                children: e,
              })
            : (0, Z.jsxs)(p, {
                "aria-live": `polite`,
                className: A,
                color: T,
                disabled: !0,
                role: `status`,
                size: D,
                children: [
                  (0, Z.jsx)(o, { "aria-hidden": !0, className: `icon-sm` }),
                  e,
                ],
              })),
          (t[3] = A),
          (t[4] = T),
          (t[5] = e),
          (t[6] = E),
          (t[7] = D),
          (t[8] = n))
        : (n = t[8]),
      n
    );
  }
  let j = E && !C && s,
    M;
  t[9] !== C ||
  t[10] !== s ||
  t[11] !== l ||
  t[12] !== u ||
  t[13] !== d ||
  t[14] !== E ||
  t[15] !== f ||
  t[16] !== m ||
  t[17] !== x ||
  t[18] !== j
    ? ((M =
        !j && (!s || C)
          ? (0, Z.jsx)(F.Item, {
              disabled: u || f || l || d,
              focusableWhenDisabled: f && m != null,
              tooltipText: f ? m : void 0,
              onSelect: (e) => {
                (E && e.preventDefault(), x());
              },
              children: (0, Z.jsx)(v, {
                id: `pullRequestsPage.detail.actions.merge.menuItem`,
                defaultMessage: `Merge`,
                description: `Menu item that merges the selected pull request`,
              }),
            })
          : null),
      (t[9] = C),
      (t[10] = s),
      (t[11] = l),
      (t[12] = u),
      (t[13] = d),
      (t[14] = E),
      (t[15] = f),
      (t[16] = m),
      (t[17] = x),
      (t[18] = j),
      (t[19] = M))
    : (M = t[19]);
  let N = j ? K : void 0,
    P;
  t[20] !== s || t[21] !== E || t[22] !== b
    ? ((P = (e) => {
        (E && e.preventDefault(), b(!s));
      }),
      (t[20] = s),
      (t[21] = E),
      (t[22] = b),
      (t[23] = P))
    : (P = t[23]);
  let I;
  t[24] === s
    ? (I = t[25])
    : ((I = s
        ? (0, Z.jsx)(v, {
            id: `pullRequestsPage.detail.actions.disableAutoMerge`,
            defaultMessage: `Disable auto-merge`,
            description: `Button label for disabling pull request auto-merge`,
          })
        : (0, Z.jsx)(v, {
            id: `pullRequestsPage.detail.actions.autoMerge.menuItem`,
            defaultMessage: `Enable auto-merge`,
            description: `Menu item that enables auto-merge for a pull request`,
          })),
      (t[24] = s),
      (t[25] = I));
  let L;
  t[26] !== r || t[27] !== j || t[28] !== N || t[29] !== P || t[30] !== I
    ? ((L = (0, Z.jsx)(F.Item, {
        LeftIcon: N,
        disabled: r,
        focusableWhenDisabled: j,
        onSelect: P,
        children: I,
      })),
      (t[26] = r),
      (t[27] = j),
      (t[28] = N),
      (t[29] = P),
      (t[30] = I),
      (t[31] = L))
    : (L = t[31]);
  let R;
  t[32] !== M || t[33] !== L
    ? ((R = (0, Z.jsxs)(Z.Fragment, { children: [M, L] })),
      (t[32] = M),
      (t[33] = L),
      (t[34] = R))
    : (R = t[34]);
  let z = R;
  if (E) {
    let e;
    return (
      t[35] !== z || t[36] !== j
        ? ((e = j
            ? z
            : (0, Z.jsx)(F.FlyoutSubmenuItem, {
                LeftIcon: K,
                contentWidth: `menu`,
                label: (0, Z.jsx)(v, {
                  id: `pullRequestsPage.detail.actions.merge.trigger`,
                  defaultMessage: `Merge`,
                  description: `Button label that opens pull request merge actions`,
                }),
                children: z,
              })),
          (t[35] = z),
          (t[36] = j),
          (t[37] = e))
        : (e = t[37]),
      e
    );
  }
  if (s && !C) {
    let e;
    t[38] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Z.jsx)(v, {
          id: `pullRequestsPage.detail.actions.autoMerge.tooltip`,
          defaultMessage: `Your branch will be merged when all requirements are met`,
          description: `Tooltip explaining when an auto-merge pull request will be merged`,
        })),
        (t[38] = e))
      : (e = t[38]);
    let n;
    t[39] === b ? (n = t[40]) : ((n = () => b(!1)), (t[39] = b), (t[40] = n));
    let i;
    t[41] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, Z.jsx)(v, {
          id: `pullRequestsPage.detail.actions.disableAutoMerge`,
          defaultMessage: `Disable auto-merge`,
          description: `Button label for disabling pull request auto-merge`,
        })),
        (t[41] = i))
      : (i = t[41]);
    let a;
    return (
      t[42] !== r || t[43] !== A || t[44] !== T || t[45] !== D || t[46] !== n
        ? ((a = (0, Z.jsx)(k, {
            side: `bottom`,
            tooltipClassName: `rounded-[20px] px-5 py-3 text-base leading-5`,
            tooltipContent: e,
            tooltipMaxWidth: `253px`,
            variant: `rich`,
            children: (0, Z.jsx)(p, {
              className: A,
              color: T,
              disabled: r,
              size: D,
              onClick: n,
              children: i,
            }),
          })),
          (t[42] = r),
          (t[43] = A),
          (t[44] = T),
          (t[45] = D),
          (t[46] = n),
          (t[47] = a))
        : (a = t[47]),
      a
    );
  }
  let B = u || (f && r) || void 0,
    V = u || l || (f && r),
    H,
    U,
    G;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, Z.jsx)(ce, { "aria-hidden": !0, className: `icon-sm` })),
      (U = (0, Z.jsx)(v, {
        id: `pullRequestsPage.detail.actions.merge.trigger`,
        defaultMessage: `Merge`,
        description: `Button label that opens pull request merge actions`,
      })),
      (G = (0, Z.jsx)(h, {
        "aria-hidden": !0,
        className: `icon-2xs opacity-70`,
      })),
      (t[48] = H),
      (t[49] = U),
      (t[50] = G))
    : ((H = t[48]), (U = t[49]), (G = t[50]));
  let q;
  t[51] !== A || t[52] !== T || t[53] !== D || t[54] !== B || t[55] !== V
    ? ((q = (0, Z.jsxs)(p, {
        "aria-hidden": B,
        className: A,
        color: T,
        disabled: V,
        size: D,
        children: [H, U, G],
      })),
      (t[51] = A),
      (t[52] = T),
      (t[53] = D),
      (t[54] = B),
      (t[55] = V),
      (t[56] = q))
    : (q = t[56]);
  let J = q;
  if (u || (f && r)) {
    let e, n, r, i;
    if (t[57] !== O || t[58] !== u || t[59] !== J || t[60] !== m) {
      i = Symbol.for(`react.early_return_sentinel`);
      bb0: {
        let t = u
          ? O.formatMessage({
              id: `pullRequestsPage.detail.actions.merge.disabled.draft`,
              defaultMessage: `Mark as "Ready for review" to merge`,
              description: `Tooltip explaining why a draft pull request cannot be merged`,
            })
          : m;
        if (t == null) {
          i = J;
          break bb0;
        }
        ((e = k),
          (r = t),
          (n = O.formatMessage(
            {
              id: `pullRequestsPage.detail.actions.merge.disabled.label`,
              defaultMessage: `Merge unavailable: {reason}`,
              description: `Accessible label for a disabled merge button that includes the reason it is unavailable`,
            },
            { reason: t },
          )));
      }
      ((t[57] = O),
        (t[58] = u),
        (t[59] = J),
        (t[60] = m),
        (t[61] = e),
        (t[62] = n),
        (t[63] = r),
        (t[64] = i));
    } else ((e = t[61]), (n = t[62]), (r = t[63]), (i = t[64]));
    if (i !== Symbol.for(`react.early_return_sentinel`)) return i;
    let a = D === `medium` ? `inline-flex w-full` : `inline-flex`,
      o;
    t[65] !== J || t[66] !== n || t[67] !== a
      ? ((o = (0, Z.jsx)(`span`, {
          "aria-label": n,
          "aria-disabled": `true`,
          className: a,
          role: `button`,
          tabIndex: 0,
          children: J,
        })),
        (t[65] = J),
        (t[66] = n),
        (t[67] = a),
        (t[68] = o))
      : (o = t[68]);
    let s;
    return (
      t[69] !== e || t[70] !== r || t[71] !== o
        ? ((s = (0, Z.jsx)(e, { tooltipContent: r, children: o })),
          (t[69] = e),
          (t[70] = r),
          (t[71] = o),
          (t[72] = s))
        : (s = t[72]),
      s
    );
  }
  let Y;
  return (
    t[73] !== z || t[74] !== J || t[75] !== S || t[76] !== _
      ? ((Y = (0, Z.jsx)(W, {
          align: `end`,
          open: _,
          triggerButton: J,
          onOpenChange: S,
          children: z,
        })),
        (t[73] = z),
        (t[74] = J),
        (t[75] = S),
        (t[76] = _),
        (t[77] = Y))
      : (Y = t[77]),
    Y
  );
}
var xe, Z;
function Se() {
  return (Se = e(() => {
    ((xe = q()), b(), x(), G(), te(), l(), S(), _(), ne(), (Z = z()));
  }))();
}
function Ce(e) {
  let t = (0, we.c)(64),
    {
      allowedMergeMethods: r,
      autoMergeDisabled: i,
      autoMergeEnabled: a,
      error: o,
      isAutoMergeDisabling: s,
      isAutoMergeEnabling: l,
      isAutoMergePending: u,
      isDraft: f,
      isMergePending: m,
      isPending: h,
      mergeDisabled: g,
      mergeDisabledMessage: _,
      mergeMethod: y,
      mergeOpen: b,
      onAutoMergeChange: x,
      onMerge: S,
      onMergeMethodChange: C,
      onMergeOpenChange: T,
    } = e,
    E = w(),
    k = r == null || r.length > 1,
    A;
  t[0] !== o || t[1] !== b
    ? ((A =
        o == null || b
          ? null
          : (0, Q.jsx)(`span`, {
              className: `max-w-48 truncate text-xs text-danger`,
              role: `alert`,
              children: o,
            })),
      (t[0] = o),
      (t[1] = b),
      (t[2] = A))
    : (A = t[2]);
  let j;
  t[3] === T
    ? (j = t[4])
    : ((j = () => {
        T(!0);
      }),
      (t[3] = T),
      (t[4] = j));
  let M;
  t[5] !== i ||
  t[6] !== a ||
  t[7] !== s ||
  t[8] !== l ||
  t[9] !== u ||
  t[10] !== f ||
  t[11] !== m ||
  t[12] !== g ||
  t[13] !== _ ||
  t[14] !== x ||
  t[15] !== j
    ? ((M = (0, Q.jsx)(be, {
        allowManualMergeWhenAutoMergeEnabled: !0,
        autoMergeDisabled: i,
        color: `primary`,
        isAutoMergeDisabling: s,
        isAutoMergeEnabled: a,
        isAutoMergeEnabling: l,
        isAutoMergePending: u,
        isDraft: f,
        isMergePending: m,
        mergeDisabled: g,
        mergeDisabledMessage: _,
        size: `toolbar`,
        onAutoMergeChange: x,
        onMerge: j,
      })),
      (t[5] = i),
      (t[6] = a),
      (t[7] = s),
      (t[8] = l),
      (t[9] = u),
      (t[10] = f),
      (t[11] = m),
      (t[12] = g),
      (t[13] = _),
      (t[14] = x),
      (t[15] = j),
      (t[16] = M))
    : (M = t[16]);
  let P;
  t[17] !== h || t[18] !== T
    ? ((P = (e) => {
        h || T(e);
      }),
      (t[17] = h),
      (t[18] = T),
      (t[19] = P))
    : (P = t[19]);
  let F;
  t[20] !== h || t[21] !== S
    ? ((F = (e) => {
        (e.preventDefault(), h || S());
      }),
      (t[20] = h),
      (t[21] = S),
      (t[22] = F))
    : (F = t[22]);
  let I;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Q.jsx)(R, {
        className: `sr-only`,
        children: (0, Q.jsx)(v, {
          id: `pullRequestDetail.merge.title`,
          defaultMessage: `Merge pull request`,
          description: `Title for the pull request merge confirmation`,
        }),
      })),
      (t[23] = I))
    : (I = t[23]);
  let L;
  t[24] === k
    ? (L = t[25])
    : ((L = (0, Q.jsx)(n, {
        className: `sr-only`,
        children: k
          ? (0, Q.jsx)(v, {
              id: `pullRequestDetail.merge.description`,
              defaultMessage: `Choose a merge method and confirm.`,
              description: `Accessible description for pull request merge confirmation when multiple merge methods are available`,
            })
          : (0, Q.jsx)(v, {
              id: `pullRequestDetail.merge.description.singleMethod`,
              defaultMessage: `Confirm the selected merge method.`,
              description: `Accessible description for pull request merge confirmation when the repository permits only one merge method`,
            }),
      })),
      (t[24] = k),
      (t[25] = L));
  let z;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, Q.jsx)(d, {
        children: (0, Q.jsx)(c, {
          title: (0, Q.jsx)(v, {
            id: `pullRequestDetail.merge.title`,
            defaultMessage: `Merge pull request`,
            description: `Title for the pull request merge confirmation`,
          }),
          subtitle: (0, Q.jsx)(v, {
            id: `pullRequestDetail.merge.subtitle`,
            defaultMessage: `GitHub will merge only if the displayed head commit still matches.`,
            description: `Safety explanation in the pull request merge confirmation`,
          }),
        }),
      })),
      (t[26] = z))
    : (z = t[26]);
  let B;
  t[27] !== r || t[28] !== k || t[29] !== E || t[30] !== y || t[31] !== C
    ? ((B = k
        ? (0, Q.jsx)(d, {
            children: (0, Q.jsx)(se, {
              ariaLabel: E.formatMessage({
                id: `pullRequestDetail.merge.method`,
                defaultMessage: `Merge method`,
                description: `Accessible label for choosing how GitHub combines a pull request's commits when merging`,
              }),
              options: [
                {
                  id: `squash`,
                  label: (0, Q.jsx)(v, {
                    id: `pullRequestDetail.merge.squash`,
                    defaultMessage: `Squash`,
                    description: `GitHub squash-merge option that combines the pull request's commits into one commit`,
                  }),
                },
                {
                  id: `merge`,
                  label: (0, Q.jsx)(v, {
                    id: `pullRequestDetail.merge.commit`,
                    defaultMessage: `Merge commit`,
                    description: `GitHub merge-commit option that preserves the pull request's commits and creates a merge commit`,
                  }),
                },
              ].filter((e) => {
                let { id: t } = e;
                return r == null || r.includes(t);
              }),
              selectedId: y,
              onSelect: C,
            }),
          })
        : null),
      (t[27] = r),
      (t[28] = k),
      (t[29] = E),
      (t[30] = y),
      (t[31] = C),
      (t[32] = B))
    : (B = t[32]);
  let V;
  t[33] === o
    ? (V = t[34])
    : ((V =
        o == null
          ? null
          : (0, Q.jsx)(d, {
              children: (0, Q.jsx)(`div`, {
                className: `text-sm text-danger`,
                role: `alert`,
                children: o,
              }),
            })),
      (t[33] = o),
      (t[34] = V));
  let H;
  t[35] === T
    ? (H = t[36])
    : ((H = () => {
        T(!1);
      }),
      (t[35] = T),
      (t[36] = H));
  let U;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Q.jsx)(v, {
        id: `pullRequestDetail.merge.cancel`,
        defaultMessage: `Cancel`,
        description: `Button to cancel merging a pull request`,
      })),
      (t[37] = U))
    : (U = t[37]);
  let W;
  t[38] !== h || t[39] !== H
    ? ((W = (0, Q.jsx)(p, {
        color: `secondary`,
        disabled: h,
        onClick: H,
        children: U,
      })),
      (t[38] = h),
      (t[39] = H),
      (t[40] = W))
    : (W = t[40]);
  let G;
  t[41] === y
    ? (G = t[42])
    : ((G =
        y === `squash`
          ? (0, Q.jsx)(v, {
              id: `pullRequestDetail.merge.confirmSquash`,
              defaultMessage: `Squash and merge`,
              description: `Button to confirm combining a pull request's commits into one commit and merging it`,
            })
          : (0, Q.jsx)(v, {
              id: `pullRequestDetail.merge.confirmMergeCommit`,
              defaultMessage: `Create merge commit`,
              description: `Button to confirm merging a pull request while preserving its individual commits and creating a merge commit`,
            })),
      (t[41] = y),
      (t[42] = G));
  let K;
  t[43] !== h || t[44] !== G
    ? ((K = (0, Q.jsx)(p, {
        color: `primary`,
        loading: h,
        type: `submit`,
        children: G,
      })),
      (t[43] = h),
      (t[44] = G),
      (t[45] = K))
    : (K = t[45]);
  let q;
  t[46] !== W || t[47] !== K
    ? ((q = (0, Q.jsx)(d, { children: (0, Q.jsxs)(O, { children: [W, K] }) })),
      (t[46] = W),
      (t[47] = K),
      (t[48] = q))
    : (q = t[48]);
  let J;
  t[49] !== h ||
  t[50] !== V ||
  t[51] !== q ||
  t[52] !== F ||
  t[53] !== L ||
  t[54] !== B
    ? ((J = (0, Q.jsxs)(D, {
        as: `form`,
        "aria-busy": h,
        onSubmit: F,
        children: [I, L, z, B, V, q],
      })),
      (t[49] = h),
      (t[50] = V),
      (t[51] = q),
      (t[52] = F),
      (t[53] = L),
      (t[54] = B),
      (t[55] = J))
    : (J = t[55]);
  let Y;
  t[56] !== b || t[57] !== J || t[58] !== P
    ? ((Y = (0, Q.jsx)(N, {
        open: b,
        showDialogClose: !1,
        onOpenChange: P,
        children: J,
      })),
      (t[56] = b),
      (t[57] = J),
      (t[58] = P),
      (t[59] = Y))
    : (Y = t[59]);
  let ee;
  return (
    t[60] !== A || t[61] !== Y || t[62] !== M
      ? ((ee = (0, Q.jsxs)(Q.Fragment, { children: [A, M, Y] })),
        (t[60] = A),
        (t[61] = Y),
        (t[62] = M),
        (t[63] = ee))
      : (ee = t[63]),
    ee
  );
}
var we, Q;
function Te() {
  return (Te = e(() => {
    ((we = q()), b(), x(), J(), j(), ie(), Se(), (Q = z()));
  }))();
}
function Ee(e) {
  let t = (0, Oe.c)(24),
    {
      disabled: n,
      menuItems: r,
      pendingStatus: i,
      status: a,
      onStatusChange: o,
    } = e,
    s = n !== void 0 && n,
    c = r !== void 0 && r,
    l = i === void 0 ? null : i,
    u = w();
  if (c) {
    let e;
    return (
      t[0] !== s || t[1] !== o || t[2] !== l || t[3] !== a
        ? ((e = (0, $.jsx)(De, {
            disabled: s,
            keepOpenOnSelect: !0,
            pendingStatus: l,
            status: a,
            onStatusChange: o,
          })),
          (t[0] = s),
          (t[1] = o),
          (t[2] = l),
          (t[3] = a),
          (t[4] = e))
        : (e = t[4]),
      e
    );
  }
  let d;
  t[5] === u
    ? (d = t[6])
    : ((d = u.formatMessage({
        id: `pullRequestSidePanel.status.change`,
        defaultMessage: `Change pull request status`,
        description: `Accessible label for the pull request status dropdown`,
      })),
      (t[5] = u),
      (t[6] = d));
  let m = l != null,
    h;
  t[7] === a
    ? (h = t[8])
    : ((h = (0, $.jsx)(ge, { status: a })), (t[7] = a), (t[8] = h));
  let g;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, $.jsx)(f, { "aria-hidden": !1, asset: T })), (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] !== s || t[11] !== d || t[12] !== m || t[13] !== h
    ? ((_ = (0, $.jsxs)(p, {
        className: `-ms-2`,
        "aria-label": d,
        color: `ghostActive`,
        disabled: s,
        loading: m,
        size: `default`,
        children: [h, g],
      })),
      (t[10] = s),
      (t[11] = d),
      (t[12] = m),
      (t[13] = h),
      (t[14] = _))
    : (_ = t[14]);
  let v;
  t[15] !== s || t[16] !== o || t[17] !== l || t[18] !== a
    ? ((v = (0, $.jsx)(De, {
        disabled: s,
        keepOpenOnSelect: !1,
        pendingStatus: l,
        status: a,
        onStatusChange: o,
      })),
      (t[15] = s),
      (t[16] = o),
      (t[17] = l),
      (t[18] = a),
      (t[19] = v))
    : (v = t[19]);
  let y;
  return (
    t[20] !== s || t[21] !== _ || t[22] !== v
      ? ((y = (0, $.jsx)(W, {
          contentWidth: `xs`,
          disabled: s,
          triggerButton: _,
          children: v,
        })),
        (t[20] = s),
        (t[21] = _),
        (t[22] = v),
        (t[23] = y))
      : (y = t[23]),
    y
  );
}
function De(e) {
  let t = (0, Oe.c)(43),
    {
      disabled: n,
      keepOpenOnSelect: r,
      pendingStatus: i,
      status: a,
      onStatusChange: s,
    } = e,
    c = i === `draft` || void 0,
    l = n || a === `closed` || a === `draft`,
    u = i === `draft`,
    d;
  t[0] !== i || t[1] !== a
    ? ((d =
        i === `draft`
          ? (0, $.jsx)(o, { className: `icon-xs` })
          : a === `draft` && (0, $.jsx)(f, { "aria-hidden": !1, asset: g })),
      (t[0] = i),
      (t[1] = a),
      (t[2] = d))
    : (d = t[2]);
  let p;
  t[3] !== r || t[4] !== s
    ? ((p = (e) => {
        (r && e.preventDefault(), s(`draft`));
      }),
      (t[3] = r),
      (t[4] = s),
      (t[5] = p))
    : (p = t[5]);
  let m;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, $.jsx)(v, {
        id: `pullRequestSidePanel.status.draft`,
        defaultMessage: `Draft`,
        description: `Draft pull request status option`,
      })),
      (t[6] = m))
    : (m = t[6]);
  let h;
  t[7] !== c || t[8] !== l || t[9] !== u || t[10] !== d || t[11] !== p
    ? ((h = (0, $.jsx)(F.Item, {
        "aria-busy": c,
        disabled: l,
        focusableWhenDisabled: u,
        rightIcon: d,
        onSelect: p,
        children: m,
      })),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = p),
      (t[12] = h))
    : (h = t[12]);
  let _ = i === `open` || void 0,
    y = n || a === `open`,
    b = i === `open`,
    x;
  t[13] !== i || t[14] !== a
    ? ((x =
        i === `open`
          ? (0, $.jsx)(o, { className: `icon-xs` })
          : a === `open` && (0, $.jsx)(f, { "aria-hidden": !1, asset: g })),
      (t[13] = i),
      (t[14] = a),
      (t[15] = x))
    : (x = t[15]);
  let S;
  t[16] !== r || t[17] !== s
    ? ((S = (e) => {
        (r && e.preventDefault(), s(`open`));
      }),
      (t[16] = r),
      (t[17] = s),
      (t[18] = S))
    : (S = t[18]);
  let C;
  t[19] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = (0, $.jsx)(v, {
        id: `pullRequestSidePanel.status.open`,
        defaultMessage: `Ready for review`,
        description: `Ready for review pull request status option`,
      })),
      (t[19] = C))
    : (C = t[19]);
  let w;
  t[20] !== b || t[21] !== x || t[22] !== S || t[23] !== _ || t[24] !== y
    ? ((w = (0, $.jsx)(F.Item, {
        "aria-busy": _,
        disabled: y,
        focusableWhenDisabled: b,
        rightIcon: x,
        onSelect: S,
        children: C,
      })),
      (t[20] = b),
      (t[21] = x),
      (t[22] = S),
      (t[23] = _),
      (t[24] = y),
      (t[25] = w))
    : (w = t[25]);
  let T = i === `closed` || void 0,
    E = n || a === `closed`,
    D = i === `closed`,
    O;
  t[26] !== i || t[27] !== a
    ? ((O =
        i === `closed`
          ? (0, $.jsx)(o, { className: `icon-xs` })
          : a === `closed` && (0, $.jsx)(f, { "aria-hidden": !1, asset: g })),
      (t[26] = i),
      (t[27] = a),
      (t[28] = O))
    : (O = t[28]);
  let k;
  t[29] !== r || t[30] !== s
    ? ((k = (e) => {
        (r && e.preventDefault(), s(`closed`));
      }),
      (t[29] = r),
      (t[30] = s),
      (t[31] = k))
    : (k = t[31]);
  let A;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, $.jsx)(v, {
        id: `pullRequestSidePanel.status.close`,
        defaultMessage: `Closed`,
        description: `Closed pull request status option`,
      })),
      (t[32] = A))
    : (A = t[32]);
  let j;
  t[33] !== T || t[34] !== E || t[35] !== D || t[36] !== O || t[37] !== k
    ? ((j = (0, $.jsx)(F.Item, {
        "aria-busy": T,
        disabled: E,
        focusableWhenDisabled: D,
        rightIcon: O,
        onSelect: k,
        children: A,
      })),
      (t[33] = T),
      (t[34] = E),
      (t[35] = D),
      (t[36] = O),
      (t[37] = k),
      (t[38] = j))
    : (j = t[38]);
  let M;
  return (
    t[39] !== w || t[40] !== j || t[41] !== h
      ? ((M = (0, $.jsxs)($.Fragment, { children: [h, w, j] })),
        (t[39] = w),
        (t[40] = j),
        (t[41] = h),
        (t[42] = M))
      : (M = t[42]),
    M
  );
}
var Oe, $;
function ke() {
  return (ke = e(() => {
    ((Oe = q()), y(), i(), b(), x(), G(), C(), l(), he(), ($ = z()));
  }))();
}
function Ae(e) {
  let t = (0, Pe.c)(7),
    {
      account: n,
      defaultMergeMenuOpen: r,
      detail: i,
      placement: a,
      source: o,
      workspaceRequest: s,
    } = e,
    c = r !== void 0 && r,
    l = o === void 0 ? `pull_requests_page` : o;
  if (
    !i.isAuthor ||
    i.state === `merged` ||
    (a !== `header` &&
      a !== `status` &&
      a !== `status-menu` &&
      i.state !== `open`)
  )
    return null;
  let u;
  return (
    t[0] !== n ||
    t[1] !== c ||
    t[2] !== i ||
    t[3] !== a ||
    t[4] !== l ||
    t[5] !== s
      ? ((u = (0, Ie.jsx)(je, {
          account: n,
          defaultMergeMenuOpen: c,
          detail: i,
          placement: a,
          source: l,
          workspaceRequest: s,
        })),
        (t[0] = n),
        (t[1] = c),
        (t[2] = i),
        (t[3] = a),
        (t[4] = l),
        (t[5] = s),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function je(e) {
  let t = (0, Pe.c)(101),
    {
      account: n,
      defaultMergeMenuOpen: r,
      detail: i,
      placement: o,
      source: c,
      workspaceRequest: l,
    } = e,
    u = U(s),
    d = w(),
    f;
  t[0] !== n || t[1] !== i.pullRequest
    ? ((f = { account: n, pullRequest: i.pullRequest }),
      (t[0] = n),
      (t[1] = i.pullRequest),
      (t[2] = f))
    : (f = t[2]);
  let p = f,
    m = P(le, p),
    h = P(fe, p),
    g = P(ue, p),
    [_, v] = (0, Fe.useState)(r),
    [y, b] = (0, Fe.useState)(null),
    [x, S] = (0, Fe.useState)(!1),
    C = H(V.pullRequestMergeMethod),
    [T, E] = (0, Fe.useState)(null),
    D =
      i.state !== `open` ||
      i.mergeBlocker != null ||
      i.ciStatus === `failing` ||
      i.ciStatus === `pending` ||
      !i.canMerge ||
      m,
    O =
      h.isPending && h.variables?.action === `toggle-auto-merge`
        ? h.variables.enabled
        : null,
    k = h.isPending ? h.variables?.action : null,
    j = null;
  k === `mark-draft`
    ? (j = `draft`)
    : k === `close`
      ? (j = `closed`)
      : (k === `mark-ready` || k === `reopen` || k === `reopen-ready`) &&
        (j = `open`);
  let M = O ?? i.isAutoMergeEnabled === !0,
    N = i.state !== `open` || (!M && i.isDraft) || m,
    F = x ? `squash` : (y ?? C ?? `merge`),
    I;
  t[3] !== i.allowedMergeMethods || t[4] !== F || t[5] !== x
    ? ((I =
        !x &&
        i.allowedMergeMethods != null &&
        !i.allowedMergeMethods.includes(F)
          ? (i.allowedMergeMethods[0] ?? F)
          : F),
      (t[3] = i.allowedMergeMethods),
      (t[4] = F),
      (t[5] = x),
      (t[6] = I))
    : (I = t[6]);
  let L = I,
    R = i.state === `closed` ? `closed` : i.isDraft ? `draft` : `open`,
    z = c === `pull_request_board` ? `thread_side_panel` : `pull_request_page`,
    B;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((B = () => {
        (E(null), v(!0));
      }),
      (t[7] = B))
    : (B = t[7]);
  let W =
      (o === `header` || o === `side-panel`) &&
      i.isAuthor &&
      i.state === `open` &&
      !i.isDraft &&
      !M &&
      !m,
    G;
  (t[8] === W ? (G = t[9]) : ((G = { enabled: W }), (t[8] = W), (t[9] = G)),
    oe(`git.mergePullRequest`, B, G));
  let K;
  t[10] !== o || t[11] !== u || t[12] !== c
    ? ((K = function (e) {
        (E(e),
          (c === `pull_request_board` || o === `status`) &&
            u.get(A).danger(e, {
              errorAnalytics: {
                toastId: `pullRequestDetailActions.showError`,
              },
            }));
      }),
      (t[10] = o),
      (t[11] = u),
      (t[12] = c),
      (t[13] = K))
    : (K = t[13]);
  let q = K,
    J;
  t[14] !== d || t[15] !== C || t[16] !== u || t[17] !== x
    ? ((J = function () {
        x &&
          C !== `squash` &&
          a(u, V.pullRequestMergeMethod, `squash`).catch(() => {
            u.get(A).danger(
              d.formatMessage({
                id: `pullRequestDetail.actions.squashPreferenceError`,
                defaultMessage: `Couldn’t save squash as your default merge method`,
                description: `Toast shown when saving squash as the preferred pull request merge method fails after a successful pull request action`,
              }),
              {
                errorAnalytics: {
                  toastId: `pullRequestDetail.actions.squashPreferenceError`,
                },
              },
            );
          });
      }),
      (t[14] = d),
      (t[15] = C),
      (t[16] = u),
      (t[17] = x),
      (t[18] = J))
    : (J = t[18]);
  let Y = J,
    ee;
  t[19] !== i ||
  t[20] !== p ||
  t[21] !== u ||
  t[22] !== q ||
  t[23] !== c ||
  t[24] !== R ||
  t[25] !== z ||
  t[26] !== l
    ? ((ee = function (e) {
        let t = pe(R, e, i.isDraft);
        (E(null),
          _e(u, { action: Me(t), item: i, surface: z }),
          u
            .get(fe, p)
            .mutateAsync({ ...p, action: t, source: c, workspaceRequest: l })
            .catch((e) => {
              q(e.message);
            }));
      }),
      (t[19] = i),
      (t[20] = p),
      (t[21] = u),
      (t[22] = q),
      (t[23] = c),
      (t[24] = R),
      (t[25] = z),
      (t[26] = l),
      (t[27] = ee))
    : (ee = t[27]);
  let te = ee,
    ne;
  t[28] !== d || t[29] !== L || t[30] !== q
    ? ((ne = function (e, t) {
        if (
          t &&
          L === `merge` &&
          /merge commits are not allowed on this repository/i.test(e.message)
        ) {
          (S(!0),
            q(
              d.formatMessage({
                id: `pullRequestDetail.actions.repoRestrictionError`,
                defaultMessage: `Merge commits are disabled in this repository; try again with squash`,
                description: `Error shown when a repository disallows merge commits and the next pull request action will use squash`,
              }),
            ));
          return;
        }
        q(e.message);
      }),
      (t[28] = d),
      (t[29] = L),
      (t[30] = q),
      (t[31] = ne))
    : (ne = t[31]);
  let re = ne,
    ie;
  t[32] !== i ||
  t[33] !== d ||
  t[34] !== p ||
  t[35] !== L ||
  t[36] !== Y ||
  t[37] !== u ||
  t[38] !== re ||
  t[39] !== c ||
  t[40] !== z ||
  t[41] !== l
    ? ((ie = function (e) {
        (E(null),
          _e(u, {
            action: e ? `enable_auto_merge` : `disable_auto_merge`,
            item: i,
            surface: z,
          }),
          u
            .get(fe, p)
            .mutateAsync({
              ...p,
              action: `toggle-auto-merge`,
              enabled: e,
              mergeMethod: L,
              source: c,
              workspaceRequest: l,
            })
            .then(() => {
              (e && Y(),
                S(!1),
                c === `pull_request_board` &&
                  u.get(A).success(
                    d.formatMessage({
                      id: `pullRequestsPage.detail.actions.enableAutoMerge.success`,
                      defaultMessage: `Updated auto-merge`,
                      description: `Toast shown after updating auto-merge for the selected pull request`,
                    }),
                  ));
            })
            .catch((t) => {
              re(t, e);
            }));
      }),
      (t[32] = i),
      (t[33] = d),
      (t[34] = p),
      (t[35] = L),
      (t[36] = Y),
      (t[37] = u),
      (t[38] = re),
      (t[39] = c),
      (t[40] = z),
      (t[41] = l),
      (t[42] = ie))
    : (ie = t[42]);
  let ae = ie,
    se;
  t[43] !== i ||
  t[44] !== d ||
  t[45] !== p ||
  t[46] !== L ||
  t[47] !== Y ||
  t[48] !== u ||
  t[49] !== re ||
  t[50] !== c ||
  t[51] !== z ||
  t[52] !== l
    ? ((se = function () {
        (E(null),
          _e(u, { action: `merge`, item: i, surface: z }),
          u
            .get(ue, p)
            .mutateAsync({
              expectedHeadRevision: i.headRevision,
              mergeMethod: L,
              source: c,
              workspaceRequest: l,
            })
            .then(() => {
              (Y(),
                S(!1),
                c === `pull_request_board`
                  ? u.get(A).success(
                      d.formatMessage({
                        id: `pullRequestsPage.detail.merge.success`,
                        defaultMessage: `Merged pull request`,
                        description: `Toast shown after merging the selected pull request from the PR side panel`,
                      }),
                    )
                  : v(!1));
            })
            .catch((e) => {
              re(e, !0);
            }));
      }),
      (t[43] = i),
      (t[44] = d),
      (t[45] = p),
      (t[46] = L),
      (t[47] = Y),
      (t[48] = u),
      (t[49] = re),
      (t[50] = c),
      (t[51] = z),
      (t[52] = l),
      (t[53] = se))
    : (se = t[53]);
  let ce = se;
  if (o === `status` || o === `status-menu`) {
    let e = o === `status-menu`,
      n;
    return (
      t[54] !== m || t[55] !== j || t[56] !== R || t[57] !== e || t[58] !== te
        ? ((n = (0, Ie.jsx)(Ee, {
            disabled: m,
            menuItems: e,
            pendingStatus: j,
            status: R,
            onStatusChange: te,
          })),
          (t[54] = m),
          (t[55] = j),
          (t[56] = R),
          (t[57] = e),
          (t[58] = te),
          (t[59] = n))
        : (n = t[59]),
      n
    );
  }
  if (o === `side-panel` || o === `merge-menu`) {
    let e = O === !1,
      n = O === !0,
      r = h.isPending,
      a = i.isDraft,
      s = g.isPending,
      c;
    t[60] !== i || t[61] !== d || t[62] !== m
      ? ((c = Ne(i, m, d)), (t[60] = i), (t[61] = d), (t[62] = m), (t[63] = c))
      : (c = t[63]);
    let l = o === `merge-menu`,
      u;
    return (
      t[64] !== N ||
      t[65] !== M ||
      t[66] !== i.isDraft ||
      t[67] !== D ||
      t[68] !== g.isPending ||
      t[69] !== _ ||
      t[70] !== ce ||
      t[71] !== e ||
      t[72] !== n ||
      t[73] !== c ||
      t[74] !== l ||
      t[75] !== ae ||
      t[76] !== h.isPending
        ? ((u = (0, Ie.jsx)(be, {
            autoMergeDisabled: N,
            isAutoMergeDisabling: e,
            isAutoMergeEnabled: M,
            isAutoMergeEnabling: n,
            isAutoMergePending: r,
            isDraft: a,
            isMergePending: s,
            mergeDisabled: D,
            mergeDisabledMessage: c,
            menuItem: l,
            open: _,
            onAutoMergeChange: ae,
            onMerge: ce,
            onOpenChange: v,
          })),
          (t[64] = N),
          (t[65] = M),
          (t[66] = i.isDraft),
          (t[67] = D),
          (t[68] = g.isPending),
          (t[69] = _),
          (t[70] = ce),
          (t[71] = e),
          (t[72] = n),
          (t[73] = c),
          (t[74] = l),
          (t[75] = ae),
          (t[76] = h.isPending),
          (t[77] = u))
        : (u = t[77]),
      u
    );
  }
  let de = i.allowedMergeMethods,
    me = O === !1,
    he = O === !0,
    ge = h.isPending,
    ve = i.isDraft,
    ye = g.isPending,
    X;
  t[78] !== i || t[79] !== d || t[80] !== m
    ? ((X = Ne(i, m, d)), (t[78] = i), (t[79] = d), (t[80] = m), (t[81] = X))
    : (X = t[81]);
  let xe, Z;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (e) => {
        (b(e), S(!1));
      }),
      (Z = (e) => {
        (e && E(null), v(e));
      }),
      (t[82] = xe),
      (t[83] = Z))
    : ((xe = t[82]), (Z = t[83]));
  let Se;
  return (
    t[84] !== N ||
    t[85] !== M ||
    t[86] !== i.allowedMergeMethods ||
    t[87] !== i.isDraft ||
    t[88] !== T ||
    t[89] !== m ||
    t[90] !== D ||
    t[91] !== L ||
    t[92] !== g.isPending ||
    t[93] !== _ ||
    t[94] !== ce ||
    t[95] !== me ||
    t[96] !== he ||
    t[97] !== X ||
    t[98] !== ae ||
    t[99] !== h.isPending
      ? ((Se = (0, Ie.jsx)(Ce, {
          allowedMergeMethods: de,
          autoMergeDisabled: N,
          autoMergeEnabled: M,
          error: T,
          isAutoMergeDisabling: me,
          isAutoMergeEnabling: he,
          isAutoMergePending: ge,
          isDraft: ve,
          isMergePending: ye,
          isPending: m,
          mergeDisabled: D,
          mergeDisabledMessage: X,
          mergeMethod: L,
          mergeOpen: _,
          onAutoMergeChange: ae,
          onMerge: ce,
          onMergeMethodChange: xe,
          onMergeOpenChange: Z,
        })),
        (t[84] = N),
        (t[85] = M),
        (t[86] = i.allowedMergeMethods),
        (t[87] = i.isDraft),
        (t[88] = T),
        (t[89] = m),
        (t[90] = D),
        (t[91] = L),
        (t[92] = g.isPending),
        (t[93] = _),
        (t[94] = ce),
        (t[95] = me),
        (t[96] = he),
        (t[97] = X),
        (t[98] = ae),
        (t[99] = h.isPending),
        (t[100] = Se))
      : (Se = t[100]),
    Se
  );
}
function Me(e) {
  switch (e) {
    case `close`:
      return `close`;
    case `mark-draft`:
      return `mark_draft`;
    case `mark-ready`:
      return `mark_ready`;
    case `reopen`:
    case `reopen-ready`:
      return `reopen`;
  }
}
function Ne(e, t, n) {
  return t
    ? n.formatMessage({
        id: `pullRequestDetail.actions.merge.disabled.pending`,
        defaultMessage: `Another pull request update is in progress`,
        description: `Tooltip explaining why the merge button is disabled while another pull request update is running`,
      })
    : e.state === `closed`
      ? n.formatMessage({
          id: `pullRequestDetail.actions.merge.disabled.closed`,
          defaultMessage: `Reopen this pull request before merging`,
          description: `Tooltip explaining why a closed pull request cannot be merged`,
        })
      : e.isDraft
        ? n.formatMessage({
            id: `pullRequestDetail.actions.merge.disabled.draft`,
            defaultMessage: `Mark this pull request ready for review before merging`,
            description: `Tooltip explaining why a draft pull request cannot be merged`,
          })
        : e.mergeBlocker === `conflicts`
          ? n.formatMessage({
              id: `pullRequestDetail.actions.merge.disabled.conflicts`,
              defaultMessage: `Resolve merge conflicts before merging`,
              description: `Tooltip explaining why a pull request with conflicts cannot be merged`,
            })
          : e.mergeBlocker === `unknown`
            ? n.formatMessage({
                id: `pullRequestDetail.actions.merge.disabled.unknown`,
                defaultMessage: `GitHub is still checking whether this can be merged`,
                description: `Tooltip explaining that GitHub has not finished determining whether a pull request can be merged`,
              })
            : e.ciStatus === `failing`
              ? n.formatMessage({
                  id: `pullRequestDetail.actions.merge.disabled.failingChecks`,
                  defaultMessage: `Fix failing checks before merging`,
                  description: `Tooltip explaining why a pull request with failing checks cannot be merged`,
                })
              : e.ciStatus === `pending`
                ? n.formatMessage({
                    id: `pullRequestDetail.actions.merge.disabled.pendingChecks`,
                    defaultMessage: `Wait for checks to finish before merging`,
                    description: `Tooltip explaining why a pull request with pending checks cannot be merged`,
                  })
                : e.canMerge
                  ? null
                  : n.formatMessage({
                      id: `pullRequestDetail.actions.merge.disabled.blocked`,
                      defaultMessage: `This pull request can’t be merged yet`,
                      description: `Fallback tooltip explaining why a pull request cannot be merged`,
                    });
}
var Pe, Fe, Ie;
function Le() {
  return (Le = e(() => {
    ((Pe = q()),
      B(),
      ee(),
      (Fe = I()),
      b(),
      ae(),
      E(),
      X(),
      u(),
      r(),
      de(),
      Te(),
      me(),
      Se(),
      ke(),
      (Ie = z()));
  }))();
}
export { X as a, Se as i, Le as n, _e as o, be as r, ye as s, Ae as t };
//# sourceMappingURL=pull-request-detail-actions-7309e96a59f4.js.map
