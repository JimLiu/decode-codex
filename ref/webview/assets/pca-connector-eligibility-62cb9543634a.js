const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./codex-app-home-beacon-connect-modal-f0c5d4b6be9d.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./pca-connector-action-5b619dd5f9f5.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as n,
  $un as r,
  BPt as i,
  Bvt as a,
  CW as o,
  EW as s,
  Ejt as c,
  FW as l,
  GJt as u,
  Gjt as d,
  Gvt as f,
  HMt as p,
  KJt as m,
  QMt as h,
  Qun as g,
  TE as _,
  UPt as v,
  Uz as y,
  VMt as ee,
  Wjt as te,
  YPt as b,
  ZRt as ne,
  dkt as x,
  f7t as re,
  iOt as ie,
  k7t as ae,
  kjt as oe,
  lB as se,
  lOt as ce,
  mkt as le,
  njt as ue,
  tNt as de,
  uB as fe,
  wE as pe,
  wH as me,
  xW as he,
  zPt as S,
} from "./app-shared-122c56612a72.js";
import {
  $xt as ge,
  BWt as _e,
  FFt as ve,
  GPt as ye,
  HPt as be,
  PFt as xe,
  Qxt as Se,
  UPt as C,
  WPt as w,
  aGt as Ce,
  eyn as we,
  fHt as Te,
  hHt as T,
  mHt as E,
  nyn as D,
  tSt as O,
} from "./app-initial-69cd8dbddec5.js";
import {
  Kv as k,
  dv as A,
  gv as Ee,
  h_ as j,
  hv as M,
  m_ as De,
  mv as Oe,
  qv as N,
  uv as P,
} from "./app-primary-1a9a7a89414a.js";
function ke({
  scope: e,
  accountId: t,
  userId: r,
  isAccountPending: o,
  workspaceRequestPolicy: s,
  isCurrentPresentation: c,
}) {
  let l = () => t != null && N(e, t, r) && (c?.() ?? !0);
  return (c) => {
    let u = c.action_v2;
    if (
      u.action_enum === `request_account_team_contact` ||
      u.action_enum === `request_workspace_credits`
    ) {
      if (o) return P;
      if (t == null || r == null) return A;
      if (u.action_enum === `request_workspace_credits`) {
        let o = u.credit_type ?? `credits`,
          d = e.get(ue, t);
        if (d.data == null) return d.isError ? A : P;
        let f = e.get(x).plan;
        if (
          d.data.account_user.role === `account-owner` ||
          f == null ||
          !(o === `credits` ? R : z).has(f)
        )
          return A;
        if (o === `usage_limit`) {
          if (s === void 0) return P;
          if (s != null && s.kind !== `openai_native`) return A;
        }
        return async (s, u) => {
          if (!l() || u == null) return !1;
          let d = L.get(e);
          d ?? ((d = new WeakMap()), L.set(e, d));
          let f = d.get(u.beacon);
          f ?? ((f = new Map()), d.set(u.beacon, f));
          let p = `${t}:${r}:${o}`;
          if (f.has(p)) return !1;
          f.set(p, `pending`);
          try {
            let n = e.get(de),
              i = null;
            if (
              ce(e.get(x).plan) &&
              n?.getContext().user.customIDs?.workspace_id === t &&
              ee(n, `2420641598`).get(`enable_usage_requests`, !1)
            ) {
              if (o === `credits`) i = `WORKSPACE_CREDITS_EXHAUSTED`;
              else {
                let n = e.query.getData(fe);
                if (n?.account_id === t && n.user_id === r) {
                  let e = n.spend_control?.individual_limit?.source;
                  e === `account_user_spend_controls`
                    ? (i = `INDIVIDUAL_SPEND_LIMIT_REACHED`)
                    : e === `workspace_spend_controls` &&
                      (i = `SEAT_TYPE_SPEND_LIMIT_REACHED`);
                }
              }
            }
            if (i != null)
              await a.safePost(`/accounts/{account_id}/usage_requests`, {
                parameters: { path: { account_id: t } },
                requestBody: { reason: i },
              });
            else if (
              !(
                await a.safePost(`/accounts/send_add_credits_nudge_email`, {
                  additionalHeaders: { "ChatGPT-Account-ID": t },
                  requestBody: { credit_type: o },
                })
              ).success
            )
              throw Error(`Workspace request not accepted`);
          } catch (t) {
            return (
              f.delete(p),
              l() &&
                (t instanceof oe && t.status === 429
                  ? e.get(b).info(
                      e.get(i).formatMessage({
                        id: `chatgpt.beacons.workspace_credits.toast.rate_limit`,
                        defaultMessage: `A request was sent recently. Please try again later.`,
                        description: `A workspace credit request is rate limited; this does not confirm acceptance of the current request.`,
                      }),
                    )
                  : F(e)),
              !1
            );
          }
          f.set(p, `complete`);
          let m = l();
          return (
            m &&
              (u.eventMetadata?.suppressLifecycle !== !0 &&
                !ve(u.beacon.beacon_id) &&
                n(e, be, {
                  beaconId: u.beacon.beacon_id,
                  ctaId: c.id,
                  surface:
                    u.beacon.ui_info.type === `beacon_modal_info`
                      ? C.CHATGPT_WEB_WORKSPACE_CREDITS_REQUEST_SURFACE_MODAL
                      : C.CHATGPT_WEB_WORKSPACE_CREDITS_REQUEST_SURFACE_BANNER,
                  requestType:
                    o === `usage_limit`
                      ? w.CHATGPT_WEB_WORKSPACE_CREDITS_REQUEST_TYPE_USAGE_LIMIT
                      : w.CHATGPT_WEB_WORKSPACE_CREDITS_REQUEST_TYPE_CREDITS,
                }),
              e.get(b).success(
                e.get(i).formatMessage({
                  id: `wham.sendAdminRequest.success`,
                  defaultMessage: `Request sent to your admin`,
                  description: `Confirmation that a request for more workspace capacity was sent to an administrator.`,
                }),
              )),
            { didComplete: !0, eventAccountId: t, shouldResolve: m }
          );
        };
      }
      if (u.action_enum === `request_account_team_contact`)
        return async (n, o) => {
          if (!l() || o == null || !c.id) return !1;
          let s = I.get(e);
          s ?? ((s = new WeakMap()), I.set(e, s));
          let d = s.get(o.beacon);
          d ?? ((d = new Map()), s.set(o.beacon, d));
          let f = JSON.stringify([
              t,
              r,
              c.id,
              u.campaign_id,
              u.notification_type,
            ]),
            p = d.get(f);
          if (p?.status === `pending` || p?.status === `complete`) return !1;
          (p ??
            ((p = { clientEventId: crypto.randomUUID(), status: `idle` }),
            d.set(f, p)),
            (p.status = `pending`));
          try {
            if (
              !(
                await a.safePost(`/beacons/request-account-team-contact`, {
                  additionalHeaders: { "ChatGPT-Account-ID": t },
                  requestBody: {
                    beacon_id: o.beacon.beacon_id,
                    event_cta_id: c.id,
                    campaign_id: u.campaign_id,
                    notification_type: u.notification_type,
                    client_event_id: p.clientEventId,
                  },
                })
              ).success
            )
              throw Error(`Account-team request not accepted`);
          } catch {
            return ((p.status = `idle`), l() && F(e), !1);
          }
          p.status = `complete`;
          let m = l();
          if (m) {
            let t = e.get(i),
              n;
            ((n =
              u.campaign_id === `701VU000012hNCcYAM` &&
              u.notification_type === `beacon_account_signal_smb`
                ? t.formatMessage({
                    id: `chatgpt.beacons.enterprise_work_credits.toast.smb.success`,
                    defaultMessage: `Request received. Your promotion should activate within 24–48 hours.`,
                    description: `Confirms an accepted SMB Work promotion enrollment, with activation expected later.`,
                  })
                : u.campaign_id === `701VU000012hNCcYAM`
                  ? t.formatMessage({
                      id: `chatgpt.beacons.enterprise_work_credits.toast.upmarket.success`,
                      defaultMessage: `Thanks—we’ve notified your account team. Expect follow-up with next steps.`,
                      description: `Confirms that the account team will follow up on the Work credits promotion; credits have not been granted.`,
                    })
                  : t.formatMessage({
                      id: `chatgpt.beacons.account_team_contact.toast.success.title`,
                      defaultMessage: `Request sent`,
                      description: `Confirms submission to the account team, not that anyone has read or answered it.`,
                    })),
              e.get(b).success(n));
          }
          return { didComplete: !0, eventAccountId: t, shouldResolve: m };
        };
    }
  };
}
function F(e) {
  e.get(b).danger(
    e.get(i).formatMessage({
      id: `chatgpt.beacons.account_team_contact.toast.error.title`,
      defaultMessage: `Could not send your request. Try again.`,
      description: `Error after a workspace Beacon request fails; the button remains available to retry.`,
    }),
    {
      errorAnalytics: {
        toastId: `chatgpt.beacons.account_team_contact.toast.error.title`,
      },
    },
  );
}
var I, L, R, z;
function B() {
  return (B = e(() => {
    (ye(),
      le(),
      y(),
      f(),
      xe(),
      v(),
      se(),
      S(),
      ne(),
      p(),
      h(),
      ie(),
      c(),
      k(),
      M(),
      (I = new WeakMap()),
      (L = new WeakMap()),
      (R = new Set([
        `team`,
        `self_serve_business_prolite`,
        `self_serve_business_usage_based`,
        `business`,
        `enterprise_cbp_usage_based`,
        `enterprise_cbp_automation`,
      ])),
      (z = new Set([
        ...R,
        `sci`,
        `hc`,
        `ent26`,
        `education`,
        `edu_plus`,
        `edu_pro`,
      ])));
  }))();
}
function Ae({
  scope: e,
  allowExternalActions: t,
  accountId: n,
  accountStructure: r,
  isAccountStructurePending: i,
  userId: a,
  isAccountPending: o,
  isCurrentPresentation: s,
}) {
  return (c) => {
    let l = c.action_v2,
      u =
        l.action_enum === `open_url` && l.url === `/admin/members?tab=requests`;
    if (l.action_enum !== `invite_team_members` && !u) return;
    if (!t) return A;
    if (o || i) return P;
    if (n == null || a == null || r !== `workspace`) return A;
    let d =
      l.action_enum === `invite_team_members` && l.emails?.length === 1
        ? l.emails[0]
        : void 0;
    return (t, r) => {
      if (!N(e, n, a) || !(s?.() ?? !0)) return !1;
      let i = new URL(`/admin/members`, _e);
      return (
        i.searchParams.set(`account_id`, n),
        u && i.searchParams.set(`tab`, `requests`),
        d && i.searchParams.set(`search`, d),
        D({
          href: i.toString(),
          initiator: `open_in_browser_bridge`,
          openTarget: r?.useExternalBrowser ? `external-browser` : void 0,
        })
      );
    };
  };
}
function V() {
  return (V = e(() => {
    (Ce(), we(), k(), M());
  }))();
}
function je(e, t) {
  let n = t.m3mEnabled == null ? `sunshine` : `m3m`,
    r = [[n, e]];
  return (
    n === `sunshine` &&
      t.moonshineEnabled != null &&
      t.moonshineEnabled !== e &&
      r.push([`moonshine`, e]),
    !e && t.memoryInSearchEnabled && r.push([`memory_in_search`, !1]),
    r
  );
}
function Me(e) {
  let t = e.m3mEnabled == null ? `sunshine` : `m3m`;
  return e.amphoraLocks?.[t] !== !0;
}
async function Ne(e, t, n, r) {
  let [i, ...a] = je(n, r);
  try {
    await j(e, t, i[0], i[1]);
  } catch {
    return { didComplete: !1, shouldShowSuccessToast: Promise.resolve(!1) };
  }
  return {
    didComplete: !0,
    shouldShowSuccessToast: Promise.allSettled(
      a.map(([n, r]) => j(e, t, n, r)),
    ).then((e) => {
      let t = a.findIndex(([e]) => e === `moonshine` && n && r.sunshineEnabled);
      return t === -1 || e[t]?.status === `fulfilled`;
    }),
  };
}
function Pe({
  scope: e,
  allowExternalActions: t,
  accountStructure: n,
  isAccountStructurePending: r,
  isAccountPending: a,
  isUserSettingsError: o,
  isUserSettingsLoading: s,
  isWorkspaceMemoryLoading: c,
  onMemoryUpdateError: l,
  onMemoryUpdateSuccess: u,
  trustedAccountId: d,
  userId: f,
  userSettings: p,
  userSettingsAccountId: m,
  workspaceMemoryEnabled: h,
  workspaceRequestPolicy: g,
  isCurrentPresentation: _,
}) {
  let v = ke({
      scope: e,
      accountId: d,
      userId: f,
      isAccountPending: a,
      workspaceRequestPolicy: g,
      isCurrentPresentation: _,
    }),
    y = Ae({
      scope: e,
      allowExternalActions: t,
      accountId: d,
      accountStructure: n,
      isAccountStructurePending: r,
      userId: f,
      isAccountPending: a,
      isCurrentPresentation: _,
    });
  return (t) => {
    let n = y(t);
    if (n !== void 0) return n;
    let r = v(t);
    if (r !== void 0) return r;
    if (
      t.action_v2.action_enum === `request_premium_seat` ||
      (t.action_v2.action_enum === `request_workspace_upgrade_seat` &&
        t.action_v2.seat_type === `prolite`)
    )
      return d != null && f != null && Se()
        ? () => O(e, { accountId: d, userId: f })
        : a
          ? P
          : A;
    if (t.action_v2.action_enum === `request_workspace_upgrade_seat`)
      return a
        ? P
        : d == null || f == null
          ? A
          : async () => {
              let t = () => {
                let t = e.get(E);
                return t?.accountId === d && t.userId === f;
              };
              if (!t()) return !1;
              let n = e.get(T, { accountId: d, userId: f });
              if (n.isPending) return !1;
              try {
                if (!(await n.mutateAsync())) return !1;
              } catch {
                return (
                  t() &&
                    e.get(b).danger(
                      e.get(i).formatMessage({
                        id: `chatgpt.beacons.workspace_access.toast.error`,
                        defaultMessage: `Could not send your request. Try again.`,
                        description: `Error toast when a workspace member's Beacon request for a Standard or Premium seat fails. The member can retry the button. Short title.`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `chatgpt.beacons.workspace_access.toast.error`,
                        },
                      },
                    ),
                  !1
                );
              }
              let r = t();
              return (
                r &&
                  e.get(b).success(
                    e.get(i).formatMessage({
                      id: `chatgpt.beacons.workspace_access.toast.success`,
                      defaultMessage: `Request sent`,
                      description: `Success toast after a workspace member requests a Standard or Premium seat from a Beacon. Confirms submission for administrator approval, not that access was granted. Short title.`,
                    }),
                  ),
                { didComplete: !0, eventAccountId: d, shouldResolve: r }
              );
            };
    if (t.action_v2.action_enum === `update_user_personalization_setting`)
      return a
        ? P
        : d == null
          ? A
          : c
            ? P
            : h
              ? m == null || s
                ? P
                : m !== d || o || p == null || !Me(p)
                  ? A
                  : Fe({
                      scope: e,
                      memoryAction: t.action_v2,
                      onMemoryUpdateError: l,
                      onMemoryUpdateSuccess: u,
                      trustedAccountId: d,
                      userSettings: p,
                    })
              : A;
  };
}
function Fe({
  scope: e,
  memoryAction: t,
  onMemoryUpdateError: n,
  onMemoryUpdateSuccess: r,
  trustedAccountId: i,
  userSettings: a,
}) {
  return async () => {
    let o = await Ne(e, i, t.memory_enabled, a);
    if (!o.didComplete) return (n(), !1);
    let s = t.success_toast_message?.trim();
    return (
      s &&
        o.shouldShowSuccessToast.then((e) => {
          e && r(s);
        }),
      !0
    );
  };
}
function H() {
  return (H = e(() => {
    (Te(), v(), ge(), S(), De(), B(), M(), V());
  }))();
}
var U;
function W() {
  return (W = e(() => {
    (pe(),
      r(),
      (U = _(
        async () =>
          (
            await g(
              async () => {
                let { CodexAppHomeBeaconConnectModal: e } = await import(
                  `./codex-app-home-beacon-connect-modal-f0c5d4b6be9d.js`
                );
                return { CodexAppHomeBeaconConnectModal: e };
              },
              __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
              import.meta.url,
            )
          ).CodexAppHomeBeaconConnectModal,
        { propagateLoadError: !0 },
      )));
  }))();
}
function G({ actionItems: e, context: t, referencedActionIds: n, variant: r }) {
  if (r === `takeover`)
    return (e.length !== 1 && e.length !== 2) ||
      e[0]?.type !== `primary` ||
      (e.length === 2 && e[1]?.type !== `secondary`)
      ? {
          status: `unsupported`,
          diagnostic: {
            actionEnum: `unknown`,
            actionId: e[0]?.id ?? `unknown`,
            reason: `invalid_takeover_actions`,
          },
        }
      : K(e, t, r);
  if (n != null) return Ie(e, n, t, r);
  let i = r === `inline` ? e.slice(0, 3) : e;
  if (r === `inline`) return K(i, t, r);
  let a = i.find(
    (e) => e.type === `copy` && e.action_v2.action_enum === `copy_to_clipboard`,
  );
  if (a != null) return K([a], t, r);
  let o = i.find((e) => e.action_v2.action_enum === `dropdown`);
  return K(o == null ? i : [o], t, r);
}
function Ie(e, t, n, r) {
  return K(
    t.map((t) => e.find((e) => e.id === t) ?? t),
    n,
    r,
    !0,
  );
}
function K(e, t, n, r = !1) {
  let i = !1,
    a = !1;
  for (let o of e) {
    if (typeof o == `string`)
      return {
        status: `unsupported`,
        diagnostic: {
          actionEnum: `unknown`,
          actionId: o,
          reason: `missing_referenced_action`,
        },
      };
    let e = q(o, t, n, !1, r);
    if (e.status === `unsupported`) return e;
    (e.status === `pending` && (i = !0),
      e.status === `unavailable` && (a = !0));
  }
  return i
    ? { status: `pending` }
    : a
      ? { status: `unavailable` }
      : { status: `supported` };
}
function q(e, t, n, r, i = !1) {
  let a = e.action_v2.action_enum ?? `unknown`;
  if (!i && !Ee(e)) return J(e, a, `missing_label`);
  if (e.action_v2.action_enum === `dropdown`) {
    if (r) return J(e, a, `nested_dropdown`);
    if (n === `inline` || n === `takeover`)
      return J(e, a, `unsupported_dropdown`);
    if (e.action_v2.items.length === 0) return J(e, a, `empty_dropdown`);
    let i = !1,
      o = !1;
    for (let r of e.action_v2.items) {
      let e = q(r, t, n, !0);
      if (e.status === `unsupported`) return e;
      (e.status === `pending` && (i = !0),
        e.status === `unavailable` && (o = !0));
    }
    return i
      ? { status: `pending` }
      : o
        ? { status: `unavailable` }
        : { status: `supported` };
  }
  let o = Oe(e, t);
  return o === `pending`
    ? { status: `pending` }
    : o === `unavailable`
      ? { status: `unavailable` }
      : o === `supported`
        ? { status: `supported` }
        : J(e, a, `missing_handler`);
}
function J(e, t, n) {
  return {
    status: `unsupported`,
    diagnostic: { actionEnum: t, actionId: e.id, reason: n },
  };
}
function Y() {
  return (Y = e(() => {
    M();
  }))();
}
function X(e) {
  return (0, Z.default)(
    e.flatMap(({ action_v2: e }) =>
      e.action_enum === `open_pca_connector_auth_modal`
        ? [e.connector_id]
        : e.action_enum === `dropdown`
          ? X(e.items)
          : [],
    ),
  ).sort();
}
var Z, Q;
function $() {
  return ($ = e(() => {
    ((Z = t(me(), 1)),
      re(),
      l(),
      m(),
      d(),
      (Q = ae(u, (e, { scope: t }) => ({
        enabled: e.length > 0,
        queryFn: async () => {
          let n = await Promise.all(
            e.map((e) => t.queryClient.fetchQuery({ ...o(e), retry: !1 })),
          );
          return new Set(
            e.filter((e, t) => {
              let r = n[t];
              return (
                r != null &&
                r.status !== `DISABLED_BY_ADMIN` &&
                he(r) &&
                s(r) !== `UNSUPPORTED`
              );
            }),
          );
        },
        queryKey: [`chatgpt-beacon`, `pca-connector-eligibility`, e],
        retry: !1,
        staleTime: te.FIVE_MINUTES,
      }))));
  }))();
}
export {
  Y as a,
  Pe as c,
  G as i,
  H as l,
  $ as n,
  U as o,
  Q as r,
  W as s,
  X as t,
};
//# sourceMappingURL=pca-connector-eligibility-62cb9543634a.js.map
