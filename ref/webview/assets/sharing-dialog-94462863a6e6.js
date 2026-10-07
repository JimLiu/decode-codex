import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Jt as n,
  $Rt as r,
  A5 as i,
  Bvt as a,
  Din as o,
  GJt as s,
  Gjt as c,
  Gvt as l,
  KJt as u,
  KS as d,
  N3 as f,
  Nin as p,
  Oin as m,
  QJt as h,
  R5t as g,
  Rin as _,
  UPt as v,
  Wjt as ee,
  Y5t as y,
  YPt as te,
  YS as b,
  ZJt as x,
  ZRt as ne,
  Zk as re,
  _7t as ie,
  cdn as ae,
  cfn as S,
  dYt as oe,
  dkt as se,
  eln as C,
  f7t as w,
  g7t as ce,
  jjt as le,
  kAt as ue,
  kjt as de,
  lA as fe,
  lW as pe,
  ldn as T,
  lkt as me,
  m7t as he,
  mkt as E,
  pz as ge,
  qk as D,
  rz as _e,
  sA as O,
  sfn as k,
  tYt as ve,
  uYt as ye,
  vtt as be,
  y7t as A,
} from "./app-shared-122c56612a72.js";
import {
  $L as xe,
  $R as Se,
  AAn as Ce,
  B0t as we,
  D5t as Te,
  FR as j,
  GV as Ee,
  HV as De,
  IR as Oe,
  J$t as ke,
  JV as Ae,
  Jen as je,
  KV as Me,
  LR as Ne,
  PR as Pe,
  Q5t as Fe,
  QL as Ie,
  QR as Le,
  RR as Re,
  UV as M,
  V0t as ze,
  VV as Be,
  WV as N,
  Yen as Ve,
  _st as He,
  a2t as P,
  az as F,
  bnn as Ue,
  dst as I,
  ien as We,
  itn as L,
  iz as Ge,
  jAn as Ke,
  mst as qe,
  nZt as Je,
  nz as Ye,
  o2t as Xe,
  q$t as Ze,
  qV as Qe,
  qen as $e,
  ren as et,
  rtn as tt,
  rz as nt,
  s7t as rt,
  tZt as it,
  unn as at,
  vnn as ot,
  wnn as st,
  ynn as R,
  z5t as ct,
} from "./app-initial-69cd8dbddec5.js";
import { n as lt, t as ut } from "./access-list-6a543ca3a14f.js";
import { n as dt, t as ft } from "./group-avatar-670c39d0fc63.js";
import { t as pt } from "./modal-footer-c48180e4f58a.js";
import { t as mt } from "./modal-permission-dropdown-954b1f549c6b.js";
import { c as ht, s as gt } from "./recipient-picker-3a3675addd8b.js";
import {
  i as _t,
  o as vt,
  r as z,
  t as yt,
} from "./access-dropdown-7fd5248706cb.js";
import {
  n as bt,
  r as xt,
  t as B,
} from "./permission-dropdown-818e6d64545b.js";
import { c as St, f as V, t as Ct } from "./model-a47df9af7c52.js";
import {
  i as wt,
  n as H,
  r as Tt,
  t as Et,
} from "./request-share-dialog-215b967deed7.js";
import { a as U, i as W, t as Dt } from "./state-27db385514c4.js";
import { n as Ot, t as kt } from "./avatar-cb103a85d768.js";
function At(e) {
  let t = (0, G.c)(16),
    { pageId: n, inheritedAccess: r } = e,
    { space: i } = ie(ct, n),
    a;
  t[0] === i
    ? (a = t[1])
    : ((a = i?.backing_type === `drive` && i.name.trim() !== `` ? i : null),
      (t[0] = i),
      (t[1] = a));
  let o = a,
    s = r?.complete ? r.sources : void 0,
    c;
  t[2] !== s || t[3] !== o?.id
    ? ((c = s?.filter(
        (e) => e.source?.kind === `space` && e.source.id === o?.id,
      )),
      (t[2] = s),
      (t[3] = o?.id),
      (t[4] = c))
    : (c = t[4]);
  let l = c,
    u;
  t[5] !== o || t[6] !== l
    ? ((u =
        o != null &&
        (0, K.jsx)(Mt, { space: o, grants: l?.length ? l : void 0 })),
      (t[5] = o),
      (t[6] = l),
      (t[7] = u))
    : (u = t[7]);
  let d;
  if (t[8] !== s || t[9] !== o?.id) {
    let e;
    (t[11] === s
      ? (e = t[12])
      : ((e = (e) =>
          (0, K.jsx)(
            jt,
            {
              spaceId: e.id,
              grants: s?.filter(
                (t) => t.source?.kind === `space` && t.source.id === e.id,
              ),
            },
            e.id,
          )),
        (t[11] = s),
        (t[12] = e)),
      (d = (0, Nt.default)(
        s?.flatMap((e) =>
          e.source?.kind === `space` && e.source.id !== o?.id ? [e.source] : [],
        ),
        `id`,
      ).map(e)),
      (t[8] = s),
      (t[9] = o?.id),
      (t[10] = d));
  } else d = t[10];
  let f;
  return (
    t[13] !== u || t[14] !== d
      ? ((f = (0, K.jsxs)(K.Fragment, { children: [u, d] })),
        (t[13] = u),
        (t[14] = d),
        (t[15] = f))
      : (f = t[15]),
    f
  );
}
function jt(e) {
  let t = (0, G.c)(9),
    { spaceId: n, grants: r } = e,
    i;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((i = { enabled: !1 }), (t[0] = i))
    : (i = t[0]);
  let { data: a, error: o } = ie(Fe, n, i),
    s;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = { enabled: !1 }), (t[1] = s))
    : (s = t[1]);
  let { data: c } = A(rt, s);
  if (o instanceof de && [403, 404, 410].includes(o.status)) return null;
  let l;
  t[2] !== a || t[3] !== n || t[4] !== c?.items
    ? ((l = a ?? c?.items.find((e) => e.id === n)),
      (t[2] = a),
      (t[3] = n),
      (t[4] = c?.items),
      (t[5] = l))
    : (l = t[5]);
  let u = l;
  if (u == null) return null;
  let d;
  return (
    t[6] !== r || t[7] !== u
      ? ((d = (0, K.jsx)(Mt, { space: u, grants: r })),
        (t[6] = r),
        (t[7] = u),
        (t[8] = d))
      : (d = t[8]),
    d
  );
}
function Mt(e) {
  let t = (0, G.c)(14),
    { space: n, grants: r } = e,
    i = r?.[0]?.role,
    a;
  t[0] === n.id
    ? (a = t[1])
    : ((a = (0, K.jsx)(Ze, { spaceId: n.id, variant: `avatar` })),
      (t[0] = n.id),
      (t[1] = a));
  let o;
  t[2] === n.name
    ? (o = t[3])
    : ((o = (0, K.jsx)(p, {
        id: `codex.pages.sharing.spacePeople`,
        defaultMessage: `People in {spaceName}`,
        description: `Uneditable access row for members of a Space whose permissions apply to this Page`,
        values: { spaceName: n.name },
      })),
      (t[2] = n.name),
      (t[3] = o));
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s =
        r != null &&
        (0, K.jsx)(p, {
          id: `codex.pages.sharing.inheritedSpaceAccess`,
          defaultMessage: `Access inherited from this space`,
          description: `Secondary text explaining why Space members can access a Page; the server does not provide a member count. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
        })),
      (t[4] = r),
      (t[5] = s));
  let c;
  t[6] !== r || t[7] !== i
    ? ((c = (0, K.jsx)(`span`, {
        className: `pe-4 text-sm text-codex-description`,
        children:
          i != null && r?.every((e) => e.role === i)
            ? (0, K.jsx)(bt, { permission: i })
            : (0, K.jsx)(p, {
                id: `codex.space.page.shareDialog.spaceAccess`,
                defaultMessage: `Has access`,
                description: `Permission label for the uneditable Space-wide access row in a Page sharing dialog`,
              }),
      })),
      (t[6] = r),
      (t[7] = i),
      (t[8] = c))
    : (c = t[8]);
  let l;
  return (
    t[9] !== a || t[10] !== o || t[11] !== s || t[12] !== c
      ? ((l = (0, K.jsx)(Ye, {
          avatar: a,
          label: o,
          secondaryLabel: s,
          trailingContent: c,
        })),
        (t[9] = a),
        (t[10] = o),
        (t[11] = s),
        (t[12] = c),
        (t[13] = l))
      : (l = t[13]),
    l
  );
}
var G, Nt, K;
function Pt() {
  return (Pt = e(() => {
    ((G = k()),
      (Nt = t(ue(), 1)),
      w(),
      m(),
      nt(),
      xt(),
      le(),
      ke(),
      Te(),
      (K = C()));
  }))();
}
function Ft(e, t, n) {
  let i = e.get(je),
    a = i == null ? null : Ve(e, i, void 0, e.get(se).accountUserId ?? null),
    o = !1;
  return (
    a?.signal.addEventListener(`abort`, () => a.stop(), { once: !0 }),
    (i) => {
      if (!o && ((o = !0), a?.stop(), !(a == null || a.signal.aborted)))
        try {
          r(e, ot, {
            target:
              t.type === `page`
                ? at.CODEX_SPACES_CREATION_TARGET_PAGE
                : at.CODEX_SPACES_CREATION_TARGET_SPACE,
            operation: {
              permission_mutation: R.CODEX_SPACES_SHARING_OPERATION_PERMISSIONS,
              link_policy_mutation:
                R.CODEX_SPACES_SHARING_OPERATION_LINK_POLICY,
              mixed_mutation: R.CODEX_SPACES_SHARING_OPERATION_MIXED,
            }[n],
            outcome: {
              confirmed: Ue.CODEX_SPACES_SHARING_OUTCOME_CONFIRMED,
              unknown: Ue.CODEX_SPACES_SHARING_OUTCOME_UNKNOWN,
              partially_confirmed:
                Ue.CODEX_SPACES_SHARING_OUTCOME_PARTIALLY_CONFIRMED,
              cancelled: Ue.CODEX_SPACES_SHARING_OUTCOME_CANCELLED,
            }[i],
            ...(t.type === `page` ? L(e, t.id) : { spaceId: t.id }),
          });
        } catch {}
    }
  );
}
function It() {
  return (It = e(() => {
    (st(), E(), ne(), $e(), tt());
  }))();
}
function Lt(e, t) {
  let n = crypto.randomUUID(),
    r = re({ attributes: qt(t, n), name: `pages.sharing.attempt` }),
    i = r?.trace ?? void 0,
    a = { current_access: 0, confirmation: 0 },
    o = 0,
    s = !1,
    c = !1,
    l = () => {
      s &&
        o === 0 &&
        !c &&
        ((c = !0),
        r?.finish(void 0, { outcome: `expected`, reason: `dialog_closed` }));
    };
  return {
    dispose: () => {
      ((s = !0), l());
    },
    nextRetryOrdinal: (e) => {
      let t = Ut(a[e]);
      return ((a[e] += 1), t);
    },
    startPhase: ({
      operation: r,
      phase: a,
      retryOrdinal: s,
      searchMode: c,
    }) => {
      let u = performance.now(),
        d = { ...t, operation: r, phase: a, retry_ordinal: s, search_mode: c },
        f = {
          backingType: t.backing_type,
          operation: r,
          phase: a,
          retryOrdinal: s,
          searchMode: c,
          targetType: t.target_type,
        };
      e.count(`codex_pages`, `sharing_phase_started`, d);
      let p = Kt(i, t, n, r, a, s, c),
        m = p?.trace ?? zt(i),
        h = !1,
        g;
      ((o += 1), Bt(`started`, f, n, m));
      let _ = (t, r, i, a) => {
          if (h) return;
          ((h = !0), --o);
          let s = Math.max(0, performance.now() - u),
            c = {
              ...d,
              ambiguous_commit: i ? `true` : `false`,
              outcome: t,
              reason: r,
              roster_size_bucket: Gt(a),
            };
          (e.count(`codex_pages`, `sharing_phase_result`, c),
            e.hist(`codex_pages`, `sharing_phase_latency_ms`, c, s),
            Bt(
              `finished`,
              {
                ...f,
                ambiguousCommit: i,
                outcome: t,
                reason: r,
                rosterSizeBucket: Gt(a),
              },
              n,
              m,
              s,
              g,
            ),
            p?.finish(void 0, { outcome: Wt(t), reason: r }),
            l());
        },
        v = q(m);
      return {
        requestOptions:
          v == null
            ? {}
            : {
                additionalHeaders: v,
                onResponseHeaders: (e) => {
                  ((g = e.get(`x-request-id`) ?? void 0),
                    g != null && Bt(`request_correlated`, f, n, m, void 0, g));
                },
              },
        complete: (e) => _(`success`, `none`, !1, e),
        fail: (e, t = !1) => _(`failure`, e, t),
        cancel: (e = `dialog_closed`, t = !1) => _(`cancelled`, e, t),
      };
    },
  };
}
function Rt(e, t, n, r, i = []) {
  let a = performance.now(),
    o = [...new Set(i)].map((n) =>
      et(e, {
        action: n,
        documentType: t.target_type,
        backingType: t.backing_type,
        completionMilestone: `ui_confirmed`,
        startedAtMs: a,
      }),
    ),
    s = !1,
    c = !1,
    l = !1,
    u = !1,
    d,
    f = n?.telemetry.nextRetryOrdinal(`confirmation`),
    p = new Set(),
    m = (e) => {
      if ((e === `mutation` && (u = !0), n == null || f == null)) return null;
      let t = n.telemetry.startPhase({
          operation: n.operation,
          phase: e,
          retryOrdinal: f,
          searchMode: `none`,
        }),
        r = { measurement: t, phase: e };
      return (
        p.add(r),
        {
          requestOptions: t.requestOptions,
          complete: (e) => {
            (p.delete(r), t.complete(e));
          },
          fail: (e, n) => {
            (p.delete(r), (d = e), t.fail(e, n));
          },
          cancel: (e, n) => {
            (p.delete(r), t.cancel(e, n));
          },
        }
      );
    },
    h = m(`durable_completion`),
    g = (n, r) => {
      if (l) return;
      ((l = !0),
        clearTimeout(ee),
        document.removeEventListener(`visibilitychange`, _),
        document.removeEventListener(`freeze`, v),
        window.removeEventListener(`pagehide`, v, !0));
      let i = Math.max(0, performance.now() - a),
        s = { ...t, outcome: n, reason: r };
      (document.visibilityState === `visible`
        ? n !== `excluded` &&
          i >= J &&
          ((s.outcome = `timeout`), (s.reason = `deadline`))
        : ((s.outcome = `excluded`), (s.reason = `backgrounded`)),
        e.count(`codex_pages`, `sharing_change_result`, s));
      for (let e of o)
        s.outcome === `timeout` || s.outcome === `excluded`
          ? e.finish(s.outcome)
          : s.outcome === `failure`
            ? e.finish(`failure`)
            : s.outcome === `partial_failure`
              ? e.finish(`unobserved`)
              : s.outcome === `cancelled` &&
                (r === `superseded`
                  ? e.finish(`superseded`)
                  : r === `no_changes`
                    ? e.finish(`excluded`)
                    : e.finish(`unobserved`));
      s.outcome === `success` &&
        e.hist(`codex_pages`, `sharing_change_latency_ms`, s, i);
    },
    _ = () => {
      document.visibilityState !== `visible` && g(`excluded`, `backgrounded`);
    },
    v = () => g(`excluded`, `suspended`),
    ee = setTimeout(() => g(`timeout`, `deadline`), J);
  return (
    document.addEventListener(`visibilitychange`, _),
    document.addEventListener(`freeze`, v),
    window.addEventListener(`pagehide`, v, !0),
    e.count(`codex_pages`, `sharing_change_started`, t),
    _(),
    {
      markAccepted: () => {
        s = !0;
        for (let e of o) e.milestone(`operation_accepted`);
        h?.cancel(`accepted_only`, !0);
      },
      complete: () => {
        c = !s;
        for (let e of o)
          s ? e.finish(`unobserved`) : e.milestone(`operation_committed`);
        (r?.(`confirmed`), h?.complete(), g(`success`, `none`));
      },
      paintOpportunity: () => {
        if (c) for (let e of o) e.milestone(`ui_confirmed`);
      },
      fail: (e = !1) => {
        r?.(e ? `partially_confirmed` : `unknown`);
        for (let e of p)
          e.phase !== `durable_completion` &&
            (e.measurement.fail(Vt(e.phase), u && e.phase !== `preflight`),
            (d = Vt(e.phase)),
            p.delete(e));
        (h?.fail(d ?? (u ? `request_failed` : `preflight_failed`), u),
          g(e ? `partial_failure` : `failure`, `save_failed`));
      },
      cancel: (e = `dialog_closed`) => {
        if (e === `dialog_closed` || e === `context_changed`)
          for (let e of o) e.dispose();
        else if (e === `superseded`) for (let e of o) e.finish(`superseded`);
        for (let t of p)
          t.phase !== `durable_completion` &&
            (t.measurement.cancel(e, u), p.delete(t));
        ((!u || (e !== `dialog_closed` && e !== `superseded`)) &&
          r?.(`cancelled`),
          (e !== `dialog_closed` || !u) && h?.cancel(e, u),
          g(`cancelled`, e));
      },
      startPhase: m,
    }
  );
}
function zt(e) {
  let t = e?.traceparent.split(`-`)[1];
  if (t != null)
    return { traceparent: `00-${t}-${Ht(8)}-01`, tracestate: e?.tracestate };
}
function Bt(e, t, n, r, i, a) {
  r != null &&
    T.info(`Pages sharing phase`, {
      safe: {
        ...t,
        buildFlavor: `prod`,
        ...(i == null ? {} : { durationMs: i }),
        host: `electron`,
        state: e,
      },
      sensitive: {
        attemptId: n,
        ...(a == null ? {} : { requestId: a }),
        traceId: r.traceparent.split(`-`)[1],
      },
    });
}
function Vt(e) {
  switch (e) {
    case `current_access`:
      return `access_failed`;
    case `recipient_lookup`:
      return `search_failed`;
    case `preflight`:
      return `preflight_failed`;
    case `mutation`:
      return `request_failed`;
    case `durable_completion`:
    case `required_reconciliation`:
      return `reconciliation_failed`;
  }
}
function Ht(e) {
  return [...crypto.getRandomValues(new Uint8Array(e))]
    .map((e) => e.toString(16).padStart(2, `0`))
    .join(``);
}
function Ut(e) {
  return e === 0 ? `initial` : e === 1 ? `retry_1` : `retry_2_plus`;
}
function Wt(e) {
  return e === `success`
    ? `success`
    : e === `cancelled`
      ? `aborted`
      : `failure`;
}
function Gt(e) {
  return e == null
    ? `unknown`
    : e === 0
      ? `empty`
      : e <= 10
        ? `1_10`
        : e <= 100
          ? `11_100`
          : `101_plus`;
}
function Kt(e, t, n, r, i, a, o) {
  return e == null
    ? null
    : re({
        attributes: {
          ...qt(t, n),
          "sharing.operation": r,
          "sharing.phase": i,
          "sharing.retry_ordinal": a,
          "sharing.search_mode": o,
        },
        name: `pages.sharing.${i}`,
        trace: e,
      });
}
function qt(e, t) {
  return {
    "sharing.attempt_id": t,
    "sharing.backing_type": e.backing_type,
    "sharing.target_type": e.target_type,
  };
}
function q(e) {
  if (e != null)
    return {
      traceparent: e.traceparent,
      ...(e.tracestate == null ? {} : { tracestate: e.tracestate }),
    };
}
var J;
function Y() {
  return (Y = e(() => {
    (We(), D(), ae(), (J = 3e4));
  }))();
}
function Jt(e) {
  let t = (0, xn.c)(24),
    {
      target: n,
      pageId: r,
      copyLinkSpaceId: i,
      requestAccess: a,
      onClose: o,
    } = e,
    c = a !== void 0 && a,
    l = he(s),
    u = A(je),
    d = A(me),
    f = A(He),
    p;
  t[0] === l.query
    ? (p = t[1])
    : ((p = l.query.getOptions(qe)), (t[0] = l.query), (t[1] = p));
  let m = p,
    h;
  if (
    (t[2] === m
      ? (h = t[3])
      : ((h = { ...m, staleTime: m.staleTime, refetchOnMount: !0 }),
        (t[2] = m),
        (t[3] = h)),
    oe(h, l.queryClient),
    u == null || d == null)
  )
    return null;
  if (c) {
    let e = `${u}:${d}:${n.type}:${n.id}`,
      a;
    t[4] !== n.id || t[5] !== n.type
      ? ((a = { kind: n.type, id: n.id }),
        (t[4] = n.id),
        (t[5] = n.type),
        (t[6] = a))
      : (a = t[6]);
    let s;
    return (
      t[7] !== i || t[8] !== o || t[9] !== r || t[10] !== e || t[11] !== a
        ? ((s = (0, Z.jsx)(
            Et,
            { target: a, pageId: r, copyLinkSpaceId: i, onClose: o },
            e,
          )),
          (t[7] = i),
          (t[8] = o),
          (t[9] = r),
          (t[10] = e),
          (t[11] = a),
          (t[12] = s))
        : (s = t[12]),
      s
    );
  }
  if (f === `unavailable`) {
    let e;
    return (
      t[13] !== i || t[14] !== o || t[15] !== r || t[16] !== n
        ? ((e = (0, Z.jsx)(Yt, {
            target: n,
            pageId: r,
            copyLinkSpaceId: i,
            onClose: o,
          })),
          (t[13] = i),
          (t[14] = o),
          (t[15] = r),
          (t[16] = n),
          (t[17] = e))
        : (e = t[17]),
      e
    );
  }
  let g = `${u}:${d}:${n.type}:${n.id}`,
    _;
  return (
    t[18] !== i || t[19] !== o || t[20] !== r || t[21] !== g || t[22] !== n
      ? ((_ = (0, Z.jsx)(
          Xt,
          { target: n, pageId: r, copyLinkSpaceId: i, onClose: o },
          g,
        )),
        (t[18] = i),
        (t[19] = o),
        (t[20] = r),
        (t[21] = g),
        (t[22] = n),
        (t[23] = _))
      : (_ = t[23]),
    _
  );
}
function Yt(e) {
  let t = (0, xn.c)(22),
    { target: n, pageId: r, copyLinkSpaceId: i, onClose: a } = e,
    o = he(s),
    c = A(He),
    l = c === `loading`,
    u;
  t[0] !== n.id || t[1] !== n.type
    ? ((u = (0, Z.jsx)(Pe, { kind: n.type, id: n.id })),
      (t[0] = n.id),
      (t[1] = n.type),
      (t[2] = u))
    : (u = t[2]);
  let f;
  t[3] !== r || t[4] !== n.type
    ? ((f = (0, Z.jsx)(Oe, { kind: n.type, pageId: r })),
      (t[3] = r),
      (t[4] = n.type),
      (t[5] = f))
    : (f = t[5]);
  let m;
  t[6] !== i || t[7] !== r || t[8] !== c
    ? ((m =
        c === `unavailable`
          ? null
          : (0, Z.jsx)(Tt, { pageId: r, spaceId: i, requestAccess: !0 })),
      (t[6] = i),
      (t[7] = r),
      (t[8] = c),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] !== a || t[11] !== m
    ? ((h = (0, Z.jsx)(pt, {
        onCancel: a,
        onClose: a,
        hasPendingAccessChange: !1,
        hasPendingInvitees: !1,
        isSaving: !1,
        copyLink: m,
      })),
      (t[10] = a),
      (t[11] = m),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] !== o || t[14] !== c
    ? ((g = (0, Z.jsx)(d, {
        children:
          c === `unavailable`
            ? (0, Z.jsx)(it, {
                role: `status`,
                content: (0, Z.jsx)(p, {
                  id: `codex.space.driveSharing.managementUnavailable`,
                  defaultMessage: `Your admin has turned off sharing for your account. Ask your admin to enable sharing.`,
                  description: `The selected account's admin has disabled managing Page or Space permissions; ask the admin to enable sharing`,
                }),
              })
            : (0, Z.jsx)(Le, {
                isLoading: c === `loading`,
                onRetry: () => {
                  o.get(qe).refetch();
                },
              }),
      })),
      (t[13] = o),
      (t[14] = c),
      (t[15] = g))
    : (g = t[15]);
  let _;
  return (
    t[16] !== l || t[17] !== u || t[18] !== f || t[19] !== h || t[20] !== g
      ? ((_ = (0, Z.jsx)(Ne, {
          isLoading: l,
          title: u,
          subtitle: f,
          footer: h,
          children: g,
        })),
        (t[16] = l),
        (t[17] = u),
        (t[18] = f),
        (t[19] = h),
        (t[20] = g),
        (t[21] = _))
      : (_ = t[21]),
    _
  );
}
function Xt(e) {
  let t = (0, xn.c)(167),
    { target: n, pageId: r, copyLinkSpaceId: o, onClose: c } = e,
    l = he(s),
    u = _(),
    { data: m } = ze(),
    v = A(ge),
    y = A(He),
    b = A(je),
    x = A(me),
    ne = m?.accounts?.find((e) => e.id === b && e.structure === `workspace`),
    re = { ...n, includeInheritedAccess: !0 },
    ie = l.query.getOptions(Ee, re),
    ae;
  t[0] !== b || t[1] !== n || t[2] !== x
    ? ((ae = { accountId: b, userId: x, target: n }),
      (t[0] = b),
      (t[1] = n),
      (t[2] = x),
      (t[3] = ae))
    : (ae = t[3]);
  let S = ce(Ae, ae),
    se = A(S.unconfirmed$),
    C = A(S.acceptedPageChanges$),
    {
      data: w,
      isPending: le,
      isFetching: ue,
      isFetchedAfterMount: pe,
      isError: T,
      refetch: E,
    } = oe({
      ...ie,
      enabled: v && y === `available` && b != null && x != null,
      staleTime: ie.staleTime,
      refetchOnMount: `always`,
    }),
    D = le || (ue && !pe),
    _e;
  t[4] !== w || t[5] !== T || t[6] !== pe || t[7] !== y || t[8] !== n.type
    ? ((_e =
        y === `available` &&
        pe &&
        !T &&
        (n.type === `page` || (w != null && De(w)))
          ? w
          : void 0),
      (t[4] = w),
      (t[5] = T),
      (t[6] = pe),
      (t[7] = y),
      (t[8] = n.type),
      (t[9] = _e))
    : (_e = t[9]);
  let O = _e,
    k;
  t[10] !== b || t[11] !== x
    ? ((k = [`space`, `save-library-sharing`, x, b]),
      (t[10] = b),
      (t[11] = x),
      (t[12] = k))
    : (k = t[12]);
  let ye;
  t[13] === l
    ? (ye = t[14])
    : ((ye = async (e) => {
        let { changes: t, signal: n, telemetry: r, initialSharing: i } = e;
        return (n.throwIfAborted(), Me(l, t, r, i, n));
      }),
      (t[13] = l),
      (t[14] = ye));
  let be;
  t[15] !== k || t[16] !== ye
    ? ((be = { mutationKey: k, mutationFn: ye, networkMode: `always` }),
      (t[15] = k),
      (t[16] = ye),
      (t[17] = be))
    : (be = t[17]);
  let xe = h(be, l.queryClient),
    Se;
  t[18] !== b || t[19] !== x
    ? ((Se = {
        filters: {
          mutationKey: [`space`, `save-library-sharing`, x, b],
          status: `pending`,
          exact: !0,
        },
        select: vn,
      }),
      (t[18] = b),
      (t[19] = x),
      (t[20] = Se))
    : (Se = t[20]);
  let we = ve(Se, l.queryClient),
    Te;
  t[21] !== n.id || t[22] !== n.type
    ? ((Te = (e) =>
        (e?.changes ?? []).filter(
          (e) => e.target.type === n.type && e.target.id === n.id,
        )),
      (t[21] = n.id),
      (t[22] = n.type),
      (t[23] = Te))
    : (Te = t[23]);
  let j = we.flatMap(Te),
    ke;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = { draft: new Map(), invitees: [] }), (t[24] = ke))
    : (ke = t[24]);
  let [Fe, Re] = (0, X.useState)(ke),
    { draft: N, invitees: P } = Fe,
    [F, Ue] = (0, X.useState)(null),
    I = (0, X.useRef)(null),
    We = (0, X.useRef)(!1),
    L = (0, X.useRef)(null),
    Ke = (0, X.useRef)(null),
    qe = (0, X.useRef)(null),
    Je;
  t[25] !== l || t[26] !== n.type
    ? ((Je = () => {
        let e = Lt(fe(l), { target_type: n.type, backing_type: `drive` });
        return (
          (I.current = e),
          (L.current = e.startPhase({
            operation: `read_current_access`,
            phase: `current_access`,
            retryOrdinal: e.nextRetryOrdinal(`current_access`),
            searchMode: `none`,
          })),
          () => {
            (L.current?.cancel(),
              Ke.current?.cancel(),
              e.dispose(),
              I.current === e && (I.current = null));
          }
        );
      }),
      (t[25] = l),
      (t[26] = n.type),
      (t[27] = Je))
    : (Je = t[27]);
  let Ze;
  (t[28] !== l || t[29] !== n.id || t[30] !== n.type
    ? ((Ze = [l, n.id, n.type]),
      (t[28] = l),
      (t[29] = n.id),
      (t[30] = n.type),
      (t[31] = Ze))
    : (Ze = t[31]),
    (0, X.useLayoutEffect)(Je, Ze));
  let Qe;
  t[32] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Qe = () => () => {
        qe.current?.cancel();
      }),
      (t[32] = Qe))
    : (Qe = t[32]);
  let $e;
  (t[33] !== b ||
  t[34] !== v ||
  t[35] !== n.id ||
  t[36] !== n.type ||
  t[37] !== x
    ? (($e = [b, x, n.id, n.type, v]),
      (t[33] = b),
      (t[34] = v),
      (t[35] = n.id),
      (t[36] = n.type),
      (t[37] = x),
      (t[38] = $e))
    : ($e = t[38]),
    (0, X.useLayoutEffect)(Qe, $e));
  let [et, tt] = (0, X.useState)(``),
    nt = (0, X.useRef)(null),
    [rt, at] = (0, X.useState)(),
    ot;
  t[39] !== rt || t[40] !== O?.allowed_roles
    ? ((ot = function (e) {
        let t = rt ?? Ct.folder[_t(e.some(_n))];
        return O?.allowed_roles.includes(t)
          ? t
          : (wn.find((e) => O?.allowed_roles.includes(e)) ?? t);
      }),
      (t[39] = rt),
      (t[40] = O?.allowed_roles),
      (t[41] = ot))
    : (ot = t[41]);
  let st = ot,
    R;
  t[42] !== st || t[43] !== P
    ? ((R = st(P)), (t[42] = st), (t[43] = P), (t[44] = R))
    : (R = t[44]);
  let ct = R,
    lt = (0, X.useRef)(ct),
    dt;
  t[45] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((dt = function (e) {
        ((lt.current = e ?? `role-library-folder-viewer`), at(e));
      }),
      (t[45] = dt))
    : (dt = t[45]);
  let ht = dt,
    vt;
  t[46] !== v || t[47] !== T || t[48] !== y || t[49] !== O
    ? ((vt = v && y === `available` && !T && O != null && De(O)),
      (t[46] = v),
      (t[47] = T),
      (t[48] = y),
      (t[49] = O),
      (t[50] = vt))
    : (vt = t[50]);
  let z = vt,
    xt;
  t[51] !== z || t[52] !== et
    ? ((xt = z ? et.trim() : ``), (t[51] = z), (t[52] = et), (t[53] = xt))
    : (xt = t[53]);
  let B = xt,
    St = Xe(B, 150),
    V;
  t[54] !== b ||
  t[55] !== B ||
  t[56] !== n.id ||
  t[57] !== n.type ||
  t[58] !== x
    ? ((V = [`pages-sharing-recipients`, b, x, n.type, n.id, B]),
      (t[54] = b),
      (t[55] = B),
      (t[56] = n.id),
      (t[57] = n.type),
      (t[58] = x),
      (t[59] = V))
    : (V = t[59]);
  let wt = z && B.length > 0 && B === St,
    H;
  t[60] !== B || t[61] !== n.id || t[62] !== n.type
    ? ((H = (e) => {
        let { signal: t } = e;
        return a.safePost(`/pages/sharing/recipients`, {
          requestBody: {
            page_id: n.type === `page` ? n.id : void 0,
            space_id: n.type === `space` ? n.id : void 0,
            query: B,
            limit: 10,
          },
          signal: AbortSignal.any([t, AbortSignal.timeout(15e3)]),
        });
      }),
      (t[60] = B),
      (t[61] = n.id),
      (t[62] = n.type),
      (t[63] = H))
    : (H = t[63]);
  let Et;
  t[64] !== V || t[65] !== wt || t[66] !== H
    ? ((Et = {
        queryKey: V,
        enabled: wt,
        networkMode: `always`,
        refetchOnReconnect: !0,
        retry: !1,
        staleTime: ee.ONE_MINUTE,
        queryFn: H,
      }),
      (t[64] = V),
      (t[65] = wt),
      (t[66] = H),
      (t[67] = Et))
    : (Et = t[67]);
  let { data: U, isPending: W, isError: Dt } = oe(Et),
    Ot;
  t[68] === U?.items
    ? (Ot = t[69])
    : ((Ot = U?.items.filter(gn)), (t[68] = U?.items), (t[69] = Ot));
  let jt = Ot,
    Mt;
  t[70] !== Dt || t[71] !== U?.unavailable_types
    ? ((Mt = Dt || U?.unavailable_types?.includes(`user`)),
      (t[70] = Dt),
      (t[71] = U?.unavailable_types),
      (t[72] = Mt))
    : (Mt = t[72]);
  let G = Mt,
    Nt,
    K;
  (t[73] !== T || t[74] !== D || t[75] !== O
    ? ((Nt = () => {
        if (D) {
          if (L.current == null) {
            let e = I.current;
            L.current =
              e?.startPhase({
                operation: `read_current_access`,
                phase: `current_access`,
                retryOrdinal: e.nextRetryOrdinal(`current_access`) ?? `initial`,
                searchMode: `none`,
              }) ?? null;
          }
          return;
        }
        let e = L.current;
        e != null &&
          ((L.current = null),
          T || O == null
            ? e.fail(`access_failed`)
            : e.complete(O.shares.length + 1));
      }),
      (K = [T, D, O]),
      (t[73] = T),
      (t[74] = D),
      (t[75] = O),
      (t[76] = Nt),
      (t[77] = K))
    : ((Nt = t[76]), (K = t[77])),
    (0, X.useLayoutEffect)(Nt, K));
  let Pt;
  t[78] === B.length
    ? (Pt = t[79])
    : ((Pt = () => {
        (Ke.current?.cancel(`superseded`),
          (Ke.current =
            B.length === 0
              ? null
              : (I.current?.startPhase({
                  operation: `recipient_lookup`,
                  phase: `recipient_lookup`,
                  retryOrdinal: `initial`,
                  searchMode: `text_query`,
                }) ?? null)));
      }),
      (t[78] = B.length),
      (t[79] = Pt));
  let It;
  (t[80] === B ? (It = t[81]) : ((It = [B]), (t[80] = B), (t[81] = It)),
    (0, X.useLayoutEffect)(Pt, It));
  let zt;
  t[82] !== W || t[83] !== B.length || t[84] !== jt?.length || t[85] !== G
    ? ((zt = () => {
        let e = Ke.current;
        e == null ||
          B.length === 0 ||
          W ||
          ((Ke.current = null),
          G ? e.fail(`search_failed`) : e.complete(jt?.length ?? 0));
      }),
      (t[82] = W),
      (t[83] = B.length),
      (t[84] = jt?.length),
      (t[85] = G),
      (t[86] = zt))
    : (zt = t[86]);
  let Bt = jt?.length,
    Vt;
  if (
    (t[87] !== W || t[88] !== B || t[89] !== Bt || t[90] !== G
      ? ((Vt = [W, B, Bt, G]),
        (t[87] = W),
        (t[88] = B),
        (t[89] = Bt),
        (t[90] = G),
        (t[91] = Vt))
      : (Vt = t[91]),
    (0, X.useLayoutEffect)(zt, Vt),
    b == null || x == null || !v)
  )
    return null;
  if (y !== `available`) {
    let e;
    return (
      t[92] !== c || t[93] !== r || t[94] !== n
        ? ((e = (0, Z.jsx)(Yt, { target: n, pageId: r, onClose: c })),
          (t[92] = c),
          (t[93] = r),
          (t[94] = n),
          (t[95] = e))
        : (e = t[95]),
      e
    );
  }
  let Ht = j.length > 0,
    Ut;
  t[96] === O?.shares
    ? (Ut = t[97])
    : ((Ut = (e) =>
        !O?.shares.some((t) => M(t.recipient) === M(e.share.recipient))),
      (t[96] = O?.shares),
      (t[97] = Ut));
  let Wt = [...j, ...C.filter(Ut).map(hn)].filter(mn),
    Gt;
  t[98] !== C || t[99] !== N || t[100] !== O?.shares
    ? ((Gt = [...N.values()].some(
        (e) =>
          e.action === `invite` &&
          C.some(
            (t) =>
              t.change.action === `invite` &&
              M(t.share.recipient) === M(e.recipient),
          ) &&
          !O?.shares.some((t) => M(t.recipient) === M(e.recipient)),
      )),
      (t[98] = C),
      (t[99] = N),
      (t[100] = O?.shares),
      (t[101] = Gt))
    : (Gt = t[101]);
  let Kt = Gt,
    qt;
  t[102] === O?.allowed_roles
    ? (qt = t[103])
    : ((qt = (e) => O?.allowed_roles.includes(e)),
      (t[102] = O?.allowed_roles),
      (t[103] = qt));
  let q = wn.filter(qt).map(pn),
    J = q.filter(fn),
    Y = new Map(O?.shares.map(dn));
  for (let e of C)
    !e.observed &&
      e.change.action === `invite` &&
      O != null &&
      ([...Y.values()].some((t) => M(t.recipient) === M(e.share.recipient)) ||
        Y.set(e.share.share_id, e.share));
  let Jt = new Set(),
    Xt = [...N.values()].filter(un);
  for (let e of [...Xt, ...j])
    if (e.action === `invite` && O != null) {
      let t = M(e.recipient),
        n = [...Y.values()].find((e) => M(e.recipient) === t),
        r = n?.share_id ?? e.invitee?.id ?? t;
      (Y.set(r, {
        ...n,
        share_id: r,
        inviter: n?.inviter ?? O.owner,
        recipient: e.recipient,
        role_id: e.roleId,
        status: n?.status ?? `pending`,
        recipient_display_name: n?.recipient_display_name ?? e.invitee?.label,
        recipient_email: n?.recipient_email ?? e.invitee?.secondaryLabel,
      }),
        j.includes(e) && Jt.add(r));
    } else if (e.action === `remove`) (Y.delete(e.shareId), Jt.add(e.shareId));
    else if (e.action === `update`) {
      let t = Y.get(e.shareId);
      (t != null && Y.set(e.shareId, { ...t, role_id: e.roleId }),
        Jt.add(e.shareId));
    }
  let $ = [...Y.values()].find(
      (e) =>
        e.recipient.recipient_type === `principal` &&
        e.recipient.principal_type === `workspace` &&
        e.recipient.principal_id === b,
    ),
    Tn;
  if (t[104] !== C || t[105] !== O?.shares) {
    let e;
    (t[107] === O?.shares
      ? (e = t[108])
      : ((e = (e) =>
          !e.observed &&
          !O?.shares.some((t) => t.share_id === e.share.share_id)),
        (t[107] = O?.shares),
        (t[108] = e)),
      (Tn = new Set(C.filter(e).map(ln))),
      (t[104] = C),
      (t[105] = O?.shares),
      (t[106] = Tn));
  } else Tn = t[106];
  let En = Tn,
    Dn;
  t[109] !== C || t[110] !== b || t[111] !== O?.shares
    ? ((Dn = (e) => {
        let t =
          e.action === `invite`
            ? e.recipient
            : (O?.shares.find((t) => t.share_id === e.shareId)?.recipient ??
              C.find((t) => t.share.share_id === e.shareId)?.share.recipient);
        return (
          t?.recipient_type === `principal` &&
          t.principal_type === `workspace` &&
          t.principal_id === b
        );
      }),
      (t[109] = C),
      (t[110] = b),
      (t[111] = O?.shares),
      (t[112] = Dn))
    : (Dn = t[112]);
  let On = j.some(Dn),
    kn;
  t[113] === N
    ? (kn = t[114])
    : ((kn = N.get(`workspace`)), (t[113] = N), (t[114] = kn));
  let An = kn,
    jn = An?.action === `remove` ? null : (An?.roleId ?? $?.role_id),
    Mn = new Map();
  for (let [e, t] of N) {
    let n =
      t.action === `invite`
        ? ([...Y.values()].find((e) => M(e.recipient) === M(t.recipient))
            ?.share_id ?? e)
        : t.shareId;
    Mn.set(n, { key: e, change: t });
  }
  let Nn = [...Y.values()].filter(
      (e) =>
        e !== $ &&
        Mn.get(e.share_id)?.change.action !== `remove` &&
        (e.recipient.recipient_type !== `principal` ||
          e.recipient.principal_type !== `user` ||
          (e.recipient.principal_id.split(`__`)[0] !== x?.split(`__`)[0] &&
            e.recipient.principal_id.split(`__`)[0] !==
              O?.owner.principal_id.split(`__`)[0])),
    ),
    Pn = O?.inherited_access,
    Fn = [...Y.values()].find(
      (e) =>
        e.recipient.recipient_type === `principal` &&
        e.recipient.principal_type === `user` &&
        e.recipient.principal_id.split(`__`)[0] === x?.split(`__`)[0],
    ),
    In;
  O?.caller_permissions.includes(`library_folder.write`)
    ? (In = `editor`)
    : O?.caller_permissions.includes(`library_file.comment`)
      ? (In = `commenter`)
      : O?.caller_permissions.includes(`library_folder.read`) &&
        (In = `viewer`);
  let Ln = O?.shares.filter(
      (e) => Mn.get(e.share_id)?.change.action === `remove`,
    ),
    Rn = new Map([...Y.values()].map(cn));
  for (let e of O?.shares ?? [])
    Jt.has(e.share_id) && Rn.set(M(e.recipient), `existing`);
  let zn = jt
      ?.map((e) => {
        let t = `user:${e.id}`;
        return {
          id: t,
          colorKey: e.id,
          label: O?.workspace_id == null ? (e.detail ?? B) : e.display_name,
          secondaryLabel: e.detail ?? void 0,
          accessStatus:
            e.id === O?.owner.principal_id ||
            e.id.split(`__`)[0] === x.split(`__`)[0]
              ? `existing`
              : Rn.get(t),
          recipient: {
            recipient_type: `principal`,
            principal_type: `user`,
            principal_id: e.id,
          },
        };
      })
      .filter((e) => !P.some((t) => t.id === e.id)),
    Bn;
  t[115] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Bn = function (e, t) {
        Re((n) => {
          let r = new Map(n.draft);
          return (t == null ? r.delete(e) : r.set(e, t), { ...n, draft: r });
        });
      }),
      (t[115] = Bn))
    : (Bn = t[115]);
  let Vn = Bn,
    Hn = (e) => {
      if (
        e === ($?.role_id ?? null) &&
        !C.some((e) => e.share.share_id === $?.share_id)
      ) {
        Vn(`workspace`, null);
        return;
      }
      if (e == null) {
        Vn(
          `workspace`,
          $ == null
            ? null
            : { action: `remove`, shareId: $.share_id, target: n },
        );
        return;
      }
      Vn(
        `workspace`,
        $ == null
          ? {
              action: `invite`,
              recipient: {
                recipient_type: `principal`,
                principal_type: `workspace`,
                principal_id: b,
              },
              roleId: e,
              target: n,
            }
          : { action: `update`, shareId: $.share_id, roleId: e, target: n },
      );
    },
    Un = () => {
      if (
        !z ||
        l.get(He) !== `available` ||
        Ht ||
        Kt ||
        (N.size === 0 && P.length === 0) ||
        (P.length > 0 && !q.some((e) => e.value === ct)) ||
        l.get(je) !== b ||
        l.get(me) !== x
      )
        return;
      let e = !1,
        t = Ve(l, b, x),
        r = t.signal,
        i = new Map(N);
      for (let [e, t] of i) {
        if (t.action !== `invite` || t.invitee == null) continue;
        let r = O?.shares.find((e) => M(e.recipient) === M(t.recipient));
        r != null &&
          (i.delete(e),
          i.set(r.share_id, {
            action: `update`,
            shareId: r.share_id,
            roleId: t.roleId,
            target: n,
          }));
      }
      for (let e of P)
        i.set(e.id, {
          action: `invite`,
          recipient: e.recipient,
          invitee: e,
          roleId: st([e]),
          target: n,
        });
      let a = (0, Sn.default)(
        [...i],
        (e) => {
          let [, t] = e;
          if (t.action === `invite`) return !1;
          let n = O?.shares.find((e) => e.share_id === t.shareId);
          return (
            n?.role_id === `role-library-folder-editor` &&
            n.recipient.recipient_type === `principal` &&
            (n.recipient.principal_type === `group` ||
              n.recipient.principal_type === `workspace`) &&
            (t.action === `remove` || t.roleId !== `role-library-folder-editor`)
          );
        },
        sn,
        on,
      );
      qe.current?.cancel(`superseded`);
      let o = Rt(
        fe(l),
        { target_type: n.type, backing_type: `drive` },
        I.current == null
          ? void 0
          : { operation: `permission_mutation`, telemetry: I.current },
        Ft(l, n, `permission_mutation`),
        a.map((e) => {
          let [, t] = e;
          return t.action === `remove`
            ? `revoke_access`
            : t.action === `update`
              ? `change_role`
              : n.type === `space`
                ? `invite_space`
                : `share_page`;
        }),
      );
      qe.current = o;
      let s = () => {
        (o.complete(),
          Ue({ id: crypto.randomUUID(), measurement: o, changes: a.map(an) }));
      };
      (Re({ draft: new Map(), invitees: [] }),
        tt(``),
        nt.current != null && nt.current.scrollIntoView({ block: `start` }));
      let c = (e) => {
          let { data: t, isSuccess: r } = l.get(Ee, n);
          return r
            ? e.filter((e) => {
                let [, n] = e;
                return (
                  n.action !== `invite` ||
                  !t.shares.some(
                    (e) =>
                      M(e.recipient) === M(n.recipient) &&
                      e.role_id === n.roleId,
                  )
                );
              })
            : e;
        },
        d = (e) => {
          let t = lt.current !== ct;
          Re((n) => {
            let r = new Map(n.draft);
            for (let [n, i] of e)
              (i.action !== `invite` || N.has(n) || t) &&
                !r.has(n) &&
                r.set(n, i);
            return {
              draft: r,
              invitees: t
                ? n.invitees
                : [
                    ...n.invitees,
                    ...P.filter(
                      (t) =>
                        e.some((e) => {
                          let [n] = e;
                          return n === t.id;
                        }) &&
                        !r.has(t.id) &&
                        !n.invitees.some((e) => e.id === t.id),
                    ),
                  ],
            };
          });
        };
      xe.mutateAsync({
        changes: a.map(rn),
        signal: r,
        telemetry: o,
        initialSharing: j.length === 0 && !We.current ? O : void 0,
      })
        .then((t) => {
          if ((t.some(nn) && (We.current = !0), r.aborted || !l.get(ge))) {
            o.cancel(`context_changed`);
            return;
          }
          let n = c(a.filter((e, n) => t[n].status === `rejected`));
          if (((e = n.length < a.length), n.length > 0)) {
            (d(n), o.fail(e));
            let r = n[0][1],
              i = t[a.indexOf(n[0])],
              s = i.status === `rejected` ? i.reason : null,
              c = s instanceof de && s.status === 409 ? Ce(s) : null,
              f =
                (s instanceof Error &&
                  s.message === `space_sharing_inherited_access`) ||
                c?.startsWith(
                  `This recipient already inherits equal or stronger access`,
                ),
              p = l.get(Ee, re),
              m =
                f && !p.isError && l.get(He) === `available`
                  ? yn(
                      p.data,
                      r.action === `invite`
                        ? r.recipient
                        : p.data?.shares.find((e) => e.share_id === r.shareId)
                            ?.recipient,
                    )
                  : void 0;
            l.get(te).danger(
              m == null
                ? (!f && c) || u.formatMessage(Q.saveError)
                : u.formatMessage(
                    {
                      id: `codex.space.driveSharing.inheritedAccessConflictSource`,
                      defaultMessage: `This recipient already has access through {kind, select, page {a parent page} other {the space}}`,
                      description: `An inherited-access rejection with a source authorized for disclosure. Kind identifies the ancestor Page or Space; no recipient identity or source title is exposed. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                    },
                    { kind: m.kind },
                  ),
              { errorAnalytics: { toastId: `sharingDialog.mutate.saveError` } },
            );
          } else s();
        })
        .catch(() => {
          if (((We.current = !0), !r.aborted && l.get(ge))) {
            let t = c(a);
            if (t.length === 0) {
              s();
              return;
            }
            (d(t),
              o.fail(e || t.length < a.length),
              l.get(te).danger(u.formatMessage(Q.saveError), {
                errorAnalytics: { toastId: `sharingDialog.mutate.saveError` },
              }));
          } else o.cancel(`context_changed`);
        })
        .finally(() => t.stop());
    },
    Wn = Ne,
    Gn =
      !D && !T && O != null
        ? (0, Z.jsx)(d, {
            className: `gap-2`,
            children:
              z &&
              (0, Z.jsx)(gt, {
                accountId: b,
                getTeamRecipient:
                  ne == null
                    ? void 0
                    : (e) => ({
                        id: `group:${e.id}`,
                        label: e.name,
                        accessStatus: Rn.get(`group:${e.id}`),
                        recipient: {
                          recipient_type: `principal`,
                          principal_type: `group`,
                          principal_id: e.id,
                        },
                      }),
                isLoading: W,
                searchFailed: G,
                loadingLabel: u.formatMessage({
                  id: `codex.space.driveSharing.searching`,
                  defaultMessage: `Searching for people or teams`,
                  description: `Status while recipient searches in Library-backed Page or Space sharing are loading`,
                }),
                emptyMessage: (0, Z.jsx)(p, {
                  id: `codex.space.driveSharing.noMatchingRecipients`,
                  defaultMessage: `No matching people or teams`,
                  description: `Empty workspace member and group search in the Library Page or Space sharing dialog`,
                }),
                query: et,
                options: zn,
                getRemoveLabel: (e) =>
                  u.formatMessage(
                    {
                      id: `shareDialog.removeInvitee`,
                      defaultMessage: `Remove {name} from the invitation`,
                      description: `Accessible label for removing a selected person or group from a sharing invitation; name is the recipient's display name`,
                    },
                    { name: e.label },
                  ),
                selectedOptions: P,
                trailingContent:
                  P.length > 0 &&
                  (0, Z.jsx)(mt, {
                    options: q,
                    value: ct,
                    variant: `inline`,
                    renderLabel: tn,
                    onChange: ht,
                  }),
                onQueryChange: tt,
                onChange: (e) => {
                  (Re((t) => ({ ...t, invitees: e })), (lt.current = st(e)));
                },
              }),
          })
        : null,
    Kn;
  t[116] !== n.id || t[117] !== n.type
    ? ((Kn = (0, Z.jsx)(Pe, { kind: n.type, id: n.id })),
      (t[116] = n.id),
      (t[117] = n.type),
      (t[118] = Kn))
    : (Kn = t[118]);
  let qn;
  t[119] !== r || t[120] !== n.type
    ? ((qn = (0, Z.jsx)(Oe, { kind: n.type, pageId: r })),
      (t[119] = r),
      (t[120] = n.type),
      (t[121] = qn))
    : (qn = t[121]);
  let Jn;
  t[122] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Jn = () => {
        (Re({ draft: new Map(), invitees: [] }), ht(void 0), tt(``));
      }),
      (t[122] = Jn))
    : (Jn = t[122]);
  let Yn = N.size > 0,
    Xn = P.length > 0,
    Zn;
  t[123] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Zn = (0, Z.jsx)(p, {
        id: `codex.pages.sharing.share`,
        defaultMessage: `Share`,
        description: `Button granting the selected recipients access to the Page or Space`,
      })),
      (t[123] = Zn))
    : (Zn = t[123]);
  let Qn = Ht || Kt || !z || (P.length > 0 && !q.some((e) => e.value === ct)),
    $n;
  t[124] !== o || t[125] !== r
    ? (($n = (0, Z.jsx)(Tt, { pageId: r, spaceId: o, requestAccess: !0 })),
      (t[124] = o),
      (t[125] = r),
      (t[126] = $n))
    : ($n = t[126]);
  let er;
  t[127] !== c ||
  t[128] !== Yn ||
  t[129] !== Xn ||
  t[130] !== Qn ||
  t[131] !== $n
    ? ((er = (0, Z.jsx)(pt, {
        onCancel: Jn,
        onClose: c,
        hasPendingAccessChange: Yn,
        hasPendingInvitees: Xn,
        inviteLabel: Zn,
        isSaving: !1,
        disabled: Qn,
        copyLink: $n,
      })),
      (t[127] = c),
      (t[128] = Yn),
      (t[129] = Xn),
      (t[130] = Qn),
      (t[131] = $n),
      (t[132] = er))
    : (er = t[132]);
  let tr;
  t[133] !== S || t[134] !== se.length
    ? ((tr =
        se.length > 0 &&
        (0, Z.jsx)(d, {
          children: (0, Z.jsx)(it, {
            role: `status`,
            content: (0, Z.jsx)(p, {
              id: `codex.space.driveSharing.confirmationUnknown`,
              defaultMessage: `We couldn’t confirm these sharing changes yet`,
              description: `A sharing change was accepted but its completion could not be confirmed; it stays pending, and Check again checks the same operation without resubmitting it`,
            }),
            primaryCtaText: (0, Z.jsx)(p, {
              id: `codex.space.driveSharing.checkAgain`,
              defaultMessage: `Check again`,
              description: `Check the status of previously accepted sharing changes without submitting them again`,
            }),
            onPrimaryCtaClick: () => S.checkAgain(),
          }),
        })),
      (t[133] = S),
      (t[134] = se.length),
      (t[135] = tr))
    : (tr = t[135]);
  let nr;
  t[136] !== C || t[137] !== Kt || t[138] !== E || t[139] !== l || t[140] !== S
    ? ((nr =
        (Kt || C.some(en)) &&
        (0, Z.jsx)(d, {
          children: (0, Z.jsx)(it, {
            role: `status`,
            content: (0, Z.jsx)(p, {
              id: `codex.space.driveSharing.pageChangesSubmitted`,
              defaultMessage: `Sharing changes submitted`,
              description: `The server accepted the Page sharing changes. They may still be applying; this is not confirmation that access has changed.`,
            }),
            primaryCtaText: (0, Z.jsx)(p, {
              id: `codex.space.driveSharing.refreshPagePermissions`,
              defaultMessage: `Refresh permissions`,
              description: `Read the current Page permissions without submitting the accepted sharing changes again`,
            }),
            onPrimaryCtaClick: () => {
              let e = l.get(S.acceptedPageChanges$);
              E().then((t) => {
                t.isSuccess && S.showCurrentPageAccess(e);
              });
            },
          }),
        })),
      (t[136] = C),
      (t[137] = Kt),
      (t[138] = E),
      (t[139] = l),
      (t[140] = S),
      (t[141] = nr))
    : (nr = t[141]);
  let rr;
  t[142] !== T || t[143] !== D || t[144] !== E || t[145] !== O
    ? ((rr =
        (D || T || O == null) &&
        (0, Z.jsx)(d, {
          children: (0, Z.jsx)(Le, {
            isLoading: D,
            onRetry: () => {
              (Re({ draft: new Map(), invitees: [] }), tt(``), E());
            },
          }),
        })),
      (t[142] = T),
      (t[143] = D),
      (t[144] = E),
      (t[145] = O),
      (t[146] = rr))
    : (rr = t[146]);
  let ir =
      !D &&
      !T &&
      O != null &&
      (0, Z.jsxs)(Z.Fragment, {
        children: [
          (0, Z.jsx)(Ge, {
            kind: `link`,
            children: (0, Z.jsxs)(`div`, {
              className: `flex items-center justify-between gap-3`,
              children: [
                (0, Z.jsx)(yt, {
                  restrictedLabel: (0, Z.jsx)(p, {
                    id: `codex.pages.sharing.onlyInvited`,
                    defaultMessage: `Only those invited`,
                    description: `Page and Space link-access option limiting access to existing collaborators`,
                  }),
                  disabled: !z || On || ($ != null && En.has($.share_id)),
                  options: [
                    {
                      value: `restricted`,
                      mode: `restricted`,
                      icon: (0, Z.jsx)(i, {}),
                    },
                    ...(ne == null
                      ? []
                      : [
                          {
                            value: `workspace`,
                            mode: `workspace`,
                            icon: (0, Z.jsx)(f, {}),
                            disabled: J.length === 0,
                          },
                        ]),
                  ],
                  value: jn == null ? `restricted` : `workspace`,
                  workspaceName:
                    m?.accounts?.find((e) => e.id === b)?.name?.trim() ||
                    void 0,
                  onChange: (e) => {
                    Hn(
                      e === `restricted`
                        ? null
                        : (J.find((e) => {
                            let { value: t } = e;
                            return t === $?.role_id;
                          })?.value ??
                            J[0]?.value ??
                            null),
                    );
                  },
                }),
                jn == null
                  ? null
                  : (0, Z.jsx)(mt, {
                      disabled: !z || On || ($ != null && En.has($.share_id)),
                      variant: `inline`,
                      options: J,
                      value: jn,
                      renderLabel: $t,
                      onChange: (e) => {
                        let t = J.find((t) => t.value === e)?.value;
                        t != null && Hn(t);
                      },
                    }),
              ],
            }),
          }),
          (0, Z.jsx)(Ge, {
            children: (0, Z.jsxs)(`div`, {
              ref: nt,
              className: `flex flex-col gap-3`,
              children: [
                (0, Z.jsx)(ut, {
                  entries: [
                    {
                      id: `owner:${O.owner.principal_id}`,
                      label: u.formatMessage(Q.owner),
                      isOwner: !0,
                      row: (0, Z.jsx)(bn, {
                        accountUserId: O.owner.principal_id,
                        displayName: O.owner_display_name,
                      }),
                    },
                    ...(O.owner.principal_id.split(`__`)[0] === x.split(`__`)[0]
                      ? []
                      : [
                          {
                            id: `self:${x}`,
                            label: u.formatMessage(Q.self),
                            isSelf: !0,
                            row: (0, Z.jsx)(Ye, {
                              avatar: (0, Z.jsx)(kt, {
                                accountUserId: x,
                                name: u.formatMessage(Q.self),
                                size: `md`,
                              }),
                              label: (0, Z.jsx)(p, { ...Q.self }),
                              secondaryLabel:
                                Fn?.status === `pending`
                                  ? (0, Z.jsx)(p, { ...Q.pending })
                                  : (0, Z.jsx)(p, {
                                      id: `codex.space.driveSharing.currentAccess`,
                                      defaultMessage: `Your current access`,
                                      description: `Explains that your role is your effective access, including access inherited from a parent Page, Space, group, or workspace, rather than just a direct invitation`,
                                    }),
                              trailingContent: (0, Z.jsx)(`span`, {
                                className: `pe-4 text-sm text-secondary`,
                                children: (0, Z.jsx)(bt, { permission: In }),
                              }),
                            }),
                          },
                        ]),
                    ...Nn.map((e) => {
                      let t = Wt.find((t) => M(t.recipient) === M(e.recipient)),
                        { key: r, change: i } = Mn.get(e.share_id) ?? {
                          key: t?.invitee?.id ?? e.share_id,
                          change: void 0,
                        },
                        a =
                          O.workspace_id == null && e.status === `pending`
                            ? (e.recipient_email ??
                              (e.recipient.recipient_type === `email`
                                ? e.recipient.email
                                : u.formatMessage(Q.pending)))
                            : (e.recipient_display_name ??
                              e.recipient_email ??
                              (e.recipient.recipient_type === `email`
                                ? e.recipient.email
                                : e.recipient.principal_id)),
                        o = e.recipient_email ?? void 0;
                      return (
                        !Jt.has(e.share_id) &&
                          i?.action !== `invite` &&
                          e.status === `pending` &&
                          (o = u.formatMessage(Q.pending)),
                        {
                          id: e.share_id,
                          label: a,
                          isTeam:
                            e.recipient.recipient_type === `principal` &&
                            e.recipient.principal_type === `group`,
                          row: (0, Z.jsx)(Ye, {
                            avatar:
                              e.recipient.recipient_type === `principal` &&
                              e.recipient.principal_type === `group`
                                ? (0, Z.jsx)(ft, {
                                    groupId: e.recipient.principal_id,
                                  })
                                : (0, Z.jsx)(kt, {
                                    accountUserId:
                                      e.recipient.recipient_type ===
                                        `principal` &&
                                      e.recipient.principal_type === `user`
                                        ? e.recipient.principal_id
                                        : null,
                                    name: a,
                                    size: `md`,
                                  }),
                            label: a,
                            secondaryLabel: o,
                            trailingContent: (0, Z.jsx)(mt, {
                              disabled: !z || !Be(O, e.recipient, x, b),
                              variant: `inline`,
                              options: q,
                              value:
                                i != null && i.action !== `remove`
                                  ? i.roleId
                                  : e.role_id,
                              renderLabel: Qt,
                              onChange: (a) => {
                                let o = q.find((e) => e.value === a)?.value;
                                if (o != null) {
                                  let a = i?.action === `invite` ? i : t;
                                  if (a != null) {
                                    Vn(
                                      r,
                                      o ===
                                        (t?.roleId ??
                                          O.shares.find(
                                            (t) => t.share_id === e.share_id,
                                          )?.role_id)
                                        ? null
                                        : { ...a, roleId: o },
                                    );
                                    return;
                                  }
                                  Vn(
                                    r,
                                    o === e.role_id &&
                                      !C.some(
                                        (t) => t.share.share_id === e.share_id,
                                      )
                                      ? null
                                      : {
                                          action: `update`,
                                          roleId: o,
                                          shareId: e.share_id,
                                          target: n,
                                        },
                                  );
                                }
                              },
                              removeLabel: (0, Z.jsx)(p, {
                                id: `codex.space.driveSharing.remove`,
                                defaultMessage: `Remove access`,
                                description: `Menu command that removes only the direct grant or pending invitation on this Page or Space; inherited access can remain`,
                              }),
                              onRemoveAccess:
                                Jt.has(e.share_id) ||
                                En.has(e.share_id) ||
                                t != null
                                  ? void 0
                                  : () =>
                                      Vn(
                                        r,
                                        i?.action === `invite` &&
                                          !O.shares.some(
                                            (t) => t.share_id === e.share_id,
                                          )
                                          ? null
                                          : {
                                              action: `remove`,
                                              shareId: e.share_id,
                                              target: n,
                                            },
                                      ),
                            }),
                          }),
                        }
                      );
                    }),
                  ],
                }),
                (0, Z.jsx)(At, {
                  pageId: n.type === `page` ? r : null,
                  inheritedAccess: Pn,
                }),
              ],
            }),
          }),
          (0, Cn.default)(Ln, Zt).map((e) => {
            let t = yn(O, e.recipient),
              n = e.recipient_display_name?.trim() || e.recipient_email?.trim();
            return t != null && n
              ? (0, Z.jsx)(
                  d,
                  {
                    children: (0, Z.jsx)(`p`, {
                      className: `text-xs text-secondary select-none`,
                      children: (0, Z.jsx)(p, {
                        id: `codex.space.driveSharing.remainingAccess`,
                        defaultMessage: `{name} will still have access through <source>{kind, select, page {a parent page} other {the space}}</source>`,
                        description: `Hint for a staged removal. Name is the recipient; source links to the authorized parent Page or Space where they retain access. Translate Space/Spaces as a common noun for an area or collection of Pages and files, not a proper name or outer space. Keep the term consistent with navigation.`,
                        values: {
                          name: n,
                          kind: t.kind,
                          source: (e) =>
                            (0, Z.jsx)(g, {
                              className: `cursor-interaction text-info underline underline-offset-2`,
                              to: `/${t.kind === `page` ? `space` : `spaces`}/${encodeURIComponent(t.id)}`,
                              onClick: c,
                              children: e,
                            }),
                        },
                      }),
                    }),
                  },
                  M(e.recipient),
                )
              : null;
          }),
        ],
      }),
    ar;
  t[147] !== F ||
  t[148] !== T ||
  t[149] !== D ||
  t[150] !== Ht ||
  t[151] !== j ||
  t[152] !== O
    ? ((ar =
        F != null &&
        !Ht &&
        !D &&
        !T &&
        j.length === 0 &&
        O != null &&
        F.changes.every((e) => {
          if (e.action === `invite`)
            return O.shares.some(
              (t) =>
                M(t.recipient) === M(e.recipient) && t.role_id === e.roleId,
            );
          let t = O.shares.find((t) => t.share_id === e.shareId);
          return e.action === `remove` ? t == null : t?.role_id === e.roleId;
        }) &&
        (0, Z.jsx)(
          Ie,
          {
            requireVisibleAtPaint: !0,
            onPaint: F.measurement.paintOpportunity,
          },
          F.id,
        )),
      (t[147] = F),
      (t[148] = T),
      (t[149] = D),
      (t[150] = Ht),
      (t[151] = j),
      (t[152] = O),
      (t[153] = ar))
    : (ar = t[153]);
  let or;
  return (
    t[154] !== Wn ||
    t[155] !== D ||
    t[156] !== Un ||
    t[157] !== Gn ||
    t[158] !== Kn ||
    t[159] !== qn ||
    t[160] !== er ||
    t[161] !== tr ||
    t[162] !== nr ||
    t[163] !== rr ||
    t[164] !== ir ||
    t[165] !== ar
      ? ((or = (0, Z.jsxs)(Wn, {
          headerContent: Gn,
          isLoading: D,
          onSubmit: Un,
          title: Kn,
          subtitle: qn,
          footer: er,
          children: [tr, nr, rr, ir, ar],
        })),
        (t[154] = Wn),
        (t[155] = D),
        (t[156] = Un),
        (t[157] = Gn),
        (t[158] = Kn),
        (t[159] = qn),
        (t[160] = er),
        (t[161] = tr),
        (t[162] = nr),
        (t[163] = rr),
        (t[164] = ir),
        (t[165] = ar),
        (t[166] = or))
      : (or = t[166]),
    or
  );
}
function Zt(e) {
  return M(e.recipient);
}
function Qt(e) {
  return (0, Z.jsx)(bt, { permission: St(e, `folder`) });
}
function $t(e) {
  return (0, Z.jsx)(bt, { permission: St(e, `folder`) });
}
function en(e) {
  return !e.observed;
}
function tn(e) {
  return (0, Z.jsx)(bt, { permission: St(e, `folder`) });
}
function nn(e) {
  return e.status === `rejected`;
}
function rn(e) {
  let [, t] = e;
  return t;
}
function an(e) {
  let [, t] = e;
  return t;
}
function on(e) {
  let [, t] = e;
  return t.action !== `invite`;
}
function sn(e) {
  let [t] = e;
  return t === `workspace`;
}
function cn(e) {
  return [M(e.recipient), e.status === `pending` ? `pending` : `existing`];
}
function ln(e) {
  return e.share.share_id;
}
function un(e) {
  return e.action === `invite` && e.invitee != null;
}
function dn(e) {
  return [e.share_id, e];
}
function fn(e) {
  return e.value !== `role-library-folder-commenter`;
}
function pn(e) {
  return { value: e };
}
function mn(e) {
  return e.action === `invite`;
}
function hn(e) {
  let { change: t } = e;
  return t;
}
function gn(e) {
  return e.type === `user`;
}
function _n(e) {
  return e.recipient.principal_type === `group`;
}
function vn(e) {
  return e.state.variables;
}
function yn(e, t) {
  if (e?.inherited_access?.complete && t?.recipient_type === `principal`)
    return e.inherited_access.sources.find(
      (e) => e.recipient != null && e.source != null && M(e.recipient) === M(t),
    )?.source;
}
function bn(e) {
  let t = (0, xn.c)(14),
    { accountUserId: n, displayName: r } = e,
    i = _(),
    a;
  t[0] === r ? (a = t[1]) : ((a = r?.trim() || null), (t[0] = r), (t[1] = a));
  let o = a,
    s = ie(W, o == null ? n : null),
    c;
  t[2] !== s || t[3] !== i || t[4] !== o
    ? ((c = o ?? s ?? i.formatMessage(Q.owner)),
      (t[2] = s),
      (t[3] = i),
      (t[4] = o),
      (t[5] = c))
    : (c = t[5]);
  let l = c,
    { data: u } = ie(U, n),
    d;
  t[6] !== n || t[7] !== l
    ? ((d = (0, Z.jsx)(kt, { accountUserId: n, name: l, size: `md` })),
      (t[6] = n),
      (t[7] = l),
      (t[8] = d))
    : (d = t[8]);
  let f = u?.email,
    m;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(`span`, {
        className: `pe-4 text-sm text-secondary`,
        children: (0, Z.jsx)(p, { ...Q.owner }),
      })),
      (t[9] = m))
    : (m = t[9]);
  let h;
  return (
    t[10] !== l || t[11] !== d || t[12] !== f
      ? ((h = (0, Z.jsx)(Ye, {
          avatar: d,
          label: l,
          secondaryLabel: f,
          trailingContent: m,
        })),
        (t[10] = l),
        (t[11] = d),
        (t[12] = f),
        (t[13] = h))
      : (h = t[13]),
    h
  );
}
var xn, Sn, Cn, X, Z, wn, Q;
function $() {
  return ($ = e(() => {
    ((xn = k()),
      x(),
      n(),
      ye(),
      (Sn = t(pe(), 1)),
      (Cn = t(ue(), 1)),
      w(),
      (X = S()),
      m(),
      y(),
      O(),
      E(),
      Ke(),
      l(),
      we(),
      Je(),
      b(),
      be(),
      v(),
      I(),
      V(),
      H(),
      N(),
      _e(),
      wt(),
      Pt(),
      Ot(),
      Dt(),
      It(),
      Re(),
      Y(),
      j(),
      Te(),
      xe(),
      u(),
      lt(),
      dt(),
      nt(),
      z(),
      F(),
      vt(),
      Se(),
      B(),
      ht(),
      xt(),
      c(),
      P(),
      le(),
      Qe(),
      (Z = C()),
      (wn = [
        `role-library-folder-viewer`,
        `role-library-folder-commenter`,
        `role-library-folder-editor`,
      ]),
      (Q = o({
        self: {
          id: `codex.space.driveSharing.self`,
          defaultMessage: `You`,
          description: `Label for the currently signed-in person in the Page or Space sharing dialog`,
        },
        owner: {
          id: `codex.space.driveSharing.owner`,
          defaultMessage: `Owner`,
          description: `Label identifying the original owner in the Library Page or Space sharing dialog; ownership cannot be reassigned here`,
        },
        pending: {
          id: `codex.space.driveSharing.pending`,
          defaultMessage: `Invitation pending`,
          description: `Membership status beneath a person who has been invited to a Page or Space and has not accepted yet`,
        },
        saveError: {
          id: `codex.space.librarySharing.saveError`,
          defaultMessage: `Could not update sharing`,
          description: `Toast shown when inviting, changing a role, or revoking a Page or Space collaborator fails`,
        },
      })));
  }))();
}
export { $ as n, Jt as t };
//# sourceMappingURL=sharing-dialog-94462863a6e6.js.map
