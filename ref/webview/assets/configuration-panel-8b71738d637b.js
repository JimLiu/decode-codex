import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as t,
  $Rt as n,
  $k as r,
  A0t as i,
  AC as a,
  ADt as o,
  AMt as s,
  Bk as c,
  CEt as l,
  CUt as u,
  DMt as d,
  DTt as f,
  EEt as p,
  EMt as m,
  EOt as h,
  Ey as g,
  Fy as _,
  GJt as v,
  Gjt as y,
  HE as b,
  HMt as x,
  HNt as S,
  Ijt as C,
  JXt as w,
  KJt as T,
  KNt as E,
  LTt as D,
  Ljt as O,
  M0t as k,
  ME as ee,
  MKt as A,
  MMt as j,
  MTt as M,
  Mst as N,
  NMt as P,
  Nin as F,
  Nst as I,
  Ny as te,
  Oin as L,
  PE as ne,
  QG as R,
  QJt as re,
  Rin as ie,
  Rk as ae,
  SOt as oe,
  SUt as z,
  TDt as B,
  TUt as V,
  Ty as se,
  UPt as ce,
  UTt as le,
  VE as ue,
  WMt as de,
  Wjt as fe,
  XNt as pe,
  Y5t as H,
  YPt as me,
  ZA as he,
  ZJt as ge,
  ZNt as U,
  ZRt as _e,
  _7t as ve,
  _E as W,
  cC as G,
  cdn as ye,
  cfn as be,
  d7t as xe,
  dYt as Se,
  d_ as Ce,
  dat as K,
  eA as we,
  eln as q,
  f7t as Te,
  fTt as Ee,
  f_ as De,
  gC as Oe,
  jC as ke,
  jEt as Ae,
  jMt as je,
  k0t as Me,
  kMt as Ne,
  l0t as Pe,
  ldn as Fe,
  m7t as Ie,
  mC as Le,
  mE as Re,
  n7t as ze,
  nC as Be,
  oC as Ve,
  pC as He,
  qMt as Ue,
  qNt as We,
  rC as Ge,
  sfn as Ke,
  uYt as qe,
  uat as Je,
  vYt as Ye,
  wUt as Xe,
  y7t as J,
  yTt as Ze,
  zDt as Qe,
  zk as $e,
} from "./app-shared-122c56612a72.js";
import {
  $Rt as et,
  $d as tt,
  Azt as nt,
  Bqt as rt,
  D3 as it,
  DBt as at,
  Dzt as ot,
  EBt as st,
  FBt as ct,
  GD as lt,
  Gv as ut,
  HD as dt,
  Hqt as ft,
  IBt as pt,
  Ir as mt,
  Kv as ht,
  LBt as gt,
  NBt as _t,
  Ozt as vt,
  QRt as yt,
  Qg as bt,
  RBt as xt,
  T3 as St,
  Uqt as Ct,
  WD as wt,
  XRt as Tt,
  XS as Y,
  YRt as Et,
  ZRt as Dt,
  ZS as Ot,
  Zg as kt,
  _on as At,
  aGt as jt,
  aO as Mt,
  dl as Nt,
  ef as Pt,
  ezt as Ft,
  fw as It,
  jzt as Lt,
  nZt as Rt,
  pw as zt,
  qWt as Bt,
  sO as Vt,
  tZt as Ht,
  ul as Ut,
  von as Wt,
  zBt as Gt,
  zr as Kt,
} from "./app-initial-69cd8dbddec5.js";
import {
  Il as X,
  Ll as qt,
  _y as Jt,
  eg as Yt,
  gy as Xt,
  tg as Zt,
} from "./app-primary-1a9a7a89414a.js";
import { n as Qt, t as $t } from "./lock-f46fa0889938.js";
import {
  n as en,
  t as tn,
} from "./model-and-reasoning-effort-translations-a7cd15d79855.js";
import { n as nn, t as rn } from "./settings-loading-row-6008cab4f8c4.js";
import { n as an, t as on } from "./parse-28efc409234f.js";
import { a as sn, o as cn } from "./settings-route-state-2710ca83cb6d.js";
import { n as ln, t as un } from "./plugins-settings-row-d104736ec9a1.js";
import {
  n as dn,
  t as fn,
} from "./experimental-feature-visibility-d047a45b0a9f.js";
import { i as pn, n as mn, r as hn } from "./panel-e5bdf6bcedd4.js";
function gn({ diagnostics: e, durationMs: t }) {
  return {
    durationMs: t,
    problemCount: e.problems.length,
    status: e.installed
      ? u.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_DIAGNOSE_STATUS_OK
      : u.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_DIAGNOSE_STATUS_PROBLEM,
    ...bn(e.bundleVersion),
  };
}
function _n({ durationMs: e }) {
  return {
    durationMs: e,
    status: u.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_DIAGNOSE_STATUS_FAILED,
  };
}
function vn({ bundleVersion: e, durationMs: t, status: n }) {
  return { durationMs: t, status: yn(n), ...bn(e) };
}
function yn(e) {
  switch (e) {
    case `already-current`:
      return V.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_RESET_STATUS_ALREADY_CURRENT;
    case `canceled`:
      return V.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_RESET_STATUS_CANCELED;
    case `failed`:
      return V.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_RESET_STATUS_FAILED;
    case `installed`:
      return V.CODEX_PRIMARY_RUNTIME_DEPENDENCIES_RESET_STATUS_INSTALLED;
  }
}
function bn(e) {
  return e == null || e.length === 0 ? {} : { bundleVersion: e };
}
function xn() {
  return (xn = e(() => {
    A();
  }))();
}
function Sn(e) {
  return e instanceof Error || e instanceof DOMException
    ? e.name === `AbortError` || e.message.toLowerCase().includes(`aborted`)
    : !1;
}
var Cn;
function wn() {
  return (wn = e(() => {
    Cn = `3026692602`;
  }))();
}
function Tn(e) {
  if (e == null) return 0;
  switch (e.phase) {
    case `checking`:
      return 0;
    case `downloading`:
      return e.downloadedBytes == null || e.totalBytes == null
        ? 0
        : Math.floor(Math.min((e.downloadedBytes / e.totalBytes) * 100, 100));
    case `verifying`:
    case `extracting`:
      return 98;
    case `validating`:
    case `installed`:
    case `configuring`:
    case `ready`:
      return 100;
    case `error`:
      return 0;
  }
}
function En(e, t) {
  switch (e?.phase) {
    case void 0:
    case `checking`:
    case `downloading`:
    case `error`:
      return (0, Dn.jsx)(F, {
        id: `localConversation.primaryRuntimeInstallStatus.downloading`,
        defaultMessage: `Setting up your workspace: {percent}%`,
        description: `Thread status shown while Codex downloads required local runtime tools before starting a response`,
        values: { percent: t },
      });
    case `extracting`:
      return (0, Dn.jsx)(F, {
        id: `localConversation.primaryRuntimeInstallStatus.extracting`,
        defaultMessage: `Preparing your workspace`,
        description: `Thread status shown while Codex extracts required local runtime tools before starting a response`,
      });
    case `verifying`:
    case `validating`:
    case `installed`:
    case `configuring`:
    case `ready`:
      return (0, Dn.jsx)(F, {
        id: `localConversation.primaryRuntimeInstallStatus.finalizing`,
        defaultMessage: `Finalizing your workspace`,
        description: `Thread status shown while Codex finalizes required local runtime tools before starting a response`,
      });
  }
}
var Dn;
function On() {
  return (On = e(() => {
    (L(), (Dn = q()));
  }))();
}
async function kn({ filePath: e, hostId: t, keyPath: n, value: r }) {
  let i = An(n, r);
  if (i == null)
    throw Error(`Unsupported config key for project config write.`);
  let a = ``;
  try {
    a = (await oe(`read-file`, { params: { hostId: t, path: e } })).contents;
  } catch (e) {
    if (!Rn(e)) throw Error(`Failed to read project config.`);
  }
  try {
    an(a);
  } catch {
    throw Error(`The project config.toml file is invalid.`);
  }
  let o = jn(a, i.name, i.value);
  try {
    an(o);
  } catch {
    throw Error(`The updated project config.toml file is invalid.`);
  }
  if (o !== a)
    try {
      await oe(`local-environment-config-save`, {
        params: { configPath: e, hostId: t, raw: o },
      });
    } catch {
      throw Error(`Failed to save project config.`);
    }
}
function An(e, t) {
  return e === `approval_policy` && (t === `on-request` || t === `never`)
    ? { name: `approval_policy`, value: t }
    : e === `sandbox_mode` &&
        (t === `read-only` ||
          t === `workspace-write` ||
          t === `danger-full-access`)
      ? { name: `sandbox_mode`, value: t }
      : e === `web_search` &&
          (t === `disabled` ||
            t === `cached` ||
            t === `indexed` ||
            t === `live` ||
            t == null)
        ? { name: `web_search`, value: t }
        : e === `model_verbosity` &&
            (t === `low` || t === `medium` || t === `high` || t == null)
          ? { name: `model_verbosity`, value: t }
          : e === `model_reasoning_summary` &&
              (t === `auto` ||
                t === `concise` ||
                t === `detailed` ||
                t === `none` ||
                t == null)
            ? { name: `model_reasoning_summary`, value: t }
            : e === `sandbox_workspace_write.network_access` &&
                typeof t == `boolean`
              ? { name: `network_access`, value: t }
              : null;
}
function jn(e, t, n) {
  return t === `network_access`
    ? Nn(e, n === !0)
    : Mn(e, t, n == null ? null : String(n));
}
function Mn(e, t, n) {
  let r =
      e.length > 0
        ? e.split(`
`)
        : [],
    i = null,
    a = null,
    o = -1,
    s = !1;
  for (let [e, c] of r.entries()) {
    let l = In(c, a),
      u = a != null;
    if (((a = l.multilineString), u || a != null)) continue;
    let d = Fn(c);
    if (d != null) {
      (o === -1 && (o = e), (i = d));
      continue;
    }
    if (i == null && RegExp(`^\\s*(?:${t}|"${t}"|'${t}')\\s*=`).test(c)) {
      (n == null
        ? l.commentIndex === -1
          ? r.splice(e, 1)
          : (r[e] = `${c.match(/^\s*/)?.[0] ?? ``}${c.slice(l.commentIndex)}`)
        : (r[e] = Ln(c, `${t} = "${n}"`, l.commentIndex)),
        (s = !0));
      break;
    }
  }
  if (!s) {
    if (n == null) return e;
    let i = o;
    (i === -1 && (i = r.at(-1) === `` ? r.length - 1 : r.length),
      r.splice(i, 0, `${t} = "${n}"`));
  }
  return Pn(
    r.join(`
`),
  );
}
function Nn(e, t) {
  let n =
      e.length > 0
        ? e.split(`
`)
        : [],
    r = !1,
    i = null,
    a = null,
    o = n.length,
    s = !1,
    c = t ? `true` : `false`;
  for (let [e, t] of n.entries()) {
    let l = In(t, a),
      u = a != null;
    if (((a = l.multilineString), u || a != null)) continue;
    let d = Fn(t);
    if (d != null) {
      if (r) {
        o = e;
        break;
      }
      (d === `sandbox_workspace_write` && (r = !0), (i = d));
      continue;
    }
    if (
      i == null &&
      /^\s*(?:sandbox_workspace_write|"sandbox_workspace_write"|'sandbox_workspace_write')\s*\.\s*(?:network_access|"network_access"|'network_access')\s*=/.test(
        t,
      )
    ) {
      ((n[e] = Ln(
        t,
        `sandbox_workspace_write.network_access = ${c}`,
        l.commentIndex,
      )),
        (s = !0));
      break;
    }
    if (
      i == null &&
      /^\s*(?:sandbox_workspace_write|"sandbox_workspace_write"|'sandbox_workspace_write')\s*=\s*\{/.test(
        t,
      )
    )
      throw Error(
        `The sandbox_workspace_write inline table cannot be updated safely.`,
      );
    if (
      r &&
      /^\s*(?:network_access|"network_access"|'network_access')\s*=/.test(t)
    ) {
      ((n[e] = Ln(t, `network_access = ${c}`, l.commentIndex)), (s = !0));
      break;
    }
  }
  if (r && !s)
    return (
      n.splice(o, 0, `network_access = ${t ? `true` : `false`}`),
      Pn(
        n.join(`
`),
      )
    );
  if (s)
    return Pn(
      n.join(`
`),
    );
  let l =
    e.length > 0 &&
    !e.endsWith(`
`)
      ? `${e}\n`
      : e;
  return `${l}${
    l.trim().length === 0
      ? ``
      : `
`
  }[sandbox_workspace_write]\nnetwork_access = ${t ? `true` : `false`}\n`;
}
function Pn(e) {
  return e.endsWith(`
`)
    ? e
    : `${e}\n`;
}
function Fn(e) {
  let { commentIndex: t } = In(e, null),
    n = (t === -1 ? e : e.slice(0, t)).match(/^\s*\[(?:\[(.+)\]|(.+))\]\s*$/),
    r = n?.[1] ?? n?.[2];
  return r == null ? null : r.trim().replace(/^(["'])(.*)\1$/, `$2`);
}
function In(e, t) {
  let n = t;
  for (let t = 0; t < e.length; t += 1) {
    let r = e[t];
    if (n != null) {
      if (n === `"""` || n === `'''`) {
        if (n === `"""` && r === `\\`) {
          t += 1;
          continue;
        }
        e.startsWith(n, t) && ((t += 2), (n = null));
        continue;
      }
      if (n === `"` && r === `\\`) {
        t += 1;
        continue;
      }
      r === n && (n = null);
      continue;
    }
    if (r === `#`) return { multilineString: null, commentIndex: t };
    if (e.startsWith(`"""`, t)) {
      ((n = `"""`), (t += 2));
      continue;
    }
    if (e.startsWith(`'''`, t)) {
      ((n = `'''`), (t += 2));
      continue;
    }
    (r === `"` || r === `'`) && (n = r);
  }
  return {
    multilineString: n === `"""` || n === `'''` ? n : null,
    commentIndex: -1,
  };
}
function Ln(e, t, n) {
  let r = e.match(/^\s*/)?.[0] ?? ``;
  return n === -1
    ? `${r}${t}`
    : `${r}${t}${e.slice(0, n).match(/\s*$/)?.[0] ?? ``}${e.slice(n)}`;
}
function Rn(e) {
  if (!(e instanceof Error)) return !1;
  let t = e.message.trim().toLowerCase();
  return (
    t === `enoent` || t.includes(`no such file`) || t.includes(`not found`)
  );
}
function zn() {
  return (zn = e(() => {
    (on(), h());
  }))();
}
function Bn(e) {
  let t = (0, Hn.c)(29),
    { hostId: n } = e,
    r = Ie(v),
    i = ie();
  (J(rt), J(ft));
  let [a, o] = (0, Un.useState)(!1),
    [s] = U(`statsig_default_enable_features`),
    l = s?.features,
    u = Ae(w.defaultModeRequestUserInput),
    { data: d, isLoading: f } = ve(ae, n),
    m = d === void 0 ? [] : d,
    h;
  t[0] === n ? (h = t[1]) : ((h = { hostId: n }), (t[0] = n), (t[1] = h));
  let g = c(h),
    _ = m.filter(Vn),
    y = l?.[Me] === !0,
    b;
  t[2] === g
    ? (b = t[3])
    : ((b = (e) => ({
        key: e.name,
        label: e.displayName ?? e.name,
        description: e.description ?? void 0,
        enabled: e.enabled,
        onChange: (t) => {
          g.mutate(
            { featureName: e.name, enabled: t },
            {
              onSuccess: () => {
                o(!0);
              },
            },
          );
        },
      })),
      (t[2] = g),
      (t[3] = b));
  let x = [
      ...(y && !f
        ? [
            {
              key: Me,
              label: i.formatMessage({
                id: `settings.general.experimentalFeatures.requestUserInput.label`,
                defaultMessage: `Request user input`,
                description: `Label for the request user input experimental feature toggle`,
              }),
              description: i.formatMessage({
                id: `settings.general.experimentalFeatures.requestUserInput.description`,
                defaultMessage: `Allow Codex to ask questions outside Plan mode. Changes apply only to new threads`,
                description: `Description for the request user input experimental feature toggle`,
              }),
              enabled: u,
              onChange: (e) => {
                p(r, w.defaultModeRequestUserInput, e).catch((e) => {
                  (Fe.warning(
                    `Failed to update request-user-input preference`,
                    { safe: {}, sensitive: { error: e } },
                  ),
                    r.get(me).danger(
                      i.formatMessage({
                        id: `settings.general.experimentalFeatures.requestUserInput.saveError`,
                        defaultMessage: `Could not save Request user input. Try again`,
                        description: `Error shown when the request user input preference cannot be saved`,
                      }),
                      {
                        errorAnalytics: {
                          toastId: `settings.general.experimentalFeatures.requestUserInput.saveError`,
                        },
                      },
                    ));
                });
              },
            },
          ]
        : []),
      ..._.map(b),
    ],
    S = x.length > 0 || !1,
    T = Y,
    E;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, Z.jsx)(F, {
        id: `settings.general.experimentalFeatures`,
        defaultMessage: `Experimental features (Beta)`,
        description: `Heading for beta experimental features settings group`,
      })),
      (t[4] = E))
    : (E = t[4]);
  let D;
  t[5] === a
    ? (D = t[6])
    : ((D = a
        ? (0, Z.jsx)(`div`, {
            className: `mb-2 block font-medium text-danger`,
            children: (0, Z.jsx)(F, {
              id: `settings.general.experimentalFeatures.restartNote`,
              defaultMessage: `Restart {appName} to apply experimental feature changes`,
              description: `Notice shown after changing an experimental feature to indicate restart is required`,
              values: { appName: C },
            }),
          })
        : void 0),
      (t[5] = a),
      (t[6] = D));
  let O;
  t[7] === D
    ? (O = t[8])
    : ((O = (0, Z.jsx)(Y.Header, { title: E, subtitle: D })),
      (t[7] = D),
      (t[8] = O));
  let k = Y,
    ee = se,
    A;
  t[9] === !1 ? (A = t[10]) : ((A = null), (t[9] = !1), (t[10] = A));
  let j;
  t[11] === f
    ? (j = t[12])
    : ((j = f
        ? (0, Z.jsx)(rn, {
            children: (0, Z.jsx)(F, {
              id: `settings.general.experimentalFeatures.loading`,
              defaultMessage: `Loading experimental features…`,
              description: `Loading label for beta experimental features settings group`,
            }),
          })
        : null),
      (t[11] = f),
      (t[12] = j));
  let M;
  t[13] !== S || t[14] !== f
    ? ((M =
        !f && !S
          ? (0, Z.jsx)(tt, {
              layout: `settings-row`,
              children: (0, Z.jsx)(F, {
                id: `settings.general.experimentalFeatures.empty`,
                defaultMessage: `No beta experimental features available`,
                description: `Empty label for beta experimental features settings group`,
              }),
            })
          : null),
      (t[13] = S),
      (t[14] = f),
      (t[15] = M))
    : (M = t[15]);
  let N = x.map((e) =>
      (0, Z.jsx)(
        te,
        {
          label: e.label,
          description: e.description,
          control: (0, Z.jsx)(Le, {
            checked: e.enabled,
            disabled: g.isPending,
            onChange: e.onChange,
            ariaLabel: i.formatMessage(
              {
                id: `settings.general.experimentalFeatures.toggle`,
                defaultMessage: `Toggle {featureName}`,
                description: `Aria label for toggling a beta experimental feature`,
              },
              { featureName: e.label },
            ),
          }),
        },
        e.key,
      ),
    ),
    P;
  t[16] !== ee || t[17] !== M || t[18] !== N || t[19] !== A || t[20] !== j
    ? ((P = (0, Z.jsxs)(ee, { children: [A, j, M, N] })),
      (t[16] = ee),
      (t[17] = M),
      (t[18] = N),
      (t[19] = A),
      (t[20] = j),
      (t[21] = P))
    : (P = t[21]);
  let I;
  t[22] !== P || t[23] !== k.Content
    ? ((I = (0, Z.jsx)(k.Content, { children: P })),
      (t[22] = P),
      (t[23] = k.Content),
      (t[24] = I))
    : (I = t[24]);
  let L;
  return (
    t[25] !== T || t[26] !== I || t[27] !== O
      ? ((L = (0, Z.jsxs)(T, { children: [O, I] })),
        (t[25] = T),
        (t[26] = I),
        (t[27] = O),
        (t[28] = L))
      : (L = t[28]),
    L
  );
}
function Vn(e) {
  return dn(e) && e.name !== `default_mode_request_user_input`;
}
var Hn, Un, Z;
function Wn() {
  return (Wn = e(() => {
    ((Hn = Ke()),
      Te(),
      Ye(),
      k(),
      (Un = be()),
      L(),
      O(),
      Ct(),
      Pt(),
      ce(),
      Oe(),
      $e(),
      T(),
      l(),
      fn(),
      Ot(),
      nn(),
      _(),
      g(),
      pe(),
      ye(),
      (Z = q()));
  }))();
}
function Gn(e) {
  let t = (0, Yn.c)(52),
    { hostId: n } = e,
    r = Ie(v),
    i = J(gt),
    a;
  t[0] === n ? (a = t[1]) : ((a = { hostId: n }), (t[0] = n), (t[1] = a));
  let { data: o } = ct(a),
    s,
    c,
    l,
    u,
    d,
    f,
    p,
    m,
    h,
    g,
    _,
    y,
    b,
    x;
  if (t[2] !== i || t[3] !== n || t[4] !== o || t[5] !== r) {
    f = Symbol.for(`react.early_return_sentinel`);
    bb0: {
      let e;
      t[20] !== o?.hasModelSupportingMaxReasoningEffort ||
      t[21] !== o?.hasModelSupportingUltraReasoningEffort
        ? ((e = (e) =>
            e === `max`
              ? o?.hasModelSupportingMaxReasoningEffort === !0
              : o?.hasModelSupportingUltraReasoningEffort === !0),
          (t[20] = o?.hasModelSupportingMaxReasoningEffort),
          (t[21] = o?.hasModelSupportingUltraReasoningEffort),
          (t[22] = e))
        : (e = t[22]);
      let a = Xn.filter(e),
        v = o?.models.some(qn);
      if (o == null || (a.length === 0 && !v)) {
        f = null;
        break bb0;
      }
      let S = v ? [...pt, `persistent`] : pt,
        C;
      t[23] === i
        ? (C = t[24])
        : ((C = (e) => i.has(e)), (t[23] = i), (t[24] = C));
      let w = S.length + a.filter(C).length;
      ((d = Y),
        t[25] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((x = (0, Q.jsx)(Y.Header, {
              title: (0, Q.jsx)(F, {
                id: `settings.agent.modelFeatures.title`,
                defaultMessage: `Model features`,
                description: `Title for model feature settings`,
              }),
            })),
            (t[25] = x))
          : (x = t[25]),
        (u = Y.Content),
        (l = se),
        (c = te),
        t[26] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((y = (0, Q.jsx)(F, {
              id: `settings.agent.modelFeatures.reasoningEfforts.label`,
              defaultMessage: `Available reasoning efforts`,
              description: `Label for the available reasoning efforts setting`,
            })),
            (b = (0, Q.jsx)(F, {
              id: `settings.agent.modelFeatures.reasoningEfforts.description`,
              defaultMessage: `Choose which reasoning effort levels appear in model controls. Availability varies by model`,
              description: `Description for the available reasoning efforts setting`,
            })),
            (t[26] = y),
            (t[27] = b))
          : ((y = t[26]), (b = t[27])),
        (s = Ve),
        (p = `end`),
        (m = `menuWide`),
        t[28] === w
          ? (h = t[29])
          : ((h = (0, Q.jsx)(dt, {
              children: (0, Q.jsx)(F, {
                id: `settings.agent.modelFeatures.reasoningEfforts.selectedCount`,
                defaultMessage: `{count, plural, one {# selected} other {# selected}}`,
                description: `Number of available reasoning efforts selected`,
                values: { count: w },
              }),
            })),
            (t[28] = w),
            (t[29] = h)),
        (g = S.map(Kn)),
        (_ = a.map((e) =>
          (0, Q.jsx)(
            G.CheckboxItem,
            {
              checked: i.has(e),
              onCheckedChange: (t) => {
                Gt(r, {
                  enabled: t,
                  hostId: n,
                  listModelsData: o,
                  reasoningEffort: e,
                });
              },
              children: (0, Q.jsx)(tn, { effort: e }),
            },
            e,
          ),
        )));
    }
    ((t[2] = i),
      (t[3] = n),
      (t[4] = o),
      (t[5] = r),
      (t[6] = s),
      (t[7] = c),
      (t[8] = l),
      (t[9] = u),
      (t[10] = d),
      (t[11] = f),
      (t[12] = p),
      (t[13] = m),
      (t[14] = h),
      (t[15] = g),
      (t[16] = _),
      (t[17] = y),
      (t[18] = b),
      (t[19] = x));
  } else
    ((s = t[6]),
      (c = t[7]),
      (l = t[8]),
      (u = t[9]),
      (d = t[10]),
      (f = t[11]),
      (p = t[12]),
      (m = t[13]),
      (h = t[14]),
      (g = t[15]),
      (_ = t[16]),
      (y = t[17]),
      (b = t[18]),
      (x = t[19]));
  if (f !== Symbol.for(`react.early_return_sentinel`)) return f;
  let S;
  t[30] !== s ||
  t[31] !== p ||
  t[32] !== m ||
  t[33] !== h ||
  t[34] !== g ||
  t[35] !== _
    ? ((S = (0, Q.jsxs)(s, {
        align: p,
        contentWidth: m,
        triggerButton: h,
        children: [g, _],
      })),
      (t[30] = s),
      (t[31] = p),
      (t[32] = m),
      (t[33] = h),
      (t[34] = g),
      (t[35] = _),
      (t[36] = S))
    : (S = t[36]);
  let C;
  t[37] !== c || t[38] !== S || t[39] !== y || t[40] !== b
    ? ((C = (0, Q.jsx)(c, { label: y, description: b, control: S })),
      (t[37] = c),
      (t[38] = S),
      (t[39] = y),
      (t[40] = b),
      (t[41] = C))
    : (C = t[41]);
  let w;
  t[42] !== l || t[43] !== C
    ? ((w = (0, Q.jsx)(l, { children: C })),
      (t[42] = l),
      (t[43] = C),
      (t[44] = w))
    : (w = t[44]);
  let T;
  t[45] !== u || t[46] !== w
    ? ((T = (0, Q.jsx)(u, { children: w })),
      (t[45] = u),
      (t[46] = w),
      (t[47] = T))
    : (T = t[47]);
  let E;
  return (
    t[48] !== d || t[49] !== T || t[50] !== x
      ? ((E = (0, Q.jsxs)(d, { children: [x, T] })),
        (t[48] = d),
        (t[49] = T),
        (t[50] = x),
        (t[51] = E))
      : (E = t[51]),
    E
  );
}
function Kn(e) {
  return (0, Q.jsx)(
    G.CheckboxItem,
    { checked: !0, disabled: !0, children: (0, Q.jsx)(tn, { effort: e }) },
    e,
  );
}
function qn(e) {
  return e.supportedReasoningEfforts.some(Jn);
}
function Jn(e) {
  let { reasoningEffort: t } = e;
  return t === `persistent`;
}
var Yn, Q, Xn;
function Zn() {
  return (Zn = e(() => {
    ((Yn = Ke()),
      Te(),
      L(),
      en(),
      He(),
      _t(),
      xt(),
      T(),
      Ot(),
      _(),
      lt(),
      g(),
      (Q = q()),
      (Xn = [`max`, `ultra`]));
  }))();
}
function Qn(e) {
  let t = (0, gr.c)(27),
    { workConfiguration: n } = e,
    { selectedHostId: r } = it(),
    i = We(r),
    a = ve(ut, r),
    o = J(B),
    s = de(Cn),
    c = de(`2106641128`),
    l = de(`3693343337`),
    u;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(wt, { slug: `agent` })), (t[0] = u))
    : (u = t[0]);
  let d;
  t[1] === n
    ? (d = t[2])
    : ((d =
        n == null
          ? (0, $.jsxs)($.Fragment, {
              children: [
                (0, $.jsx)($.Fragment, {
                  children: (0, $.jsx)(F, {
                    id: `settings.agent.configuration.subtitle.summary.electron`,
                    defaultMessage: `Configure permissions, web access, and agent responses for new chats <a>Learn more</a>`,
                    description: `Summary text for the desktop configuration settings subtitle`,
                    values: { a: $n },
                  }),
                }),
                null,
              ],
            })
          : (0, $.jsx)(F, {
              id: `settings.configuration.subtitle`,
              defaultMessage: `Choose how ChatGPT works on your tasks`,
              description: `Summary for the unified configuration page whose dropdown selects Codex defaults, Work defaults, project configuration, or admin policy`,
            })),
      (t[1] = n),
      (t[2] = d));
  let f;
  t[3] !== o || t[4] !== a || t[5] !== r || t[6] !== n
    ? ((f =
        o || n != null
          ? (0, $.jsxs)(Y, {
              children: [
                (0, $.jsx)(Y.Header, {
                  title:
                    n == null
                      ? (0, $.jsxs)($.Fragment, {
                          children: [
                            (0, $.jsx)($.Fragment, {
                              children: (0, $.jsx)(F, { ...X.agentDefaults }),
                            }),
                            null,
                          ],
                        })
                      : null,
                }),
                (0, $.jsxs)(Y.Content, {
                  children: [
                    (n?.selected ? [] : a).map((e, t) =>
                      (0, $.jsx)(
                        Ht,
                        {
                          content: (0, $.jsxs)($.Fragment, {
                            children: [
                              (0, $.jsx)(Kt, {
                                cwd: null,
                                className: `[&>p]:my-0`,
                                textStyle: { kind: `small` },
                                children: e.summary,
                              }),
                              e.details != null && e.details.length > 0
                                ? (0, $.jsx)(Kt, {
                                    cwd: null,
                                    className: `[&>p]:my-0`,
                                    textStyle: { kind: `small` },
                                    children: e.details,
                                  })
                                : null,
                              e.path == null
                                ? null
                                : (0, $.jsx)(F, {
                                    id: `settings.agent.configuration.notice.fileContext`,
                                    defaultMessage: `File: {path}{location}`,
                                    description: `File path and optional location for a config or rules warning shown in settings`,
                                    values: {
                                      path: (0, $.jsx)(`code`, {
                                        children: e.path,
                                      }),
                                      location:
                                        e.range == null
                                          ? ``
                                          : (0, $.jsx)(F, {
                                              id: `settings.agent.configuration.notice.fileLocationSuffix`,
                                              defaultMessage: ` (line {line}, column {column})`,
                                              description: `Suffix showing the line and column for a config warning in settings`,
                                              values: {
                                                line: e.range.start.line,
                                                column: e.range.start.column,
                                              },
                                            }),
                                    },
                                  }),
                            ],
                          }),
                          Icon: Yt,
                          onPrimaryCtaClick: () => {
                            e.path != null &&
                              vt({
                                hostId: r,
                                path: e.path,
                                ...(e.range == null ? {} : { range: e.range }),
                              });
                          },
                          primaryCtaText:
                            e.path == null
                              ? void 0
                              : (0, $.jsx)(F, {
                                  id: `settings.agent.configuration.notice.openFile`,
                                  defaultMessage: `Open file`,
                                  description: `Button label to open the file associated with a config or rules warning`,
                                }),
                          role: `alert`,
                          type: `warning`,
                        },
                        `${t}:${e.kind}:${e.summary}:${e.path ?? ``}`,
                      ),
                    ),
                    (0, $.jsx)($.Fragment, {
                      children: (0, $.jsx)(rr, {
                        hostId: r,
                        workConfiguration: n,
                      }),
                    }),
                    null,
                  ],
                }),
              ],
            })
          : null),
      (t[3] = o),
      (t[4] = a),
      (t[5] = r),
      (t[6] = n),
      (t[7] = f))
    : (f = t[7]);
  let p;
  t[8] !== l || t[9] !== r || t[10] !== n?.selected
    ? ((p = !n?.selected && l ? (0, $.jsx)(Gn, { hostId: r }) : null),
      (t[8] = l),
      (t[9] = r),
      (t[10] = n?.selected),
      (t[11] = p))
    : (p = t[11]);
  let m;
  t[12] !== c || t[13] !== r || t[14] !== n?.selected
    ? ((m = n?.selected
        ? null
        : (0, $.jsxs)($.Fragment, {
            children: [
              c
                ? (0, $.jsx)(`div`, { children: (0, $.jsx)(Bn, { hostId: r }) })
                : null,
              null,
            ],
          })),
      (t[12] = c),
      (t[13] = r),
      (t[14] = n?.selected),
      (t[15] = m))
    : (m = t[15]);
  let h;
  t[16] !== s || t[17] !== i || t[18] !== r || t[19] !== n?.selected
    ? ((h = n?.selected
        ? null
        : (0, $.jsx)($.Fragment, {
            children:
              s && i.kind === `local` ? (0, $.jsx)(er, { hostId: r }) : null,
          })),
      (t[16] = s),
      (t[17] = i),
      (t[18] = r),
      (t[19] = n?.selected),
      (t[20] = h))
    : (h = t[20]);
  let g;
  return (
    t[21] !== d || t[22] !== f || t[23] !== p || t[24] !== m || t[25] !== h
      ? ((g = (0, $.jsx)($.Fragment, {
          children: (0, $.jsxs)(Mt, {
            title: u,
            subtitle: d,
            children: [f, p, m, h],
          }),
        })),
        (t[21] = d),
        (t[22] = f),
        (t[23] = p),
        (t[24] = m),
        (t[25] = h),
        (t[26] = g))
      : (g = t[26]),
    g
  );
}
function $n(e) {
  return (0, $.jsx)(`a`, {
    className: `inline-flex text-info`,
    href: Bt,
    target: `_blank`,
    rel: `noreferrer`,
    children: e,
  });
}
function er(e) {
  let t = (0, gr.c)(2),
    { hostId: n } = e,
    i = r.primaryRuntime;
  if (i == null) return null;
  let a;
  return (
    t[0] === n
      ? (a = t[1])
      : ((a = (0, $.jsx)(tr, { hostId: n, primaryRuntime: i })),
        (t[0] = n),
        (t[1] = a)),
    a
  );
}
function tr(e) {
  let t = (0, gr.c)(98),
    { hostId: r, primaryRuntime: o } = e,
    s = Ie(v),
    l = ie(),
    u = Ue(),
    { data: d, isLoading: f } = ve(ae, r),
    p;
  t[0] === r ? (p = t[1]) : ((p = { hostId: r }), (t[0] = r), (t[1] = p));
  let m = c(p),
    h;
  t[2] === d ? (h = t[3]) : ((h = d?.find(nr)), (t[2] = d), (t[3] = h));
  let g = h,
    _ = g?.enabled === !0,
    y;
  t[4] !== r || t[5] !== o
    ? ((y = () => o.diagnoseDependencies({ hostId: r })),
      (t[4] = r),
      (t[5] = o),
      (t[6] = y))
    : (y = t[6]);
  let b;
  t[7] === r ? (b = t[8]) : ((b = It(r)), (t[7] = r), (t[8] = b));
  let x;
  t[9] !== y || t[10] !== b
    ? ((x = { queryFn: y, queryKey: b, staleTime: fe.FIVE_SECONDS }),
      (t[9] = y),
      (t[10] = b),
      (t[11] = x))
    : (x = t[11]);
  let S = Se(x),
    C;
  t[12] !== r || t[13] !== o
    ? ((C = {
        mutationFn: () =>
          o.diagnoseDependencies({ hostId: r, probeExecutables: !0 }),
      }),
      (t[12] = r),
      (t[13] = o),
      (t[14] = C))
    : (C = t[14]);
  let w = re(C),
    T;
  t[15] !== o || t[16] !== u
    ? ((T = {
        mutationFn: async (e) => {
          let { release: t } = e;
          return (await bt(u), o.runUpdateNow({ release: t }));
        },
      }),
      (t[15] = o),
      (t[16] = u),
      (t[17] = T))
    : (T = t[17]);
  let E = re(T),
    D;
  t[18] !== r || t[19] !== o || t[20] !== u
    ? ((D = {
        mutationFn: async (e) => {
          let { release: t } = e;
          return (await bt(u), o.resetDependencies({ hostId: r, release: t }));
        },
      }),
      (t[18] = r),
      (t[19] = o),
      (t[20] = u),
      (t[21] = D))
    : (D = t[21]);
  let O = re(D),
    k;
  t[22] === r
    ? (k = t[23])
    : ((k = { mutationFn: () => et({ hostId: r }) }), (t[22] = r), (t[23] = k));
  let A = re(k),
    j = J(yt),
    M = J(Dt),
    N = j?.hostId === r ? j : null,
    P;
  t[24] === s ? (P = t[25]) : ((P = s.get(me)), (t[24] = s), (t[25] = P));
  let I = P,
    L =
      f ||
      m.isPending ||
      w.isPending ||
      E.isPending ||
      O.isPending ||
      A.isPending,
    ne;
  t[26] === N ? (ne = t[27]) : ((ne = Tt(N)), (t[26] = N), (t[27] = ne));
  let R = ne,
    oe =
      S.data?.bundleVersion == null || S.data.bundleVersion.length === 0
        ? null
        : S.data.bundleVersion,
    B;
  t[28] !== w || t[29] !== S || t[30] !== l || t[31] !== s || t[32] !== I
    ? ((B = () => {
        let e = Date.now();
        w.mutateAsync()
          .then((t) => {
            if (
              (n(s, z, gn({ diagnostics: t, durationMs: Date.now() - e })),
              S.refetch(),
              t.installed)
            ) {
              I.success(
                l.formatMessage({
                  id: `settings.agent.dependencies.diagnose.ok`,
                  defaultMessage: `Codex dependencies look healthy`,
                  description: `Toast shown when dependency diagnostics find no problems`,
                }),
              );
              return;
            }
            I.warning(
              l.formatMessage({
                id: `settings.agent.dependencies.diagnose.problem`,
                defaultMessage: `Codex dependencies may need repair. Send /feedback if this keeps happening`,
                description: `Toast shown when dependency diagnostics find problems`,
              }),
            );
          })
          .catch(() => {
            (n(s, z, _n({ durationMs: Date.now() - e })),
              I.danger(
                l.formatMessage({
                  id: `settings.agent.dependencies.diagnose.failed`,
                  defaultMessage: `Couldn’t diagnose Codex dependencies`,
                  description: `Toast shown when dependency diagnostics fail`,
                }),
                {
                  errorAnalytics: {
                    toastId: `settings.agent.dependencies.diagnose.failed`,
                  },
                },
              ));
          });
      }),
      (t[28] = w),
      (t[29] = S),
      (t[30] = l),
      (t[31] = s),
      (t[32] = I),
      (t[33] = B))
    : (B = t[33]);
  let V = B,
    ce;
  t[34] !== S ||
  t[35] !== l ||
  t[36] !== M ||
  t[37] !== O ||
  t[38] !== s ||
  t[39] !== I
    ? ((ce = () => {
        let e = Date.now();
        O.mutateAsync({ release: M })
          .then((t) => {
            (n(
              s,
              Xe,
              vn({
                bundleVersion: t.bundleVersion,
                durationMs: Date.now() - e,
                status: t.status,
              }),
            ),
              S.refetch(),
              I.success(
                l.formatMessage({
                  id: `settings.agent.dependencies.reset.installed`,
                  defaultMessage: `Codex dependencies were reinstalled`,
                  description: `Toast shown when dependency reset and reinstall succeeds`,
                }),
              ));
          })
          .catch((t) => {
            if (Sn(t)) {
              (s.set(yt, null),
                S.refetch(),
                n(
                  s,
                  Xe,
                  vn({
                    bundleVersion: null,
                    durationMs: Date.now() - e,
                    status: `canceled`,
                  }),
                ),
                I.info(
                  l.formatMessage({
                    id: `settings.agent.dependencies.reset.canceled`,
                    defaultMessage: `Codex dependency download canceled`,
                    description: `Toast shown when dependency reset and reinstall is canceled`,
                  }),
                  { id: `install-primary-runtime` },
                ));
              return;
            }
            (n(
              s,
              Xe,
              vn({
                bundleVersion: null,
                durationMs: Date.now() - e,
                status: `failed`,
              }),
            ),
              I.danger(
                l.formatMessage({
                  id: `settings.agent.dependencies.reset.failed`,
                  defaultMessage: `Couldn’t reinstall Codex dependencies`,
                  description: `Toast shown when dependency reset fails`,
                }),
                {
                  errorAnalytics: {
                    toastId: `settings.agent.dependencies.reset.failed`,
                  },
                },
              ));
          });
      }),
      (t[34] = S),
      (t[35] = l),
      (t[36] = M),
      (t[37] = O),
      (t[38] = s),
      (t[39] = I),
      (t[40] = ce))
    : (ce = t[40]);
  let le = ce,
    ue;
  t[41] !== A || t[42] !== S || t[43] !== l || t[44] !== s || t[45] !== I
    ? ((ue = () => {
        A.mutateAsync()
          .then((e) => {
            let { canceled: t } = e;
            if ((s.set(yt, null), S.refetch(), !t)) {
              I.info(
                l.formatMessage({
                  id: `settings.agent.dependencies.cancel.noop`,
                  defaultMessage: `No Codex dependency download is running`,
                  description: `Toast shown when canceling a Codex dependency download but no download is running`,
                }),
              );
              return;
            }
            I.info(
              l.formatMessage({
                id: `settings.agent.dependencies.cancel.canceled`,
                defaultMessage: `Canceling Codex dependency download`,
                description: `Toast shown after requesting cancellation of a Codex dependency download`,
              }),
              { id: `install-primary-runtime` },
            );
          })
          .catch(() => {
            I.danger(
              l.formatMessage({
                id: `settings.agent.dependencies.cancel.failed`,
                defaultMessage: `Couldn’t cancel Codex dependency download`,
                description: `Toast shown when canceling a Codex dependency download fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `settings.agent.dependencies.cancel.failed`,
                },
              },
            );
          });
      }),
      (t[41] = A),
      (t[42] = S),
      (t[43] = l),
      (t[44] = s),
      (t[45] = I),
      (t[46] = ue))
    : (ue = t[46]);
  let de = ue,
    pe;
  t[47] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((pe = (0, $.jsx)(Y.Header, {
        title: (0, $.jsx)(F, { ...X.workspaceDependencies }),
      })),
      (t[47] = pe))
    : (pe = t[47]);
  let H, he;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((H = (0, $.jsx)(F, { ...X.codexDependencies })),
      (he = (0, $.jsx)(F, {
        id: `settings.agent.dependencies.enabled.description`,
        defaultMessage: `Allow ChatGPT to install and expose bundled Node.js and Python tools`,
        description: `Description for the Codex dependencies enabled toggle`,
      })),
      (t[48] = H),
      (t[49] = he))
    : ((H = t[48]), (he = t[49]));
  let ge = f || m.isPending || g == null,
    U;
  t[50] !== M || t[51] !== E || t[52] !== m
    ? ((U = (e) => {
        m.mutate(
          { enabled: e, featureName: i },
          {
            onSuccess: () => {
              e && E.mutate({ release: M });
            },
          },
        );
      }),
      (t[50] = M),
      (t[51] = E),
      (t[52] = m),
      (t[53] = U))
    : (U = t[53]);
  let _e;
  t[54] === l
    ? (_e = t[55])
    : ((_e = l.formatMessage({
        id: `settings.agent.dependencies.enabled.ariaLabel`,
        defaultMessage: `Enable Codex dependencies`,
        description: `Aria label for the Codex dependencies enabled toggle`,
      })),
      (t[54] = l),
      (t[55] = _e));
  let W;
  t[56] !== _ || t[57] !== ge || t[58] !== U || t[59] !== _e
    ? ((W = (0, $.jsx)(te, {
        label: H,
        description: he,
        control: (0, $.jsx)(Le, {
          checked: _,
          disabled: ge,
          onChange: U,
          ariaLabel: _e,
        }),
      })),
      (t[56] = _),
      (t[57] = ge),
      (t[58] = U),
      (t[59] = _e),
      (t[60] = W))
    : (W = t[60]);
  let G, ye;
  t[61] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((G = (0, $.jsx)(F, { ...X.diagnoseWorkspaceDependencies })),
      (ye = (0, $.jsx)(F, {
        id: `settings.agent.dependencies.diagnose.description`,
        defaultMessage: `Checks the current bundle and records diagnostic logs`,
        description: `Description for dependency diagnostics in settings`,
      })),
      (t[61] = G),
      (t[62] = ye))
    : ((G = t[61]), (ye = t[62]));
  let be, xe;
  t[63] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, $.jsx)(a, { className: `icon-2xs` })),
      (xe = (0, $.jsx)(F, {
        id: `settings.agent.dependencies.diagnose.button`,
        defaultMessage: `Diagnose`,
        description: `Button label for dependency diagnostics`,
      })),
      (t[63] = be),
      (t[64] = xe))
    : ((be = t[63]), (xe = t[64]));
  let K;
  t[65] !== w.isPending || t[66] !== V || t[67] !== O.isPending
    ? ((K = (0, $.jsx)(te, {
        label: G,
        description: ye,
        control: (0, $.jsxs)(ee, {
          color: `secondary`,
          size: `toolbar`,
          loading: w.isPending,
          disabled: O.isPending,
          onClick: V,
          children: [be, xe],
        }),
      })),
      (t[65] = w.isPending),
      (t[66] = V),
      (t[67] = O.isPending),
      (t[68] = K))
    : (K = t[68]);
  let we, q;
  t[69] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((we = (0, $.jsx)(F, { ...X.resetWorkspaceDependencies })),
      (q = (0, $.jsx)(F, {
        id: `settings.agent.dependencies.reset.description`,
        defaultMessage: `Downloads a fresh bundle, installs it, and reloads tools`,
        description: `Description for resetting and reinstalling dependencies in settings`,
      })),
      (t[69] = we),
      (t[70] = q))
    : ((we = t[69]), (q = t[70]));
  let Te = R ? A.isPending : O.isPending,
    Ee = !_ || (R ? A.isPending : L),
    De = R ? de : le,
    Oe;
  t[71] === R
    ? (Oe = t[72])
    : ((Oe = R
        ? (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(Be, { className: `icon-2xs` }),
              (0, $.jsx)(F, {
                id: `settings.agent.dependencies.cancel.button`,
                defaultMessage: `Cancel download`,
                description: `Button label for canceling dependency download`,
              }),
            ],
          })
        : (0, $.jsxs)($.Fragment, {
            children: [
              (0, $.jsx)(Ce, { className: `icon-2xs` }),
              (0, $.jsx)(F, {
                id: `settings.agent.dependencies.reset.button`,
                defaultMessage: `Reinstall`,
                description: `Button label for resetting and reinstalling dependencies`,
              }),
            ],
          })),
      (t[71] = R),
      (t[72] = Oe));
  let ke;
  t[73] !== Te || t[74] !== Ee || t[75] !== De || t[76] !== Oe
    ? ((ke = (0, $.jsx)(te, {
        label: we,
        description: q,
        control: (0, $.jsx)(ee, {
          color: `danger`,
          size: `toolbar`,
          loading: Te,
          disabled: Ee,
          onClick: De,
          children: Oe,
        }),
      })),
      (t[73] = Te),
      (t[74] = Ee),
      (t[75] = De),
      (t[76] = Oe),
      (t[77] = ke))
    : (ke = t[77]);
  let Ae;
  t[78] !== W || t[79] !== K || t[80] !== ke
    ? ((Ae = (0, $.jsx)(Y.Content, {
        children: (0, $.jsxs)(se, { children: [W, K, ke] }),
      })),
      (t[78] = W),
      (t[79] = K),
      (t[80] = ke),
      (t[81] = Ae))
    : (Ae = t[81]);
  let je;
  t[82] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((je = (0, $.jsx)(F, { ...X.currentDependencyVersion })), (t[82] = je))
    : (je = t[82]);
  let Me;
  t[83] !== oe || t[84] !== S.isLoading || t[85] !== R || t[86] !== N
    ? ((Me = R
        ? En(N, Tn(N))
        : S.isLoading
          ? (0, $.jsx)(F, {
              id: `settings.agent.dependencies.bundleVersion.loading`,
              defaultMessage: `Checking…`,
              description: `Status while loading the current dependency bundle version`,
            })
          : (oe ??
            (0, $.jsx)(F, {
              id: `settings.agent.dependencies.bundleVersion.notInstalled`,
              defaultMessage: `Not installed`,
              description: `Status when dependency bundle version is unavailable`,
            }))),
      (t[83] = oe),
      (t[84] = S.isLoading),
      (t[85] = R),
      (t[86] = N),
      (t[87] = Me))
    : (Me = t[87]);
  let Ne;
  t[88] === Me
    ? (Ne = t[89])
    : ((Ne = (0, $.jsxs)(`span`, {
        className: `inline-flex flex-wrap gap-x-1`,
        children: [je, (0, $.jsx)(`span`, { children: Me })],
      })),
      (t[88] = Me),
      (t[89] = Ne));
  let Pe;
  t[90] === S.data?.problems.length
    ? (Pe = t[91])
    : ((Pe = S.data?.problems.length
        ? (0, $.jsx)(`span`, {
            children: (0, $.jsx)(F, {
              id: `settings.agent.dependencies.bundleVersion.problemDescription`,
              defaultMessage: `Run diagnostics or reinstall if tool calls fail`,
              description: `Description shown when dependency diagnostics have problems`,
            }),
          })
        : null),
      (t[90] = S.data?.problems.length),
      (t[91] = Pe));
  let Fe;
  t[92] !== Ne || t[93] !== Pe
    ? ((Fe = (0, $.jsxs)(Y.Footer, {
        className: `flex flex-col gap-1`,
        children: [Ne, Pe],
      })),
      (t[92] = Ne),
      (t[93] = Pe),
      (t[94] = Fe))
    : (Fe = t[94]);
  let Re;
  return (
    t[95] !== Ae || t[96] !== Fe
      ? ((Re = (0, $.jsxs)(Y, { children: [pe, Ae, Fe] })),
        (t[95] = Ae),
        (t[96] = Fe),
        (t[97] = Re))
      : (Re = t[97]),
    Re
  );
}
function nr(e) {
  return e.name === i;
}
function rr(e) {
  let n = (0, gr.c)(22),
    { hostId: r, workConfiguration: i } = e,
    a = Ie(v),
    o = ie(),
    c = ze(),
    [l, u] = (0, _r.useState)(null),
    p;
  n[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = []), (n[0] = p))
    : (p = n[0]);
  let [h, g] = (0, _r.useState)(p),
    _;
  n[1] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = {}), (n[1] = _))
    : (_ = n[1]);
  let [y, b] = (0, _r.useState)(_),
    x = J(D),
    C;
  n[2] === c.state
    ? (C = n[3])
    : ((C = sn(c.state)), (n[2] = c.state), (n[3] = C));
  let w = C,
    T = w.hasValue
      ? r === `local`
        ? w.workspaceRoot
        : null
      : r === `local`
        ? x
        : null,
    E = t(r),
    O = ve(S, r),
    k = r === `local` ? `fallback-to-workspace` : `preserve-null`,
    A;
  n[4] !== r || n[5] !== k
    ? ((A = { hostId: r, cwdMode: k }), (n[4] = r), (n[5] = k), (n[6] = A))
    : (A = n[6]);
  let { data: I, isPending: L } = f(T, A),
    ne;
  n[7] === r ? (ne = n[8]) : ((ne = { hostId: r }), (n[7] = r), (n[8] = ne));
  let { data: R, isPending: re } = ve(Ee, ne),
    ae = I?.config ?? null,
    oe = I?.layers ?? null,
    z = I?.origins ?? null,
    B = R?.requirements ?? null,
    V = sr(oe, o),
    ce = m(oe),
    le = null,
    ue = null;
  for (let e of oe ?? [])
    j(e.name) ? (le = e) : e.name.type === `enterpriseManaged` && (ue = e);
  le ??= ue;
  let de = E == null ? null : `${E}/config.toml`,
    fe = ce == null ? de : s(ce.name),
    pe = {
      key: `user`,
      kind: `user`,
      label:
        i == null
          ? o.formatMessage(X.userConfig)
          : o.formatMessage({
              id: `settings.configuration.codexDefaults`,
              defaultMessage: `Codex`,
              description: `User configuration for Codex on the selected machine in the configuration scope dropdown`,
            }),
      tooltipText: fe ?? `~/.codex/config.toml`,
      filePath: fe,
      expectedVersion: ce?.version ?? null,
      workspaceRoot: null,
      layer: ce,
    },
    H =
      le == null
        ? null
        : {
            key: `managed`,
            kind: `managed`,
            label:
              i == null
                ? o.formatMessage(X.adminConfig)
                : o.formatMessage({
                    id: `settings.configuration.admin`,
                    defaultMessage: `Admin`,
                    description: `Organization-managed configuration in the configuration scope dropdown`,
                  }),
            tooltipText: o.formatMessage({
              id: `settings.agent.configuration.scope.managedDescription`,
              defaultMessage: `Managed by admin policy`,
              description: `Tooltip text for the admin config scope in configuration settings`,
            }),
            filePath: s(le.name),
            expectedVersion: le.version,
            workspaceRoot: null,
            layer: le,
          },
    me = [...V, pe, ...(H == null ? [] : [H])],
    he = V.length > 0,
    ge = me[0]?.key ?? null;
  i == null ? T != null && (ge = `project:${T}`) : (ge = `user`);
  let U =
      me.find((e) => e.key === l) ??
      me.find((e) => e.key === ge) ??
      me[0] ??
      null,
    { data: _e } = ve(at, {
      cwd:
        U?.workspaceRoot == null
          ? T == null
            ? null
            : Pe(T)
          : Pe(U.workspaceRoot),
      hostId: r,
    }),
    W = ur(U?.layer?.config ?? null),
    ye = hr(ae?.approval_policy ?? null) ?? `on-request`,
    be = ae?.sandbox_mode ?? `read-only`,
    xe = W.sandboxMode == null && be === `workspace-write`,
    Se = W.sandboxMode === `workspace-write` || xe,
    Ce = W.approvalPolicy ?? ye,
    K = W.sandboxMode ?? be,
    we = pr(Ce),
    q = mr(K),
    Te = W.networkAccess ?? ae?.sandbox_workspace_write?.network_access ?? !1,
    De = W.webSearch ?? ae?.web_search ?? Ne(K),
    Oe = W.modelVerbosity ?? ae?.model_verbosity ?? null,
    ke = W.reasoningSummary ?? ae?.model_reasoning_summary ?? `auto`,
    Ae = z == null ? null : P(z, `approval_policy`, [`approvalPolicy`]),
    je = z == null ? null : P(z, `sandbox_mode`),
    Me = z == null ? null : P(z, `sandbox_workspace_write`, [`network_access`]),
    Fe = z == null ? null : P(z, `web_search`),
    Re = z == null ? null : P(z, `model_verbosity`),
    Be = z == null ? null : P(z, `model_reasoning_summary`),
    He = U?.kind === `project` ? (U.layer?.disabledReason ?? null) : null,
    Ue = dr(U, o),
    We;
  n[9] === B
    ? (We = n[10])
    : ((We = (e) =>
        B?.allowedApprovalPolicies == null ||
        B.allowedApprovalPolicies.includes(e.value)),
      (n[9] = B),
      (n[10] = We));
  let Ge = vr.filter(We),
    Ke;
  n[11] === B
    ? (Ke = n[12])
    : ((Ke = (e) =>
        B?.allowedSandboxModes == null ||
        B.allowedSandboxModes.includes(e.value)),
      (n[11] = B),
      (n[12] = Ke));
  let qe = br.filter(Ke),
    Je;
  if (n[13] !== O || n[14] !== B?.allowedWebSearchModes) {
    let e = d({
      allowedModes: B?.allowedWebSearchModes ?? null,
      appServerVersion: O,
    });
    ((Je = xr.filter((t) => e.includes(t.value))),
      (n[13] = O),
      (n[14] = B?.allowedWebSearchModes),
      (n[15] = Je));
  } else Je = n[15];
  let Ye = Je,
    Xe = async function (e, t, n) {
      if (U?.filePath == null || h.includes(e)) return;
      let i = U.filePath;
      (g((t) => [...t, e]),
        b((t) => ({ ...t, [e]: void 0 })),
        await (async () => {
          try {
            await a.get(M, r).mutateAsync({
              cwd: r === `local` ? (T ?? x) : null,
              expectedVersion: U.expectedVersion,
              filePath: i,
              keyPath: t,
              kind: U.kind,
              projectWrite:
                U.kind === `project`
                  ? () => kn({ filePath: i, hostId: r, keyPath: t, value: n })
                  : void 0,
              value: n,
            });
          } catch (t) {
            let n = t,
              r =
                n instanceof Error &&
                n.message ===
                  `The sandbox_workspace_write inline table cannot be updated safely.`
                  ? o.formatMessage({
                      id: `settings.agent.configuration.inlineSandboxWriteError`,
                      defaultMessage: `This project uses an inline sandbox table. Edit config.toml directly to change network access`,
                      description: `Error shown when a project uses an inline sandbox table that cannot be edited safely`,
                    })
                  : o.formatMessage({
                      id: `settings.agent.configuration.writeError`,
                      defaultMessage: `Couldn't update this setting. Check config.toml for errors and try again`,
                      description: `Error shown when a configuration setting cannot be saved`,
                    });
            b((t) => ({ ...t, [e]: r }));
          }
        })().finally(() => {
          g((t) => t.filter((t) => t !== e));
        }));
    },
    Ze = L || re,
    Qe = fr({
      intl: o,
      scopeLockReason: Ue,
      origin: Ae,
      selectedScope: U,
      hasOptions: Ge.length > 0,
      restrictedMessage: o.formatMessage({
        id: `settings.agent.configuration.approval.restricted`,
        defaultMessage: `Approval policy is restricted by this installation.`,
        description: `Restriction message for approval policy in configuration settings`,
      }),
    }),
    $e = fr({
      intl: o,
      scopeLockReason: Ue,
      origin: je,
      selectedScope: U,
      hasOptions: qe.length > 0,
      restrictedMessage: o.formatMessage({
        id: `settings.agent.configuration.sandbox.restricted`,
        defaultMessage: `Sandbox mode is restricted by this installation.`,
        description: `Restriction message for sandbox mode in configuration settings`,
      }),
    }),
    et = fr({
      intl: o,
      scopeLockReason: Ue,
      origin: Me,
      selectedScope: U,
      hasOptions: !0,
      restrictedMessage: ``,
    }),
    tt = fr({
      intl: o,
      scopeLockReason: Ue,
      origin: Fe,
      selectedScope: U,
      hasOptions: Ye.length > 0,
      restrictedMessage: o.formatMessage({
        id: `settings.agent.configuration.webSearch.restricted`,
        defaultMessage: `Web search is restricted by this installation`,
        description: `Restriction message for web search in configuration settings`,
      }),
    }),
    nt = fr({
      intl: o,
      scopeLockReason: Ue,
      origin: Re,
      selectedScope: U,
      hasOptions: !0,
      restrictedMessage: ``,
    }),
    rt = fr({
      intl: o,
      scopeLockReason: Ue,
      origin: Be,
      selectedScope: U,
      hasOptions: !0,
      restrictedMessage: ``,
    }),
    it = Ze || He != null,
    ot = it || h.includes(`approval`) || Qe != null,
    st = it || h.includes(`sandbox`) || $e != null,
    ct;
  n[16] === i
    ? (ct = n[17])
    : ((ct = (e) => {
        (u(e), i?.onSelectCodex(), b({}));
      }),
      (n[16] = i),
      (n[17] = ct));
  let lt = ct,
    ut;
  n[18] === i
    ? (ut = n[19])
    : ((ut =
        i == null
          ? (0, $.jsx)(G.SectionLabel, {
              children: (0, $.jsx)(F, { ...X.globalConfig }),
            })
          : null),
      (n[18] = i),
      (n[19] = ut));
  let ft;
  return (
    n[20] === i
      ? (ft = n[21])
      : ((ft =
          i == null
            ? null
            : (0, $.jsx)(G.Item, {
                rightIconAsset: i.selected ? N : void 0,
                onSelect: i.onSelect,
                children: i.label,
              })),
        (n[20] = i),
        (n[21] = ft)),
    (0, $.jsxs)(Y, {
      children: [
        (0, $.jsx)(Y.Header, {
          title: (0, $.jsxs)(Ve, {
            align: `start`,
            contentWidth: `menuWide`,
            disabled: me.length === 0,
            triggerButton: (0, $.jsx)(dt, {
              disabled: me.length === 0,
              contentClassName: `truncate`,
              children: i?.selected
                ? i.label
                : (U?.label ??
                  o.formatMessage({
                    id: `settings.agent.configuration.scope.loading`,
                    defaultMessage: `Loading…`,
                    description: `Fallback label while config scope options are loading`,
                  })),
            }),
            children: [
              he
                ? (0, $.jsxs)($.Fragment, {
                    children: [
                      (0, $.jsxs)(G.Section, {
                        children: [
                          (0, $.jsx)(G.SectionLabel, {
                            children: (0, $.jsx)(F, { ...X.projectConfig }),
                          }),
                          V.map((e) =>
                            (0, $.jsx)(
                              ar,
                              {
                                scopeOption: e,
                                selected: !i?.selected && U?.key === e.key,
                                onSelect: () => {
                                  lt(e.key);
                                },
                              },
                              e.key,
                            ),
                          ),
                        ],
                      }),
                      (0, $.jsx)(G.Separator, {}),
                    ],
                  })
                : null,
              (0, $.jsxs)(G.Section, {
                children: [
                  ut,
                  (0, $.jsx)(ar, {
                    scopeOption: pe,
                    selected: !i?.selected && U?.key === pe.key,
                    onSelect: () => {
                      lt(pe.key);
                    },
                  }),
                  ft,
                  H == null
                    ? null
                    : (0, $.jsx)(ar, {
                        scopeOption: H,
                        selected: !i?.selected && U?.key === H.key,
                        onSelect: () => {
                          lt(H.key);
                        },
                      }),
                ],
              }),
            ],
          }),
          actions: i?.selected
            ? null
            : (0, $.jsxs)(ee, {
                color: `ghost`,
                size: `toolbar`,
                disabled: U?.filePath == null,
                onClick: () => {
                  U?.filePath != null &&
                    Lt({
                      path: U.filePath,
                      cwd: U.workspaceRoot == null ? null : Pe(U.workspaceRoot),
                      hostId: r,
                      target: _e?.preferredTarget,
                    });
                },
                children: [
                  (0, $.jsx)(F, {
                    id: `settings.agent.configuration.scope.open`,
                    defaultMessage: `Open config.toml`,
                    description: `Button label to open the selected config file`,
                  }),
                  (0, $.jsx)(Ut, { className: `icon-2xs` }),
                ],
              }),
        }),
        i?.selected
          ? i.content
          : (0, $.jsxs)(Y.Content, {
              children: [
                He == null
                  ? null
                  : (0, $.jsx)(Ht, { content: He, Icon: Xt, type: `warning` }),
                (0, $.jsxs)(se, {
                  children: [
                    (0, $.jsx)(te, {
                      label: (0, $.jsx)(F, { ...X.approvalPolicy }),
                      description: (0, $.jsx)(or, {
                        error: y.approval,
                        lockReason: Qe,
                        children: (0, $.jsx)(F, {
                          id: `settings.agent.configuration.approval.definition`,
                          defaultMessage: `Choose when ChatGPT asks for approval`,
                          description: `Definition for approval policy in configuration settings`,
                        }),
                      }),
                      control: (0, $.jsx)(Ve, {
                        align: `end`,
                        contentWidth: `panelWide`,
                        disabled: ot,
                        triggerButton: (0, $.jsx)(dt, {
                          disabled: ot,
                          contentClassName: `truncate`,
                          children: we == null ? Ce : o.formatMessage(we.label),
                        }),
                        children: Ge.map((e) =>
                          (0, $.jsx)(
                            G.Item,
                            {
                              rightIconAsset: e.value === Ce ? N : void 0,
                              subTextAllowWrap: !0,
                              onSelect: () => {
                                Xe(`approval`, `approval_policy`, e.value);
                              },
                              SubText: (0, $.jsx)(`div`, {
                                className: `pt-1 text-sm text-secondary`,
                                children: e.description,
                              }),
                              children: (0, $.jsx)(`span`, {
                                className: `text-sm`,
                                children: o.formatMessage(e.label),
                              }),
                            },
                            e.value,
                          ),
                        ),
                      }),
                    }),
                    (0, $.jsx)(te, {
                      label: (0, $.jsx)(F, { ...X.sandboxSettings }),
                      description: (0, $.jsx)(or, {
                        error: y.sandbox,
                        lockReason: $e,
                        children: (0, $.jsx)(F, {
                          id: `settings.agent.configuration.sandbox.definition`,
                          defaultMessage: `Choose how much ChatGPT can do when running commands`,
                          description: `Explains that the sandbox setting chooses the file-access permissions used for commands run by ChatGPT`,
                        }),
                      }),
                      control: (0, $.jsx)(Ve, {
                        align: `end`,
                        contentWidth: `panelWide`,
                        disabled: st,
                        triggerButton: (0, $.jsx)(dt, {
                          disabled: st,
                          contentClassName: `truncate`,
                          children: q == null ? K : o.formatMessage(q.label),
                        }),
                        children: qe.map((e) =>
                          (0, $.jsx)(
                            G.Item,
                            {
                              rightIconAsset: e.value === K ? N : void 0,
                              subTextAllowWrap: !0,
                              onSelect: () => {
                                Xe(`sandbox`, `sandbox_mode`, e.value);
                              },
                              SubText: (0, $.jsx)(`div`, {
                                className: `pt-1 text-sm text-secondary`,
                                children: e.description,
                              }),
                              children: (0, $.jsx)(`span`, {
                                className: `text-sm`,
                                children: o.formatMessage(e.label),
                              }),
                            },
                            e.value,
                          ),
                        ),
                      }),
                    }),
                    Se
                      ? (0, $.jsx)(te, {
                          label: (0, $.jsx)(F, { ...X.networkAccess }),
                          description: (0, $.jsx)(or, {
                            error: y.network,
                            lockReason: et,
                            children: (0, $.jsx)(F, {
                              id: `settings.agent.configuration.network.definition`,
                              defaultMessage: `Allow network access when the sandbox is set to workspace write`,
                              description: `Explains that this toggle controls network access specifically while the command sandbox is in workspace-write mode`,
                            }),
                          }),
                          control: (0, $.jsx)(Le, {
                            checked: Te,
                            disabled: it || h.includes(`network`) || et != null,
                            onChange: (e) => {
                              Xe(
                                `network`,
                                `sandbox_workspace_write.network_access`,
                                e,
                              );
                            },
                            ariaLabel: o.formatMessage({
                              id: `settings.agent.configuration.network.ariaLabel`,
                              defaultMessage: `Allow network access`,
                              description: `Accessible label for toggling network access for commands run in the workspace-write sandbox`,
                            }),
                          }),
                        })
                      : null,
                    (0, $.jsx)(ir, {
                      label: X.webSearch,
                      description: (0, $.jsx)(F, {
                        id: `settings.agent.configuration.webSearch.definition`,
                        defaultMessage: `Choose how ChatGPT accesses the web`,
                        description: `Definition for web search in configuration settings`,
                      }),
                      error: y.webSearch,
                      lockReason: tt,
                      options: Ye,
                      value: De,
                      disabled: it || h.includes(`webSearch`),
                      onSelect: (e) => {
                        Xe(`webSearch`, `web_search`, e);
                      },
                    }),
                    (0, $.jsx)(ir, {
                      label: X.modelVerbosity,
                      description: (0, $.jsx)(F, {
                        id: `settings.agent.configuration.modelVerbosity.definition`,
                        defaultMessage: `Choose how much detail ChatGPT includes in responses`,
                        description: `Definition for model verbosity in configuration settings`,
                      }),
                      error: y.modelVerbosity,
                      lockReason: nt,
                      options: Sr,
                      value: Oe,
                      disabled: it || h.includes(`modelVerbosity`),
                      onSelect: (e) => {
                        Xe(`modelVerbosity`, `model_verbosity`, e);
                      },
                    }),
                    (0, $.jsx)(ir, {
                      label: X.reasoningSummary,
                      description: (0, $.jsx)(F, {
                        id: `settings.agent.configuration.reasoningSummary.definition`,
                        defaultMessage: `Choose how ChatGPT summarizes its reasoning`,
                        description: `Definition for reasoning summary in configuration settings`,
                      }),
                      error: y.reasoningSummary,
                      lockReason: rt,
                      options: Cr,
                      value: ke,
                      disabled: it || h.includes(`reasoningSummary`),
                      onSelect: (e) => {
                        Xe(`reasoningSummary`, `model_reasoning_summary`, e);
                      },
                    }),
                    r === `local` ? null : (0, $.jsx)(un, { hostId: r }),
                  ],
                }),
              ],
            }),
      ],
    })
  );
}
function ir(e) {
  let t = (0, gr.c)(36),
    {
      description: n,
      disabled: r,
      error: i,
      label: a,
      lockReason: o,
      onSelect: s,
      options: c,
      value: l,
    } = e,
    u = ie(),
    d;
  if (t[0] !== c || t[1] !== l) {
    let e;
    (t[3] === l
      ? (e = t[4])
      : ((e = (e) => e.value === l), (t[3] = l), (t[4] = e)),
      (d = c.find(e)),
      (t[0] = c),
      (t[1] = l),
      (t[2] = d));
  } else d = t[2];
  let f = d,
    p = r || o != null,
    m;
  t[5] === a
    ? (m = t[6])
    : ((m = (0, $.jsx)(F, { ...a })), (t[5] = a), (t[6] = m));
  let h;
  t[7] !== n || t[8] !== i || t[9] !== o
    ? ((h = (0, $.jsx)(or, { error: i, lockReason: o, children: n })),
      (t[7] = n),
      (t[8] = i),
      (t[9] = o),
      (t[10] = h))
    : (h = t[10]);
  let g;
  t[11] !== u || t[12] !== a
    ? ((g = u.formatMessage(a)), (t[11] = u), (t[12] = a), (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] !== f || t[15] !== l
    ? ((_ = f == null ? l : (0, $.jsx)(F, { ...f.label })),
      (t[14] = f),
      (t[15] = l),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  t[17] !== p || t[18] !== g || t[19] !== _
    ? ((v = (0, $.jsx)(dt, {
        disabled: p,
        contentClassName: `truncate`,
        "aria-label": g,
        children: _,
      })),
      (t[17] = p),
      (t[18] = g),
      (t[19] = _),
      (t[20] = v))
    : (v = t[20]);
  let y;
  if (t[21] !== s || t[22] !== c || t[23] !== l) {
    let e;
    (t[25] !== s || t[26] !== l
      ? ((e = (e) =>
          (0, $.jsx)(
            G.Item,
            {
              rightIconAsset: e.value === l ? N : void 0,
              subTextAllowWrap: !0,
              onSelect: () => {
                s(e.value);
              },
              SubText:
                e.description == null
                  ? void 0
                  : (0, $.jsx)(`div`, {
                      className: `pt-1 text-sm text-secondary`,
                      children: (0, $.jsx)(F, { ...e.description }),
                    }),
              children: (0, $.jsx)(`span`, {
                className: `text-sm`,
                children: (0, $.jsx)(F, { ...e.label }),
              }),
            },
            e.value ?? `model-default`,
          )),
        (t[25] = s),
        (t[26] = l),
        (t[27] = e))
      : (e = t[27]),
      (y = c.map(e)),
      (t[21] = s),
      (t[22] = c),
      (t[23] = l),
      (t[24] = y));
  } else y = t[24];
  let b;
  t[28] !== p || t[29] !== v || t[30] !== y
    ? ((b = (0, $.jsx)(Ve, {
        align: `end`,
        contentWidth: `panelWide`,
        disabled: p,
        triggerButton: v,
        children: y,
      })),
      (t[28] = p),
      (t[29] = v),
      (t[30] = y),
      (t[31] = b))
    : (b = t[31]);
  let x;
  return (
    t[32] !== m || t[33] !== h || t[34] !== b
      ? ((x = (0, $.jsx)(te, { label: m, description: h, control: b })),
        (t[32] = m),
        (t[33] = h),
        (t[34] = b),
        (t[35] = x))
      : (x = t[35]),
    x
  );
}
function ar(e) {
  let t = (0, gr.c)(7),
    { onSelect: n, scopeOption: r, selected: i } = e,
    a = i ? N : void 0,
    o;
  t[0] === r.label
    ? (o = t[1])
    : ((o = (0, $.jsx)(`span`, {
        className: `truncate text-sm`,
        children: r.label,
      })),
      (t[0] = r.label),
      (t[1] = o));
  let s;
  return (
    t[2] !== n || t[3] !== r.tooltipText || t[4] !== a || t[5] !== o
      ? ((s = (0, $.jsx)(G.Item, {
          rightIconAsset: a,
          tooltipText: r.tooltipText,
          tooltipSide: `right`,
          onSelect: n,
          children: o,
        })),
        (t[2] = n),
        (t[3] = r.tooltipText),
        (t[4] = a),
        (t[5] = o),
        (t[6] = s))
      : (s = t[6]),
    s
  );
}
function or(e) {
  let t = (0, gr.c)(10),
    { children: n, error: r, lockReason: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, $.jsx)(`div`, { children: n })), (t[0] = n), (t[1] = a));
  let o;
  t[2] === i
    ? (o = t[3])
    : ((o =
        i == null
          ? null
          : (0, $.jsxs)(`div`, {
              className: `inline-flex items-center gap-1 text-sm text-warning`,
              children: [
                (0, $.jsx)(Re, {
                  "aria-hidden": !1,
                  legacyIcon: $t,
                  asset16: K,
                  legacyClassName: `icon-2xs`,
                }),
                (0, $.jsx)(`span`, { children: i }),
              ],
            })),
      (t[2] = i),
      (t[3] = o));
  let s;
  t[4] === r
    ? (s = t[5])
    : ((s =
        r == null
          ? null
          : (0, $.jsx)(`div`, {
              className: `text-sm text-danger`,
              children: r,
            })),
      (t[4] = r),
      (t[5] = s));
  let c;
  return (
    t[6] !== a || t[7] !== o || t[8] !== s
      ? ((c = (0, $.jsxs)(`div`, {
          className: `flex flex-col gap-1`,
          children: [a, o, s],
        })),
        (t[6] = a),
        (t[7] = o),
        (t[8] = s),
        (t[9] = c))
      : (c = t[9]),
    c
  );
}
function sr(e, t) {
  if (e == null) return [];
  let n = [];
  for (let r of e) {
    if (r.name.type !== `project`) continue;
    let e = cr(r.name.dotCodexFolder);
    n.push({
      key: `project:${e ?? r.name.dotCodexFolder}`,
      kind: `project`,
      label: t.formatMessage(
        {
          id: `settings.agent.configuration.scope.project`,
          defaultMessage: `{repoName}`,
          description: `Label for a project config scope in configuration settings`,
        },
        { repoName: lr(e ?? r.name.dotCodexFolder) },
      ),
      tooltipText: s(r.name) ?? r.name.dotCodexFolder,
      filePath: s(r.name),
      expectedVersion: r.version,
      workspaceRoot: e,
      layer: r,
    });
  }
  return n;
}
function cr(e) {
  return e.endsWith(`/.codex`) || e.endsWith(`\\.codex`)
    ? e.slice(0, -7)
    : null;
}
function lr(e) {
  return e.split(/[/\\]/).at(-1) || e;
}
function ur(e) {
  if (typeof e != `object` || !e || Array.isArray(e))
    return {
      approvalPolicy: null,
      sandboxMode: null,
      networkAccess: null,
      webSearch: null,
      modelVerbosity: null,
      reasoningSummary: null,
    };
  let t = e.approval_policy,
    n = e.sandbox_mode,
    r = e.sandbox_workspace_write,
    i = e.web_search,
    a = e.model_verbosity,
    o = e.model_reasoning_summary;
  return {
    approvalPolicy: hr(t ?? null),
    sandboxMode:
      n === `read-only` || n === `workspace-write` || n === `danger-full-access`
        ? n
        : null,
    networkAccess:
      typeof r == `object` &&
      r &&
      !Array.isArray(r) &&
      typeof r.network_access == `boolean`
        ? r.network_access
        : null,
    webSearch:
      i === `disabled` || i === `cached` || i === `indexed` || i === `live`
        ? i
        : null,
    modelVerbosity: a === `low` || a === `medium` || a === `high` ? a : null,
    reasoningSummary:
      o === `auto` || o === `concise` || o === `detailed` || o === `none`
        ? o
        : null,
  };
}
function dr(e, t) {
  return e == null
    ? t.formatMessage({
        id: `settings.agent.configuration.scope.unavailable`,
        defaultMessage: `Config scope unavailable.`,
        description: `Message shown when no config scope is available in configuration settings`,
      })
    : e.kind === `managed` || e.filePath == null
      ? t.formatMessage({
          id: `settings.agent.configuration.scope.readOnly`,
          defaultMessage: `This config source cannot be edited here.`,
          description: `Message shown when the selected config scope cannot be edited`,
        })
      : null;
}
function fr({
  intl: e,
  scopeLockReason: t,
  origin: n,
  selectedScope: r,
  hasOptions: i,
  restrictedMessage: a,
}) {
  return (
    t ??
    (i
      ? r?.kind !== `managed` && n != null && j(n.name)
        ? e.formatMessage({
            id: `settings.agent.configuration.control.managed`,
            defaultMessage: `This value is managed by admin policy.`,
            description: `Message shown when a configuration control is managed by admin policy`,
          })
        : null
      : a)
  );
}
function pr(e) {
  return vr.find((t) => t.value === e) ?? yr.find((t) => t.value === e) ?? null;
}
function mr(e) {
  return br.find((t) => t.value === e) ?? null;
}
function hr(e) {
  return e === `untrusted` ||
    e === `on-request` ||
    e === `never` ||
    e === `on-failure`
    ? e
    : null;
}
var gr, _r, $, vr, yr, br, xr, Sr, Cr;
function wr() {
  return (wr = e(() => {
    ((gr = Ke()),
      A(),
      I(),
      Je(),
      ge(),
      qe(),
      Te(),
      Ye(),
      je(),
      (_r = be()),
      L(),
      H(),
      ht(),
      he(),
      o(),
      xn(),
      wn(),
      Ft(),
      Et(),
      On(),
      zt(),
      jt(),
      Rt(),
      ne(),
      He(),
      W(),
      ce(),
      Oe(),
      st(),
      nt(),
      R(),
      Zt(),
      Nt(),
      De(),
      Qt(),
      ke(),
      Jt(),
      Ge(),
      mt(),
      _e(),
      Ze(),
      $e(),
      we(),
      T(),
      le(),
      Vt(),
      qt(),
      zn(),
      Wn(),
      Zn(),
      ln(),
      Ot(),
      St(),
      cn(),
      _(),
      lt(),
      g(),
      E(),
      kt(),
      x(),
      ot(),
      y(),
      ($ = q()),
      (vr = [
        {
          value: `on-request`,
          label: X.onRequest,
          description: `Ask when escalation is requested`,
        },
        {
          value: `never`,
          label: X.never,
          description: `Blocked actions fail instead of requesting approval`,
        },
      ]),
      (yr = [
        { value: `on-failure`, label: X.onFailure },
        { value: `untrusted`, label: X.untrusted },
      ]),
      (br = [
        {
          value: `read-only`,
          label: X.readOnly,
          description: `Can read files, but cannot edit them`,
        },
        {
          value: `workspace-write`,
          label: X.workspaceWrite,
          description: `Can edit files, but only in this workspace`,
        },
        {
          value: `danger-full-access`,
          label: X.fullAccess,
          description: `Can edit files outside this workspace`,
        },
      ]),
      (xr = [
        {
          value: `disabled`,
          label: X.webSearchDisabled,
          description: X.webSearchDisabledDescription,
        },
        {
          value: `cached`,
          label: X.webSearchCached,
          description: X.webSearchCachedDescription,
        },
        {
          value: `indexed`,
          label: X.webSearchIndexed,
          description: X.webSearchIndexedDescription,
        },
        {
          value: `live`,
          label: X.webSearchLive,
          description: X.webSearchLiveDescription,
        },
      ]),
      (Sr = [
        { value: null, label: X.modelDefault, description: null },
        {
          value: `low`,
          label: X.modelVerbosityLow,
          description: X.modelVerbosityLowDescription,
        },
        {
          value: `medium`,
          label: X.modelVerbosityMedium,
          description: X.modelVerbosityMediumDescription,
        },
        {
          value: `high`,
          label: X.modelVerbosityHigh,
          description: X.modelVerbosityHighDescription,
        },
      ]),
      (Cr = [
        {
          value: `auto`,
          label: X.reasoningSummaryAuto,
          description: X.reasoningSummaryAutoDescription,
        },
        {
          value: `concise`,
          label: X.reasoningSummaryConcise,
          description: X.reasoningSummaryConciseDescription,
        },
        {
          value: `detailed`,
          label: X.reasoningSummaryDetailed,
          description: X.reasoningSummaryDetailedDescription,
        },
        {
          value: `none`,
          label: X.reasoningSummaryNone,
          description: X.reasoningSummaryNoneDescription,
        },
      ]));
  }))();
}
function Tr() {
  let e = (0, Er.c)(13),
    [t] = xe(),
    n = J(Wt),
    r;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = { name: `work.cloud-orchestration.preferences` }), (e[0] = r))
    : (r = e[0]);
  let i = ve(ue, r),
    a = J(Qe),
    o = J(B),
    [s, c] = (0, Dr.useState)(null),
    l;
  e[1] !== n || e[2] !== t || e[3] !== s
    ? ((l = s ?? (t.get(`mode`) === `work` ? `work` : n)),
      (e[1] = n),
      (e[2] = t),
      (e[3] = s),
      (e[4] = l))
    : (l = e[4]);
  let u = l;
  if (!i.isCapable || a.status !== `allowed`) {
    let t;
    return (
      e[5] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Or.jsx)(Qn, {})), (e[5] = t))
        : (t = e[5]),
      t
    );
  }
  if (!o) {
    let t;
    return (
      e[6] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((t = (0, Or.jsx)(hn, {})), (e[6] = t))
        : (t = e[6]),
      t
    );
  }
  let d;
  e[7] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, Or.jsx)(F, {
        id: `settings.configuration.workDefaults`,
        defaultMessage: `Work`,
        description: `Account-backed defaults for new Work tasks in the configuration scope dropdown`,
      })),
      (e[7] = d))
    : (d = e[7]);
  let f = u === `work`,
    p,
    m,
    h;
  e[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = () => c(`work`)),
      (m = () => c(`codex`)),
      (h = (0, Or.jsx)(mn, {})),
      (e[8] = p),
      (e[9] = m),
      (e[10] = h))
    : ((p = e[8]), (m = e[9]), (h = e[10]));
  let g;
  return (
    e[11] === f
      ? (g = e[12])
      : ((g = (0, Or.jsx)(Qn, {
          workConfiguration: {
            label: d,
            selected: f,
            onSelect: p,
            onSelectCodex: m,
            content: h,
          },
        })),
        (e[11] = f),
        (e[12] = g)),
    g
  );
}
var Er, Dr, Or;
function kr() {
  return (kr = e(() => {
    ((Er = Ke()),
      Te(),
      (Dr = be()),
      L(),
      H(),
      b(),
      o(),
      wr(),
      At(),
      pn(),
      (Or = q()));
  }))();
}
kr();
export { Tr as ConfigurationPanel };
//# sourceMappingURL=configuration-panel-8b71738d637b.js.map
