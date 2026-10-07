import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  BT as n,
  Dtn as r,
  GJt as i,
  GS as a,
  HMt as o,
  Hcn as s,
  KJt as c,
  KS as l,
  L7t as u,
  LE as d,
  Li as f,
  ME as p,
  MKt as m,
  MS as h,
  NS as g,
  Nin as _,
  Oin as v,
  Otn as y,
  PE as b,
  R7t as x,
  RE as S,
  Ri as C,
  Rin as w,
  Stn as T,
  UPt as E,
  US as D,
  Ucn as O,
  WMt as k,
  YMt as A,
  YPt as j,
  YS as M,
  ZRt as N,
  ZS as P,
  _Wt as F,
  cfn as I,
  dE as L,
  eC as R,
  eln as z,
  f7t as B,
  gtn as V,
  htn as H,
  iOt as U,
  lB as ee,
  m7t as te,
  pE as ne,
  qMt as re,
  sMt as ie,
  sfn as W,
  tC as ae,
  uB as G,
  xtn as K,
  y7t as oe,
  zT as se,
} from "./app-shared-122c56612a72.js";
import {
  B0t as ce,
  BSt as q,
  GVt as le,
  HWt as ue,
  ICt as de,
  JUt as J,
  KVt as Y,
  PCt as fe,
  Q0t as pe,
  QJ as me,
  RSt as he,
  TCt as ge,
  VSt as _e,
  W0t as ve,
  XVt as ye,
  YUt as be,
  ZJ as xe,
  ZVt as Se,
  _St as Ce,
  _Wt as we,
  _wt as Te,
  aGt as Ee,
  b5 as De,
  bVt as Oe,
  bwt as ke,
  gWt as Ae,
  hVt as je,
  lWt as Me,
  mVt as Ne,
  oWt as Pe,
  q0t as Fe,
  rWt as Ie,
  vSt as Le,
  vwt as Re,
  x5 as ze,
  yVt as Be,
  ywt as Ve,
  zSt as He,
} from "./app-initial-69cd8dbddec5.js";
import { n as Ue, t as We } from "./redemption-656a3e1c2834.js";
function Ge(e) {
  let t = (0, Ke.c)(50),
    {
      activeCreditId: r,
      credit: i,
      disabled: a,
      hasTopBorder: o,
      isConfirming: c,
      isExiting: l,
      onCreditHideComplete: u,
      onResetCredit: d,
    } = e,
    f = w(),
    m = (0, qe.useId)(),
    h = (0, qe.useId)(),
    g = (0, qe.useId)(),
    v = n(),
    y;
  t[0] !== i || t[1] !== f
    ? ((y =
        i?.expires_at == null
          ? null
          : f.formatDate(i.expires_at, {
              day: `numeric`,
              hour: `numeric`,
              minute: `2-digit`,
              month: `numeric`,
              timeZoneName: `short`,
            })),
      (t[0] = i),
      (t[1] = f),
      (t[2] = y))
    : (y = t[2]);
  let b = y,
    x = i?.id,
    S;
  t[3] === l
    ? (S = t[4])
    : ((S = l
        ? { opacity: 0, scale: 0.985, y: -4 }
        : { opacity: 1, scale: 1, y: 0 }),
      (t[3] = l),
      (t[4] = S));
  let C;
  t[5] === v
    ? (C = t[6])
    : ((C = v ? { duration: 0 } : Je), (t[5] = v), (t[6] = C));
  let E;
  t[7] !== l || t[8] !== u
    ? ((E = () => {
        l && u();
      }),
      (t[7] = l),
      (t[8] = u),
      (t[9] = E))
    : (E = t[9]);
  let D = o && `border-t border-default`,
    O;
  t[10] === D
    ? (O = t[11])
    : ((O = s(
        `grid min-h-[68px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 py-3 text-start`,
        D,
      )),
      (t[10] = D),
      (t[11] = O));
  let k;
  t[12] === i?.title
    ? (k = t[13])
    : ((k =
        i?.title?.trim() ||
        (0, X.jsx)(_, {
          id: `codex.rateLimitResetPromptModal.resetCreditFallback`,
          defaultMessage: `Usage reset`,
          description: `Fallback label for a Codex usage reset`,
        })),
      (t[12] = i?.title),
      (t[13] = k));
  let A;
  t[14] !== h || t[15] !== k
    ? ((A = (0, X.jsx)(`div`, {
        id: h,
        className: `truncate font-medium text-default`,
        children: k,
      })),
      (t[14] = h),
      (t[15] = k),
      (t[16] = A))
    : (A = t[16]);
  let j;
  t[17] !== g || t[18] !== b
    ? ((j =
        b == null
          ? null
          : (0, X.jsx)(`div`, {
              id: g,
              className: `truncate text-secondary`,
              children: (0, X.jsx)(_, {
                id: `codex.rateLimitResetPromptModal.resetExpiresWithTimeZone`,
                defaultMessage: `Expires {date}`,
                description: `Expiration date, time, and time zone shown for a Codex usage reset`,
                values: { date: b },
              }),
            })),
      (t[17] = g),
      (t[18] = b),
      (t[19] = j))
    : (j = t[19]);
  let M;
  t[20] !== A || t[21] !== j
    ? ((M = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-0.5 text-sm leading-5`,
        children: [A, j],
      })),
      (t[20] = A),
      (t[21] = j),
      (t[22] = M))
    : (M = t[22]);
  let N = b == null ? void 0 : g,
    P = `${m} ${h}`,
    F =
      !v && `transition-transform duration-basic ease-out active:scale-[0.98]`,
    I;
  t[23] === F
    ? (I = t[24])
    : ((I = s(
        `justify-center border-transparent !text-sm !leading-5 font-medium`,
        F,
      )),
      (t[23] = F),
      (t[24] = I));
  let L = r === (x ?? `automatic`),
    R;
  t[25] !== x || t[26] !== d
    ? ((R = () => {
        d(x);
      }),
      (t[25] = x),
      (t[26] = d),
      (t[27] = R))
    : (R = t[27]);
  let z;
  t[28] === c
    ? (z = t[29])
    : ((z = c
        ? (0, X.jsx)(_, {
            id: `codex.rateLimitResetPromptModal.confirmReset`,
            defaultMessage: `Confirm`,
            description: `Button label confirming the redemption of one Codex usage reset`,
          })
        : (0, X.jsx)(_, {
            id: `codex.rateLimitResetPromptModal.useReset`,
            defaultMessage: `Use reset`,
            description: `Button label for redeeming one Codex usage reset`,
          })),
      (t[28] = c),
      (t[29] = z));
  let B;
  t[30] !== m || t[31] !== z
    ? ((B = (0, X.jsx)(`span`, { id: m, children: z })),
      (t[30] = m),
      (t[31] = z),
      (t[32] = B))
    : (B = t[32]);
  let V;
  t[33] !== a ||
  t[34] !== N ||
  t[35] !== P ||
  t[36] !== I ||
  t[37] !== L ||
  t[38] !== R ||
  t[39] !== B
    ? ((V = (0, X.jsx)(p, {
        "aria-describedby": N,
        "aria-labelledby": P,
        className: I,
        color: `primary`,
        disabled: a,
        loading: L,
        onClick: R,
        size: `toolbar`,
        children: B,
      })),
      (t[33] = a),
      (t[34] = N),
      (t[35] = P),
      (t[36] = I),
      (t[37] = L),
      (t[38] = R),
      (t[39] = B),
      (t[40] = V))
    : (V = t[40]);
  let H;
  t[41] !== M || t[42] !== V || t[43] !== O
    ? ((H = (0, X.jsxs)(`div`, { className: O, children: [M, V] })),
      (t[41] = M),
      (t[42] = V),
      (t[43] = O),
      (t[44] = H))
    : (H = t[44]);
  let U;
  return (
    t[45] !== S || t[46] !== H || t[47] !== C || t[48] !== E
      ? ((U = (0, X.jsx)(T.div, {
          initial: !1,
          animate: S,
          transition: C,
          onAnimationComplete: E,
          className: `origin-top`,
          children: H,
        })),
        (t[45] = S),
        (t[46] = H),
        (t[47] = C),
        (t[48] = E),
        (t[49] = U))
      : (U = t[49]),
    U
  );
}
var Ke, qe, X, Je;
function Ye() {
  return (Ye = e(() => {
    ((Ke = W()),
      O(),
      K(),
      (qe = I()),
      v(),
      b(),
      se(),
      (X = z()),
      (Je = { duration: 0.18, ease: [0.3, 0, 1, 1] }));
  }))();
}
function Xe(e) {
  let t = (0, Ze.c)(48),
    {
      activeCreditId: i,
      availableCount: a,
      credits: o,
      disabled: c,
      exitingCreditId: l,
      isLoading: u,
      isOpen: d,
      onCreditHideComplete: f,
      onOpenChange: p,
      onPanelExitComplete: m,
      onResetCredit: g,
      retryCreditId: v,
    } = e,
    y = (0, Qe.useId)(),
    b = n(),
    x = (0, Qe.useRef)(null),
    [S, C] = (0, Qe.useState)(null),
    w;
  t[0] !== S || t[1] !== g
    ? ((w = async (e) => {
        let t = e ?? `automatic`;
        if (S !== t) {
          C(t);
          return;
        }
        (C(null), await g(e));
      }),
      (t[0] = S),
      (t[1] = g),
      (t[2] = w))
    : (w = t[2]);
  let E = w,
    D;
  t[3] === c
    ? (D = t[4])
    : ((D = (e) => {
        c || e.button !== 0 || e.preventDefault();
      }),
      (t[3] = c),
      (t[4] = D));
  let O;
  t[5] !== c || t[6] !== d || t[7] !== p
    ? ((O = (e) => {
        c || (d && C(null), p(!d), e.detail > 0 && e.currentTarget.blur());
      }),
      (t[5] = c),
      (t[6] = d),
      (t[7] = p),
      (t[8] = O))
    : (O = t[8]);
  let k;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(`span`, {
        className: `truncate`,
        children: (0, Z.jsx)(_, {
          id: `codex.rateLimitResetPromptModal.usageLimitResets`,
          defaultMessage: `Usage limit resets`,
          description: `Expandable section label for Codex usage limit resets`,
        }),
      })),
      (t[9] = k))
    : (k = t[9]);
  let A;
  t[10] === a
    ? (A = t[11])
    : ((A = (0, Z.jsx)(`span`, {
        className: `rounded-full bg-[var(--green-50)] px-2.5 py-0.5 text-[var(--green-700)] dark:bg-[var(--green-800)] dark:text-[var(--green-50)]`,
        children: (0, Z.jsx)(_, {
          id: `codex.rateLimitResetPromptModal.availableResetCount`,
          defaultMessage: `{count} available`,
          description: `Badge showing the number of Codex usage limit resets available`,
          values: { count: a },
        }),
      })),
      (t[10] = a),
      (t[11] = A));
  let j = !b && `transition-transform`,
    M = d && `rotate-180`,
    N;
  t[12] !== j || t[13] !== M
    ? ((N = s(`icon-2xs shrink-0 text-secondary`, j, M)),
      (t[12] = j),
      (t[13] = M),
      (t[14] = N))
    : (N = t[14]);
  let P;
  t[15] === N
    ? (P = t[16])
    : ((P = (0, Z.jsx)(h, { className: N })), (t[15] = N), (t[16] = P));
  let F;
  t[17] !== A || t[18] !== P
    ? ((F = (0, Z.jsxs)(`span`, {
        className: `flex shrink-0 items-center gap-3`,
        children: [A, P],
      })),
      (t[17] = A),
      (t[18] = P),
      (t[19] = F))
    : (F = t[19]);
  let I;
  t[20] !== c ||
  t[21] !== d ||
  t[22] !== y ||
  t[23] !== F ||
  t[24] !== D ||
  t[25] !== O
    ? ((I = (0, Z.jsxs)(`button`, {
        ref: x,
        type: `button`,
        "aria-controls": y,
        "aria-disabled": c,
        "aria-expanded": d,
        className: `flex h-12 w-full cursor-interaction items-center justify-between gap-4 border-0 bg-transparent px-4 text-start text-base leading-5 font-medium text-default shadow-none outline-none hover:bg-text/5 focus-visible:bg-text/5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset aria-disabled:cursor-not-allowed aria-disabled:opacity-60`,
        onMouseDown: D,
        onClick: O,
        children: [k, F],
      })),
      (t[20] = c),
      (t[21] = d),
      (t[22] = y),
      (t[23] = F),
      (t[24] = D),
      (t[25] = O),
      (t[26] = I))
    : (I = t[26]);
  let L;
  t[27] === m
    ? (L = t[28])
    : ((L = () => {
        (m(), x.current?.focus());
      }),
      (t[27] = m),
      (t[28] = L));
  let R;
  t[29] !== i ||
  t[30] !== S ||
  t[31] !== o ||
  t[32] !== c ||
  t[33] !== l ||
  t[34] !== E ||
  t[35] !== u ||
  t[36] !== d ||
  t[37] !== f ||
  t[38] !== y ||
  t[39] !== b ||
  t[40] !== v
    ? ((R = d
        ? (0, Z.jsx)(
            T.div,
            {
              id: y,
              className: `overflow-hidden`,
              initial: !b && { height: 0, opacity: 0 },
              animate: { height: `auto`, opacity: 1 },
              exit: b ? { opacity: 0 } : { height: 0, opacity: 0 },
              transition: b ? { duration: 0 } : $e,
              children: u
                ? (0, Z.jsx)(`div`, {
                    className: `flex min-h-[68px] items-center px-4 text-sm text-secondary`,
                    children: (0, Z.jsx)(_, {
                      id: `codex.rateLimitResetPromptModal.loadingResets`,
                      defaultMessage: `Loading resets`,
                      description: `Loading state for available Codex usage resets`,
                    }),
                  })
                : o != null && o.length > 0
                  ? o.map((e, t) =>
                      (0, Z.jsx)(
                        Ge,
                        {
                          activeCreditId: i,
                          credit: e,
                          disabled: c || (v != null && v !== e.id),
                          hasTopBorder: t > 0,
                          isConfirming: e.id === S,
                          isExiting: e.id === l,
                          onCreditHideComplete: f,
                          onResetCredit: E,
                        },
                        e.id,
                      ),
                    )
                  : (0, Z.jsx)(Ge, {
                      activeCreditId: i,
                      credit: null,
                      disabled: c || (v != null && v !== `automatic`),
                      hasTopBorder: !1,
                      isConfirming: S === `automatic`,
                      isExiting: l === `automatic`,
                      onCreditHideComplete: f,
                      onResetCredit: E,
                    }),
            },
            `available-reset-credits`,
          )
        : null),
      (t[29] = i),
      (t[30] = S),
      (t[31] = o),
      (t[32] = c),
      (t[33] = l),
      (t[34] = E),
      (t[35] = u),
      (t[36] = d),
      (t[37] = f),
      (t[38] = y),
      (t[39] = b),
      (t[40] = v),
      (t[41] = R))
    : (R = t[41]);
  let z;
  t[42] !== L || t[43] !== R
    ? ((z = (0, Z.jsx)(r, { initial: !1, onExitComplete: L, children: R })),
      (t[42] = L),
      (t[43] = R),
      (t[44] = z))
    : (z = t[44]);
  let B;
  return (
    t[45] !== I || t[46] !== z
      ? ((B = (0, Z.jsxs)(`div`, {
          className: `overflow-hidden rounded-2xl border border-default bg-transparent`,
          children: [I, z],
        })),
        (t[45] = I),
        (t[46] = z),
        (t[47] = B))
      : (B = t[47]),
    B
  );
}
var Ze, Qe, Z, $e;
function et() {
  return (et = e(() => {
    ((Ze = W()),
      O(),
      y(),
      K(),
      (Qe = I()),
      v(),
      se(),
      g(),
      Ye(),
      (Z = z()),
      ($e = { duration: 0.3, ease: [0.4, 0, 0.2, 1] }));
  }))();
}
var tt, nt;
function rt() {
  return (rt = e(() => {
    (B(),
      ee(),
      c(),
      (tt = u(i, (e) => null)),
      (nt = x(i, ({ get: e }) => {
        let { data: t, dataUpdatedAt: n } = e(G),
          r = e(tt, t?.account_id ?? null);
        return r != null && n <= r;
      })));
  }))();
}
function it(e) {
  let t = (0, ot.c)(44),
    {
      className: n,
      isResetFillActive: r,
      resetFillAnimation: i,
      usageWindow: a,
    } = e,
    o = w(),
    c;
  t[0] !== r || t[1] !== a.remainingPercent
    ? ((c = r ? 100 : Math.round(a.remainingPercent)),
      (t[0] = r),
      (t[1] = a.remainingPercent),
      (t[2] = c))
    : (c = t[2]);
  let l = c,
    u;
  t[3] === a.remainingPercent
    ? (u = t[4])
    : ((u = (e) => a.remainingPercent + (100 - a.remainingPercent) * e),
      (t[3] = a.remainingPercent),
      (t[4] = u));
  let d = V(i.progress, u),
    f;
  t[5] !== r || t[6] !== l
    ? ((f = (e) => (r ? Math.round(e) : l)), (t[5] = r), (t[6] = l), (t[7] = f))
    : (f = t[7]);
  let p = V(d, f),
    m,
    h,
    g,
    v,
    y;
  if (
    t[8] !== n ||
    t[9] !== o ||
    t[10] !== a.resetsAt ||
    t[11] !== a.windowMinutes
  ) {
    let e = Se(a.resetsAt),
      r;
    (t[17] !== o || t[18] !== a.windowMinutes
      ? ((r = at(a.windowMinutes, o)),
        (t[17] = o),
        (t[18] = a.windowMinutes),
        (t[19] = r))
      : (r = t[19]),
      (y = r),
      t[20] === n
        ? (v = t[21])
        : ((v = s(
            `grid h-[70px] grid-cols-[minmax(0,1fr)_minmax(64px,159px)_64px] items-center gap-2 px-4 max-[400px]:grid-cols-[minmax(0,1fr)_64px]`,
            n,
          )),
          (t[20] = n),
          (t[21] = v)),
      (m = `min-w-0 text-base leading-5`),
      t[22] === y
        ? (h = t[23])
        : ((h = (0, Q.jsx)(`div`, {
            className: `truncate font-medium text-default`,
            children: y,
          })),
          (t[22] = y),
          (t[23] = h)),
      (g =
        e == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `truncate text-secondary`,
              children: (0, Q.jsx)(_, {
                id: `codex.rateLimitResetPromptModal.resetsAt`,
                defaultMessage: `Resets {resetTime}`,
                description: `Reset time shown for a Codex usage limit window`,
                values: { resetTime: Y(e) },
              }),
            })),
      (t[8] = n),
      (t[9] = o),
      (t[10] = a.resetsAt),
      (t[11] = a.windowMinutes),
      (t[12] = m),
      (t[13] = h),
      (t[14] = g),
      (t[15] = v),
      (t[16] = y));
  } else ((m = t[12]), (h = t[13]), (g = t[14]), (v = t[15]), (y = t[16]));
  let b;
  t[24] !== m || t[25] !== h || t[26] !== g
    ? ((b = (0, Q.jsxs)(`div`, { className: m, children: [h, g] })),
      (t[24] = m),
      (t[25] = h),
      (t[26] = g),
      (t[27] = b))
    : (b = t[27]);
  let x;
  t[28] !== o || t[29] !== y
    ? ((x = o.formatMessage(
        {
          id: `codex.rateLimitResetPromptModal.usageRemaining`,
          defaultMessage: `{usageLimit} remaining`,
          description: `Aria label for the remaining percentage of a specific Codex usage limit`,
        },
        { usageLimit: y },
      )),
      (t[28] = o),
      (t[29] = y),
      (t[30] = x))
    : (x = t[30]);
  let S;
  t[31] !== d || t[32] !== r || t[33] !== l || t[34] !== i || t[35] !== x
    ? ((S = (0, Q.jsx)(`div`, {
        className: `max-[400px]:hidden`,
        children: (0, Q.jsx)(Te, {
          accessibleLabel: x,
          animatedPercent: d,
          isResetFillActive: r,
          remainingPercent: l,
          resetFillAnimation: i,
        }),
      })),
      (t[31] = d),
      (t[32] = r),
      (t[33] = l),
      (t[34] = i),
      (t[35] = x),
      (t[36] = S))
    : (S = t[36]);
  let C;
  t[37] === p
    ? (C = t[38])
    : ((C = (0, Q.jsx)(`span`, {
        className: `text-end text-base leading-5 whitespace-nowrap text-secondary tabular-nums`,
        children: (0, Q.jsx)(_, {
          id: `codex.rateLimitResetPromptModal.remaining`,
          defaultMessage: `{remainingPercent}% left`,
          description: `Remaining percentage shown for a Codex usage limit window`,
          values: {
            remainingPercent: (0, Q.jsx)(
              T.span,
              { children: p },
              `remaining-percent`,
            ),
          },
        }),
      })),
      (t[37] = p),
      (t[38] = C));
  let E;
  return (
    t[39] !== S || t[40] !== C || t[41] !== v || t[42] !== b
      ? ((E = (0, Q.jsxs)(`div`, { className: v, children: [b, S, C] })),
        (t[39] = S),
        (t[40] = C),
        (t[41] = v),
        (t[42] = b),
        (t[43] = E))
      : (E = t[43]),
    E
  );
}
function at(e, t) {
  return Math.abs(e - st) <= 1
    ? t.formatMessage({
        id: `codex.rateLimitResetPromptModal.fiveHourLimit`,
        defaultMessage: `5 hour usage limit`,
        description: `Label for the five-hour usage limit in the usage modal`,
      })
    : Math.abs(e - 10080) <= 1
      ? t.formatMessage({
          id: `codex.rateLimitResetPromptModal.weeklyLimit`,
          defaultMessage: `Weekly usage limit`,
          description: `Label for the weekly usage limit in the usage modal`,
        })
      : t.formatMessage(
          {
            id: `codex.rateLimitResetPromptModal.usageLimitLabel`,
            defaultMessage: `{window} usage limit`,
            description: `Label for a Codex usage limit window`,
          },
          { window: le({ intl: t, minutes: e }) },
        );
}
var ot, Q, st;
function ct() {
  return (ct = e(() => {
    ((ot = W()), O(), K(), H(), v(), ye(), Re(), (Q = z()), (st = 300));
  }))();
}
function lt(e) {
  let t = (0, ft.c)(89),
    {
      availableCount: r,
      availableResetCredits: i,
      defaultResetCreditsOpen: o,
      errorMessage: c,
      isLoadingResetCredits: u,
      isResetting: m,
      onAddCredits: h,
      onClose: g,
      onResetCredit: v,
      onUpgradePlan: y,
      usageWindows: b,
    } = e,
    x = o !== void 0 && o,
    S = w(),
    C = n(),
    T = ne(),
    E = oe(nt),
    [O, k] = (0, pt.useState)(null),
    [A, j] = (0, pt.useState)(dt),
    [M, N] = (0, pt.useState)(null),
    [F, I] = (0, pt.useState)(x),
    [L, z] = (0, pt.useState)(`idle`),
    [B, V] = (0, pt.useState)(null),
    H = ke(C),
    U;
  t[0] === b ? (U = t[1]) : ((U = b.slice(0, 2)), (t[0] = b), (t[1] = U));
  let ee = U,
    te;
  t[2] !== ee || t[3] !== B
    ? ((te =
        B != null &&
        (B.length === 0 ||
          B.length !== ee.length ||
          B.some((e, t) => {
            let n = ee[t];
            return (
              n == null ||
              e.remainingPercent !== n.remainingPercent ||
              e.resetsAt !== n.resetsAt ||
              e.windowMinutes !== n.windowMinutes
            );
          }))),
      (t[2] = ee),
      (t[3] = B),
      (t[4] = te))
    : (te = t[4]);
  let re = te,
    ie = L === `awaiting-refresh` && !re,
    W = B != null && L !== `idle` && !(L === `awaiting-refresh` && re) ? B : ee,
    ae;
  t[5] !== O || t[6] !== i || t[7] !== A
    ? ((ae = O == null ? (i?.filter((e) => !A.has(e.id)) ?? null) : O.credits),
      (t[5] = O),
      (t[6] = i),
      (t[7] = A),
      (t[8] = ae))
    : (ae = t[8]);
  let G = ae,
    K = O?.availableCount ?? Math.min(r, M ?? r),
    se = O?.creditId ?? null,
    ce = L === `redeeming` ? se : null,
    q = L === `retry` ? se : null,
    le = L === `hiding-row` ? se : null,
    ue = h != null || y != null,
    de = L !== `idle` && L !== `retry` && L !== `awaiting-refresh`,
    J = m || L === `redeeming`,
    Y = J || de || ie || E,
    fe = J || de,
    pe = L === `revealing-usage` || L === `awaiting-refresh`,
    me;
  t[9] !== r || t[10] !== H
    ? ((me = (e, t) => {
        (N(Math.min(r, Math.max(0, t))),
          k(null),
          j((t) => new Set(t).add(e)),
          I(!1),
          z(`revealing-usage`),
          H.start(() => {
            z(`awaiting-refresh`);
          }));
      }),
      (t[9] = r),
      (t[10] = H),
      (t[11] = me))
    : (me = t[11]);
  let he = me,
    ge;
  t[12] !== O?.availableCount ||
  t[13] !== O?.credits ||
  t[14] !== O?.remainingCount ||
  t[15] !== Y ||
  t[16] !== v ||
  t[17] !== C ||
  t[18] !== H ||
  t[19] !== q ||
  t[20] !== he ||
  t[21] !== K ||
  t[22] !== G ||
  t[23] !== W
    ? ((ge = async (e) => {
        if (Y) return;
        H.reset();
        let t = e ?? `automatic`;
        if (q != null && q !== t) return;
        let n = O?.availableCount ?? K;
        (k({
          availableCount: n,
          creditId: t,
          credits: O?.credits ?? G,
          remainingCount: O?.remainingCount ?? null,
        }),
          V(W),
          z(`redeeming`));
        let r = await v(e, n);
        switch (r.status) {
          case `failed`:
            (k(null), V(null), z(`idle`));
            return;
          case `retry`:
            (k((e) =>
              e == null ? null : { ...e, creditId: r.creditId ?? `automatic` },
            ),
              z(`retry`));
            return;
          case `completed`: {
            let e = r.creditId ?? `automatic`;
            if (
              (k((t) =>
                t == null
                  ? null
                  : { ...t, creditId: e, remainingCount: r.remainingCount },
              ),
              C)
            ) {
              he(e, r.remainingCount);
              return;
            }
            z(`hiding-row`);
          }
        }
      }),
      (t[12] = O?.availableCount),
      (t[13] = O?.credits),
      (t[14] = O?.remainingCount),
      (t[15] = Y),
      (t[16] = v),
      (t[17] = C),
      (t[18] = H),
      (t[19] = q),
      (t[20] = he),
      (t[21] = K),
      (t[22] = G),
      (t[23] = W),
      (t[24] = ge))
    : (ge = t[24]);
  let _e = ge,
    ve;
  t[25] === L
    ? (ve = t[26])
    : ((ve = () => {
        L === `hiding-row` && (z(`collapsing-panel`), I(!1));
      }),
      (t[25] = L),
      (t[26] = ve));
  let ye = ve,
    be;
  t[27] !== O || t[28] !== L || t[29] !== he
    ? ((be = () => {
        L === `collapsing-panel` &&
          O != null &&
          he(O.creditId, O.remainingCount ?? O.availableCount - 1);
      }),
      (t[27] = O),
      (t[28] = L),
      (t[29] = he),
      (t[30] = be))
    : (be = t[30]);
  let Se = be,
    Ce;
  t[31] !== J || t[32] !== g
    ? ((Ce = (e) => {
        !e && !J && g();
      }),
      (t[31] = J),
      (t[32] = g),
      (t[33] = Ce))
    : (Ce = t[33]);
  let we = !J,
    Te;
  t[34] === S
    ? (Te = t[35])
    : ((Te = S.formatMessage({
        id: `codex.rateLimitResetPromptModal.closeUsageModal`,
        defaultMessage: `Close`,
        description: `Aria label for closing the Codex usage modal`,
      })),
      (t[34] = S),
      (t[35] = Te));
  let Ee;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Ee = { height: `auto` }), (t[36] = Ee))
    : (Ee = t[36]);
  let De;
  t[37] === J
    ? (De = t[38])
    : ((De = {
        "aria-describedby": void 0,
        style: Ee,
        onOpenAutoFocus: ut,
        onEscapeKeyDown: (e) => {
          J && e.preventDefault();
        },
        tabIndex: -1,
      }),
      (t[37] = J),
      (t[38] = De));
  let Oe = `calc(100dvh / ${T} - ${32 / T}px)`,
    Ae;
  t[39] === Oe
    ? (Ae = t[40])
    : ((Ae = { maxHeight: Oe }), (t[39] = Oe), (t[40] = Ae));
  let je;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, $.jsx)(l, {
        children: (0, $.jsx)(a, {
          title: (0, $.jsx)(R, {
            asChild: !0,
            children: (0, $.jsx)(`h2`, {
              className: `m-0`,
              children: (0, $.jsx)(_, {
                id: `codex.rateLimitResetPromptModal.usageTrackingHeading`,
                defaultMessage: `Usage`,
                description: `Heading for the Codex usage limit modal`,
              }),
            }),
          }),
        }),
      })),
      (t[41] = je))
    : (je = t[41]);
  let Me = W.length === 2 ? `h-[140px]` : `h-[70px]`,
    Ne;
  t[42] === Me
    ? (Ne = t[43])
    : ((Ne = s(
        `relative z-10 overflow-hidden rounded-2xl border border-default bg-transparent`,
        Me,
      )),
      (t[42] = Me),
      (t[43] = Ne));
  let Pe;
  t[44] !== ie || t[45] !== H || t[46] !== L || t[47] !== W
    ? ((Pe =
        W.length === 0
          ? (0, $.jsx)(`div`, {
              className: `flex h-[70px] items-center justify-center px-4 text-sm leading-5 text-secondary`,
              children: (0, $.jsx)(_, {
                id: `codex.rateLimitResetPromptModal.usageUnavailable`,
                defaultMessage: `Usage details unavailable`,
                description: `Fallback shown when Codex usage limit details are unavailable`,
              }),
            })
          : W.map((e, t) =>
              (0, $.jsx)(
                it,
                {
                  className: s(t > 0 && `border-t border-default`),
                  isResetFillActive: L === `revealing-usage` || ie,
                  resetFillAnimation: H,
                  usageWindow: e,
                },
                `${e.windowMinutes}-${t}`,
              ),
            )),
      (t[44] = ie),
      (t[45] = H),
      (t[46] = L),
      (t[47] = W),
      (t[48] = Pe))
    : (Pe = t[48]);
  let Fe;
  t[49] !== Ne || t[50] !== Pe
    ? ((Fe = (0, $.jsx)(`div`, { className: Ne, children: Pe })),
      (t[49] = Ne),
      (t[50] = Pe),
      (t[51] = Fe))
    : (Fe = t[51]);
  let Ie;
  t[52] !== ce ||
  t[53] !== le ||
  t[54] !== ye ||
  t[55] !== Se ||
  t[56] !== _e ||
  t[57] !== pe ||
  t[58] !== F ||
  t[59] !== u ||
  t[60] !== Y ||
  t[61] !== q ||
  t[62] !== K ||
  t[63] !== G
    ? ((Ie =
        K > 0 || pe
          ? (0, $.jsx)(Xe, {
              activeCreditId: ce,
              availableCount: K,
              credits: G,
              disabled: Y || K === 0,
              exitingCreditId: le,
              isLoading: u,
              isOpen: F,
              onCreditHideComplete: ye,
              onOpenChange: (e) => {
                Y || I(e);
              },
              onPanelExitComplete: Se,
              onResetCredit: _e,
              retryCreditId: q,
            })
          : null),
      (t[52] = ce),
      (t[53] = le),
      (t[54] = ye),
      (t[55] = Se),
      (t[56] = _e),
      (t[57] = pe),
      (t[58] = F),
      (t[59] = u),
      (t[60] = Y),
      (t[61] = q),
      (t[62] = K),
      (t[63] = G),
      (t[64] = Ie))
    : (Ie = t[64]);
  let Le;
  t[65] !== Fe || t[66] !== Ie
    ? ((Le = (0, $.jsxs)(l, { className: `gap-4 pt-4`, children: [Fe, Ie] })),
      (t[65] = Fe),
      (t[66] = Ie),
      (t[67] = Le))
    : (Le = t[67]);
  let Re;
  t[68] !== c || t[69] !== ue
    ? ((Re =
        c != null || ue
          ? (0, $.jsx)(l, {
              className: `pt-5`,
              children: (0, $.jsxs)(`div`, {
                className: `flex min-h-5 items-center gap-3 text-sm leading-5 text-tertiary`,
                children: [
                  (0, $.jsx)(`span`, { className: `h-px flex-1 bg-border` }),
                  (0, $.jsx)(`span`, {
                    "aria-live": `polite`,
                    className: s(
                      `flex items-center gap-2 text-center`,
                      c != null && `text-danger`,
                    ),
                    children:
                      c ??
                      (0, $.jsx)(_, {
                        id: `codex.rateLimitResetPromptModal.getMoreUsage`,
                        defaultMessage: `Get more usage`,
                        description: `Divider label above ways to get more Codex usage`,
                      }),
                  }),
                  (0, $.jsx)(`span`, { className: `h-px flex-1 bg-border` }),
                ],
              }),
            })
          : null),
      (t[68] = c),
      (t[69] = ue),
      (t[70] = Re))
    : (Re = t[70]);
  let ze;
  t[71] !== fe || t[72] !== h || t[73] !== y || t[74] !== C || t[75] !== ue
    ? ((ze = ue
        ? (0, $.jsx)(l, {
            className: `pt-4`,
            children: (0, $.jsxs)(`div`, {
              className: s(
                `grid gap-3`,
                h != null && y != null ? `grid-cols-2` : `grid-cols-1`,
              ),
              children: [
                y == null
                  ? null
                  : (0, $.jsxs)(p, {
                      className: s(mt, !C && ht),
                      color: `secondary`,
                      disabled: fe,
                      onClick: y,
                      size: `medium`,
                      children: [
                        (0, $.jsx)(d, { "aria-hidden": !1, asset: f }),
                        (0, $.jsx)(_, {
                          id: `codex.rateLimitResetPromptModal.upgradePlan`,
                          defaultMessage: `Upgrade plan`,
                          description: `Button label for upgrading a Codex subscription plan`,
                        }),
                      ],
                    }),
                h == null
                  ? null
                  : (0, $.jsxs)(p, {
                      className: s(mt, !C && ht),
                      color: `secondary`,
                      disabled: fe,
                      onClick: h,
                      size: `medium`,
                      children: [
                        (0, $.jsx)(xe, { className: `icon-base` }),
                        (0, $.jsx)(_, {
                          id: `codex.rateLimitResetPromptModal.addCredits`,
                          defaultMessage: `Add credits`,
                          description: `Button label for adding credits`,
                        }),
                      ],
                    }),
              ],
            }),
          })
        : null),
      (t[71] = fe),
      (t[72] = h),
      (t[73] = y),
      (t[74] = C),
      (t[75] = ue),
      (t[76] = ze))
    : (ze = t[76]);
  let Be;
  t[77] !== Ae || t[78] !== Le || t[79] !== Re || t[80] !== ze
    ? ((Be = (0, $.jsxs)(D, {
        className: `overflow-y-auto text-default`,
        style: Ae,
        children: [je, Le, Re, ze],
      })),
      (t[77] = Ae),
      (t[78] = Le),
      (t[79] = Re),
      (t[80] = ze),
      (t[81] = Be))
    : (Be = t[81]);
  let Ve;
  return (
    t[82] !== J ||
    t[83] !== we ||
    t[84] !== Te ||
    t[85] !== De ||
    t[86] !== Be ||
    t[87] !== Ce
      ? ((Ve = (0, $.jsx)(P, {
          open: !0,
          onOpenChange: Ce,
          shouldIgnoreClickOutside: J,
          showDialogClose: we,
          dialogCloseClassName: `top-[22px]`,
          contentClassName: `!max-w-[calc(100vw/var(--codex-window-zoom)-2rem)]`,
          dialogCloseLabel: Te,
          contentProps: De,
          children: Be,
        })),
        (t[82] = J),
        (t[83] = we),
        (t[84] = Te),
        (t[85] = De),
        (t[86] = Be),
        (t[87] = Ce),
        (t[88] = Ve))
      : (Ve = t[88]),
    Ve
  );
}
function ut(e) {
  (e.preventDefault(),
    e.currentTarget instanceof HTMLElement && e.currentTarget.focus());
}
function dt() {
  return new Set();
}
var ft, pt, $, mt, ht;
function gt() {
  return (gt = e(() => {
    ((ft = W()),
      C(),
      O(),
      B(),
      (pt = I()),
      v(),
      L(),
      b(),
      ae(),
      M(),
      S(),
      se(),
      me(),
      et(),
      Ve(),
      rt(),
      ct(),
      ($ = z()),
      (mt = `h-[84px] flex-col justify-center gap-2 !rounded-2xl !text-base !leading-5 font-medium`),
      (ht = `transition-transform duration-basic ease-out active:scale-[0.98]`));
  }))();
}
function _t(e) {
  let t = (0, vt.c)(37),
    n,
    r,
    a;
  t[0] === e
    ? ((n = t[1]), (r = t[2]), (a = t[3]))
    : (({ currentPlan: n, onClose: r, ...a } = e),
      (t[0] = e),
      (t[1] = n),
      (t[2] = r),
      (t[3] = a));
  let o = te(i),
    s = k(n === ie.PROLITE && De),
    c;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { logExposure: !0 }), (t[4] = c))
    : (c = t[4]);
  let l = we(c),
    u = Le(),
    d = be(),
    f = re(),
    p = A(`931825599`),
    m;
  t[5] !== n || t[6] !== f
    ? ((m = q(f, n)), (t[5] = n), (t[6] = f), (t[7] = m))
    : (m = t[7]);
  let h = m,
    g;
  t[8] === n ? (g = t[9]) : ((g = Ie(n)), (t[8] = n), (t[9] = g));
  let _ = g,
    v;
  t[10] !== _ || t[11] !== p
    ? ((v = !_ || p.get(`enabled`, !1)), (t[10] = _), (t[11] = p), (t[12] = v))
    : (v = t[12]);
  let y = v,
    b = y && (_ || h),
    x = _,
    S;
  t[13] === x
    ? (S = t[14])
    : ((S = { enabled: x, includePaymentMethod: !0 }),
      (t[13] = x),
      (t[14] = S));
  let { data: C } = fe(S),
    w = b,
    T;
  t[15] === w ? (T = t[16]) : ((T = { enabled: w }), (t[15] = w), (t[16] = T));
  let { data: E } = de(T),
    D = E == null ? void 0 : E.payment_methods.length > 0,
    O;
  t[17] !== C?.isEnabled ||
  t[18] !== D ||
  t[19] !== u ||
  t[20] !== r ||
  t[21] !== o ||
  t[22] !== f
    ? ((O = (e) => {
        let t = He(f, `personal`);
        (r(),
          _e(o, {
            audience: `personal`,
            checkoutKind: `standalone_credit`,
            entryPoint: `rate_limit_reset_modal`,
          }),
          u({
            event: e,
            intent: `purchase`,
            hasSavedPaymentMethod: D,
            isAutoReloadEnabled: C?.isEnabled ?? !1,
            isCustomCheckoutEnabled: t,
            legacyUrl: ue,
            source: `rate_limit_reset_modal`,
          }));
      }),
      (t[17] = C?.isEnabled),
      (t[18] = D),
      (t[19] = u),
      (t[20] = r),
      (t[21] = o),
      (t[22] = f),
      (t[23] = O))
    : (O = t[23]);
  let j = b ? O : void 0,
    M;
  t[24] !== n ||
  t[25] !== l ||
  t[26] !== s ||
  t[27] !== y ||
  t[28] !== r ||
  t[29] !== d ||
  t[30] !== o
    ? ((M =
        !y || n === ie.PRO || n === ie.PROMAX || s
          ? void 0
          : (e) => {
              (r(),
                d({
                  scope: o,
                  currentPlan: n,
                  defaultTab: `personal`,
                  event: e,
                  getPricingUrl: l,
                  source: `rate_limit_reset_modal`,
                }));
            }),
      (t[24] = n),
      (t[25] = l),
      (t[26] = s),
      (t[27] = y),
      (t[28] = r),
      (t[29] = d),
      (t[30] = o),
      (t[31] = M))
    : (M = t[31]);
  let N;
  return (
    t[32] !== r || t[33] !== a || t[34] !== j || t[35] !== M
      ? ((N = (0, yt.jsx)(lt, {
          ...a,
          onAddCredits: j,
          onClose: r,
          onUpgradePlan: M,
        })),
        (t[32] = r),
        (t[33] = a),
        (t[34] = j),
        (t[35] = M),
        (t[36] = N))
      : (N = t[36]),
    N
  );
}
var vt, yt;
function bt() {
  return (bt = e(() => {
    ((vt = W()),
      B(),
      Ee(),
      Me(),
      ze(),
      J(),
      Ae(),
      ge(),
      Ce(),
      he(),
      c(),
      o(),
      U(),
      gt(),
      (yt = z()));
  }))();
}
function xt(e) {
  let t = (0, Ct.c)(28),
    {
      defaultResetCreditsOpen: n,
      errorMessage: r,
      initialAvailableCount: i,
      isResetting: a,
      onClose: o,
      onResetCredit: s,
    } = e,
    { data: c } = Fe(),
    { data: l } = oe(G),
    { data: u, isLoading: d } = pe(),
    f;
  t[0] === u?.credits
    ? (f = t[1])
    : ((f = u?.credits.filter(St) ?? null), (t[0] = u?.credits), (t[1] = f));
  let p = f,
    m = u?.available_count ?? i ?? 0,
    h;
  t[2] !== c?.plan_type || t[3] !== l?.plan_type
    ? ((h = Pe(c?.plan_type ?? l?.plan_type)?.pricePlan ?? null),
      (t[2] = c?.plan_type),
      (t[3] = l?.plan_type),
      (t[4] = h))
    : (h = t[4]);
  let g = h,
    _ = l ?? null,
    v;
  t[5] === _ ? (v = t[6]) : ((v = Be(_)), (t[5] = _), (t[6] = v));
  let y = v;
  if (g != null) {
    let e;
    return (
      t[7] !== m ||
      t[8] !== p ||
      t[9] !== g ||
      t[10] !== n ||
      t[11] !== r ||
      t[12] !== d ||
      t[13] !== a ||
      t[14] !== o ||
      t[15] !== s ||
      t[16] !== y
        ? ((e = (0, wt.jsx)(_t, {
            availableCount: m,
            availableResetCredits: p,
            currentPlan: g,
            defaultResetCreditsOpen: n,
            errorMessage: r,
            isLoadingResetCredits: d,
            isResetting: a,
            onClose: o,
            onResetCredit: s,
            usageWindows: y,
          })),
          (t[7] = m),
          (t[8] = p),
          (t[9] = g),
          (t[10] = n),
          (t[11] = r),
          (t[12] = d),
          (t[13] = a),
          (t[14] = o),
          (t[15] = s),
          (t[16] = y),
          (t[17] = e))
        : (e = t[17]),
      e
    );
  }
  let b;
  return (
    t[18] !== m ||
    t[19] !== p ||
    t[20] !== n ||
    t[21] !== r ||
    t[22] !== d ||
    t[23] !== a ||
    t[24] !== o ||
    t[25] !== s ||
    t[26] !== y
      ? ((b = (0, wt.jsx)(lt, {
          availableCount: m,
          availableResetCredits: p,
          defaultResetCreditsOpen: n,
          errorMessage: r,
          isLoadingResetCredits: d,
          isResetting: a,
          onClose: o,
          onResetCredit: s,
          usageWindows: y,
        })),
        (t[18] = m),
        (t[19] = p),
        (t[20] = n),
        (t[21] = r),
        (t[22] = d),
        (t[23] = a),
        (t[24] = o),
        (t[25] = s),
        (t[26] = y),
        (t[27] = b))
      : (b = t[27]),
    b
  );
}
function St(e) {
  return e.status === `available`;
}
var Ct, wt;
function Tt() {
  return (Tt = e(() => {
    ((Ct = W()), B(), ce(), Me(), ee(), Oe(), bt(), gt(), (wt = z()));
  }))();
}
function Et(e) {
  let n = (0, Dt.c)(19),
    {
      defaultResetCreditsOpen: r,
      initialAvailableCount: a,
      isRateLimitReached: o,
      onClose: s,
      onResetComplete: c,
    } = e,
    l = te(i),
    u = w(),
    [d] = (0, Ot.useState)(We),
    [f, p] = (0, Ot.useState)(null),
    m = ve(),
    h = m.isPending,
    g;
  n[0] !== h || n[1] !== s
    ? ((g = () => {
        h || s();
      }),
      (n[0] = h),
      (n[1] = s),
      (n[2] = g))
    : (g = n[2]);
  let v = g,
    y;
  n[3] !== m.mutateAsync ||
  n[4] !== a ||
  n[5] !== u ||
  n[6] !== o ||
  n[7] !== h ||
  n[8] !== c ||
  n[9] !== d ||
  n[10] !== l
    ? ((y = async (e, n) => {
        let r = n === void 0 ? (a ?? 0) : n;
        if (h || r === 0) return { status: `failed` };
        p(null);
        let i = l.query.getData(G),
          s = await d.redeem({
            availableCount: r,
            consume: m.mutateAsync,
            creditId: e,
          });
        switch (s.status) {
          case `in_flight`:
            return { status: `failed` };
          case `transport_error`:
            return (
              p(
                u.formatMessage({
                  id: `codex.rateLimitResetModal.error`,
                  defaultMessage: `Couldn’t reset usage. Please try again`,
                  description: `Error shown when resetting Codex usage fails`,
                }),
              ),
              { creditId: s.creditId, status: `retry` }
            );
          case `rejected`:
            return (p(Ue(s.code, u)), { status: `failed` });
          case `reset`: {
            let e = Math.max(s.availableCountBefore - 1, 0);
            return (
              p(null),
              t(l, F, {
                availableCountBefore: s.availableCountBefore,
                componentType: `modal`,
                isRateLimitReached: o,
                redemptionMethod:
                  s.creditId == null ? `automatic` : `selected_credit`,
                remainingCount: e,
              }),
              je(l, i, s.resetType),
              Be(i ?? null).length > 0 &&
                l.set(tt, i?.account_id ?? null, l.get(G).dataUpdatedAt),
              l.get(j).success(
                (0, kt.jsx)(_, {
                  id: `codex.upsellBanner.resetUsage.success`,
                  defaultMessage: `Usage reset. You have {remainingCount, plural, one {# left} other {# left}}`,
                  description: `Toast shown after a Codex rate limit reset is used`,
                  values: { remainingCount: e },
                }),
                { hasCloseButton: !1 },
              ),
              c(e),
              { creditId: s.creditId, remainingCount: e, status: `completed` }
            );
          }
        }
      }),
      (n[3] = m.mutateAsync),
      (n[4] = a),
      (n[5] = u),
      (n[6] = o),
      (n[7] = h),
      (n[8] = c),
      (n[9] = d),
      (n[10] = l),
      (n[11] = y))
    : (y = n[11]);
  let b = y,
    x;
  return (
    n[12] !== r ||
    n[13] !== f ||
    n[14] !== v ||
    n[15] !== b ||
    n[16] !== a ||
    n[17] !== h
      ? ((x = (0, kt.jsx)(xt, {
          defaultResetCreditsOpen: r,
          errorMessage: f,
          initialAvailableCount: a,
          isResetting: h,
          onClose: v,
          onResetCredit: b,
        })),
        (n[12] = r),
        (n[13] = f),
        (n[14] = v),
        (n[15] = b),
        (n[16] = a),
        (n[17] = h),
        (n[18] = x))
      : (x = n[18]),
    x
  );
}
var Dt, Ot, kt;
function At() {
  return (At = e(() => {
    ((Dt = W()),
      m(),
      B(),
      (Ot = I()),
      v(),
      ce(),
      E(),
      ee(),
      N(),
      c(),
      Oe(),
      Ne(),
      Tt(),
      rt(),
      (kt = z()));
  }))();
}
At();
export { Et as RateLimitResetModal };
//# sourceMappingURL=modal-impl-ae22cdc34021.js.map
