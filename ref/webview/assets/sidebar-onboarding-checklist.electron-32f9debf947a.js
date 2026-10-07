const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./external-agent-config-import-flow-8220bcaebebc.js",
      "./app-shared-122c56612a72.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
    ]),
) => i.map((i) => d[i]);
import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Rt as t,
  $k as n,
  $un as r,
  AGt as i,
  Am as a,
  BMt as o,
  BT as s,
  D9t as c,
  DT as l,
  Dqt as u,
  Dtn as d,
  EU as f,
  FE as p,
  FG as m,
  FU as h,
  Fd as g,
  GJt as _,
  HMt as v,
  Hcn as y,
  IE as b,
  IT as x,
  Id as S,
  Iot as C,
  KJt as w,
  KMt as T,
  KNt as E,
  L7t as D,
  LE as O,
  Lot as k,
  ME as ee,
  MGt as A,
  MKt as j,
  MS as M,
  NGt as N,
  NS as te,
  Nin as ne,
  O5t as P,
  OS as re,
  Oin as F,
  Otn as ie,
  P7t as I,
  PE as L,
  PG as R,
  Qun as z,
  RE as B,
  Rin as ae,
  Rk as oe,
  Stn as V,
  UPt as se,
  Ucn as H,
  VMt as U,
  WMt as ce,
  Xrt as W,
  YMt as le,
  YPt as ue,
  YS as de,
  ZA as fe,
  ZRt as pe,
  Zrt as me,
  _7t as G,
  b9t as he,
  cC as ge,
  cfn as _e,
  eA as ve,
  eln as K,
  f7t as q,
  gC as ye,
  ij as be,
  jGt as xe,
  jM as Se,
  jm as Ce,
  k7t as we,
  kS as Te,
  lS as Ee,
  m7t as De,
  my as Oe,
  oC as ke,
  pC as Ae,
  py as je,
  qMt as Me,
  rJt as Ne,
  sfn as J,
  tC as Pe,
  tJt as Fe,
  uS as Ie,
  vYt as Le,
  xtn as Re,
  y7t as Y,
  zT as ze,
  zk as Be,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as Ve,
  $jt as He,
  Aon as Ue,
  B0t as We,
  Bmt as Ge,
  EMt as Ke,
  Eon as qe,
  Fon as Je,
  Hpt as Ye,
  Ion as Xe,
  JRt as Ze,
  KRt as Qe,
  Kjt as $e,
  Mmt as et,
  Non as tt,
  OLt as nt,
  Omt as rt,
  Qjt as X,
  Qpt as it,
  TMt as at,
  Ujt as ot,
  Upt as st,
  Urt as ct,
  Vpt as lt,
  Vrt as ut,
  Won as dt,
  Wpt as ft,
  Xpt as pt,
  YLn as mt,
  Yjt as ht,
  Zjt as gt,
  Zpt as _t,
  _Mt as vt,
  _Zt as yt,
  _mt as bt,
  bMt as xt,
  cMt as St,
  d5 as Ct,
  dMt as wt,
  eMt as Tt,
  emt as Et,
  f5 as Dt,
  fMt as Ot,
  g5 as kt,
  gMt as At,
  gmt as jt,
  hMt as Mt,
  hb as Nt,
  iMt as Pt,
  jmt as Ft,
  kLt as It,
  kon as Lt,
  lMt as Rt,
  mMt as zt,
  mb as Bt,
  mht as Vt,
  nMt as Ht,
  nRn as Ut,
  nZ as Wt,
  nmt as Gt,
  omt as Kt,
  pMt as qt,
  pht as Jt,
  q0t as Yt,
  qRt as Xt,
  rIt as Zt,
  rMt as Qt,
  rmt as $t,
  sMt as en,
  smt as tn,
  tZ as nn,
  u5 as rn,
  uMt as an,
  v5 as on,
  vMt as sn,
  vZt as cn,
  wMt as ln,
  y5 as un,
  yMt as dn,
  zmt as fn,
} from "./app-initial-69cd8dbddec5.js";
import { cg as pn, lg as mn } from "./app-primary-1a9a7a89414a.js";
import {
  a as hn,
  n as gn,
  o as _n,
  r as vn,
  t as yn,
} from "./onboarding-mail-provider-bb5054e2574b.js";
import {
  C as bn,
  T as xn,
  a as Sn,
  c as Cn,
  d as wn,
  f as Tn,
  m as En,
  o as Dn,
  v as On,
} from "./sidebar-onboarding-checklist-task-config-1c0714177e39.js";
import {
  _t as kn,
  at as An,
  ct as jn,
  d as Mn,
  dt as Nn,
  ft as Pn,
  ht as Fn,
  i as In,
  it as Ln,
  l as Rn,
  lt as zn,
  mt as Bn,
  n as Vn,
  pt as Hn,
  r as Un,
  rt as Wn,
  s as Gn,
  t as Kn,
  ut as qn,
} from "./use-imported-setup-opportunity-a80eef2e136c.js";
function Jn({
  scope: e,
  accountId: t,
  detectedClaudeImportItems: n,
  importSessionLimits: r,
  intl: i,
  item: a,
  restoreFocus: o,
  startNewConversation: s,
  statsigClient: c,
  navigateToLocalConversation: l,
}) {
  switch (a.action) {
    case `create_project`:
      return (
        document.querySelector(Fe.sidebarProjectCreate)?.click(),
        Promise.resolve()
      );
    case `import_claude`:
      return n.length === 0 || it()
        ? Promise.resolve()
        : z(
            async () => {
              let { openExternalAgentImport: e } = await import(
                `./external-agent-config-import-flow-8220bcaebebc.js`
              );
              return { openExternalAgentImport: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5]),
            import.meta.url,
          )
            .then(async ({ openExternalAgentImport: n }) => {
              let i = {
                  hostId: u,
                  includeHome: !0,
                  providers: Kt(!1),
                  sessionLimits: r,
                },
                a = [..._t(i), `cached`];
              await e.queryClient.cancelQueries({ queryKey: a, exact: !0 });
              let { items: s } = await e.queryClient.fetchQuery({
                queryKey: a,
                queryFn: () => pt({ ...i, cache: `refresh` }),
                staleTime: 0,
              });
              await n(e, {
                hostId: u,
                items: s,
                onImportSuccess: () => {
                  ht(e, t, `claude_import`);
                },
                restoreFocus: o,
                sessionLimits: r,
                source: `onboarding_checklist`,
              });
            })
            .catch(() => void 0);
    case `enable_notifications`: {
      let n = X(e.get(an), t),
        r = e.get(Ot, t);
      return (
        !Pt(n, `enable_notifications`) &&
          r == null &&
          (qt(e, t), e.set(xn, !0)),
        Xn(e),
        Promise.resolve()
      );
    }
    case `start_prompt`: {
      let n = Hn(a, i),
        r = jn(a),
        o = a.pluginMentions?.map(({ pluginId: e }) => e),
        d =
          a.isAutoSubmitEnabled !== !1 &&
          U(c, `1984032627`).get(`prompt_action`, null) === `submit`,
        f = d && U(c, `3470175389`).get(`completion_mode`, null) === `tool`,
        p = f
          ? X(e.get(an), t)?.items.find((e) => e.id === a.id && Ke(e))?.threadId
          : void 0;
      return p == null
        ? d
          ? Yn(e, {
              elicitationPluginIds: o,
              instructions: r,
              prompt: n,
              shouldCompleteWithTool: f,
              title:
                typeof a.message == `string`
                  ? a.message
                  : i.formatMessage(a.message),
            })
              .then(async (r) => {
                if (r.status !== `created`) throw Qe(e, r);
                let i = r.conversationId;
                f && St(e, t, a.id, i);
                let o = Qe(e, r);
                if (o != null) throw (l(i), o);
                try {
                  await $e(e, u, i, {
                    request: {
                      turnTrigger: `onboarding_checklist`,
                      threadId: i,
                      input: [{ type: `text`, text: n, text_elements: [] }],
                      serviceTier: await Vt(e, u, null),
                    },
                  });
                } catch (n) {
                  throw (
                    f && St(e, t, a.id, void 0),
                    await ct({
                      scope: e,
                      archived: !0,
                      hostId: u,
                      threadId: i,
                    }).catch(() => void 0),
                    n
                  );
                }
                let s = e.get(Se, i)?.at(-1)?.turnId;
                (s != null && xt(e, a.id, i, s), f || ht(e, t, a.id), l(i));
              })
              .catch((t) => {
                e.get(ue).danger(pn(t, i), {
                  errorAnalytics: {
                    toastId: `sidebarOnboardingChecklistActions.startSidebarOnboardingChecklistItem`,
                  },
                });
              })
          : (Ut(e, `work`),
            s({
              activeProject: null,
              prefillComposerMode: `local`,
              prefillPrompt: n,
              sidebarOnboardingChecklistCompletionOnSubmit: {
                accountId: t,
                additionalDeveloperInstructions: r,
                itemId: a.id,
                elicitationPluginIds: o,
              },
            }),
            Promise.resolve())
        : (l(p), Promise.resolve());
    }
  }
}
async function Yn(
  e,
  {
    elicitationPluginIds: t,
    instructions: n,
    prompt: r,
    shouldCompleteWithTool: i,
    title: a,
  },
) {
  let o = await yt([`~`], { prompt: r });
  if (o.cwd == null) throw Error(`Missing projectless thread cwd`);
  let s = i
    ? `After the requested outcome has genuinely been delivered, you MUST call ${Bt} with {"outcome":"completed"} before writing the final response. This tool call is required even if the user requests an exact final response; it does not change the final-response text. If the task ran but could not achieve its result, call it with {"outcome":"not_completed"}. Do not call it when work only started, execution failed, or a required app or plugin is not connected.`
    : void 0;
  return Ze(e, u, {
    additionalDeveloperInstructions:
      [n, s].filter(Boolean).join(`

`) || void 0,
    collaborationMode: null,
    config:
      t == null || t.length === 0
        ? void 0
        : {
            [he]: !0,
            "features.auth_elicitation": !0,
            "features.tool_suggest": !0,
            "tool_suggest.discoverables": t.map((e) => ({
              type: `plugin`,
              id: e,
            })),
          },
    cwd: o.cwd,
    initialTitle: a,
    input: [],
    projectlessOutputDirectory: o.projectlessOutputDirectory,
    serviceTier: await Vt(e, u, null),
    skipAutoTitleGeneration: !0,
    threadSource: `onboarding_checklist`,
    threadStartKind: i ? `sidebar_onboarding_checklist` : void 0,
    useAppServerPermissionDefault: !0,
    workspaceKind: `projectless`,
    workspaceRoots: o.workspaceRoots,
  });
}
function Xn(e) {
  n.systemPermissions
    ?.openNotificationSettings()
    .finally(() => {
      e.set(xn, !1);
    })
    .catch(() => void 0);
}
function Zn() {
  return (Zn = e(() => {
    (Le(),
      Nt(),
      c(),
      ut(),
      Ne(),
      fe(),
      Xt(),
      ot(),
      Jt(),
      mn(),
      mt(),
      se(),
      Et(),
      tn(),
      cn(),
      ve(),
      E(),
      v(),
      at(),
      Bn(),
      At(),
      Tt(),
      bn(),
      On(),
      r());
  }))();
}
function Qn(e) {
  let t = (0, $n.c)(4),
    { appPlugin: n, className: r, entry: i } = e,
    a = i.option.Icon,
    o;
  return (
    t[0] !== a || t[1] !== n || t[2] !== r
      ? ((o = (0, er.jsx)(a, { appPlugin: n, className: r })),
        (t[0] = a),
        (t[1] = n),
        (t[2] = r),
        (t[3] = o))
      : (o = t[3]),
    o
  );
}
var $n, er;
function tr() {
  return (tr = e(() => {
    (($n = J()), (er = K()));
  }))();
}
function nr(e) {
  let t = (0, ar.c)(5),
    { installedPlugins: n, mailProvider: r, snapshot: i, task: a } = e,
    o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== i || t[3] !== a
      ? ((o =
          i == null
            ? (0, Z.jsx)(rr, { installedPlugins: n, mailProvider: r, task: a })
            : (0, Z.jsx)(ir, {
                installedPlugins: n,
                mailProvider: r,
                snapshot: i,
                task: a,
              })),
        (t[0] = n),
        (t[1] = r),
        (t[2] = i),
        (t[3] = a),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function rr(e) {
  let t = (0, ar.c)(21),
    { installedPlugins: n, mailProvider: r, task: i } = e,
    a = ae(),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = { disableExposureLog: !0 }), (t[0] = o))
    : (o = t[0]);
  let s = An(o),
    c,
    l,
    u,
    d,
    f;
  if (t[1] !== s || t[2] !== n || t[3] !== a || t[4] !== r || t[5] !== i) {
    f = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((l = Gn(i, s, a.locale, r)), l == null)) {
        f = null;
        break bb0;
      }
      let e = Mn(l) ? l.pluginName : null;
      ((c = e == null ? null : (n.find((t) => t.plugin.name === e) ?? null)),
        (u = l.option.label),
        (d = a.formatMessage(u)));
    }
    ((t[1] = s),
      (t[2] = n),
      (t[3] = a),
      (t[4] = r),
      (t[5] = i),
      (t[6] = c),
      (t[7] = l),
      (t[8] = u),
      (t[9] = d),
      (t[10] = f));
  } else ((c = t[6]), (l = t[7]), (u = t[8]), (d = t[9]), (f = t[10]));
  if (f !== Symbol.for(`react.early_return_sentinel`)) return f;
  let p = d,
    m;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, Z.jsx)(O, {
        className: `mt-0.5 shrink-0 text-default`,
        asset: g,
      })),
      (t[11] = m))
    : (m = t[11]);
  let h;
  t[12] === u
    ? (h = t[13])
    : ((h = (0, Z.jsx)(`span`, {
        className: `min-w-0 flex-1 text-sm leading-5 text-tertiary line-through`,
        children: (0, Z.jsx)(ne, { ...u }),
      })),
      (t[12] = u),
      (t[13] = h));
  let _;
  t[14] !== c || t[15] !== l
    ? ((_ = (0, Z.jsx)(Qn, {
        appPlugin: c,
        className: `mt-0.5 size-4 shrink-0 object-contain opacity-40`,
        entry: l,
      })),
      (t[14] = c),
      (t[15] = l),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  return (
    t[17] !== p || t[18] !== h || t[19] !== _
      ? ((v = (0, Z.jsxs)(`button`, {
          type: `button`,
          "aria-label": p,
          "aria-pressed": !0,
          className: `flex cursor-default items-start gap-2 sidebar-item p-1.5 text-start`,
          disabled: !0,
          children: [m, h, _],
        })),
        (t[17] = p),
        (t[18] = h),
        (t[19] = _),
        (t[20] = v))
      : (v = t[20]),
    v
  );
}
function ir(e) {
  let t = (0, ar.c)(19),
    { installedPlugins: n, mailProvider: r, snapshot: i, task: a } = e,
    o;
  t[0] !== n || t[1] !== i.iconAppId
    ? ((o =
        i.iconAppId == null
          ? null
          : (n.find((e) => e.plugin.name === i.iconAppId) ?? null)),
      (t[0] = n),
      (t[1] = i.iconAppId),
      (t[2] = o))
    : (o = t[2]);
  let s = o,
    c;
  t[3] !== r || t[4] !== i.iconAppId || t[5] !== a
    ? ((c = i.iconAppId == null ? Gn(a, Wn, `en`, r) : null),
      (t[3] = r),
      (t[4] = i.iconAppId),
      (t[5] = a),
      (t[6] = c))
    : (c = t[6]);
  let l = c,
    u;
  t[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, Z.jsx)(O, {
        className: `mt-0.5 shrink-0 text-default`,
        asset: g,
      })),
      (t[7] = u))
    : (u = t[7]);
  let d;
  t[8] === i.label
    ? (d = t[9])
    : ((d = (0, Z.jsx)(`span`, {
        className: `min-w-0 flex-1 text-sm leading-5 text-tertiary line-through`,
        children: i.label,
      })),
      (t[8] = i.label),
      (t[9] = d));
  let f;
  t[10] !== s?.logoDarkPath ||
  t[11] !== s?.logoPath ||
  t[12] !== l ||
  t[13] !== i.iconAppId
    ? ((f =
        i.iconAppId == null
          ? l == null
            ? null
            : (0, Z.jsx)(Qn, {
                appPlugin: null,
                className: `mt-0.5 size-4 shrink-0 object-contain opacity-40`,
                entry: l,
              })
          : (0, Z.jsx)(nt, {
              alt: ``,
              className: `mt-0.5 size-4 shrink-0 object-contain opacity-40`,
              knownAppId: i.iconAppId,
              logoDarkUrl: s?.logoDarkPath,
              logoUrl: s?.logoPath,
              fallback: (0, Z.jsx)(O, {
                className: `mt-0.5 shrink-0 opacity-40`,
                "aria-hidden": !1,
                asset: me,
              }),
            })),
      (t[10] = s?.logoDarkPath),
      (t[11] = s?.logoPath),
      (t[12] = l),
      (t[13] = i.iconAppId),
      (t[14] = f))
    : (f = t[14]);
  let p;
  return (
    t[15] !== i.label || t[16] !== d || t[17] !== f
      ? ((p = (0, Z.jsxs)(`button`, {
          type: `button`,
          "aria-label": i.label,
          "aria-pressed": !0,
          className: `flex cursor-default items-start gap-2 sidebar-item p-1.5 text-start`,
          disabled: !0,
          children: [u, d, f],
        })),
        (t[15] = i.label),
        (t[16] = d),
        (t[17] = f),
        (t[18] = p))
      : (p = t[18]),
    p
  );
}
var ar, Z;
function or() {
  return (or = e(() => {
    ((ar = J()), S(), W(), F(), It(), B(), Ln(), tr(), Rn(), (Z = K()));
  }))();
}
function sr(e) {
  let t = (0, cr.c)(21),
    {
      isCompleted: n,
      isLoading: r,
      isDisabled: i,
      label: a,
      reducedMotion: o,
      trailingIcon: s,
      onClick: c,
    } = e,
    u = i
      ? `cursor-default`
      : `cursor-interaction hover:bg-primary-ghost-hover`,
    d;
  t[0] === u
    ? (d = t[1])
    : ((d = y(
        `sidebar-item flex w-full items-start gap-2 p-1.5 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border`,
        u,
      )),
      (t[0] = u),
      (t[1] = d));
  let f = !o && `position`,
    m;
  t[2] !== n || t[3] !== r
    ? ((m = r
        ? (0, lr.jsx)(p, {
            className: `icon-xs scale-[1.2]`,
            containerClassName: `mt-0.5 shrink-0 text-tertiary`,
          })
        : (0, lr.jsx)(O, {
            className: y(
              `mt-0.5 shrink-0`,
              n ? `text-default` : `text-tertiary`,
            ),
            asset: n ? g : je,
          })),
      (t[2] = n),
      (t[3] = r),
      (t[4] = m))
    : (m = t[4]);
  let h = n && `text-tertiary line-through`,
    _;
  t[5] === h
    ? (_ = t[6])
    : ((_ = y(`min-w-0 flex-1 text-sm leading-5`, h)), (t[5] = h), (t[6] = _));
  let v;
  t[7] !== a || t[8] !== _
    ? ((v = (0, lr.jsx)(`span`, { className: _, children: a })),
      (t[7] = a),
      (t[8] = _),
      (t[9] = v))
    : (v = t[9]);
  let b;
  return (
    t[10] !== n ||
    t[11] !== i ||
    t[12] !== r ||
    t[13] !== a ||
    t[14] !== c ||
    t[15] !== d ||
    t[16] !== f ||
    t[17] !== m ||
    t[18] !== v ||
    t[19] !== s
      ? ((b = (0, lr.jsxs)(V.button, {
          type: `button`,
          "aria-label": a,
          "aria-busy": r,
          "aria-pressed": n,
          className: d,
          disabled: i,
          layout: f,
          transition: l,
          onClick: c,
          children: [m, v, s],
        })),
        (t[10] = n),
        (t[11] = i),
        (t[12] = r),
        (t[13] = a),
        (t[14] = c),
        (t[15] = d),
        (t[16] = f),
        (t[17] = m),
        (t[18] = v),
        (t[19] = s),
        (t[20] = b))
      : (b = t[20]),
    b
  );
}
var cr, lr;
function ur() {
  return (ur = e(() => {
    ((cr = J()), S(), Oe(), H(), Re(), B(), b(), x(), (lr = K()));
  }))();
}
function dr(e) {
  let t = (0, fr.c)(20),
    {
      appByAmbientSuggestionAppId: n,
      className: r,
      installedPlugins: i,
      item: a,
    } = e,
    o,
    s,
    c,
    l,
    u,
    d;
  if (t[0] !== n || t[1] !== i || t[2] !== a) {
    d = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      if (((s = zn(a)), s == null)) {
        d = null;
        break bb0;
      }
      ((c = i?.find((e) => e.plugin.name === s)),
        (o = nt),
        (l = ``),
        (u = n?.get(s)));
    }
    ((t[0] = n),
      (t[1] = i),
      (t[2] = a),
      (t[3] = o),
      (t[4] = s),
      (t[5] = c),
      (t[6] = l),
      (t[7] = u),
      (t[8] = d));
  } else
    ((o = t[3]), (s = t[4]), (c = t[5]), (l = t[6]), (u = t[7]), (d = t[8]));
  if (d !== Symbol.for(`react.early_return_sentinel`)) return d;
  let f = c?.composerIconPath ?? c?.logoDarkPath,
    p = c?.composerIconPath ?? c?.logoPath,
    m;
  t[9] === r
    ? (m = t[10])
    : ((m = (0, pr.jsx)(Ee, { "aria-hidden": !0, className: r })),
      (t[9] = r),
      (t[10] = m));
  let h;
  return (
    t[11] !== o ||
    t[12] !== s ||
    t[13] !== r ||
    t[14] !== l ||
    t[15] !== u ||
    t[16] !== f ||
    t[17] !== p ||
    t[18] !== m
      ? ((h = (0, pr.jsx)(o, {
          alt: l,
          appInfo: u,
          className: r,
          knownAppId: s,
          logoDarkUrl: f,
          logoUrl: p,
          fallback: m,
        })),
        (t[11] = o),
        (t[12] = s),
        (t[13] = r),
        (t[14] = l),
        (t[15] = u),
        (t[16] = f),
        (t[17] = p),
        (t[18] = m),
        (t[19] = h))
      : (h = t[19]),
    h
  );
}
var fr, pr;
function mr() {
  return (mr = e(() => {
    ((fr = J()), It(), Ie(), Bn(), (pr = K()));
  }))();
}
function hr(e, n) {
  let r = (0, gr.c)(4),
    a,
    o;
  (r[0] !== n || r[1] !== e
    ? ((a = () => {
        if (n == null) {
          t(e, xe, {
            action: i.CODEX_SIDEBAR_ONBOARDING_CHECKLIST_ACTION_IMPRESSION,
          });
          return;
        }
        t(e, N, {
          action: A.CODEX_SIDEBAR_ONBOARDING_CHECKLIST_ITEM_ACTION_IMPRESSION,
          itemId: n,
        });
      }),
      (o = [n, e]),
      (r[0] = n),
      (r[1] = e),
      (r[2] = a),
      (r[3] = o))
    : ((a = r[2]), (o = r[3])),
    (0, _r.useEffect)(a, o));
}
var gr, _r;
function vr() {
  return (vr = e(() => {
    ((gr = J()), j(), (_r = _e()), pe());
  }))();
}
function yr(e) {
  let t = (0, br.c)(15),
    {
      installedPlugins: n,
      isCompleted: r,
      isLoading: i,
      item: a,
      label: o,
      reducedMotion: s,
      onClick: c,
    } = e;
  hr(De(_), a.id);
  let l;
  t[0] === a ? (l = t[1]) : ((l = zn(a)), (t[0] = a), (t[1] = l));
  let u = l,
    d = r && a.action !== `enable_notifications`,
    f;
  t[2] !== u || t[3] !== n || t[4] !== r || t[5] !== a
    ? ((f =
        u == null
          ? null
          : (0, xr.jsx)(dr, {
              className: y(`mt-0.5 size-4 shrink-0`, r && `opacity-40`),
              installedPlugins: n,
              item: a,
            })),
      (t[2] = u),
      (t[3] = n),
      (t[4] = r),
      (t[5] = a),
      (t[6] = f))
    : (f = t[6]);
  let p;
  return (
    t[7] !== r ||
    t[8] !== d ||
    t[9] !== i ||
    t[10] !== o ||
    t[11] !== c ||
    t[12] !== s ||
    t[13] !== f
      ? ((p = (0, xr.jsx)(sr, {
          isCompleted: r,
          isLoading: i,
          isDisabled: d,
          label: o,
          reducedMotion: s,
          onClick: c,
          trailingIcon: f,
        })),
        (t[7] = r),
        (t[8] = d),
        (t[9] = i),
        (t[10] = o),
        (t[11] = c),
        (t[12] = s),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
var br, xr;
function Sr() {
  return (Sr = e(() => {
    ((br = J()), H(), q(), ur(), w(), mr(), Bn(), vr(), (xr = K()));
  }))();
}
function Cr(e) {
  let t = (0, wr.c)(64),
    {
      children: n,
      beforeHeader: r,
      title: i,
      titleButtonRef: o,
      collapsed: s,
      completedCount: c,
      totalCount: l,
      reducedMotion: u,
      onToggleCollapsed: f,
      onDismiss: p,
    } = e,
    m = ae(),
    h;
  t[0] !== c || t[1] !== l
    ? ((h = Math.round((c / l) * 100)), (t[0] = c), (t[1] = l), (t[2] = h))
    : (h = t[2]);
  let g = h,
    _;
  t[3] !== s || t[4] !== m
    ? ((_ = m.formatMessage(
        s
          ? {
              id: `sidebarOnboardingChecklist.expandChecklist`,
              defaultMessage: `Expand checklist`,
              description: `Accessible label for expanding the onboarding checklist`,
            }
          : {
              id: `sidebarOnboardingChecklist.collapseChecklist`,
              defaultMessage: `Collapse checklist`,
              description: `Accessible label for collapsing the onboarding checklist`,
            },
      )),
      (t[3] = s),
      (t[4] = m),
      (t[5] = _))
    : (_ = t[5]);
  let v = _,
    b;
  t[6] !== c || t[7] !== m || t[8] !== l
    ? ((b = m.formatMessage(
        {
          id: `sidebarOnboardingChecklist.progressCountAriaLabel`,
          defaultMessage: `Onboarding progress: {progressCount} of {totalCount}`,
          description: `Accessible label for the onboarding checklist progress`,
        },
        { progressCount: c, totalCount: l },
      )),
      (t[6] = c),
      (t[7] = m),
      (t[8] = l),
      (t[9] = b))
    : (b = t[9]);
  let x = b,
    S;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = y(
        `ease-basic grid w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-1 transition-all duration-basic motion-reduce:transition-none`,
      )),
      (t[10] = S))
    : (S = t[10]);
  let w = s ? `col-span-full pe-8` : `col-start-1 ps-1`,
    T;
  t[11] === w
    ? (T = t[12])
    : ((T = y(
        `row-start-1 flex min-w-0 cursor-interaction items-center gap-2 text-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-border`,
        w,
      )),
      (t[11] = w),
      (t[12] = T));
  let E = !s,
    D;
  t[13] !== s || t[14] !== x || t[15] !== g || t[16] !== u
    ? ((D = s
        ? (0, Q.jsx)(`span`, {
            "aria-label": x,
            "aria-valuemin": 0,
            "aria-valuemax": 100,
            "aria-valuenow": g,
            className: `inline-flex size-3.5 shrink-0 items-center justify-center text-tertiary`,
            role: `progressbar`,
            children: (0, Q.jsx)(re, {
              animateOnMount: !0,
              percent: g,
              progressClassName: `text-codex-icon`,
              reducedMotion: u,
              size: 14,
              transitionDurationMs: 300,
            }),
          })
        : null),
      (t[13] = s),
      (t[14] = x),
      (t[15] = g),
      (t[16] = u),
      (t[17] = D))
    : (D = t[17]);
  let O;
  t[18] === i
    ? (O = t[19])
    : ((O = (0, Q.jsx)(on, { className: `truncate`, children: i })),
      (t[18] = i),
      (t[19] = O));
  let k;
  t[20] !== f ||
  t[21] !== T ||
  t[22] !== E ||
  t[23] !== D ||
  t[24] !== O ||
  t[25] !== i ||
  t[26] !== o
    ? ((k = (0, Q.jsxs)(`button`, {
        ref: o,
        type: `button`,
        className: T,
        "aria-label": i,
        "aria-expanded": E,
        onClick: f,
        children: [D, O],
      })),
      (t[20] = f),
      (t[21] = T),
      (t[22] = E),
      (t[23] = D),
      (t[24] = O),
      (t[25] = i),
      (t[26] = o),
      (t[27] = k))
    : (k = t[27]);
  let A;
  t[28] !== c || t[29] !== l
    ? ((A = (0, Q.jsx)(`span`, {
        className: `pointer-events-none col-start-2 row-start-1 justify-self-end pe-1 text-xs leading-5 font-normal text-tertiary tabular-nums group-hover:opacity-0 group-has-[[data-state=open]]:opacity-0`,
        children: (0, Q.jsx)(ne, {
          id: `sidebarOnboardingChecklist.progressCount`,
          defaultMessage: `{progressCount} of {totalCount}`,
          description: `Progress text for the onboarding checklist`,
          values: { progressCount: c, totalCount: l },
        }),
      })),
      (t[28] = c),
      (t[29] = l),
      (t[30] = A))
    : (A = t[30]);
  let j;
  t[31] !== s || t[32] !== m || t[33] !== p
    ? ((j = s
        ? null
        : (0, Q.jsx)(ke, {
            align: `start`,
            contentWidth: `sm`,
            triggerButton: (0, Q.jsx)(a, {
              label: m.formatMessage({
                id: `sidebarOnboardingChecklist.checklistActions`,
                defaultMessage: `Checklist actions`,
                description: `Accessible label for the onboarding checklist actions menu`,
              }),
              size: `xs`,
            }),
            children: (0, Q.jsx)(ge.Item, {
              leftIconAsset: C,
              onSelect: p,
              children: (0, Q.jsx)(ne, {
                id: `sidebarOnboardingChecklist.hideSetup`,
                defaultMessage: `Hide setup`,
                description: `Menu item label for hiding setup from the sidebar`,
              }),
            }),
          })),
      (t[31] = s),
      (t[32] = m),
      (t[33] = p),
      (t[34] = j))
    : (j = t[34]);
  let N = !s,
    te = s && `-rotate-90`,
    P;
  t[35] === te
    ? (P = t[36])
    : ((P = y(
        `ease-basic icon-2xs transition-transform duration-basic motion-reduce:transition-none`,
        te,
      )),
      (t[35] = te),
      (t[36] = P));
  let F;
  t[37] === P
    ? (F = t[38])
    : ((F = (0, Q.jsx)(M, { "aria-hidden": !0, className: P })),
      (t[37] = P),
      (t[38] = F));
  let ie;
  t[39] !== f || t[40] !== N || t[41] !== F || t[42] !== v
    ? ((ie = (0, Q.jsx)(ee, {
        "aria-label": v,
        "aria-expanded": N,
        className: `size-6 rounded-md`,
        color: `ghost`,
        size: `icon`,
        uniform: !0,
        onClick: f,
        children: F,
      })),
      (t[39] = f),
      (t[40] = N),
      (t[41] = F),
      (t[42] = v),
      (t[43] = ie))
    : (ie = t[43]);
  let I;
  t[44] !== j || t[45] !== ie
    ? ((I = (0, Q.jsxs)(`div`, {
        className: `pointer-events-none col-start-2 row-start-1 flex shrink-0 items-center gap-0 justify-self-end opacity-0 group-hover:pointer-events-auto group-hover:opacity-100 has-[[data-state=open]]:pointer-events-auto has-[[data-state=open]]:opacity-100`,
        children: [j, ie],
      })),
      (t[44] = j),
      (t[45] = ie),
      (t[46] = I))
    : (I = t[46]);
  let L;
  t[47] !== s || t[48] !== k || t[49] !== A || t[50] !== I
    ? ((L = (0, Q.jsxs)(kt, { compact: s, className: S, children: [k, A, I] })),
      (t[47] = s),
      (t[48] = k),
      (t[49] = A),
      (t[50] = I),
      (t[51] = L))
    : (L = t[51]);
  let R;
  t[52] !== n || t[53] !== s || t[54] !== x || t[55] !== g
    ? ((R = s
        ? null
        : (0, Q.jsx)(
            V.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: {
                height: `auto`,
                opacity: 1,
                transitionEnd: { overflow: `visible` },
              },
              exit: { height: 0, opacity: 0, overflow: `hidden` },
              transition: Tr,
              className: `overflow-hidden`,
              children: (0, Q.jsxs)(`div`, {
                className: `flex flex-col px-2 pb-2`,
                children: [
                  (0, Q.jsx)(`div`, {
                    className: `px-2 pb-3`,
                    children: (0, Q.jsx)(`div`, {
                      "aria-label": x,
                      "aria-valuemin": 0,
                      "aria-valuemax": 100,
                      "aria-valuenow": g,
                      className: `h-1.5 overflow-hidden rounded-full bg-text/10`,
                      role: `progressbar`,
                      children: (0, Q.jsx)(`div`, {
                        className: `h-full rounded-full bg-primary-solid transition-[width] duration-relaxed ease-enter motion-reduce:transition-none`,
                        style: { width: `${g}%` },
                      }),
                    }),
                  }),
                  n,
                ],
              }),
            },
            `sidebar-onboarding-checklist-content`,
          )),
      (t[52] = n),
      (t[53] = s),
      (t[54] = x),
      (t[55] = g),
      (t[56] = R))
    : (R = t[56]);
  let z;
  t[57] === R
    ? (z = t[58])
    : ((z = (0, Q.jsx)(d, { initial: !1, children: R })),
      (t[57] = R),
      (t[58] = z));
  let B;
  return (
    t[59] !== r || t[60] !== L || t[61] !== z || t[62] !== i
      ? ((B = (0, Q.jsxs)(Dt, { "aria-label": i, children: [r, L, z] })),
        (t[59] = r),
        (t[60] = L),
        (t[61] = z),
        (t[62] = i),
        (t[63] = B))
      : (B = t[63]),
    B
  );
}
var wr, Q, Tr;
function Er() {
  return (Er = e(() => {
    ((wr = J()),
      k(),
      H(),
      ie(),
      Re(),
      F(),
      L(),
      Ae(),
      Ce(),
      Te(),
      te(),
      un(),
      x(),
      (Q = K()),
      (Tr = { duration: 0.15, ease: l.ease }));
  }))();
}
function Dr(e) {
  let t = (0, Or.c)(2);
  hr(De(_));
  let n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = (0, kr.jsx)(Cr, { ...e })), (t[0] = e), (t[1] = n)),
    n
  );
}
var Or, kr;
function Ar() {
  return (Ar = e(() => {
    ((Or = J()), q(), Er(), w(), vr(), (kr = K()));
  }))();
}
function jr(e) {
  let t = (0, Mr.c)(7),
    { initialTab: n } = e,
    r = De(_);
  hr(r, Pr);
  let i;
  t[0] !== n || t[1] !== r
    ? ((i = () => {
        (dn(r, Pr), In(r, { hostId: u, initialTab: n }));
      }),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i))
    : (i = t[2]);
  let a;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((a = (0, Nr.jsx)(O, {
        className: `mt-0.5 shrink-0 text-tertiary`,
        asset: je,
      })),
      (t[3] = a))
    : (a = t[3]);
  let o;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Nr.jsx)(`span`, {
        className: `min-w-0 flex-1 text-sm leading-5 select-none`,
        children: (0, Nr.jsx)(ne, {
          id: `sidebarOnboardingChecklist.finishConnectingImportedTools`,
          defaultMessage: `Connect imported tools`,
          description: `Onboarding checklist item for finishing setup of imported tools`,
        }),
      })),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] === i
      ? (s = t[6])
      : ((s = (0, Nr.jsxs)(`button`, {
          className: `flex w-full cursor-interaction items-start gap-2 rounded-lg p-1.5 text-start hover:bg-primary-ghost-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-border`,
          type: `button`,
          onClick: i,
          children: [a, o],
        })),
        (t[5] = i),
        (t[6] = s)),
    s
  );
}
var Mr, Nr, Pr;
function Fr() {
  return (Fr = e(() => {
    ((Mr = J()),
      Oe(),
      q(),
      F(),
      B(),
      Un(),
      w(),
      E(),
      At(),
      vr(),
      (Nr = K()),
      (Pr = `finish_connecting_imported_tools`));
  }))();
}
var Ir, Lr, Rr;
function zr() {
  return (zr = e(() => {
    (q(),
      ve(),
      w(),
      at(),
      Tt(),
      On(),
      (Ir = 1e3),
      (Lr = 6e4),
      (Rr = we(_, (e, { get: t, scope: r }) => {
        let i = n.systemPermissions,
          a = X(t(an), e),
          o = t(Ot, e),
          s =
            a?.notificationPermissionItemIncluded == null &&
            a?.items.some((e) => e.id === `enable_notifications` && Ke(e)) ===
              !0;
        return {
          enabled:
            i != null && (s || (o != null && !Pt(a, `enable_notifications`))),
          queryFn: async () => {
            let t;
            return i == null
              ? null
              : ((t = await i.getNotificationPermissionStatus()),
                Ht(r, e, t),
                t === `enabled` &&
                  r.get(Ot, e) != null &&
                  !Pt(X(r.get(an), e), `enable_notifications`) &&
                  ht(r, e, `enable_notifications`),
                t);
          },
          queryKey: [
            `sidebar-onboarding-checklist`,
            `notifications-enabled`,
            e,
          ],
          refetchInterval: () => {
            let t = r.get(Ot, e);
            return t != null && Date.now() - t < Lr && Ir;
          },
          refetchIntervalInBackground: !0,
          refetchOnWindowFocus: `always`,
          staleTime: 0,
        };
      })));
  }))();
}
function Br(e) {
  let { accountId: t } = e;
  return (G(Rr, t), null);
}
function Vr() {
  return (Vr = e(() => {
    (q(), zr());
  }))();
}
function Hr() {
  return (Hr = e(() => {
    (J(), q(), F(), L(), Pe(), de(), ye(), w(), bn(), On(), K());
  }))();
}
function Ur(e) {
  let t = (0, Wr.c)(68),
    {
      accountId: r,
      accountState: i,
      debugOverride: a,
      isClaudeImportInFlight: s,
      isChecklistExpanded: c,
      isChecklistVisible: l,
      mailProvider: d,
      plan: f,
      representativeRole: p,
      roles: m,
      taskDefinitions: h,
    } = e,
    g = De(_),
    v = Y(fn) === !0,
    y;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = new Set()), (t[0] = y))
    : (y = t[0]);
  let b = (0, Gr.useRef)(y),
    x = ce(`1500581060`),
    S;
  t[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = { disableExposureLog: !0 }), (t[1] = S))
    : (S = t[1]);
  let C = le(wn, S),
    w = Y(tt),
    { client: E, isLoading: D } = T(),
    O = $t(),
    k;
  t[2] !== w ||
  t[3] !== d ||
  t[4] !== f ||
  t[5] !== p ||
  t[6] !== m ||
  t[7] !== C ||
  t[8] !== h
    ? ((k = Tn({
        canEnableNotifications:
          n.systemPermissions != null &&
          n.notificationPermissionsSupported !== !1,
        generalAssignment: C.get(`general`, []),
        hideGoogleWorkspaceItems: w,
        mailProvider: d ?? `other`,
        plan: f,
        representativeRole: p,
        roleAssignment: p == null ? [] : C.get(p, []),
        roles: m,
        taskDefinitions: h,
      })),
      (t[2] = w),
      (t[3] = d),
      (t[4] = f),
      (t[5] = p),
      (t[6] = m),
      (t[7] = C),
      (t[8] = h),
      (t[9] = k))
    : (k = t[9]);
  let { itemIds: ee } = k,
    A;
  t[10] !== i || t[11] !== a || t[12] !== x || t[13] !== l || t[14] !== d
    ? ((A = x && l && a == null && d != null && Qt(i)),
      (t[10] = i),
      (t[11] = a),
      (t[12] = x),
      (t[13] = l),
      (t[14] = d),
      (t[15] = A))
    : (A = t[15]);
  let j = !v && A,
    M;
  t[16] === j ? (M = t[17]) : ((M = { enabled: j }), (t[16] = j), (t[17] = M));
  let { data: N, isError: te, isFetching: ne } = G(bt, u, M),
    P;
  t[18] === j ? (P = t[19]) : ((P = { enabled: j }), (t[18] = j), (t[19] = P));
  let { data: re, isError: F, isFetching: ie } = G(jt, u, P),
    I;
  t[20] !== N || t[21] !== re
    ? ((I = N != null && re != null && rt({ histories: N, importStatus: re })),
      (t[20] = N),
      (t[21] = re),
      (t[22] = I))
    : (I = t[22]);
  let L = I,
    R = j && !te && !F && !ne && !ie && !L,
    z;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((z = Kt(!1)), (t[23] = z))
    : (z = t[23]);
  let B;
  t[24] !== O || t[25] !== R
    ? ((B = {
        cacheDiscovery: !0,
        enabled: R,
        hostId: u,
        providers: z,
        refetchOnWindowFocus: !0,
        retry: !1,
        sessionLimits: O,
      }),
      (t[24] = O),
      (t[25] = R),
      (t[26] = B))
    : (B = t[26]);
  let {
      detectedItems: ae,
      hasDetectionRefreshError: oe,
      hasImportableItems: V,
      isDetectionFetching: se,
    } = ft(B),
    H = j && N != null && re != null && !te && !F && !oe && (V || (R && !se)),
    U;
  t[27] !== H || t[28] !== L || t[29] !== V || t[30] !== v
    ? (v || L ? (U = !1) : H && (U = V),
      (t[27] = H),
      (t[28] = L),
      (t[29] = V),
      (t[30] = v),
      (t[31] = U))
    : (U = t[31]);
  let W;
  if (t[32] !== U || t[33] !== D || t[34] !== E) {
    if (U !== !0) W = U;
    else if (!D) {
      let e;
      (t[36] === E
        ? (e = t[37])
        : ((e = o(E, Kr, { disableExposureLog: !0 }).get(`show_task`, !1)),
          (t[36] = E),
          (t[37] = e)),
        (W = e === !0));
    }
    ((t[32] = U), (t[33] = D), (t[34] = E), (t[35] = W));
  } else W = t[35];
  let ue;
  t[38] !== r ||
  t[39] !== W ||
  t[40] !== ee ||
  t[41] !== s ||
  t[42] !== g ||
  t[43] !== j
    ? ((ue = () => {
        r != null && !s && j && W != null && zt(g, r, W, ee);
      }),
      (t[38] = r),
      (t[39] = W),
      (t[40] = ee),
      (t[41] = s),
      (t[42] = g),
      (t[43] = j),
      (t[44] = ue))
    : (ue = t[44]);
  let de;
  (t[45] !== r ||
  t[46] !== W ||
  t[47] !== ee ||
  t[48] !== s ||
  t[49] !== g ||
  t[50] !== j
    ? ((de = [r, W, ee, s, g, j]),
      (t[45] = r),
      (t[46] = W),
      (t[47] = ee),
      (t[48] = s),
      (t[49] = g),
      (t[50] = j),
      (t[51] = de))
    : (de = t[51]),
    (0, Gr.useEffect)(ue, de));
  let fe;
  t[52] !== r || t[53] !== U || t[54] !== c || t[55] !== D || t[56] !== E
    ? ((fe = () => {
        r == null ||
          !c ||
          U !== !0 ||
          D ||
          b.current.has(r) ||
          (b.current.add(r), o(E, Kr).get(`show_task`, !1));
      }),
      (t[52] = r),
      (t[53] = U),
      (t[54] = c),
      (t[55] = D),
      (t[56] = E),
      (t[57] = fe))
    : (fe = t[57]);
  let pe;
  (t[58] !== r || t[59] !== U || t[60] !== c || t[61] !== D || t[62] !== E
    ? ((pe = [r, U, c, D, E]),
      (t[58] = r),
      (t[59] = U),
      (t[60] = c),
      (t[61] = D),
      (t[62] = E),
      (t[63] = pe))
    : (pe = t[63]),
    (0, Gr.useEffect)(fe, pe));
  let me;
  return (
    t[64] !== W || t[65] !== ae || t[66] !== O
      ? ((me = {
          claudeImportAvailable: W,
          detectedClaudeImportItems: ae,
          sessionLimits: O,
        }),
        (t[64] = W),
        (t[65] = ae),
        (t[66] = O),
        (t[67] = me))
      : (me = t[67]),
    me
  );
}
var Wr, Gr, Kr;
function qr() {
  return (qr = e(() => {
    ((Wr = J()),
      q(),
      (Gr = _e()),
      Ft(),
      tn(),
      Gt(),
      Ge(),
      st(),
      Je(),
      ve(),
      w(),
      E(),
      v(),
      En(),
      Tt(),
      On(),
      (Kr = `1514783977`));
  }))();
}
function Jr(e) {
  let t = (0, Yr.c)(20),
    { accountId: n, isChecklistActive: r, isChecklistExpanded: i } = e,
    a = Y(fn) === !0,
    s = r && !a,
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = new Set()), (t[0] = c))
    : (c = t[0]);
  let l = (0, Xr.useRef)(c),
    { client: d, isLoading: f } = T(),
    p;
  t[1] === s ? (p = t[2]) : ((p = { enabled: s }), (t[1] = s), (t[2] = p));
  let { data: m, isError: h } = G(bt, u, p),
    g;
  t[3] === s ? (g = t[4]) : ((g = { enabled: s }), (t[3] = s), (t[4] = g));
  let { data: _, isError: v } = G(jt, u, g),
    y;
  t[5] !== _ || t[6] !== m || t[7] !== s || t[8] !== v || t[9] !== h
    ? ((y =
        s && rt({ histories: h ? void 0 : m, importStatus: v ? void 0 : _ })),
      (t[5] = _),
      (t[6] = m),
      (t[7] = s),
      (t[8] = v),
      (t[9] = h),
      (t[10] = y))
    : (y = t[10]);
  let b = y,
    x;
  t[11] === b
    ? (x = t[12])
    : ((x = { enabled: b, hostId: u }), (t[11] = b), (t[12] = x));
  let { hasImportedHooks: S, initialTab: C, isLoading: w } = Vn(x),
    E = b && !w && (C != null || S) ? (C ?? `hooks`) : null,
    D =
      E != null &&
      !f &&
      o(d, Zr, { disableExposureLog: !0 }).get(`show_task`, !1) === !0,
    O,
    k;
  return (
    t[13] !== n || t[14] !== E || t[15] !== i || t[16] !== f || t[17] !== d
      ? ((O = () => {
          n == null ||
            !i ||
            E == null ||
            f ||
            l.current.has(n) ||
            (l.current.add(n), o(d, Zr).get(`show_task`, !1));
        }),
        (k = [n, E, i, f, d]),
        (t[13] = n),
        (t[14] = E),
        (t[15] = i),
        (t[16] = f),
        (t[17] = d),
        (t[18] = O),
        (t[19] = k))
      : ((O = t[18]), (k = t[19])),
    (0, Xr.useEffect)(O, k),
    E != null && D ? E : null
  );
}
var Yr, Xr, Zr;
function Qr() {
  return (Qr = e(() => {
    ((Yr = J()),
      q(),
      (Xr = _e()),
      Ft(),
      Ge(),
      Kn(),
      E(),
      v(),
      (Zr = `3355507188`));
  }))();
}
function $r(e) {
  let t = (0, fi.c)(59),
    { className: n, isVisible: r } = e,
    i = r === void 0 || r,
    a = De(_),
    o = Y(fn) === !0,
    c = ae(),
    l = (0, pi.useRef)(null),
    d;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = { disableExposureLog: !0 }), (t[0] = d))
    : (d = t[0]);
  let f = Cn(d),
    p = Dn(),
    v = ce(`3350594704`),
    b;
  t[1] === v ? (b = t[2]) : ((b = { enabled: v }), (t[1] = v), (t[2] = b));
  let { data: x } = G(oe, u, b),
    S;
  t[3] === x
    ? (S = t[4])
    : ((S = x != null && (x.find(ui)?.enabled ?? !0)), (t[3] = x), (t[4] = S));
  let C = S,
    w = ce(`2186196265`),
    { accountId: T, authMethod: E, email: D, planAtLogin: k } = m(),
    { data: ee } = Yt(),
    A = Y(Xe),
    j = Y(dt) ?? Ue,
    M = s(),
    N = Zt(),
    te = Ye(),
    P = Me(),
    [re, F] = (0, pi.useState)(null),
    ie = Y(an),
    I = Y(Rt),
    L = Y(xn),
    R = T == null ? void 0 : He(ie, T, I),
    z;
  t[5] === D ? (z = t[6]) : ((z = gn(D)), (t[5] = D), (t[6] = z));
  let B = z,
    V = T != null && A == null,
    se;
  t[7] === V ? (se = t[8]) : ((se = { enabled: V }), (t[7] = V), (t[8] = se));
  let H = G(yn, B, se),
    W = vn({
      debugOverride: A,
      detectedProvider: H.data?.provider,
      emailDomain: B,
      isError: H.isError,
    }),
    le = ee?.plan_type ?? k,
    ue = qe({ roleSelectionSkipped: !1, roles: j.roles }),
    de =
      R == null || W == null
        ? []
        : Nn({
            items: R.items.filter(li),
            locale: c.locale,
            mailProvider: W,
            plan: le,
            representativeRole: ue,
            taskDefinitions: f,
          }),
    fe = Pn({
      additionalPluginNames: R?.items.flatMap(ci),
      items: de,
      remotePluginIdsByName: p,
    }),
    pe = Array.from(new Set(fe.values())),
    me = Y(et) != null,
    {
      claudeImportAvailable: he,
      detectedClaudeImportItems: ge,
      sessionLimits: _e,
    } = Ur({
      accountId: T,
      accountState: R,
      debugOverride: I,
      isClaudeImportInFlight: me,
      isChecklistExpanded: R?.collapsed === !1,
      isChecklistVisible: i && R?.expired !== !0,
      mailProvider: W,
      plan: le,
      representativeRole: ue,
      roles: j.roles,
      taskDefinitions: f,
    }),
    ve = R != null && i && I == null && R.dismissed !== !0 && R.expired !== !0,
    K = R?.collapsed === !1,
    q;
  t[9] !== T || t[10] !== ve || t[11] !== K
    ? ((q = { accountId: T, isChecklistActive: ve, isChecklistExpanded: K }),
      (t[9] = T),
      (t[10] = ve),
      (t[11] = K),
      (t[12] = q))
    : (q = t[12]);
  let ye = Jr(q),
    be =
      (!v || C) &&
      i &&
      R != null &&
      R.dismissed !== !0 &&
      R.expired !== !0 &&
      W != null,
    xe = be && !w && !v,
    Se;
  t[13] === xe
    ? (Se = t[14])
    : ((Se = { enabled: xe }), (t[13] = xe), (t[14] = Se));
  let { availablePlugins: Ce } = h(u, void 0, Se),
    we = be && !w && v,
    Te;
  t[15] === we
    ? (Te = t[16])
    : ((Te = { enabled: we }), (t[15] = we), (t[16] = Te));
  let { data: Ee } = G(Wt, u, Te),
    Oe = be && (w || v) && pe.length > 0,
    ke;
  t[17] === Oe
    ? (ke = t[18])
    : ((ke = { enabled: Oe }), (t[17] = Oe), (t[18] = ke));
  let { data: Ae } = G(
    Fn,
    { authMethod: E, hostId: u, plan: le, pluginIds: pe },
    ke,
  );
  G(wt, T);
  let je = G(mi, R?.items.flatMap(si) ?? []);
  if (!i || T == null || W == null || R == null || R.dismissed === !0) {
    let e;
    return (
      t[19] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, $.jsx)($.Fragment, {
            children: (0, $.jsx)(rn, { children: null }),
          })),
          (t[19] = e))
        : (e = t[19]),
      e
    );
  }
  let Ne;
  t[20] === P
    ? (Ne = t[21])
    : ((Ne = U(P, `3470175389`, { disableExposureLog: !0 }).get(
        `completion_mode`,
        null,
      )),
      (t[20] = P),
      (t[21] = Ne));
  let J = Ne === `tool`,
    Pe = R.items.filter((e) => {
      if (o && e.id === `claude_import`) return !1;
      let t =
          e.id !== `claude_import` ||
          e.completed ||
          I != null ||
          me ||
          he === !0,
        n =
          e.id !== `enable_notifications` ||
          !Ke(e) ||
          R.notificationPermissionItemIncluded === !0;
      return t && n;
    }),
    Fe = new Map(de.map(oi)),
    Ie = w
      ? (Ae?.map(ai) ?? [])
      : (v ? [...(Ee?.plugins ?? []), ...(Ae?.map(ii) ?? [])] : Ce).filter(ri);
  v && !C && (Ie = []);
  let Le = hn(W, le),
    Re = Pe.flatMap((e) => {
      switch (ln(e)) {
        case `sidebar`: {
          let t = Fe.get(e.id);
          return t == null
            ? []
            : [
                {
                  isCompleted:
                    e.completed &&
                    (!J || e.threadId == null || !je.includes(e.threadId)),
                  item: t,
                  threadId: e.threadId,
                  type: `checklist_item`,
                },
              ];
        }
        case `conversational_onboarding`:
          return e.completed
            ? [
                {
                  isCompleted: !0,
                  snapshot:
                    e.snapshot?.type === `conversational_onboarding`
                      ? e.snapshot
                      : void 0,
                  task: e.id,
                  type: `completed_conversational_task`,
                },
              ]
            : [];
        case `claude_import`: {
          if (e.id !== `claude_import`) return [];
          if (e.completed) return [{ isCompleted: !0, type: `claude_import` }];
          let t = Fe.get(`claude_import`);
          return t == null
            ? []
            : [
                {
                  isCompleted: !1,
                  item: t,
                  threadId: void 0,
                  type: `checklist_item`,
                },
              ];
        }
      }
    }),
    ze = Re.filter(ni).length,
    Be = Re.length + (ye == null ? 0 : 1);
  if (ze >= Be) {
    let e;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(rn, { children: null })), (t[22] = e))
      : (e = t[22]);
    let n;
    return (
      t[23] === T
        ? (n = t[24])
        : ((n = (0, $.jsxs)($.Fragment, {
            children: [e, (0, $.jsx)(Br, { accountId: T })],
          })),
          (t[23] = T),
          (t[24] = n)),
      n
    );
  }
  let Ve = [...Re.filter(ti), ...Re.filter(ei)],
    We;
  t[25] === c
    ? (We = t[26])
    : ((We = c.formatMessage({
        id: `sidebarOnboardingChecklist.title`,
        defaultMessage: `Getting started`,
        description: `Title for the onboarding checklist shown in the sidebar.`,
      })),
      (t[25] = c),
      (t[26] = We));
  let Ge = We,
    Je = () => {
      let e = !R.collapsed;
      (e && vt(a), en(a, T, e));
    },
    Ze = rn,
    Qe;
  t[27] === n
    ? (Qe = t[28])
    : ((Qe = y(`w-full`, n)), (t[27] = n), (t[28] = Qe));
  let $e = Dr,
    tt = R.collapsed,
    nt;
  t[29] !== T || t[30] !== a
    ? ((nt = () => {
        (sn(a), gt(a, T));
      }),
      (t[29] = T),
      (t[30] = a),
      (t[31] = nt))
    : (nt = t[31]);
  let rt, X;
  t[32] === T
    ? ((rt = t[33]), (X = t[34]))
    : ((rt = (0, $.jsx)(di, { accountId: T })),
      (X = (0, $.jsx)(Br, { accountId: T })),
      (t[32] = T),
      (t[33] = rt),
      (t[34] = X));
  let it;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((it = null), (t[35] = it))
    : (it = t[35]);
  let at;
  t[36] !== rt || t[37] !== X
    ? ((at = (0, $.jsxs)($.Fragment, { children: [rt, X, it] })),
      (t[36] = rt),
      (t[37] = X),
      (t[38] = at))
    : (at = t[38]);
  let ot;
  t[39] === ye
    ? (ot = t[40])
    : ((ot = ye == null ? null : (0, $.jsx)(jr, { initialTab: ye })),
      (t[39] = ye),
      (t[40] = ot));
  let st = Ve.map((e) => {
      switch (e.type) {
        case `checklist_item`: {
          let t = qn(e.item, c),
            n = L && e.item.action === `enable_notifications`,
            r = re === e.item.id,
            i =
              J &&
              e.item.action === `start_prompt` &&
              !e.isCompleted &&
              e.threadId != null;
          return (0, $.jsx)(
            yr,
            {
              installedPlugins: Ie,
              isCompleted: e.isCompleted,
              isLoading:
                n || r || i || (me && e.item.action === `import_claude`),
              item: e.item,
              label: t,
              reducedMotion: M,
              onClick: (t) => {
                if (r && e.threadId == null) return;
                let { currentTarget: n } = t;
                (dn(a, e.item.id),
                  e.item.action === `start_prompt` && F(e.item.id),
                  Jn({
                    scope: a,
                    accountId: T,
                    detectedClaudeImportItems: ge,
                    importSessionLimits: _e,
                    intl: c,
                    item: e.item,
                    restoreFocus: () => {
                      if (n.isConnected) {
                        n.focus();
                        return;
                      }
                      l.current?.focus();
                    },
                    navigateToLocalConversation: te,
                    startNewConversation: N,
                    statsigClient: P,
                  }).finally(() => {
                    e.item.action === `start_prompt` && F(null);
                  }));
              },
            },
            e.item.id,
          );
        }
        case `completed_conversational_task`:
          return (0, $.jsx)(
            nr,
            {
              installedPlugins: Ie,
              mailProvider: Le,
              snapshot: e.snapshot,
              task: e.task,
            },
            `completed-conversational-task-${e.task}`,
          );
        case `claude_import`:
          return (0, $.jsxs)(
            `button`,
            {
              className: `flex cursor-default items-start gap-2 sidebar-item p-1.5 text-start`,
              type: `button`,
              "aria-pressed": !0,
              disabled: !0,
              children: [
                (0, $.jsx)(O, {
                  className: `mt-0.5 shrink-0 text-default`,
                  asset: g,
                }),
                (0, $.jsx)(`span`, {
                  className: `min-w-0 flex-1 text-sm leading-5 text-tertiary line-through`,
                  children: (0, $.jsx)(ne, {
                    id: `sidebarOnboardingChecklist.importAgentSetup`,
                    defaultMessage: `Import agent setup`,
                    description: `Completed external agent setup import item in the sidebar onboarding checklist`,
                  }),
                }),
              ],
            },
            `claude-import`,
          );
      }
    }),
    ct;
  t[41] !== $e ||
  t[42] !== R ||
  t[43] !== ze ||
  t[44] !== M ||
  t[45] !== nt ||
  t[46] !== at ||
  t[47] !== ot ||
  t[48] !== st ||
  t[49] !== Ge ||
  t[50] !== Je ||
  t[51] !== Be
    ? ((ct = (0, $.jsxs)($e, {
        title: Ge,
        titleButtonRef: l,
        collapsed: tt,
        completedCount: ze,
        totalCount: Be,
        reducedMotion: M,
        onToggleCollapsed: Je,
        onDismiss: nt,
        beforeHeader: at,
        children: [ot, st],
      })),
      (t[41] = $e),
      (t[42] = R),
      (t[43] = ze),
      (t[44] = M),
      (t[45] = nt),
      (t[46] = at),
      (t[47] = ot),
      (t[48] = st),
      (t[49] = Ge),
      (t[50] = Je),
      (t[51] = Be),
      (t[52] = ct))
    : (ct = t[52]);
  let lt;
  t[53] !== Qe || t[54] !== ct
    ? ((lt = (0, $.jsx)(`div`, { className: Qe, children: ct })),
      (t[53] = Qe),
      (t[54] = ct),
      (t[55] = lt))
    : (lt = t[55]);
  let ut;
  return (
    t[56] !== Ze || t[57] !== lt
      ? ((ut = (0, $.jsx)($.Fragment, {
          children: (0, $.jsx)(Ze, { children: lt }),
        })),
        (t[56] = Ze),
        (t[57] = lt),
        (t[58] = ut))
      : (ut = t[58]),
    ut
  );
}
function ei(e) {
  return e.isCompleted;
}
function ti(e) {
  return !e.isCompleted;
}
function ni(e) {
  return e.isCompleted;
}
function ri(e) {
  return (
    e.marketplaceName === `openai-curated` ||
    e.marketplaceName === `openai-curated-remote`
  );
}
function ii(e) {
  let { plugin: t } = e;
  return t;
}
function ai(e) {
  let { plugin: t } = e;
  return t;
}
function oi(e) {
  return [e.id, e];
}
function si(e) {
  return e.completed && e.threadId != null ? [e.threadId] : [];
}
function ci(e) {
  return e.snapshot?.type === `conversational_onboarding` &&
    e.snapshot.iconAppId != null
    ? [e.snapshot.iconAppId]
    : [];
}
function li(e) {
  return Ke(e) || ln(e) === `claude_import`;
}
function ui(e) {
  let { name: t } = e;
  return t === `plugins`;
}
function di(e) {
  let { accountId: t } = e;
  return (G(hi, t), null);
}
var fi, pi, $, mi, hi;
function gi() {
  return (gi = e(() => {
    ((fi = J()),
      S(),
      H(),
      q(),
      Le(),
      (pi = _e()),
      F(),
      fe(),
      R(),
      We(),
      B(),
      Ft(),
      Ge(),
      ze(),
      Ve(),
      _n(),
      Lt(),
      Je(),
      kn(),
      nn(),
      f(),
      Be(),
      w(),
      E(),
      Ct(),
      v(),
      lt(),
      Zn(),
      or(),
      Sr(),
      at(),
      Bn(),
      At(),
      Tt(),
      Ar(),
      Sn(),
      Fr(),
      bn(),
      Vr(),
      Hr(),
      On(),
      qr(),
      Qr(),
      ($ = K()),
      (mi = I(_, (e, { get: t }) => e.filter((e) => t(be, P(e))))),
      (hi = D(_, (e) => null, { onMount: (e, t) => Mt(t, t.key) })));
  }))();
}
gi();
export { $r as SidebarOnboardingChecklist };
//# sourceMappingURL=sidebar-onboarding-checklist.electron-32f9debf947a.js.map
