import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  DCt as n,
  GJt as ee,
  HMt as r,
  Hcn as i,
  KJt as a,
  LE as o,
  ME as te,
  MKt as s,
  Mst as c,
  Nin as l,
  Nst as u,
  OCt as d,
  Oin as f,
  PE as p,
  QT as m,
  RE as h,
  Rin as g,
  Ucn as _,
  WMt as v,
  XT as ne,
  ZRt as y,
  cC as b,
  dat as x,
  eln as S,
  f7t as C,
  m7t as re,
  oC as w,
  pC as T,
  sfn as E,
  uat as D,
  wKt as ie,
  y7t as O,
} from "./app-shared-122c56612a72.js";
import {
  LJ as ae,
  Nf as k,
  Pf as oe,
  RJ as A,
  XM as j,
  YM as se,
  fzt as M,
  uzt as N,
} from "./app-initial-69cd8dbddec5.js";
import { Du as ce, Ou as P } from "./app-primary-1a9a7a89414a.js";
function le(e) {
  let t = (0, F.c)(28),
    n,
    r,
    i;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (i = t[3]))
    : (({ eligible: n, onTryNow: r, ...i } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = i));
  let a = re(ee),
    o = O(N),
    s = O(L),
    c = v(n && `242176852`) && o && !s,
    u;
  t[4] === a
    ? (u = t[5])
    : ((u = () => {
        a.set(L, !0);
      }),
      (t[4] = a),
      (t[5] = u));
  let d = u,
    f = c ? !0 : i.open,
    p;
  t[6] !== d || t[7] !== i || t[8] !== c
    ? ((p = (e) => {
        (c && !e && d(), i.onOpenChange?.(e));
      }),
      (t[6] = d),
      (t[7] = i),
      (t[8] = c),
      (t[9] = p))
    : (p = t[9]);
  let m = c ? `bottom` : i.side,
    h = c ? `coachmark` : i.variant,
    g = c || i.interactive,
    _ = c || i.keyboardNavigation,
    y = c || i.disableHoverOpen,
    b = !c && i.closeOnTriggerBlur,
    x = !c && i.closeOnPointerLeave,
    S = !c && i.closeOnWindowBlur,
    C;
  t[10] !== d || t[11] !== r || t[12] !== i.tooltipContent || t[13] !== c
    ? ((C = c
        ? (0, I.jsxs)(`div`, {
            className: `flex w-full min-w-0 flex-col gap-2 select-none`,
            children: [
              (0, I.jsx)(`span`, {
                className: `font-bold`,
                children: (0, I.jsx)(l, {
                  id: `composer.runLocation.cloudNux.title`,
                  defaultMessage: `Continue across devices`,
                  description: `Heading of the announcement tooltip on the Work composer run-location picker, inviting external users to switch from local to cloud orchestration`,
                }),
              }),
              (0, I.jsx)(`span`, {
                children: (0, I.jsx)(l, {
                  id: `composer.runLocation.cloudNux.description`,
                  defaultMessage: `Run chats in the cloud to continue on web or mobile, with access to files and tools on your connected computer.`,
                  description: `Body of the Work cloud orchestrator announcement for users with the local executor enabled; cloud orchestration retains local file access and the user can choose local again`,
                }),
              }),
              (0, I.jsx)(`div`, {
                className: `flex items-center justify-end`,
                children: (0, I.jsx)(te, {
                  color: `primary`,
                  size: `workPopover`,
                  onClick: (e) => {
                    (e.stopPropagation(), r(), d());
                  },
                  children: (0, I.jsx)(l, {
                    id: `composer.runLocation.cloudNux.tryNow`,
                    defaultMessage: `Try now`,
                    description: `Button switching the Work composer to cloud orchestration and dismissing the announcement tooltip`,
                  }),
                }),
              }),
            ],
          })
        : i.tooltipContent),
      (t[10] = d),
      (t[11] = r),
      (t[12] = i.tooltipContent),
      (t[13] = c),
      (t[14] = C))
    : (C = t[14]);
  let w;
  return (
    t[15] !== i ||
    t[16] !== x ||
    t[17] !== S ||
    t[18] !== C ||
    t[19] !== f ||
    t[20] !== p ||
    t[21] !== m ||
    t[22] !== h ||
    t[23] !== g ||
    t[24] !== _ ||
    t[25] !== y ||
    t[26] !== b
      ? ((w = (0, I.jsx)(ne, {
          ...i,
          open: f,
          onOpenChange: p,
          side: m,
          variant: h,
          interactive: g,
          keyboardNavigation: _,
          disableHoverOpen: y,
          closeOnTriggerClick: !0,
          closeOnTriggerBlur: b,
          closeOnPointerLeave: x,
          closeOnWindowBlur: S,
          tooltipContent: C,
        })),
        (t[15] = i),
        (t[16] = x),
        (t[17] = S),
        (t[18] = C),
        (t[19] = f),
        (t[20] = p),
        (t[21] = m),
        (t[22] = h),
        (t[23] = g),
        (t[24] = _),
        (t[25] = y),
        (t[26] = b),
        (t[27] = w))
      : (w = t[27]),
    w
  );
}
var F, I, L;
function R() {
  return (R = e(() => {
    ((F = E()),
      C(),
      f(),
      p(),
      m(),
      a(),
      r(),
      n(),
      M(),
      (I = S()),
      (L = d(`work-cloud-orchestrator-nux-dismissed`, !1)));
  }))();
}
function z(e) {
  let n = (0, ue.c)(71),
    {
      cloudUsesLocalExecutor: r,
      changeDisabledReason: a,
      isLocalExecutorStarting: s,
      onRunLocationChange: u,
      runLocationState: d,
    } = e,
    f = re(ee),
    p = g(),
    { canChooseLocation: m, effectiveLocation: h, unavailableReasons: _ } = d,
    v;
  n[0] !== a || n[1] !== h || n[2] !== u || n[3] !== f
    ? ((v = (e, n) => {
        (a == null || e === h) &&
          (u(e),
          (h === `cloud` || h === `local`) &&
            h !== e &&
            t(f, ie, { previousLocation: h, selectedLocation: e, source: n }));
      }),
      (n[0] = a),
      (n[1] = h),
      (n[2] = u),
      (n[3] = f),
      (n[4] = v))
    : (v = n[4]);
  let y = v,
    S;
  n[5] === _.cloud
    ? (S = n[6])
    : ((S = se(_.cloud)), (n[5] = _.cloud), (n[6] = S));
  let C = S,
    T;
  n[7] !== m ||
  n[8] !== a ||
  n[9] !== h ||
  n[10] !== _.cloud ||
  n[11] !== _.local
    ? ((T = null),
      m && a == null && h === `cloud` && _.local == null
        ? (T = `local`)
        : m && a == null && h === `local` && _.cloud == null && (T = `cloud`),
      (n[7] = m),
      (n[8] = a),
      (n[9] = h),
      (n[10] = _.cloud),
      (n[11] = _.local),
      (n[12] = T))
    : (T = n[12]);
  let E;
  n[13] !== T || n[14] !== y
    ? ((E = () => {
        T != null && y(T, `keyboard`);
      }),
      (n[13] = T),
      (n[14] = y),
      (n[15] = E))
    : (E = n[15]);
  let D = T != null,
    O;
  if (
    (n[16] === D
      ? (O = n[17])
      : ((O = { enabled: D }), (n[16] = D), (n[17] = O)),
    oe(`composer.toggleWorkRunLocation`, E, O),
    !m)
  )
    return null;
  let k = h === `local` ? void 0 : a;
  if (_.local === `workspace-disabled`) {
    let e;
    (n[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, B.jsxs)(`span`, {
          children: [
            (0, B.jsx)(o, {
              className: `me-1 inline-block align-middle`,
              "aria-hidden": !1,
              asset: x,
            }),
            (0, B.jsx)(l, {
              id: `composer.runLocation.local.tooltip.workspaceDisabled`,
              defaultMessage: `Your workspace administrator has disabled Work on your computer`,
              description: `Tooltip on the disabled local Work composer option when the member's workspace role does not grant the Work Local permission`,
            }),
          ],
        })),
        (n[18] = e))
      : (e = n[18]),
      (k = e));
  }
  let A = h === `cloud` ? void 0 : a;
  if (_.cloud === `workspace-disabled`) {
    let e;
    (n[19] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, B.jsxs)(`span`, {
          children: [
            (0, B.jsx)(o, {
              className: `me-1 inline-block align-middle`,
              "aria-hidden": !1,
              asset: x,
            }),
            (0, B.jsx)(l, {
              id: `composer.runLocation.cloud.tooltip.workspaceDisabled`,
              defaultMessage: `Your workspace administrator has disabled Work in the cloud`,
              description: `Tooltip on the disabled Cloud Work composer option when the member's workspace role does not grant the Work Cloud permission`,
            }),
          ],
        })),
        (n[19] = e))
      : (e = n[19]),
      (A = e));
  } else if (C != null) {
    let e;
    (n[20] === C
      ? (e = n[21])
      : ((e = (0, B.jsx)(l, { ...C })), (n[20] = C), (n[21] = e)),
      (A = e));
  }
  let j;
  n[22] !== p || n[23] !== s
    ? ((j = s
        ? p.formatMessage({
            id: `composer.runLocation.triggerLabel.localExecutorStarting`,
            defaultMessage: `Choose where to run this task. Local execution is starting…`,
            description: `Accessible label for the run location menu while local execution starts`,
          })
        : p.formatMessage({
            id: `composer.runLocation.triggerLabel`,
            defaultMessage: `Choose where to run this chat`,
            description: `Accessible label for the run location menu`,
          })),
      (n[22] = p),
      (n[23] = s),
      (n[24] = j))
    : (j = n[24]);
  let M = j,
    N;
  n[25] !== h || n[26] !== s
    ? ((N =
        h === `cloud`
          ? (0, B.jsx)(ce, {
              className: i(`icon-xs`, s && `motion-safe:animate-pulse`),
            })
          : null),
      (n[25] = h),
      (n[26] = s),
      (n[27] = N))
    : (N = n[27]);
  let P;
  n[28] === h
    ? (P = n[29])
    : ((P = h === `local` ? (0, B.jsx)(ae, { className: `icon-xs` }) : null),
      (n[28] = h),
      (n[29] = P));
  let F;
  n[30] === h
    ? (F = n[31])
    : ((F = h == null ? (0, B.jsx)(o, { "aria-hidden": !1, asset: x }) : null),
      (n[30] = h),
      (n[31] = F));
  let I;
  n[32] !== s || n[33] !== N || n[34] !== P || n[35] !== F || n[36] !== M
    ? ((I = (0, B.jsxs)(te, {
        "aria-busy": s,
        "aria-label": M,
        "data-composer-navigation-target": `run-location`,
        color: `ghost`,
        size: `composerSm`,
        uniform: !0,
        children: [N, P, F],
      })),
      (n[32] = s),
      (n[33] = N),
      (n[34] = P),
      (n[35] = F),
      (n[36] = M),
      (n[37] = I))
    : (I = n[37]);
  let L = I,
    R;
  n[38] !== a ||
  n[39] !== r ||
  n[40] !== h ||
  n[41] !== y ||
  n[42] !== L ||
  n[43] !== M ||
  n[44] !== _.cloud
    ? ((R = r
        ? (0, B.jsx)(le, {
            cloneCustomTrigger: !0,
            tooltipContent: M,
            eligible: h === `local` && _.cloud == null && a == null,
            onTryNow: () => y(`cloud`, `nux`),
            children: L,
          })
        : (0, B.jsx)(ne, {
            cloneCustomTrigger: !0,
            tooltipContent: M,
            children: L,
          })),
      (n[38] = a),
      (n[39] = r),
      (n[40] = h),
      (n[41] = y),
      (n[42] = L),
      (n[43] = M),
      (n[44] = _.cloud),
      (n[45] = R))
    : (R = n[45]);
  let z;
  n[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = (0, B.jsx)(b.Title, {
        children: (0, B.jsx)(l, {
          id: `composer.runLocation.title.question`,
          defaultMessage: `Where should this chat run?`,
          description: `Header above the run location options in the composer action bar`,
        }),
      })),
      (n[46] = z))
    : (z = n[46]);
  let V = h === `local` ? c : void 0,
    H = _.local != null || (h !== `local` && a != null),
    U;
  n[47] === y
    ? (U = n[48])
    : ((U = () => y(`local`, `menu`)), (n[47] = y), (n[48] = U));
  let W;
  n[49] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((W = (0, B.jsx)(`span`, {
        className: `text-codex-description`,
        children: (0, B.jsx)(l, {
          id: `composer.runLocation.local.description`,
          defaultMessage: `This chat stays on this computer`,
          description: `Description explaining file access when a task runs on the user's computer`,
        }),
      })),
      (n[49] = W))
    : (W = n[49]);
  let G;
  n[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, B.jsx)(l, {
        id: `composer.runLocation.local.optionLabel`,
        defaultMessage: `On your computer`,
        description: `Option to run a task on the user's computer`,
      })),
      (n[50] = G))
    : (G = n[50]);
  let K;
  n[51] !== k || n[52] !== V || n[53] !== H || n[54] !== U
    ? ((K = (0, B.jsx)(b.Item, {
        LeftIcon: ae,
        rightIconAsset: V,
        disabled: H,
        focusableWhenDisabled: !0,
        onClick: U,
        allowWrap: !0,
        SubText: W,
        tooltipText: k,
        children: G,
      })),
      (n[51] = k),
      (n[52] = V),
      (n[53] = H),
      (n[54] = U),
      (n[55] = K))
    : (K = n[55]);
  let q = h === `cloud` ? c : void 0,
    J = _.cloud != null || (h !== `cloud` && a != null),
    Y;
  n[56] === y
    ? (Y = n[57])
    : ((Y = () => y(`cloud`, `menu`)), (n[56] = y), (n[57] = Y));
  let X;
  n[58] === r
    ? (X = n[59])
    : ((X = (0, B.jsx)(`span`, {
        className: `text-codex-description`,
        children: r
          ? (0, B.jsx)(l, {
              id: `composer.runLocation.cloud.description.localExecutor`,
              defaultMessage: `Available on any device and can access your computer`,
              description: `Description for the Cloud run location when local execution is enabled. Explains that ChatGPT runs in the cloud while retaining access to files on the user's computer.`,
            })
          : (0, B.jsx)(l, {
              id: `composer.runLocation.cloud.description`,
              defaultMessage: `Can't access local files unless attached`,
              description: `Description explaining file access limitations when a task runs in the cloud`,
            }),
      })),
      (n[58] = r),
      (n[59] = X));
  let Z;
  n[60] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Z = (0, B.jsx)(l, {
        id: `composer.runLocation.cloud`,
        defaultMessage: `In the cloud`,
        description: `Option to run a task in the cloud`,
      })),
      (n[60] = Z))
    : (Z = n[60]);
  let Q;
  n[61] !== A || n[62] !== q || n[63] !== J || n[64] !== Y || n[65] !== X
    ? ((Q = (0, B.jsx)(b.Item, {
        LeftIcon: ce,
        rightIconAsset: q,
        disabled: J,
        focusableWhenDisabled: !0,
        onClick: Y,
        allowWrap: !0,
        SubText: X,
        tooltipText: A,
        children: Z,
      })),
      (n[61] = A),
      (n[62] = q),
      (n[63] = J),
      (n[64] = Y),
      (n[65] = X),
      (n[66] = Q))
    : (Q = n[66]);
  let $;
  return (
    n[67] !== R || n[68] !== K || n[69] !== Q
      ? (($ = (0, B.jsxs)(w, {
          align: `end`,
          side: `top`,
          contentWidth: `sm`,
          triggerButton: R,
          children: [z, K, Q],
        })),
        (n[67] = R),
        (n[68] = K),
        (n[69] = Q),
        (n[70] = $))
      : ($ = n[70]),
    $
  );
}
var ue, B;
function V() {
  return (V = e(() => {
    ((ue = E()),
      s(),
      u(),
      D(),
      _(),
      C(),
      f(),
      j(),
      R(),
      p(),
      T(),
      h(),
      m(),
      P(),
      A(),
      y(),
      a(),
      k(),
      (B = S()));
  }))();
}
V();
export { z as ComposerActionBarRunLocationDropdown };
//# sourceMappingURL=composer-action-bar-run-location-dropdown-1445f2334d6e.js.map
