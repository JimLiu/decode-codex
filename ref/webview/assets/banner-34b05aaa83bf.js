import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  GJt as t,
  HMt as n,
  KJt as r,
  LE as i,
  ME as a,
  Nin as o,
  Oin as s,
  PE as c,
  RE as l,
  UMt as u,
  _7t as d,
  cfn as f,
  eb as p,
  eln as m,
  f7t as h,
  m7t as g,
  sfn as _,
  tb as v,
  y7t as y,
} from "./app-shared-122c56612a72.js";
import {
  _Ht as b,
  fHt as x,
  gHt as S,
  hHt as C,
  mHt as w,
  nZt as T,
  tZt as E,
} from "./app-initial-69cd8dbddec5.js";
function D() {
  let e = (0, P.c)(2),
    t = y(w),
    n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = t?.isViewOnly ? (0, I.jsx)(O, { account: t }) : null),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function O(e) {
  let n = (0, P.c)(23),
    { account: r, placement: i } = e,
    a = i === void 0 ? `composer` : i,
    o = g(t),
    { accountId: s, userId: c, pendingRequest: l } = r,
    u;
  n[0] !== s || n[1] !== c
    ? ((u = { accountId: s, userId: c }), (n[0] = s), (n[1] = c), (n[2] = u))
    : (u = n[2]);
  let f = d(C, u),
    p = `idle`;
  l
    ? (p = `success`)
    : f.isPending
      ? (p = `pending`)
      : f.isError && (p = `error`);
  let [m, h] = (0, F.useState)(A),
    _;
  (n[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = () => h(Date.now())), (n[3] = _))
    : (_ = n[3]),
    b(_, r.isTrial ? 6e4 : null));
  let v, y;
  if (n[4] !== r.trialExpiresAt || n[5] !== m) {
    let e = r.trialExpiresAt == null ? NaN : Date.parse(r.trialExpiresAt);
    ((v = Number.isFinite(e) && e > m ? Math.ceil((e - m) / 864e5) : null),
      (y =
        Number.isFinite(e) &&
        new Date(e).toDateString() === new Date(m).toDateString()),
      (n[4] = r.trialExpiresAt),
      (n[5] = m),
      (n[6] = v),
      (n[7] = y));
  } else ((v = n[6]), (y = n[7]));
  let x = y,
    S;
  n[8] !== s || n[9] !== o || n[10] !== c
    ? ((S = () => {
        let e = o.get(C, { accountId: s, userId: c });
        e.isPending || e.mutateAsync().catch(k);
      }),
      (n[8] = s),
      (n[9] = o),
      (n[10] = c),
      (n[11] = S))
    : (S = n[11]);
  let w;
  n[12] !== r.hasTrialState ||
  n[13] !== r.isTrial ||
  n[14] !== v ||
  n[15] !== x ||
  n[16] !== a ||
  n[17] !== p ||
  n[18] !== S
    ? ((w = (0, I.jsx)(N, {
        placement: a,
        isTrial: r.isTrial,
        hasTrialState: r.hasTrialState,
        daysRemaining: v,
        endsToday: x,
        requestState: p,
        onRequestAccess: S,
      })),
      (n[12] = r.hasTrialState),
      (n[13] = r.isTrial),
      (n[14] = v),
      (n[15] = x),
      (n[16] = a),
      (n[17] = p),
      (n[18] = S),
      (n[19] = w))
    : (w = n[19]);
  let T = w,
    E;
  return (
    n[20] !== T || n[21] !== a
      ? ((E =
          a === `top`
            ? (0, I.jsx)(`div`, {
                className: `shrink-0`,
                "data-app-shell-main-banner": `workspace-seat`,
                children: T,
              })
            : T),
        (n[20] = T),
        (n[21] = a),
        (n[22] = E))
      : (E = n[22]),
    E
  );
}
function k() {}
function A() {
  return Date.now();
}
function j() {
  let e = (0, P.c)(2),
    t = y(w);
  if (t == null) return null;
  let n;
  return (
    e[0] === t
      ? (n = e[1])
      : ((n = t.isTrial
          ? (0, I.jsx)(M, { account: t })
          : (0, I.jsx)(O, { account: t, placement: `top` })),
        (e[0] = t),
        (e[1] = n)),
    n
  );
}
function M(e) {
  let t = (0, P.c)(3),
    { account: n } = e,
    r = u(`2009341345`),
    i;
  return (
    t[0] !== n || t[1] !== r
      ? ((i = r.get(`enable_banner`, !1)
          ? (0, I.jsx)(O, { account: n, placement: `top` })
          : null),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function N(e) {
  let t = (0, P.c)(45),
    {
      placement: n,
      isTrial: r,
      hasTrialState: s,
      daysRemaining: c,
      endsToday: l,
      requestState: u,
      onRequestAccess: d,
    } = e,
    f = n === void 0 ? `composer` : n,
    m = r !== void 0 && r,
    h = s !== void 0 && s,
    g = l !== void 0 && l;
  if (f === `top`) {
    let e;
    t[0] !== d || t[1] !== u
      ? ((e = (e) =>
          (0, I.jsx)(a, {
            className: `inline-flex align-baseline underline`,
            color: `ghostMuted`,
            size: `inline`,
            onClick: d,
            disabled: u === `pending` || u === `success`,
            children: e,
          })),
        (t[0] = d),
        (t[1] = u),
        (t[2] = e))
      : (e = t[2]);
    let n = e,
      r;
    if (u === `success`) {
      let e;
      (t[3] === n
        ? (e = t[4])
        : ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.success`,
            defaultMessage: `We’ll let you know when your admin responds. <requestAccess>Request sent</requestAccess>`,
            description: `Status in a Trial or View Only seat banner after requesting continued workspace access. The requestAccess tag marks the disabled request action.`,
            values: { requestAccess: n },
          })),
          (t[3] = n),
          (t[4] = e)),
        (r = e));
    } else if (u === `pending`) {
      let e;
      (t[5] === n
        ? (e = t[6])
        : ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.pendingFullAccess`,
            defaultMessage: `<requestAccess>Sending request…</requestAccess> to your admin`,
            description: `Progress sentence in the top banner for a Trial or View Only workspace member while their request for continued ChatGPT access is sent to administrators. The requestAccess tag renders the disabled request button. Keep the tag within the complete sentence so it can be reordered naturally. Compact banner copy; submission does not mean access is approved.`,
            values: { requestAccess: n },
          })),
          (t[5] = n),
          (t[6] = e)),
        (r = e));
    } else if (u === `error`) {
      let e;
      (t[7] === n
        ? (e = t[8])
        : ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.error`,
            defaultMessage: `<requestAccess>Request access</requestAccess> Could not send your request. Try again.`,
            description: `Error in the top banner for a Trial or View Only workspace member whose request for continued ChatGPT access failed. The requestAccess tag is the retry button that sends the same request to administrators. Compact banner copy; keep the tag within the complete message so translators can reorder it.`,
            values: { requestAccess: n },
          })),
          (t[7] = n),
          (t[8] = e)),
        (r = e));
    } else {
      let e;
      (t[9] === n
        ? (e = t[10])
        : ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.requestFullAccess`,
            defaultMessage: `<requestAccess>Request access</requestAccess> from your admin`,
            description: `Supporting sentence in the top banner for a Trial or View Only workspace member. The requestAccess tag is a button asking administrators for continued ChatGPT access. Compact, reassuring banner copy; keep the action inside the sentence so translators can reorder it. ChatGPT is the product name.`,
            values: { requestAccess: n },
          })),
          (t[9] = n),
          (t[10] = e)),
        (r = e));
    }
    let s;
    if (!m && h) {
      let e;
      (t[11] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.trialEnded`,
            defaultMessage: `Your trial ended.`,
            description: `Short emphasized heading in the top banner for a workspace member with a View Only seat after their free trial ends. Existing chats remain readable; the adjacent Request access action asks administrators for continued ChatGPT access. Neutral sentence with no placeholders.`,
          })),
          (t[11] = e))
        : (e = t[11]),
        (s = e));
    } else if (!m) {
      let e;
      (t[12] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.viewOnly`,
            defaultMessage: `View Only access`,
            description: `Short emphasized heading in the top banner for a workspace member with a View Only seat, whether assigned directly or after a trial. Existing chats remain readable; the adjacent Request access action asks administrators for continued ChatGPT access. Neutral sentence with no placeholders.`,
          })),
          (t[12] = e))
        : (e = t[12]),
        (s = e));
    } else if (c == null) {
      let e;
      (t[13] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.trialTitle`,
            defaultMessage: `Trial access`,
            description: `Heading for a Trial seat whose end date is unavailable or has passed while the server still reports Trial. No placeholders.`,
          })),
          (t[13] = e))
        : (e = t[13]),
        (s = e));
    } else if (c === 1) {
      let e;
      (t[14] === g
        ? (e = t[15])
        : ((e = g
            ? (0, I.jsx)(o, {
                id: `codex.workspaceSeat.strip.trialEndsToday`,
                defaultMessage: `Your trial ends today.`,
                description: `Short emphasized heading in the top banner for a workspace member whose free trial expires later today in their local time zone. The adjacent Request access action asks administrators for continued access. Display only; the server controls access. No placeholders.`,
              })
            : (0, I.jsx)(o, {
                id: `codex.workspaceSeat.strip.trialEndsTomorrow`,
                defaultMessage: `Your trial ends tomorrow.`,
                description: `Short emphasized heading in the top banner for a workspace member with less than 24 hours remaining whose free trial expires tomorrow in their local time zone. The adjacent Request access action asks administrators for continued access. Display only; the server controls access. No placeholders.`,
              })),
          (t[14] = g),
          (t[15] = e)),
        (s = e));
    } else {
      let e;
      (t[16] === c
        ? (e = t[17])
        : ((e = (0, I.jsx)(o, {
            id: `codex.workspaceSeat.strip.trialCountdown`,
            defaultMessage: `{days, plural, one {# day left in your trial.} other {# days left in your trial.}}`,
            description: `Countdown for a Trial seat. days is the positive number of remaining days, rounded up. This display does not change access; only the server seat type does.`,
            values: { days: c },
          })),
          (t[16] = c),
          (t[17] = e)),
        (s = e));
    }
    let l;
    t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((l = (0, I.jsx)(i, { asset: p, className: `shrink-0` })), (t[18] = l))
      : (l = t[18]);
    let f;
    return (
      t[19] !== r || t[20] !== s
        ? ((f = (0, I.jsx)(E, {
            variant: `strip`,
            role: `status`,
            icon: l,
            title: s,
            content: r,
          })),
          (t[19] = r),
          (t[20] = s),
          (t[21] = f))
        : (f = t[21]),
      f
    );
  }
  let _;
  if (u === `error`) {
    let e;
    (t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(o, {
          id: `codex.viewOnlySeat.banner.error`,
          defaultMessage: `Could not send your request. Try again.`,
          description: `Error in a workspace seat banner after a View Only member's access request fails. The adjacent Request access button retries. No placeholders.`,
        })),
        (t[22] = e))
      : (e = t[22]),
      (_ = e));
  } else if (u === `success`) {
    let e;
    (t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(o, {
          id: `codex.viewOnlySeat.banner.pendingFullAccess`,
          defaultMessage: `You can send new messages when your admin approves your request`,
          description: `Supporting sentence in the card above the Home or task composer for a View Only workspace member whose request for continued access awaits administrator approval. New messages are unavailable until approval, while existing chats remain viewable. Reassuring sentence without placeholders. ChatGPT is the product name.`,
        })),
        (t[23] = e))
      : (e = t[23]),
      (_ = e));
  } else {
    let e;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, I.jsx)(o, {
          id: `codex.viewOnlySeat.banner.description`,
          defaultMessage: `You can still view your chats, but you can’t send new messages.`,
          description: `Explanation above the Home or task composer for a workspace member with a View Only seat. The adjacent Request access button asks workspace administrators for a seat upgrade. Also shown while submitting the request. No placeholders.`,
        })),
        (t[24] = e))
      : (e = t[24]),
      (_ = e));
  }
  let v;
  t[25] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = (0, I.jsx)(i, { asset: p, className: `shrink-0` })), (t[25] = v))
    : (v = t[25]);
  let y;
  t[26] === h
    ? (y = t[27])
    : ((y = h
        ? (0, I.jsx)(o, {
            id: `codex.viewOnlySeat.banner.trialEnded`,
            defaultMessage: `Your trial has ended`,
            description: `Short heading in the card above the Home or task composer for a workspace member with a View Only seat after their free trial ends. Existing chats remain viewable, but sending new messages requires administrator approval for continued access. Neutral, clear heading with no placeholders.`,
          })
        : (0, I.jsx)(o, {
            id: `codex.viewOnlySeat.banner.viewOnly`,
            defaultMessage: `View Only access`,
            description: `Short heading in the card above the Home or task composer for a workspace member with a View Only seat, whether assigned directly or after a trial. Existing chats remain viewable, but sending new messages requires administrator approval for continued access. Neutral, clear heading with no placeholders.`,
          })),
      (t[26] = h),
      (t[27] = y));
  let b = u === `pending` || u === `success`,
    x = u === `pending`,
    S;
  t[28] === u
    ? (S = t[29])
    : ((S =
        u === `success` &&
        (0, I.jsx)(o, {
          id: `codex.viewOnlySeat.banner.requestSent`,
          defaultMessage: `Request sent`,
          description: `Disabled button in a workspace seat banner confirming that a View Only member's request for a seat upgrade was sent to administrators. Short label without placeholders.`,
        })),
      (t[28] = u),
      (t[29] = S));
  let C;
  t[30] === u
    ? (C = t[31])
    : ((C =
        u === `pending` &&
        (0, I.jsx)(o, {
          id: `codex.viewOnlySeat.banner.sendingRequest`,
          defaultMessage: `Sending request…`,
          description: `Temporarily disabled button in the card above the Home or task composer while a View Only workspace member's request for continued ChatGPT access is sent to administrators. Short progress label with no placeholders.`,
        })),
      (t[30] = u),
      (t[31] = C));
  let w;
  t[32] === u
    ? (w = t[33])
    : ((w =
        (u === `idle` || u === `error`) &&
        (0, I.jsx)(o, {
          id: `codex.viewOnlySeat.banner.requestAccess`,
          defaultMessage: `Request access`,
          description: `Button in a workspace seat banner for a View Only member. Sends a seat upgrade request to workspace administrators for continued messaging access. Also labels the retry action after an error. Short label without placeholders.`,
        })),
      (t[32] = u),
      (t[33] = w));
  let T;
  t[34] !== d ||
  t[35] !== C ||
  t[36] !== w ||
  t[37] !== b ||
  t[38] !== x ||
  t[39] !== S
    ? ((T = (0, I.jsxs)(a, {
        color: `primary`,
        size: `composer`,
        onClick: d,
        disabled: b,
        loading: x,
        children: [S, C, w],
      })),
      (t[34] = d),
      (t[35] = C),
      (t[36] = w),
      (t[37] = b),
      (t[38] = x),
      (t[39] = S),
      (t[40] = T))
    : (T = t[40]);
  let D;
  return (
    t[41] !== _ || t[42] !== T || t[43] !== y
      ? ((D = (0, I.jsx)(E, {
          role: `status`,
          icon: v,
          stackOnNarrow: !0,
          title: y,
          content: _,
          customCtas: T,
        })),
        (t[41] = _),
        (t[42] = T),
        (t[43] = y),
        (t[44] = D))
      : (D = t[44]),
    D
  );
}
var P, F, I;
function L() {
  return (L = e(() => {
    ((P = _()),
      v(),
      h(),
      (F = f()),
      s(),
      T(),
      c(),
      l(),
      r(),
      n(),
      S(),
      x(),
      (I = m()));
  }))();
}
L();
export { D as ViewOnlySeatBanner, j as WorkspaceSeatTopBanner };
//# sourceMappingURL=banner-34b05aaa83bf.js.map
