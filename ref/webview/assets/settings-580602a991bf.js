const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./settings-f811da61e98a.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./settings-loading-row-6008cab4f8c4.js",
      "./entry-type-c1423ee879ed.js",
      "./settings-configs-de5c2f55e472.js",
      "./toolbar-ac2378802a7c.js",
      "./cloud-settings-toolbar-b30e7b31d1b6.js",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  $k as n,
  $un as r,
  ADt as i,
  Am as a,
  BPt as o,
  E_t as s,
  Ey as c,
  FE as l,
  Fy as u,
  GJt as d,
  GS as f,
  IE as p,
  Jvt as m,
  KJt as h,
  KS as g,
  Kst as _,
  LE as v,
  ME as y,
  MOt as b,
  NOt as x,
  Nin as S,
  Ny as C,
  O5t as w,
  Oin as T,
  PE as E,
  QJt as D,
  QT as O,
  Qun as k,
  RE as A,
  Rin as j,
  Rrt as M,
  Rtn as N,
  T7t as P,
  TE as F,
  T_t as I,
  Ty as ee,
  UJt as L,
  UPt as R,
  US as z,
  UTt as B,
  WJt as te,
  WS as V,
  XT as H,
  Y5t as ne,
  YPt as re,
  YS as U,
  Yvt as ie,
  ZJt as ae,
  ZS as oe,
  ZTt as W,
  _7t as se,
  _Yt as ce,
  bDt as le,
  cC as G,
  cdn as ue,
  cfn as de,
  dYt as fe,
  dkt as pe,
  eA as me,
  eC as he,
  eln as ge,
  f7t as _e,
  gYt as ve,
  ikt as K,
  j7t as ye,
  jm as be,
  k7t as xe,
  l8 as Se,
  ldn as Ce,
  lkt as q,
  m7t as we,
  m9t as Te,
  mkt as J,
  n7t as Ee,
  oC as De,
  pC as Oe,
  qKt as ke,
  qst as Ae,
  qvt as je,
  sfn as Me,
  tC as Ne,
  uYt as Pe,
  vYt as Fe,
  vtt as Ie,
  wE as Le,
  y7t as Y,
  yDt as Re,
  zPt as ze,
  zrt as Be,
  ztn as Ve,
} from "./app-shared-122c56612a72.js";
import {
  $_n as He,
  $d as Ue,
  AG as We,
  BN as Ge,
  BW as Ke,
  GD as qe,
  GFn as Je,
  GG as Ye,
  HW as Xe,
  Hnn as Ze,
  Hpt as Qe,
  LG as $e,
  MG as et,
  Q_n as tt,
  RG as nt,
  UG as rt,
  VG as it,
  VN as at,
  VW as ot,
  Vnn as st,
  Vpt as ct,
  WD as lt,
  WG as ut,
  XFt as dt,
  YFt as ft,
  Yln as pt,
  Z_n as mt,
  Znn as ht,
  a2t as gt,
  aK as _t,
  aO as vt,
  dG as yt,
  eG as bt,
  ef as xt,
  gG as St,
  iG as Ct,
  nG as wt,
  nZt as Tt,
  o2t as Et,
  oG as Dt,
  oK as Ot,
  qFn as kt,
  qG as At,
  qln as jt,
  rG as Mt,
  sG as Nt,
  sO as Pt,
  tG as Ft,
  tZt as It,
  vG as Lt,
  zG as Rt,
  zW as zt,
} from "./app-initial-69cd8dbddec5.js";
import { n as Bt, t as Vt } from "./settings-loading-row-6008cab4f8c4.js";
import { n as Ht, t as Ut } from "./toolbar-breadcrumb-fa1d5e0274d8.js";
import { n as Wt, t as Gt } from "./settings-configs-de5c2f55e472.js";
import { r as Kt, t as qt } from "./validation-message-dabbd316d1ac.js";
import {
  a as Jt,
  c as Yt,
  i as Xt,
  n as Zt,
  o as Qt,
  r as $t,
  s as en,
  t as tn,
} from "./toolbar-ac2378802a7c.js";
import {
  h as nn,
  m as rn,
  n as an,
  p as on,
  t as sn,
} from "./configuration-fields-8b76fec93b14.js";
import { n as cn } from "./report-issue-button-22217eb390a5.js";
function ln(e) {
  let r = (0, dn.c)(51),
    { accountId: i, userId: a, environment: o, onClose: s } = e,
    c = we(d),
    l;
  r[0] !== i || r[1] !== o.id || r[2] !== c || r[3] !== a
    ? ((l = async () => {
        let e = n?.environmentConfigs;
        return e == null
          ? { ok: !1, error: `unavailable` }
          : c.get(K) !== i || c.get(q) !== a
            ? { ok: !1, error: `authentication` }
            : ((await e
                .delete({
                  accountId: i,
                  userId: a,
                  configId: o.id,
                  method: `DELETE`,
                })
                .catch(un)) ?? { ok: !1, error: `unavailable` });
      }),
      (r[0] = i),
      (r[1] = o.id),
      (r[2] = c),
      (r[3] = a),
      (r[4] = l))
    : (l = r[4]);
  let u;
  r[5] !== i || r[6] !== o.id || r[7] !== s || r[8] !== c || r[9] !== a
    ? ((u = async (e) => {
        if (
          e.ok &&
          c.get(K) === i &&
          c.get(q) === a &&
          (await Promise.all([
            c.query.cancel(Wt),
            c.queryClient.cancelQueries({
              queryKey: [`cloud-v2-saved-configs-by-id`, i, a],
            }),
            c.queryClient.cancelQueries({
              queryKey: [`cloud-v2-remembered-config`, i, a],
            }),
          ]),
          c.get(K) === i && c.get(q) === a)
        ) {
          (c.get(ht, c.get(W))?.id === o.id && st(c, c.get(W)),
            c.queryClient.removeQueries({
              queryKey: [`cloud-v2-environment-config`, i, a, o.id],
            }),
            c.query.setData(Wt, (e) => e?.filter((e) => e.id !== o.id)));
          for (let e of [
            `cloud-v2-settings-configs`,
            `cloud-v2-saved-configs-by-id`,
            `cloud-v2-remembered-config`,
          ])
            b([e, i, a]);
          (s(),
            await Promise.all([
              c.query.invalidate(Wt),
              c.queryClient.resetQueries({
                queryKey: [`cloud-v2-saved-configs-by-id`, i, a],
              }),
            ]),
            await c.queryClient.resetQueries({
              queryKey: [`cloud-v2-remembered-config`, i, a],
            }));
        }
      }),
      (r[5] = i),
      (r[6] = o.id),
      (r[7] = s),
      (r[8] = c),
      (r[9] = a),
      (r[10] = u))
    : (u = r[10]);
  let p;
  r[11] !== l || r[12] !== u
    ? ((p = { mutationFn: l, onSuccess: u }),
      (r[11] = l),
      (r[12] = u),
      (r[13] = p))
    : (p = r[13]);
  let { data: m, isPending: h, mutate: _ } = D(p),
    v = m?.ok === !1,
    x = v && (m.status === 403 || m.status === 404 || m.status === 405),
    C;
  r[14] !== h || r[15] !== s
    ? ((C = (e) => {
        !e && !h && s();
      }),
      (r[14] = h),
      (r[15] = s),
      (r[16] = C))
    : (C = r[16]);
  let w;
  r[17] !== x || r[18] !== h || r[19] !== _
    ? ((w = (e) => {
        (e.preventDefault(), !h && !x && _());
      }),
      (r[17] = x),
      (r[18] = h),
      (r[19] = _),
      (r[20] = w))
    : (w = r[20]);
  let T;
  r[21] === o.name
    ? (T = r[22])
    : ((T = (0, X.jsx)(he, {
        children: (0, X.jsx)(S, {
          id: `cloudEnvironments.delete.title`,
          defaultMessage: `Delete {environmentName}?`,
          description: `Confirmation title for permanently deleting a saved cloud environment configuration`,
          values: { environmentName: o.name },
        }),
      })),
      (r[21] = o.name),
      (r[22] = T));
  let E;
  r[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, X.jsx)(t, {
        className: `contents`,
        children: (0, X.jsx)(S, {
          id: `cloudEnvironments.delete.description`,
          defaultMessage: `This removes the saved environment for everyone with access to it. Existing tasks and running environments will remain available.`,
          description: `Deleting an ASB saved configuration prevents new tasks from using it, including when shared; it does not delete existing tasks or running environments`,
        }),
      })),
      (r[23] = E))
    : (E = r[23]);
  let O;
  r[24] === T
    ? (O = r[25])
    : ((O = (0, X.jsx)(g, {
        children: (0, X.jsx)(f, { title: T, subtitle: E }),
      })),
      (r[24] = T),
      (r[25] = O));
  let k;
  r[26] !== m || r[27] !== v
    ? ((k = v
        ? (0, X.jsx)(g, {
            spacing: `large`,
            children: (0, X.jsx)(It, {
              Icon: Se,
              role: `alert`,
              type: `error`,
              variant: `callout`,
              layout: `verticalIcon`,
              content:
                m.status === 403
                  ? (0, X.jsx)(S, {
                      id: `cloudEnvironments.delete.permissionDenied`,
                      defaultMessage: `You don’t have permission to delete this environment`,
                      description: `Error shown when the server denies permission to delete a saved cloud environment`,
                    })
                  : (0, X.jsx)(S, {
                      id: `cloudEnvironments.delete.errorTitle`,
                      defaultMessage: `Couldn’t delete environment`,
                      description: `Error message shown when deleting a saved cloud environment fails`,
                    }),
            }),
          })
        : null),
      (r[26] = m),
      (r[27] = v),
      (r[28] = k))
    : (k = r[28]);
  let A = x ? `primary` : `secondary`,
    j;
  r[29] === x
    ? (j = r[30])
    : ((j = x
        ? (0, X.jsx)(S, {
            id: `cloudEnvironments.delete.close`,
            defaultMessage: `Close`,
            description: `Close the saved environment deletion dialog after a failure that cannot be retried immediately`,
          })
        : (0, X.jsx)(S, {
            id: `cloudEnvironments.delete.cancel`,
            defaultMessage: `Cancel`,
            description: `Cancel deletion of a saved cloud environment`,
          })),
      (r[29] = x),
      (r[30] = j));
  let M;
  r[31] !== h || r[32] !== s || r[33] !== A || r[34] !== j
    ? ((M = (0, X.jsx)(y, {
        color: A,
        disabled: h,
        type: `button`,
        onClick: s,
        children: j,
      })),
      (r[31] = h),
      (r[32] = s),
      (r[33] = A),
      (r[34] = j),
      (r[35] = M))
    : (M = r[35]);
  let N;
  r[36] !== x || r[37] !== v || r[38] !== h
    ? ((N = x
        ? null
        : (0, X.jsx)(y, {
            color: `danger`,
            loading: h,
            type: `submit`,
            children: v
              ? (0, X.jsx)(S, {
                  id: `cloudEnvironments.delete.retry`,
                  defaultMessage: `Try again`,
                  description: `Retry deleting a saved cloud environment after a recoverable failure`,
                })
              : (0, X.jsx)(S, {
                  id: `cloudEnvironments.delete.confirm`,
                  defaultMessage: `Delete environment`,
                  description: `Confirm deletion of a saved cloud environment`,
                }),
          })),
      (r[36] = x),
      (r[37] = v),
      (r[38] = h),
      (r[39] = N))
    : (N = r[39]);
  let P;
  r[40] !== M || r[41] !== N
    ? ((P = (0, X.jsx)(g, {
        spacing: `large`,
        children: (0, X.jsxs)(V, { expandSingleButton: !1, children: [M, N] }),
      })),
      (r[40] = M),
      (r[41] = N),
      (r[42] = P))
    : (P = r[42]);
  let F;
  r[43] !== P || r[44] !== w || r[45] !== O || r[46] !== k
    ? ((F = (0, X.jsxs)(z, { as: `form`, onSubmit: w, children: [O, k, P] })),
      (r[43] = P),
      (r[44] = w),
      (r[45] = O),
      (r[46] = k),
      (r[47] = F))
    : (F = r[47]);
  let I;
  return (
    r[48] !== F || r[49] !== C
      ? ((I = (0, X.jsx)(oe, { open: !0, onOpenChange: C, children: F })),
        (r[48] = F),
        (r[49] = C),
        (r[50] = I))
      : (I = r[50]),
    I
  );
}
function un() {
  return null;
}
var dn, X;
function fn() {
  return (fn = e(() => {
    ((dn = Me()),
      ae(),
      _e(),
      T(),
      J(),
      Tt(),
      E(),
      Ne(),
      U(),
      Ie(),
      Ze(),
      x(),
      me(),
      h(),
      B(),
      Gt(),
      (X = ge()));
  }))();
}
var pn, mn;
function hn() {
  return (hn = e(() => {
    (_e(),
      Fe(),
      te(),
      J(),
      i(),
      m(),
      ze(),
      me(),
      h(),
      ue(),
      Rt(),
      s(),
      mt(),
      (pn = class extends Error {}),
      (mn = P(d, ({ accountId: e, userId: t, configId: r }, { scope: i }) => ({
        mutationKey: [`create-environment-config-draft`, e, t, r],
        retry: !1,
        mutationFn: async (a) => {
          try {
            var s = ke();
            let c = () => {
              if (
                i.get(pe).authLoading ||
                i.get(K) !== e ||
                i.get(q) !== t ||
                !i.get(Re)
              )
                throw Error(`authentication`);
            };
            if ((c(), !yt(a, i.get(le)))) throw Error(`permission`);
            let l = n?.environmentConfigs;
            if (l == null) throw Error(`unavailable`);
            let u = L(i, I()),
              d = s.u(
                await l
                  .createDraft({
                    accountId: e,
                    userId: t,
                    configId: r,
                    method: `POST`,
                  })
                  .catch(() => null),
              );
            if (
              d == null ||
              (!d.ok &&
                (d.error === `unavailable` ||
                  d.error === `invalid-response` ||
                  d.error === `authentication` ||
                  (d.status != null && d.status >= 500)))
            )
              throw new pn();
            if ((c(), !d.ok)) throw Error(d.error);
            if (d.data.thread_id == null) throw Error(`invalid-response`);
            let f = w(d.data.thread_id),
              p = i.get(He, [a]);
            return (
              Te(i, (n) => {
                (it(n, f, {
                  accountId: e,
                  userId: t,
                  configId: r,
                  draftId: d.data.draft_id,
                  environmentId: d.data.environment_id,
                  name: a.name,
                  repositoryNamesById: Object.fromEntries(
                    a.repositories.map(({ repositoryId: e }) => [e, p[e] ?? e]),
                  ),
                }),
                  We(n, f, {
                    name: a.name,
                    repositories: a.repositories.map(
                      ({ repositoryId: e }) => p[e] ?? e,
                    ),
                  }),
                  ie(n, f, je(n, d.data.environment_id)));
              }),
              u
                .setThreadTitle(
                  f,
                  i.get(o).formatMessage(
                    {
                      id: `cloudEnvironments.edit.threadTitle`,
                      defaultMessage: `Edit {environmentName}`,
                      description: `Initial chat title for editing a separate draft of a saved cloud environment; environmentName is the user-provided environment name`,
                    },
                    { environmentName: a.name },
                  ),
                )
                .catch((e) => {
                  Ce.warning(`Failed to set environment editing chat title`, {
                    safe: {},
                    sensitive: { error: e },
                  });
                }),
              f
            );
          } catch (e) {
            s.e = e;
          } finally {
            s.d();
          }
        },
      }))));
  }))();
}
var gn, _n;
function vn() {
  return (vn = e(() => {
    (_e(),
      J(),
      i(),
      h(),
      Gt(),
      (gn = ye(d, ({ get: e, scope: t }) => ({
        queryKey: [`cloud-v2-empty-search-refresh`, e(K), e(q), `settings`],
        enabled: e(Re),
        staleTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: async () => (
          await t.query.invalidate(Wt, void 0, { throwOnError: !0 }),
          null
        ),
      }))),
      (_n = xe(d, (e, { get: t, scope: n }) => ({
        queryKey: [`cloud-v2-empty-search`, t(K), t(q), `settings`, e],
        enabled: t(Re),
        staleTime: 1 / 0,
        gcTime: 0,
        retry: !1,
        refetchOnWindowFocus: !1,
        refetchOnReconnect: !1,
        queryFn: () => n.query.fetch(gn),
      }))));
  }))();
}
function yn(e) {
  let t = (0, An.c)(88),
    { config: n, configuration: r, onCancel: i, onSave: a } = e,
    o = we(d),
    s = Y(le),
    c = j(),
    l = ce(),
    u = Y(K),
    f = Y(q),
    [p, m] = (0, Z.useState)(n),
    h;
  t[0] !== s || t[1] !== p
    ? ((h = yt(p, s)), (t[0] = s), (t[1] = p), (t[2] = h))
    : (h = t[2]);
  let g = !h,
    [_, v] = (0, Z.useState)(null),
    b = Ye(_, Y(ut)),
    [x, C] = (0, Z.useState)(null),
    [w, T] = (0, Z.useState)(null),
    [E, O] = (0, Z.useState)(!1),
    [k, A] = (0, Z.useState)(0),
    M;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((M = { pending: !1, valid: !0 }), (t[3] = M))
    : (M = t[3]);
  let [N, P] = (0, Z.useState)(M),
    F = (0, Z.useRef)(null),
    I = (0, Z.useRef)(null),
    ee = (0, Z.useRef)(null),
    L = (0, Z.useId)(),
    R = (0, Z.useId)(),
    z = p.draft ?? p,
    B = {
      access: p.share_settings === `workspace` ? `organization` : `private`,
      name: p.name,
      networkDomains:
        z.network_policy.type === `restricted`
          ? z.network_policy.egress_rules.map(kn)
          : void 0,
      networkPreset: nt(z.network_policy),
      networkEnabled:
        z.network_policy.type === `unrestricted` ||
        z.network_policy.type === `restricted`,
      phase: `collecting_input`,
      repositories: z.repositories.map(On),
      secretNames: (z.secrets ?? []).map(Dn),
      setupScript: z.install_script,
      startSkill: z.start_skill,
      outboundIdentityRequirements: z.outbound_identity_requirements,
      ...b,
    },
    te = x?.secrets ?? z.secrets?.map(En) ?? [],
    V;
  t[4] !== r || t[5] !== p
    ? ((V = () => (T(null), St(`Save`, r, p, void 0))),
      (t[4] = r),
      (t[5] = p),
      (t[6] = V))
    : (V = t[6]);
  let H;
  t[7] !== u || t[8] !== r.configId || t[9] !== l || t[10] !== o || t[11] !== f
    ? ((H = async (e, t, n) => {
        if (
          (n != null && T({ ...n, observedAt: new Date().toISOString() }),
          e instanceof Error && e.message === `conflict`)
        ) {
          await l.invalidateQueries({
            queryKey: [`cloud-v2-environment-config`, u, f, r.configId],
          });
          let e = l.getQueryData([
            `cloud-v2-environment-config`,
            u,
            f,
            r.configId,
          ]);
          e != null && o.get(K) === u && o.get(q) === f && m(e);
        }
      }),
      (t[7] = u),
      (t[8] = r.configId),
      (t[9] = l),
      (t[10] = o),
      (t[11] = f),
      (t[12] = H))
    : (H = t[12]);
  let ne;
  t[13] !== u ||
  t[14] !== r.accountId ||
  t[15] !== r.configId ||
  t[16] !== a ||
  t[17] !== l ||
  t[18] !== o ||
  t[19] !== f
    ? ((ne = (e) => {
        if (o.get(K) !== r.accountId || o.get(q) !== f) return;
        let t = o.get(et)?.[r.configId],
          n = o.get($e, t ?? null);
        (t != null && n != null && it(o, t, { ...n, name: e.name }),
          l.setQueryData([`cloud-v2-environment-config`, u, f, r.configId], e),
          a(e));
      }),
      (t[13] = u),
      (t[14] = r.accountId),
      (t[15] = r.configId),
      (t[16] = a),
      (t[17] = l),
      (t[18] = o),
      (t[19] = f),
      (t[20] = ne))
    : (ne = t[20]);
  let {
      error: re,
      isPending: U,
      mutate: ie,
      reset: ae,
    } = D({
      onMutate: V,
      mutationFn: async () => {
        if (g) throw Error(`permission`);
        if (o.get(K) !== r.accountId || o.get(q) !== r.userId)
          throw Error(`authentication`);
        let e = N.pending ? await F.current?.save() : p;
        if (e == null) throw Error(`unavailable`);
        return b == null
          ? e
          : Ke(o, { configuration: r, config: e, changes: b }, x, (e, t) => {
              (m(e), C(t));
            });
      },
      onError: H,
      onSuccess: ne,
    }),
    oe;
  t[21] !== re || t[22] !== x || t[23] !== ae
    ? ((oe = (e) => {
        bt(re, x, e === void 0 ? x : e) && ae();
      }),
      (t[21] = re),
      (t[22] = x),
      (t[23] = ae),
      (t[24] = oe))
    : (oe = t[24]);
  let W = oe,
    se =
      !g &&
      !U &&
      (b != null || N.pending) &&
      N.valid &&
      (b?.environmentVariableNames === void 0 || !_t(p, x)?.some(Tn)),
    G = Xe(B, te, b?.secretNames != null, !1, {
      validateConnections: b?.outboundIdentityRequirements != null,
      validateNetwork:
        b?.networkEnabled != null ||
        b?.networkPreset != null ||
        b?.networkDomains != null,
    }),
    ue = u === r.accountId && f === r.userId ? wt(re) : [],
    de = [
      ...(!U && (k > 0 || ue.length > 0) ? G : []),
      ...ue.filter(
        (e) => !G.some((t) => t.field === e.field && t.code === e.code),
      ),
    ],
    fe = de.find(wn),
    pe,
    me;
  (t[25] !== U || t[26] !== k
    ? ((pe = () => {
        k > 0 &&
          !U &&
          (ee.current?.querySelector(`[data-environment-invalid='true']`)
            ? Ft(ee.current)
            : Ft(I.current));
      }),
      (me = [k, U]),
      (t[25] = U),
      (t[26] = k),
      (t[27] = pe),
      (t[28] = me))
    : ((pe = t[27]), (me = t[28])),
    (0, Z.useLayoutEffect)(pe, me));
  let he;
  t[29] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((he = (0, Q.jsx)(lt, { slug: `local-environments` })), (t[29] = he))
    : (he = t[29]);
  let ge;
  t[30] === i
    ? (ge = t[31])
    : ((ge = [{ id: `environments`, label: he, onClick: i }]),
      (t[30] = i),
      (t[31] = ge));
  let _e = B.name ?? p.name,
    ve;
  t[32] !== ge || t[33] !== _e
    ? ((ve = (0, Q.jsx)(Ut, { ancestors: ge, current: _e })),
      (t[32] = ge),
      (t[33] = _e),
      (t[34] = ve))
    : (ve = t[34]);
  let ye =
      ue.length > 0 && re instanceof Ct
        ? (0, Q.jsx)(`p`, {
            className: `min-w-0 flex-1 text-sm text-secondary`,
            role: `alert`,
            children: (0, Q.jsx)(qt, { name: re.variableName }),
          })
        : (0, Q.jsx)(rn, { issues: de }),
    be;
  t[35] !== w || t[36] !== ue.length || t[37] !== U
    ? ((be = !1), (t[35] = w), (t[36] = ue.length), (t[37] = U), (t[38] = be))
    : (be = t[38]);
  let xe;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((xe = (0, Q.jsx)(S, {
        id: `settings.localEnvironments.catalog.editor.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label for exiting the cloud environment editor`,
      })),
      (t[39] = xe))
    : (xe = t[39]);
  let Se;
  t[40] !== U || t[41] !== i
    ? ((Se = (0, Q.jsx)(y, {
        color: `secondary`,
        disabled: U,
        size: `toolbar`,
        type: `button`,
        onClick: i,
        children: xe,
      })),
      (t[40] = U),
      (t[41] = i),
      (t[42] = Se))
    : (Se = t[42]);
  let Ce = !se,
    Te;
  t[43] === U
    ? (Te = t[44])
    : ((Te = U
        ? (0, Q.jsx)(S, {
            id: `restricted.environmentSetup.sidePanel.saving`,
            defaultMessage: `Saving…`,
            description: `Button label while changes to a cloud environment configuration are being saved`,
          })
        : (0, Q.jsx)(S, {
            id: `cloudEnvironmentSettings.saveChanges`,
            defaultMessage: `Save changes`,
            description: `Button that saves changes from the cloud environment settings editor`,
          })),
      (t[43] = U),
      (t[44] = Te));
  let J;
  t[45] !== R || t[46] !== Ce || t[47] !== Te
    ? ((J = (0, Q.jsx)(y, {
        color: `primary`,
        disabled: Ce,
        size: `toolbar`,
        form: R,
        type: `submit`,
        children: Te,
      })),
      (t[45] = R),
      (t[46] = Ce),
      (t[47] = Te),
      (t[48] = J))
    : (J = t[48]);
  let Ee;
  t[49] !== ye || t[50] !== be || t[51] !== Se || t[52] !== J
    ? ((Ee = (0, Q.jsxs)(Q.Fragment, { children: [ye, be, Se, J] })),
      (t[49] = ye),
      (t[50] = be),
      (t[51] = Se),
      (t[52] = J),
      (t[53] = Ee))
    : (Ee = t[53]);
  let De = E
      ? (0, Q.jsx)(jt, {
          "aria-invalid": fe != null,
          "aria-describedby": fe == null ? void 0 : L,
          "data-environment-invalid": fe != null,
          "aria-label": c.formatMessage({
            id: `restricted.environmentSetup.configuration.name`,
            defaultMessage: `Name`,
            description: `Accessible label for renaming an environment from its settings panel header`,
          }),
          autoFocus: !0,
          disabled: g || U,
          maxLength: 128,
          value: B.name ?? ``,
          onBlur: () => O(!B.name?.trim()),
          onChange: (e) => {
            (W(), v({ ..._, name: e.currentTarget.value }));
          },
          onKeyDown: (e) => {
            (e.key === `Enter` || e.key === `Escape`) &&
              (e.preventDefault(), O(!B.name?.trim()));
          },
        })
      : (0, Q.jsx)(`button`, {
          "data-environment-invalid": fe != null,
          "aria-describedby": fe == null ? void 0 : L,
          "aria-label": c.formatMessage({
            id: `restricted.environmentSetup.configuration.name.edit`,
            defaultMessage: `Edit environment name`,
            description: `Accessible label for renaming a simulated cloud environment from its settings panel header`,
          }),
          className: `cursor-interaction truncate text-lg font-medium text-default select-none`,
          disabled: g || U,
          type: `button`,
          onClick: () => O(!0),
          children: B.name,
        }),
    Oe;
  t[54] !== L || t[55] !== fe
    ? ((Oe = fe == null ? null : (0, Q.jsx)(on, { id: L, issue: fe })),
      (t[54] = L),
      (t[55] = fe),
      (t[56] = Oe))
    : (Oe = t[56]);
  let ke;
  t[57] !== De || t[58] !== Oe
    ? ((ke = (0, Q.jsxs)(`div`, {
        ref: ee,
        className: `flex min-w-0 flex-col gap-1`,
        children: [De, Oe],
      })),
      (t[57] = De),
      (t[58] = Oe),
      (t[59] = ke))
    : (ke = t[59]);
  let Ae;
  t[60] === c
    ? (Ae = t[61])
    : ((Ae = c.formatMessage({
        id: `restricted.environmentSetup.sidePanel.form`,
        defaultMessage: `Environment configuration`,
        description: `Accessible label for the cloud environment side-panel configuration form`,
      })),
      (t[60] = c),
      (t[61] = Ae));
  let je;
  t[62] !== se || t[63] !== ie || t[64] !== A || t[65] !== G
    ? ((je = (e) => {
        (e.preventDefault(), se && (A(Cn), G.length === 0 && ie()));
      }),
      (t[62] = se),
      (t[63] = ie),
      (t[64] = A),
      (t[65] = G),
      (t[66] = je))
    : (je = t[66]);
  let Me;
  t[67] !== W || t[68] !== P
    ? ((Me = (e, t) => {
        (W(), P({ pending: e, valid: t }));
      }),
      (t[67] = W),
      (t[68] = P),
      (t[69] = Me))
    : (Me = t[69]);
  let Ne;
  t[70] === W
    ? (Ne = t[71])
    : ((Ne = (e) => {
        (W(), v((t) => ({ ...t, ...e })));
      }),
      (t[70] = W),
      (t[71] = Ne));
  let Pe;
  t[72] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Pe = (e) => {
        (m(e), e.draft != null && v(Sn));
      }),
      (t[72] = Pe))
    : (Pe = t[72]);
  let Fe;
  t[73] !== p || t[74] !== x
    ? ((Fe = _t(p, x)), (t[73] = p), (t[74] = x), (t[75] = Fe))
    : (Fe = t[75]);
  let Ie;
  t[76] !== u || t[77] !== x || t[78] !== W || t[79] !== C || t[80] !== f
    ? ((Ie = (e, t) => {
        let n = {
          currentStep: x?.currentStep ?? 0,
          ...x,
          environmentVariables: e,
          removedEnvironmentVariableNames: [
            ...(x?.removedEnvironmentVariableNames ?? []),
            ...t,
          ],
          environmentVariablesOwner: { accountId: u, userId: f },
        };
        (W(n), C(n), v((t) => ({ ...t, environmentVariableNames: e.map(xn) })));
      }),
      (t[76] = u),
      (t[77] = x),
      (t[78] = W),
      (t[79] = C),
      (t[80] = f),
      (t[81] = Ie))
    : (Ie = t[81]);
  let Le;
  return (
    t[82] !== u || t[83] !== x || t[84] !== W || t[85] !== C || t[86] !== f
      ? ((Le = (e) => {
          let t = {
            currentStep: x?.currentStep ?? 0,
            ...x,
            secrets: e,
            secretsEditMode: `replace`,
            secretsOwner: { accountId: u, userId: f },
          };
          (W(t), C(t), v((t) => ({ ...t, secretNames: e.flatMap(bn) })));
        }),
        (t[82] = u),
        (t[83] = x),
        (t[84] = W),
        (t[85] = C),
        (t[86] = f),
        (t[87] = Le))
      : (Le = t[87]),
    (0, Q.jsx)(vt, {
      backSlot: ve,
      footer: Ee,
      title: ke,
      children: (0, Q.jsx)(`form`, {
        id: R,
        ref: I,
        noValidate: !0,
        "aria-label": Ae,
        className: `flex flex-col gap-6`,
        onSubmit: je,
        children: (0, Q.jsx)(`fieldset`, {
          className: `flex min-w-0 flex-col gap-6`,
          disabled: g || U,
          children: (0, Q.jsx)(sn, {
            config: p,
            configuration: r,
            vpnRef: F,
            onVpnPendingChange: Me,
            draft: B,
            isReadOnly: g || U,
            issues: de,
            onDraftChange: Ne,
            onDraftSaved: Pe,
            panelState: x,
            secrets: te,
            environmentVariables: Fe,
            setEnvironmentVariables: Ie,
            serverNetworkPolicy: z.network_policy,
            setSecrets: Le,
          }),
        }),
      }),
    })
  );
}
function bn(e) {
  let { name: t } = e;
  return t.trim().length > 0 ? [t.trim()] : [];
}
function xn(e) {
  let { name: t } = e;
  return t;
}
function Sn(e) {
  return e ?? {};
}
function Cn(e) {
  return e + 1;
}
function wn(e) {
  let { field: t } = e;
  return t === `name`;
}
function Tn(e) {
  let { value: t, serverId: n, error: r, source: i } = e;
  return Dt(t, n != null && r == null, i === `user_provided`) != null;
}
function En(e, t) {
  let { id: n, name: r, source: i, target: a, error: o } = e;
  return {
    id: t,
    isMissing: i === `environment` && n == null && o == null,
    injectionTarget:
      `environment_variable` in a
        ? {
            type: `environment_variable`,
            name: a.environment_variable,
            domain: a.allowed_domains?.join(`, `),
          }
        : {
            type: `http_header`,
            name: a.http_header.header_name,
            domain: a.http_header.allowed_domains.join(`, `),
          },
    name: r,
    serverId: n,
    source: i,
    value: ``,
  };
}
function Dn(e) {
  let { name: t } = e;
  return t;
}
function On(e) {
  let { repository_id: t } = e;
  return t;
}
function kn(e) {
  return e.host;
}
var An, Z, Q;
function jn() {
  return (jn = e(() => {
    ((An = Me()),
      ae(),
      ve(),
      _e(),
      (Z = de()),
      T(),
      J(),
      i(),
      E(),
      pt(),
      Ht(),
      h(),
      Pt(),
      qe(),
      an(),
      Lt(),
      cn(),
      Rt(),
      At(),
      Nt(),
      Kt(),
      Ot(),
      rt(),
      nn(),
      Mt(),
      ot(),
      zt(),
      (Q = ge()));
  }))();
}
function Mn() {
  let e = (0, zn.c)(3),
    t = Ee();
  if (!Y(Re)) return null;
  if (new URLSearchParams(t.search).get(`tab`) === `personal-vault`) {
    let t;
    return (
      e[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, $.jsx)(Vn, {})), (e[0] = t))
        : (t = e[0]),
      t
    );
  }
  let n;
  return (
    e[1] === t.key
      ? (n = e[2])
      : ((n = (0, $.jsx)(Pn, {}, t.key)), (e[1] = t.key), (e[2] = n)),
    n
  );
}
function Nn(e) {
  let t = (0, zn.c)(7),
    { failed: n } = e,
    r = n !== void 0 && n,
    i = Y(K),
    a = Y(q),
    { authLoading: o } = Y(pe),
    s = !o && i != null && a != null,
    c;
  t[0] === s
    ? (c = t[1])
    : ((c = (0, $.jsx)(tn, { signedIn: s })), (t[0] = s), (t[1] = c));
  let l;
  t[2] === r
    ? (l = t[3])
    : ((l = (0, $.jsx)(ee, {
        children: r
          ? (0, $.jsx)(Ue, {
              layout: `settings-row`,
              children: (0, $.jsx)(S, {
                id: `personalVault.moduleLoadError`,
                defaultMessage: `Couldn’t load personal vault. Reload the app to try again.`,
                description: `Error when the personal vault code cannot be downloaded, asking the user to reload the app`,
              }),
            })
          : (0, $.jsx)(Vt, {
              children: (0, $.jsx)(S, {
                id: `personalVault.loading`,
                defaultMessage: `Loading personal vault…`,
                description: `Loading state for personal vault metadata`,
              }),
            }),
      })),
      (t[2] = r),
      (t[3] = l));
  let u;
  return (
    t[4] !== c || t[5] !== l
      ? ((u = (0, $.jsx)(en, {
          selectedTab: `personal-vault`,
          stickyControls: c,
          children: l,
        })),
        (t[4] = c),
        (t[5] = l),
        (t[6] = u))
      : (u = t[6]),
    u
  );
}
function Pn() {
  let e = (0, zn.c)(53),
    t = we(d),
    r = j(),
    i = Y(K),
    a = Y(q),
    { data: o, isFetching: s, refetch: c, isPending: l, isError: u } = Y(Wt),
    f = se(He, o),
    p = r.formatMessage({
      id: `settings.localEnvironments.catalog.repository.unknown`,
      defaultMessage: `Unknown repository`,
      description: `Neutral label when a saved cloud environment's repository is unavailable or cannot be resolved`,
    }),
    [m, h] = (0, Bn.useState)(null),
    [g, _] = (0, Bn.useState)(null),
    [b, x] = (0, Bn.useState)(``),
    w = o?.map((e) => ({
      config: e,
      repositoryNames: e.repositories.map((e) => {
        let { repositoryId: t } = e;
        return f?.[t] ?? p;
      }),
    })),
    T;
  e[0] === b
    ? (T = e[1])
    : ((T = b.trim().toLocaleLowerCase()), (e[0] = b), (e[1] = T));
  let E = T,
    D = Et(E, 300),
    O = w?.filter((e) => {
      let { config: t, repositoryNames: n } = e;
      return (
        t.name.toLocaleLowerCase().includes(E) ||
        n.some((e) => e.toLocaleLowerCase().includes(E))
      );
    }),
    k = E !== `` && O?.length === 0,
    A = i != null && a != null && k && E === D && !l && !u && !s,
    M;
  e[2] === A ? (M = e[3]) : ((M = { enabled: A }), (e[2] = A), (e[3] = M));
  let { isFetching: N, isError: P, refetch: F } = se(_n, E, M),
    I = u || (k && P);
  if (m?.accountId === i && m.userId === a && i != null && a != null) {
    let t;
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = () => h(null)), (e[4] = t))
      : (t = e[4]);
    let n;
    return (
      e[5] === c
        ? (n = e[6])
        : ((n = () => {
            (h(null), c());
          }),
          (e[5] = c),
          (e[6] = n)),
      (0, $.jsx)(
        Fn,
        {
          accountId: i,
          environment: m.config,
          repositoryNamesById: f,
          unknownRepositoryName: p,
          userId: a,
          onCancel: t,
          onSave: n,
        },
        `${i}:${a}:${m.config.id}`,
      )
    );
  }
  let L = null;
  if (i == null || a == null) {
    let t;
    (e[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Ue, {
          layout: `settings-row`,
          children: (0, $.jsx)(S, {
            id: `restricted.cloudV2.savedConfigs.signIn`,
            defaultMessage: `Sign in to load saved environments`,
            description: `Prompt when saved environment discovery lacks a signed-in account`,
          }),
        })),
        (e[7] = t))
      : (t = e[7]),
      (L = t));
  } else if ((l || N) && !I) {
    let t;
    (e[8] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Vt, {
          children: (0, $.jsx)(S, {
            id: `restricted.cloudV2.savedConfigs.loading`,
            defaultMessage: `Loading saved environments…`,
            description: `Loading state for saved cloud environments`,
          }),
        })),
        (e[8] = t))
      : (t = e[8]),
      (L = t));
  } else if (I) {
    let t;
    e[9] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(S, {
          id: `restricted.cloudV2.savedConfigs.error`,
          defaultMessage: `Couldn’t load saved environments`,
          description: `API failure while loading saved cloud environments, including additional pages`,
        })),
        (e[9] = t))
      : (t = e[9]);
    let n = s || N,
      r;
    e[10] !== P || e[11] !== c || e[12] !== F
      ? ((r = () => {
          P ? F() : c();
        }),
        (e[10] = P),
        (e[11] = c),
        (e[12] = F),
        (e[13] = r))
      : (r = e[13]);
    let i;
    e[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, $.jsx)(S, {
          id: `restricted.cloudV2.savedConfigs.retry`,
          defaultMessage: `Retry`,
          description: `Retry a failed saved environment list request`,
        })),
        (e[14] = i))
      : (i = e[14]);
    let a;
    (e[15] !== n || e[16] !== r
      ? ((a = (0, $.jsxs)(Ue, {
          layout: `settings-row`,
          children: [
            t,
            (0, $.jsx)(y, {
              color: `secondary`,
              disabled: n,
              size: `compact`,
              onClick: r,
              children: i,
            }),
          ],
        })),
        (e[15] = n),
        (e[16] = r),
        (e[17] = a))
      : (a = e[17]),
      (L = a));
  } else if (o?.length === 0) {
    let t;
    (e[18] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, $.jsx)(Ue, {
          layout: `settings-row`,
          children: (0, $.jsx)(S, {
            id: `restricted.cloudV2.savedConfigs.empty`,
            defaultMessage: `No saved environments`,
            description: `Empty state after saved environment listing completes successfully`,
          }),
        })),
        (e[18] = t))
      : (t = e[18]),
      (L = t));
  }
  let R;
  e[19] !== i || e[20] !== g || e[21] !== a
    ? ((R =
        g != null && g.accountId === i && g.userId === a
          ? (0, $.jsx)(
              ln,
              {
                accountId: g.accountId,
                userId: g.userId,
                environment: g.config,
                onClose: () => _(null),
              },
              `${g.accountId}:${g.userId}:${g.config.id}`,
            )
          : null),
      (e[19] = i),
      (e[20] = g),
      (e[21] = a),
      (e[22] = R))
    : (R = e[22]);
  let z = en,
    B;
  e[23] === r
    ? (B = e[24])
    : ((B = r.formatMessage({
        id: `settings.localEnvironments.catalog.search.label`,
        defaultMessage: `Search environments`,
        description: `Accessible label for searching the environments catalog`,
      })),
      (e[23] = r),
      (e[24] = B));
  let te;
  e[25] === r
    ? (te = e[26])
    : ((te = r.formatMessage({
        id: `settings.localEnvironments.catalog.search.placeholder`,
        defaultMessage: `Search`,
        description: `Placeholder for searching the environments catalog`,
      })),
      (e[25] = r),
      (e[26] = te));
  let V;
  e[27] !== b || e[28] !== B || e[29] !== te
    ? ((V = {
        id: `environments-search`,
        label: B,
        maxLength: 128,
        onSearchQueryChange: x,
        placeholder: te,
        searchQuery: b,
      }),
      (e[27] = b),
      (e[28] = B),
      (e[29] = te),
      (e[30] = V))
    : (V = e[30]);
  let H;
  e[31] === t ? (H = e[32]) : ((H = () => at(t)), (e[31] = t), (e[32] = H));
  let ne, re;
  e[33] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, $.jsx)(v, { "aria-hidden": !1, asset: Be })),
      (re = (0, $.jsx)(S, {
        id: `settings.codexCloud.create`,
        defaultMessage: `Create environment`,
        description: `Button label for creating a cloud environment`,
      })),
      (e[33] = ne),
      (e[34] = re))
    : ((ne = e[33]), (re = e[34]));
  let U;
  e[35] === H
    ? (U = e[36])
    : ((U = (0, $.jsxs)(y, {
        className: `w-full justify-center @md:w-auto`,
        color: `primary`,
        size: `toolbar`,
        onClick: H,
        children: [ne, re],
      })),
      (e[35] = H),
      (e[36] = U));
  let ie;
  e[37] !== U || e[38] !== V
    ? ((ie = (0, $.jsx)($t, {
        selectedTab: `environments`,
        search: V,
        children: U,
      })),
      (e[37] = U),
      (e[38] = V),
      (e[39] = ie))
    : (ie = e[39]);
  let ae = ee,
    oe =
      O != null && O.length > 0
        ? (0, $.jsx)(C, {
            label: (0, $.jsxs)(`div`, {
              className: `flex min-w-0 items-center gap-6 text-xs font-normal text-secondary select-none`,
              children: [
                (0, $.jsx)(`span`, {
                  className: `min-w-0 flex-1`,
                  children: (0, $.jsx)(S, {
                    id: `cloudEnvironments.columns.environment`,
                    defaultMessage: `Environments`,
                    description: `Column heading for the saved environment name`,
                  }),
                }),
                (0, $.jsx)(`span`, {
                  className: `hidden w-32 shrink-0 @lg/settings-row:block`,
                  children: (0, $.jsx)(S, {
                    id: `cloudEnvironments.columns.sharing`,
                    defaultMessage: `Sharing`,
                    description: `Column heading for environment ownership and sharing status`,
                  }),
                }),
              ],
            }),
            control: (0, $.jsx)(`span`, {
              "aria-hidden": !0,
              className: `w-8`,
            }),
            controlSizing: `content`,
            size: `compact`,
          })
        : null,
    W =
      O?.length === 0 && E !== `` && !l && !N && !I
        ? (0, $.jsx)(Ue, {
            layout: `settings-row`,
            children: (0, $.jsx)(S, {
              id: `settings.localEnvironments.catalog.empty`,
              defaultMessage: `No matching environments`,
              description: `Empty state when no environments match a search`,
            }),
          })
        : null,
    ce = O?.map((e) => {
      let { config: t } = e;
      return (0, $.jsx)(
        In,
        {
          accountId: i,
          userId: a,
          environment: t,
          unknownRepositoryName: p,
          onView:
            i == null || a == null
              ? void 0
              : () => h({ accountId: i, userId: a, config: t }),
          onDelete:
            n?.environmentConfigs == null || i == null || a == null
              ? void 0
              : () => _({ accountId: i, userId: a, config: t }),
        },
        t.id,
      );
    }),
    le;
  e[40] !== ae || e[41] !== L || e[42] !== oe || e[43] !== W || e[44] !== ce
    ? ((le = (0, $.jsxs)(ae, { children: [oe, W, ce, L] })),
      (e[40] = ae),
      (e[41] = L),
      (e[42] = oe),
      (e[43] = W),
      (e[44] = ce),
      (e[45] = le))
    : (le = e[45]);
  let G;
  e[46] !== z || e[47] !== ie || e[48] !== le
    ? ((G = (0, $.jsx)(z, {
        selectedTab: `environments`,
        stickyControls: ie,
        children: le,
      })),
      (e[46] = z),
      (e[47] = ie),
      (e[48] = le),
      (e[49] = G))
    : (G = e[49]);
  let ue;
  return (
    e[50] !== G || e[51] !== R
      ? ((ue = (0, $.jsxs)($.Fragment, { children: [R, G] })),
        (e[50] = G),
        (e[51] = R),
        (e[52] = ue))
      : (ue = e[52]),
    ue
  );
}
function Fn(e) {
  let t = (0, zn.c)(50),
    {
      accountId: r,
      environment: i,
      repositoryNamesById: a,
      unknownRepositoryName: o,
      userId: s,
      onCancel: c,
      onSave: u,
    } = e,
    f = we(d),
    p = Y(et),
    m = n?.environmentConfigs,
    h;
  t[0] !== r || t[1] !== i.id || t[2] !== s
    ? ((h = [`cloud-v2-settings-environment-config`, r, s, i.id]),
      (t[0] = r),
      (t[1] = i.id),
      (t[2] = s),
      (t[3] = h))
    : (h = t[3]);
  let g;
  t[4] !== r || t[5] !== i.id
    ? ((g = async () => {
        if (m == null) throw Error(`Environment configuration is unavailable`);
        let e = await m.request({
          accountId: r,
          configId: i.id,
          method: `GET`,
        });
        if (!e.ok) throw Error(`Environment configuration could not be loaded`);
        return e.config;
      }),
      (t[4] = r),
      (t[5] = i.id),
      (t[6] = g))
    : (g = t[6]);
  let _;
  t[7] !== h || t[8] !== g
    ? ((_ = {
        queryKey: h,
        enabled: m != null,
        retry: !1,
        staleTime: 0,
        gcTime: 0,
        queryFn: g,
      }),
      (t[7] = h),
      (t[8] = g),
      (t[9] = _))
    : (_ = t[9]);
  let { data: v, isError: b, refetch: x } = fe(_);
  if (v == null) {
    let e;
    t[10] !== b || t[11] !== x
      ? ((e =
          b || m == null
            ? (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(S, {
                    id: `restricted.environmentSetup.sidePanel.loadError`,
                    defaultMessage: `Couldn’t load environment`,
                    description: `Error when the cloud environment configuration cannot be loaded`,
                  }),
                  (0, $.jsx)(y, {
                    color: `secondary`,
                    size: `compact`,
                    onClick: () => void x(),
                    children: (0, $.jsx)(S, {
                      id: `restricted.environmentSetup.sidePanel.retry`,
                      defaultMessage: `Retry`,
                      description: `Button to retry loading a cloud environment configuration`,
                    }),
                  }),
                ],
              })
            : (0, $.jsxs)($.Fragment, {
                children: [
                  (0, $.jsx)(l, { className: `icon-sm` }),
                  (0, $.jsx)(S, {
                    id: `restricted.environmentSetup.sidePanel.loading`,
                    defaultMessage: `Loading environment…`,
                    description: `Status shown while the cloud environment configuration is being loaded`,
                  }),
                ],
              })),
        (t[10] = b),
        (t[11] = x),
        (t[12] = e))
      : (e = t[12]);
    let n;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, $.jsx)(S, {
          id: `settings.localEnvironments.catalog.editor.cancel`,
          defaultMessage: `Cancel`,
          description: `Button label for exiting the cloud environment editor`,
        })),
        (t[13] = n))
      : (n = t[13]);
    let r;
    t[14] === c
      ? (r = t[15])
      : ((r = (0, $.jsx)(y, {
          color: `secondary`,
          size: `compact`,
          onClick: c,
          children: n,
        })),
        (t[14] = c),
        (t[15] = r));
    let a;
    t[16] !== e || t[17] !== r
      ? ((a = (0, $.jsxs)(Ue, { layout: `settings-row`, children: [e, r] })),
        (t[16] = e),
        (t[17] = r),
        (t[18] = a))
      : (a = t[18]);
    let o;
    return (
      t[19] !== i.name || t[20] !== a
        ? ((o = (0, $.jsx)(vt, { title: i.name, children: a })),
          (t[19] = i.name),
          (t[20] = a),
          (t[21] = o))
        : (o = t[21]),
      o
    );
  }
  let C = p?.[i.id] ?? null,
    w,
    T,
    E,
    D,
    O,
    k;
  if (
    t[22] !== r ||
    t[23] !== v ||
    t[24] !== i.id ||
    t[25] !== a ||
    t[26] !== f ||
    t[27] !== C ||
    t[28] !== o ||
    t[29] !== s
  ) {
    let e = C == null ? null : f.get($e, C);
    ((E = r),
      (D = s),
      (O = i.id),
      (k = v.name),
      (w = e?.repositoryNamesById),
      (T = Object.fromEntries(
        (v.draft ?? v).repositories.map((t) => {
          let { repository_id: n } = t;
          return [n, a[n] ?? e?.repositoryNamesById[n] ?? o];
        }),
      )),
      (t[22] = r),
      (t[23] = v),
      (t[24] = i.id),
      (t[25] = a),
      (t[26] = f),
      (t[27] = C),
      (t[28] = o),
      (t[29] = s),
      (t[30] = w),
      (t[31] = T),
      (t[32] = E),
      (t[33] = D),
      (t[34] = O),
      (t[35] = k));
  } else
    ((w = t[30]),
      (T = t[31]),
      (E = t[32]),
      (D = t[33]),
      (O = t[34]),
      (k = t[35]));
  let A;
  t[36] !== w || t[37] !== T
    ? ((A = { ...w, ...T }), (t[36] = w), (t[37] = T), (t[38] = A))
    : (A = t[38]);
  let j;
  t[39] !== A || t[40] !== E || t[41] !== D || t[42] !== O || t[43] !== k
    ? ((j = {
        accountId: E,
        userId: D,
        configId: O,
        name: k,
        repositoryNamesById: A,
      }),
      (t[39] = A),
      (t[40] = E),
      (t[41] = D),
      (t[42] = O),
      (t[43] = k),
      (t[44] = j))
    : (j = t[44]);
  let M = j,
    N;
  return (
    t[45] !== v || t[46] !== M || t[47] !== c || t[48] !== u
      ? ((N = (0, $.jsx)(yn, {
          config: v,
          configuration: M,
          onCancel: c,
          onSave: u,
        })),
        (t[45] = v),
        (t[46] = M),
        (t[47] = c),
        (t[48] = u),
        (t[49] = N))
      : (N = t[49]),
    N
  );
}
function In(e) {
  let t = (0, zn.c)(44),
    {
      accountId: n,
      userId: r,
      environment: i,
      unknownRepositoryName: o,
      onView: s,
      onDelete: c,
    } = e,
    l = Y(le),
    u;
  t[0] !== l || t[1] !== i
    ? ((u = yt(i, l)), (t[0] = l), (t[1] = i), (t[2] = u))
    : (u = t[2]);
  let d = u,
    f = j(),
    p = i.versionRevision === 1,
    m;
  if (i.shareSettings === `private`) {
    let e;
    (t[3] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `cloudEnvironments.sharing.private`,
          defaultMessage: `Private`,
          description: `A saved environment that only its owner can access`,
        })),
        (t[3] = e))
      : (e = t[3]),
      (m = e));
  } else if (i.isOwner == null) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `cloudEnvironments.sharing.shared`,
          defaultMessage: `Shared`,
          description: `A workspace-shared environment whose ownership information is unavailable`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (m = e));
  } else if (i.isOwner) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `cloudEnvironments.sharing.byYou`,
          defaultMessage: `Shared by you`,
          description: `A saved environment owned by the current user and shared with their workspace`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (m = e));
  } else {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `cloudEnvironments.sharing.withYou`,
          defaultMessage: `Shared with you`,
          description: `A saved environment owned by someone else and shared with the current user's workspace`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (m = e));
  }
  let h;
  t[7] !== n ||
  t[8] !== d ||
  t[9] !== l?.rbacEnabled ||
  t[10] !== i ||
  t[11] !== f ||
  t[12] !== c ||
  t[13] !== s ||
  t[14] !== r
    ? ((h =
        c == null
          ? null
          : (0, $.jsxs)(De, {
              align: `end`,
              contentWidth: `menu`,
              triggerButton: (0, $.jsx)(a, {
                label: f.formatMessage(
                  {
                    id: `settings.localEnvironments.catalog.actions.label`,
                    defaultMessage: `Actions for {environmentName}`,
                    description: `Accessible label for a cloud environment action menu`,
                  },
                  { environmentName: i.name },
                ),
                size: `xs`,
              }),
              children: [
                d && n != null && r != null
                  ? (0, $.jsx)(Rn, { accountId: n, userId: r, environment: i })
                  : null,
                !d && s != null
                  ? (0, $.jsx)(G.Item, {
                      leftIconAsset: _,
                      onSelect: s,
                      children: (0, $.jsx)(S, {
                        id: `settings.localEnvironments.catalog.view`,
                        defaultMessage: `View`,
                        description: `Menu action to inspect a saved cloud environment when the user cannot edit it`,
                      }),
                    })
                  : null,
                c == null
                  ? null
                  : (0, $.jsx)(G.Item, {
                      disabled: l?.rbacEnabled === !1 ? i.isOwner === !1 : !d,
                      leftIconAsset: Ve,
                      onSelect: c,
                      children: (0, $.jsx)(S, {
                        id: `cloudEnvironments.delete.action`,
                        defaultMessage: `Delete environment`,
                        description: `Menu action to delete a saved cloud environment configuration`,
                      }),
                    }),
              ],
            })),
      (t[7] = n),
      (t[8] = d),
      (t[9] = l?.rbacEnabled),
      (t[10] = i),
      (t[11] = f),
      (t[12] = c),
      (t[13] = s),
      (t[14] = r),
      (t[15] = h))
    : (h = t[15]);
  let g;
  t[16] === i.name
    ? (g = t[17])
    : ((g = (0, $.jsx)(`span`, { className: `truncate`, children: i.name })),
      (t[16] = i.name),
      (t[17] = g));
  let v;
  t[18] === p
    ? (v = t[19])
    : ((v = p
        ? (0, $.jsx)(H, {
            className: `shrink-0 select-none`,
            triggerAsChild: !1,
            tooltipContent: (0, $.jsx)(S, {
              id: `settings.localEnvironments.catalog.unpublished.description`,
              defaultMessage: `Publish to make available`,
              description: `Tooltip explaining why an unpublished cloud environment is hidden from the environment picker`,
            }),
            children: (0, $.jsx)(ft, {
              variant: `outline`,
              children: (0, $.jsx)(S, {
                id: `settings.localEnvironments.catalog.unpublished`,
                defaultMessage: `Unpublished`,
                description: `Badge beside the name of a cloud environment that has never been published`,
              }),
            }),
          })
        : null),
      (t[18] = p),
      (t[19] = v));
  let y;
  t[20] !== g || t[21] !== v
    ? ((y = (0, $.jsxs)(`span`, {
        className: `flex min-w-0 flex-wrap items-center gap-x-2 gap-y-1`,
        children: [g, v],
      })),
      (t[20] = g),
      (t[21] = v),
      (t[22] = y))
    : (y = t[22]);
  let b;
  if (t[23] !== i.repositories || t[24] !== o) {
    let e;
    (t[26] === o
      ? (e = t[27])
      : ((e = (e) => {
          let { repositoryId: t } = e;
          return {
            id: t,
            name: (0, $.jsx)(Ln, { repositoryId: t, unknownRepositoryName: o }),
          };
        }),
        (t[26] = o),
        (t[27] = e)),
      (b = i.repositories.map(e)),
      (t[23] = i.repositories),
      (t[24] = o),
      (t[25] = b));
  } else b = t[25];
  let x = i.repositories.length - 1,
    w;
  t[28] === x
    ? (w = t[29])
    : ((w = (0, $.jsx)(S, {
        id: `cloudEnvironments.repositories.moreRepos`,
        defaultMessage: `+{count, plural, one {# more repo} other {# more repos}}`,
        description: `Number of additional repositories in a saved environment; hover to see the full list`,
        values: { count: x },
      })),
      (t[28] = x),
      (t[29] = w));
  let T;
  t[30] !== b || t[31] !== w
    ? ((T = (0, $.jsx)(Jt, { items: b, moreLabel: w })),
      (t[30] = b),
      (t[31] = w),
      (t[32] = T))
    : (T = t[32]);
  let E;
  t[33] !== y || t[34] !== T
    ? ((E = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-col gap-0.5`,
        children: [y, T],
      })),
      (t[33] = y),
      (t[34] = T),
      (t[35] = E))
    : (E = t[35]);
  let D;
  t[36] === m
    ? (D = t[37])
    : ((D = (0, $.jsx)(`span`, {
        className: `text-sm font-normal text-secondary @lg/settings-row:w-32 @lg/settings-row:shrink-0`,
        children: m,
      })),
      (t[36] = m),
      (t[37] = D));
  let O;
  t[38] !== E || t[39] !== D
    ? ((O = (0, $.jsxs)(`div`, {
        className: `flex min-w-0 flex-col gap-1 @lg/settings-row:flex-row @lg/settings-row:items-center @lg/settings-row:gap-6`,
        children: [E, D],
      })),
      (t[38] = E),
      (t[39] = D),
      (t[40] = O))
    : (O = t[40]);
  let k;
  return (
    t[41] !== O || t[42] !== h
      ? ((k = (0, $.jsx)(C, {
          controlSizing: `content`,
          control: h,
          label: O,
        })),
        (t[41] = O),
        (t[42] = h),
        (t[43] = k))
      : (k = t[43]),
    k
  );
}
function Ln(e) {
  let t = (0, zn.c)(4),
    { repositoryId: n, unknownRepositoryName: r } = e,
    { data: i, isPending: a } = se(tt, n);
  if (a) {
    let e;
    t[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(Je, {
          className: `w-32 max-w-full`,
          as: `span`,
          size: `sm`,
        })),
        (t[0] = e))
      : (e = t[0]);
    let n;
    return (
      t[1] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((n = (0, $.jsxs)(`span`, {
            className: `flex h-lh min-w-0 items-center`,
            role: `status`,
            children: [
              e,
              (0, $.jsx)(`span`, {
                className: `sr-only`,
                children: (0, $.jsx)(S, {
                  id: `settings.localEnvironments.catalog.repository.loading`,
                  defaultMessage: `Loading repository…`,
                  description: `Accessible loading status while a saved cloud environment's repository name is being fetched`,
                }),
              }),
            ],
          })),
          (t[1] = n))
        : (n = t[1]),
      n
    );
  }
  let o = i == null || i === `inaccessible` ? r : i.repository_full_name,
    s;
  return (
    t[2] === o
      ? (s = t[3])
      : ((s = (0, $.jsx)(`span`, { className: `truncate`, children: o })),
        (t[2] = o),
        (t[3] = s)),
    s
  );
}
function Rn(e) {
  let t = (0, zn.c)(22),
    { accountId: n, userId: r, environment: i } = e,
    a = we(d),
    o = j(),
    s = Qe(),
    c;
  t[0] !== n || t[1] !== i.id || t[2] !== r
    ? ((c = { accountId: n, userId: r, configId: i.id }),
      (t[0] = n),
      (t[1] = i.id),
      (t[2] = r),
      (t[3] = c))
    : (c = t[3]);
  let { isPending: u, error: f, mutateAsync: p } = se(mn, c),
    m;
  if (u) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `cloudEnvironments.edit.opening`,
          defaultMessage: `Creating draft…`,
          description: `Loading label in the environment action menu while creating a draft and opening its editing task`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (m = e));
  } else if (i.versionRevision === 1) {
    let e;
    (t[5] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `settings.localEnvironments.catalog.resumeSetup`,
          defaultMessage: `Continue setup`,
          description: `Menu item that opens a setup draft to finish configuring and publish an unpublished cloud environment`,
        })),
        (t[5] = e))
      : (e = t[5]),
      (m = e));
  } else {
    let e;
    (t[6] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(S, {
          id: `settings.localEnvironments.catalog.continueSetup`,
          defaultMessage: `Edit`,
          description: `Menu item that creates a separate draft and opens its environment editing task`,
        })),
        (t[6] = e))
      : (e = t[6]),
      (m = e));
  }
  let h = u || f instanceof pn,
    g;
  t[7] === u
    ? (g = t[8])
    : ((g = u ? (0, $.jsx)(l, {}) : void 0), (t[7] = u), (t[8] = g));
  let v;
  t[9] !== n ||
  t[10] !== i ||
  t[11] !== o ||
  t[12] !== p ||
  t[13] !== s ||
  t[14] !== a ||
  t[15] !== r
    ? ((v = (e) => {
        e.preventDefault();
        let t = a.get(mn, { accountId: n, userId: r, configId: i.id });
        t.isPending ||
          t.error instanceof pn ||
          p(i)
            .then((e) => {
              s(e, I(), { state: { openEnvironmentSetup: !0 } });
            })
            .catch((e) =>
              a.get(re).danger(
                e instanceof pn
                  ? o.formatMessage({
                      id: `cloudEnvironments.edit.unconfirmed`,
                      defaultMessage: `Couldn’t confirm whether the editing task was created. Check your task list`,
                      description: `An editing draft may have been created despite a lost response; Edit stays disabled to prevent duplicate tasks`,
                    })
                  : o.formatMessage({
                      id: `cloudEnvironments.edit.failed`,
                      defaultMessage: `Couldn’t start editing environment`,
                      description: `Error when creating a separate environment editing draft and task fails`,
                    }),
                {
                  errorAnalytics: {
                    toastId: `cloudEnvironments.createDraft`,
                  },
                },
              ),
            );
      }),
      (t[9] = n),
      (t[10] = i),
      (t[11] = o),
      (t[12] = p),
      (t[13] = s),
      (t[14] = a),
      (t[15] = r),
      (t[16] = v))
    : (v = t[16]);
  let y;
  return (
    t[17] !== m || t[18] !== h || t[19] !== g || t[20] !== v
      ? ((y = (0, $.jsx)(G.Item, {
          disabled: h,
          leftIcon: g,
          leftIconAsset: _,
          onSelect: v,
          children: m,
        })),
        (t[17] = m),
        (t[18] = h),
        (t[19] = g),
        (t[20] = v),
        (t[21] = y))
      : (y = t[21]),
    y
  );
}
var zn, Bn, $, Vn;
function Hn() {
  return (Hn = e(() => {
    ((zn = Me()),
      Ae(),
      M(),
      N(),
      Pe(),
      _e(),
      (Bn = de()),
      T(),
      ne(),
      J(),
      i(),
      dt(),
      E(),
      Oe(),
      A(),
      xt(),
      Le(),
      be(),
      kt(),
      p(),
      R(),
      O(),
      me(),
      h(),
      Pt(),
      Bt(),
      u(),
      c(),
      gt(),
      ct(),
      Rt(),
      fn(),
      hn(),
      s(),
      Ge(),
      Zt(),
      mt(),
      Qt(),
      vn(),
      Gt(),
      jn(),
      Yt(),
      Xt(),
      ($ = ge()),
      r(),
      (Vn = F(
        async () =>
          (
            await k(
              async () => {
                let { PersonalVaultSettings: e } = await import(
                  `./settings-f811da61e98a.js`
                );
                return { PersonalVaultSettings: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]),
              import.meta.url,
            )
          ).PersonalVaultSettings,
        {
          fallback: (0, $.jsx)(Nn, {}),
          errorFallback: (0, $.jsx)(Nn, { failed: !0 }),
        },
      )));
  }))();
}
Hn();
export { Mn as CodexCloudSettings };
//# sourceMappingURL=settings-580602a991bf.js.map
