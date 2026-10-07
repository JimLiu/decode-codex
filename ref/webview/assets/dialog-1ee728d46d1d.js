import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  Ak as r,
  GJt as i,
  GS as a,
  HMt as o,
  KJt as s,
  KS as c,
  ME as ee,
  Nin as l,
  Nk as u,
  Oin as d,
  PE as f,
  Pk as p,
  Rin as te,
  US as ne,
  WS as re,
  XMt as ie,
  Y5t as m,
  YMt as ae,
  YS as oe,
  ZRt as h,
  ZS as se,
  cfn as g,
  cft as _,
  eC as ce,
  eln as v,
  f7t as le,
  i7t as ue,
  jk as y,
  m7t as de,
  n7t as fe,
  oft as pe,
  sfn as b,
  tC as x,
  y7t as me,
} from "./app-shared-122c56612a72.js";
import {
  D6t as he,
  YAn as S,
  ZAn as ge,
  cp as C,
  f8t as _e,
  lp as ve,
  op as w,
  p8t as T,
  up as E,
} from "./app-initial-69cd8dbddec5.js";
var ye;
function D() {
  return (D = e(() => {
    ye = {
      $type: `protobuf_analytics_events.v1.ChatgptAmphoraBlackoutHoursClientBlocked`,
    };
  }))();
}
function O(e) {
  let r = (0, xe.c)(71),
    { userId: o, accountId: s, timeZone: u, onClose: d } = e,
    f = de(i),
    p = te(),
    m = ue(),
    { pathname: oe } = fe(),
    h = me(ve),
    { data: g } = me(pe),
    _ = ae(`67629032`),
    v = ie(),
    le =
      g?.hasRecurringQuietHours === !0 &&
      !g.quietHours.managedByParent &&
      g.eligibleNowOrBefore === !0,
    [y, b] = (0, k.useState)(!1),
    x = (0, k.useRef)(!1),
    S;
  r[0] !== s || r[1] !== f || r[2] !== o
    ? ((S = function () {
        let e = f.get(ve);
        return e.status === `allowed` && e.userId === o && e.accountId === s;
      }),
      (r[0] = s),
      (r[1] = f),
      (r[2] = o),
      (r[3] = S))
    : (S = r[3]);
  let C = S,
    w;
  r[4] !== C || r[5] !== f || r[6] !== o
    ? ((w = () => {
        !x.current &&
          C() &&
          ((x.current = !0),
          t(f, ye, { userId: o }),
          t(f, he, { type: _e.UPSELL_OR_MODAL_TYPE_BLOCKING_INITIAL_MODAL }));
      }),
      (r[4] = C),
      (r[5] = f),
      (r[6] = o),
      (r[7] = w))
    : (w = r[7]);
  let T = (0, k.useEffectEvent)(w),
    E;
  r[8] === T ? (E = r[9]) : ((E = () => T()), (r[8] = T), (r[9] = E));
  let D;
  if (
    (r[10] === h.status
      ? (D = r[11])
      : ((D = [h.status]), (r[10] = h.status), (r[11] = D)),
    (0, k.useEffect)(E, D),
    h.status !== `allowed` || h.userId !== o || h.accountId !== s)
  )
    return null;
  let O, j, M, N, P, F, I, L, R, z, B;
  if (r[12] !== g?.quietHours || r[13] !== p || r[14] !== d || r[15] !== u) {
    let e = be(g?.quietHours, new Date(), u);
    ((N = se),
      (z = !0),
      (B = `compact`),
      (P = !1),
      r[27] === d
        ? (F = r[28])
        : ((F = (e) => {
            e || d();
          }),
          (r[27] = d),
          (r[28] = F)),
      (M = ne),
      (L = `select-none`),
      r[29] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((R = (0, A.jsx)(a, {
            title: (0, A.jsx)(ce, {
              children: (0, A.jsx)(l, {
                id: `chatGpt.quietHours.active.title`,
                defaultMessage: `Time for a break`,
                description: `Title of the notice shown when ChatGPT quiet hours are active`,
              }),
            }),
          })),
          (r[29] = R))
        : (R = r[29]),
      (j = c),
      (O = n),
      (I =
        e == null
          ? (0, A.jsx)(l, {
              id: `chatGpt.quietHours.active.generic`,
              defaultMessage: `Quiet hours are in effect`,
              description: `Fallback quiet hours notice when the next allowed time cannot be determined safely`,
            })
          : (0, A.jsx)(l, {
              id: `chatGpt.quietHours.active.nextAllowed`,
              defaultMessage: `{day, select, today {You can use ChatGPT again today at {time}} other {You can use ChatGPT again tomorrow at {time}}}`,
              description: `Quiet hours notice explaining when ChatGPT becomes available again. day is today or tomorrow in the device timezone and time is the localized return time.`,
              values: {
                day: e.day,
                time: p.formatTime(e.at, {
                  hour: `numeric`,
                  minute: `2-digit`,
                  timeZone: u,
                }),
              },
            })),
      (r[12] = g?.quietHours),
      (r[13] = p),
      (r[14] = d),
      (r[15] = u),
      (r[16] = O),
      (r[17] = j),
      (r[18] = M),
      (r[19] = N),
      (r[20] = P),
      (r[21] = F),
      (r[22] = I),
      (r[23] = L),
      (r[24] = R),
      (r[25] = z),
      (r[26] = B));
  } else
    ((O = r[16]),
      (j = r[17]),
      (M = r[18]),
      (N = r[19]),
      (P = r[20]),
      (F = r[21]),
      (I = r[22]),
      (L = r[23]),
      (R = r[24]),
      (z = r[25]),
      (B = r[26]));
  let V;
  r[30] !== O || r[31] !== I
    ? ((V = (0, A.jsx)(O, { children: I })),
      (r[30] = O),
      (r[31] = I),
      (r[32] = V))
    : (V = r[32]);
  let H;
  r[33] !== j || r[34] !== V
    ? ((H = (0, A.jsx)(j, { children: V })),
      (r[33] = j),
      (r[34] = V),
      (r[35] = H))
    : (H = r[35]);
  let U;
  r[36] === y
    ? (U = r[37])
    : ((U =
        y &&
        (0, A.jsx)(c, {
          children: (0, A.jsx)(`div`, {
            role: `alert`,
            children: (0, A.jsx)(l, {
              id: `chatGpt.quietHours.active.logoutUnavailable`,
              defaultMessage: `Sign out is unavailable. Try again.`,
              description: `Retryable error when the existing sign-out command is not available in the current app session`,
            }),
          }),
        })),
      (r[36] = y),
      (r[37] = U));
  let W;
  r[38] === C
    ? (W = r[39])
    : ((W = () => {
        if (!C()) return;
        let e = ge(`logOut`, `modal.quiet-hours-modal`);
        b(!e);
      }),
      (r[38] = C),
      (r[39] = W));
  let G;
  r[40] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, A.jsx)(l, {
        id: `chatGpt.quietHours.active.signOut`,
        defaultMessage: `Sign out`,
        description: `Action in the quiet hours notice that starts the existing sign-out flow`,
      })),
      (r[40] = G))
    : (G = r[40]);
  let K;
  r[41] === W
    ? (K = r[42])
    : ((K = (0, A.jsx)(ee, {
        type: `button`,
        color: `secondary`,
        onClick: W,
        children: G,
      })),
      (r[41] = W),
      (r[42] = K));
  let q = g == null || (le && v),
    J;
  r[43] !== C ||
  r[44] !== _ ||
  r[45] !== m ||
  r[46] !== d ||
  r[47] !== f ||
  r[48] !== v
    ? ((J = () => {
        if (!C()) return;
        let e = f.get(pe).data;
        if (e == null) return;
        let t =
          e.hasRecurringQuietHours &&
          !e.quietHours.managedByParent &&
          e.eligibleNowOrBefore === !0;
        if (t && v) return;
        let n = t && _.get(`enable_chatgpt_time_management_settings`, !1);
        (d(),
          m(
            n
              ? `/settings/safety?view=quiet-hours`
              : `/settings/parental-controls`,
          ));
      }),
      (r[43] = C),
      (r[44] = _),
      (r[45] = m),
      (r[46] = d),
      (r[47] = f),
      (r[48] = v),
      (r[49] = J))
    : (J = r[49]);
  let Y;
  r[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Y = (0, A.jsx)(l, {
        id: `chatGpt.quietHours.active.viewSettings`,
        defaultMessage: `View settings`,
        description: `Action in the quiet hours notice opening the user's quiet hours editor or parent-managed controls`,
      })),
      (r[50] = Y))
    : (Y = r[50]);
  let X;
  r[51] !== q || r[52] !== J
    ? ((X = (0, A.jsx)(ee, {
        type: `button`,
        color: `primary`,
        disabled: q,
        onClick: J,
        children: Y,
      })),
      (r[51] = q),
      (r[52] = J),
      (r[53] = X))
    : (X = r[53]);
  let Z;
  r[54] !== K || r[55] !== X
    ? ((Z = (0, A.jsx)(c, { children: (0, A.jsxs)(re, { children: [K, X] }) })),
      (r[54] = K),
      (r[55] = X),
      (r[56] = Z))
    : (Z = r[56]);
  let Q;
  r[57] !== M ||
  r[58] !== H ||
  r[59] !== U ||
  r[60] !== Z ||
  r[61] !== L ||
  r[62] !== R
    ? ((Q = (0, A.jsxs)(M, { className: L, children: [R, H, U, Z] })),
      (r[57] = M),
      (r[58] = H),
      (r[59] = U),
      (r[60] = Z),
      (r[61] = L),
      (r[62] = R),
      (r[63] = Q))
    : (Q = r[63]);
  let $;
  return (
    r[64] !== N ||
    r[65] !== P ||
    r[66] !== F ||
    r[67] !== Q ||
    r[68] !== z ||
    r[69] !== B
      ? (($ = (0, A.jsx)(N, {
          open: z,
          size: B,
          showDialogClose: P,
          onOpenChange: F,
          children: Q,
        })),
        (r[64] = N),
        (r[65] = P),
        (r[66] = F),
        (r[67] = Q),
        (r[68] = z),
        (r[69] = B),
        (r[70] = $))
      : ($ = r[70]),
    $
  );
}
function be(e, t, n) {
  if (e?.status !== `loaded`) return null;
  try {
    let i = w(e.schedule, t, n);
    if (i == null) return null;
    let a = r(t, n),
      o = r(i, n);
    return u(o, a)
      ? { at: i, day: `today` }
      : u(o, a.add({ days: 1 }))
        ? { at: i, day: `tomorrow` }
        : null;
  } catch {
    return null;
  }
}
var xe, k, A;
function j() {
  return (j = e(() => {
    ((xe = b()),
      y(),
      p(),
      T(),
      D(),
      le(),
      (k = g()),
      d(),
      m(),
      _(),
      S(),
      f(),
      x(),
      oe(),
      h(),
      s(),
      o(),
      E(),
      C(),
      (A = v()));
  }))();
}
j();
export { O as QuietHoursActiveDialog };
//# sourceMappingURL=dialog-1ee728d46d1d.js.map
