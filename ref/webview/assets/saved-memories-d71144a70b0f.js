import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  BS as n,
  Ey as r,
  Fy as i,
  GJt as a,
  GS as o,
  HMt as s,
  Hcn as c,
  KJt as l,
  KS as u,
  ME as d,
  Nin as f,
  Ny as ee,
  Oin as p,
  PE as m,
  Q3 as te,
  QJt as ne,
  QT as re,
  Rin as ie,
  Ry as ae,
  T4 as h,
  Ty as g,
  UPt as _,
  US as oe,
  Ucn as v,
  VS as se,
  W4 as y,
  WMt as ce,
  WS as le,
  XT as b,
  Y5t as x,
  YPt as ue,
  YS as S,
  ZJt as C,
  ZS as de,
  _7t as fe,
  _Yt as w,
  aft as pe,
  ajt as T,
  b6 as E,
  cC as D,
  cfn as O,
  cft as k,
  cjt as A,
  e8 as me,
  eC as he,
  eln as j,
  f7t as M,
  gYt as N,
  i7t as ge,
  m7t as _e,
  m8 as P,
  ntt as F,
  oC as I,
  pC as ve,
  sfn as ye,
  tC as be,
  vtt as xe,
  y7t as Se,
  zy as Ce,
} from "./app-shared-122c56612a72.js";
import {
  B0t as L,
  BAn as we,
  G2t as R,
  Uln as Te,
  Vln as z,
  XFt as Ee,
  YFt as De,
  c2t as B,
  d9 as Oe,
  f9 as ke,
  nZt as Ae,
  q0t as je,
  q2t as Me,
  s2t as Ne,
  tZt as Pe,
  zAn as Fe,
} from "./app-initial-69cd8dbddec5.js";
import { h_ as V, m_ as H } from "./app-primary-1a9a7a89414a.js";
import {
  a as Ie,
  i as U,
  t as Le,
} from "./chatgpt-saved-memory-state-2695a0ca20db.js";
function Re(e) {
  let t = (0, W.c)(57),
    { accountId: n, onOptBackIn: r } = e,
    i = _e(a),
    s = ie(),
    c = Se(pe),
    { data: l, isLoading: ee } = je(),
    p = ce(`1862054621`),
    [m, te] = (0, G.useState)(!1),
    re = p && c?.m3mEnabled === !0,
    ae =
      (l?.structure === `workspace` ? l.id : null) == null ||
      c?.m3mWorkspaceEnabled === !0,
    h = c?.m3mOptedOut === !0,
    g;
  t[0] !== n || t[1] !== i
    ? ((g = (e) => V(i, n, `m3m_opted_out`, e)),
      (t[0] = n),
      (t[1] = i),
      (t[2] = g))
    : (g = t[2]);
  let _;
  t[3] !== l?.plan_type || t[4] !== s || t[5] !== r || t[6] !== i
    ? ((_ = (e, t) => {
        (i.get(Fe).count(`moonshine`, `chatgpt_m3m_opt_out_changed`, {
          opted_out: String(t),
          plan_type: l?.plan_type ?? `unknown`,
          source: `saved_memories_notice`,
        }),
          te(!1),
          t
            ? i.get(ue).success(
                s.formatMessage({
                  id: `settings.chatGpt.personalization.memories.experience.reverted`,
                  defaultMessage: `Reverted to legacy memory`,
                  description: `Success toast after reverting from improved ChatGPT memory to the legacy saved memories experience`,
                }),
              )
            : r());
      }),
      (t[3] = l?.plan_type),
      (t[4] = s),
      (t[5] = r),
      (t[6] = i),
      (t[7] = _))
    : (_ = t[7]);
  let v;
  t[8] !== s || t[9] !== i
    ? ((v = () => {
        i.get(ue).danger(
          s.formatMessage({
            id: `settings.chatGpt.personalization.memories.experience.updateError`,
            defaultMessage: `Couldn’t update memory experience`,
            description: `Error toast when switching between improved and legacy ChatGPT memory fails`,
          }),
          {
            errorAnalytics: {
              toastId: `settings.chatGpt.personalization.memories.experience.updateError`,
            },
          },
        );
      }),
      (t[8] = s),
      (t[9] = i),
      (t[10] = v))
    : (v = t[10]);
  let se;
  t[11] !== g || t[12] !== _ || t[13] !== v
    ? ((se = { mutationFn: g, onSuccess: _, onError: v }),
      (t[11] = g),
      (t[12] = _),
      (t[13] = v),
      (t[14] = se))
    : (se = t[14]);
  let y = ne(se);
  if (ee || l == null || !re || !ae) return null;
  let b;
  t[15] === h
    ? (b = t[16])
    : ((b = (0, K.jsx)(`div`, {
        className: `text-xs leading-4 text-secondary`,
        children: h
          ? (0, K.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.experience.legacyDescription`,
              defaultMessage: `This is a legacy version of memory, which may become outdated over time. ChatGPT's improved memory automatically stays up to date, leading to more relevant and useful replies`,
              description: `Banner text in Saved memories for a user who opted out of improved ChatGPT memory`,
            })
          : (0, K.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.experience.improvedDescription`,
              defaultMessage: `This is a legacy version of memory, which is no longer used. ChatGPT's improved memory automatically stays up to date, leading to more relevant and useful replies. <learn>Learn more</learn>`,
              description: `Banner text in Saved memories for a user on improved ChatGPT memory; the Learn more link opens the Memory FAQ`,
              values: { learn: Be },
              children: ze,
            }),
      })),
      (t[15] = h),
      (t[16] = b));
  let x = h ? `primary` : `outlineSurface`,
    S = y.isPending && y.variables === !1,
    C;
  t[17] !== h || t[18] !== y
    ? ((C = () => {
        h ? y.mutate(!1) : te(!0);
      }),
      (t[17] = h),
      (t[18] = y),
      (t[19] = C))
    : (C = t[19]);
  let fe;
  t[20] === h
    ? (fe = t[21])
    : ((fe = h
        ? (0, K.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.experience.tryImproved`,
            defaultMessage: `Try improved memory`,
            description: `Button that opts back into improved ChatGPT memory`,
          })
        : (0, K.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.experience.revert`,
            defaultMessage: `Revert to this experience`,
            description: `Button that opens confirmation before reverting to legacy saved memories`,
          })),
      (t[20] = h),
      (t[21] = fe));
  let w;
  t[22] !== x ||
  t[23] !== S ||
  t[24] !== C ||
  t[25] !== fe ||
  t[26] !== y.isPending
    ? ((w = (0, K.jsx)(d, {
        color: x,
        disabled: y.isPending,
        loading: S,
        radius: `full`,
        size: `dialogAction`,
        onClick: C,
        children: fe,
      })),
      (t[22] = x),
      (t[23] = S),
      (t[24] = C),
      (t[25] = fe),
      (t[26] = y.isPending),
      (t[27] = w))
    : (w = t[27]);
  let T;
  t[28] !== w || t[29] !== b
    ? ((T = (0, K.jsx)(u, {
        children: (0, K.jsx)(Pe, {
          variant: `settings`,
          content: b,
          customCtas: w,
        }),
      })),
      (t[28] = w),
      (t[29] = b),
      (t[30] = T))
    : (T = t[30]);
  let E;
  t[31] === y.isPending
    ? (E = t[32])
    : ((E = (e) => {
        !e && !y.isPending && te(!1);
      }),
      (t[31] = y.isPending),
      (t[32] = E));
  let D;
  t[33] === y
    ? (D = t[34])
    : ((D = (e) => {
        (e.preventDefault(), y.isPending || y.mutate(!0));
      }),
      (t[33] = y),
      (t[34] = D));
  let O;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, K.jsx)(u, {
        children: (0, K.jsx)(o, {
          title: (0, K.jsx)(he, {
            children: (0, K.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.experience.confirmRevert.title`,
              defaultMessage: `Revert to the legacy saved memories experience?`,
              description: `Confirmation title before reverting to legacy ChatGPT saved memories`,
            }),
          }),
        }),
      })),
      (t[35] = O))
    : (O = t[35]);
  let k;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, K.jsx)(u, {
        children: (0, K.jsx)(`p`, {
          children: (0, K.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.experience.confirmRevert.description`,
            defaultMessage: `ChatGPT’s memory may become outdated over time`,
            description: `Warning before reverting to legacy ChatGPT saved memories`,
          }),
        }),
      })),
      (t[36] = k))
    : (k = t[36]);
  let A, me;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = () => te(!1)),
      (me = (0, K.jsx)(f, {
        id: `settings.chatGpt.personalization.memories.experience.confirmRevert.cancel`,
        defaultMessage: `Cancel`,
        description: `Button that cancels reverting to legacy ChatGPT saved memories`,
      })),
      (t[37] = A),
      (t[38] = me))
    : ((A = t[37]), (me = t[38]));
  let j;
  t[39] === y.isPending
    ? (j = t[40])
    : ((j = (0, K.jsx)(d, {
        disabled: y.isPending,
        type: `button`,
        onClick: A,
        children: me,
      })),
      (t[39] = y.isPending),
      (t[40] = j));
  let M;
  t[41] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = (0, K.jsx)(f, {
        id: `settings.chatGpt.personalization.memories.experience.confirmRevert.confirm`,
        defaultMessage: `Revert`,
        description: `Button that confirms reverting to legacy ChatGPT saved memories`,
      })),
      (t[41] = M))
    : (M = t[41]);
  let N;
  t[42] === y.isPending
    ? (N = t[43])
    : ((N = (0, K.jsx)(d, {
        color: `dangerSolid`,
        loading: y.isPending,
        type: `submit`,
        children: M,
      })),
      (t[42] = y.isPending),
      (t[43] = N));
  let ge;
  t[44] !== j || t[45] !== N
    ? ((ge = (0, K.jsx)(u, {
        children: (0, K.jsxs)(le, { children: [j, N] }),
      })),
      (t[44] = j),
      (t[45] = N),
      (t[46] = ge))
    : (ge = t[46]);
  let P;
  t[47] !== D || t[48] !== ge
    ? ((P = (0, K.jsxs)(oe, { as: `form`, onSubmit: D, children: [O, k, ge] })),
      (t[47] = D),
      (t[48] = ge),
      (t[49] = P))
    : (P = t[49]);
  let F;
  t[50] !== m || t[51] !== E || t[52] !== P
    ? ((F = (0, K.jsx)(de, { open: m, onOpenChange: E, children: P })),
      (t[50] = m),
      (t[51] = E),
      (t[52] = P),
      (t[53] = F))
    : (F = t[53]);
  let I;
  return (
    t[54] !== T || t[55] !== F
      ? ((I = (0, K.jsxs)(K.Fragment, { children: [T, F] })),
        (t[54] = T),
        (t[55] = F),
        (t[56] = I))
      : (I = t[56]),
    I
  );
}
function ze(e) {
  return (0, K.jsx)(K.Fragment, { children: G.Children.toArray(e) });
}
function Be(e) {
  return (0, K.jsx)(
    z,
    {
      appearance: `secondary`,
      className: `underline`,
      href: q,
      initiator: `external_link`,
      openTarget: `external-browser`,
      children: G.Children.toArray(e),
    },
    `learn`,
  );
}
var W, G, K, q;
function J() {
  return (J = e(() => {
    ((W = ye()),
      C(),
      M(),
      (G = O()),
      p(),
      we(),
      k(),
      L(),
      Ae(),
      m(),
      be(),
      S(),
      Te(),
      _(),
      l(),
      s(),
      H(),
      (K = j()),
      (q = `https://help.openai.com/en/articles/8590148-memory-faq`));
  }))();
}
function Ve(e) {
  let t = Date.parse(e.updated_at),
    n = e.last_updated?.timestamp ?? e.created_timestamp,
    r = typeof n == `number` ? n * 1e3 : NaN,
    i = Math.max(
      Number.isFinite(t) ? t : -1 / 0,
      Number.isFinite(r) ? r : -1 / 0,
    );
  return Number.isFinite(i) ? i : 0;
}
function He(e) {
  let t = [],
    n = [];
  for (let r of e) (r.status === `cold` ? n : t).push(r);
  return { cold: n, warm: t };
}
function Ue(e) {
  let r = (0, Qe.c)(177),
    { accountId: i, onClose: s, onOptBackIn: l } = e,
    p = _e(a),
    m = ie(),
    re = ge(),
    _ = Se(pe),
    v = ce(`507055138`),
    se = ce(`1946731762`),
    x = ce(`3453210147`),
    S = ce(`1862054621`) && _?.m3mEnabled === !0,
    { data: C } = je(),
    O = C?.id === i,
    k =
      O &&
      S &&
      _?.m3mOptedOut !== !0 &&
      (C.structure === `personal` || _?.m3mWorkspaceEnabled === !0),
    A = v && O && !k,
    j = A && se,
    M = w(),
    [N, ve] = (0, X.useState)(``),
    [ye, be] = (0, X.useState)(!1),
    [xe, Ce] = (0, X.useState)(!1),
    [L, we] = (0, X.useState)(null),
    [R, Te] = (0, X.useState)(!1),
    [z, Ee] = (0, X.useState)(!1),
    {
      data: B,
      isPending: ke,
      isError: Ae,
      isFetching: Me,
      refetch: Pe,
    } = fe(Le, i),
    Fe;
  r[0] !== i || r[1] !== M || r[2] !== p
    ? ((Fe = async () => {
        await Promise.all([
          p.query.invalidate(Le, i),
          M.invalidateQueries({
            queryKey: [`chatgpt-saved-memory-history`, i],
          }),
          M.invalidateQueries({
            queryKey: [`chatgpt-conversation-context-sources`],
          }),
        ]);
      }),
      (r[0] = i),
      (r[1] = M),
      (r[2] = p),
      (r[3] = Fe))
    : (Fe = r[3]);
  let V = Fe,
    H;
  r[4] !== i || r[5] !== R || r[6] !== A
    ? ((H = async (e) => {
        if (e === `all`) {
          await T.safeDelete(`/settings/clear_account_user_memory`, {
            additionalHeaders: { "ChatGPT-Account-ID": i },
            requestBody: A ? { delete_history: R } : {},
          });
          return;
        }
        if (
          !(
            await T.safeDelete(`/memories/{memory_id}`, {
              additionalHeaders: { "ChatGPT-Account-ID": i },
              parameters: { path: { memory_id: e } },
              isExpectedError: Ie,
            }).catch(Xe)
          ).success
        )
          throw Error(`Memory deletion failed`);
      }),
      (r[4] = i),
      (r[5] = R),
      (r[6] = A),
      (r[7] = H))
    : (H = r[7]);
  let U;
  r[8] !== m || r[9] !== p
    ? ((U = (e, t) => {
        (we(null),
          p.get(ue).success(
            t === `all`
              ? m.formatMessage({
                  id: `settings.chatGpt.personalization.memories.deleteAll.success`,
                  defaultMessage: `Memory cleared`,
                  description: `Success toast after deleting all saved ChatGPT memories`,
                })
              : m.formatMessage({
                  id: `settings.chatGpt.personalization.memories.delete.success`,
                  defaultMessage: `Memory deleted`,
                  description: `Success toast after deleting one saved ChatGPT memory`,
                }),
          ));
      }),
      (r[8] = m),
      (r[9] = p),
      (r[10] = U))
    : (U = r[10]);
  let ze;
  r[11] !== V || r[12] !== H || r[13] !== U
    ? ((ze = { mutationFn: H, onSuccess: U, onSettled: V }),
      (r[11] = V),
      (r[12] = H),
      (r[13] = U),
      (r[14] = ze))
    : (ze = r[14]);
  let { mutate: Be, isPending: W, isError: G } = ne(ze),
    K;
  r[15] === i
    ? (K = r[16])
    : ((K = async (e) => {
        if (
          !(
            await T.safePatch(`/memories/{memory_id}/status`, {
              additionalHeaders: { "ChatGPT-Account-ID": i },
              parameters: { path: { memory_id: e } },
              requestBody: { status: `warm` },
            })
          ).success
        )
          throw Error(`Memory status update failed`);
      }),
      (r[15] = i),
      (r[16] = K));
  let q;
  r[17] !== m || r[18] !== p
    ? ((q = () => {
        p.get(ue).success(
          m.formatMessage({
            id: `settings.chatGpt.personalization.memories.prioritize.success`,
            defaultMessage: `Memory prioritized`,
            description: `Success toast in the ChatGPT saved memories manager after a deprioritized memory is restored to normal priority.`,
          }),
        );
      }),
      (r[17] = m),
      (r[18] = p),
      (r[19] = q))
    : (q = r[19]);
  let J;
  r[20] !== m || r[21] !== p
    ? ((J = () => {
        p.get(ue).danger(
          m.formatMessage({
            id: `settings.chatGpt.personalization.memories.prioritize.error`,
            defaultMessage: `Couldn’t prioritize this memory`,
            description: `Error toast in the ChatGPT saved memories manager after prioritizing one memory fails. The memory remains deprioritized and the user can retry.`,
          }),
          { errorAnalytics: { toastId: `memory_update_status_failed` } },
        );
      }),
      (r[20] = m),
      (r[21] = p),
      (r[22] = J))
    : (J = r[22]);
  let Ue;
  r[23] !== V || r[24] !== K || r[25] !== q || r[26] !== J
    ? ((Ue = { mutationFn: K, onSuccess: q, onSettled: V, onError: J }),
      (r[23] = V),
      (r[24] = K),
      (r[25] = q),
      (r[26] = J),
      (r[27] = Ue))
    : (Ue = r[27]);
  let Y = ne(Ue),
    $e;
  r[28] === B?.memories
    ? ($e = r[29])
    : (($e = B?.memories.some(Ye) ?? !1), (r[28] = B?.memories), (r[29] = $e));
  let tt = $e,
    nt = tt && xe,
    rt,
    Q;
  if (r[30] !== B?.memories || r[31] !== nt || r[32] !== ye || r[33] !== N) {
    let e = B?.memories
      .filter((e) => !nt || e.labels?.includes(`HEALTH`))
      .slice()
      .sort((e, t) => (ye ? 1 : -1) * (Ve(e) - Ve(t)));
    Q = N.trim();
    let t =
        Q === `` || e == null
          ? null
          : new Set(
              new Ne(e, {
                ignoreLocation: !0,
                keys: [`content`],
                threshold: 0.4,
              })
                .search(Q)
                .map(Je),
            ),
      n = e?.filter((e) => t == null || t.has(e.id)),
      i = n == null ? null : He(n);
    ((rt = i == null ? void 0 : [...i.warm, ...i.cold]),
      (r[30] = B?.memories),
      (r[31] = nt),
      (r[32] = ye),
      (r[33] = N),
      (r[34] = rt),
      (r[35] = Q));
  } else ((rt = r[34]), (Q = r[35]));
  let $ = rt,
    it;
  r[36] !== B?.memories || r[37] !== L
    ? ((it = B?.memories.find((e) => e.id === L)),
      (r[36] = B?.memories),
      (r[37] = L),
      (r[38] = it))
    : (it = r[38]);
  let at = it,
    ot =
      B == null || B.memory_max_tokens === 0
        ? null
        : Math.min(
            100,
            Math.floor((100 * B.memory_num_tokens) / B.memory_max_tokens),
          ),
    st = _ != null && (!S || _.m3mOptedOut) && ot != null && ot >= et,
    ct,
    lt;
  (r[39] === z
    ? ((ct = r[40]), (lt = r[41]))
    : ((ct = () => {
        if (!z) return;
        let e = window.setTimeout(() => Ee(!1), 2e3);
        return () => window.clearTimeout(e);
      }),
      (lt = [z]),
      (r[39] = z),
      (r[40] = ct),
      (r[41] = lt)),
    (0, X.useEffect)(ct, lt));
  let ut;
  r[42] === s
    ? (ut = r[43])
    : ((ut = (e) => {
        e || s();
      }),
      (r[42] = s),
      (r[43] = ut));
  let dt;
  r[44] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = (0, Z.jsx)(o, {
        title: (0, Z.jsx)(he, {
          children: (0, Z.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.title`,
            defaultMessage: `Saved memories`,
            description: `Title of the saved memories manager opened from ChatGPT Personalization`,
          }),
        }),
      })),
      (r[44] = dt))
    : (dt = r[44]);
  let ft;
  r[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ft = (0, Z.jsxs)(u, {
        children: [
          dt,
          (0, Z.jsx)(t, {
            className: `sr-only`,
            children: (0, Z.jsx)(f, {
              id: `settings.chatGpt.personalization.memory.enabled.description`,
              defaultMessage: `Let ChatGPT personalize your experience based on your chats, files, and connected apps`,
              description: `Description for the ChatGPT memory setting`,
            }),
          }),
        ],
      })),
      (r[45] = ft))
    : (ft = r[45]);
  let pt;
  r[46] !== i || r[47] !== l
    ? ((pt = (0, Z.jsx)(Re, { accountId: i, onOptBackIn: l })),
      (r[46] = i),
      (r[47] = l),
      (r[48] = pt))
    : (pt = r[48]);
  let mt;
  r[49] !== ot || r[50] !== st
    ? ((mt = st
        ? (0, Z.jsx)(u, {
            children: (0, Z.jsx)(g, {
              children: (0, Z.jsx)(ee, {
                label: (0, Z.jsx)(f, {
                  id: `settings.chatGpt.personalization.memories.usage`,
                  defaultMessage: `{memoryUsagePercent}% full`,
                  description: `Memory capacity warning in the ChatGPT saved memories manager. The percentage placeholder is a whole number from 80 through 100 that shows how much legacy saved-memory storage is used.`,
                  values: { memoryUsagePercent: ot },
                }),
                description:
                  ot === 100
                    ? (0, Z.jsx)(f, {
                        id: `settings.chatGpt.personalization.memories.usage.full`,
                        defaultMessage: `New memories can’t be saved, so responses may feel less personalized. Delete existing memories to free up space`,
                        description: `Warning in the ChatGPT saved memories manager when legacy saved-memory storage is full. It tells the user that new memories cannot be saved and that deleting memories frees space.`,
                      })
                    : (0, Z.jsx)(f, {
                        id: `settings.chatGpt.personalization.memories.usage.almostFull`,
                        defaultMessage: `Once memory is full, responses may feel less personalized. Delete existing memories to free up space`,
                        description: `Warning in the ChatGPT saved memories manager when legacy saved-memory storage is more than 80 percent full but not completely full. It tells the user how to free space.`,
                      }),
                control: null,
              }),
            }),
          })
        : null),
      (r[49] = ot),
      (r[50] = st),
      (r[51] = mt))
    : (mt = r[51]);
  let ht;
  r[52] === m
    ? (ht = r[53])
    : ((ht = m.formatMessage({
        id: `settings.chatGpt.personalization.memories.search`,
        defaultMessage: `Search memories`,
        description: `Accessible label for filtering saved memories in ChatGPT Personalization`,
      })),
      (r[52] = m),
      (r[53] = ht));
  let gt;
  r[54] === m
    ? (gt = r[55])
    : ((gt = m.formatMessage({
        id: `settings.chatGpt.personalization.memories.search.placeholder`,
        defaultMessage: `Search memories`,
        description: `Placeholder in the search field for filtering saved ChatGPT memories`,
      })),
      (r[54] = m),
      (r[55] = gt));
  let _t;
  r[56] !== N || r[57] !== ht || r[58] !== gt
    ? ((_t = (0, Z.jsx)(Oe, {
        autoFocus: !0,
        className: `w-full max-w-xs`,
        id: `memories-search`,
        inputRole: `searchbox`,
        label: ht,
        placeholder: gt,
        searchQuery: N,
        variant: `toolbar`,
        onSearchQueryChange: ve,
      })),
      (r[56] = N),
      (r[57] = ht),
      (r[58] = gt),
      (r[59] = _t))
    : (_t = r[59]);
  let vt;
  r[60] !== z || r[61] !== x || r[62] !== m || r[63] !== S || r[64] !== $
    ? ((vt =
        x && !S
          ? (0, Z.jsx)(d, {
              "aria-label": z
                ? m.formatMessage({
                    id: `settings.chatGpt.personalization.memories.copied`,
                    defaultMessage: `Copied`,
                    description: `Accessible label after copying the visible saved memories to the clipboard`,
                  })
                : m.formatMessage({
                    id: `settings.chatGpt.personalization.memories.copy`,
                    defaultMessage: `Copy all`,
                    description: `Accessible label for the button that copies all saved memories`,
                  }),
              color: `ghost`,
              disabled: $ == null || $.length === 0,
              radius: `large`,
              size: `inputIcon`,
              onClick: () => {
                $ != null &&
                  n(
                    $.map(qe).join(`
`),
                  ).then((e) => Ee(e));
              },
              children: z ? (0, Z.jsx)(te, {}) : (0, Z.jsx)(E, {}),
            })
          : null),
      (r[60] = z),
      (r[61] = x),
      (r[62] = m),
      (r[63] = S),
      (r[64] = $),
      (r[65] = vt))
    : (vt = r[65]);
  let yt;
  r[66] === m
    ? (yt = r[67])
    : ((yt = m.formatMessage({
        id: `settings.chatGpt.personalization.memories.sort`,
        defaultMessage: `Sort`,
        description: `Accessible label for the saved memories sorting menu`,
      })),
      (r[66] = m),
      (r[67] = yt));
  let bt;
  r[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((bt = (0, Z.jsx)(h, {})), (r[68] = bt))
    : (bt = r[68]);
  let xt;
  r[69] === yt
    ? (xt = r[70])
    : ((xt = (0, Z.jsx)(d, {
        "aria-label": yt,
        color: `ghost`,
        radius: `large`,
        size: `inputIcon`,
        children: bt,
      })),
      (r[69] = yt),
      (r[70] = xt));
  let St;
  r[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((St = (0, Z.jsx)(D.Title, {
        children: (0, Z.jsx)(f, {
          id: `settings.chatGpt.personalization.memories.sort.title`,
          defaultMessage: `Sort`,
          description: `Heading in the saved memories sorting menu`,
        }),
      })),
      (r[71] = St))
    : (St = r[71]);
  let Ct = ye ? `oldest` : `newest`,
    wt;
  r[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((wt = (e) => be(e === `oldest`)), (r[72] = wt))
    : (wt = r[72]);
  let Tt;
  r[73] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Tt = (0, Z.jsx)(D.RadioItem, {
        value: `newest`,
        children: (0, Z.jsx)(f, {
          id: `settings.chatGpt.personalization.memories.newest`,
          defaultMessage: `Newest first`,
          description: `Sort option showing saved memories newest first`,
        }),
      })),
      (r[73] = Tt))
    : (Tt = r[73]);
  let Et;
  r[74] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Et = (0, Z.jsx)(D.RadioItem, {
        value: `oldest`,
        children: (0, Z.jsx)(f, {
          id: `settings.chatGpt.personalization.memories.oldest`,
          defaultMessage: `Oldest first`,
          description: `Sort option showing saved memories oldest first`,
        }),
      })),
      (r[74] = Et))
    : (Et = r[74]);
  let Dt;
  r[75] === Ct
    ? (Dt = r[76])
    : ((Dt = (0, Z.jsxs)(D.RadioGroup, {
        value: Ct,
        onValueChange: wt,
        children: [Tt, Et],
      })),
      (r[75] = Ct),
      (r[76] = Dt));
  let Ot;
  r[77] !== xt || r[78] !== Dt
    ? ((Ot = (0, Z.jsxs)(I, {
        align: `end`,
        contentWidth: `xs`,
        triggerButton: xt,
        children: [St, Dt],
      })),
      (r[77] = xt),
      (r[78] = Dt),
      (r[79] = Ot))
    : (Ot = r[79]);
  let kt;
  r[80] !== tt || r[81] !== m || r[82] !== nt
    ? ((kt = tt
        ? (0, Z.jsxs)(I, {
            align: `end`,
            contentWidth: `xs`,
            triggerButton: (0, Z.jsx)(d, {
              "aria-label": m.formatMessage({
                id: `settings.chatGpt.personalization.memories.filter`,
                defaultMessage: `Filter memories`,
                description: `Accessible label for the saved memories filter menu in ChatGPT Personalization.`,
              }),
              color: nt ? `outlineActive` : `ghost`,
              size: `inputIcon`,
              children: (0, Z.jsx)(P, {}),
            }),
            children: [
              (0, Z.jsx)(D.Title, {
                children: (0, Z.jsx)(f, {
                  id: `settings.chatGpt.personalization.memories.filter.title`,
                  defaultMessage: `Filter`,
                  description: `Heading in the ChatGPT saved memories filter menu.`,
                }),
              }),
              (0, Z.jsxs)(D.RadioGroup, {
                value: nt ? `health` : `all`,
                onValueChange: (e) => Ce(e === `health`),
                children: [
                  (0, Z.jsx)(D.RadioItem, {
                    value: `all`,
                    children: (0, Z.jsx)(f, {
                      id: `settings.chatGpt.personalization.memories.filter.all`,
                      defaultMessage: `All`,
                      description: `Filter option showing every saved memory in the ChatGPT saved memories manager.`,
                    }),
                  }),
                  (0, Z.jsx)(D.RadioItem, {
                    value: `health`,
                    children: (0, Z.jsx)(f, {
                      id: `settings.chatGpt.personalization.memories.filter.health`,
                      defaultMessage: `Health`,
                      description: `Filter option showing only memories authorized for the Health context in the ChatGPT saved memories manager.`,
                    }),
                  }),
                ],
              }),
            ],
          })
        : null),
      (r[80] = tt),
      (r[81] = m),
      (r[82] = nt),
      (r[83] = kt))
    : (kt = r[83]);
  let At;
  r[84] === m
    ? (At = r[85])
    : ((At = m.formatMessage({
        id: `settings.chatGpt.personalization.memories.moreOptions`,
        defaultMessage: `More options`,
        description: `Accessible label for the saved memories actions menu`,
      })),
      (r[84] = m),
      (r[85] = At));
  let jt;
  r[86] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((jt = (0, Z.jsx)(me, {})), (r[86] = jt))
    : (jt = r[86]);
  let Mt;
  r[87] === At
    ? (Mt = r[88])
    : ((Mt = (0, Z.jsx)(d, {
        "aria-label": At,
        color: `ghost`,
        radius: `large`,
        size: `inputIcon`,
        children: jt,
      })),
      (r[87] = At),
      (r[88] = Mt));
  let Nt;
  r[89] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Nt = (0, Z.jsx)(D.Group, {
        children: (0, Z.jsx)(D.Item, {
          LeftIcon: F,
          tone: `danger`,
          onSelect: () => {
            (Te(!1), we(`all`));
          },
          children: (0, Z.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.deleteAll`,
            defaultMessage: `Delete all memories`,
            description: `Menu item opening confirmation before deleting all saved ChatGPT memories`,
          }),
        }),
      })),
      (r[89] = Nt))
    : (Nt = r[89]);
  let Pt;
  r[90] === Mt
    ? (Pt = r[91])
    : ((Pt = (0, Z.jsx)(I, {
        align: `end`,
        contentWidth: `panel`,
        triggerButton: Mt,
        children: Nt,
      })),
      (r[90] = Mt),
      (r[91] = Pt));
  let Ft;
  r[92] !== vt || r[93] !== Ot || r[94] !== kt || r[95] !== Pt
    ? ((Ft = (0, Z.jsxs)(`div`, {
        className: `flex items-center gap-0.5`,
        children: [vt, Ot, kt, Pt],
      })),
      (r[92] = vt),
      (r[93] = Ot),
      (r[94] = kt),
      (r[95] = Pt),
      (r[96] = Ft))
    : (Ft = r[96]);
  let It;
  r[97] !== _t || r[98] !== Ft
    ? ((It = (0, Z.jsx)(u, {
        className: `border-b border-default pb-4`,
        children: (0, Z.jsxs)(`div`, {
          className: `flex items-center justify-between gap-2`,
          children: [_t, Ft],
        }),
      })),
      (r[97] = _t),
      (r[98] = Ft),
      (r[99] = It))
    : (It = r[99]);
  let Lt;
  r[100] === ke
    ? (Lt = r[101])
    : ((Lt =
        ke &&
        (0, Z.jsx)(`p`, {
          className: `flex h-full items-center justify-center pb-8 text-sm text-tertiary`,
          role: `status`,
          children: (0, Z.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.loading`,
            defaultMessage: `Loading memories…`,
            description: `Status while ChatGPT's saved memories are loading`,
          }),
        })),
      (r[100] = ke),
      (r[101] = Lt));
  let Rt;
  r[102] !== Ae || r[103] !== Me || r[104] !== Pe
    ? ((Rt =
        Ae &&
        (0, Z.jsx)(d, {
          loading: Me,
          onClick: () => void Pe(),
          children: (0, Z.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.error`,
            defaultMessage: `Couldn’t load memories. Retry`,
            description: `Retry action after the saved memories request fails in ChatGPT Personalization`,
          }),
        })),
      (r[102] = Ae),
      (r[103] = Me),
      (r[104] = Pe),
      (r[105] = Rt))
    : (Rt = r[105]);
  let zt;
  r[106] !== $?.length || r[107] !== Q
    ? ((zt =
        $?.length === 0
          ? (0, Z.jsx)(`div`, {
              className: `flex h-full flex-col items-center justify-center gap-2 text-center text-base text-secondary`,
              children:
                Q === ``
                  ? (0, Z.jsx)(f, {
                      id: `settings.chatGpt.personalization.memories.empty`,
                      defaultMessage: `No saved memories`,
                      description: `Empty state when the user has no saved ChatGPT memories`,
                    })
                  : (0, Z.jsx)(f, {
                      id: `settings.chatGpt.personalization.memories.search.empty`,
                      defaultMessage: `No results found for "{query}"`,
                      description: `Empty state when no saved ChatGPT memories match the search query`,
                      values: { query: Q },
                    }),
            })
          : null),
      (r[106] = $?.length),
      (r[107] = Q),
      (r[108] = zt))
    : (zt = r[108]);
  let Bt;
  r[109] !== j ||
  r[110] !== m ||
  r[111] !== $ ||
  r[112] !== re ||
  r[113] !== s ||
  r[114] !== Y
    ? ((Bt = $?.map((e) =>
        (0, Z.jsxs)(
          `div`,
          {
            className: `group flex items-center justify-between gap-3 border-b border-default px-3 last:border-b-0`,
            children: [
              (0, Z.jsx)(`div`, {
                className: `flex min-w-0 flex-1 flex-col gap-1`,
                children: (0, Z.jsxs)(`span`, {
                  className: c(
                    `flex min-w-0 items-center gap-2 py-2 text-sm leading-5 wrap-anywhere whitespace-pre-wrap select-text`,
                    e.status === `cold` && `text-secondary`,
                  ),
                  children: [
                    e.content,
                    e.labels?.includes(`HEALTH`)
                      ? (0, Z.jsx)(b, {
                          tooltipContent: (0, Z.jsx)(f, {
                            id: `settings.chatGpt.personalization.memories.health.tooltip`,
                            defaultMessage: `This memory will only be referenced in Health chats.`,
                            description: `Tooltip in the ChatGPT saved memories manager explaining that a memory marked Health is available only in Health chats.`,
                          }),
                          children: (0, Z.jsx)(De, {
                            variant: `outline`,
                            children: (0, Z.jsx)(f, {
                              id: `settings.chatGpt.personalization.memories.health`,
                              defaultMessage: `Health`,
                              description: `Badge on a saved memory that is authorized only for the ChatGPT Health context.`,
                            }),
                          }),
                        })
                      : null,
                  ],
                }),
              }),
              (0, Z.jsxs)(I, {
                align: `end`,
                contentWidth: `panel`,
                triggerButton: (0, Z.jsx)(d, {
                  "aria-label": m.formatMessage(
                    {
                      id: `settings.chatGpt.personalization.memories.memoryOptions`,
                      defaultMessage: `More options for memory: {memory}`,
                      description: `Accessible label for one saved memory's actions menu; memory is a preview of its contents`,
                    },
                    { memory: e.content.slice(0, 130) },
                  ),
                  className: `opacity-0 group-focus-within:opacity-100 group-hover:opacity-100 data-[state=open]:opacity-100`,
                  color: `ghost`,
                  radius: `large`,
                  size: `iconCircle`,
                  children: (0, Z.jsx)(me, {}),
                }),
                children: [
                  (0, Z.jsxs)(D.Group, {
                    children: [
                      j && e.status === `cold`
                        ? (0, Z.jsx)(D.Item, {
                            LeftIcon: y,
                            disabled: Y.isPending && Y.variables === e.id,
                            onSelect: () => Y.mutate(e.id),
                            children: (0, Z.jsx)(f, {
                              id: `settings.chatGpt.personalization.memories.prioritize`,
                              defaultMessage: `Prioritize this memory`,
                              description: `Action in one saved memory's options menu that restores a deprioritized memory to normal priority.`,
                            }),
                          })
                        : null,
                      (0, Z.jsx)(D.Item, {
                        LeftIcon: F,
                        tone: `danger`,
                        onSelect: () => we(e.id),
                        children: (0, Z.jsx)(f, {
                          id: `settings.chatGpt.personalization.memories.delete`,
                          defaultMessage: `Delete`,
                          description: `Action opening confirmation before deleting one saved ChatGPT memory`,
                        }),
                      }),
                    ],
                  }),
                  (0, Z.jsx)(Ze, {
                    intl: m,
                    memory: e,
                    onSourceChatClick: () => {
                      (s(), re(`/c/${e.conversation_id}`));
                    },
                  }),
                ],
              }),
            ],
          },
          e.id,
        ),
      )),
      (r[109] = j),
      (r[110] = m),
      (r[111] = $),
      (r[112] = re),
      (r[113] = s),
      (r[114] = Y),
      (r[115] = Bt))
    : (Bt = r[115]);
  let Vt;
  r[116] === Bt
    ? (Vt = r[117])
    : ((Vt = (0, Z.jsx)(`div`, { children: Bt })),
      (r[116] = Bt),
      (r[117] = Vt));
  let Ht;
  r[118] !== Lt || r[119] !== Rt || r[120] !== zt || r[121] !== Vt
    ? ((Ht = (0, Z.jsxs)(`div`, {
        className: `flex min-h-0 w-full flex-1 flex-col overflow-y-auto`,
        children: [Lt, Rt, zt, Vt],
      })),
      (r[118] = Lt),
      (r[119] = Rt),
      (r[120] = zt),
      (r[121] = Vt),
      (r[122] = Ht))
    : (Ht = r[122]);
  let Ut;
  r[123] !== pt || r[124] !== mt || r[125] !== It || r[126] !== Ht
    ? ((Ut = (0, Z.jsxs)(oe, {
        className: `min-h-0`,
        size: `full`,
        children: [ft, pt, mt, It, Ht],
      })),
      (r[123] = pt),
      (r[124] = mt),
      (r[125] = It),
      (r[126] = Ht),
      (r[127] = Ut))
    : (Ut = r[127]);
  let Wt = L != null,
    Gt;
  r[128] === W
    ? (Gt = r[129])
    : ((Gt = (e) => {
        !e && !W && we(null);
      }),
      (r[128] = W),
      (r[129] = Gt));
  let Kt;
  r[130] !== L || r[131] !== Be || r[132] !== W
    ? ((Kt = (e) => {
        (e.preventDefault(), L != null && !W && Be(L));
      }),
      (r[130] = L),
      (r[131] = Be),
      (r[132] = W),
      (r[133] = Kt))
    : (Kt = r[133]);
  let qt;
  r[134] === L
    ? (qt = r[135])
    : ((qt = (0, Z.jsx)(u, {
        children: (0, Z.jsx)(o, {
          title: (0, Z.jsx)(he, {
            children:
              L === `all`
                ? (0, Z.jsx)(f, {
                    id: `settings.chatGpt.personalization.memories.delete.confirm.title`,
                    defaultMessage: `Delete all memories?`,
                    description: `Confirmation title before deleting all saved ChatGPT memories`,
                  })
                : (0, Z.jsx)(f, {
                    id: `settings.chatGpt.personalization.memories.delete.confirm.single.title`,
                    defaultMessage: `Delete this memory?`,
                    description: `Confirmation title before deleting one saved ChatGPT memory`,
                  }),
          }),
        }),
      })),
      (r[134] = L),
      (r[135] = qt));
  let Jt;
  r[136] !== L || r[137] !== at
    ? ((Jt =
        L === `all`
          ? (0, Z.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.delete.confirm.allWithChatGuidance`,
              defaultMessage: `ChatGPT may not remember this information going forward. To fully remove this information from memory, also delete any related chats. <learn>Learn more</learn>`,
              description: `Warning before deleting all saved memories. Explains that related chats must also be deleted to fully remove the information; the Learn more link opens the Memory FAQ.`,
              values: { learn: Ke },
            })
          : at != null &&
            (0, Z.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.delete.confirm.single`,
              defaultMessage: `<memory>"{memoryText}"</memory> will be deleted. ChatGPT may not remember this information going forward. <learn>Learn more</learn>`,
              description: `Warning before deleting one saved ChatGPT memory; the memory text is quoted and the Learn more link opens the Memory FAQ`,
              values: { memoryText: at.content, memory: Ge, learn: We },
            })),
      (r[136] = L),
      (r[137] = at),
      (r[138] = Jt))
    : (Jt = r[138]);
  let Yt;
  r[139] === Jt
    ? (Yt = r[140])
    : ((Yt = (0, Z.jsx)(`p`, { className: `text-sm`, children: Jt })),
      (r[139] = Jt),
      (r[140] = Yt));
  let Xt;
  r[141] === G
    ? (Xt = r[142])
    : ((Xt =
        G &&
        (0, Z.jsx)(`p`, {
          role: `alert`,
          children: (0, Z.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.delete.error`,
            defaultMessage: `Couldn’t delete memories. Please try again`,
            description: `Error after deleting saved memories fails; confirmation remains open for retry`,
          }),
        })),
      (r[141] = G),
      (r[142] = Xt));
  let Zt;
  r[143] !== R || r[144] !== L || r[145] !== A || r[146] !== W
    ? ((Zt =
        L === `all` && A
          ? (0, Z.jsxs)(`label`, {
              className: `relative mt-4 flex items-start gap-3 text-sm`,
              children: [
                (0, Z.jsx)(ae, {
                  checked: R,
                  disabled: W,
                  onCheckedChange: Te,
                }),
                (0, Z.jsx)(f, {
                  id: `settings.chatGpt.personalization.memories.delete.confirm.history`,
                  defaultMessage: `Also delete all past versions of saved memories. This cannot be undone`,
                  description: `Checkbox label in Delete all memories confirmation for also deleting memory history`,
                }),
              ],
            })
          : null),
      (r[143] = R),
      (r[144] = L),
      (r[145] = A),
      (r[146] = W),
      (r[147] = Zt))
    : (Zt = r[147]);
  let Qt;
  r[148] !== Yt || r[149] !== Xt || r[150] !== Zt
    ? ((Qt = (0, Z.jsxs)(u, { children: [Yt, Xt, Zt] })),
      (r[148] = Yt),
      (r[149] = Xt),
      (r[150] = Zt),
      (r[151] = Qt))
    : (Qt = r[151]);
  let $t;
  r[152] === Symbol.for(`react.memo_cache_sentinel`)
    ? (($t = () => we(null)), (r[152] = $t))
    : ($t = r[152]);
  let en;
  r[153] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((en = (0, Z.jsx)(f, {
        id: `settings.chatGpt.personalization.memories.delete.cancel`,
        defaultMessage: `Cancel`,
        description: `Button cancelling deletion of saved ChatGPT memories`,
      })),
      (r[153] = en))
    : (en = r[153]);
  let tn;
  r[154] === W
    ? (tn = r[155])
    : ((tn = (0, Z.jsx)(d, {
        disabled: W,
        onClick: $t,
        type: `button`,
        children: en,
      })),
      (r[154] = W),
      (r[155] = tn));
  let nn;
  r[156] === L
    ? (nn = r[157])
    : ((nn =
        L === `all`
          ? (0, Z.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.deleteAll.confirm`,
              defaultMessage: `Delete all`,
              description: `Confirmation button that deletes all saved memories and, if selected, their past versions`,
            })
          : (0, Z.jsx)(f, {
              id: `settings.chatGpt.personalization.memories.delete.confirm`,
              defaultMessage: `Delete`,
              description: `Destructive confirmation button deleting the selected saved ChatGPT memory or all saved memories`,
            })),
      (r[156] = L),
      (r[157] = nn));
  let rn;
  r[158] !== W || r[159] !== nn
    ? ((rn = (0, Z.jsx)(d, {
        color: `danger`,
        loading: W,
        type: `submit`,
        children: nn,
      })),
      (r[158] = W),
      (r[159] = nn),
      (r[160] = rn))
    : (rn = r[160]);
  let an;
  r[161] !== tn || r[162] !== rn
    ? ((an = (0, Z.jsxs)(le, { children: [tn, rn] })),
      (r[161] = tn),
      (r[162] = rn),
      (r[163] = an))
    : (an = r[163]);
  let on;
  r[164] !== Kt || r[165] !== qt || r[166] !== Qt || r[167] !== an
    ? ((on = (0, Z.jsxs)(oe, {
        as: `form`,
        onSubmit: Kt,
        children: [qt, Qt, an],
      })),
      (r[164] = Kt),
      (r[165] = qt),
      (r[166] = Qt),
      (r[167] = an),
      (r[168] = on))
    : (on = r[168]);
  let sn;
  r[169] !== Wt || r[170] !== Gt || r[171] !== on
    ? ((sn = (0, Z.jsx)(de, { open: Wt, onOpenChange: Gt, children: on })),
      (r[169] = Wt),
      (r[170] = Gt),
      (r[171] = on),
      (r[172] = sn))
    : (sn = r[172]);
  let cn;
  return (
    r[173] !== ut || r[174] !== Ut || r[175] !== sn
      ? ((cn = (0, Z.jsxs)(de, {
          open: !0,
          size: `xwideTall`,
          onOpenChange: ut,
          children: [Ut, sn],
        })),
        (r[173] = ut),
        (r[174] = Ut),
        (r[175] = sn),
        (r[176] = cn))
      : (cn = r[176]),
    cn
  );
}
function We(e) {
  return (0, Z.jsx)(
    z,
    {
      className: `text-info`,
      href: $e,
      initiator: `external_link`,
      openTarget: `external-browser`,
      children: X.Children.toArray(e),
    },
    `learn`,
  );
}
function Ge(e) {
  return (0, Z.jsx)(`strong`, { children: X.Children.toArray(e) }, `memory`);
}
function Ke(e) {
  return (0, Z.jsx)(z, {
    className: `text-info`,
    href: $e,
    initiator: `external_link`,
    openTarget: `external-browser`,
    children: X.Children.toArray(e),
  });
}
function qe(e) {
  return e.content;
}
function Je(e) {
  let { item: t } = e;
  return t.id;
}
function Ye(e) {
  return e.labels?.includes(`HEALTH`);
}
function Xe(e) {
  if (Ie(e)) return { success: !0 };
  throw e;
}
function Ze(e) {
  let t = (0, Qe.c)(21),
    { intl: n, memory: r, onSourceChatClick: i } = e,
    a = Me(),
    o;
  if (r.status === `cold`) {
    if (r.last_updated == null) return null;
    let e = r.last_updated.actor,
      i = r.last_updated.timestamp * 1e3,
      s;
    t[0] !== n || t[1] !== a || t[2] !== i
      ? ((s = Y(n, i, a)), (t[0] = n), (t[1] = a), (t[2] = i), (t[3] = s))
      : (s = t[3]);
    let c;
    (t[4] !== r.last_updated.actor || t[5] !== s
      ? ((c = (0, Z.jsx)(f, {
          id: `settings.chatGpt.personalization.memories.deprioritized.byActor`,
          defaultMessage: `Deprioritized by {actor, select, user {you} other {ChatGPT}} on {date}`,
          description: `Metadata in one saved memory's options menu. Actor is user when the current user deprioritized it, otherwise ChatGPT. Date is a localized month and day, plus the year when it is not the current year.`,
          values: { actor: e, date: s },
        })),
        (t[4] = r.last_updated.actor),
        (t[5] = s),
        (t[6] = c))
      : (c = t[6]),
      (o = c));
  } else {
    let e;
    if (t[7] !== n || t[8] !== r.updated_at || t[9] !== a) {
      let i = Date.parse(r.updated_at);
      ((e = Number.isFinite(i) ? Y(n, i, a) : null),
        (t[7] = n),
        (t[8] = r.updated_at),
        (t[9] = a),
        (t[10] = e));
    } else e = t[10];
    let s = e;
    if (r.conversation_id) {
      let e;
      t[11] !== r.conversation_id || t[12] !== i
        ? ((e = (e) =>
            (0, Z.jsx)(z, {
              appearance: `secondary`,
              href: `/c/${r.conversation_id}`,
              initiator: `external_link`,
              onClick: (e) => {
                (e.preventDefault(), i());
              },
              children: X.Children.toArray(e),
            })),
          (t[11] = r.conversation_id),
          (t[12] = i),
          (t[13] = e))
        : (e = t[13]);
      let n = e,
        a;
      (t[14] !== s || t[15] !== n
        ? ((a =
            s == null
              ? (0, Z.jsx)(f, {
                  id: `settings.chatGpt.personalization.memories.sourceChat`,
                  defaultMessage: `Saved from a <chat>chat</chat>`,
                  description: `Metadata in a saved memory's menu when the saved date is unavailable. The chat link opens the conversation where the memory was saved.`,
                  values: { chat: n },
                })
              : (0, Z.jsx)(f, {
                  id: `settings.chatGpt.personalization.memories.savedFromChat`,
                  defaultMessage: `Saved on {date} from a <chat>chat</chat>.`,
                  description: `Metadata in one saved memory's options menu. Date is a localized month and day, plus the year when it is not the current year. The chat tag is an inline action that opens the conversation where the memory originated.`,
                  values: { date: s, chat: n },
                })),
          (t[14] = s),
          (t[15] = n),
          (t[16] = a))
        : (a = t[16]),
        (o = a));
    } else if (s != null) {
      let e;
      (t[17] === s
        ? (e = t[18])
        : ((e = (0, Z.jsx)(f, {
            id: `settings.chatGpt.personalization.memories.savedOn`,
            defaultMessage: `Saved on {date}.`,
            description: `Metadata in one saved memory's options menu when no source chat is available. Date is a localized month and day, plus the year when it is not the current year.`,
            values: { date: s },
          })),
          (t[17] = s),
          (t[18] = e)),
        (o = e));
    } else return null;
  }
  let s;
  return (
    t[19] === o
      ? (s = t[20])
      : ((s = (0, Z.jsx)(D.Group, {
          children: (0, Z.jsx)(D.Message, {
            variant: `chatgpt`,
            children: (0, Z.jsx)(`p`, { children: o }),
          }),
        })),
        (t[19] = o),
        (t[20] = s)),
    s
  );
}
function Y(e, t, n) {
  let r = new Date(t);
  return e.formatDate(r, {
    day: `numeric`,
    month: `long`,
    year: r.getFullYear() === n.getFullYear() ? void 0 : `numeric`,
  });
}
var Qe, X, Z, $e, et;
function tt() {
  return (tt = e(() => {
    ((Qe = ye()),
      C(),
      N(),
      v(),
      B(),
      M(),
      (X = O()),
      p(),
      x(),
      U(),
      k(),
      L(),
      Ee(),
      m(),
      Ce(),
      be(),
      S(),
      ve(),
      Te(),
      xe(),
      ke(),
      _(),
      re(),
      R(),
      l(),
      i(),
      r(),
      s(),
      se(),
      A(),
      J(),
      (Z = j()),
      ($e = `https://help.openai.com/en/articles/8590148-memory-faq`),
      (et = 80));
  }))();
}
export { tt as n, Ue as t };
//# sourceMappingURL=saved-memories-d71144a70b0f.js.map
