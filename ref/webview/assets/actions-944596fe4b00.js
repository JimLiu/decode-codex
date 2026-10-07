const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./conversation-share-flow-68c848f55f78.js",
      "./app-initial-69cd8dbddec5.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $O as t,
  $Rt as n,
  $un as r,
  APt as i,
  Ac as a,
  BS as o,
  COt as s,
  DO as c,
  Din as l,
  Dk as u,
  Dqt as d,
  EOt as f,
  Ein as p,
  GJt as ee,
  I5t as m,
  IO as h,
  KJt as g,
  KNt as _,
  LE as v,
  MO as y,
  NPt as b,
  Nin as x,
  OOt as S,
  Oin as C,
  Qun as w,
  RE as T,
  Rin as te,
  SO as E,
  Tit as D,
  Tk as O,
  UPt as k,
  VS as ne,
  Y5t as A,
  YPt as j,
  ZO as M,
  ZRt as N,
  _7t as re,
  _Yt as ie,
  bat as P,
  cC as F,
  cO as I,
  cfn as L,
  eln as R,
  f7t as z,
  fk as B,
  gYt as V,
  i7t as H,
  iO as U,
  ikt as W,
  jO as ae,
  kc as oe,
  m7t as se,
  mkt as G,
  n7t as K,
  nzt as q,
  pC as J,
  sfn as Y,
  tO as X,
  vO as ce,
  vYt as le,
  vk as ue,
  wit as de,
  wk as fe,
  xO as pe,
  xat as me,
  y7t as he,
} from "./app-shared-122c56612a72.js";
import {
  Bv as ge,
  DJ as _e,
  FPn as ve,
  LPn as ye,
  Vv as be,
  kJ as xe,
} from "./app-initial-69cd8dbddec5.js";
import { r as Se, t as Ce } from "./analytics-c2d2eed3ffa7.js";
import { i as we, r as Te } from "./cloud-automation-actions-8aae5021e104.js";
import {
  n as Ee,
  t as De,
} from "./automation-delete-confirmation-dialog-5d587f3c39c0.js";
import { n as Oe, r as ke, t as Ae } from "./run-now-7486b379a10d.js";
import { r as je, t as Me } from "./menu-items-84bd0a34de8f.js";
import { n as Ne, t as Pe } from "./automation-submit-tooltip-4d66166fa78a.js";
import {
  a as Fe,
  i as Ie,
  n as Le,
  o as Re,
  r as ze,
  t as Be,
} from "./editor-dialog-5fc91b2377f2.js";
import {
  f as Ve,
  n as He,
  o as Ue,
  p as We,
  s as Ge,
  t as Ke,
} from "./configuration-schedule-d30cfac74968.js";
import { n as qe, t as Je } from "./automation-run-input-372607b35159.js";
import {
  d as Ye,
  f as Xe,
  g as Ze,
  h as Qe,
  l as $e,
  n as et,
} from "./state-bd6292c4e270.js";
function tt(e) {
  let r = (0, rt.c)(72),
    { automation: i, onClose: a } = e,
    o = se(ee),
    l = te(),
    u = ie(),
    f = (0, it.useContext)(m),
    p;
  r[0] === i ? (p = r[1]) : ((p = () => ce(i)), (r[0] = i), (r[1] = p));
  let [g] = (0, it.useState)(p),
    [_, v] = (0, it.useState)(g),
    y;
  r[2] !== i || r[3] !== g
    ? ((y = { automation: i, draft: g }), (r[2] = i), (r[3] = g), (r[4] = y))
    : (y = r[4]);
  let [b, x] = (0, it.useState)(y),
    [C, w] = (0, it.useState)(!1),
    [T, D] = (0, it.useState)(!1),
    k;
  r[5] !== _ || r[6] !== b.draft
    ? ((k = ae(_, b.draft)), (r[5] = _), (r[6] = b.draft), (r[7] = k))
    : (k = r[7]);
  let ne = k,
    A = _.name !== b.draft.name || _.prompt !== b.draft.prompt,
    M;
  r[8] === _ ? (M = r[9]) : ((M = c(_)), (r[8] = _), (r[9] = M));
  let { trimmedName: N, trimmedPrompt: re, canSave: P } = M,
    F = P && ne && _.status !== `DELETED`,
    I;
  r[10] !== i || r[11] !== o
    ? ((I = async () => {
        if (i.kind !== `cron` || i.pluginTemplateId == null) return;
        let e = await o.query
          .getOrFetch(ge, {
            hostId: d,
            pluginTemplateId: i.pluginTemplateId,
            roots: i.cwds,
          })
          .catch(nt);
        return e == null ? void 0 : [e];
      }),
      (r[10] = i),
      (r[11] = o),
      (r[12] = I))
    : (I = r[12]);
  let L = I,
    R;
  r[13] !== L || r[14] !== u || r[15] !== o
    ? ((R = (e) => {
        let { item: r } = e;
        (L().then((e) =>
          t(
            o.get(q),
            {
              action: B.CODEX_AUTOMATION_ACTION_UPDATED,
              source: fe.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
              success: !0,
            },
            r,
            e,
          ),
        ),
          u.setQueryData(s(`list-automations`), (e) =>
            e == null
              ? e
              : { items: e.items.map((e) => (e.id === r.id ? r : e)) },
          ),
          u.invalidateQueries({ queryKey: s(`list-automations`) }),
          n(o, O, {}));
      }),
      (r[13] = L),
      (r[14] = u),
      (r[15] = o),
      (r[16] = R))
    : (R = r[16]);
  let z;
  r[17] !== i || r[18] !== L || r[19] !== l || r[20] !== o
    ? ((z = (e, n) => {
        (L().then((r) =>
          t(
            o.get(q),
            {
              action: B.CODEX_AUTOMATION_ACTION_UPDATED,
              source: fe.CODEX_AUTOMATION_SOURCE_MANUAL_PAGE,
              success: !1,
              failureReason:
                e.message ===
                `Automation does not exist in the app and could not be updated. It may have been deleted manually by the user.`
                  ? ue.CODEX_AUTOMATION_FAILURE_REASON_MISSING_AUTOMATION
                  : ue.CODEX_AUTOMATION_FAILURE_REASON_HOST_ERROR,
            },
            n,
            r,
            i,
          ),
        ),
          o.get(j).danger(
            l.formatMessage({
              id: `inbox.automations.updateError`,
              defaultMessage: `Could not update scheduled task`,
              description: `Toast title when updating a scheduled task fails`,
            }),
            {
              description: e.message,
              errorAnalytics: { toastId: `inbox.automations.updateError` },
            },
          ));
      }),
      (r[17] = i),
      (r[18] = L),
      (r[19] = l),
      (r[20] = o),
      (r[21] = z))
    : (z = r[21]);
  let V;
  r[22] !== R || r[23] !== z
    ? ((V = { onSuccess: R, onError: z }),
      (r[22] = R),
      (r[23] = z),
      (r[24] = V))
    : (V = r[24]);
  let H = S(`automation-update`, V),
    U = H.isPending || C,
    W;
  r[25] !== F ||
  r[26] !== _ ||
  r[27] !== U ||
  r[28] !== a ||
  r[29] !== N ||
  r[30] !== re ||
  r[31] !== H
    ? ((W = () => {
        !U &&
          F &&
          H.mutate(
            E({ draft: _, name: N, prompt: re, status: _.status, rrule: h(_) }),
            { onSuccess: a },
          );
      }),
      (r[25] = F),
      (r[26] = _),
      (r[27] = U),
      (r[28] = a),
      (r[29] = N),
      (r[30] = re),
      (r[31] = H),
      (r[32] = W))
    : (W = r[32]);
  let oe = W,
    G;
  r[33] === oe
    ? (G = r[34])
    : ((G = (e) => {
        (e.preventDefault(), oe());
      }),
      (r[33] = oe),
      (r[34] = G));
  let K;
  r[35] !== A || r[36] !== a
    ? ((K = () => {
        A ? D(!0) : a();
      }),
      (r[35] = A),
      (r[36] = a),
      (r[37] = K))
    : (K = r[37]);
  let J = H.isPending && !C,
    Y;
  r[38] !== C || r[39] !== U || r[40] !== b.automation || r[41] !== H
    ? ((Y =
        b.automation.status === `DELETED`
          ? void 0
          : (0, Z.jsx)(Fe, {
              isPaused: b.automation.status === `PAUSED`,
              isPending: C,
              disabled: U,
              onClick: () => {
                U ||
                  (w(!0),
                  H.mutate(
                    pe(
                      b.automation,
                      b.automation.status === `PAUSED` ? `ACTIVE` : `PAUSED`,
                    ),
                    {
                      onSuccess: (e) => {
                        let { item: t } = e;
                        (x((e) => ({
                          automation: t,
                          draft: { ...e.draft, status: t.status },
                        })),
                          v((e) => ({ ...e, status: t.status })));
                      },
                      onSettled: () => w(!1),
                    },
                  ));
              },
            })),
      (r[38] = C),
      (r[39] = U),
      (r[40] = b.automation),
      (r[41] = H),
      (r[42] = Y))
    : (Y = r[42]);
  let X;
  r[43] !== _ || r[44] !== P
    ? ((X = P ? void 0 : (0, Z.jsx)(Pe, { draft: _ })),
      (r[43] = _),
      (r[44] = P),
      (r[45] = X))
    : (X = r[45]);
  let le, de;
  r[46] === _
    ? ((le = r[47]), (de = r[48]))
    : ((le = (0, Z.jsx)(Ke, {
        personal: !0,
        draft: _,
        onChange: v,
        executionLocation: `local`,
      })),
      (de = (0, Z.jsx)(Ve, {
        draft: _,
        setDraft: v,
        executionLocation: `local`,
      })),
      (r[46] = _),
      (r[47] = le),
      (r[48] = de));
  let me;
  r[49] !== F ||
  r[50] !== _ ||
  r[51] !== C ||
  r[52] !== G ||
  r[53] !== K ||
  r[54] !== J ||
  r[55] !== Y ||
  r[56] !== X ||
  r[57] !== le ||
  r[58] !== de
    ? ((me = (0, Z.jsx)(Ue, {
        executionLocation: `local`,
        draft: _,
        onChange: v,
        onSubmit: G,
        onClose: K,
        canSave: F,
        isSaving: J,
        isChangingStatus: C,
        statusAction: Y,
        submitTooltip: X,
        schedule: le,
        advanced: de,
      })),
      (r[49] = F),
      (r[50] = _),
      (r[51] = C),
      (r[52] = G),
      (r[53] = K),
      (r[54] = J),
      (r[55] = Y),
      (r[56] = X),
      (r[57] = le),
      (r[58] = de),
      (r[59] = me))
    : (me = r[59]);
  let he;
  r[60] !== f || r[61] !== A || r[62] !== U
    ? ((he =
        f == null
          ? null
          : (0, Z.jsx)(ze, { isPending: U, shouldBlock: () => A || U })),
      (r[60] = f),
      (r[61] = A),
      (r[62] = U),
      (r[63] = he))
    : (he = r[63]);
  let _e;
  r[64] !== U || r[65] !== a || r[66] !== T
    ? ((_e = T
        ? (0, Z.jsx)(Be, {
            isPending: U,
            onKeepEditing: () => D(!1),
            onDiscard: a,
          })
        : null),
      (r[64] = U),
      (r[65] = a),
      (r[66] = T),
      (r[67] = _e))
    : (_e = r[67]);
  let ve;
  return (
    r[68] !== me || r[69] !== he || r[70] !== _e
      ? ((ve = (0, Z.jsxs)(Z.Fragment, { children: [me, he, _e] })),
        (r[68] = me),
        (r[69] = he),
        (r[70] = _e),
        (r[71] = ve))
      : (ve = r[71]),
    ve
  );
}
function nt() {
  return null;
}
var rt, it, Z;
function at() {
  return (at = e(() => {
    ((rt = Y()),
      u(),
      V(),
      z(),
      le(),
      (it = L()),
      C(),
      A(),
      be(),
      M(),
      y(),
      Ne(),
      Ie(),
      k(),
      N(),
      g(),
      _(),
      f(),
      We(),
      Ge(),
      He(),
      Re(),
      (Z = R()));
  }))();
}
var ot, st;
function ct() {
  return (ct = e(() => {
    ((ot = `_actions_pdigv_1`), (st = { actions: ot }));
  }))();
}
function lt(e) {
  let t = (0, gt.c)(48),
    { item: n, onMenuOpenChange: r } = e,
    a = se(ee),
    o = te(),
    s = H(),
    c = K().key,
    [l, u] = (0, Q.useState)(null);
  l != null && l !== c && u(null);
  let d;
  t[0] === n.automation
    ? (d = t[1])
    : ((d = X(n.automation).canManage && U(n.automation) !== `completed`),
      (t[0] = n.automation),
      (t[1] = d));
  let f = d,
    p = re(Oe, n.automation.id),
    m;
  t[2] === n.automation
    ? (m = t[3])
    : ((m = X(n.automation).canManage && n.automation.executor !== `local`),
      (t[2] = n.automation),
      (t[3] = m));
  let h = m,
    g;
  t[4] !== h || t[5] !== n || t[6] !== s || t[7] !== p
    ? ((g = h ? () => p.mutateAsync({ item: n, navigate: s }) : void 0),
      (t[4] = h),
      (t[5] = n),
      (t[6] = s),
      (t[7] = p),
      (t[8] = g))
    : (g = t[8]);
  let _;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, $.jsx)(v, { asset: oe })), (t[9] = _))
    : (_ = t[9]);
  let y;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = { surface: `opaque`, size: `action`, contentWidth: `sm` }),
      (t[10] = y))
    : (y = t[10]);
  let b;
  t[11] !== o || t[12] !== a
    ? ((b = () => a.get(j).success(o.formatMessage(vt))),
      (t[11] = o),
      (t[12] = a),
      (t[13] = b))
    : (b = t[13]);
  let x;
  t[14] !== o || t[15] !== n.automation.id || t[16] !== a
    ? ((x = () => {
        (a.get(j).success(o.formatMessage(_t)),
          mt(a, n.automation.id, `cloud`));
      }),
      (t[14] = o),
      (t[15] = n.automation.id),
      (t[16] = a),
      (t[17] = x))
    : (x = t[17]);
  let S;
  t[18] !== n.automation.id || t[19] !== s || t[20] !== a
    ? ((S = () => Xe(a.get(i), s, n.automation.id, `cloud`)),
      (t[18] = n.automation.id),
      (t[19] = s),
      (t[20] = a),
      (t[21] = S))
    : (S = t[21]);
  let C;
  t[22] !== f || t[23] !== c
    ? ((C = f ? () => u(c) : void 0), (t[22] = f), (t[23] = c), (t[24] = C))
    : (C = t[24]);
  let w;
  t[25] !== n.automation.id || t[26] !== C
    ? ((w = (0, $.jsx)(ft, {
        automationId: n.automation.id,
        source: `cloud`,
        onEdit: C,
        showShare: !1,
      })),
      (t[25] = n.automation.id),
      (t[26] = C),
      (t[27] = w))
    : (w = t[27]);
  let T;
  t[28] !== n || t[29] !== a
    ? ((T =
        n.teamId == null
          ? (0, $.jsx)(ft, {
              automationId: n.automation.id,
              source: `cloud`,
              onShare:
                n.automation.conversation_id == null
                  ? void 0
                  : () => {
                      ut(a, n);
                    },
            })
          : null),
      (t[28] = n),
      (t[29] = a),
      (t[30] = T))
    : (T = t[30]);
  let E;
  t[31] !== n ||
  t[32] !== r ||
  t[33] !== p.isPending ||
  t[34] !== w ||
  t[35] !== T ||
  t[36] !== g ||
  t[37] !== b ||
  t[38] !== x ||
  t[39] !== S
    ? ((E = (0, $.jsx)(ht, {
        children: (0, $.jsx)(Me, {
          item: n,
          isRunNowPending: p.isPending,
          onRunNow: void 0,
          onRunNowAsync: g,
          runNowIcon: _,
          onMenuOpenChange: r,
          statusFirst: !0,
          menuProps: y,
          onPaused: b,
          onResumed: x,
          onDeleted: S,
          additionalMenuItems: w,
          shareMenuItem: T,
        }),
      })),
      (t[31] = n),
      (t[32] = r),
      (t[33] = p.isPending),
      (t[34] = w),
      (t[35] = T),
      (t[36] = g),
      (t[37] = b),
      (t[38] = x),
      (t[39] = S),
      (t[40] = E))
    : (E = t[40]);
  let D;
  t[41] !== l || t[42] !== n || t[43] !== c
    ? ((D =
        l === c
          ? (0, $.jsx)(pt, {
              task: { source: `cloud`, item: n },
              navigationSource: `scheduled_page`,
              onClose: () => u(null),
            })
          : null),
      (t[41] = l),
      (t[42] = n),
      (t[43] = c),
      (t[44] = D))
    : (D = t[44]);
  let O;
  return (
    t[45] !== E || t[46] !== D
      ? ((O = (0, $.jsxs)($.Fragment, { children: [E, D] })),
        (t[45] = E),
        (t[46] = D),
        (t[47] = O))
      : (O = t[47]),
    O
  );
}
async function ut(e, t) {
  let n = t.automation.conversation_id;
  if (n == null) return;
  let { shareChatGptProjectConversation: r } = await w(
    async () => {
      let { shareChatGptProjectConversation: e } = await import(
        `./conversation-share-flow-68c848f55f78.js`
      );
      return { shareChatGptProjectConversation: e };
    },
    __vite__mapDeps([0, 1, 2, 3, 4, 5]),
    import.meta.url,
  );
  try {
    if ((await r(e, n, t.automation.title, null)) !== `unavailable`) return;
  } catch {}
  await o(ve(t.automation.id, `cloud`));
}
function dt(e) {
  let t = (0, gt.c)(81),
    { automation: n, onMenuOpenChange: r } = e,
    a = se(ee),
    o = te(),
    c = ie(),
    l = H(),
    u = K().key,
    [d, f] = (0, Q.useState)(null);
  d != null && d !== u && f(null);
  let [p, m] = (0, Q.useState)(!1),
    h;
  t[0] !== o || t[1] !== a
    ? ((h = (e, t) => {
        a.get(j).danger(o.formatMessage(yt[e]), {
          description: t,
          errorAnalytics: { toastId: yt[e].id },
        });
      }),
      (t[0] = o),
      (t[1] = a),
      (t[2] = h))
    : (h = t[2]);
  let g = h,
    _;
  t[3] !== o || t[4] !== r || t[5] !== c || t[6] !== a
    ? ((_ = (e) => {
        let { item: t } = e;
        (c.setQueryData(s(`list-automations`), (e) =>
          e == null
            ? e
            : { items: e.items.map((e) => (e.id === t.id ? t : e)) },
        ),
          c.invalidateQueries({ queryKey: s(`list-automations`) }),
          r(!1),
          t.status === `PAUSED` && a.get(j).success(o.formatMessage(vt)),
          t.status === `ACTIVE` &&
            (a.get(j).success(o.formatMessage(_t)), mt(a, t.id, `local`)));
      }),
      (t[3] = o),
      (t[4] = r),
      (t[5] = c),
      (t[6] = a),
      (t[7] = _))
    : (_ = t[7]);
  let y;
  t[8] === g
    ? (y = t[9])
    : ((y = (e) => g(`update`, e.message)), (t[8] = g), (t[9] = y));
  let b;
  t[10] !== _ || t[11] !== y
    ? ((b = { onSuccess: _, onError: y }),
      (t[10] = _),
      (t[11] = y),
      (t[12] = b))
    : (b = t[12]);
  let x = S(`automation-update`, b),
    C = re(ke, n.id),
    w;
  t[13] !== n.id || t[14] !== l || t[15] !== c || t[16] !== a || t[17] !== g
    ? ((w = (e) => {
        let { success: t } = e;
        if (!t) {
          g(`delete`);
          return;
        }
        (m(!1),
          Xe(a.get(i), l, n.id, `local`),
          c.setQueryData(s(`list-automations`), (e) =>
            e == null
              ? e
              : {
                  items: e.items.filter((e) => {
                    let { id: t } = e;
                    return t !== n.id;
                  }),
                },
          ),
          c.invalidateQueries({ queryKey: s(`list-automations`) }));
      }),
      (t[13] = n.id),
      (t[14] = l),
      (t[15] = c),
      (t[16] = a),
      (t[17] = g),
      (t[18] = w))
    : (w = t[18]);
  let T;
  t[19] === g
    ? (T = t[20])
    : ((T = (e) => g(`delete`, e.message)), (t[19] = g), (t[20] = T));
  let E;
  t[21] !== w || t[22] !== T
    ? ((E = { onSuccess: w, onError: T }),
      (t[21] = w),
      (t[22] = T),
      (t[23] = E))
    : (E = t[23]);
  let D = S(`automation-delete`, E),
    O = x.isPending || C.isPending || D.isPending,
    k;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = { surface: `opaque`, size: `action`, contentWidth: `sm` }),
      (t[24] = k))
    : (k = t[24]);
  let ne = n.status === `PAUSED`,
    A;
  t[25] !== n || t[26] !== x
    ? ((A = () => x.mutate(pe(n, `PAUSED`))),
      (t[25] = n),
      (t[26] = x),
      (t[27] = A))
    : (A = t[27]);
  let M;
  t[28] !== O || t[29] !== A
    ? ((M = { disabled: O, onSelect: A }),
      (t[28] = O),
      (t[29] = A),
      (t[30] = M))
    : (M = t[30]);
  let N;
  t[31] !== n || t[32] !== x
    ? ((N = () => x.mutate(pe(n, `ACTIVE`))),
      (t[31] = n),
      (t[32] = x),
      (t[33] = N))
    : (N = t[33]);
  let P;
  t[34] !== O || t[35] !== N
    ? ((P = { disabled: O, onSelect: N }),
      (t[34] = O),
      (t[35] = N),
      (t[36] = P))
    : (P = t[36]);
  let F;
  t[37] !== n || t[38] !== C || t[39] !== a
    ? ((F = async () => {
        let e = Je(a, n);
        e != null && (await C.mutateAsync(e));
      }),
      (t[37] = n),
      (t[38] = C),
      (t[39] = a),
      (t[40] = F))
    : (F = t[40]);
  let I;
  t[41] !== O || t[42] !== C.isPending || t[43] !== F
    ? ((I = { disabled: O, isPending: C.isPending, onSelectAsync: F }),
      (t[41] = O),
      (t[42] = C.isPending),
      (t[43] = F),
      (t[44] = I))
    : (I = t[44]);
  let L;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = (0, $.jsx)(v, { asset: oe })), (t[45] = L))
    : (L = t[45]);
  let R;
  t[46] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = () => m(!0)), (t[46] = R))
    : (R = t[46]);
  let z;
  t[47] === O
    ? (z = t[48])
    : ((z = { disabled: O, onSelect: R }), (t[47] = O), (t[48] = z));
  let B;
  t[49] === u ? (B = t[50]) : ((B = () => f(u)), (t[49] = u), (t[50] = B));
  let V;
  t[51] !== n.id || t[52] !== O || t[53] !== B
    ? ((V = (0, $.jsx)(ft, {
        automationId: n.id,
        source: `local`,
        onEdit: B,
        disabled: O,
      })),
      (t[51] = n.id),
      (t[52] = O),
      (t[53] = B),
      (t[54] = V))
    : (V = t[54]);
  let U;
  t[55] !== r ||
  t[56] !== M ||
  t[57] !== P ||
  t[58] !== I ||
  t[59] !== z ||
  t[60] !== V ||
  t[61] !== ne ||
  t[62] !== x.isPending
    ? ((U = (0, $.jsx)(ht, {
        children: (0, $.jsx)(Te, {
          statusFirst: !0,
          menuProps: k,
          pauseResumeInMenu: !0,
          isPaused: ne,
          isStatusPending: x.isPending,
          onMenuOpenChange: r,
          pauseAction: M,
          resumeAction: P,
          runNowAction: I,
          runNowIcon: L,
          deleteAction: z,
          additionalMenuItems: V,
        }),
      })),
      (t[55] = r),
      (t[56] = M),
      (t[57] = P),
      (t[58] = I),
      (t[59] = z),
      (t[60] = V),
      (t[61] = ne),
      (t[62] = x.isPending),
      (t[63] = U))
    : (U = t[63]);
  let W;
  t[64] !== n || t[65] !== d || t[66] !== u
    ? ((W =
        d === u
          ? (0, $.jsx)(pt, {
              task: { source: `local`, automation: n },
              onClose: () => f(null),
            })
          : null),
      (t[64] = n),
      (t[65] = d),
      (t[66] = u),
      (t[67] = W))
    : (W = t[67]);
  let ae;
  t[68] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => m(!1)), (t[68] = ae))
    : (ae = t[68]);
  let G;
  t[69] !== n.id || t[70] !== D
    ? ((G = () => {
        D.isPending || D.mutate({ id: n.id });
      }),
      (t[69] = n.id),
      (t[70] = D),
      (t[71] = G))
    : (G = t[71]);
  let q;
  t[72] !== n.name || t[73] !== D.isPending || t[74] !== p || t[75] !== G
    ? ((q = (0, $.jsx)(De, {
        open: p,
        isPending: D.isPending,
        name: n.name,
        onCancel: ae,
        onConfirm: G,
      })),
      (t[72] = n.name),
      (t[73] = D.isPending),
      (t[74] = p),
      (t[75] = G),
      (t[76] = q))
    : (q = t[76]);
  let J;
  return (
    t[77] !== U || t[78] !== W || t[79] !== q
      ? ((J = (0, $.jsxs)($.Fragment, { children: [U, W, q] })),
        (t[77] = U),
        (t[78] = W),
        (t[79] = q),
        (t[80] = J))
      : (J = t[80]),
    J
  );
}
function ft(e) {
  let t = (0, gt.c)(13),
    {
      automationId: n,
      source: r,
      onEdit: i,
      onShare: a,
      showShare: s,
      disabled: c,
    } = e,
    l = s === void 0 || s,
    u = c !== void 0 && c,
    d = se(ee),
    f = te(),
    p;
  t[0] !== u || t[1] !== i
    ? ((p =
        i == null
          ? null
          : (0, $.jsx)(F.Item, {
              disabled: u,
              leftIconAsset: D,
              onSelect: i,
              children: (0, $.jsx)(x, {
                id: `settings.automations.edit`,
                defaultMessage: `Edit`,
                description: `Menu item for editing a scheduled task`,
              }),
            })),
      (t[0] = u),
      (t[1] = i),
      (t[2] = p))
    : (p = t[2]);
  let m;
  t[3] !== n ||
  t[4] !== f ||
  t[5] !== a ||
  t[6] !== d ||
  t[7] !== l ||
  t[8] !== r
    ? ((m = l
        ? (0, $.jsx)(F.Item, {
            leftIconAsset: me,
            onSelect: () => {
              if (a != null) {
                a();
                return;
              }
              o(ve(n, r)).then((e) => {
                e &&
                  d.get(j).success(
                    f.formatMessage({
                      id: `scheduled.sidebar.linkCopied`,
                      defaultMessage: `Link copied`,
                      description: `Confirmation after copying a link to a scheduled task`,
                    }),
                  );
              });
            },
            children: (0, $.jsx)(x, {
              id: `scheduled.sidebar.share`,
              defaultMessage: `Share`,
              description: `Menu item that copies a link to this scheduled task`,
            }),
          })
        : null),
      (t[3] = n),
      (t[4] = f),
      (t[5] = a),
      (t[6] = d),
      (t[7] = l),
      (t[8] = r),
      (t[9] = m))
    : (m = t[9]);
  let h;
  return (
    t[10] !== p || t[11] !== m
      ? ((h = (0, $.jsxs)($.Fragment, { children: [p, m] })),
        (t[10] = p),
        (t[11] = m),
        (t[12] = h))
      : (h = t[12]),
    h
  );
}
function pt(e) {
  let t = (0, gt.c)(34),
    {
      task: n,
      onClose: r,
      navigationSource: i,
      waitForInitialData: a,
      onOpen: o,
    } = e,
    s = a !== void 0 && a,
    c = se(ee),
    l = n.source === `cloud` ? n.item.automation.id : null,
    u;
  t[0] !== i || t[1] !== c || t[2] !== l
    ? ((u = () => {
        l != null && Se(c, { taskId: l, destination: `editor`, source: i });
      }),
      (t[0] = i),
      (t[1] = c),
      (t[2] = l),
      (t[3] = u))
    : (u = t[3]);
  let d = (0, Q.useEffectEvent)(u),
    f = (0, Q.useRef)(null),
    p;
  t[4] !== d || t[5] !== l || t[6] !== s
    ? ((p = () => {
        !s && l !== f.current && ((f.current = l), d());
      }),
      (t[4] = d),
      (t[5] = l),
      (t[6] = s),
      (t[7] = p))
    : (p = t[7]);
  let m;
  (t[8] !== l || t[9] !== s
    ? ((m = [l, s]), (t[8] = l), (t[9] = s), (t[10] = m))
    : (m = t[10]),
    (0, Q.useEffect)(p, m));
  let h = he(W),
    g = K(),
    _;
  t[11] !== h || t[12] !== g.key
    ? ((_ = { accountId: h, locationKey: g.key }),
      (t[11] = h),
      (t[12] = g.key),
      (t[13] = _))
    : (_ = t[13]);
  let [v] = (0, Q.useState)(_),
    y = (0, Q.useEffectEvent)(r),
    b;
  t[14] !== h ||
  t[15] !== y ||
  t[16] !== g.key ||
  t[17] !== v.accountId ||
  t[18] !== v.locationKey
    ? ((b = () => {
        (h !== v.accountId || g.key !== v.locationKey) && y();
      }),
      (t[14] = h),
      (t[15] = y),
      (t[16] = g.key),
      (t[17] = v.accountId),
      (t[18] = v.locationKey),
      (t[19] = b))
    : (b = t[19]);
  let x;
  (t[20] !== h || t[21] !== g.key || t[22] !== v
    ? ((x = [h, g.key, v]),
      (t[20] = h),
      (t[21] = g.key),
      (t[22] = v),
      (t[23] = x))
    : (x = t[23]),
    (0, Q.useEffect)(b, x));
  let S;
  return (
    t[24] !== i ||
    t[25] !== r ||
    t[26] !== o ||
    t[27] !== c ||
    t[28] !== n.automation ||
    t[29] !== n.item ||
    t[30] !== n.source ||
    t[31] !== l ||
    t[32] !== s
      ? ((S =
          n.source === `cloud`
            ? (0, $.jsx)(
                Le,
                {
                  item: n.item,
                  waitForInitialData: s,
                  onOpen: () => {
                    (s &&
                      l !== f.current &&
                      ((f.current = l),
                      l != null &&
                        Se(c, { taskId: l, destination: `editor`, source: i })),
                      o?.());
                  },
                  onClose: r,
                },
                n.item.automation.id,
              )
            : (0, $.jsx)(
                tt,
                { automation: n.automation, onClose: r },
                n.automation.id,
              )),
        (t[24] = i),
        (t[25] = r),
        (t[26] = o),
        (t[27] = c),
        (t[28] = n.automation),
        (t[29] = n.item),
        (t[30] = n.source),
        (t[31] = l),
        (t[32] = s),
        (t[33] = S))
      : (S = t[33]),
    S
  );
}
function mt(e, t, n) {
  if (Ze(e.get(i), t, n)) {
    let t = e.get(W),
      n = e.get($e, t);
    Ye(n).includes(`active`) ||
      e.set($e, t, Array.isArray(n) ? [...n, `active`] : `active`);
  }
}
function ht(e) {
  let t = (0, gt.c)(2),
    { children: n } = e,
    r;
  return (
    t[0] === n
      ? (r = t[1])
      : ((r = (0, $.jsx)(`div`, {
          className: `${st.actions} ${_e} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 group-has-[:focus-visible]:opacity-100 has-[[data-state=open]]:opacity-100`,
          children: n,
        })),
        (t[0] = n),
        (t[1] = r)),
    r
  );
}
var gt, Q, $, _t, vt, yt;
function bt() {
  return (bt = e(() => {
    ((gt = Y()),
      a(),
      P(),
      de(),
      V(),
      z(),
      (Q = L()),
      C(),
      A(),
      G(),
      we(),
      Ee(),
      ye(),
      qe(),
      y(),
      I(),
      Ce(),
      Ie(),
      at(),
      je(),
      Ae(),
      J(),
      T(),
      k(),
      xe(),
      b(),
      g(),
      Qe(),
      et(),
      ne(),
      f(),
      ct(),
      ($ = R()),
      r(),
      (_t = p({
        id: `scheduled.sidebar.resumeSuccess`,
        defaultMessage: `Successfully resumed automation`,
        description: `Success toast after a Scheduled sidebar automation resume completes`,
      })),
      (vt = p({
        id: `scheduled.sidebar.pauseSuccess`,
        defaultMessage: `Successfully paused automation`,
        description: `Success toast after a Scheduled sidebar automation pause completes`,
      })),
      (yt = l({
        update: {
          id: `inbox.automations.updateError`,
          defaultMessage: `Could not update scheduled task`,
          description: `Toast title when updating a scheduled task fails`,
        },
        delete: {
          id: `inbox.automations.deleteError`,
          defaultMessage: `Could not delete scheduled task`,
          description: `Toast title when deleting a scheduled task fails`,
        },
      })));
  }))();
}
export { bt as i, dt as n, pt as r, lt as t };
//# sourceMappingURL=actions-944596fe4b00.js.map
