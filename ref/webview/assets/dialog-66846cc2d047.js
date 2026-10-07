import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $S as n,
  FE as r,
  GJt as i,
  GS as a,
  Hcn as o,
  IE as s,
  KJt as c,
  KS as l,
  ME as u,
  Nin as d,
  Oin as f,
  PE as p,
  Q4 as m,
  QT as h,
  Rin as ee,
  Ry as g,
  UPt as _,
  US as v,
  Ucn as y,
  WS as b,
  XT as x,
  Y5t as S,
  YPt as C,
  YS as w,
  ZRt as T,
  ZS as E,
  _7t as D,
  a5 as O,
  cfn as k,
  eC as A,
  eln as j,
  f7t as M,
  i7t as N,
  m7t as P,
  nMt as F,
  ntt as te,
  oMt as I,
  sfn as L,
  tC as R,
  vtt as z,
  y7t as B,
  zy as V,
} from "./app-shared-122c56612a72.js";
import {
  Uln as ne,
  Vln as H,
  Xln as re,
  Zln as U,
} from "./app-initial-69cd8dbddec5.js";
import { n as W, t as ie } from "./animated-segmented-toggle-5dad722bb66d.js";
import { n as G, t as K } from "./radio-group-c6de589910c8.js";
import { r as q, t as ae } from "./chatgpt_cme-e22df8417c88.js";
import {
  a as J,
  c as oe,
  i as se,
  n as ce,
  o as le,
  r as ue,
  s as de,
  t as fe,
} from "./state-3798730096d5.js";
function pe(e) {
  let t = (0, _e.c)(42),
    { identity: n, approvedYear: a } = e,
    o = P(i),
    s = ee(),
    [c, f] = (0, ve.useState)(null),
    {
      data: p,
      isLoading: m,
      isFetching: h,
      isError: g,
      refetch: _,
      hasNextPage: v,
      isFetchingNextPage: y,
      fetchNextPage: b,
    } = D(ue, n),
    x = m || (h && !y),
    S,
    w,
    T,
    E,
    O,
    k;
  if (
    t[0] !== a ||
    t[1] !== p ||
    t[2] !== c ||
    t[3] !== n ||
    t[4] !== s ||
    t[5] !== x ||
    t[6] !== g ||
    t[7] !== o
  ) {
    let e = new Set([
        ...(p?.pages.flatMap(he) ?? []),
        ...(a == null ? [] : [a]),
      ]),
      i;
    t[14] !== c || t[15] !== n || t[16] !== o
      ? ((i = async function (e) {
          if (c == null)
            return (
              f(e),
              J(o, n, e)
                .catch(() => {
                  let e = o.get(se);
                  e?.accountId === n.accountId &&
                    e.userId === n.userId &&
                    o.get(C).danger(
                      (0, Y.jsx)(d, {
                        id: `codex.cme.approved.credits.downloadFailedPleaseTryAgain`,
                        defaultMessage: `Download failed. Please try again.`,
                        description: `Failure downloading a CME annual PDF transcript`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `codex.cme.approved.credits.downloadFailedPleaseTryAgain`,
                        },
                      },
                    );
                })
                .finally(() => f(null))
            );
        }),
        (t[14] = c),
        (t[15] = n),
        (t[16] = o),
        (t[17] = i))
      : (i = t[17]);
    let m = i,
      h;
    (t[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (0, Y.jsx)(`h3`, {
          className: `font-semibold`,
          children: (0, Y.jsx)(d, {
            id: `codex.cme.approved.credits.approvedCredits`,
            defaultMessage: `Approved credits`,
            description: `Heading for the approved annual CME transcripts`,
          }),
        })),
        (t[18] = h))
      : (h = t[18]),
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((k = (0, Y.jsxs)(l, {
            children: [
              h,
              (0, Y.jsx)(`p`, {
                className: `text-sm text-codex-description`,
                children: (0, Y.jsx)(d, {
                  id: `codex.cme.approved.credits.downloadYourCmeTranscriptByCalendarYear`,
                  defaultMessage: `Download your CME transcript by calendar year`,
                  description: `Instructions for annual CME transcript downloads`,
                }),
              }),
            ],
          })),
          (t[19] = k))
        : (k = t[19]),
      (S = l),
      (w = `divide-default divide-y overflow-hidden rounded-lg border border-default`),
      t[20] === x
        ? (T = t[21])
        : ((T = x
            ? (0, Y.jsxs)(`div`, {
                className: `flex items-center justify-center py-10 text-sm text-codex-description`,
                role: `status`,
                children: [
                  (0, Y.jsx)(r, { className: `size-5` }),
                  (0, Y.jsx)(`span`, {
                    className: `sr-only`,
                    children: (0, Y.jsx)(d, {
                      id: `codex.cme.approved.credits.loadingApprovedCredits`,
                      defaultMessage: `Loading approved credits…`,
                      description: `CME transcript list loading status`,
                    }),
                  }),
                ],
              })
            : null),
          (t[20] = x),
          (t[21] = T)),
      (E =
        !x && p != null && e.size === 0 && !g
          ? (0, Y.jsx)(`p`, {
              className: `py-10 text-center text-sm text-codex-description`,
              children: (0, Y.jsx)(d, {
                id: `codex.cme.approved.credits.noApprovedCreditsYet`,
                defaultMessage: `No approved credits yet`,
                description: `Empty list of approved CME credits`,
              }),
            })
          : null),
      (O =
        !x &&
        [...e].sort(me).map((e) =>
          (0, Y.jsxs)(
            `div`,
            {
              className: `flex items-center justify-between gap-3 px-4 py-3`,
              children: [
                (0, Y.jsx)(`span`, { className: `font-medium`, children: e }),
                (0, Y.jsx)(u, {
                  color: `secondary`,
                  loading: c === e,
                  disabled: c != null,
                  onClick: () => void m(e),
                  "aria-label": s.formatMessage(
                    {
                      id: `codex.cme.approved.credits.downloadYearTranscript`,
                      defaultMessage: `Download {year} transcript`,
                      description: `Download the PDF transcript for a particular CME calendar year`,
                    },
                    { year: e },
                  ),
                  children: (0, Y.jsx)(d, {
                    id: `codex.cme.approved.credits.download`,
                    defaultMessage: `Download`,
                    description: `Download a CME annual transcript`,
                  }),
                }),
              ],
            },
            e,
          ),
        )),
      (t[0] = a),
      (t[1] = p),
      (t[2] = c),
      (t[3] = n),
      (t[4] = s),
      (t[5] = x),
      (t[6] = g),
      (t[7] = o),
      (t[8] = S),
      (t[9] = w),
      (t[10] = T),
      (t[11] = E),
      (t[12] = O),
      (t[13] = k));
  } else
    ((S = t[8]),
      (w = t[9]),
      (T = t[10]),
      (E = t[11]),
      (O = t[12]),
      (k = t[13]));
  let A;
  t[22] !== w || t[23] !== T || t[24] !== E || t[25] !== O
    ? ((A = (0, Y.jsxs)(`div`, { className: w, children: [T, E, O] })),
      (t[22] = w),
      (t[23] = T),
      (t[24] = E),
      (t[25] = O),
      (t[26] = A))
    : (A = t[26]);
  let j;
  t[27] !== S || t[28] !== A
    ? ((j = (0, Y.jsx)(S, { children: A })),
      (t[27] = S),
      (t[28] = A),
      (t[29] = j))
    : (j = t[29]);
  let M;
  t[30] !== g || t[31] !== _
    ? ((M = g
        ? (0, Y.jsxs)(l, {
            children: [
              (0, Y.jsx)(`p`, {
                role: `alert`,
                children: (0, Y.jsx)(d, {
                  id: `codex.cme.approved.credits.unableToLoadApprovedCredits`,
                  defaultMessage: `Unable to load approved credits`,
                  description: `CME annual transcript list fetch failure`,
                }),
              }),
              (0, Y.jsx)(u, {
                color: `secondary`,
                onClick: () => void _(),
                children: (0, Y.jsx)(d, {
                  id: `codex.cme.approved.credits.tryAgain`,
                  defaultMessage: `Try again`,
                  description: `Retry fetching CME annual transcripts`,
                }),
              }),
            ],
          })
        : null),
      (t[30] = g),
      (t[31] = _),
      (t[32] = M))
    : (M = t[32]);
  let N;
  t[33] !== b || t[34] !== v || t[35] !== y
    ? ((N = v
        ? (0, Y.jsx)(l, {
            children: (0, Y.jsx)(u, {
              color: `secondary`,
              loading: y,
              onClick: () => void b(),
              children: (0, Y.jsx)(d, {
                id: `codex.cme.approved.credits.loadMore`,
                defaultMessage: `Load more`,
                description: `Load the next page of approved CME annual transcripts`,
              }),
            }),
          })
        : null),
      (t[33] = b),
      (t[34] = v),
      (t[35] = y),
      (t[36] = N))
    : (N = t[36]);
  let F;
  return (
    t[37] !== k || t[38] !== j || t[39] !== M || t[40] !== N
      ? ((F = (0, Y.jsxs)(Y.Fragment, { children: [k, j, M, N] })),
        (t[37] = k),
        (t[38] = j),
        (t[39] = M),
        (t[40] = N),
        (t[41] = F))
      : (F = t[41]),
    F
  );
}
function me(e, t) {
  return t - e;
}
function he(e) {
  return e.claims.map(ge);
}
function ge(e) {
  return e.calendar_year;
}
var _e, ve, Y;
function ye() {
  return (ye = e(() => {
    ((_e = L()),
      M(),
      (ve = k()),
      f(),
      p(),
      w(),
      s(),
      _(),
      c(),
      le(),
      (Y = j()));
  }))();
}
function be(e) {
  let t = (0, xe.c)(60),
    { conversation: n, selected: r, onToggle: i, onRemove: a, disabled: s } = e,
    c = ee(),
    [l, f] = (0, Se.useState)(!1),
    p,
    h,
    _,
    v,
    y,
    b,
    x,
    S;
  t[0] !== n.conversation_id ||
  t[1] !== n.prompt_text ||
  t[2] !== s ||
  t[3] !== c ||
  t[4] !== i ||
  t[5] !== r
    ? ((S = n.prompt_text?.trim() || n.conversation_id),
      (x = `flex items-start gap-3 px-4 py-3`),
      (b = `relative`),
      (p = g),
      (h = r),
      (_ = s),
      (v = i),
      (y = c.formatMessage(
        {
          id: `codex.cme.conversation.row.selectTitle`,
          defaultMessage: `Select {title}`,
          description: `Select one conversation for a CME credit claim`,
        },
        { title: S },
      )),
      (t[0] = n.conversation_id),
      (t[1] = n.prompt_text),
      (t[2] = s),
      (t[3] = c),
      (t[4] = i),
      (t[5] = r),
      (t[6] = p),
      (t[7] = h),
      (t[8] = _),
      (t[9] = v),
      (t[10] = y),
      (t[11] = b),
      (t[12] = x),
      (t[13] = S))
    : ((p = t[6]),
      (h = t[7]),
      (_ = t[8]),
      (v = t[9]),
      (y = t[10]),
      (b = t[11]),
      (x = t[12]),
      (S = t[13]));
  let C;
  t[14] !== p || t[15] !== h || t[16] !== _ || t[17] !== v || t[18] !== y
    ? ((C = (0, X.jsx)(p, {
        checked: h,
        disabled: _,
        onCheckedChange: v,
        "aria-label": y,
      })),
      (t[14] = p),
      (t[15] = h),
      (t[16] = _),
      (t[17] = v),
      (t[18] = y),
      (t[19] = C))
    : (C = t[19]);
  let w;
  t[20] !== b || t[21] !== C
    ? ((w = (0, X.jsx)(`div`, { className: b, children: C })),
      (t[20] = b),
      (t[21] = C),
      (t[22] = w))
    : (w = t[22]);
  let T;
  t[23] === l ? (T = t[24]) : ((T = () => f(!l)), (t[23] = l), (t[24] = T));
  let E = l ? `whitespace-pre-wrap break-words` : `line-clamp-2`,
    D;
  t[25] === E ? (D = t[26]) : ((D = o(E)), (t[25] = E), (t[26] = D));
  let O;
  t[27] !== D || t[28] !== S
    ? ((O = (0, X.jsx)(`span`, { className: D, children: S })),
      (t[27] = D),
      (t[28] = S),
      (t[29] = O))
    : (O = t[29]);
  let k;
  t[30] !== l || t[31] !== O || t[32] !== T
    ? ((k = (0, X.jsx)(`button`, {
        type: `button`,
        className: `text-start text-sm font-medium`,
        "aria-expanded": l,
        onClick: T,
        children: O,
      })),
      (t[30] = l),
      (t[31] = O),
      (t[32] = T),
      (t[33] = k))
    : (k = t[33]);
  let A;
  t[34] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, X.jsx)(`span`, {
        className: `text-xs text-secondary select-none`,
        children: (0, X.jsx)(d, {
          id: `codex.cme.conversation.row.cmeConversation`,
          defaultMessage: `CME conversation`,
          description: `Label below a conversation available for a CME credit claim`,
        }),
      })),
      (t[34] = A))
    : (A = t[34]);
  let j;
  t[35] === k
    ? (j = t[36])
    : ((j = (0, X.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-2`,
        children: [k, A],
      })),
      (t[35] = k),
      (t[36] = j));
  let M = `https://chatgpt.com/c/${encodeURIComponent(n.conversation_id)}`,
    N;
  t[37] === c
    ? (N = t[38])
    : ((N = c.formatMessage({
        id: `codex.cme.conversation.row.openConversation`,
        defaultMessage: `Open conversation`,
        description: `Open a conversation from the CME claim list`,
      })),
      (t[37] = c),
      (t[38] = N));
  let P = `https://chatgpt.com/c/${encodeURIComponent(n.conversation_id)}`,
    F;
  t[39] === P
    ? (F = t[40])
    : ((F = (0, X.jsx)(re, {
        href: P,
        openTarget: `external-browser`,
        ExternalIcon: m,
      })),
      (t[39] = P),
      (t[40] = F));
  let I;
  t[41] !== M || t[42] !== N || t[43] !== F
    ? ((I = (0, X.jsx)(H, {
        href: M,
        initiator: `open_in_browser_bridge`,
        openTarget: `external-browser`,
        "aria-label": N,
        children: F,
      })),
      (t[41] = M),
      (t[42] = N),
      (t[43] = F),
      (t[44] = I))
    : (I = t[44]);
  let L;
  t[45] === c
    ? (L = t[46])
    : ((L = c.formatMessage({
        id: `codex.cme.conversation.row.removeConversation`,
        defaultMessage: `Remove conversation`,
        description: `Permanently remove a conversation from the CME claim list`,
      })),
      (t[45] = c),
      (t[46] = L));
  let R;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, X.jsx)(te, {})), (t[47] = R))
    : (R = t[47]);
  let z;
  t[48] !== s || t[49] !== a || t[50] !== L
    ? ((z = (0, X.jsx)(u, {
        color: `ghost`,
        size: `icon`,
        onClick: a,
        disabled: s,
        "aria-label": L,
        children: R,
      })),
      (t[48] = s),
      (t[49] = a),
      (t[50] = L),
      (t[51] = z))
    : (z = t[51]);
  let B;
  t[52] !== I || t[53] !== z
    ? ((B = (0, X.jsxs)(`div`, {
        className: `flex items-center gap-2`,
        children: [I, z],
      })),
      (t[52] = I),
      (t[53] = z),
      (t[54] = B))
    : (B = t[54]);
  let V;
  return (
    t[55] !== j || t[56] !== B || t[57] !== x || t[58] !== w
      ? ((V = (0, X.jsxs)(`div`, { className: x, children: [w, j, B] })),
        (t[55] = j),
        (t[56] = B),
        (t[57] = x),
        (t[58] = w),
        (t[59] = V))
      : (V = t[59]),
    V
  );
}
var xe, Se, X;
function Ce() {
  return (Ce = e(() => {
    ((xe = L()), y(), (Se = k()), f(), p(), V(), ne(), U(), z(), (X = j()));
  }))();
}
function we(e) {
  let t = (0, Oe.c)(78),
    { conversation: n, response: r, onChange: i, onRemove: a, disabled: o } = e,
    s = ee(),
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = s.formatMessage({
        id: `codex.cme.survey.howDidThisResponseAndTheReferencesUsed`,
        defaultMessage: `How did this response and the references used affect your clinical practice?`,
        description: `CME survey question about impact on clinical practice`,
      })),
      (t[0] = s),
      (t[1] = c));
  let l = c,
    f;
  t[2] === s
    ? (f = t[3])
    : ((f = s.formatMessage({
        id: `codex.cme.survey.didYourMedicalKnowledgeImproveBecauseOfThe`,
        defaultMessage: `Did your medical knowledge improve because of the answer and the references used?`,
        description: `CME survey question about medical knowledge improvement`,
      })),
      (t[2] = s),
      (t[3] = f));
  let p = f,
    m;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = {
        value: `modified_clinical_practice`,
        label: (0, Z.jsx)(d, {
          id: `codex.cme.survey.thisModifiedMyClinicalPracticeOrHealthcarePlan`,
          defaultMessage: `This modified my clinical practice or healthcare plan`,
          description: `CME survey option indicating the answer modified clinical practice`,
        }),
      }),
      (t[4] = m))
    : (m = t[4]);
  let h;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = {
        value: `reinforced_current_clinical_practice`,
        label: (0, Z.jsx)(d, {
          id: `codex.cme.survey.thisReinforcedMyCurrentClinicalPracticeOrHealthcare`,
          defaultMessage: `This reinforced my current clinical practice or healthcare plan`,
          description: `CME survey option indicating the answer reinforced clinical practice`,
        }),
      }),
      (t[5] = h))
    : (h = t[5]);
  let _;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = [
        m,
        h,
        {
          value: `did_not_affect_current_clinical_practice`,
          label: (0, Z.jsx)(d, {
            id: `codex.cme.survey.thisDidNotAffectMyCurrentClinicalPractice`,
            defaultMessage: `This did not affect my current clinical practice or healthcare plan`,
            description: `CME survey option indicating the answer did not affect clinical practice`,
          }),
        },
      ]),
      (t[6] = _))
    : (_ = t[6]);
  let v = _,
    y;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = {
        value: `increased_significantly`,
        label: (0, Z.jsx)(d, {
          id: `codex.cme.survey.increasedSignificantly`,
          defaultMessage: `Increased significantly`,
          description: `CME survey option for significant increase in medical knowledge`,
        }),
      }),
      (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((b = {
        value: `increased_slightly`,
        label: (0, Z.jsx)(d, {
          id: `codex.cme.survey.increasedSlightly`,
          defaultMessage: `Increased slightly`,
          description: `CME survey option for slight increase in medical knowledge`,
        }),
      }),
      (t[8] = b))
    : (b = t[8]);
  let x;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((x = [
        y,
        b,
        {
          value: `no_change`,
          label: (0, Z.jsx)(d, {
            id: `codex.cme.survey.didNotChange`,
            defaultMessage: `Did not change`,
            description: `CME survey option for unchanged medical knowledge`,
          }),
        },
      ]),
      (t[9] = x))
    : (x = t[9]);
  let S = x,
    C = n.prompt_text || n.conversation_id,
    w;
  t[10] === C
    ? (w = t[11])
    : ((w = (0, Z.jsx)(`legend`, { className: `sr-only`, children: C })),
      (t[10] = C),
      (t[11] = w));
  let T;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(`span`, {
        className: `text-xs font-semibold text-codex-description uppercase select-none`,
        children: (0, Z.jsx)(d, {
          id: `codex.cme.survey.conversation`,
          defaultMessage: `Conversation`,
          description: `Label above the conversation prompt in the CME credit questionnaire`,
        }),
      })),
      (t[12] = T))
    : (T = t[12]);
  let E = n.prompt_text || n.conversation_id,
    D;
  t[13] === E
    ? (D = t[14])
    : ((D = (0, Z.jsxs)(`div`, {
        className: `flex flex-col gap-1`,
        children: [
          T,
          (0, Z.jsx)(`p`, { className: `font-medium`, children: E }),
        ],
      })),
      (t[13] = E),
      (t[14] = D));
  let O;
  t[15] === s
    ? (O = t[16])
    : ((O = s.formatMessage({
        id: `codex.cme.survey.removeConversationFromSurvey`,
        defaultMessage: `Remove conversation from survey`,
        description: `Deselect a conversation without permanently removing CME eligibility`,
      })),
      (t[15] = s),
      (t[16] = O));
  let k;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Z.jsx)(te, {})), (t[17] = k))
    : (k = t[17]);
  let A;
  t[18] !== o || t[19] !== a || t[20] !== O
    ? ((A = (0, Z.jsx)(u, {
        color: `ghost`,
        size: `icon`,
        onClick: a,
        disabled: o,
        "aria-label": O,
        children: k,
      })),
      (t[18] = o),
      (t[19] = a),
      (t[20] = O),
      (t[21] = A))
    : (A = t[21]);
  let j;
  t[22] !== D || t[23] !== A
    ? ((j = (0, Z.jsxs)(`div`, {
        className: `flex items-start justify-between gap-3`,
        children: [D, A],
      })),
      (t[22] = D),
      (t[23] = A),
      (t[24] = j))
    : (j = t[24]);
  let M;
  t[25] === l
    ? (M = t[26])
    : ((M = (0, Z.jsx)(`legend`, {
        className: `mb-3 font-medium`,
        children: l,
      })),
      (t[25] = l),
      (t[26] = M));
  let N = `practice-${n.conversation_id}`,
    P = r.practice_changed ?? ``,
    F;
  t[27] !== i || t[28] !== r
    ? ((F = (e) => i({ ...r, practice_changed: e || null })),
      (t[27] = i),
      (t[28] = r),
      (t[29] = F))
    : (F = t[29]);
  let I;
  t[30] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = v.map(Ee)), (t[30] = I))
    : (I = t[30]);
  let L;
  t[31] !== o || t[32] !== l || t[33] !== N || t[34] !== P || t[35] !== F
    ? ((L = (0, Z.jsx)(G, {
        name: N,
        value: P,
        onChange: F,
        direction: `col`,
        disabled: o,
        "aria-label": l,
        children: I,
      })),
      (t[31] = o),
      (t[32] = l),
      (t[33] = N),
      (t[34] = P),
      (t[35] = F),
      (t[36] = L))
    : (L = t[36]);
  let R;
  t[37] === r.practice_changed
    ? (R = t[38])
    : ((R =
        r.practice_changed === `did_not_affect_current_clinical_practice`
          ? (0, Z.jsx)(De, {})
          : null),
      (t[37] = r.practice_changed),
      (t[38] = R));
  let z;
  t[39] !== M || t[40] !== L || t[41] !== R
    ? ((z = (0, Z.jsxs)(`fieldset`, {
        className: `flex flex-col gap-3`,
        children: [M, L, R],
      })),
      (t[39] = M),
      (t[40] = L),
      (t[41] = R),
      (t[42] = z))
    : (z = t[42]);
  let B;
  t[43] === p
    ? (B = t[44])
    : ((B = (0, Z.jsx)(`legend`, {
        className: `mb-3 font-medium`,
        children: p,
      })),
      (t[43] = p),
      (t[44] = B));
  let V = `knowledge-${n.conversation_id}`,
    ne = r.knowledge_improvement ?? ``,
    H;
  t[45] !== i || t[46] !== r
    ? ((H = (e) => i({ ...r, knowledge_improvement: e || null })),
      (t[45] = i),
      (t[46] = r),
      (t[47] = H))
    : (H = t[47]);
  let re;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((re = S.map(Te)), (t[48] = re))
    : (re = t[48]);
  let U;
  t[49] !== o || t[50] !== p || t[51] !== V || t[52] !== ne || t[53] !== H
    ? ((U = (0, Z.jsx)(G, {
        name: V,
        value: ne,
        onChange: H,
        direction: `col`,
        disabled: o,
        "aria-label": p,
        children: re,
      })),
      (t[49] = o),
      (t[50] = p),
      (t[51] = V),
      (t[52] = ne),
      (t[53] = H),
      (t[54] = U))
    : (U = t[54]);
  let W;
  t[55] === r.knowledge_improvement
    ? (W = t[56])
    : ((W =
        r.knowledge_improvement === `no_change` ? (0, Z.jsx)(De, {}) : null),
      (t[55] = r.knowledge_improvement),
      (t[56] = W));
  let ie;
  t[57] !== B || t[58] !== U || t[59] !== W
    ? ((ie = (0, Z.jsxs)(`fieldset`, {
        className: `flex flex-col gap-3`,
        children: [B, U, W],
      })),
      (t[57] = B),
      (t[58] = U),
      (t[59] = W),
      (t[60] = ie))
    : (ie = t[60]);
  let K;
  t[61] !== i || t[62] !== r
    ? ((K = (e) => i({ ...r, no_commercial_bias: e })),
      (t[61] = i),
      (t[62] = r),
      (t[63] = K))
    : (K = t[63]);
  let q;
  t[64] !== o || t[65] !== r.no_commercial_bias || t[66] !== K
    ? ((q = (0, Z.jsx)(g, {
        variant: `secondary`,
        checked: r.no_commercial_bias,
        disabled: o,
        onCheckedChange: K,
      })),
      (t[64] = o),
      (t[65] = r.no_commercial_bias),
      (t[66] = K),
      (t[67] = q))
    : (q = t[67]);
  let ae;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = (0, Z.jsx)(d, {
        id: `codex.cme.survey.thereWasNoCommercialBias`,
        defaultMessage: `There was no commercial bias`,
        description: `Required CME survey confirmation that the conversation contained no commercial bias`,
      })),
      (t[68] = ae))
    : (ae = t[68]);
  let J;
  t[69] === q
    ? (J = t[70])
    : ((J = (0, Z.jsxs)(`label`, {
        className: `relative flex items-center gap-2 select-none`,
        children: [q, ae],
      })),
      (t[69] = q),
      (t[70] = J));
  let oe;
  return (
    t[71] !== o ||
    t[72] !== w ||
    t[73] !== j ||
    t[74] !== z ||
    t[75] !== ie ||
    t[76] !== J
      ? ((oe = (0, Z.jsxs)(`fieldset`, {
          disabled: o,
          className: `flex flex-col gap-4 rounded-lg border border-default p-4 text-sm`,
          children: [w, j, z, ie, J],
        })),
        (t[71] = o),
        (t[72] = w),
        (t[73] = j),
        (t[74] = z),
        (t[75] = ie),
        (t[76] = J),
        (t[77] = oe))
      : (oe = t[77]),
    oe
  );
}
function Te(e) {
  return (0, Z.jsx)(
    G.Item,
    { className: `select-none`, value: e.value, children: e.label },
    e.value,
  );
}
function Ee(e) {
  return (0, Z.jsx)(
    G.Item,
    { className: `select-none`, value: e.value, children: e.label },
    e.value,
  );
}
function De() {
  let e = (0, Oe.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Z.jsx)(`p`, {
          className: `text-xs font-bold text-danger`,
          role: `alert`,
          children: (0, Z.jsx)(d, {
            id: `codex.cme.survey.aPositiveResponseIsRequiredToGrantCredit`,
            defaultMessage: `A positive response is required to grant credit for this conversation`,
            description: `CME warning when a survey answer indicates no educational benefit`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Oe, Z;
function ke() {
  return (ke = e(() => {
    ((Oe = L()), K(), f(), p(), V(), z(), (Z = j()));
  }))();
}
function Ae(e) {
  return (
    (e.practice_changed === `modified_clinical_practice` ||
      e.practice_changed === `reinforced_current_clinical_practice`) &&
    (e.knowledge_improvement === `increased_significantly` ||
      e.knowledge_improvement === `increased_slightly`) &&
    e.no_commercial_bias
  );
}
var je;
function Me() {
  return (Me = e(() => {
    je = {
      practice_changed: null,
      knowledge_improvement: null,
      no_commercial_bias: !1,
    };
  }))();
}
function Ne(e) {
  let t = (0, Le.c)(3),
    { onClose: n } = e,
    r = B(se),
    i;
  return (
    t[0] !== r || t[1] !== n
      ? ((i =
          r == null
            ? null
            : (0, $.jsx)(
                Pe,
                { identity: r, onClose: n },
                `${r.accountId}:${r.userId}`,
              )),
        (t[0] = r),
        (t[1] = n),
        (t[2] = i))
      : (i = t[2]),
    i
  );
}
function Pe(e) {
  let o = (0, Le.c)(93),
    { identity: s, onClose: c } = e,
    f = P(i),
    p = ee(),
    m = N(),
    [h, _] = (0, Q.useState)(`claim`),
    [y, S] = (0, Q.useState)(`select`),
    w;
  o[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = new Set()), (o[0] = w))
    : (w = o[0]);
  let [T, k] = (0, Q.useState)(w),
    j;
  o[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((j = new Set()), (o[1] = j))
    : (j = o[1]);
  let [M, te] = (0, Q.useState)(j),
    [I, L] = (0, Q.useState)(null),
    R;
  o[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = {}), (o[2] = R))
    : (R = o[2]);
  let [z, B] = (0, Q.useState)(R),
    [V, ne] = (0, Q.useState)(!1),
    [H, re] = (0, Q.useState)(!1),
    [U, W] = (0, Q.useState)(null),
    [G, K] = (0, Q.useState)(!1),
    [q, J] = (0, Q.useState)(null),
    { data: se, isLoading: le, isError: ue, refetch: me } = D(fe, s),
    he = h === `claim`,
    ge;
  o[3] === he
    ? (ge = o[4])
    : ((ge = { enabled: he }), (o[3] = he), (o[4] = ge));
  let {
      data: _e,
      isLoading: ve,
      isFetching: Y,
      isError: ye,
      refetch: xe,
      hasNextPage: Se,
      isFetchingNextPage: X,
      fetchNextPage: Ce,
    } = D(ce, s, ge),
    Te = ve || (Y && !X),
    Ee,
    De,
    Oe,
    Z,
    ke,
    Me,
    Ne,
    Pe,
    Re,
    ze,
    Be,
    Ve,
    He,
    Ue,
    We;
  if (
    o[5] !== se ||
    o[6] !== ue ||
    o[7] !== le ||
    o[8] !== I ||
    o[9] !== G ||
    o[10] !== V ||
    o[11] !== _e?.pages ||
    o[12] !== q ||
    o[13] !== Ce ||
    o[14] !== Se ||
    o[15] !== s ||
    o[16] !== p ||
    o[17] !== Te ||
    o[18] !== ye ||
    o[19] !== X ||
    o[20] !== m ||
    o[21] !== c ||
    o[22] !== U ||
    o[23] !== xe ||
    o[24] !== me ||
    o[25] !== M ||
    o[26] !== z ||
    o[27] !== f ||
    o[28] !== T ||
    o[29] !== H ||
    o[30] !== y ||
    o[31] !== h
  ) {
    let e = _e?.pages.flatMap(Ie).filter((e) => !M.has(e.conversation_id)),
      i = e?.filter((e) => T.has(e.conversation_id)) ?? [],
      ee =
        e != null && e.length > 0 && e.every((e) => T.has(e.conversation_id)),
      w =
        se?.is_complete === !0 &&
        i.length > 0 &&
        i.every((e) => Ae(z[e.conversation_id] ?? je)),
      D = function (e) {
        (k((t) => {
          let n = new Set(t);
          return (n.delete(e), n);
        }),
          B((t) => {
            let n = { ...t };
            return (delete n[e], n);
          }),
          i.length === 1 && S(`select`));
      },
      j = async function () {
        if (!G && w) {
          if (!V) {
            re(!0);
            return;
          }
          return (
            K(!0),
            J(null),
            oe(f, s, {
              credit_administration_consent: V,
              conversations: i.map((e) => {
                let t = z[e.conversation_id] ?? je;
                return {
                  conversation_id: e.conversation_id,
                  practice_changed:
                    t.practice_changed ??
                    `did_not_affect_current_clinical_practice`,
                  knowledge_improvement: t.knowledge_improvement ?? `no_change`,
                  no_commercial_bias: t.no_commercial_bias,
                };
              }),
            })
              .then((e) => {
                if (
                  (t(f, ae, {
                    approved: e.approved,
                    conversationCount: F(e.conversation_count),
                    claimId: e.claim_id ?? void 0,
                  }),
                  e.approved)
                ) {
                  if (e.claim_id) {
                    let t = new Date(e.created_at ?? Date.now()),
                      n = Number.isNaN(t.getTime())
                        ? new Date().getUTCFullYear()
                        : t.getUTCFullYear();
                    n >= 2026 && L(n);
                  }
                  (_(`credits`),
                    S(`select`),
                    k(new Set()),
                    B({}),
                    ne(!1),
                    re(!1),
                    f.get(C).success(
                      (0, $.jsx)(d, {
                        id: `codex.cme.dialog.creditsApproved`,
                        defaultMessage: `Credits approved`,
                        description: `Confirmation after a CME credit claim is approved`,
                      }),
                    ));
                } else
                  J(
                    (0, $.jsx)(d, {
                      id: `codex.cme.dialog.creditsCouldNotBeApproved`,
                      defaultMessage: `Credits could not be approved`,
                      description: `CME claim response did not approve the requested credits`,
                    }),
                  );
              })
              .catch(() => {
                J(
                  (0, $.jsx)(d, {
                    id: `codex.cme.dialog.unableToSubmitYourClaimPleaseTryAgain`,
                    defaultMessage: `Unable to submit your claim. Please try again.`,
                    description: `Recoverable failure submitting a CME credit claim`,
                  }),
                );
              })
              .finally(() => K(!1))
          );
        }
      },
      N;
    (o[47] !== G || o[48] !== D || o[49] !== s || o[50] !== U || o[51] !== f
      ? ((N = async function () {
          if (!(G || U == null))
            return (
              K(!0),
              J(null),
              de(f, s, U)
                .then(() => {
                  (te((e) => new Set([...e, U])), D(U), W(null));
                })
                .catch(() => {
                  J(
                    (0, $.jsx)(d, {
                      id: `codex.cme.dialog.unableToRemoveThisConversationPleaseTryAgain`,
                      defaultMessage: `Unable to remove this conversation. Please try again.`,
                      description: `Recoverable failure removing a conversation from CME eligibility`,
                    }),
                  );
                })
                .finally(() => K(!1))
            );
        }),
        (o[47] = G),
        (o[48] = D),
        (o[49] = s),
        (o[50] = U),
        (o[51] = f),
        (o[52] = N))
      : (N = o[52]),
      (Oe = N),
      (De = E),
      (Pe = !0),
      o[53] !== G || o[54] !== c
        ? ((Re = (e) => {
            !e && !G && c();
          }),
          (o[53] = G),
          (o[54] = c),
          (o[55] = Re))
        : (Re = o[55]),
      (ze = `large`),
      (Be = G),
      (Ee = v),
      (Ve = `form`),
      (He = `viewport`),
      (Ue = (e) => {
        (e.preventDefault(), y === `survey` && h === `claim` && j());
      }),
      o[56] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((We = (0, $.jsx)(a, {
            title: (0, $.jsx)(A, {
              className: `font-normal`,
              children: (0, $.jsx)(d, {
                id: `codex.cme.dialog.cme`,
                defaultMessage: `CME`,
                description: `Title of the continuing medical education credit dashboard`,
              }),
            }),
          })),
          (o[56] = We))
        : (We = o[56]),
      o[57] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((Z = (0, $.jsx)(n, {
            className: `sr-only`,
            children: (0, $.jsx)(d, {
              id: `codex.cme.dialog.manageYourContinuingMedicalEducationCredits`,
              defaultMessage: `Manage your continuing medical education credits`,
              description: `Accessible description of the CME dashboard`,
            }),
          })),
          (o[57] = Z))
        : (Z = o[57]));
    let P;
    o[58] === p
      ? (P = o[59])
      : ((P = p.formatMessage({
          id: `codex.cme.dialog.cmeTabs`,
          defaultMessage: `CME tabs`,
          description: `Accessible name for the CME dashboard tab selector`,
        })),
        (o[58] = p),
        (o[59] = P));
    let R;
    o[60] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((R = {
          id: `claim`,
          label: (0, $.jsx)(d, {
            id: `codex.cme.dialog.claim`,
            defaultMessage: `Claim`,
            description: `CME dashboard tab for claiming credits`,
          }),
        }),
        (o[60] = R))
      : (R = o[60]);
    let ce;
    o[61] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((ce = [
          R,
          {
            id: `credits`,
            label: (0, $.jsx)(d, {
              id: `codex.cme.dialog.approvedCredits`,
              defaultMessage: `Approved credits`,
              description: `CME dashboard tab listing approved annual transcripts`,
            }),
          },
        ]),
        (o[61] = ce))
      : (ce = o[61]);
    let fe;
    (o[62] !== P || o[63] !== h
      ? ((fe = (0, $.jsx)(ie, {
          className: `w-full`,
          animateSelection: !1,
          selectedId: h,
          onSelect: _,
          ariaLabel: P,
          options: ce,
        })),
        (o[62] = P),
        (o[63] = h),
        (o[64] = fe))
      : (fe = o[64]),
      o[65] !== G || o[66] !== fe
        ? ((ke = (0, $.jsx)(l, {
            children: (0, $.jsx)(`fieldset`, { disabled: G, children: fe }),
          })),
          (o[65] = G),
          (o[66] = fe),
          (o[67] = ke))
        : (ke = o[67]),
      o[68] === q
        ? (Me = o[69])
        : ((Me = q
            ? (0, $.jsx)(l, {
                children: (0, $.jsx)(`p`, {
                  role: `alert`,
                  className: `text-sm text-danger`,
                  children: q,
                }),
              })
            : null),
          (o[68] = q),
          (o[69] = Me)),
      (Ne =
        h === `credits`
          ? (0, $.jsx)(pe, { identity: s, approvedYear: I })
          : (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsxs)(l, {
                  children: [
                    (0, $.jsxs)(`div`, {
                      className: `flex items-center gap-2`,
                      children: [
                        (0, $.jsx)(`h3`, {
                          className: `font-semibold`,
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.claimYourCredits`,
                            defaultMessage: `Claim your credits`,
                            description: `Heading for the CME credit claim workflow`,
                          }),
                        }),
                        (0, $.jsx)(x, {
                          cloneCustomTrigger: !0,
                          tooltipContent: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.thisActivityHasBeenPlannedAndImplementedIn`,
                            defaultMessage: `This activity has been planned and implemented in accordance with the accreditation requirements and policies of the Accreditation Council for Continuing Medical Education (ACCME) through the joint providership of MEDICUSCME and OpenAI. MEDICUSCME is accredited by the ACCME to provide continuing medical education for physicians.`,
                            description: `Accreditation disclosure for the continuing medical education activity`,
                          }),
                          children: (0, $.jsx)(u, {
                            color: `ghost`,
                            size: `iconCircleSm`,
                            "aria-label": p.formatMessage({
                              id: `codex.cme.dialog.cmeAccreditationInformation`,
                              defaultMessage: `CME accreditation information`,
                              description: `Accessible name for the CME accreditation disclosure`,
                            }),
                            children: (0, $.jsx)(O, {
                              className: `text-codex-description`,
                            }),
                          }),
                        }),
                      ],
                    }),
                    y === `select`
                      ? (0, $.jsx)(`p`, {
                          className: `text-sm text-codex-description`,
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.selectCmeConversationsToIncludeInYourCredit`,
                            defaultMessage: `Select CME conversations to include in your credit claim`,
                            description: `Instructions for CME conversation selection`,
                          }),
                        })
                      : (0, $.jsx)(`p`, {
                          className: `text-sm text-codex-description`,
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.completeThisShortQuestionnaireToSubmitYourClaim`,
                            defaultMessage: `Complete this short questionnaire to submit your claim`,
                            description: `Instructions for the CME credit survey`,
                          }),
                        }),
                  ],
                }),
                le
                  ? (0, $.jsx)(l, {
                      children: (0, $.jsx)(`p`, {
                        role: `status`,
                        children: (0, $.jsx)(d, {
                          id: `codex.cme.dialog.loadingCmeProfile`,
                          defaultMessage: `Loading CME profile…`,
                          description: `CME medical profile loading status`,
                        }),
                      }),
                    })
                  : null,
                ue
                  ? (0, $.jsxs)(l, {
                      children: [
                        (0, $.jsx)(`p`, {
                          role: `alert`,
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.unableToLoadYourCmeProfile`,
                            defaultMessage: `Unable to load your CME profile`,
                            description: `CME medical profile loading failure`,
                          }),
                        }),
                        (0, $.jsx)(u, {
                          color: `secondary`,
                          onClick: () => void me(),
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.tryAgain`,
                            defaultMessage: `Try again`,
                            description: `Retry fetching the CME medical profile`,
                          }),
                        }),
                      ],
                    })
                  : null,
                se != null && !se.is_complete
                  ? (0, $.jsx)(l, {
                      children: (0, $.jsxs)(`div`, {
                        className: `flex flex-col items-start gap-3 rounded-lg border border-default p-4 text-sm`,
                        children: [
                          (0, $.jsx)(`p`, {
                            children: (0, $.jsx)(d, {
                              id: `codex.cme.dialog.completeYourCmeProfileInAccountSettingsAnd`,
                              defaultMessage: `Complete your CME profile in Account settings and confirm physician eligibility to claim CME credits`,
                              description: `Explains why the user cannot proceed with CME credit claiming`,
                            }),
                          }),
                          (0, $.jsx)(u, {
                            color: `secondary`,
                            disabled: G,
                            onClick: () => {
                              (c(), m(`/settings/account`));
                            },
                            children: (0, $.jsx)(d, {
                              id: `codex.cme.dialog.openAccountSettings`,
                              defaultMessage: `Open Account settings`,
                              description: `Open medical profile settings from the CME claim dashboard`,
                            }),
                          }),
                        ],
                      }),
                    })
                  : null,
                y === `select`
                  ? (0, $.jsxs)($.Fragment, {
                      children: [
                        (0, $.jsx)(l, {
                          children: (0, $.jsxs)(`div`, {
                            className: `flex items-center justify-between gap-3 text-sm select-none`,
                            children: [
                              (0, $.jsxs)(`label`, {
                                className: `relative flex items-center gap-2`,
                                children: [
                                  (0, $.jsx)(g, {
                                    checked:
                                      ee || (i.length > 0 && `indeterminate`),
                                    disabled: G || e == null || e.length === 0,
                                    onCheckedChange: () =>
                                      k(new Set(ee ? [] : e?.map(Fe))),
                                  }),
                                  (0, $.jsx)(d, {
                                    id: `codex.cme.dialog.selectAll`,
                                    defaultMessage: `Select all`,
                                    description: `Select all currently loaded CME conversations`,
                                  }),
                                ],
                              }),
                              i.length > 0
                                ? (0, $.jsx)(`span`, {
                                    className: `text-codex-description`,
                                    children: (0, $.jsx)(d, {
                                      id: `codex.cme.dialog.countSelected`,
                                      defaultMessage: `{count} selected`,
                                      description: `Number of conversations selected for a CME claim`,
                                      values: { count: i.length },
                                    }),
                                  })
                                : null,
                            ],
                          }),
                        }),
                        (0, $.jsx)(l, {
                          children: (0, $.jsxs)(`div`, {
                            className: `overflow-hidden rounded-lg border border-default`,
                            children: [
                              Te
                                ? (0, $.jsxs)(`div`, {
                                    className: `flex items-center justify-center py-10 text-sm text-codex-description`,
                                    role: `status`,
                                    children: [
                                      (0, $.jsx)(r, { className: `size-5` }),
                                      (0, $.jsx)(`span`, {
                                        className: `sr-only`,
                                        children: (0, $.jsx)(d, {
                                          id: `codex.cme.dialog.loadingConversations`,
                                          defaultMessage: `Loading conversations…`,
                                          description: `CME eligible conversation loading status`,
                                        }),
                                      }),
                                    ],
                                  })
                                : null,
                              !Te && e?.length === 0 && !ye
                                ? (0, $.jsx)(`p`, {
                                    className: `py-10 text-center text-sm text-codex-description`,
                                    children: (0, $.jsx)(d, {
                                      id: `codex.cme.dialog.noCmeConversationsYet`,
                                      defaultMessage: `No CME conversations yet`,
                                      description: `Empty list of conversations eligible for CME`,
                                    }),
                                  })
                                : null,
                              !Te && e != null && e.length > 0
                                ? (0, $.jsx)(`div`, {
                                    className: `divide-default divide-y`,
                                    children: e?.map((e) =>
                                      (0, $.jsx)(
                                        be,
                                        {
                                          conversation: e,
                                          selected: T.has(e.conversation_id),
                                          disabled: G,
                                          onToggle: () =>
                                            k((t) => {
                                              let n = new Set(t);
                                              return (
                                                n.has(e.conversation_id)
                                                  ? n.delete(e.conversation_id)
                                                  : n.add(e.conversation_id),
                                                n
                                              );
                                            }),
                                          onRemove: () => {
                                            (J(null), W(e.conversation_id));
                                          },
                                        },
                                        e.conversation_id,
                                      ),
                                    ),
                                  })
                                : null,
                            ],
                          }),
                        }),
                        ye
                          ? (0, $.jsxs)(l, {
                              children: [
                                (0, $.jsx)(`p`, {
                                  role: `alert`,
                                  children: (0, $.jsx)(d, {
                                    id: `codex.cme.dialog.unableToLoadCmeConversations`,
                                    defaultMessage: `Unable to load CME conversations`,
                                    description: `CME conversation list fetch failure`,
                                  }),
                                }),
                                (0, $.jsx)(u, {
                                  color: `secondary`,
                                  onClick: () => void xe(),
                                  children: (0, $.jsx)(d, {
                                    id: `codex.cme.dialog.tryAgain`,
                                    defaultMessage: `Try again`,
                                    description: `Retry fetching CME conversations`,
                                  }),
                                }),
                              ],
                            })
                          : null,
                        Se
                          ? (0, $.jsx)(l, {
                              children: (0, $.jsx)(u, {
                                color: `secondary`,
                                loading: X,
                                onClick: () => void Ce(),
                                children: (0, $.jsx)(d, {
                                  id: `codex.cme.dialog.loadMore`,
                                  defaultMessage: `Load more`,
                                  description: `Load the next page of CME conversations`,
                                }),
                              }),
                            })
                          : null,
                        i.length > 0
                          ? (0, $.jsx)(l, {
                              children: (0, $.jsx)(b, {
                                expandSingleButton: !1,
                                children: (0, $.jsx)(u, {
                                  disabled: G || se?.is_complete !== !0 || ue,
                                  onClick: () => {
                                    (J(null), S(`survey`));
                                  },
                                  children: (0, $.jsx)(d, {
                                    id: `codex.cme.dialog.next`,
                                    defaultMessage: `Next`,
                                    description: `Advance to the CME claim survey`,
                                  }),
                                }),
                              }),
                            })
                          : null,
                      ],
                    })
                  : (0, $.jsxs)(`div`, {
                      className: `flex flex-col gap-6 pt-6`,
                      children: [
                        (0, $.jsx)(`div`, {
                          className: `flex flex-col gap-4`,
                          children: i.map((e) =>
                            (0, $.jsx)(
                              we,
                              {
                                conversation: e,
                                response: z[e.conversation_id] ?? je,
                                disabled: G,
                                onChange: (t) =>
                                  B((n) => ({ ...n, [e.conversation_id]: t })),
                                onRemove: () => D(e.conversation_id),
                              },
                              e.conversation_id,
                            ),
                          ),
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex flex-col gap-2`,
                          children: [
                            (0, $.jsxs)(`label`, {
                              className: `relative flex items-start gap-2 text-sm select-none`,
                              children: [
                                (0, $.jsx)(g, {
                                  variant: `secondary`,
                                  checked: V,
                                  disabled: G,
                                  onCheckedChange: (e) => {
                                    (ne(e), re(!1));
                                  },
                                  "aria-invalid": H,
                                }),
                                (0, $.jsx)(d, {
                                  id: `codex.cme.dialog.iAgreeThatOpenaiMayShareMyName`,
                                  defaultMessage: `I agree that OpenAI may share my name, date of birth, NPI and medical license information with our CME vendor and ACCME for credit administration.`,
                                  description: `Required consent explaining which personal information OpenAI shares to administer CME claims`,
                                }),
                              ],
                            }),
                            H
                              ? (0, $.jsx)(`p`, {
                                  role: `alert`,
                                  className: `text-sm text-danger`,
                                  children: (0, $.jsx)(d, {
                                    id: `codex.cme.dialog.pleaseAgreeToTheCreditAdministrationDisclosureTo`,
                                    defaultMessage: `Please agree to the credit administration disclosure to submit your claim`,
                                    description: `CME consent validation error after trying to submit without consent`,
                                  }),
                                })
                              : null,
                          ],
                        }),
                        (0, $.jsxs)(`div`, {
                          className: `flex items-center justify-between gap-3`,
                          children: [
                            (0, $.jsx)(u, {
                              color: `secondary`,
                              radius: `full`,
                              size: `medium`,
                              disabled: G,
                              onClick: () => S(`select`),
                              children: (0, $.jsx)(d, {
                                id: `codex.cme.dialog.back`,
                                defaultMessage: `Back`,
                                description: `Return to CME conversation selection without losing survey responses`,
                              }),
                            }),
                            (0, $.jsx)(u, {
                              radius: `full`,
                              size: `medium`,
                              type: `submit`,
                              disabled: !w || ue,
                              loading: G,
                              children: (0, $.jsx)(d, {
                                id: `codex.cme.dialog.submit`,
                                defaultMessage: `Submit`,
                                description: `Submit the selected CME credit claim`,
                              }),
                            }),
                          ],
                        }),
                      ],
                    }),
              ],
            })),
      (o[5] = se),
      (o[6] = ue),
      (o[7] = le),
      (o[8] = I),
      (o[9] = G),
      (o[10] = V),
      (o[11] = _e?.pages),
      (o[12] = q),
      (o[13] = Ce),
      (o[14] = Se),
      (o[15] = s),
      (o[16] = p),
      (o[17] = Te),
      (o[18] = ye),
      (o[19] = X),
      (o[20] = m),
      (o[21] = c),
      (o[22] = U),
      (o[23] = xe),
      (o[24] = me),
      (o[25] = M),
      (o[26] = z),
      (o[27] = f),
      (o[28] = T),
      (o[29] = H),
      (o[30] = y),
      (o[31] = h),
      (o[32] = Ee),
      (o[33] = De),
      (o[34] = Oe),
      (o[35] = Z),
      (o[36] = ke),
      (o[37] = Me),
      (o[38] = Ne),
      (o[39] = Pe),
      (o[40] = Re),
      (o[41] = ze),
      (o[42] = Be),
      (o[43] = Ve),
      (o[44] = He),
      (o[45] = Ue),
      (o[46] = We));
  } else
    ((Ee = o[32]),
      (De = o[33]),
      (Oe = o[34]),
      (Z = o[35]),
      (ke = o[36]),
      (Me = o[37]),
      (Ne = o[38]),
      (Pe = o[39]),
      (Re = o[40]),
      (ze = o[41]),
      (Be = o[42]),
      (Ve = o[43]),
      (He = o[44]),
      (Ue = o[45]),
      (We = o[46]));
  let Ge;
  o[70] !== Ee ||
  o[71] !== Z ||
  o[72] !== ke ||
  o[73] !== Me ||
  o[74] !== Ne ||
  o[75] !== Ve ||
  o[76] !== He ||
  o[77] !== Ue ||
  o[78] !== We
    ? ((Ge = (0, $.jsxs)(Ee, {
        as: Ve,
        size: He,
        onSubmit: Ue,
        children: [We, Z, ke, Me, Ne],
      })),
      (o[70] = Ee),
      (o[71] = Z),
      (o[72] = ke),
      (o[73] = Me),
      (o[74] = Ne),
      (o[75] = Ve),
      (o[76] = He),
      (o[77] = Ue),
      (o[78] = We),
      (o[79] = Ge))
    : (Ge = o[79]);
  let Ke;
  o[80] !== G || o[81] !== q || o[82] !== U || o[83] !== Oe
    ? ((Ke =
        U == null
          ? null
          : (0, $.jsx)(E, {
              open: !0,
              onOpenChange: (e) => {
                !e && !G && W(null);
              },
              shouldIgnoreClickOutside: G,
              children: (0, $.jsxs)(v, {
                as: `form`,
                onSubmit: (e) => {
                  (e.preventDefault(), Oe());
                },
                children: [
                  (0, $.jsx)(a, {
                    title: (0, $.jsx)(A, {
                      children: (0, $.jsx)(d, {
                        id: `codex.cme.dialog.removeConversationFromClaim`,
                        defaultMessage: `Remove conversation from Claim?`,
                        description: `Confirmation title before permanently removing CME eligibility`,
                      }),
                    }),
                  }),
                  (0, $.jsxs)(l, {
                    children: [
                      (0, $.jsx)(n, {
                        children: (0, $.jsx)(d, {
                          id: `codex.cme.dialog.thisConversationWillNoLongerAppearInYour`,
                          defaultMessage: `This conversation will no longer appear in your Claim list`,
                          description: `Explains that removing a CME entry permanently removes it from the claim list, not the conversation`,
                        }),
                      }),
                      q
                        ? (0, $.jsx)(`p`, {
                            role: `alert`,
                            className: `text-sm text-danger`,
                            children: q,
                          })
                        : null,
                    ],
                  }),
                  (0, $.jsx)(l, {
                    children: (0, $.jsxs)(b, {
                      children: [
                        (0, $.jsx)(u, {
                          color: `secondary`,
                          disabled: G,
                          onClick: () => W(null),
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Cancel removal of a CME conversation`,
                          }),
                        }),
                        (0, $.jsx)(u, {
                          type: `submit`,
                          color: `danger`,
                          loading: G,
                          children: (0, $.jsx)(d, {
                            id: `codex.cme.dialog.remove`,
                            defaultMessage: `Remove`,
                            description: `Confirm permanent removal from the CME claim list`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })),
      (o[80] = G),
      (o[81] = q),
      (o[82] = U),
      (o[83] = Oe),
      (o[84] = Ke))
    : (Ke = o[84]);
  let qe;
  return (
    o[85] !== De ||
    o[86] !== Pe ||
    o[87] !== Re ||
    o[88] !== ze ||
    o[89] !== Be ||
    o[90] !== Ge ||
    o[91] !== Ke
      ? ((qe = (0, $.jsxs)(De, {
          open: Pe,
          onOpenChange: Re,
          size: ze,
          shouldIgnoreClickOutside: Be,
          children: [Ge, Ke],
        })),
        (o[85] = De),
        (o[86] = Pe),
        (o[87] = Re),
        (o[88] = ze),
        (o[89] = Be),
        (o[90] = Ge),
        (o[91] = Ke),
        (o[92] = qe))
      : (qe = o[92]),
    qe
  );
}
function Fe(e) {
  return e.conversation_id;
}
function Ie(e) {
  return e.conversations;
}
var Le, Q, $;
function Re() {
  return (Re = e(() => {
    ((Le = L()),
      q(),
      I(),
      M(),
      (Q = k()),
      f(),
      S(),
      W(),
      p(),
      V(),
      R(),
      w(),
      z(),
      s(),
      _(),
      h(),
      T(),
      c(),
      ye(),
      Ce(),
      le(),
      ke(),
      Me(),
      ($ = j()));
  }))();
}
Re();
export { Ne as CmeDialog };
//# sourceMappingURL=dialog-66846cc2d047.js.map
