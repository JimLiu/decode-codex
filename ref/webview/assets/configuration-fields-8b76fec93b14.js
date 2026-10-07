const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "./dialog-4eacd5ae3845.js",
      "./rolldown-runtime-2d059c5e81f4.js",
      "./app-shared-122c56612a72.js",
      "./app-shared-6fb15e58cd7f.css",
      "./app-initial-69cd8dbddec5.js",
      "./app-initial-341eb5dd9ad5.css",
      "./error-a09977a73175.js",
    ]),
) => i.map((i) => d[i]);
import { n as e, o as t } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $2 as n,
  $k as r,
  $un as i,
  ADt as a,
  Bb as o,
  CEt as s,
  Cit as c,
  Din as l,
  Ey as u,
  Fa as d,
  Fy as f,
  GJt as p,
  GS as m,
  Gjt as h,
  Hcn as g,
  Ia as _,
  JS as v,
  KJt as y,
  KS as b,
  LE as x,
  Lun as S,
  ME as C,
  NDt as w,
  Na as T,
  Nin as E,
  Ny as D,
  Oin as O,
  PE as k,
  Pa as A,
  Q2 as j,
  QJt as M,
  QT as N,
  Qcn as P,
  Qun as F,
  R7t as I,
  RE as L,
  RM as R,
  Rin as z,
  Rtn as B,
  Sit as V,
  TRt as H,
  Ty as U,
  US as W,
  Ucn as G,
  WS as K,
  Wjt as q,
  XT as ee,
  YS as J,
  ZJt as te,
  ZS as ne,
  _7t as re,
  _Yt as ie,
  aS as ae,
  ajt as oe,
  cC as se,
  cE as ce,
  cfn as Y,
  cjt as le,
  dYt as ue,
  dkt as de,
  e8 as fe,
  eA as pe,
  eC as me,
  eln as he,
  f5 as ge,
  f7t as _e,
  gC as ve,
  gYt as ye,
  gtt as be,
  h7 as xe,
  i6 as Se,
  iS as Ce,
  ikt as we,
  j7t as Te,
  jEt as Ee,
  k5 as De,
  lE as Oe,
  lkt as ke,
  lo as Ae,
  mC as je,
  mkt as Me,
  ms as Ne,
  ntt as Pe,
  o9t as Fe,
  oC as Ie,
  oS as Le,
  pC as Re,
  ps as ze,
  q7 as Be,
  qS as Ve,
  r6 as He,
  rS as Ue,
  sfn as We,
  tC as Ge,
  tS as Ke,
  u8 as qe,
  u9t as Je,
  uYt as Ye,
  uo as Xe,
  vYt as Ze,
  vtt as Qe,
  y7t as $e,
  yZt as et,
  zM as tt,
  zb as nt,
  ztn as rt,
} from "./app-shared-122c56612a72.js";
import {
  B_n as it,
  H_n as at,
  Jft as ot,
  Jln as st,
  KFn as ct,
  KG as lt,
  QW as ut,
  Qft as dt,
  UG as ft,
  UW as pt,
  Uln as mt,
  VW as ht,
  V_n as gt,
  Vln as _t,
  WG as vt,
  XFt as yt,
  XS as bt,
  XW as xt,
  YFt as St,
  Yln as Ct,
  ZS as wt,
  ZW as Tt,
  _zn as Et,
  aG as Dt,
  cG as Ot,
  e1t as kt,
  eyn as At,
  gK as jt,
  hK as Mt,
  iK as Nt,
  lG as Pt,
  n1t as Ft,
  oG as It,
  oK as Lt,
  qFn as Rt,
  qG as zt,
  qln as Bt,
  rG as Vt,
  sG as Ht,
  sRn as Ut,
  t1t as Wt,
  tG as Gt,
  tyn as Kt,
  uG as qt,
} from "./app-initial-69cd8dbddec5.js";
import {
  m as Jt,
  n as Yt,
  p as Xt,
  r as Zt,
} from "./codex-diff-css-4ba7916df144.js";
import { t as Qt } from "./register-pierre-themes-c8b5f9a9419a.js";
import { n as $t, t as en } from "./File-d96464e4b6c6.js";
import { n as tn, t as nn } from "./file-diff-e453bdb9267b.js";
import {
  a as rn,
  n as an,
  o as on,
  s as sn,
} from "./result-values-9b5b29c0f518.js";
import { n as cn, t as ln } from "./editor-b8512a110f36.js";
import { n as un, r as dn } from "./validation-message-dabbd316d1ac.js";
import { n as fn, t as pn } from "./bundle-24a90aa06873.js";
import { n as mn, t as hn } from "./error-a09977a73175.js";
function gn(e) {
  let t = (0, Sn.c)(45),
    { id: n, issue: r } = e,
    i = z(),
    a = (0, Cn.useId)(),
    o = (0, Cn.useId)(),
    [s, c] = (0, Cn.useState)(!1),
    l = Tn[`${r.code}Label`],
    u = Tn[`${r.code}Help`],
    d = `${a}-summary`,
    f;
  t[0] === l
    ? (f = t[1])
    : ((f = (0, wn.jsx)(E, { ...l })), (t[0] = l), (t[1] = f));
  let p;
  t[2] !== d || t[3] !== f
    ? ((p = (0, wn.jsx)(`span`, {
        id: d,
        className: `select-none`,
        children: f,
      })),
      (t[2] = d),
      (t[3] = f),
      (t[4] = p))
    : (p = t[4]);
  let m;
  t[5] === u
    ? (m = t[6])
    : ((m = (0, wn.jsx)(E, { ...u })), (t[5] = u), (t[6] = m));
  let h;
  t[7] === i
    ? (h = t[8])
    : ((h = i.formatMessage(Tn.details)), (t[7] = i), (t[8] = h));
  let g = `${a}-summary`,
    _;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, wn.jsx)(x, { asset: nt })), (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] !== h || t[11] !== g
    ? ((v = (0, wn.jsx)(ae, {
        asChild: !0,
        children: (0, wn.jsx)(`button`, {
          "aria-label": h,
          "aria-describedby": g,
          className: `inline-flex cursor-interaction rounded-sm focus-visible:outline-2 focus-visible:outline-ring`,
          type: `button`,
          children: _,
        }),
      })),
      (t[10] = h),
      (t[11] = g),
      (t[12] = v))
    : (v = t[12]);
  let y;
  t[13] !== s || t[14] !== m || t[15] !== v
    ? ((y = (0, wn.jsx)(ee, { disabled: s, tooltipContent: m, children: v })),
      (t[13] = s),
      (t[14] = m),
      (t[15] = v),
      (t[16] = y))
    : (y = t[16]);
  let b;
  t[17] === l
    ? (b = t[18])
    : ((b = (0, wn.jsx)(E, { ...l })), (t[17] = l), (t[18] = b));
  let S;
  t[19] !== b || t[20] !== a
    ? ((S = (0, wn.jsx)(Ce, { id: a, children: b })),
      (t[19] = b),
      (t[20] = a),
      (t[21] = S))
    : (S = t[21]);
  let C;
  t[22] === u
    ? (C = t[23])
    : ((C = (0, wn.jsx)(E, { ...u })), (t[22] = u), (t[23] = C));
  let w;
  t[24] !== o || t[25] !== C
    ? ((w = (0, wn.jsx)(`p`, { id: o, children: C })),
      (t[24] = o),
      (t[25] = C),
      (t[26] = w))
    : (w = t[26]);
  let T;
  t[27] === r.valuesSaved
    ? (T = t[28])
    : ((T = r.valuesSaved
        ? (0, wn.jsx)(`p`, { children: (0, wn.jsx)(E, { ...Tn.valuesSaved }) })
        : null),
      (t[27] = r.valuesSaved),
      (t[28] = T));
  let D;
  t[29] !== S || t[30] !== w || t[31] !== T
    ? ((D = (0, wn.jsxs)(`div`, {
        className: `flex flex-col gap-3 p-2 text-sm select-text`,
        children: [S, w, T],
      })),
      (t[29] = S),
      (t[30] = w),
      (t[31] = T),
      (t[32] = D))
    : (D = t[32]);
  let O;
  t[33] !== o || t[34] !== D || t[35] !== a
    ? ((O = (0, wn.jsx)(Ue, {
        "aria-labelledby": a,
        "aria-describedby": o,
        size: `large`,
        variant: `menu`,
        children: D,
      })),
      (t[33] = o),
      (t[34] = D),
      (t[35] = a),
      (t[36] = O))
    : (O = t[36]);
  let k;
  t[37] !== s || t[38] !== O || t[39] !== y
    ? ((k = (0, wn.jsxs)(Ke, { open: s, onOpenChange: c, children: [y, O] })),
      (t[37] = s),
      (t[38] = O),
      (t[39] = y),
      (t[40] = k))
    : (k = t[40]);
  let A;
  return (
    t[41] !== n || t[42] !== k || t[43] !== p
      ? ((A = (0, wn.jsxs)(`span`, {
          id: n,
          className: `inline-flex items-center gap-1 text-xs text-danger`,
          children: [p, k],
        })),
        (t[41] = n),
        (t[42] = k),
        (t[43] = p),
        (t[44] = A))
      : (A = t[44]),
    A
  );
}
function _n(e) {
  let t = (0, Sn.c)(16),
    { issues: n, announce: r } = e,
    i = r === void 0 || r;
  if (n.length === 0) return null;
  let a;
  t[0] === n ? (a = t[1]) : ((a = n.filter(xn)), (t[0] = n), (t[1] = a));
  let o = a,
    s;
  t[2] === n ? (s = t[3]) : ((s = n.filter(bn)), (t[2] = n), (t[3] = s));
  let c = s,
    l = i ? `alert` : void 0,
    u;
  t[4] === o.length
    ? (u = t[5])
    : ((u =
        o.length > 0
          ? (0, wn.jsx)(E, {
              id: `restricted.environmentSetup.saveErrors.summary.invalid`,
              defaultMessage: `Fix {count, plural, one {# error} other {# errors}} to save`,
              description: `Compact environment save footer counting invalid fields that need correction`,
              values: { count: o.length },
            })
          : null),
      (t[4] = o.length),
      (t[5] = u));
  let d;
  t[6] !== c || t[7] !== o.length
    ? ((d =
        o.length === 0 && c.length > 0
          ? (0, wn.jsx)(E, {
              id: `restricted.environmentSetup.saveErrors.summary.values`,
              defaultMessage: `Check {count, plural, one {# value save} other {# value saves}}`,
              description: `Compact environment footer counting value writes that failed or have an unconfirmed outcome; the input is not necessarily invalid`,
              values: { count: c.length },
            })
          : null),
      (t[6] = c),
      (t[7] = o.length),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] === n
    ? (f = t[10])
    : ((f = n.filter(yn).map(vn)), (t[9] = n), (t[10] = f));
  let p;
  return (
    t[11] !== l || t[12] !== u || t[13] !== d || t[14] !== f
      ? ((p = (0, wn.jsxs)(`div`, {
          className: `flex min-w-0 flex-1 flex-col gap-1 text-xs text-danger select-none`,
          role: l,
          children: [u, d, f],
        })),
        (t[11] = l),
        (t[12] = u),
        (t[13] = d),
        (t[14] = f),
        (t[15] = p))
      : (p = t[15]),
    p
  );
}
function vn(e, t) {
  return (0, wn.jsx)(gn, { issue: e }, t);
}
function yn(e) {
  let { field: t } = e;
  return t == null;
}
function bn(e) {
  let { field: t } = e;
  return t != null;
}
function xn(e) {
  let { code: t } = e;
  return [
    `name`,
    `repository`,
    `key`,
    `duplicate`,
    `reserved`,
    `domains`,
    `value`,
    `connection`,
  ].includes(t);
}
var Sn, Cn, wn, Tn;
function En() {
  return (En = e(() => {
    ((Sn = We()),
      o(),
      (Cn = Y()),
      O(),
      L(),
      Le(),
      N(),
      (wn = he()),
      (Tn = l({
        nameLabel: {
          id: `restricted.environmentSetup.saveErrors.name.label`,
          defaultMessage: `Name required`,
          description: `Short field error for an empty environment name`,
        },
        repositoryLabel: {
          id: `restricted.environmentSetup.saveErrors.repository.label`,
          defaultMessage: `Check repository`,
          description: `Short field error for an incomplete environment repository selection`,
        },
        keyLabel: {
          id: `restricted.environmentSetup.saveErrors.key.label`,
          defaultMessage: `Invalid key`,
          description: `Short error beside a malformed cloud environment secret key`,
        },
        duplicateLabel: {
          id: `restricted.environmentSetup.saveErrors.duplicate.label`,
          defaultMessage: `Duplicate key`,
          description: `Short error beside a cloud environment secret whose key is already used`,
        },
        reservedLabel: {
          id: `restricted.environmentSetup.saveErrors.reserved.label`,
          defaultMessage: `Reserved key`,
          description: `Short error beside a proxy secret key reserved for platform configuration`,
        },
        "reserved-targetLabel": {
          id: `restricted.environmentSetup.saveErrors.reservedTarget.label`,
          defaultMessage: `Reserved key`,
          description: `Global environment save error when the server rejects a platform-reserved proxy secret key without identifying the affected field`,
        },
        domainsLabel: {
          id: `restricted.environmentSetup.saveErrors.domains.label`,
          defaultMessage: `Check domains`,
          description: `Short error beside invalid cloud environment allowed domains`,
        },
        valueLabel: {
          id: `restricted.environmentSetup.saveErrors.value.label`,
          defaultMessage: `Value required`,
          description: `Short error for a required secret value before reviewing an environment`,
        },
        connectionLabel: {
          id: `restricted.environmentSetup.saveErrors.connection.label`,
          defaultMessage: `Check connection`,
          description: `Short error beside an invalid environment outbound identity attachment`,
        },
        "save-valueLabel": {
          id: `restricted.environmentSetup.saveErrors.saveValue.label`,
          defaultMessage: `Couldn’t save value`,
          description: `Short service failure beside a specific cloud environment secret; does not imply invalid input`,
        },
        unconfirmedLabel: {
          id: `restricted.environmentSetup.saveErrors.unconfirmed.label`,
          defaultMessage: `Save unconfirmed`,
          description: `Short status for a value creation that may have succeeded without returning its ID`,
        },
        conflictLabel: {
          id: `restricted.environmentSetup.saveErrors.conflict.label`,
          defaultMessage: `Environment changed`,
          description: `Short global save failure when an environment revision changed elsewhere`,
        },
        authenticationLabel: {
          id: `restricted.environmentSetup.saveErrors.authentication.label`,
          defaultMessage: `Check sign-in`,
          description: `Short global environment save failure for missing or changed authentication`,
        },
        permissionLabel: {
          id: `restricted.environmentSetup.saveErrors.permission.label`,
          defaultMessage: `Permission denied`,
          description: `Short global environment save failure when the user lacks access`,
        },
        "not-foundLabel": {
          id: `restricted.environmentSetup.saveErrors.notFound.label`,
          defaultMessage: `No longer available`,
          description: `Short global environment save failure when a server resource is missing`,
        },
        unavailableLabel: {
          id: `restricted.environmentSetup.saveErrors.unavailable.label`,
          defaultMessage: `Save unconfirmed`,
          description: `Short global status when the environment save response was lost or invalid`,
        },
        requestLabel: {
          id: `restricted.environmentSetup.saveErrors.request.label`,
          defaultMessage: `Couldn’t save environment`,
          description: `Short global error when no field-specific cause is known`,
        },
        nameHelp: {
          id: `restricted.environmentSetup.saveErrors.name.help`,
          defaultMessage: `Enter a name for this environment`,
          description: `Explanation for an empty environment name in save-error details`,
        },
        repositoryHelp: {
          id: `restricted.environmentSetup.saveErrors.repository.help`,
          defaultMessage: `Select a repository with an available default branch before saving`,
          description: `Explanation of an incomplete repository selection in environment save-error details`,
        },
        keyHelp: {
          id: `restricted.environmentSetup.saveErrors.key.help`,
          defaultMessage: `Use a letter or underscore first, followed by letters, digits, or underscores, without surrounding spaces`,
          description: `Explanation of the environment variable grammar for a proxy secret key`,
        },
        duplicateHelp: {
          id: `restricted.environmentSetup.saveErrors.duplicate.help`,
          defaultMessage: `Each secret must have a unique key; rename this secret or remove the duplicate`,
          description: `Correction for duplicate secret names or environment variable targets`,
        },
        reservedHelp: {
          id: `restricted.environmentSetup.saveErrors.reserved.help`,
          defaultMessage: `This key is reserved for platform configuration; rename or remove this proxy secret before saving`,
          description: `Explains how to correct a proxy secret that overrides a platform-owned variable`,
        },
        "reserved-targetHelp": {
          id: `restricted.environmentSetup.saveErrors.reservedTarget.help`,
          defaultMessage: `One or more proxy secrets use a key reserved for platform configuration. Rename or remove those secrets before saving; your edits are still here.`,
          description: `Recovery guidance for a server rejection that identifies a reserved proxy secret key but does not identify which field; asks the user to rename or remove the affected secrets and reassures them their edits are preserved`,
        },
        domainsHelp: {
          id: `restricted.environmentSetup.saveErrors.domains.help`,
          defaultMessage: `Use hostnames without URLs, paths, or ports; proxy secret domains must be exact hosts, and lists support up to 1,024 domains`,
          description: `Explains invalid allowed-domain input; network rules can use wildcards but proxy secret destinations cannot`,
        },
        valueHelp: {
          id: `restricted.environmentSetup.saveErrors.value.help`,
          defaultMessage: `Enter a value for this required secret before continuing the review`,
          description: `Explains missing values at the environment review boundary; draft saves can retain unresolved requirements`,
        },
        connectionHelp: {
          id: `restricted.environmentSetup.saveErrors.connection.help`,
          defaultMessage: `Use unique connections and aliases, with at most 16 attachments; aliases start with an uppercase letter followed by up to 63 uppercase letters, digits, or underscores`,
          description: `Explains the existing outbound identity attachment validation rules`,
        },
        "save-valueHelp": {
          id: `restricted.environmentSetup.saveErrors.saveValue.help`,
          defaultMessage: `The service couldn’t save this value; your edits are still here, so try saving again`,
          description: `Explanation for a failed value write whose outcome is known, without blaming valid user input`,
        },
        unconfirmedHelp: {
          id: `restricted.environmentSetup.saveErrors.unconfirmed.manualRetryHelp`,
          defaultMessage: `The service didn’t confirm whether this value was saved. Your input is still here. Saving again may create another stored value.`,
          description: `Explanation beside a value in the environment panel after an unconfirmed creation; the existing Save button retries and may create another stored value`,
        },
        conflictHelp: {
          id: `restricted.environmentSetup.saveErrors.conflict.help`,
          defaultMessage: `This environment changed elsewhere. Your edits are still here; review the refreshed configuration before saving again.`,
          description: `Recovery guidance for a stale environment draft revision, with local edits preserved`,
        },
        authenticationHelp: {
          id: `restricted.environmentSetup.saveErrors.authentication.help`,
          defaultMessage: `Sign in to the account that owns these edits, then try saving again`,
          description: `Recovery guidance for an environment save rejected because authentication changed or expired`,
        },
        permissionHelp: {
          id: `restricted.environmentSetup.saveErrors.permission.help`,
          defaultMessage: `You don’t have permission to save these changes; check your account and environment access`,
          description: `Recovery guidance for an environment save denied by authorization`,
        },
        "not-foundHelp": {
          id: `restricted.environmentSetup.saveErrors.notFound.help`,
          defaultMessage: `The environment or a referenced resource is no longer available; reload it to check its current state`,
          description: `Global resource-not-found guidance without guessing which resource is missing`,
        },
        unavailableHelp: {
          id: `restricted.environmentSetup.saveErrors.unavailable.help`,
          defaultMessage: `The service didn’t return a confirmed result. Your edits are still here; reload the environment to check whether it saved before trying again.`,
          description: `Recovery guidance for a lost or invalid environment save response`,
        },
        requestHelp: {
          id: `restricted.environmentSetup.saveErrors.request.explanation`,
          defaultMessage: `The service rejected this save without identifying a field. Your edits are still here.`,
          description: `Explanation in the environment save error popover when the service rejects a save without identifying an invalid field; reassures the user that their edits are preserved`,
        },
        details: {
          id: `restricted.environmentSetup.saveErrors.details.button`,
          defaultMessage: `Error details`,
          description: `Accessible name of the information button next to an environment save error; opens a persistent explanation`,
        },
        valuesSaved: {
          id: `restricted.environmentSetup.saveErrors.valuesSaved.help`,
          defaultMessage: `Some values were saved before this failure and will be reused on retry; updates to existing values already affect other bindings that use them`,
          description: `Explains successful value writes before a later configuration failure and the shared effect of updating an existing value`,
        },
      })));
  }))();
}
function Dn(e) {
  let t = (0, kn.c)(39),
    {
      disabled: n,
      domains: r,
      value: i,
      onChange: a,
      onInputChange: o,
      showErrors: s,
      purpose: c,
      readOnly: l,
      otherDomainCount: u,
    } = e,
    d = s !== void 0 && s,
    f = c === void 0 ? `network` : c,
    p = l !== void 0 && l,
    m = u === void 0 ? 0 : u,
    h = z(),
    _ = (0, An.useId)(),
    v = (0, An.useId)(),
    [y, b] = (0, An.useState)(!1),
    x = (0, An.useRef)(null),
    S = (0, An.useRef)(r.length),
    C = { allowWildcards: f === `network`, otherDomainCount: m },
    w = f === `secret` || y ? Pt(i.split(`,`)[0]?.trim() ?? ``, r, C) : null,
    T,
    D;
  (t[0] === r.length
    ? ((T = t[1]), (D = t[2]))
    : ((T = () => {
        (r.length > S.current &&
          x.current?.scrollIntoView({ block: `nearest` }),
          (S.current = r.length));
      }),
      (D = [r.length]),
      (t[0] = r.length),
      (t[1] = T),
      (t[2] = D)),
    (0, An.useLayoutEffect)(T, D));
  let O = function (e, t) {
      let n = e.split(/[,\r\n]/),
        i = t ? n.pop() : void 0,
        s = [...r],
        c = [];
      for (let e of n) {
        let t = Ot(e);
        t == null || Pt(e.trim(), s, C) != null
          ? e.trim() && c.push(e.trim())
          : s.push(t);
      }
      (s.length !== r.length && a(s),
        o([...c, i?.trim()].filter(On).join(`, `)),
        b(c.length > 0));
    },
    k;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, jn.jsx)(E, {
        id: `restricted.environmentSetup.network.domain.help`,
        defaultMessage: `Press Enter to add, or paste a comma- or line-separated list`,
        description: `Instructions for adding one or more allowed cloud environment network domains`,
      })),
      (t[3] = k))
    : (k = t[3]);
  let A = k;
  if (i.trim()) {
    let e;
    (t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, jn.jsx)(E, {
          id: `restricted.environmentSetup.network.domain.addBeforeSave`,
          defaultMessage: `Press Enter to add this domain before saving`,
          description: `Help text when a cloud environment domain has been typed but not added yet`,
        })),
        (t[4] = e))
      : (e = t[4]),
      (A = e));
  }
  if (w != null) {
    let e = Mn[w],
      n;
    (t[5] === e
      ? (n = t[6])
      : ((n = (0, jn.jsx)(E, { ...e })), (t[5] = e), (t[6] = n)),
      (A = n));
  }
  if (f === `secret`) {
    if (w === `invalid`) {
      let e;
      (t[7] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, jn.jsx)(E, {
            id: `environmentSetup.secret.domain.invalid`,
            defaultMessage: `Enter an exact host, such as api.example.com`,
            description: `Validation error for a malformed proxy-secret destination hostname`,
          })),
          (t[7] = e))
        : (e = t[7]),
        (A = e));
    } else if (w === `limit`) {
      let e;
      (t[8] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, jn.jsx)(E, {
            id: `environmentSetup.secret.domain.limit`,
            defaultMessage: `Secrets can have up to 1,024 destinations in total; remove a domain to add another`,
            description: `Validation error when the combined destinations across cloud environment secrets exceed the supported limit`,
          })),
          (t[8] = e))
        : (e = t[8]),
        (A = e));
    } else if (w === `listSize`) {
      let e;
      (t[9] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, jn.jsx)(E, {
            id: `environmentSetup.secret.domain.listSize`,
            defaultMessage: `The domain list is too long; remove some domains`,
            description: `Validation error asking the user to reduce the total size of a proxy secret's destination list`,
          })),
          (t[9] = e))
        : (e = t[9]),
        (A = e));
    }
  }
  let j = r.map((e, t) =>
      (0, jn.jsxs)(
        St,
        {
          className: `max-w-full gap-1`,
          variant: `outline`,
          children: [
            (0, jn.jsx)(`span`, {
              className: `min-w-0 truncate`,
              title: e,
              children: e,
            }),
            d &&
            (!e.trim() ||
              Pt(e, f === `secret` ? r.slice(0, t) : [], C) != null ||
              t + m >= 1024)
              ? (0, jn.jsx)(gn, {
                  issue: { field: `network-${t}`, code: `domains` },
                })
              : null,
            !p &&
              (0, jn.jsx)(`button`, {
                "aria-label": h.formatMessage(
                  {
                    id: `restricted.environmentSetup.network.domain.remove`,
                    defaultMessage: `Remove {domain}`,
                    description: `Button for removing one allowed cloud environment network domain`,
                  },
                  { domain: e },
                ),
                className: `cursor-interaction rounded-sm text-secondary hover:text-default focus-visible:outline-2 focus-visible:outline-ring`,
                disabled: n,
                type: `button`,
                onClick: () => a(r.filter((e, n) => n !== t)),
                children: (0, jn.jsx)(be, {}),
              }),
          ],
        },
        `${e}-${t}`,
      ),
    ),
    M = !p && `[&>div]:gap-x-2`,
    N;
  t[10] === M
    ? (N = t[11])
    : ((N = g(`flex w-full min-w-0 flex-col gap-1.5`, M)),
      (t[10] = M),
      (t[11] = N));
  let P;
  t[12] !== O ||
  t[13] !== n ||
  t[14] !== j ||
  t[15] !== r ||
  t[16] !== w ||
  t[17] !== _ ||
  t[18] !== h ||
  t[19] !== a ||
  t[20] !== o ||
  t[21] !== v ||
  t[22] !== f ||
  t[23] !== p ||
  t[24] !== i
    ? ((P = p
        ? (0, jn.jsx)(`div`, {
            className: g(
              `flex min-w-0 flex-wrap content-start gap-1 overflow-y-auto`,
              f === `secret` ? `max-h-24` : `h-24`,
            ),
            children:
              r.length > 0
                ? j
                : (0, jn.jsx)(`p`, {
                    className: `text-xs text-secondary select-none`,
                    children: (0, jn.jsx)(E, {
                      id: `restricted.environmentSetup.network.domain.emptyList`,
                      defaultMessage: `No domains added yet`,
                      description: `Empty-state message in the cloud environment allowed-domains editor`,
                    }),
                  }),
          })
        : (0, jn.jsx)(Bt, {
            ref: x,
            leadingControl: (0, jn.jsx)(jn.Fragment, { children: j }),
            "aria-describedby": f === `network` ? `${_} ${v}` : _,
            "aria-invalid": w != null,
            autoFocus: !0,
            "aria-label":
              f === `secret`
                ? h.formatMessage({
                    id: `environmentSetup.secret.domain.input`,
                    defaultMessage: `Allowed secret domains`,
                    description: `Accessible label for adding exact destination hostnames for a proxy secret`,
                  })
                : h.formatMessage({
                    id: `restricted.environmentSetup.sidePanel.network.domains`,
                    defaultMessage: `Additional allowed domains`,
                    description: `Accessible label for entering individually allowed cloud environment network hosts in addition to the selected preset`,
                  }),
            disabled: n,
            placeholder:
              f === `secret`
                ? h.formatMessage({
                    id: `environmentSetup.secret.domain.placeholder`,
                    defaultMessage: `api.example.com`,
                    description: `Example exact destination hostname for a proxy secret`,
                  })
                : h.formatMessage({
                    id: `restricted.environmentSetup.network.domain.placeholder`,
                    defaultMessage: `example.com or *.example.com`,
                    description: `Example allowed network host or wildcard host in a cloud environment`,
                  }),
            value: i,
            variant: `tags`,
            onBlur: () => b(i.trim().length > 0),
            onChange: (e) => {
              let t = e.currentTarget.value;
              t.includes(`,`) ? O(t, !0) : (o(t), b(!1));
            },
            onKeyDown: (e) => {
              e.nativeEvent.isComposing ||
                (e.key === `Enter` || e.key === `,`
                  ? (e.preventDefault(), i.trim() && O(i, !1))
                  : f === `network` &&
                    e.key === `Backspace` &&
                    !i &&
                    r.length > 0 &&
                    a(r.slice(0, -1)));
            },
            onPaste: (e) => {
              let t = e.clipboardData.getData(`text`);
              if (!/[,\r\n]/.test(t)) return;
              e.preventDefault();
              let n = e.currentTarget,
                r = n.selectionStart ?? n.value.length,
                i = n.selectionEnd ?? r;
              O(n.value.slice(0, r) + t + n.value.slice(i), !1);
            },
          })),
      (t[12] = O),
      (t[13] = n),
      (t[14] = j),
      (t[15] = r),
      (t[16] = w),
      (t[17] = _),
      (t[18] = h),
      (t[19] = a),
      (t[20] = o),
      (t[21] = v),
      (t[22] = f),
      (t[23] = p),
      (t[24] = i),
      (t[25] = P))
    : (P = t[25]);
  let F;
  t[26] !== w || t[27] !== A || t[28] !== _ || t[29] !== p
    ? ((F =
        !p &&
        (0, jn.jsx)(`p`, {
          id: _,
          className:
            w == null
              ? `text-xs text-secondary select-none`
              : `text-xs text-danger select-none`,
          role: w == null ? void 0 : `alert`,
          children: A,
        })),
      (t[26] = w),
      (t[27] = A),
      (t[28] = _),
      (t[29] = p),
      (t[30] = F))
    : (F = t[30]);
  let I;
  t[31] !== v || t[32] !== f
    ? ((I =
        f === `network` &&
        (0, jn.jsx)(`p`, {
          id: v,
          className: `text-xs text-secondary select-none`,
          children: (0, jn.jsx)(E, {
            id: `restricted.environmentSetup.network.domain.vpnPolicyHelp`,
            defaultMessage: `For private VPN destinations, add IPv4 addresses or hostnames that already resolve to IPv4. Tailscale MagicDNS is not supported.`,
            description: `Explains in the restricted internet access editor that private VPN destinations must be added as IPv4 addresses or hostnames that resolve to IPv4 through existing DNS; Tailscale MagicDNS, its private hostname service, is unsupported`,
          }),
        })),
      (t[31] = v),
      (t[32] = f),
      (t[33] = I))
    : (I = t[33]);
  let L;
  return (
    t[34] !== P || t[35] !== F || t[36] !== I || t[37] !== N
      ? ((L = (0, jn.jsxs)(`div`, { className: N, children: [P, F, I] })),
        (t[34] = P),
        (t[35] = F),
        (t[36] = I),
        (t[37] = N),
        (t[38] = L))
      : (L = t[38]),
    L
  );
}
function On(e) {
  return !!e;
}
var kn, An, jn, Mn;
function Nn() {
  return (Nn = e(() => {
    ((kn = We()),
      G(),
      (An = Y()),
      O(),
      yt(),
      Qe(),
      Ct(),
      qt(),
      En(),
      (jn = he()),
      (Mn = l({
        duplicate: {
          id: `restricted.environmentSetup.network.domain.duplicate`,
          defaultMessage: `This domain is already allowed`,
          description: `Validation error when adding a duplicate cloud environment network host`,
        },
        ipv4: {
          id: `restricted.environmentSetup.network.domain.ipv4`,
          defaultMessage: `Use a full IPv4 address, such as 192.0.2.1`,
          description: `Validation error for a noncanonical numeric network host`,
        },
        long: {
          id: `restricted.environmentSetup.network.domain.long`,
          defaultMessage: `Hosts must be at most 253 characters, with labels at most 63 characters`,
          description: `Validation error for a cloud environment network host that exceeds hostname length limits`,
        },
        limit: {
          id: `restricted.environmentSetup.network.domain.limit`,
          defaultMessage: `You can add up to 1,024 domains`,
          description: `Validation error when a cloud environment has too many allowed network hosts`,
        },
        listSize: {
          id: `restricted.environmentSetup.network.domain.listSize`,
          defaultMessage: `The allowed domain list is too long`,
          description: `Validation error when cloud environment allowed network hosts exceed the total supported size`,
        },
        url: {
          id: `restricted.environmentSetup.network.domain.url`,
          defaultMessage: `Enter a host without a URL, path, or port`,
          description: `Validation error when a cloud environment allowed network host contains a URL or port`,
        },
        invalid: {
          id: `restricted.environmentSetup.network.domain.invalid`,
          defaultMessage: `Enter a host such as example.com or *.example.com`,
          description: `Validation error for a malformed cloud environment allowed network hostname`,
        },
        wildcard: {
          id: `environmentSetup.secret.domain.wildcard`,
          defaultMessage: `Wildcards are not supported for secrets; enter an exact host`,
          description: `Validation error explaining that proxy secrets require exact destination hostnames`,
        },
      })));
  }))();
}
function Pn(e) {
  let t = (0, Fn.c)(36),
    { disabled: n, domains: r, onChange: i, issues: a } = e,
    o;
  t[0] === a
    ? (o = t[1])
    : ((o = a === void 0 ? [] : a), (t[0] = a), (t[1] = o));
  let s = o,
    c = z(),
    [l, u] = (0, In.useState)(null);
  n && l != null && u(null);
  let d = s.length > 0,
    f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (0, Ln.jsx)(`span`, {
        className: `shrink-0 select-none`,
        children: (0, Ln.jsx)(E, { ...Rn.title }),
      })),
      (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] !== r[0] || t[4] !== r.length
    ? ((p = (0, Ln.jsxs)(`div`, {
        className: `flex min-w-0 items-center justify-between gap-3`,
        children: [
          f,
          (0, Ln.jsx)(`span`, {
            className: `truncate text-secondary`,
            children:
              r.length > 0
                ? (0, Ln.jsx)(E, {
                    id: `restricted.environmentSetup.network.domain.summary`,
                    defaultMessage: `{count, plural, one {# domain} other {# domains}} · {firstDomain}`,
                    description: `Compact allowed-domain summary showing the total count and the first allowed host in cloud environment settings`,
                    values: { count: r.length, firstDomain: r[0] },
                  })
                : (0, Ln.jsx)(E, {
                    id: `restricted.environmentSetup.network.domain.empty`,
                    defaultMessage: `No additional domains`,
                    description: `Summary when no individual cloud environment network domains have been allowed`,
                  }),
          }),
        ],
      })),
      (t[3] = r[0]),
      (t[4] = r.length),
      (t[5] = p))
    : (p = t[5]);
  let h;
  t[6] !== r.length || t[7] !== c
    ? ((h = c.formatMessage(Rn.editLabel, { count: r.length })),
      (t[6] = r.length),
      (t[7] = c),
      (t[8] = h))
    : (h = t[8]);
  let g;
  t[9] === r
    ? (g = t[10])
    : ((g = () => u({ domains: [...r], value: `` })), (t[9] = r), (t[10] = g));
  let _;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, Ln.jsx)(xe, {})), (t[11] = _))
    : (_ = t[11]);
  let v;
  t[12] !== n || t[13] !== h || t[14] !== g
    ? ((v = (0, Ln.jsx)(C, {
        "aria-label": h,
        color: `ghost`,
        disabled: n,
        size: `icon`,
        onClick: g,
        children: _,
      })),
      (t[12] = n),
      (t[13] = h),
      (t[14] = g),
      (t[15] = v))
    : (v = t[15]);
  let y;
  t[16] !== n || t[17] !== s[0]
    ? ((y = !n && s[0] != null && (0, Ln.jsx)(gn, { issue: s[0] })),
      (t[16] = n),
      (t[17] = s[0]),
      (t[18] = y))
    : (y = t[18]);
  let x;
  t[19] !== y || t[20] !== v
    ? ((x = (0, Ln.jsxs)(Ln.Fragment, { children: [v, y] })),
      (t[19] = y),
      (t[20] = v),
      (t[21] = x))
    : (x = t[21]);
  let S;
  t[22] !== x || t[23] !== p
    ? ((S = (0, Ln.jsx)(D, {
        className: `select-none`,
        controlSizing: `content`,
        variant: `featured`,
        size: `compact`,
        label: p,
        control: x,
      })),
      (t[22] = x),
      (t[23] = p),
      (t[24] = S))
    : (S = t[24]);
  let w;
  t[25] !== S || t[26] !== d
    ? ((w = (0, Ln.jsx)(`div`, { "data-environment-invalid": d, children: S })),
      (t[25] = S),
      (t[26] = d),
      (t[27] = w))
    : (w = t[27]);
  let T;
  t[28] !== n || t[29] !== l || t[30] !== s.length || t[31] !== i
    ? ((T =
        l != null && !n
          ? (0, Ln.jsx)(ne, {
              open: !0,
              size: `wide`,
              onOpenChange: (e) => !e && u(null),
              children: (0, Ln.jsxs)(W, {
                as: `form`,
                size: `viewport`,
                onSubmit: (e) => {
                  (e.preventDefault(),
                    e.stopPropagation(),
                    !l.value.trim() && (i(l.domains), u(null)));
                },
                children: [
                  (0, Ln.jsx)(b, {
                    children: (0, Ln.jsx)(m, {
                      title: (0, Ln.jsx)(me, {
                        children: (0, Ln.jsx)(E, { ...Rn.title }),
                      }),
                    }),
                  }),
                  (0, Ln.jsx)(b, {
                    children: (0, Ln.jsx)(Dn, {
                      disabled: n,
                      domains: l.domains,
                      showErrors: s.length > 0,
                      value: l.value,
                      onChange: (e) =>
                        u((t) => (t == null ? null : { ...t, domains: e })),
                      onInputChange: (e) =>
                        u((t) => (t == null ? null : { ...t, value: e })),
                    }),
                  }),
                  (0, Ln.jsx)(b, {
                    children: (0, Ln.jsxs)(K, {
                      children: [
                        (0, Ln.jsx)(C, {
                          color: `secondary`,
                          onClick: () => u(null),
                          children: (0, Ln.jsx)(E, {
                            id: `restricted.environmentSetup.configuration.dialog.cancel`,
                            defaultMessage: `Cancel`,
                            description: `Discard edits in a cloud environment configuration dialog`,
                          }),
                        }),
                        (0, Ln.jsx)(C, {
                          color: `primary`,
                          disabled: !!l.value.trim(),
                          type: `submit`,
                          children: (0, Ln.jsx)(E, {
                            id: `restricted.environmentSetup.configuration.dialog.save`,
                            defaultMessage: `Save`,
                            description: `Apply dialog edits to the cloud environment configuration being edited`,
                          }),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            })
          : null),
      (t[28] = n),
      (t[29] = l),
      (t[30] = s.length),
      (t[31] = i),
      (t[32] = T))
    : (T = t[32]);
  let O;
  return (
    t[33] !== w || t[34] !== T
      ? ((O = (0, Ln.jsxs)(Ln.Fragment, { children: [w, T] })),
        (t[33] = w),
        (t[34] = T),
        (t[35] = O))
      : (O = t[35]),
    O
  );
}
var Fn, In, Ln, Rn;
function zn() {
  return (zn = e(() => {
    ((Fn = We()),
      (In = Y()),
      O(),
      k(),
      Ge(),
      J(),
      Qe(),
      f(),
      Nn(),
      En(),
      (Ln = he()),
      (Rn = l({
        editLabel: {
          id: `restricted.environmentSetup.network.domain.edit`,
          defaultMessage: `Edit additional allowed domains ({count, plural, one {# domain} other {# domains}})`,
          description: `Accessible label for editing individually allowed cloud environment network domains in addition to the selected preset, including their count`,
        },
        title: {
          id: `restricted.environmentSetup.configuration.network.domains`,
          defaultMessage: `Additional allowed domains`,
          description: `Label and editor title for individually allowed cloud environment network domains in addition to the selected preset`,
        },
      })));
  }))();
}
function Bn() {
  let e = (0, Vn.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Hn.jsx)(`p`, {
          className: `text-sm text-danger select-none`,
          role: `alert`,
          children: (0, Hn.jsx)(E, {
            id: `restricted.environmentSetup.batchSecrets.conflict`,
            defaultMessage: `This environment changed elsewhere. Close and reopen the editor to load the latest version, then re-enter your edits`,
            description: `Explains that private batch edits cannot replace a newer environment configuration and how to reopen the latest version`,
          }),
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var Vn, Hn;
function Un() {
  return (Un = e(() => {
    ((Vn = We()), O(), (Hn = he()));
  }))();
}
function Wn(e) {
  let t = (0, Gn.c)(41),
    {
      limit: n,
      entryCount: r,
      onAddKey: i,
      onImport: a,
      onPendingChange: o,
    } = e,
    s = z(),
    c = (0, Kn.useId)(),
    [l, u] = (0, Kn.useState)(``),
    [d, f] = (0, Kn.useState)(null),
    p = (0, Kn.useRef)(!1),
    m;
  t[0] !== a || t[1] !== o
    ? ((m = function (e) {
        let t = a(e);
        (f(t), u(t.ok ? `` : e), o(!t.ok && e.trim().length > 0));
      }),
      (t[0] = a),
      (t[1] = o),
      (t[2] = m))
    : (m = t[2]);
  let h = m,
    g;
  t[3] !== r || t[4] !== n || t[5] !== i || t[6] !== o
    ? ((g = function (e) {
        let {
          value: t,
          selectionStart: a,
          selectionEnd: s,
          selectionDirection: c,
        } = e;
        if (
          (u(t),
          f(null),
          o(t.trim().length > 0),
          !(p.current || !t || /[=\r\n]/.test(t)))
        ) {
          if (r >= n) {
            f({ ok: !1, reason: `limit`, line: 0 });
            return;
          }
          (i(t, (e) => {
            (e?.focus(), e?.setSelectionRange(a, s, c));
          }),
            u(``),
            o(!1));
        }
      }),
      (t[3] = r),
      (t[4] = n),
      (t[5] = i),
      (t[6] = o),
      (t[7] = g))
    : (g = t[7]);
  let _ = g,
    v;
  t[8] === s
    ? (v = t[9])
    : ((v = s.formatMessage({
        id: `environmentSetup.entries.input`,
        defaultMessage: `Paste .env or type a key`,
        description: `Accessible label for adding entries to the network secret or environment variable editor`,
      })),
      (t[8] = s),
      (t[9] = v));
  let y = d?.ok === !1,
    b = d?.ok === !1 ? c : void 0,
    x;
  t[10] === s
    ? (x = t[11])
    : ((x = s.formatMessage({
        id: `environmentSetup.entries.placeholder`,
        defaultMessage: `Paste your .env or type a key`,
        description: `Input accepts dotenv contents to import multiple entries, or a name to add one entry`,
      })),
      (t[10] = s),
      (t[11] = x));
  let S;
  t[12] === _
    ? (S = t[13])
    : ((S = (e) => _(e.currentTarget)), (t[12] = _), (t[13] = S));
  let C;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((C = () => {
        p.current = !0;
      }),
      (t[14] = C))
    : (C = t[14]);
  let w;
  t[15] === _
    ? (w = t[16])
    : ((w = (e) => {
        ((p.current = !1), _(e.currentTarget));
      }),
      (t[15] = _),
      (t[16] = w));
  let T, D;
  t[17] !== h || t[18] !== l
    ? ((T = (e) => {
        e.key === `Enter` &&
          !e.shiftKey &&
          !e.nativeEvent.isComposing &&
          (e.preventDefault(), e.stopPropagation(), h(l));
      }),
      (D = (e) => {
        let t = e.clipboardData.getData(`text/plain`);
        if (
          !t.includes(`=`) &&
          !t.includes(`
`)
        )
          return;
        e.preventDefault();
        let n = e.currentTarget;
        h(l.slice(0, n.selectionStart) + t + l.slice(n.selectionEnd));
      }),
      (t[17] = h),
      (t[18] = l),
      (t[19] = T),
      (t[20] = D))
    : ((T = t[19]), (D = t[20]));
  let O;
  t[21] !== T ||
  t[22] !== D ||
  t[23] !== v ||
  t[24] !== y ||
  t[25] !== b ||
  t[26] !== x ||
  t[27] !== S ||
  t[28] !== w ||
  t[29] !== l
    ? ((O = (0, qn.jsx)(st, {
        "aria-label": v,
        "aria-invalid": y,
        "aria-describedby": b,
        autoComplete: `off`,
        autoFocus: !0,
        focusIndicator: `border`,
        spellCheck: !1,
        placeholder: x,
        rows: 1,
        value: l,
        variant: `compact`,
        onChange: S,
        onCompositionStart: C,
        onCompositionEnd: w,
        onKeyDown: T,
        onPaste: D,
      })),
      (t[21] = T),
      (t[22] = D),
      (t[23] = v),
      (t[24] = y),
      (t[25] = b),
      (t[26] = x),
      (t[27] = S),
      (t[28] = w),
      (t[29] = l),
      (t[30] = O))
    : (O = t[30]);
  let k;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, qn.jsx)(`div`, {
        className: `w-8 shrink-0`,
        "aria-hidden": !0,
      })),
      (t[31] = k))
    : (k = t[31]);
  let A;
  t[32] === O
    ? (A = t[33])
    : ((A = (0, qn.jsxs)(`div`, { className: `flex gap-2`, children: [O, k] })),
      (t[32] = O),
      (t[33] = A));
  let j;
  t[34] !== d || t[35] !== c || t[36] !== n
    ? ((j =
        d?.ok === !1
          ? (0, qn.jsx)(`p`, {
              id: c,
              className: `text-sm text-danger`,
              role: `alert`,
              children:
                d.reason === `limit`
                  ? (0, qn.jsx)(E, {
                      id: `environmentSetup.entries.limit`,
                      defaultMessage: `You can add up to {count} entries; nothing was imported`,
                      description: `An atomic import exceeded this editor's entry limit`,
                      values: { count: n },
                    })
                  : (0, qn.jsx)(E, {
                      id: `environmentSetup.entries.invalid`,
                      defaultMessage: `Line {line} is invalid or repeats an unavailable key; nothing was imported. Enter a new key or use unique KEY=value lines with closed quotes.`,
                      description: `An invalid or duplicate name rejected the entire import without changing any rows`,
                      values: { line: d.line },
                    }),
            })
          : null),
      (t[34] = d),
      (t[35] = c),
      (t[36] = n),
      (t[37] = j))
    : (j = t[37]);
  let M;
  return (
    t[38] !== A || t[39] !== j
      ? ((M = (0, qn.jsxs)(`div`, {
          className: `flex flex-col gap-2`,
          children: [A, j],
        })),
        (t[38] = A),
        (t[39] = j),
        (t[40] = M))
      : (M = t[40]),
    M
  );
}
var Gn, Kn, qn;
function Jn() {
  return (Jn = e(() => {
    ((Gn = We()), (Kn = Y()), O(), Ct(), (qn = he()));
  }))();
}
function Yn(e) {
  let t = (0, Xn.c)(29),
    {
      id: n,
      ariaLabel: r,
      ariaInvalid: i,
      ariaDescribedBy: a,
      onFocus: o,
      onBlur: s,
      hasSavedValue: c,
      optional: l,
      value: u,
      onChange: d,
      scopeControl: f,
    } = e,
    p = l !== void 0 && l,
    m = z(),
    [h, g] = (0, Zn.useState)(!1),
    _;
  t[0] === u
    ? (_ = t[1])
    : ((_ = u.includes(`
`)),
      (t[0] = u),
      (t[1] = _));
  let [v, y] = (0, Zn.useState)(_);
  !v &&
    u.includes(`
`) &&
    y(!0);
  let b;
  t[2] === m
    ? (b = t[3])
    : ((b = m.formatMessage({
        id: `environmentSetup.variables.valuePlaceholder`,
        defaultMessage: `Value`,
        description: `Placeholder for a new cloud environment variable value`,
      })),
      (t[2] = m),
      (t[3] = b));
  let x = b;
  if (c) {
    let e;
    (t[4] !== h || t[5] !== m
      ? ((e = h
          ? m.formatMessage({
              id: `restricted.environmentSetup.variables.keepValue`,
              defaultMessage: `Leave blank to keep saved value`,
              description: `Placeholder explaining how to preserve a saved environment variable value while editing its key`,
            })
          : `••••••••`),
        (t[4] = h),
        (t[5] = m),
        (t[6] = e))
      : (e = t[6]),
      (x = e));
  } else if (p) {
    let e;
    (t[7] === m
      ? (e = t[8])
      : ((e = m.formatMessage({
          id: `environmentSetup.secret.optionalValue`,
          defaultMessage: `Your value (optional)`,
          description: `Placeholder for an optional personal secret value belonging to the signed-in user`,
        })),
        (t[7] = m),
        (t[8] = e)),
      (x = e));
  }
  let S;
  t[9] === o
    ? (S = t[10])
    : ((S = () => {
        (g(!0), o?.());
      }),
      (t[9] = o),
      (t[10] = S));
  let C;
  t[11] === s
    ? (C = t[12])
    : ((C = () => {
        (g(!1), s?.());
      }),
      (t[11] = s),
      (t[12] = C));
  let w;
  t[13] !== a ||
  t[14] !== i ||
  t[15] !== r ||
  t[16] !== n ||
  t[17] !== x ||
  t[18] !== S ||
  t[19] !== C ||
  t[20] !== u
    ? ((w = {
        id: n,
        "aria-label": r,
        "aria-invalid": i,
        "aria-describedby": a,
        autoComplete: `off`,
        spellCheck: !1,
        value: u,
        placeholder: x,
        onFocus: S,
        onBlur: C,
      }),
      (t[13] = a),
      (t[14] = i),
      (t[15] = r),
      (t[16] = n),
      (t[17] = x),
      (t[18] = S),
      (t[19] = C),
      (t[20] = u),
      (t[21] = w))
    : (w = t[21]);
  let T = w,
    E;
  return (
    t[22] !== h ||
    t[23] !== v ||
    t[24] !== d ||
    t[25] !== T ||
    t[26] !== f ||
    t[27] !== u
      ? ((E = v
          ? (0, Qn.jsx)(st, {
              ...T,
              autoFocus: h,
              rows: 3,
              variant: `segmented`,
              trailingControl: f,
              onChange: (e) => d(e.target.value),
            })
          : (0, Qn.jsx)(Bt, {
              ...T,
              variant: `segmented`,
              trailingControl: f,
              onChange: (e) => d(e.target.value),
              onPaste: (e) => {
                let t = e.clipboardData.getData(`text/plain`);
                if (
                  t.includes(`
`)
                ) {
                  e.preventDefault();
                  let n = e.currentTarget;
                  d(
                    u.slice(0, n.selectionStart ?? 0) +
                      t +
                      u.slice(n.selectionEnd ?? u.length),
                  );
                }
              },
            })),
        (t[22] = h),
        (t[23] = v),
        (t[24] = d),
        (t[25] = T),
        (t[26] = f),
        (t[27] = u),
        (t[28] = E))
      : (E = t[28]),
    E
  );
}
var Xn, Zn, Qn;
function $n() {
  return ($n = e(() => {
    ((Xn = We()), (Zn = Y()), O(), Ct(), (Qn = he()));
  }))();
}
function er(e) {
  let t = (0, nr.c)(40),
    {
      id: n,
      value: r,
      personal: i,
      onChange: a,
      ariaLabel: o,
      invalid: s,
      describedBy: c,
      saved: l,
      scopeControl: u,
    } = e,
    d = i !== void 0 && i,
    f = l !== void 0 && l,
    p = z(),
    m = (0, rr.useRef)(null),
    [h, g] = (0, rr.useState)(!1),
    [_, v] = (0, rr.useState)(!1),
    y;
  t[0] === p
    ? (y = t[1])
    : ((y = p.formatMessage({
        id: `environmentSetup.secret.valuePlaceholder`,
        defaultMessage: `Value`,
        description: `Placeholder for a new cloud network secret value`,
      })),
      (t[0] = p),
      (t[1] = y));
  let b = y;
  if (f) {
    let e;
    (t[2] !== _ || t[3] !== p
      ? ((e = _
          ? p.formatMessage({
              id: `restricted.environmentSetup.secret.keepValue`,
              defaultMessage: `Leave blank to keep saved value`,
              description: `Placeholder explaining that a blank secret value preserves the existing credential`,
            })
          : `••••••••••••`),
        (t[2] = _),
        (t[3] = p),
        (t[4] = e))
      : (e = t[4]),
      (b = e));
  } else if (d) {
    let e;
    (t[5] === p
      ? (e = t[6])
      : ((e = p.formatMessage({
          id: `environmentSetup.secret.optionalValue`,
          defaultMessage: `Your value (optional)`,
          description: `Placeholder for an optional personal secret value belonging to the signed-in user`,
        })),
        (t[5] = p),
        (t[6] = e)),
      (b = e));
  }
  let x;
  t[7] !== p || t[8] !== h
    ? ((x = h
        ? p.formatMessage({
            id: `restricted.environmentSetup.configuration.secret.dialog.hide`,
            defaultMessage: `Hide secret value`,
            description: `Accessible label for hiding the currently revealed cloud environment secret value`,
          })
        : p.formatMessage({
            id: `restricted.environmentSetup.configuration.secret.dialog.reveal`,
            defaultMessage: `Reveal secret value`,
            description: `Accessible label for showing or hiding a private cloud environment secret value in its native dialog`,
          })),
      (t[7] = p),
      (t[8] = h),
      (t[9] = x))
    : (x = t[9]);
  let S = x,
    w = r.length === 0,
    T;
  t[10] === h
    ? (T = t[11])
    : ((T = () => {
        let e = m.current,
          t = e?.selectionStart ?? null,
          n = e?.selectionEnd ?? null;
        ((0, ir.flushSync)(() => g(!h)),
          e?.getBoundingClientRect(),
          e?.setSelectionRange(t, n));
      }),
      (t[10] = h),
      (t[11] = T));
  let E;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((E = (0, ar.jsx)(qe, {})), (t[12] = E))
    : (E = t[12]);
  let D;
  t[13] !== n || t[14] !== w || t[15] !== T || t[16] !== S
    ? ((D = (0, ar.jsx)(C, {
        "aria-label": S,
        "aria-controls": n,
        color: `ghost`,
        disabled: w,
        size: `inputIcon`,
        onMouseDown: tr,
        onClick: T,
        children: E,
      })),
      (t[13] = n),
      (t[14] = w),
      (t[15] = T),
      (t[16] = S),
      (t[17] = D))
    : (D = t[17]);
  let O;
  t[18] !== D || t[19] !== S
    ? ((O = (0, ar.jsx)(ee, {
        cloneCustomTrigger: !0,
        tooltipContent: S,
        children: D,
      })),
      (t[18] = D),
      (t[19] = S),
      (t[20] = O))
    : (O = t[20]);
  let k = O,
    A;
  t[21] !== o || t[22] !== p
    ? ((A =
        o ??
        p.formatMessage({
          id: `restricted.environmentSetup.input.secret.value`,
          defaultMessage: `Secret value`,
          description: `Accessible label for a cloud environment secret value`,
        })),
      (t[21] = o),
      (t[22] = p),
      (t[23] = A))
    : (A = t[23]);
  let j = h ? `text` : `password`,
    M = u == null ? `default` : `segmented`,
    N = u == null ? void 0 : k,
    P = u ?? k,
    F,
    I;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = () => v(!0)), (I = () => v(!1)), (t[24] = F), (t[25] = I))
    : ((F = t[24]), (I = t[25]));
  let L;
  t[26] === a
    ? (L = t[27])
    : ((L = (e) => a(e.target.value)), (t[26] = a), (t[27] = L));
  let R;
  return (
    t[28] !== c ||
    t[29] !== n ||
    t[30] !== s ||
    t[31] !== b ||
    t[32] !== A ||
    t[33] !== j ||
    t[34] !== M ||
    t[35] !== N ||
    t[36] !== P ||
    t[37] !== L ||
    t[38] !== r
      ? ((R = (0, ar.jsx)(Bt, {
          id: n,
          ref: m,
          "aria-invalid": s,
          "aria-describedby": c,
          "data-environment-invalid": s,
          "aria-label": A,
          autoComplete: `new-password`,
          placeholder: b,
          type: j,
          value: r,
          variant: M,
          trailingInlineControl: N,
          trailingControl: P,
          onFocus: F,
          onBlur: I,
          onChange: L,
        })),
        (t[28] = c),
        (t[29] = n),
        (t[30] = s),
        (t[31] = b),
        (t[32] = A),
        (t[33] = j),
        (t[34] = M),
        (t[35] = N),
        (t[36] = P),
        (t[37] = L),
        (t[38] = r),
        (t[39] = R))
      : (R = t[39]),
    R
  );
}
function tr(e) {
  return e.preventDefault();
}
var nr, rr, ir, ar;
function or() {
  return (or = e(() => {
    ((nr = We()),
      (rr = Y()),
      (ir = P()),
      O(),
      k(),
      Qe(),
      Ct(),
      N(),
      (ar = he()));
  }))();
}
function sr(e) {
  let t = (0, cr.c)(26),
    {
      id: n,
      configuration: r,
      namespace: i,
      name: a,
      value: o,
      saved: s,
      ariaLabel: c,
      invalid: l,
      describedBy: u,
      onChange: d,
      scopeControl: f,
    } = e,
    p = s !== void 0 && s,
    m;
  t[0] !== r || t[1] !== i
    ? ((m = { configuration: r, namespace: i }),
      (t[0] = r),
      (t[1] = i),
      (t[2] = m))
    : (m = t[2]);
  let { data: h, isError: g, refetch: _ } = re(xt, m),
    v;
  t[3] !== r || t[4] !== h || t[5] !== a
    ? ((v = h == null || r == null ? void 0 : Tt(h, a, r.configId)),
      (t[3] = r),
      (t[4] = h),
      (t[5] = a),
      (t[6] = v))
    : (v = t[6]);
  let y = v,
    b = p || (y != null && y !== `ambiguous`),
    x;
  o.length === 0 &&
    !b &&
    (y === `ambiguous` ? (x = ur.ambiguous) : g && (x = ur.unavailable));
  let S;
  t[7] !== c ||
  t[8] !== u ||
  t[9] !== b ||
  t[10] !== n ||
  t[11] !== l ||
  t[12] !== i ||
  t[13] !== d ||
  t[14] !== f ||
  t[15] !== o
    ? ((S =
        i === `sensitive`
          ? (0, lr.jsx)(er, {
              id: n,
              value: o,
              personal: !0,
              saved: b,
              ariaLabel: c,
              invalid: l,
              describedBy: u,
              onChange: d,
              scopeControl: f,
            })
          : (0, lr.jsx)(Yn, {
              id: n,
              value: o,
              optional: !0,
              hasSavedValue: b,
              ariaLabel: c,
              ariaInvalid: l,
              ariaDescribedBy: u,
              onChange: d,
              scopeControl: f,
            })),
      (t[7] = c),
      (t[8] = u),
      (t[9] = b),
      (t[10] = n),
      (t[11] = l),
      (t[12] = i),
      (t[13] = d),
      (t[14] = f),
      (t[15] = o),
      (t[16] = S))
    : (S = t[16]);
  let w;
  t[17] === x
    ? (w = t[18])
    : ((w =
        x == null
          ? null
          : (0, lr.jsx)(`div`, {
              className: `text-xs text-secondary select-none`,
              role: `status`,
              children: (0, lr.jsx)(E, { ...x }),
            })),
      (t[17] = x),
      (t[18] = w));
  let T;
  t[19] !== g || t[20] !== _
    ? ((T = g
        ? (0, lr.jsx)(C, {
            color: `ghost`,
            size: `compact`,
            onClick: () => void _(),
            children: (0, lr.jsx)(E, { ...ur.retry }),
          })
        : null),
      (t[19] = g),
      (t[20] = _),
      (t[21] = T))
    : (T = t[21]);
  let D;
  return (
    t[22] !== S || t[23] !== w || t[24] !== T
      ? ((D = (0, lr.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-1`,
          children: [S, w, T],
        })),
        (t[22] = S),
        (t[23] = w),
        (t[24] = T),
        (t[25] = D))
      : (D = t[25]),
    D
  );
}
var cr, lr, ur;
function dr() {
  return (dr = e(() => {
    ((cr = We()),
      _e(),
      O(),
      k(),
      $n(),
      ut(),
      or(),
      (lr = he()),
      (ur = l({
        unavailable: {
          id: `environmentSetup.review.secret.unavailable`,
          defaultMessage: `Saved value status unavailable`,
          description: `Personal vault metadata could not be loaded; this does not mean a value is missing`,
        },
        ambiguous: {
          id: `environmentSetup.review.secret.ambiguous`,
          defaultMessage: `Multiple personal values match`,
          description: `Warning that runtime cannot choose between matching personal credentials`,
        },
        retry: {
          id: `environmentSetup.review.secret.retry`,
          defaultMessage: `Retry checking personal values`,
          description: `Retry loading personal vault metadata after a failed read`,
        },
      })));
  }))();
}
function fr(e) {
  let t = (0, hr.c)(56),
    {
      name: n,
      value: r,
      otherDomainCount: i,
      disabled: a,
      readOnly: o,
      invalid: s,
      describedBy: c,
      onChange: l,
    } = e,
    u = z(),
    d = (0, gr.useId)(),
    [f, p] = (0, gr.useState)(null);
  a && f != null && p(null);
  let m;
  t[0] === r
    ? (m = t[1])
    : ((m = r.split(`,`).map(mr).filter(pr)), (t[0] = r), (t[1] = m));
  let h = m,
    g;
  t[2] !== f || t[3] !== i
    ? ((g =
        f != null &&
        !f.input.trim() &&
        f.domains.every(
          (e, t) =>
            Pt(e, f.domains.slice(0, t), {
              allowWildcards: !1,
              otherDomainCount: i,
            }) == null,
        )),
      (t[2] = f),
      (t[3] = i),
      (t[4] = g))
    : (g = t[4]);
  let _ = g,
    v = f != null && !a,
    y;
  t[5] !== a || t[6] !== h
    ? ((y = (e) => {
        p(e && !a ? { domains: h, input: `` } : null);
      }),
      (t[5] = a),
      (t[6] = h),
      (t[7] = y))
    : (y = t[7]);
  let b;
  t[8] !== u || t[9] !== n
    ? ((b = u.formatMessage(
        {
          id: `environmentSetup.review.secret.domainsForSecret`,
          defaultMessage: `Allowed domains for {name}`,
          description: `Accessible label for editing the allowed destinations of a named proxy secret`,
        },
        { name: n },
      )),
      (t[8] = u),
      (t[9] = n),
      (t[10] = b))
    : (b = t[10]);
  let x;
  t[11] === h.length
    ? (x = t[12])
    : ((x = (0, _r.jsx)(E, {
        id: `environmentSetup.review.secret.domainCount`,
        defaultMessage: `{count, plural, =0 {No domains} one {# domain} other {# domains}}`,
        description: `Number of allowed destinations for a proxy secret`,
        values: { count: h.length },
      })),
      (t[11] = h.length),
      (t[12] = x));
  let S;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((S = (0, _r.jsx)(Se, {})), (t[13] = S))
    : (S = t[13]);
  let w;
  t[14] !== c || t[15] !== a || t[16] !== s || t[17] !== b || t[18] !== x
    ? ((w = (0, _r.jsx)(ae, {
        asChild: !0,
        children: (0, _r.jsxs)(C, {
          className: `w-full justify-between`,
          "aria-label": b,
          "aria-invalid": s,
          "aria-describedby": c,
          "data-environment-invalid": s,
          color: `outline`,
          size: `inputControl`,
          disabled: a,
          children: [x, S],
        }),
      })),
      (t[14] = c),
      (t[15] = a),
      (t[16] = s),
      (t[17] = b),
      (t[18] = x),
      (t[19] = w))
    : (w = t[19]);
  let T;
  t[20] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, _r.jsx)(E, {
        id: `environmentSetup.review.secret.domains`,
        defaultMessage: `Allowed domains`,
        description: `Title and input label for allowed HTTPS destinations for a proxy secret`,
      })),
      (t[20] = T))
    : (T = t[20]);
  let D;
  t[21] === d
    ? (D = t[22])
    : ((D = (0, _r.jsx)(Ce, { id: d, children: T })), (t[21] = d), (t[22] = D));
  let O;
  t[23] !== a || t[24] !== f || t[25] !== i || t[26] !== o
    ? ((O =
        f != null &&
        (0, _r.jsx)(Dn, {
          purpose: `secret`,
          disabled: a,
          readOnly: o,
          showErrors: !0,
          domains: f.domains,
          value: f.input,
          otherDomainCount: i,
          onChange: (e) => p({ ...f, domains: e }),
          onInputChange: (e) =>
            p((t) => (t == null ? null : { ...t, input: e })),
        })),
      (t[23] = a),
      (t[24] = f),
      (t[25] = i),
      (t[26] = o),
      (t[27] = O))
    : (O = t[27]);
  let k;
  t[28] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, _r.jsx)(`p`, {
        className: `text-secondary`,
        children: (0, _r.jsx)(E, {
          id: `environmentSetup.review.secret.domainsHelp`,
          defaultMessage: `Only exact hostnames can receive this secret. Without domains, this secret is not sent to any site.`,
          description: `Explains supported proxy secret destinations and the effect of an empty list`,
        }),
      })),
      (t[28] = k))
    : (k = t[28]);
  let A;
  t[29] === o
    ? (A = t[30])
    : ((A =
        !o &&
        (0, _r.jsx)(C, {
          color: `secondary`,
          size: `compact`,
          onClick: () => p(null),
          children: (0, _r.jsx)(E, {
            id: `environmentSetup.secret.domainsCancel`,
            defaultMessage: `Cancel`,
            description: `Discard unconfirmed changes to a secret's allowed destinations and close the popover`,
          }),
        })),
      (t[29] = o),
      (t[30] = A));
  let j = !o && !_,
    M;
  t[31] !== _ || t[32] !== a || t[33] !== f || t[34] !== l || t[35] !== o
    ? ((M = () => {
        (!o && !a && _ && f != null && l(f.domains.join(`, `)), p(null));
      }),
      (t[31] = _),
      (t[32] = a),
      (t[33] = f),
      (t[34] = l),
      (t[35] = o),
      (t[36] = M))
    : (M = t[36]);
  let N;
  t[37] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((N = (0, _r.jsx)(E, {
        id: `environmentSetup.secret.domainsDone`,
        defaultMessage: `Done`,
        description: `Close the domain picker after editing a secret's allowed hostnames`,
      })),
      (t[37] = N))
    : (N = t[37]);
  let P;
  t[38] !== j || t[39] !== M
    ? ((P = (0, _r.jsx)(C, {
        color: `primary`,
        size: `compact`,
        disabled: j,
        onClick: M,
        children: N,
      })),
      (t[38] = j),
      (t[39] = M),
      (t[40] = P))
    : (P = t[40]);
  let F;
  t[41] !== A || t[42] !== P
    ? ((F = (0, _r.jsxs)(`div`, {
        className: `flex justify-end gap-2`,
        children: [A, P],
      })),
      (t[41] = A),
      (t[42] = P),
      (t[43] = F))
    : (F = t[43]);
  let I;
  t[44] !== D || t[45] !== O || t[46] !== F
    ? ((I = (0, _r.jsxs)(`div`, {
        className: `flex flex-col gap-3 p-2 text-sm`,
        children: [D, O, k, F],
      })),
      (t[44] = D),
      (t[45] = O),
      (t[46] = F),
      (t[47] = I))
    : (I = t[47]);
  let L;
  t[48] !== I || t[49] !== d
    ? ((L = (0, _r.jsx)(Ue, {
        size: `large`,
        variant: `menu`,
        "aria-labelledby": d,
        children: I,
      })),
      (t[48] = I),
      (t[49] = d),
      (t[50] = L))
    : (L = t[50]);
  let R;
  return (
    t[51] !== L || t[52] !== v || t[53] !== y || t[54] !== w
      ? ((R = (0, _r.jsxs)(Ke, { open: v, onOpenChange: y, children: [w, L] })),
        (t[51] = L),
        (t[52] = v),
        (t[53] = y),
        (t[54] = w),
        (t[55] = R))
      : (R = t[55]),
    R
  );
}
function pr(e) {
  return e.length > 0;
}
function mr(e) {
  return e.trim();
}
var hr, gr, _r;
function vr() {
  return (vr = e(() => {
    ((hr = We()), (gr = Y()), O(), k(), Qe(), Le(), Nn(), qt(), (_r = he()));
  }))();
}
function yr(e) {
  let t = (0, br.c)(38),
    { name: n, source: r, disabled: i, attached: a, onChange: o } = e,
    s = a !== void 0 && a,
    l = z(),
    u = s ? `ghostActive` : `outline`,
    d = s ? `inputSelect` : `settingsSelect`,
    f;
  t[0] !== l || t[1] !== n
    ? ((f = l.formatMessage(
        {
          id: `environmentSetup.review.secret.scope`,
          defaultMessage: `Scope for {name}`,
          description: `Accessible label for choosing Environment or Personal scope for a named secret`,
        },
        { name: n },
      )),
      (t[0] = l),
      (t[1] = n),
      (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] === r
    ? (p = t[4])
    : ((p =
        r === `user_provided`
          ? (0, xr.jsx)(E, {
              id: `environmentSetup.review.secret.personal`,
              defaultMessage: `Personal`,
              description: `Secret scope whose value belongs to the signed-in user`,
            })
          : (0, xr.jsx)(E, {
              id: `environmentSetup.review.secret.environment`,
              defaultMessage: `Environment`,
              description: `Secret scope shared by users of the environment`,
            })),
      (t[3] = r),
      (t[4] = p));
  let m;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, xr.jsx)(Se, {})), (t[5] = m))
    : (m = t[5]);
  let h;
  t[6] !== i || t[7] !== u || t[8] !== d || t[9] !== f || t[10] !== p
    ? ((h = (0, xr.jsxs)(C, {
        className: `w-36 justify-between`,
        color: u,
        size: d,
        disabled: i,
        "aria-label": f,
        children: [p, m],
      })),
      (t[6] = i),
      (t[7] = u),
      (t[8] = d),
      (t[9] = f),
      (t[10] = p),
      (t[11] = h))
    : (h = t[11]);
  let g;
  t[12] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, xr.jsx)(se.SectionLabel, {
        children: (0, xr.jsx)(E, {
          id: `environmentSetup.secret.typeOfKey`,
          defaultMessage: `Type of key`,
          description: `Heading for choosing Environment or Personal scope for a secret value`,
        }),
      })),
      (t[12] = g))
    : (g = t[12]);
  let _;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_ = (0, xr.jsx)(x, { asset: c, className: `shrink-0` })), (t[13] = _))
    : (_ = t[13]);
  let v;
  t[14] !== o || t[15] !== r
    ? ((v = () => r !== `environment` && o(`environment`)),
      (t[14] = o),
      (t[15] = r),
      (t[16] = v))
    : (v = t[16]);
  let y, b;
  t[17] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((y = (0, xr.jsx)(E, {
        id: `environmentSetup.review.secret.environmentHelp`,
        defaultMessage: `All users of this environment can use this value`,
        description: `Explanation of Environment secret scope`,
      })),
      (b = (0, xr.jsx)(E, {
        id: `environmentSetup.review.secret.environment`,
        defaultMessage: `Environment`,
        description: `Secret scope shared by users of the environment`,
      })),
      (t[17] = y),
      (t[18] = b))
    : ((y = t[17]), (b = t[18]));
  let S;
  t[19] !== i || t[20] !== v
    ? ((S = (0, xr.jsx)(se.RadioItem, {
        variant: `descriptive`,
        disabled: i,
        icon: _,
        value: `environment`,
        onSelect: v,
        SubText: y,
        children: b,
      })),
      (t[19] = i),
      (t[20] = v),
      (t[21] = S))
    : (S = t[21]);
  let w;
  t[22] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((w = (0, xr.jsx)(x, { asset: Ne, className: `shrink-0` })), (t[22] = w))
    : (w = t[22]);
  let T;
  t[23] !== o || t[24] !== r
    ? ((T = () => r !== `user_provided` && o(`user_provided`)),
      (t[23] = o),
      (t[24] = r),
      (t[25] = T))
    : (T = t[25]);
  let D, O;
  t[26] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((D = (0, xr.jsx)(E, {
        id: `environmentSetup.review.secret.personalHelp`,
        defaultMessage: `Each user can add their own key`,
        description: `Explanation of Personal scope; adding a value is optional`,
      })),
      (O = (0, xr.jsx)(E, {
        id: `environmentSetup.review.secret.personal`,
        defaultMessage: `Personal`,
        description: `Secret scope whose value belongs to the signed-in user`,
      })),
      (t[26] = D),
      (t[27] = O))
    : ((D = t[26]), (O = t[27]));
  let k;
  t[28] !== i || t[29] !== T
    ? ((k = (0, xr.jsx)(se.RadioItem, {
        variant: `descriptive`,
        disabled: i,
        icon: w,
        value: `user_provided`,
        onSelect: T,
        SubText: D,
        children: O,
      })),
      (t[28] = i),
      (t[29] = T),
      (t[30] = k))
    : (k = t[30]);
  let A;
  t[31] !== r || t[32] !== S || t[33] !== k
    ? ((A = (0, xr.jsxs)(se.RadioGroup, { value: r, children: [S, k] })),
      (t[31] = r),
      (t[32] = S),
      (t[33] = k),
      (t[34] = A))
    : (A = t[34]);
  let j;
  return (
    t[35] !== A || t[36] !== h
      ? ((j = (0, xr.jsxs)(Ie, {
          contentWidth: `panel`,
          triggerButton: h,
          children: [g, A],
        })),
        (t[35] = A),
        (t[36] = h),
        (t[37] = j))
      : (j = t[37]),
    j
  );
}
var br, xr;
function Sr() {
  return (Sr = e(() => {
    ((br = We()), V(), ze(), O(), k(), Re(), L(), Qe(), (xr = he()));
  }))();
}
function Cr(e) {
  let t = (0, wr.c)(91),
    {
      keyInputRef: n,
      secret: r,
      secrets: i,
      issues: a,
      configuration: o,
      onChange: s,
      onDelete: c,
      readOnly: l,
      disabled: u,
    } = e,
    d = l !== void 0 && l,
    f = u !== void 0 && u,
    p = z(),
    m = (0, Tr.useId)(),
    h,
    g,
    _,
    v,
    y,
    b,
    x,
    S,
    w,
    T,
    E;
  if (
    t[0] !== o ||
    t[1] !== f ||
    t[2] !== m ||
    t[3] !== p ||
    t[4] !== a ||
    t[5] !== n ||
    t[6] !== s ||
    t[7] !== d ||
    t[8] !== r
  ) {
    let e = lt(r);
    E =
      r.injectionTarget ??
      (`environment_variable` in e
        ? {
            type: `environment_variable`,
            name: e.environment_variable,
            domain: e.allowed_domains?.join(`, `) ?? ``,
          }
        : {
            type: `http_header`,
            name: e.http_header.header_name,
            domain: e.http_header.allowed_domains.join(`, `),
          });
    let i;
    if (t[20] !== a || t[21] !== r.id) {
      let e;
      (t[23] === r.id
        ? (e = t[24])
        : ((e = (e) => {
            let { field: t } = e;
            return t === `secret-${r.id}-key`;
          }),
          (t[23] = r.id),
          (t[24] = e)),
        (i = a.find(e)),
        (t[20] = a),
        (t[21] = r.id),
        (t[22] = i));
    } else i = t[22];
    let c = i,
      l;
    if (t[25] !== a || t[26] !== r.id) {
      let e;
      (t[28] === r.id
        ? (e = t[29])
        : ((e = (e) => {
            let { field: t } = e;
            return t === `secret-${r.id}-value`;
          }),
          (t[28] = r.id),
          (t[29] = e)),
        (l = a.find(e)),
        (t[25] = a),
        (t[26] = r.id),
        (t[27] = l));
    } else l = t[27];
    let u = l,
      C;
    if (t[30] !== a || t[31] !== r.id) {
      let e;
      (t[33] === r.id
        ? (e = t[34])
        : ((e = (e) => {
            let { field: t } = e;
            return t === `secret-${r.id}-domains`;
          }),
          (t[33] = r.id),
          (t[34] = e)),
        (C = a.find(e)),
        (t[30] = a),
        (t[31] = r.id),
        (t[32] = C));
    } else C = t[32];
    h = C;
    let D;
    (t[35] !== p || t[36] !== r.source
      ? ((D =
          r.source === `user_provided`
            ? p.formatMessage({
                id: `restricted.environmentSetup.secret.removeRequirement`,
                defaultMessage: `Remove requirement`,
                description: `Button to remove a user-provided requirement from the environment without deleting a saved personal credential`,
              })
            : p.formatMessage({
                id: `restricted.environmentSetup.input.secret.delete`,
                defaultMessage: `Delete secret`,
                description: `Accessible label for removing an environment secret`,
              })),
        (t[35] = p),
        (t[36] = r.source),
        (t[37] = D))
      : (D = t[37]),
      (g = D));
    let O;
    t[38] !== s || t[39] !== r
      ? ((O = (e) =>
          s({
            ...r,
            source: e,
            optional: e === `user_provided`,
            value: ``,
            serverId: void 0,
            personalSecret: void 0,
            isMissing: e === `environment`,
          })),
        (t[38] = s),
        (t[39] = r),
        (t[40] = O))
      : (O = t[40]);
    let k = (0, Er.jsx)(yr, {
      attached: !0,
      name: E.name,
      source: r.source ?? `environment`,
      disabled: f || d,
      onChange: O,
    });
    ((w = `flex min-w-0 flex-col gap-2`),
      (T = E.name || r.name),
      (_ = `group`),
      (S = `flex min-w-0 items-start gap-2`),
      (b = `flex min-w-0 flex-1 flex-wrap items-start gap-2`));
    let A;
    t[41] === p
      ? (A = t[42])
      : ((A = p.formatMessage({
          id: `restricted.environmentSetup.input.secret.name.placeholder`,
          defaultMessage: `Key`,
          description: `Placeholder for a cloud environment secret key`,
        })),
        (t[41] = p),
        (t[42] = A));
    let j;
    (t[43] === p
      ? (j = t[44])
      : ((j = p.formatMessage({
          id: `restricted.environmentSetup.input.secret.key`,
          defaultMessage: `Secret key`,
          description: `Accessible label for the environment variable key used by a cloud environment proxy secret`,
        })),
        (t[43] = p),
        (t[44] = j)),
      (x = (0, Er.jsx)(`div`, {
        className: `min-w-0 flex-1 basis-32`,
        children: (0, Er.jsx)(Bt, {
          ref: n,
          placeholder: A,
          "aria-label": j,
          "aria-invalid": c != null,
          "aria-describedby": c == null ? void 0 : `${m}-key`,
          "data-environment-invalid": c != null,
          autoComplete: `off`,
          maxLength: 128,
          readOnly: d,
          value: E.name,
          variant: `segmented`,
          onChange: (e) =>
            s({
              ...r,
              name: e.target.value,
              personalSecret: void 0,
              target: void 0,
              injectionTarget: { ...E, name: e.target.value },
            }),
        }),
      })),
      (v = `min-w-0 flex-2 basis-64`),
      (y =
        r.source === `user_provided`
          ? (0, Er.jsx)(
              sr,
              {
                id: `${m}-value-input`,
                scopeControl: k,
                ariaLabel: p.formatMessage(
                  {
                    id: `restricted.environmentSetup.batchSecrets.value`,
                    defaultMessage: `Value for {name}`,
                    description: `Accessible name of a secret value input in the batch editor`,
                  },
                  { name: E.name },
                ),
                value: r.value,
                configuration: o,
                namespace: `sensitive`,
                name: E.name,
                saved: r.personalSecret != null,
                invalid: u != null,
                describedBy: u == null ? void 0 : `${m}-value`,
                onChange: (e) => s({ ...r, value: e }),
              },
              r.source,
            )
          : (0, Er.jsx)(
              er,
              {
                id: `${m}-value-input`,
                scopeControl: k,
                ariaLabel: p.formatMessage(
                  {
                    id: `restricted.environmentSetup.batchSecrets.value`,
                    defaultMessage: `Value for {name}`,
                    description: `Accessible name of a secret value input in the batch editor`,
                  },
                  { name: E.name },
                ),
                value: r.value,
                saved: r.serverId != null && !r.isMissing,
                invalid: u != null,
                describedBy: u == null ? void 0 : `${m}-value`,
                onChange: (e) => s({ ...r, value: e }),
              },
              r.source,
            )),
      (t[0] = o),
      (t[1] = f),
      (t[2] = m),
      (t[3] = p),
      (t[4] = a),
      (t[5] = n),
      (t[6] = s),
      (t[7] = d),
      (t[8] = r),
      (t[9] = h),
      (t[10] = g),
      (t[11] = _),
      (t[12] = v),
      (t[13] = y),
      (t[14] = b),
      (t[15] = x),
      (t[16] = S),
      (t[17] = w),
      (t[18] = T),
      (t[19] = E));
  } else
    ((h = t[9]),
      (g = t[10]),
      (_ = t[11]),
      (v = t[12]),
      (y = t[13]),
      (b = t[14]),
      (x = t[15]),
      (S = t[16]),
      (w = t[17]),
      (T = t[18]),
      (E = t[19]));
  let D;
  t[45] !== v || t[46] !== y
    ? ((D = (0, Er.jsx)(`div`, { className: v, children: y })),
      (t[45] = v),
      (t[46] = y),
      (t[47] = D))
    : (D = t[47]);
  let O = E.name,
    k = E.domain ?? ``,
    A;
  if (t[48] !== r.id || t[49] !== i) {
    let e;
    (t[51] === r.id
      ? (e = t[52])
      : ((e = (e, t) => {
          if (t.id === r.id) return e;
          let n = lt(t);
          return (
            e +
            (`environment_variable` in n ? (n.allowed_domains?.length ?? 0) : 0)
          );
        }),
        (t[51] = r.id),
        (t[52] = e)),
      (A = i.reduce(e, 0)),
      (t[48] = r.id),
      (t[49] = i),
      (t[50] = A));
  } else A = t[50];
  let j = h != null,
    M = h == null ? void 0 : `${m}-domains`,
    N;
  t[53] !== s || t[54] !== r || t[55] !== E
    ? ((N = (e) =>
        s({ ...r, target: void 0, injectionTarget: { ...E, domain: e } })),
      (t[53] = s),
      (t[54] = r),
      (t[55] = E),
      (t[56] = N))
    : (N = t[56]);
  let P;
  t[57] !== f ||
  t[58] !== d ||
  t[59] !== k ||
  t[60] !== A ||
  t[61] !== j ||
  t[62] !== M ||
  t[63] !== N ||
  t[64] !== E.name
    ? ((P = (0, Er.jsx)(`div`, {
        className: `w-36 shrink-0`,
        children: (0, Er.jsx)(fr, {
          name: O,
          value: k,
          otherDomainCount: A,
          disabled: f,
          readOnly: d,
          invalid: j,
          describedBy: M,
          onChange: N,
        }),
      })),
      (t[57] = f),
      (t[58] = d),
      (t[59] = k),
      (t[60] = A),
      (t[61] = j),
      (t[62] = M),
      (t[63] = N),
      (t[64] = E.name),
      (t[65] = P))
    : (P = t[65]);
  let F;
  t[66] !== D || t[67] !== P || t[68] !== b || t[69] !== x
    ? ((F = (0, Er.jsxs)(`div`, { className: b, children: [x, D, P] })),
      (t[66] = D),
      (t[67] = P),
      (t[68] = b),
      (t[69] = x),
      (t[70] = F))
    : (F = t[70]);
  let I;
  t[71] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((I = (0, Er.jsx)(Pe, {})), (t[71] = I))
    : (I = t[71]);
  let L;
  t[72] !== c || t[73] !== g
    ? ((L = (0, Er.jsx)(C, {
        "aria-label": g,
        color: `ghost`,
        size: `icon`,
        onClick: c,
        children: I,
      })),
      (t[72] = c),
      (t[73] = g),
      (t[74] = L))
    : (L = t[74]);
  let R;
  t[75] !== g || t[76] !== L
    ? ((R = (0, Er.jsx)(`div`, {
        className: `flex h-10 w-8 shrink-0 items-center justify-center`,
        children: (0, Er.jsx)(ee, {
          tooltipContent: g,
          cloneCustomTrigger: !0,
          children: L,
        }),
      })),
      (t[75] = g),
      (t[76] = L),
      (t[77] = R))
    : (R = t[77]);
  let B;
  t[78] !== F || t[79] !== R || t[80] !== S
    ? ((B = (0, Er.jsxs)(`div`, { className: S, children: [F, R] })),
      (t[78] = F),
      (t[79] = R),
      (t[80] = S),
      (t[81] = B))
    : (B = t[81]);
  let V;
  t[82] !== m || t[83] !== a
    ? ((V =
        a.length > 0
          ? (0, Er.jsx)(`div`, {
              className: `flex flex-col gap-2`,
              children: a.map((e) =>
                (0, Er.jsx)(
                  gn,
                  { id: `${m}-${e.field?.split(`-`).at(-1)}`, issue: e },
                  e.field,
                ),
              ),
            })
          : null),
      (t[82] = m),
      (t[83] = a),
      (t[84] = V))
    : (V = t[84]);
  let H;
  return (
    t[85] !== _ || t[86] !== B || t[87] !== V || t[88] !== w || t[89] !== T
      ? ((H = (0, Er.jsxs)(`div`, {
          className: w,
          "aria-label": T,
          role: _,
          children: [B, V],
        })),
        (t[85] = _),
        (t[86] = B),
        (t[87] = V),
        (t[88] = w),
        (t[89] = T),
        (t[90] = H))
      : (H = t[90]),
    H
  );
}
var wr, Tr, Er;
function Dr() {
  return (Dr = e(() => {
    ((wr = We()),
      H(),
      (Tr = Y()),
      O(),
      k(),
      Qe(),
      Ct(),
      N(),
      zt(),
      dr(),
      En(),
      or(),
      vr(),
      Sr(),
      (Er = he()));
  }))();
}
function Or(e, t, n = [], r = []) {
  let i = e.trim(),
    a = /^[A-Za-z_][A-Za-z0-9_]*$/.test(i);
  if (a && (r.includes(i) || n.includes(i)))
    return { ok: !1, reason: `duplicate`, line: 1 };
  let o = (a ? `${i}=` : e).split(/\r?\n/),
    s = new Map();
  for (let e = 0; e < o.length; e++) {
    let r = o[e].trim(),
      i = e + 1;
    if (r === `` || r.startsWith(`#`) || r.startsWith(`;`)) continue;
    let a = /^(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=(.*)$/.exec(r);
    if (a == null || a[1].length > t)
      return { ok: !1, reason: `malformed`, line: i };
    let c = a[1];
    if (s.has(c) || n.includes(c))
      return { ok: !1, reason: `duplicate`, line: i };
    let l = a[2].trim(),
      u = l[0];
    if (u === `"` || u === `'`) {
      let t = 1;
      for (; ; t++) {
        if (t >= l.length) {
          if (++e >= o.length) return { ok: !1, reason: `malformed`, line: i };
          l += `\n${o[e]}`;
        }
        if (l[t] === `\\` && u === `"`) t++;
        else if (l[t] === u) break;
      }
      let n = l.slice(t + 1).trim();
      if (n !== `` && !n.startsWith(`#`))
        return { ok: !1, reason: `malformed`, line: i };
      l = l.slice(1, t);
    } else l = l.replace(/\s+#.*$/, ``).trim();
    s.set(c, l);
  }
  return { ok: !0, entries: s };
}
function kr(e, t) {
  let n = Or(
    t,
    128,
    e
      .filter((t, n) => e.some((e, r) => n !== r && e.name === t.name))
      .map(({ name: e }) => e),
    e.map(({ name: e }) => e),
  );
  if (!n.ok) return n;
  let { entries: r } = n,
    i = Math.max(-1, ...e.map(({ id: e }) => e)) + 1,
    a = e.map((e) => {
      let t = r.get(e.name);
      return (r.delete(e.name), t === void 0 ? e : { ...e, value: t });
    });
  for (let [e, t] of r)
    a.push({
      id: i++,
      name: e,
      value: t,
      source: `environment`,
      injectionTarget: { type: `environment_variable`, name: e },
    });
  return a.length > 20
    ? { ok: !1, reason: `limit`, line: 0 }
    : { ok: !0, secrets: a };
}
function Ar() {
  return (Ar = e(() => {
    H();
  }))();
}
function jr(e) {
  let t = (0, Nr.c)(81),
    {
      hasConflict: n,
      initialSecrets: r,
      requireValues: i,
      configuration: a,
      onClose: o,
      onLocalSave: s,
    } = e,
    c = i === void 0 || i,
    l = a === void 0 ? null : a,
    u;
  t[0] === r
    ? (u = t[1])
    : ((u = () =>
        r.length > 0
          ? r
          : [{ id: 0, name: ``, value: ``, source: `environment` }]),
      (t[0] = r),
      (t[1] = u));
  let [d, f] = (0, Pr.useState)(u),
    [p, h] = (0, Pr.useState)(null),
    g;
  t[2] === d
    ? (g = t[3])
    : ((g = Math.max(-1, ...d.map(Mr))), (t[2] = d), (t[3] = g));
  let _ = (0, Pr.useRef)(g + 1),
    [v, y] = (0, Pr.useState)(!1),
    [x, S] = (0, Pr.useState)(!1),
    w,
    T,
    D,
    O,
    k,
    A,
    j,
    M,
    N,
    P,
    F,
    I,
    L,
    R,
    z;
  if (
    t[4] !== l ||
    t[5] !== n ||
    t[6] !== v ||
    t[7] !== r ||
    t[8] !== p ||
    t[9] !== o ||
    t[10] !== s ||
    t[11] !== c ||
    t[12] !== d ||
    t[13] !== x
  ) {
    let e;
    (t[29] === r
      ? (e = t[30])
      : ((e = (e) =>
          r.some((t) => {
            let { id: n } = t;
            return n === e.id;
          }) ||
          e.name.length > 0 ||
          e.value.length > 0 ||
          (e.injectionTarget?.domain?.length ?? 0) > 0 ||
          e.source === `user_provided`),
        (t[29] = r),
        (t[30] = e)),
      (O = d.filter(e)));
    let i;
    t[31] !== r || t[32] !== c || t[33] !== d
      ? ((i = (e) =>
          pt(
            e,
            d.some((t) => t.id !== e.id && t.name === e.name),
            c,
            !r.some((t) => {
              let { id: n } = t;
              return n === e.id;
            }) || e.injectionTarget?.type === `http_header`,
          )),
        (t[31] = r),
        (t[32] = c),
        (t[33] = d),
        (t[34] = i))
      : (i = t[34]);
    let a = O.flatMap(i),
      u;
    t[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, Ir.jsx)(E, {
          id: `restricted.environmentSetup.batchSecrets.title`,
          defaultMessage: `Manage secrets`,
          description: `Title of the cloud environment batch secret editor`,
        })),
        (t[35] = u))
      : (u = t[35]);
    let h = u;
    ((D = ne),
      (M = !0),
      (N = `xxwide`),
      t[36] === o
        ? (P = t[37])
        : ((P = (e) => {
            e || o();
          }),
          (t[36] = o),
          (t[37] = P)),
      (T = W),
      (L = `form`),
      (R = !0),
      (z = `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden`),
      (k = (e) => {
        (e.preventDefault(),
          e.stopPropagation(),
          (0, Fr.flushSync)(() => S(!0)),
          Gt(e.currentTarget),
          !n && !v && a.length === 0 && (s(O), o()));
      }),
      t[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((A = (0, Ir.jsx)(me, { className: `sr-only`, children: h })),
          (t[38] = A))
        : (A = t[38]),
      t[39] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((j = (0, Ir.jsx)(b, {
            className: `shrink-0`,
            children: (0, Ir.jsx)(m, { title: h }),
          })),
          (t[39] = j))
        : (j = t[39]),
      (w = b),
      (F = `min-h-0 gap-4 overflow-y-auto`),
      (I =
        d.length > 0
          ? (0, Ir.jsx)(`div`, {
              className: `flex flex-col gap-3`,
              children: d.map((e) =>
                (0, Ir.jsx)(
                  Cr,
                  {
                    keyInputRef: p?.id === e.id ? p.ref : void 0,
                    configuration: l,
                    secret: e,
                    secrets: d,
                    readOnly:
                      e.requested || e.injectionTarget?.type === `http_header`,
                    issues: x
                      ? a.filter((t) => {
                          let { field: n } = t;
                          return n?.startsWith(`secret-${e.id}-`);
                        })
                      : [],
                    onChange: (e) => f(d.map((t) => (t.id === e.id ? e : t))),
                    onDelete: () =>
                      f(
                        d.filter((t) => {
                          let { id: n } = t;
                          return n !== e.id;
                        }),
                      ),
                  },
                  e.id,
                ),
              ),
            })
          : null),
      (t[4] = l),
      (t[5] = n),
      (t[6] = v),
      (t[7] = r),
      (t[8] = p),
      (t[9] = o),
      (t[10] = s),
      (t[11] = c),
      (t[12] = d),
      (t[13] = x),
      (t[14] = w),
      (t[15] = T),
      (t[16] = D),
      (t[17] = O),
      (t[18] = k),
      (t[19] = A),
      (t[20] = j),
      (t[21] = M),
      (t[22] = N),
      (t[23] = P),
      (t[24] = F),
      (t[25] = I),
      (t[26] = L),
      (t[27] = R),
      (t[28] = z));
  } else
    ((w = t[14]),
      (T = t[15]),
      (D = t[16]),
      (O = t[17]),
      (k = t[18]),
      (A = t[19]),
      (j = t[20]),
      (M = t[21]),
      (N = t[22]),
      (P = t[23]),
      (F = t[24]),
      (I = t[25]),
      (L = t[26]),
      (R = t[27]),
      (z = t[28]));
  let B;
  t[40] === O
    ? (B = t[41])
    : ((B = (e, t) => {
        _.current += 1;
        let n = _.current;
        (f([
          ...O,
          {
            id: n,
            name: e,
            value: ``,
            source: `environment`,
            injectionTarget: { type: `environment_variable`, name: e },
          },
        ]),
          h({ id: n, ref: t }));
      }),
      (t[40] = O),
      (t[41] = B));
  let V;
  t[42] === O
    ? (V = t[43])
    : ((V = (e) => {
        let t = kr(O, e);
        return (
          t.ok &&
            (h(null),
            f(
              t.secrets.map((e, t) =>
                t < O.length ? e : ((_.current += 1), { ...e, id: _.current }),
              ),
            )),
          t
        );
      }),
      (t[42] = O),
      (t[43] = V));
  let H;
  t[44] !== O.length || t[45] !== B || t[46] !== V
    ? ((H = (0, Ir.jsx)(Wn, {
        limit: 20,
        entryCount: O.length,
        onAddKey: B,
        onPendingChange: y,
        onImport: V,
      })),
      (t[44] = O.length),
      (t[45] = B),
      (t[46] = V),
      (t[47] = H))
    : (H = t[47]);
  let U;
  t[48] === n
    ? (U = t[49])
    : ((U = n ? (0, Ir.jsx)(Bn, {}) : null), (t[48] = n), (t[49] = U));
  let G;
  t[50] !== w || t[51] !== H || t[52] !== U || t[53] !== F || t[54] !== I
    ? ((G = (0, Ir.jsxs)(w, { className: F, children: [I, H, U] })),
      (t[50] = w),
      (t[51] = H),
      (t[52] = U),
      (t[53] = F),
      (t[54] = I),
      (t[55] = G))
    : (G = t[55]);
  let q;
  t[56] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((q = (0, Ir.jsx)(E, {
        id: `restricted.environmentSetup.batchSecrets.cancel`,
        defaultMessage: `Cancel`,
        description: `Discards unsaved batch secret edits and closes the modal`,
      })),
      (t[56] = q))
    : (q = t[56]);
  let ee;
  t[57] === o
    ? (ee = t[58])
    : ((ee = (0, Ir.jsx)(C, {
        className: `me-auto`,
        color: `secondary`,
        onClick: o,
        children: q,
      })),
      (t[57] = o),
      (t[58] = ee));
  let J = n || v,
    te;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, Ir.jsx)(E, {
        id: `restricted.environmentSetup.batchSecrets.save`,
        defaultMessage: `Save`,
        description: `Stages edited cloud environment secrets until the environment panel is saved`,
      })),
      (t[59] = te))
    : (te = t[59]);
  let re;
  t[60] === J
    ? (re = t[61])
    : ((re = (0, Ir.jsx)(C, {
        color: `primary`,
        disabled: J,
        type: `submit`,
        children: te,
      })),
      (t[60] = J),
      (t[61] = re));
  let ie;
  t[62] !== ee || t[63] !== re
    ? ((ie = (0, Ir.jsx)(b, {
        className: `shrink-0`,
        children: (0, Ir.jsxs)(K, { children: [ee, re] }),
      })),
      (t[62] = ee),
      (t[63] = re),
      (t[64] = ie))
    : (ie = t[64]);
  let ae;
  t[65] !== T ||
  t[66] !== k ||
  t[67] !== A ||
  t[68] !== j ||
  t[69] !== G ||
  t[70] !== ie ||
  t[71] !== L ||
  t[72] !== R ||
  t[73] !== z
    ? ((ae = (0, Ir.jsxs)(T, {
        as: L,
        noValidate: R,
        className: z,
        onSubmit: k,
        children: [A, j, G, ie],
      })),
      (t[65] = T),
      (t[66] = k),
      (t[67] = A),
      (t[68] = j),
      (t[69] = G),
      (t[70] = ie),
      (t[71] = L),
      (t[72] = R),
      (t[73] = z),
      (t[74] = ae))
    : (ae = t[74]);
  let oe;
  return (
    t[75] !== D || t[76] !== M || t[77] !== N || t[78] !== P || t[79] !== ae
      ? ((oe = (0, Ir.jsx)(D, {
          open: M,
          size: N,
          onOpenChange: P,
          children: ae,
        })),
        (t[75] = D),
        (t[76] = M),
        (t[77] = N),
        (t[78] = P),
        (t[79] = ae),
        (t[80] = oe))
      : (oe = t[80]),
    oe
  );
}
function Mr(e) {
  let { id: t } = e;
  return t;
}
var Nr, Pr, Fr, Ir;
function Lr() {
  return (Lr = e(() => {
    ((Nr = We()),
      H(),
      (Pr = Y()),
      (Fr = P()),
      O(),
      k(),
      Ge(),
      J(),
      Un(),
      Jn(),
      Vt(),
      ht(),
      Dr(),
      Ar(),
      (Ir = he()));
  }))();
}
var Rr;
function zr() {
  return (zr = e(() => {
    (O(),
      (Rr = l({
        variables: {
          id: `restricted.environmentSetup.changes.variables`,
          defaultMessage: `Environment variables`,
          description: `Changed environment-owned runtime variable names or values in the change summary`,
        },
        tcpAccess: {
          id: `environmentSetup.changes.tcpAccess`,
          defaultMessage: `TCP access`,
          description: `Changed TCP destination grants in the environment change summary`,
        },
        connections: {
          id: `restricted.environmentSetup.changes.connections`,
          defaultMessage: `Outbound identity connections`,
          description: `Changed outbound identity connection attachments or aliases in the environment change summary`,
        },
        name: {
          id: `restricted.environmentSetup.changes.name`,
          defaultMessage: `Environment name`,
          description: `Changed environment name in the change summary`,
        },
        scripts: {
          id: `restricted.environmentSetup.changes.scripts`,
          defaultMessage: `Scripts`,
          description: `Changed install script or start skill in the environment change summary`,
        },
        network: {
          id: `restricted.environmentSetup.changes.network`,
          defaultMessage: `Internet access`,
          description: `Changed internet access policy in the environment change summary`,
        },
        repositories: {
          id: `restricted.environmentSetup.changes.repositories`,
          defaultMessage: `Repositories`,
          description: `Changed repositories in the environment change summary`,
        },
        secrets: {
          id: `restricted.environmentSetup.changes.secrets`,
          defaultMessage: `Secrets`,
          description: `Changed secret requirements or values in the environment change summary`,
        },
        privacy: {
          id: `restricted.environmentSetup.changes.privacy`,
          defaultMessage: `Privacy`,
          description: `Changed sharing settings in the environment change summary`,
        },
      })));
  }))();
}
function Br(e, t) {
  return (
    e?.id !== t?.id ||
    e?.version_id !== t?.version_id ||
    e?.draft?.id !== t?.draft?.id ||
    e?.draft?.revision !== t?.draft?.revision
  );
}
function Vr(e, t, n) {
  let r = Or(
    t,
    256,
    [
      ...n,
      ...e
        .filter((t, n) => e.some((e, r) => n !== r && e.name === t.name))
        .map(({ name: e }) => e),
    ],
    e.map(({ name: e }) => e),
  );
  if (!r.ok) return r;
  let { entries: i } = r,
    a = e.map((e) => {
      let t = i.get(e.name);
      return (i.delete(e.name), t === void 0 ? e : { ...e, value: t });
    });
  for (let [e, t] of i) a.push({ name: e, value: t, optional: !1 });
  return a.length > 256
    ? { ok: !1, reason: `limit`, line: 0 }
    : { ok: !0, variables: a };
}
function Hr() {
  return (Hr = e(() => {}))();
}
function Ur(e) {
  let t = (0, Wr.c)(54),
    {
      keyInputRef: n,
      variable: r,
      keyError: i,
      valueError: a,
      configuration: o,
      disabled: s,
      onChange: c,
      onDelete: l,
    } = e,
    u = s !== void 0 && s,
    d = z(),
    f = (0, Gr.useId)(),
    p = r.source ?? `environment`,
    m;
  t[0] !== c || t[1] !== r
    ? ((m = (e) =>
        c({
          ...r,
          source: e,
          optional: e === `user_provided`,
          value: ``,
          serverId: void 0,
          personalSecret: void 0,
          error: void 0,
        })),
      (t[0] = c),
      (t[1] = r),
      (t[2] = m))
    : (m = t[2]);
  let h;
  t[3] !== u || t[4] !== p || t[5] !== m || t[6] !== r.name
    ? ((h = (0, Kr.jsx)(yr, {
        attached: !0,
        disabled: u,
        name: r.name,
        source: p,
        onChange: m,
      })),
      (t[3] = u),
      (t[4] = p),
      (t[5] = m),
      (t[6] = r.name),
      (t[7] = h))
    : (h = t[7]);
  let g = h,
    _ = r.name,
    v;
  t[8] === d
    ? (v = t[9])
    : ((v = d.formatMessage({
        id: `environmentSetup.variables.editor.namePlaceholder`,
        defaultMessage: `Key`,
        description: `Placeholder for a new cloud environment variable name`,
      })),
      (t[8] = d),
      (t[9] = v));
  let y;
  t[10] === d
    ? (y = t[11])
    : ((y = d.formatMessage({
        id: `environmentSetup.variables.editor.nameInput`,
        defaultMessage: `Variable key`,
        description: `Accessible label for an editable environment variable name`,
      })),
      (t[10] = d),
      (t[11] = y));
  let b = i != null,
    x = i == null ? void 0 : `${f}-key`,
    S;
  t[12] !== c || t[13] !== r
    ? ((S = (e) => c({ ...r, name: e.target.value, personalSecret: void 0 })),
      (t[12] = c),
      (t[13] = r),
      (t[14] = S))
    : (S = t[14]);
  let w;
  t[15] !== n ||
  t[16] !== S ||
  t[17] !== v ||
  t[18] !== y ||
  t[19] !== b ||
  t[20] !== x ||
  t[21] !== r.name
    ? ((w = (0, Kr.jsx)(`div`, {
        className: `min-w-0 flex-1 basis-32`,
        children: (0, Kr.jsx)(Bt, {
          ref: n,
          variant: `segmented`,
          placeholder: v,
          "aria-label": y,
          "aria-invalid": b,
          "aria-describedby": x,
          autoComplete: `off`,
          maxLength: 256,
          value: r.name,
          onChange: S,
        }),
      })),
      (t[15] = n),
      (t[16] = S),
      (t[17] = v),
      (t[18] = y),
      (t[19] = b),
      (t[20] = x),
      (t[21] = r.name),
      (t[22] = w))
    : (w = t[22]);
  let T;
  t[23] !== o ||
  t[24] !== f ||
  t[25] !== d ||
  t[26] !== c ||
  t[27] !== g ||
  t[28] !== a ||
  t[29] !== r
    ? ((T = (0, Kr.jsx)(`div`, {
        className: `min-w-0 flex-2 basis-64`,
        children:
          r.source === `user_provided`
            ? (0, Kr.jsx)(sr, {
                id: `${f}-value-input`,
                scopeControl: g,
                ariaLabel: d.formatMessage(
                  {
                    id: `restricted.environmentSetup.variables.batch.value`,
                    defaultMessage: `Value for {name}`,
                    description: `Accessible name of an environment variable value input in the batch editor`,
                  },
                  { name: r.name },
                ),
                saved: r.personalSecret != null,
                configuration: o,
                namespace: `not_sensitive`,
                name: r.name,
                value: r.value,
                invalid: a != null,
                describedBy: a == null ? void 0 : `${f}-value`,
                onChange: (e) => c({ ...r, value: e }),
              })
            : (0, Kr.jsx)(Yn, {
                id: `${f}-value-input`,
                scopeControl: g,
                ariaLabel: d.formatMessage(
                  {
                    id: `restricted.environmentSetup.variables.batch.value`,
                    defaultMessage: `Value for {name}`,
                    description: `Accessible name of an environment variable value input in the batch editor`,
                  },
                  { name: r.name },
                ),
                hasSavedValue: r.serverId != null,
                value: r.value,
                ariaInvalid: a != null,
                ariaDescribedBy: a == null ? void 0 : `${f}-value`,
                onChange: (e) => c({ ...r, value: e }),
              }),
      })),
      (t[23] = o),
      (t[24] = f),
      (t[25] = d),
      (t[26] = c),
      (t[27] = g),
      (t[28] = a),
      (t[29] = r),
      (t[30] = T))
    : (T = t[30]);
  let E;
  t[31] !== w || t[32] !== T
    ? ((E = (0, Kr.jsxs)(`div`, {
        className: `flex min-w-0 flex-1 flex-wrap items-start gap-2`,
        children: [w, T],
      })),
      (t[31] = w),
      (t[32] = T),
      (t[33] = E))
    : (E = t[33]);
  let D;
  t[34] === d
    ? (D = t[35])
    : ((D = d.formatMessage({
        id: `restricted.environmentSetup.variables.delete`,
        defaultMessage: `Delete variable`,
        description: `Button to remove the variable from this environment`,
      })),
      (t[34] = d),
      (t[35] = D));
  let O;
  t[36] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Kr.jsx)(Pe, {})), (t[36] = O))
    : (O = t[36]);
  let k;
  t[37] !== l || t[38] !== D
    ? ((k = (0, Kr.jsx)(`div`, {
        className: `flex h-10 w-8 shrink-0 items-center justify-center`,
        children: (0, Kr.jsx)(C, {
          "aria-label": D,
          color: `ghost`,
          size: `icon`,
          onClick: l,
          children: O,
        }),
      })),
      (t[37] = l),
      (t[38] = D),
      (t[39] = k))
    : (k = t[39]);
  let A;
  t[40] !== E || t[41] !== k
    ? ((A = (0, Kr.jsxs)(`div`, {
        className: `flex min-w-0 items-start gap-2`,
        children: [E, k],
      })),
      (t[40] = E),
      (t[41] = k),
      (t[42] = A))
    : (A = t[42]);
  let j;
  t[43] !== f || t[44] !== i
    ? ((j =
        i == null
          ? null
          : (0, Kr.jsx)(`p`, {
              id: `${f}-key`,
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, Kr.jsx)(un, { error: i }),
            })),
      (t[43] = f),
      (t[44] = i),
      (t[45] = j))
    : (j = t[45]);
  let M;
  t[46] !== f || t[47] !== a
    ? ((M =
        a == null
          ? null
          : (0, Kr.jsx)(`p`, {
              id: `${f}-value`,
              className: `text-sm text-danger`,
              role: `alert`,
              children: (0, Kr.jsx)(un, { error: a }),
            })),
      (t[46] = f),
      (t[47] = a),
      (t[48] = M))
    : (M = t[48]);
  let N;
  return (
    t[49] !== A || t[50] !== j || t[51] !== M || t[52] !== r.name
      ? ((N = (0, Kr.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          "aria-label": _,
          role: `group`,
          children: [A, j, M],
        })),
        (t[49] = A),
        (t[50] = j),
        (t[51] = M),
        (t[52] = r.name),
        (t[53] = N))
      : (N = t[53]),
    N
  );
}
var Wr, Gr, Kr;
function qr() {
  return (qr = e(() => {
    ((Wr = We()),
      (Gr = Y()),
      O(),
      k(),
      Qe(),
      Ct(),
      dr(),
      Sr(),
      dn(),
      $n(),
      (Kr = he()));
  }))();
}
function Jr(e) {
  let t = (0, ti.c)(66),
    {
      initialVariables: n,
      unavailableNames: r,
      hasConflict: i,
      configuration: a,
      onClose: o,
      onSave: s,
    } = e,
    c = i !== void 0 && i,
    l = a === void 0 ? null : a,
    u;
  t[0] === n
    ? (u = t[1])
    : ((u = () =>
        n.length > 0
          ? n.map(ei)
          : [{ id: 0, variable: { name: ``, value: ``, optional: !1 } }]),
      (t[0] = n),
      (t[1] = u));
  let [d, f] = (0, ni.useState)(u),
    [p, h] = (0, ni.useState)(null),
    [g, _] = (0, ni.useState)(!1),
    [v, y] = (0, ni.useState)(!1),
    x,
    S,
    w,
    T;
  if (t[2] !== n || t[3] !== d || t[4] !== r) {
    let e;
    (t[9] === n.length
      ? (e = t[10])
      : ((e = (e) => {
          let { id: t, variable: r } = e;
          return (
            t < n.length ||
            r.name.length > 0 ||
            r.value.length > 0 ||
            r.source === `user_provided`
          );
        }),
        (t[9] = n.length),
        (t[10] = e)),
      (x = d.filter(e)),
      (T = x.map($r)));
    let i;
    (t[11] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((i = (0, ri.jsx)(E, {
          id: `restricted.environmentSetup.variables.batch.title`,
          defaultMessage: `Manage environment variables`,
          description: `Title of the batch environment variable editor`,
        })),
        (t[11] = i))
      : (i = t[11]),
      (w = i),
      (S = new Map(
        x.map((e, t) => {
          let { id: i, variable: a } = e;
          return [
            i,
            {
              key: Dt(a.name, [...r, ...T.filter((e, n) => n !== t).map(Qr)]),
              value: n.includes(a)
                ? null
                : It(a.value, a.serverId != null, a.source === `user_provided`),
            },
          ];
        }),
      )),
      (t[2] = n),
      (t[3] = d),
      (t[4] = r),
      (t[5] = x),
      (t[6] = S),
      (t[7] = w),
      (t[8] = T));
  } else ((x = t[5]), (S = t[6]), (w = t[7]), (T = t[8]));
  let D = S,
    O;
  t[12] === o
    ? (O = t[13])
    : ((O = (e) => {
        e || o();
      }),
      (t[12] = o),
      (t[13] = O));
  let k;
  t[14] !== D || t[15] !== c || t[16] !== g || t[17] !== s || t[18] !== T
    ? ((k = (e) => {
        (e.preventDefault(),
          e.stopPropagation(),
          y(!0),
          !c && !g && [...D.values()].every(Zr) && s(T));
      }),
      (t[14] = D),
      (t[15] = c),
      (t[16] = g),
      (t[17] = s),
      (t[18] = T),
      (t[19] = k))
    : (k = t[19]);
  let A;
  t[20] === w
    ? (A = t[21])
    : ((A = (0, ri.jsx)(me, { className: `sr-only`, children: w })),
      (t[20] = w),
      (t[21] = A));
  let j;
  t[22] === w
    ? (j = t[23])
    : ((j = (0, ri.jsx)(b, {
        className: `shrink-0`,
        children: (0, ri.jsx)(m, { title: w }),
      })),
      (t[22] = w),
      (t[23] = j));
  let M;
  t[24] !== l || t[25] !== D || t[26] !== p || t[27] !== d || t[28] !== v
    ? ((M =
        d.length > 0
          ? (0, ri.jsx)(`div`, {
              className: `flex flex-col gap-3`,
              children: d.map((e) => {
                let { id: t, variable: n } = e;
                return (0, ri.jsx)(
                  Ur,
                  {
                    keyInputRef: p?.id === t ? p.ref : void 0,
                    configuration: l,
                    variable: n,
                    keyError: v ? (D.get(t)?.key ?? null) : null,
                    valueError: v ? (D.get(t)?.value ?? null) : null,
                    onChange: (e) =>
                      f(
                        d.map((n) => (n.id === t ? { id: t, variable: e } : n)),
                      ),
                    onDelete: () => f(d.filter((e) => e.id !== t)),
                  },
                  t,
                );
              }),
            })
          : null),
      (t[24] = l),
      (t[25] = D),
      (t[26] = p),
      (t[27] = d),
      (t[28] = v),
      (t[29] = M))
    : (M = t[29]);
  let N;
  t[30] !== x || t[31] !== d
    ? ((N = (e, t) => {
        let n = Math.max(-1, ...d.map(Xr)) + 1;
        (f([...x, { id: n, variable: { name: e, value: ``, optional: !1 } }]),
          h({ id: n, ref: t }));
      }),
      (t[30] = x),
      (t[31] = d),
      (t[32] = N))
    : (N = t[32]);
  let P;
  t[33] !== x || t[34] !== d || t[35] !== r || t[36] !== T
    ? ((P = (e) => {
        let t = Vr(T, e, r);
        if (t.ok) {
          h(null);
          let e = Math.max(-1, ...d.map(Yr)) + 1;
          f(
            t.variables.map((t, n) => ({ id: x[n]?.id ?? e + n, variable: t })),
          );
        }
        return t;
      }),
      (t[33] = x),
      (t[34] = d),
      (t[35] = r),
      (t[36] = T),
      (t[37] = P))
    : (P = t[37]);
  let F;
  t[38] !== x.length || t[39] !== N || t[40] !== P
    ? ((F = (0, ri.jsx)(Wn, {
        limit: 256,
        entryCount: x.length,
        onAddKey: N,
        onPendingChange: _,
        onImport: P,
      })),
      (t[38] = x.length),
      (t[39] = N),
      (t[40] = P),
      (t[41] = F))
    : (F = t[41]);
  let I;
  t[42] === c
    ? (I = t[43])
    : ((I = c ? (0, ri.jsx)(Bn, {}) : null), (t[42] = c), (t[43] = I));
  let L;
  t[44] !== F || t[45] !== I || t[46] !== M
    ? ((L = (0, ri.jsxs)(b, {
        className: `min-h-0 gap-4 overflow-y-auto`,
        children: [M, F, I],
      })),
      (t[44] = F),
      (t[45] = I),
      (t[46] = M),
      (t[47] = L))
    : (L = t[47]);
  let R;
  t[48] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (0, ri.jsx)(E, {
        id: `restricted.environmentSetup.variables.batch.cancel`,
        defaultMessage: `Cancel`,
        description: `Discards unsaved batch environment variable edits`,
      })),
      (t[48] = R))
    : (R = t[48]);
  let z;
  t[49] === o
    ? (z = t[50])
    : ((z = (0, ri.jsx)(C, {
        className: `me-auto`,
        color: `secondary`,
        onClick: o,
        children: R,
      })),
      (t[49] = o),
      (t[50] = z));
  let B = c || g,
    V;
  t[51] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, ri.jsx)(E, {
        id: `restricted.environmentSetup.variables.save`,
        defaultMessage: `Save`,
        description: `Button to apply edits to an environment variable`,
      })),
      (t[51] = V))
    : (V = t[51]);
  let H;
  t[52] === B
    ? (H = t[53])
    : ((H = (0, ri.jsx)(C, {
        color: `primary`,
        disabled: B,
        type: `submit`,
        children: V,
      })),
      (t[52] = B),
      (t[53] = H));
  let U;
  t[54] !== z || t[55] !== H
    ? ((U = (0, ri.jsx)(b, {
        className: `shrink-0`,
        children: (0, ri.jsxs)(K, { children: [z, H] }),
      })),
      (t[54] = z),
      (t[55] = H),
      (t[56] = U))
    : (U = t[56]);
  let G;
  t[57] !== L || t[58] !== U || t[59] !== k || t[60] !== A || t[61] !== j
    ? ((G = (0, ri.jsxs)(W, {
        as: `form`,
        noValidate: !0,
        className: `max-h-[calc(100dvh/var(--codex-window-zoom)-2rem)] overflow-hidden`,
        onSubmit: k,
        children: [A, j, L, U],
      })),
      (t[57] = L),
      (t[58] = U),
      (t[59] = k),
      (t[60] = A),
      (t[61] = j),
      (t[62] = G))
    : (G = t[62]);
  let q;
  return (
    t[63] !== G || t[64] !== O
      ? ((q = (0, ri.jsx)(ne, {
          open: !0,
          size: `xxwide`,
          onOpenChange: O,
          children: G,
        })),
        (t[63] = G),
        (t[64] = O),
        (t[65] = q))
      : (q = t[65]),
    q
  );
}
function Yr(e) {
  let { id: t } = e;
  return t;
}
function Xr(e) {
  return e.id;
}
function Zr(e) {
  let { key: t, value: n } = e;
  return t == null && n == null;
}
function Qr(e) {
  let { name: t } = e;
  return t;
}
function $r(e) {
  let { variable: t } = e;
  return t;
}
function ei(e, t) {
  return { id: t, variable: e };
}
var ti, ni, ri;
function ii() {
  return (ii = e(() => {
    ((ti = We()),
      (ni = Y()),
      O(),
      k(),
      Ge(),
      J(),
      Un(),
      Jn(),
      Hr(),
      qr(),
      Ht(),
      (ri = he()));
  }))();
}
function ai(e) {
  let t = (0, ci.c)(32),
    {
      config: n,
      configuration: r,
      variables: i,
      issues: a,
      unavailableNames: o,
      isReadOnly: s,
      onChange: c,
      showHeading: l,
    } = e,
    u = l === void 0 || l,
    d = z(),
    [f, p] = (0, li.useState)(null);
  s && f != null && p(null);
  let m;
  t[0] === d
    ? (m = t[1])
    : ((m = d.formatMessage({
        id: `environmentSetup.variables.manageLabel`,
        defaultMessage: `Manage environment variables`,
        description: `Accessible label for opening the editor to add, edit, import, or remove environment variables`,
      })),
      (t[0] = d),
      (t[1] = m));
  let h;
  t[2] !== n || t[3] !== i
    ? ((h = () => p({ config: n, variables: i })),
      (t[2] = n),
      (t[3] = i),
      (t[4] = h))
    : (h = t[4]);
  let g;
  t[5] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, ui.jsx)(E, {
        id: `environmentSetup.variables.manage`,
        defaultMessage: `Manage`,
        description: `Button to open the editor for adding, editing, importing, and removing environment variables`,
      })),
      (t[5] = g))
    : (g = t[5]);
  let _;
  t[6] !== s || t[7] !== m || t[8] !== h
    ? ((_ = (0, ui.jsx)(C, {
        "aria-label": m,
        color: `secondary`,
        disabled: s,
        size: `settingsAction`,
        onClick: h,
        children: g,
      })),
      (t[6] = s),
      (t[7] = m),
      (t[8] = h),
      (t[9] = _))
    : (_ = t[9]);
  let v;
  t[10] === u
    ? (v = t[11])
    : ((v = u
        ? (0, ui.jsx)(E, {
            id: `restricted.environmentSetup.variables.title`,
            defaultMessage: `Environment variables`,
            description: `Heading for values passed directly to programs in a cloud environment`,
          })
        : null),
      (t[10] = u),
      (t[11] = v));
  let y;
  t[12] !== _ || t[13] !== v
    ? ((y = (0, ui.jsx)(bt.Header, {
        actions: _,
        size: `base`,
        spacing: `compact`,
        title: v,
      })),
      (t[12] = _),
      (t[13] = v),
      (t[14] = y))
    : (y = t[14]);
  let b;
  t[15] !== n || t[16] !== s || t[17] !== a || t[18] !== i
    ? ((b =
        i.length === 0
          ? (0, ui.jsx)(D, {
              variant: `featured`,
              size: `compact`,
              control: null,
              icon: (0, ui.jsx)(ge, { className: `text-secondary` }),
              label: (0, ui.jsx)(E, {
                id: `restricted.environmentSetup.variables.empty`,
                defaultMessage: `No environment variables added`,
                description: `Empty state for environment-owned runtime variables`,
              }),
            })
          : i.map((e) =>
              (0, ui.jsx)(
                si,
                {
                  variable: e,
                  issue: a.find((t) => {
                    let { field: n } = t;
                    return n === `variable-${e.name}`;
                  }),
                  isReadOnly: s,
                  onEdit: () => p({ config: n, variables: i }),
                },
                e.name,
              ),
            )),
      (t[15] = n),
      (t[16] = s),
      (t[17] = a),
      (t[18] = i),
      (t[19] = b))
    : (b = t[19]);
  let x;
  t[20] === b
    ? (x = t[21])
    : ((x = (0, ui.jsx)(bt.Content, {
        children: (0, ui.jsx)(U, { children: b }),
      })),
      (t[20] = b),
      (t[21] = x));
  let S;
  t[22] !== n || t[23] !== r || t[24] !== f || t[25] !== c || t[26] !== o
    ? ((S =
        f == null
          ? null
          : (0, ui.jsx)(Jr, {
              configuration: r,
              initialVariables: f.variables,
              unavailableNames: o,
              hasConflict: Br(n, f.config),
              onClose: () => p(null),
              onSave: (e) => {
                (c(
                  e,
                  f.variables
                    .filter((t) => {
                      let { name: n } = t;
                      return !e.some((e) => e.name === n);
                    })
                    .map(oi),
                ),
                  p(null));
              },
            })),
      (t[22] = n),
      (t[23] = r),
      (t[24] = f),
      (t[25] = c),
      (t[26] = o),
      (t[27] = S))
    : (S = t[27]);
  let w;
  return (
    t[28] !== S || t[29] !== y || t[30] !== x
      ? ((w = (0, ui.jsxs)(`section`, {
          className: `flex flex-col`,
          "data-environment-section": `variables`,
          children: [y, x, S],
        })),
        (t[28] = S),
        (t[29] = y),
        (t[30] = x),
        (t[31] = w))
      : (w = t[31]),
    w
  );
}
function oi(e) {
  let { name: t } = e;
  return t;
}
function si(e) {
  let t = (0, ci.c)(27),
    { variable: n, issue: r, isReadOnly: i, onEdit: a } = e,
    o = z(),
    s = $e(we),
    c = $e(ke),
    l = n.serverId ?? ``,
    u;
  t[0] !== s || t[1] !== l || t[2] !== c
    ? ((u = { accountId: s, userId: c, id: l }),
      (t[0] = s),
      (t[1] = l),
      (t[2] = c),
      (t[3] = u))
    : (u = t[3]);
  let d = re(Nt, u),
    f =
      n.source !== `user_provided` &&
      n.serverId == null &&
      !n.value &&
      !d &&
      n.error == null,
    p;
  t[4] !== f ||
  t[5] !== d ||
  t[6] !== n.error ||
  t[7] !== n.source ||
  t[8] !== n.value
    ? ((p = (0, ui.jsx)(`span`, {
        "aria-hidden": `true`,
        children: `••••••••`,
      })),
      n.source === `user_provided`
        ? (p = (0, ui.jsx)(E, {
            id: `restricted.environmentSetup.variables.source.userProvided`,
            defaultMessage: `User-provided`,
            description: `A cloud environment variable supplied by the executing user`,
          }))
        : !n.value && !d && n.error != null
          ? (p = (0, ui.jsx)(E, {
              id: `restricted.environmentSetup.variables.unavailable`,
              defaultMessage: `Unavailable`,
              description: `An environment variable whose stored value the server could not resolve`,
            }))
          : f &&
            (p = (0, ui.jsx)(E, {
              id: `restricted.environmentSetup.variables.missing`,
              defaultMessage: `Missing`,
              description: `Status for a required environment variable whose value has not been supplied`,
            })),
      (t[4] = f),
      (t[5] = d),
      (t[6] = n.error),
      (t[7] = n.source),
      (t[8] = n.value),
      (t[9] = p))
    : (p = t[9]);
  let m;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = (0, ui.jsx)(ge, {})), (t[10] = m))
    : (m = t[10]);
  let h;
  t[11] === n.name
    ? (h = t[12])
    : ((h = (0, ui.jsx)(`span`, {
        className: `block truncate`,
        children: n.name,
      })),
      (t[11] = n.name),
      (t[12] = h));
  let _;
  t[13] === r
    ? (_ = t[14])
    : ((_ = r == null ? void 0 : (0, ui.jsx)(gn, { issue: r })),
      (t[13] = r),
      (t[14] = _));
  let v;
  t[15] !== o ||
  t[16] !== f ||
  t[17] !== i ||
  t[18] !== r ||
  t[19] !== a ||
  t[20] !== p ||
  t[21] !== n.name
    ? ((v = (e) =>
        (0, ui.jsxs)(ui.Fragment, {
          children: [
            (0, ui.jsx)(`span`, {
              className: g(
                `text-base select-none`,
                f ? `text-danger` : `text-secondary`,
              ),
              children: p,
            }),
            (0, ui.jsx)(C, {
              "aria-describedby": e[`aria-describedby`],
              "data-environment-invalid": r != null,
              "aria-label": o.formatMessage(
                {
                  id: `restricted.environmentSetup.variables.edit`,
                  defaultMessage: `Edit {name}`,
                  description: `Accessible label for editing the named environment variable`,
                },
                { name: n.name },
              ),
              color: `ghost`,
              disabled: i,
              size: `icon`,
              onClick: a,
              children: (0, ui.jsx)(xe, {}),
            }),
          ],
        })),
      (t[15] = o),
      (t[16] = f),
      (t[17] = i),
      (t[18] = r),
      (t[19] = a),
      (t[20] = p),
      (t[21] = n.name),
      (t[22] = v))
    : (v = t[22]);
  let y;
  return (
    t[23] !== h || t[24] !== _ || t[25] !== v
      ? ((y = (0, ui.jsx)(D, {
          variant: `featured`,
          size: `compact`,
          icon: m,
          label: h,
          description: _,
          control: v,
        })),
        (t[23] = h),
        (t[24] = _),
        (t[25] = v),
        (t[26] = y))
      : (y = t[26]),
    y
  );
}
var ci, li, ui;
function di() {
  return (di = e(() => {
    ((ci = We()),
      G(),
      _e(),
      (li = Y()),
      O(),
      Me(),
      k(),
      Qe(),
      wt(),
      f(),
      u(),
      En(),
      ii(),
      Lt(),
      (ui = he()));
  }))();
}
function fi(e, t) {
  return new URL(
    `/workspace/${encodeURIComponent(e)}/agent-security?redirectfrom=chatgpt`,
    t ? `https://admin.api.openai.org` : `https://admin.openai.com`,
  ).href;
}
function pi(e) {
  try {
    let t = e.environment;
    if (t == null) return !1;
    if (t.target.environment_type !== `cloud`) return;
    let n = fn(t).requirements?.network;
    if (n == null) return !1;
    let r =
        n.domains == null
          ? n.allowedDomains
          : Object.entries(n.domains)
              .filter(([, e]) => e === `allow`)
              .map(([e]) => e),
      i =
        n.domains == null
          ? (n.deniedDomains?.length ?? 0) > 0
          : Object.values(n.domains).includes(`deny`);
    return (
      n.enabled === !1 ||
      n.allowUpstreamProxy === !1 ||
      n.allowLocalBinding === !1 ||
      i ||
      (n.managedAllowedDomainsOnly === !0 && !r?.some((e) => e.trim() === `*`))
    );
  } catch {
    return;
  }
}
function mi() {
  return (mi = e(() => {
    pn();
  }))();
}
var hi, gi, _i;
function vi() {
  return (vi = e(() => {
    (Fe(),
      (hi = t(S(), 1)),
      _e(),
      Me(),
      tt(),
      y(),
      h(),
      le(),
      mi(),
      (gi = I(
        p,
        ({ get: e }) => {
          let t = e(de);
          return !t.authLoading &&
            t.authMethod === `chatgpt` &&
            t.authenticatedAccountId != null &&
            t.authenticatedUserId != null
            ? {
                accountId: t.authenticatedAccountId,
                requestUserId: t.authenticatedUserId,
                userId: t.userId,
              }
            : null;
        },
        { isEqual: hi.default },
      )),
      (_i = Te(p, ({ get: e, scope: t }) => {
        let n = e(gi);
        return {
          queryKey: [
            `cloud-environment-network-policy`,
            n?.accountId,
            n?.requestUserId,
          ],
          queryFn:
            n == null
              ? Je
              : async ({ signal: e }) => {
                  let r = { accountId: n.accountId, userId: n.requestUserId },
                    i = await Promise.all(
                      [`linux`, `mac_os`, `windows`].map(async (t) =>
                        pi(
                          await oe.safeGet(`/wham/config/agent-bundle`, {
                            parameters: {
                              query: {
                                environment_type: `cloud`,
                                environment_os: t,
                              },
                            },
                            expectedIdentity: r,
                            signal: e,
                            retry: !1,
                          }),
                        ),
                      ),
                    );
                  if (!i.every((e) => e === !0))
                    return {
                      restricted: !i.every((e) => e === !1) && void 0,
                      settingsUrl: null,
                    };
                  let a = await oe
                      .safeGet(`/wham/config/agent-enterprise-managed`, {
                        expectedIdentity: r,
                        signal: e,
                        retry: !1,
                      })
                      .then(
                        (e) =>
                          e.delivery_enabled === !0 &&
                          e.capabilities?.can_view !== !1,
                        () => !1,
                      ),
                    o = null;
                  return (
                    a &&
                      (o = await t.query.fetch(R).then(
                        (e) => e.chatGptDesktopAuthOrigin != null,
                        () => null,
                      )),
                    {
                      restricted: !0,
                      settingsUrl: o == null ? null : fi(n.accountId, o),
                    }
                  );
                },
          staleTime: q.ONE_MINUTE,
          gcTime: 0,
          refetchOnMount: `always`,
          refetchOnWindowFocus: `always`,
          refetchInterval: q.ONE_MINUTE,
          retry: !1,
        };
      })));
  }))();
}
function yi(e) {
  let t = (0, bi.c)(3),
    { configuration: n } = e,
    r = $e(gi),
    { data: i, isPending: a, isError: o, isPaused: s } = $e(_i);
  if (
    r == null ||
    n.accountId !== r.accountId ||
    n.userId !== r.userId ||
    a ||
    o ||
    s ||
    i?.restricted !== !0
  ) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, xi.jsx)(`p`, {
            className: `text-sm text-secondary select-none`,
            children: (0, xi.jsx)(E, {
              id: `environmentSetup.networkPolicy.description`,
              defaultMessage: `Choose which internet destinations this environment can access.`,
              description: `Description above Internet access controls, shown while organization network policy is loading or when no applicable restriction is confirmed`,
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  let { settingsUrl: c } = i,
    l;
  return (
    t[1] === c
      ? (l = t[2])
      : ((l = (0, xi.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          children:
            c == null
              ? (0, xi.jsx)(E, {
                  id: `environmentSetup.networkPolicy.contactAdmin`,
                  defaultMessage: `Your organization's Agent Security settings define network access restrictions which apply to this environment. Contact an admin for details.`,
                  description: `Quiet note above Internet access controls in the Cloud environment editor when organization policy restricts networking and the user cannot view Agent Security settings. Editing and publishing remain available.`,
                })
              : (0, xi.jsx)(E, {
                  id: `environmentSetup.networkPolicy.withSettings`,
                  defaultMessage: `Your organization's <settings>Agent Security settings</settings> define network access restrictions which apply to this environment.`,
                  description: `Quiet note above Internet access controls in the Cloud environment editor when organization policy restricts networking. Editing and publishing remain available. The settings tag links to Agent Security settings for authorized users.`,
                  values: {
                    settings: (e) =>
                      (0, xi.jsx)(_t, {
                        className: `text-info`,
                        href: c,
                        initiator: `external_link`,
                        underline: `hover`,
                        children: e,
                      }),
                  },
                }),
        })),
        (t[1] = c),
        (t[2] = l)),
    l
  );
}
var bi, xi;
function Si() {
  return (Si = e(() => {
    ((bi = We()), _e(), O(), mt(), vi(), (xi = he()));
  }))();
}
function Ci(e) {
  let t = (0, Ti.c)(8),
    { title: n, actions: r, children: i } = e,
    a;
  t[0] === n
    ? (a = t[1])
    : ((a = (0, Ei.jsx)(`span`, { children: n })), (t[0] = n), (t[1] = a));
  let o;
  t[2] !== r || t[3] !== a
    ? ((o = (0, Ei.jsxs)(`div`, {
        className: `flex min-h-7.5 items-center justify-between gap-2 text-base select-none`,
        children: [a, r],
      })),
      (t[2] = r),
      (t[3] = a),
      (t[4] = o))
    : (o = t[4]);
  let s;
  return (
    t[5] !== i || t[6] !== o
      ? ((s = (0, Ei.jsxs)(`section`, {
          className: `flex flex-col gap-2 border-t border-subtle pt-2.5 first:border-0 first:pt-0`,
          children: [o, i],
        })),
        (t[5] = i),
        (t[6] = o),
        (t[7] = s))
      : (s = t[7]),
    s
  );
}
function wi(e) {
  let t = (0, Ti.c)(20),
    {
      icon: n,
      compactIcon: r,
      name: i,
      provider: a,
      actions: o,
      children: s,
    } = e,
    c = r !== void 0 && r,
    l = c ? `gap-2.5` : `gap-2`,
    u;
  t[0] === l
    ? (u = t[1])
    : ((u = g(`flex min-h-7.5 items-center text-base`, l)),
      (t[0] = l),
      (t[1] = u));
  let d = c ? `size-4` : `size-6`,
    f;
  t[2] === d
    ? (f = t[3])
    : ((f = g(`flex shrink-0 items-center justify-center`, d)),
      (t[2] = d),
      (t[3] = f));
  let p;
  t[4] !== n || t[5] !== f
    ? ((p = (0, Ei.jsx)(`span`, { className: f, children: n })),
      (t[4] = n),
      (t[5] = f),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] === i
    ? (m = t[8])
    : ((m = (0, Ei.jsx)(`div`, {
        className: `min-w-0 flex-1 truncate`,
        children: i,
      })),
      (t[7] = i),
      (t[8] = m));
  let h;
  t[9] === a
    ? (h = t[10])
    : ((h =
        a == null
          ? null
          : (0, Ei.jsx)(`span`, {
              className: `max-w-1/2 min-w-0 truncate px-4 text-tertiary select-none`,
              children: a,
            })),
      (t[9] = a),
      (t[10] = h));
  let _;
  t[11] !== o || t[12] !== u || t[13] !== p || t[14] !== m || t[15] !== h
    ? ((_ = (0, Ei.jsxs)(`div`, { className: u, children: [p, m, h, o] })),
      (t[11] = o),
      (t[12] = u),
      (t[13] = p),
      (t[14] = m),
      (t[15] = h),
      (t[16] = _))
    : (_ = t[16]);
  let v;
  return (
    t[17] !== s || t[18] !== _
      ? ((v = (0, Ei.jsxs)(`div`, {
          className: `flex min-w-0 flex-col gap-2`,
          children: [_, s],
        })),
        (t[17] = s),
        (t[18] = _),
        (t[19] = v))
      : (v = t[19]),
    v
  );
}
var Ti, Ei;
function Di() {
  return (Di = e(() => {
    ((Ti = We()), G(), (Ei = he()));
  }))();
}
function Oi(e) {
  let t = (0, Ai.c)(68),
    {
      connection: n,
      requirement: r,
      issue: i,
      isReadOnly: a,
      isLoading: o,
      isSupported: s,
      onEdit: c,
      onAliasChange: l,
      onDetach: u,
    } = e,
    f = z(),
    p = (0, ji.useId)(),
    [m, h] = (0, ji.useState)(!1),
    g = (0, ji.useRef)(null),
    _ = n?.display_name ?? r.connection_id,
    v;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((v = {
        azure: {
          icon: (0, Mi.jsx)(x, { asset: A }),
          label: (0, Mi.jsx)(E, {
            id: `restricted.environmentSetup.oic.providerAzure`,
            defaultMessage: `Azure`,
            description: `Microsoft Azure cloud provider preset`,
          }),
        },
        aws: {
          icon: (0, Mi.jsx)(x, { asset: Ae }),
          label: (0, Mi.jsx)(E, {
            id: `restricted.environmentSetup.oic.providerAws`,
            defaultMessage: `AWS`,
            description: `Amazon Web Services cloud provider preset`,
          }),
        },
        gcp: {
          icon: (0, Mi.jsx)(x, { asset: d }),
          label: (0, Mi.jsx)(E, {
            id: `restricted.environmentSetup.oic.providerGcp`,
            defaultMessage: `Google Cloud`,
            description: `Google Cloud provider preset`,
          }),
        },
      }),
      (t[0] = v))
    : (v = t[0]);
  let y = n == null ? null : v[n.provider_kind],
    b;
  t[1] === y
    ? (b = t[2])
    : ((b = y == null ? (0, Mi.jsx)(ge, {}) : y.icon), (t[1] = y), (t[2] = b));
  let S = y?.label,
    C;
  t[3] === _
    ? (C = t[4])
    : ((C = (0, Mi.jsx)(`span`, {
        className: `min-w-0 truncate text-secondary`,
        children: _,
      })),
      (t[3] = _),
      (t[4] = C));
  let w;
  t[5] !== n || t[6] !== s
    ? ((w =
        n != null && !s
          ? (0, Mi.jsx)(St, {
              variant: `outline`,
              children: (0, Mi.jsx)(E, {
                id: `restricted.environmentSetup.oic.unsupportedAttachment`,
                defaultMessage: `Not supported yet`,
                description: `A saved attachment without runtime support remains editable and removable but cannot be used`,
              }),
            })
          : null),
      (t[5] = n),
      (t[6] = s),
      (t[7] = w))
    : (w = t[7]);
  let T;
  t[8] !== C || t[9] !== w
    ? ((T = (0, Mi.jsxs)(`div`, {
        className: `flex min-w-0 flex-wrap items-center gap-2`,
        children: [C, w],
      })),
      (t[8] = C),
      (t[9] = w),
      (t[10] = T))
    : (T = t[10]);
  let D;
  t[11] === m
    ? (D = t[12])
    : ((D = (e) => {
        m && e.preventDefault();
      }),
      (t[11] = m),
      (t[12] = D));
  let O;
  t[13] !== f || t[14] !== _
    ? ((O = f.formatMessage(
        {
          id: `restricted.environmentSetup.oic.connectionActions`,
          defaultMessage: `Actions for {name}`,
          description: `Menu with edit, environment alias, and remove actions for this cloud connection`,
        },
        { name: _ },
      )),
      (t[13] = f),
      (t[14] = _),
      (t[15] = O))
    : (O = t[15]);
  let k;
  t[16] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((k = (0, Mi.jsx)(fe, {})), (t[16] = k))
    : (k = t[16]);
  let j;
  t[17] !== a || t[18] !== O
    ? ((j = (0, Mi.jsx)(ki, {
        ref: g,
        className: `not-disabled:not-aria-disabled:hover:text-default not-disabled:not-aria-disabled:focus-visible:text-default data-[state=open]:text-default`,
        color: `ghostSecondary`,
        size: `inline`,
        disabled: a,
        "aria-label": O,
        children: k,
      })),
      (t[17] = a),
      (t[18] = O),
      (t[19] = j))
    : (j = t[19]);
  let M = o || n?.can_edit !== !0,
    N;
  t[20] !== f || t[21] !== _
    ? ((N = f.formatMessage(
        {
          id: `restricted.environmentSetup.oic.editConnection`,
          defaultMessage: `Edit {name}`,
          description: `Loads saved outbound identity configuration for an authorized workspace member to edit`,
        },
        { name: _ },
      )),
      (t[20] = f),
      (t[21] = _),
      (t[22] = N))
    : (N = t[22]);
  let P;
  t[23] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (0, Mi.jsx)(E, {
        id: `restricted.environmentSetup.oic.editConnectionAction`,
        defaultMessage: `Edit connection`,
        description: `Edit the shared cloud identity connection configuration`,
      })),
      (t[23] = P))
    : (P = t[23]);
  let F;
  t[24] !== c || t[25] !== M || t[26] !== N
    ? ((F = (0, Mi.jsx)(se.Item, {
        disabled: M,
        "aria-label": N,
        onSelect: c,
        children: P,
      })),
      (t[24] = c),
      (t[25] = M),
      (t[26] = N),
      (t[27] = F))
    : (F = t[27]);
  let I;
  t[28] !== f || t[29] !== _
    ? ((I = f.formatMessage(
        {
          id: `restricted.environmentSetup.oic.aliasLabel`,
          defaultMessage: `Environment alias for {name}`,
          description: `Label for the stable per-environment connection alias`,
        },
        { name: _ },
      )),
      (t[28] = f),
      (t[29] = _),
      (t[30] = I))
    : (I = t[30]);
  let L, R;
  t[31] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((L = () => h(!0)),
      (R = (0, Mi.jsx)(E, {
        id: `restricted.environmentSetup.oic.editAliasAction`,
        defaultMessage: `Edit environment alias`,
        description: `Change only this environment's alias for the identity connection`,
      })),
      (t[31] = L),
      (t[32] = R))
    : ((L = t[31]), (R = t[32]));
  let B;
  t[33] === I
    ? (B = t[34])
    : ((B = (0, Mi.jsx)(se.Item, {
        "aria-label": I,
        onSelect: L,
        children: R,
      })),
      (t[33] = I),
      (t[34] = B));
  let V;
  t[35] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((V = (0, Mi.jsx)(se.Separator, {})), (t[35] = V))
    : (V = t[35]);
  let H;
  t[36] !== f || t[37] !== _
    ? ((H = f.formatMessage(
        {
          id: `restricted.environmentSetup.oic.detachConnection`,
          defaultMessage: `Detach {name}`,
          description: `Removes the named outbound identity connection from this environment only`,
        },
        { name: _ },
      )),
      (t[36] = f),
      (t[37] = _),
      (t[38] = H))
    : (H = t[38]);
  let U;
  t[39] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, Mi.jsx)(E, {
        id: `restricted.environmentSetup.oic.removeAttachmentAction`,
        defaultMessage: `Remove from environment`,
        description: `Remove this environment attachment without deleting the shared connection`,
      })),
      (t[39] = U))
    : (U = t[39]);
  let W;
  t[40] !== u || t[41] !== H
    ? ((W = (0, Mi.jsx)(se.Item, {
        color: `danger`,
        "aria-label": H,
        onSelect: u,
        children: U,
      })),
      (t[40] = u),
      (t[41] = H),
      (t[42] = W))
    : (W = t[42]);
  let G;
  t[43] !== j || t[44] !== F || t[45] !== B || t[46] !== W || t[47] !== D
    ? ((G = (0, Mi.jsxs)(Ie, {
        align: `end`,
        onCloseAutoFocus: D,
        triggerButton: j,
        children: [F, B, V, W],
      })),
      (t[43] = j),
      (t[44] = F),
      (t[45] = B),
      (t[46] = W),
      (t[47] = D),
      (t[48] = G))
    : (G = t[48]);
  let K;
  t[49] !== m ||
  t[50] !== p ||
  t[51] !== f ||
  t[52] !== a ||
  t[53] !== i ||
  t[54] !== _ ||
  t[55] !== l ||
  t[56] !== r
    ? ((K =
        m || i != null
          ? (0, Mi.jsx)(Bt, {
              "aria-describedby": i == null ? void 0 : p,
              "aria-invalid": i != null,
              "data-environment-invalid": i != null,
              "aria-label": f.formatMessage(
                {
                  id: `restricted.environmentSetup.oic.aliasLabel`,
                  defaultMessage: `Environment alias for {name}`,
                  description: `Label for the stable per-environment connection alias`,
                },
                { name: _ },
              ),
              autoFocus: i == null,
              onBlur: () => h(!1),
              onKeyDown: (e) => {
                (e.key === `Enter` || e.key === `Escape`) &&
                  (e.preventDefault(),
                  e.stopPropagation(),
                  h(!1),
                  g.current?.focus());
              },
              required: !0,
              pattern: `[A-Z][A-Z0-9_]{0,63}`,
              maxLength: 64,
              disabled: a,
              value: r.alias,
              onChange: (e) => l(e.target.value),
            })
          : null),
      (t[49] = m),
      (t[50] = p),
      (t[51] = f),
      (t[52] = a),
      (t[53] = i),
      (t[54] = _),
      (t[55] = l),
      (t[56] = r),
      (t[57] = K))
    : (K = t[57]);
  let q;
  t[58] !== p || t[59] !== i
    ? ((q =
        i == null
          ? null
          : (0, Mi.jsx)(`span`, {
              id: p,
              children: (0, Mi.jsx)(gn, { issue: i }),
            })),
      (t[58] = p),
      (t[59] = i),
      (t[60] = q))
    : (q = t[60]);
  let ee;
  return (
    t[61] !== b ||
    t[62] !== G ||
    t[63] !== K ||
    t[64] !== q ||
    t[65] !== S ||
    t[66] !== T
      ? ((ee = (0, Mi.jsxs)(wi, {
          icon: b,
          provider: S,
          name: T,
          actions: G,
          children: [K, q],
        })),
        (t[61] = b),
        (t[62] = G),
        (t[63] = K),
        (t[64] = q),
        (t[65] = S),
        (t[66] = T),
        (t[67] = ee))
      : (ee = t[67]),
    ee
  );
}
function ki(e) {
  let t = (0, Ai.c)(8),
    n = e[`aria-expanded`] === !0 ? `open` : `closed`,
    r = e[`aria-label`],
    i = e[`aria-expanded`] === !0,
    a;
  t[0] === e
    ? (a = t[1])
    : ((a = (0, Mi.jsx)(C, { ...e })), (t[0] = e), (t[1] = a));
  let o;
  return (
    t[2] !== e.disabled || t[3] !== n || t[4] !== r || t[5] !== i || t[6] !== a
      ? ((o = (0, Mi.jsx)(ee, {
          cloneCustomTrigger: !0,
          "data-state": n,
          disabled: e.disabled,
          tooltipContent: r,
          triggerPopupOpen: i,
          children: a,
        })),
        (t[2] = e.disabled),
        (t[3] = n),
        (t[4] = r),
        (t[5] = i),
        (t[6] = a),
        (t[7] = o))
      : (o = t[7]),
    o
  );
}
var Ai, ji, Mi;
function Ni() {
  return (Ni = e(() => {
    ((Ai = We()),
      Xe(),
      _(),
      T(),
      (ji = Y()),
      O(),
      yt(),
      k(),
      Re(),
      L(),
      Qe(),
      Ct(),
      N(),
      Di(),
      En(),
      (Mi = he()));
  }))();
}
function Pi(e) {
  let t = (0, Ii.c)(15),
    {
      configuration: n,
      requirements: r,
      isReadOnly: i,
      onChange: a,
      issues: o,
      showHeading: s,
    } = e,
    c;
  t[0] === o
    ? (c = t[1])
    : ((c = o === void 0 ? [] : o), (t[0] = o), (t[1] = c));
  let l = c,
    u = s === void 0 || s;
  if (n == null || r == null) {
    let e;
    t[2] === u
      ? (e = t[3])
      : ((e = u
          ? (0, X.jsx)(E, {
              id: `restricted.environmentSetup.oic.title`,
              defaultMessage: `OIDC`,
              description: `Heading for OIDC connections that authenticate a cloud environment to external systems`,
            })
          : null),
        (t[2] = u),
        (t[3] = e));
    let n;
    t[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, X.jsx)(`p`, {
          className: `text-sm text-secondary select-none`,
          children: (0, X.jsx)(E, {
            id: `restricted.environmentSetup.oic.cloudRequired`,
            defaultMessage: `Open a saved cloud environment to configure its connections`,
            description: `Explains why no connection controls are available before the server-backed configuration loads`,
          }),
        })),
        (t[4] = n))
      : (n = t[4]);
    let r;
    return (
      t[5] === e
        ? (r = t[6])
        : ((r = (0, X.jsx)(Ci, { title: e, children: n })),
          (t[5] = e),
          (t[6] = r)),
      r
    );
  }
  let d = `${n.accountId}:${n.userId}:${n.configId}`,
    f;
  return (
    t[7] !== n ||
    t[8] !== i ||
    t[9] !== l ||
    t[10] !== a ||
    t[11] !== r ||
    t[12] !== u ||
    t[13] !== d
      ? ((f = (0, X.jsx)(
          Fi,
          {
            configuration: n,
            requirements: r,
            issues: l,
            isReadOnly: i,
            onChange: a,
            showHeading: u,
          },
          d,
        )),
        (t[7] = n),
        (t[8] = i),
        (t[9] = l),
        (t[10] = a),
        (t[11] = r),
        (t[12] = u),
        (t[13] = d),
        (t[14] = f))
      : (f = t[14]),
    f
  );
}
function Fi(e) {
  let t = (0, Ii.c)(108),
    {
      configuration: n,
      requirements: i,
      isReadOnly: a,
      onChange: o,
      issues: s,
      showHeading: c,
    } = e,
    l = z(),
    u = r?.environmentConfigs,
    [d, f] = (0, Li.useState)(null),
    [p, m] = (0, Li.useState)(null),
    [h, g] = (0, Li.useState)(null),
    _ = (0, Li.useRef)(null),
    v = (0, Li.useRef)(null),
    {
      data: y,
      isPending: b,
      isFetching: x,
      isError: S,
      refetch: w,
    } = re(on, n),
    T = y?.ok ? y.data.items : void 0,
    D = y?.ok
      ? (y.data.capabilities?.attachment_provider_kinds ?? [`azure`])
      : [],
    O;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = () => () => {
        (_.current?.abort(), v.current?.abort());
      }),
      (t[0] = O))
    : (O = t[0]);
  let k;
  (t[1] !== a || t[2] !== i
    ? ((k = [a, i]), (t[1] = a), (t[2] = i), (t[3] = k))
    : (k = t[3]),
    (0, Li.useLayoutEffect)(O, k));
  let A;
  t[4] === i ? (A = t[5]) : ((A = jt.safeParse(i)), (t[4] = i), (t[5] = A));
  let j = !A.success,
    M;
  if (t[6] !== T || t[7] !== i) {
    let e;
    (t[9] === T
      ? (e = t[10])
      : ((e = (e) => {
          let { connection_id: t } = e;
          return T?.some((e) => e.connection_id === t) === !1 ? [t] : [];
        }),
        (t[9] = T),
        (t[10] = e)),
      (M = i.flatMap(e)),
      (t[6] = T),
      (t[7] = i),
      (t[8] = M));
  } else M = t[8];
  let N = M,
    P;
  t[11] !== n.accountId || t[12] !== n.userId || t[13] !== N
    ? ((P = [`outbound-identity-attachment-edit`, n.accountId, n.userId, N]),
      (t[11] = n.accountId),
      (t[12] = n.userId),
      (t[13] = N),
      (t[14] = P))
    : (P = t[14]);
  let F = u != null && !a && !j && N.length > 0,
    I;
  t[15] !== n.accountId || t[16] !== n.userId || t[17] !== N
    ? ((I = () =>
        Promise.all(
          N.map(async (e) => {
            let t = await u?.requestOutboundIdentityConnection({
              accountId: n.accountId,
              userId: n.userId,
              method: `GET`,
              connectionId: e,
            });
            return t?.ok && t.data.connection_id === e ? t.data : null;
          }),
        )),
      (t[15] = n.accountId),
      (t[16] = n.userId),
      (t[17] = N),
      (t[18] = I))
    : (I = t[18]);
  let L;
  t[19] !== P || t[20] !== F || t[21] !== I
    ? ((L = {
        queryKey: P,
        enabled: F,
        staleTime: q.FIVE_SECONDS,
        refetchOnMount: `always`,
        retry: !1,
        queryFn: I,
      }),
      (t[19] = P),
      (t[20] = F),
      (t[21] = I),
      (t[22] = L))
    : (L = t[22]);
  let { data: R, isFetching: B, isError: V, refetch: H } = ue(L),
    U = !a && p?.requirements === i && !p.signal.aborted,
    W = null;
  if (a) {
    let e;
    (t[23] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(E, {
          id: `environmentSetup.oic.add.readOnly`,
          defaultMessage: `Connections cannot be changed while this environment is read-only`,
          description: `Tooltip explaining why Add OIDC connection is disabled in a read-only cloud environment`,
        })),
        (t[23] = e))
      : (e = t[23]),
      (W = e));
  } else if (u == null) {
    let e;
    (t[24] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(E, {
          id: `environmentSetup.oic.add.unavailable`,
          defaultMessage: `Connections are unavailable on this host`,
          description: `Tooltip explaining why Add OIDC connection is disabled when the host does not support environment connections`,
        })),
        (t[24] = e))
      : (e = t[24]),
      (W = e));
  } else if (U || x) {
    let e;
    (t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, X.jsx)(E, {
          id: `environmentSetup.oic.add.loading`,
          defaultMessage: `Wait for connections to finish loading`,
          description: `Tooltip explaining why Add OIDC connection is temporarily disabled while connections load`,
        })),
        (t[25] = e))
      : (e = t[25]),
      (W = e));
  }
  let G;
  t[26] !== R || t[27] !== T || t[28] !== V || t[29] !== B || t[30] !== i
    ? ((G = (e) =>
        i.length < 16 &&
        i.every((t) => {
          let n =
            T?.find((e) => e.connection_id === t.connection_id) ??
            (B || V
              ? void 0
              : R?.find((e) => e?.connection_id === t.connection_id));
          return (
            n != null &&
            (n.provider_kind !== `azure` ||
              n.azure_client_id.toLowerCase() !== e.toLowerCase())
          );
        })),
      (t[26] = R),
      (t[27] = T),
      (t[28] = V),
      (t[29] = B),
      (t[30] = i),
      (t[31] = G))
    : (G = t[31]);
  let K = G,
    J = (e) =>
      !a &&
      !j &&
      T != null &&
      D.includes(e.provider_kind) &&
      i.length < 16 &&
      !i.some((t) => {
        let { connection_id: n } = t;
        return n === e.connection_id;
      }) &&
      (e.provider_kind !== `azure` || K(e.azure_client_id)),
    te;
  t[32] !== o || t[33] !== i
    ? ((te = (e) => {
        let t = e.provider_kind.toUpperCase(),
          n = t,
          r = 2;
        for (; i.some((e) => e.alias === n); ) n = `${t}_${r++}`;
        o([...i, { connection_id: e.connection_id, alias: n }]);
      }),
      (t[32] = o),
      (t[33] = i),
      (t[34] = te))
    : (te = t[34]);
  let ne = te,
    ie;
  t[35] !== ne || t[36] !== J
    ? ((ie = (e) => {
        J(e) && ne(e);
      }),
      (t[35] = ne),
      (t[36] = J),
      (t[37] = ie))
    : (ie = t[37]);
  let ae = Oe(ie),
    oe = async (e, t) => {
      if (u == null) return;
      let r = new AbortController();
      (v.current?.abort(),
        (v.current = r),
        m({ requirements: i, signal: r.signal }),
        g(null));
      try {
        let i = await u.requestOutboundIdentityConnection({
          accountId: n.accountId,
          userId: n.userId,
          method: `GET`,
          connectionId: e,
        });
        r.signal.aborted ||
          (i.ok
            ? i.data.provider_kind === t && i.data.connection_id === e
              ? f({ connection: i.data })
              : g({ ok: !1, error: `invalid-response` })
            : g({ ok: !1, error: i.error, status: i.status }));
      } catch {
        r.signal.aborted || g({ ok: !1, error: `unavailable` });
      }
      v.current === r && m(null);
    },
    ce;
  t[38] !== ae ||
  t[39] !== n.accountId ||
  t[40] !== n.userId ||
  t[41] !== d ||
  t[42] !== a
    ? ((ce = async (e) => {
        if (u == null || d == null || a)
          return { ok: !1, error: `unavailable` };
        let t = new AbortController();
        _.current = t;
        let {
            display_name: r,
            subject_template: i,
            additional_claims: o,
            include_actor_email: s,
          } = e,
          c = await u.requestOutboundIdentityConnection(
            d.connection == null
              ? {
                  accountId: n.accountId,
                  userId: n.userId,
                  method: `POST`,
                  body: e,
                }
              : {
                  accountId: n.accountId,
                  userId: n.userId,
                  method: `PATCH`,
                  connectionId: d.connection.connection_id,
                  body: {
                    display_name: r,
                    subject_template: i,
                    additional_claims: o,
                    include_actor_email: s,
                    configuration_version: d.connection.configuration_version,
                  },
                },
          );
        return c.ok
          ? c.data.provider_kind ===
            (`target` in e ? e.target.provider_kind : `azure`)
            ? (d.connection == null && !t.signal.aborted && ae(c.data),
              { ok: !0, data: c.data })
            : { ok: !1, error: `invalid-response` }
          : { ok: !1, error: c.error, status: c.status };
      }),
      (t[38] = ae),
      (t[39] = n.accountId),
      (t[40] = n.userId),
      (t[41] = d),
      (t[42] = a),
      (t[43] = ce))
    : (ce = t[43]);
  let Y = ce,
    le = Ci,
    de;
  t[44] === c
    ? (de = t[45])
    : ((de = c
        ? (0, X.jsx)(E, {
            id: `restricted.environmentSetup.oic.title`,
            defaultMessage: `OIDC`,
            description: `Heading for OIDC connections that authenticate a cloud environment to external systems`,
          })
        : null),
      (t[44] = c),
      (t[45] = de));
  let fe = W != null && void 0,
    pe;
  t[46] === W
    ? (pe = t[47])
    : ((pe = (0, X.jsx)(X.Fragment, { children: W })),
      (t[46] = W),
      (t[47] = pe));
  let me = W == null ? void 0 : 0,
    he = W != null,
    ge;
  t[48] === l
    ? (ge = t[49])
    : ((ge = l.formatMessage({
        id: `restricted.environmentSetup.oic.addConnection`,
        defaultMessage: `Add connection`,
        description: `Choose an existing connection or create a real connection to attach`,
      })),
      (t[48] = l),
      (t[49] = ge));
  let _e;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((_e = (0, X.jsx)(Be, {})), (t[50] = _e))
    : (_e = t[50]);
  let ve;
  t[51] === ge
    ? (ve = t[52])
    : ((ve = (0, X.jsx)(C, {
        color: `ghost`,
        size: `inline`,
        "aria-label": ge,
        children: _e,
      })),
      (t[51] = ge),
      (t[52] = ve));
  let ye = T?.filter(
      (e) =>
        !i.some((t) => {
          let { connection_id: n } = t;
          return n === e.connection_id;
        }),
    ).map((e) =>
      (0, X.jsx)(
        se.Item,
        {
          disabled: x || S || !J(e),
          focusableWhenDisabled: !D.includes(e.provider_kind),
          tooltipText: D.includes(e.provider_kind)
            ? void 0
            : l.formatMessage({
                id: `restricted.environmentSetup.oic.unsupportedProvider`,
                defaultMessage: `This provider is not supported in cloud environments yet`,
                description: `Explains why an AWS or GCP connection cannot be attached before its runtime support is available`,
              }),
          onSelect: () => ne(e),
          children: e.display_name,
        },
        e.connection_id,
      ),
    ),
    be;
  t[53] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((be = (0, X.jsx)(se.Separator, {})), (t[53] = be))
    : (be = t[53]);
  let xe = x || S || T == null,
    Se,
    Ce;
  t[54] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = () => f({ connection: null })),
      (Ce = (0, X.jsx)(E, {
        id: `restricted.environmentSetup.oic.createNew`,
        defaultMessage: `Create connection…`,
        description: `Opens the cloud provider presets for a new workspace-governed identity connection`,
      })),
      (t[54] = Se),
      (t[55] = Ce))
    : ((Se = t[54]), (Ce = t[55]));
  let we;
  t[56] === xe
    ? (we = t[57])
    : ((we = (0, X.jsx)(se.Item, { disabled: xe, onSelect: Se, children: Ce })),
      (t[56] = xe),
      (t[57] = we));
  let Te;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Te = (0, X.jsx)(se.Separator, {})), (t[58] = Te))
    : (Te = t[58]);
  let Ee;
  t[59] !== N || t[60] !== w || t[61] !== H || t[62] !== j
    ? ((Ee = () => {
        (g(null), w(), !j && N.length > 0 && H());
      }),
      (t[59] = N),
      (t[60] = w),
      (t[61] = H),
      (t[62] = j),
      (t[63] = Ee))
    : (Ee = t[63]);
  let De;
  t[64] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((De = (0, X.jsx)(E, {
        id: `restricted.environmentSetup.oic.reload`,
        defaultMessage: `Reload connections`,
        description: `Reload connections after a failure or an external change`,
      })),
      (t[64] = De))
    : (De = t[64]);
  let ke;
  t[65] === Ee
    ? (ke = t[66])
    : ((ke = (0, X.jsx)(se.Item, { onSelect: Ee, children: De })),
      (t[65] = Ee),
      (t[66] = ke));
  let Ae;
  t[67] !== he || t[68] !== ve || t[69] !== ye || t[70] !== we || t[71] !== ke
    ? ((Ae = (0, X.jsxs)(Ie, {
        contentWidth: `menu`,
        disabled: he,
        triggerButton: ve,
        children: [ye, be, we, Te, ke],
      })),
      (t[67] = he),
      (t[68] = ve),
      (t[69] = ye),
      (t[70] = we),
      (t[71] = ke),
      (t[72] = Ae))
    : (Ae = t[72]);
  let je;
  t[73] !== me || t[74] !== Ae
    ? ((je = (0, X.jsx)(`span`, { tabIndex: me, children: Ae })),
      (t[73] = me),
      (t[74] = Ae),
      (t[75] = je))
    : (je = t[75]);
  let Me;
  t[76] !== fe || t[77] !== pe || t[78] !== je
    ? ((Me = (0, X.jsx)(ee, { open: fe, tooltipContent: pe, children: je })),
      (t[76] = fe),
      (t[77] = pe),
      (t[78] = je),
      (t[79] = Me))
    : (Me = t[79]);
  let Ne;
  t[80] === b
    ? (Ne = t[81])
    : ((Ne =
        b && u != null
          ? (0, X.jsx)(`p`, {
              className: `text-sm text-secondary select-none`,
              children: (0, X.jsx)(E, {
                id: `restricted.environmentSetup.oic.loading`,
                defaultMessage: `Loading connections…`,
                description: `Loading the workspace connection catalog`,
              }),
            })
          : null),
      (t[80] = b),
      (t[81] = Ne));
  let Pe;
  t[82] !== V || t[83] !== S
    ? ((Pe =
        S || V || u == null
          ? (0, X.jsx)(hn, { error: { ok: !1, error: `unavailable` } })
          : null),
      (t[82] = V),
      (t[83] = S),
      (t[84] = Pe))
    : (Pe = t[84]);
  let Fe;
  t[85] !== y || t[86] !== S
    ? ((Fe =
        u != null && !S && y?.ok === !1 ? (0, X.jsx)(hn, { error: y }) : null),
      (t[85] = y),
      (t[86] = S),
      (t[87] = Fe))
    : (Fe = t[87]);
  let Le;
  t[88] === h
    ? (Le = t[89])
    : ((Le = h == null ? null : (0, X.jsx)(hn, { error: h })),
      (t[88] = h),
      (t[89] = Le));
  let Re = i.map((e, t) => {
      let n = s.find((e) => {
          let { field: n } = e;
          return n === `connection-${t}`;
        }),
        r =
          T?.find((t) => {
            let { connection_id: n } = t;
            return n === e.connection_id;
          }) ?? R?.find((t) => t?.connection_id === e.connection_id);
      return (0, X.jsx)(
        Oi,
        {
          connection: r ?? void 0,
          requirement: e,
          issue: n,
          isReadOnly: a,
          isLoading: U,
          isSupported: r == null || D.includes(r.provider_kind),
          onEdit: () => {
            r != null && oe(e.connection_id, r.provider_kind);
          },
          onAliasChange: (t) =>
            o(
              i.map((n) =>
                n.connection_id === e.connection_id ? { ...n, alias: t } : n,
              ),
            ),
          onDetach: () =>
            o(
              i.filter((t) => {
                let { connection_id: n } = t;
                return n !== e.connection_id;
              }),
            ),
        },
        e.connection_id,
      );
    }),
    ze;
  t[90] !== d ||
  t[91] !== a ||
  t[92] !== N ||
  t[93] !== w ||
  t[94] !== H ||
  t[95] !== Y ||
  t[96] !== j
    ? ((ze =
        d == null
          ? null
          : (0, X.jsx)(Li.Suspense, {
              fallback: null,
              children: (0, X.jsx)(
                Ri,
                {
                  isOpen: !a,
                  connection: d.connection,
                  onClose: () => {
                    (f(null), w(), !j && N.length > 0 && H());
                  },
                  onSubmit: Y,
                },
                d.connection?.connection_id ?? `create`,
              ),
            })),
      (t[90] = d),
      (t[91] = a),
      (t[92] = N),
      (t[93] = w),
      (t[94] = H),
      (t[95] = Y),
      (t[96] = j),
      (t[97] = ze))
    : (ze = t[97]);
  let Ve;
  return (
    t[98] !== le ||
    t[99] !== de ||
    t[100] !== Me ||
    t[101] !== Ne ||
    t[102] !== Pe ||
    t[103] !== Fe ||
    t[104] !== Le ||
    t[105] !== Re ||
    t[106] !== ze
      ? ((Ve = (0, X.jsxs)(le, {
          title: de,
          actions: Me,
          children: [Ne, Pe, Fe, Le, Re, ze],
        })),
        (t[98] = le),
        (t[99] = de),
        (t[100] = Me),
        (t[101] = Ne),
        (t[102] = Pe),
        (t[103] = Fe),
        (t[104] = Le),
        (t[105] = Re),
        (t[106] = ze),
        (t[107] = Ve))
      : (Ve = t[107]),
    Ve
  );
}
var Ii, Li, X, Ri;
function zi() {
  return (zi = e(() => {
    ((Ii = We()),
      Ye(),
      _e(),
      Mt(),
      (Li = Y()),
      O(),
      k(),
      Re(),
      Qe(),
      N(),
      pe(),
      h(),
      ce(),
      Di(),
      Ni(),
      sn(),
      mn(),
      (X = he()),
      i(),
      (Ri = (0, Li.lazy)(async () => ({
        default: (
          await F(
            async () => {
              let { OutboundIdentityConnectionDialog: e } = await import(
                `./dialog-4eacd5ae3845.js`
              );
              return { OutboundIdentityConnectionDialog: e };
            },
            __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]),
            import.meta.url,
          )
        ).OutboundIdentityConnectionDialog,
      }))));
  }))();
}
function Bi(e) {
  let t = (0, Vi.c)(22),
    {
      configuration: n,
      draft: r,
      panelState: i,
      issues: a,
      showHeading: o,
    } = e,
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = a === void 0 ? [] : a), (t[0] = a), (t[1] = s));
  let c = s,
    l = o === void 0 || o,
    u;
  t[2] === l
    ? (u = t[3])
    : ((u = l
        ? (0, Hi.jsx)(E, {
            id: `restricted.environmentSetup.sidePanel.repositories`,
            defaultMessage: `Repositories`,
            description: `Heading for repositories in the environment side-panel editor`,
          })
        : null),
      (t[2] = l),
      (t[3] = u));
  let d;
  t[4] === u
    ? (d = t[5])
    : ((d = (0, Hi.jsx)(bt.Header, {
        className: `select-none`,
        size: `base`,
        spacing: `compact`,
        title: u,
      })),
      (t[4] = u),
      (t[5] = d));
  let f;
  t[6] === r.repositories
    ? (f = t[7])
    : ((f = r.repositories.length === 0 ? [``] : r.repositories),
      (t[6] = r.repositories),
      (t[7] = f));
  let p;
  if (
    t[8] !== n?.repositoryNamesById ||
    t[9] !== c ||
    t[10] !== i?.githubRepositories ||
    t[11] !== f
  ) {
    let e;
    (t[13] !== n?.repositoryNamesById ||
    t[14] !== c ||
    t[15] !== i?.githubRepositories
      ? ((e = (e, t) =>
          (0, Hi.jsx)(
            D,
            {
              className: `select-none`,
              variant: `featured`,
              control: null,
              size: `compact`,
              description:
                c.find((e) => {
                  let { field: n } = e;
                  return n === `repository-${t}`;
                }) == null
                  ? void 0
                  : (0, Hi.jsx)(`span`, {
                      tabIndex: -1,
                      "data-environment-invalid": `true`,
                      children: (0, Hi.jsx)(gn, {
                        issue: { field: `repository-${t}`, code: `repository` },
                      }),
                    }),
              icon: (0, Hi.jsx)(j, { className: `icon-xs` }),
              label:
                (n?.repositoryNamesById[e] ??
                  i?.githubRepositories?.find((t) => {
                    let { repository: n } = t;
                    return n.id === e;
                  })?.repository.repository_full_name ??
                  e) ||
                (0, Hi.jsx)(E, {
                  id: `restricted.environmentSetup.configuration.repository.empty`,
                  defaultMessage: `No repository selected`,
                  description: `Description shown when a mocked cloud environment settings panel has no repository yet`,
                }),
            },
            t,
          )),
        (t[13] = n?.repositoryNamesById),
        (t[14] = c),
        (t[15] = i?.githubRepositories),
        (t[16] = e))
      : (e = t[16]),
      (p = f.map(e)),
      (t[8] = n?.repositoryNamesById),
      (t[9] = c),
      (t[10] = i?.githubRepositories),
      (t[11] = f),
      (t[12] = p));
  } else p = t[12];
  let m;
  t[17] === p
    ? (m = t[18])
    : ((m = (0, Hi.jsx)(bt.Content, {
        children: (0, Hi.jsx)(U, { children: p }),
      })),
      (t[17] = p),
      (t[18] = m));
  let h;
  return (
    t[19] !== d || t[20] !== m
      ? ((h = (0, Hi.jsxs)(bt, { children: [d, m] })),
        (t[19] = d),
        (t[20] = m),
        (t[21] = h))
      : (h = t[21]),
    h
  );
}
var Vi, Hi;
function Ui() {
  return (Ui = e(() => {
    ((Vi = We()), O(), n(), wt(), f(), u(), En(), (Hi = he()));
  }))();
}
function Wi(e) {
  let t = (0, qi.c)(19),
    { label: n, language: r, value: i, onChange: a } = e,
    o;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((o = () => ({ name: n, lang: r, contents: i })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = o))
    : (o = t[3]);
  let [s] = (0, Ji.useState)(o),
    c = Wt(),
    l = Ft(c),
    u = Ee(et.lightCodeThemeId),
    d = Ee(et.darkCodeThemeId),
    f;
  t[4] !== l || t[5] !== d || t[6] !== u
    ? ((f = l === `light` ? dt(u, `light`) : dt(d, `dark`)),
      (t[4] = l),
      (t[5] = d),
      (t[6] = u),
      (t[7] = f))
    : (f = t[7]);
  let p = f,
    m;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((m = { onAttach: Gi }), (t[8] = m))
    : (m = t[8]);
  let h = p.name,
    g;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = Yt({
        includeDiffHeader: !1,
        includeSimpleLineSeparators: !1,
        rootSelector: `[data-file]`,
        surface: `var(--color-surface)`,
      })),
      (t[9] = g))
    : (g = t[9]);
  let _;
  t[10] !== l || t[11] !== p.name
    ? ((_ = {
        disableFileHeader: !0,
        overflow: `wrap`,
        theme: h,
        themeType: l,
        useTokenTransformer: !0,
        unsafeCSS: `${g}
              [data-file], [data-code] {
                min-height: inherit;
              }
              [data-code] {
                align-content: start;
              }
              [data-file] {
                /* Align the editor's caret and selection overlays to code rows. */
                --diffs-line-height: round(nearest, calc(var(--diffs-font-size, 12px) * 1.8), 1px);
                line-height: var(--diffs-line-height);
              }
            `,
      }),
      (t[10] = l),
      (t[11] = p.name),
      (t[12] = _))
    : (_ = t[12]);
  let v;
  t[13] === a
    ? (v = t[14])
    : ((v = (e) => a(e.file.contents)), (t[13] = a), (t[14] = v));
  let y;
  return (
    t[15] !== s || t[16] !== _ || t[17] !== v
      ? ((y = (0, Yi.jsx)(`div`, {
          className: `max-h-96 overflow-y-auto`,
          children: (0, Yi.jsx)(Xt, {
            createEditor: Ki,
            children: (0, Yi.jsx)(en, {
              className: `min-h-40 [--diffs-dark:currentColor] [--diffs-editor-selection-bg:var(--color-background-info-soft)] [--diffs-light:currentColor] [--diffs-min-number-column-width:1ch]`,
              disableWorkerPool: !0,
              edit: !0,
              editorOptions: m,
              file: s,
              options: _,
              onEditChange: v,
            }),
          }),
        })),
        (t[15] = s),
        (t[16] = _),
        (t[17] = v),
        (t[18] = y))
      : (y = t[18]),
    y
  );
}
function Gi(e) {
  return e.focus({ lineNumber: 1 });
}
function Ki(e, t, n) {
  return new ln(e, t, n);
}
var qi, Ji, Yi;
function Xi() {
  return (Xi = e(() => {
    ((qi = We()),
      cn(),
      Jt(),
      $t(),
      Ze(),
      (Ji = Y()),
      Zt(),
      s(),
      ot(),
      kt(),
      Qt(),
      (Yi = he()));
  }))();
}
function Zi(e) {
  let t = (0, ta.c)(19),
    {
      baseline: n,
      draft: r,
      isReadOnly: i,
      showHeading: a,
      onDraftChange: o,
    } = e,
    s = a === void 0 || a,
    c = z(),
    [l, u] = (0, na.useState)(null);
  i && l != null && u(null);
  let d;
  t[0] === s
    ? (d = t[1])
    : ((d =
        s &&
        (0, Z.jsx)(bt.Header, {
          className: `select-none`,
          size: `base`,
          spacing: `compact`,
          title: (0, Z.jsx)(E, { ...ra.scripts }),
        })),
      (t[0] = s),
      (t[1] = d));
  let f;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = [`setupScript`, `startSkill`]), (t[2] = f))
    : (f = t[2]);
  let p;
  t[3] !== r || t[4] !== c || t[5] !== i
    ? ((p = (0, Z.jsx)(bt.Content, {
        children: (0, Z.jsx)(U, {
          children: f.map((e) =>
            (0, Z.jsx)(
              D,
              {
                className: `select-none`,
                controlSizing: `content`,
                variant: `featured`,
                size: `compact`,
                label: (0, Z.jsxs)(`div`, {
                  className: `flex min-w-0 items-center justify-between gap-3`,
                  children: [
                    (0, Z.jsx)(`span`, {
                      className: `shrink-0 select-none`,
                      children: (0, Z.jsx)(E, { ...ra[e] }),
                    }),
                    (0, Z.jsx)(`span`, {
                      className: g(
                        `truncate text-secondary`,
                        r[e] && `font-mono`,
                      ),
                      children: r[e] || (0, Z.jsx)(E, { ...ra.empty }),
                    }),
                  ],
                }),
                control: (0, Z.jsx)(C, {
                  "aria-label": c.formatMessage(ra[e]),
                  color: `ghost`,
                  disabled: i,
                  size: `icon`,
                  onClick: () => u(e),
                  children: (0, Z.jsx)(xe, {}),
                }),
              },
              e,
            ),
          ),
        }),
      })),
      (t[3] = r),
      (t[4] = c),
      (t[5] = i),
      (t[6] = p))
    : (p = t[6]);
  let m;
  t[7] !== d || t[8] !== p
    ? ((m = (0, Z.jsxs)(bt, { children: [d, p] })),
      (t[7] = d),
      (t[8] = p),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] !== n || t[11] !== r || t[12] !== l || t[13] !== i || t[14] !== o
    ? ((h =
        l != null && !i
          ? (0, Z.jsx)(Qi, {
              field: l,
              baseline:
                n == null
                  ? void 0
                  : (n[
                      l === `setupScript` ? `install_script` : `start_skill`
                    ] ?? ``),
              value: r[l] ?? ``,
              onClose: () => u(null),
              onSave: (e) => {
                (o({ [l]: e }), u(null));
              },
            })
          : null),
      (t[10] = n),
      (t[11] = r),
      (t[12] = l),
      (t[13] = i),
      (t[14] = o),
      (t[15] = h))
    : (h = t[15]);
  let _;
  return (
    t[16] !== m || t[17] !== h
      ? ((_ = (0, Z.jsxs)(Z.Fragment, { children: [m, h] })),
        (t[16] = m),
        (t[17] = h),
        (t[18] = _))
      : (_ = t[18]),
    _
  );
}
function Qi(e) {
  let t = (0, ta.c)(33),
    { field: n, baseline: r, value: i, onClose: a, onSave: o } = e,
    s = z(),
    [c, l] = (0, na.useState)(),
    [u, d] = (0, na.useState)(r == null || r === i),
    f = c ?? i,
    p = r != null && r !== f,
    h = u || !p,
    g = n === `setupScript` ? `install.sh` : `SKILL.md`,
    _;
  t[0] === a ? (_ = t[1]) : ((_ = (e) => !e && a()), (t[0] = a), (t[1] = _));
  let v;
  t[2] !== o || t[3] !== f
    ? ((v = (e) => {
        (e.preventDefault(), e.stopPropagation(), o(f));
      }),
      (t[2] = o),
      (t[3] = f),
      (t[4] = v))
    : (v = t[4]);
  let y = ra[n],
    x;
  t[5] === y
    ? (x = t[6])
    : ((x = (0, Z.jsx)(b, {
        children: (0, Z.jsx)(m, {
          title: (0, Z.jsx)(me, { children: (0, Z.jsx)(E, { ...y }) }),
        }),
      })),
      (t[5] = y),
      (t[6] = x));
  let S;
  t[7] !== r ||
  t[8] !== n ||
  t[9] !== g ||
  t[10] !== s ||
  t[11] !== f ||
  t[12] !== h ||
  t[13] !== i
    ? ((S = (0, Z.jsx)(b, {
        children: (0, Z.jsx)(`div`, {
          className: `overflow-hidden border border-subtle`,
          children: h
            ? (0, Z.jsx)(
                Wi,
                {
                  label: s.formatMessage(ra[n]),
                  language: n === `setupScript` ? `bash` : `markdown`,
                  value: f,
                  onChange: l,
                },
                i,
              )
            : (0, Z.jsx)(ea, { baseline: r ?? ``, filename: g, proposed: f }),
        }),
      })),
      (t[7] = r),
      (t[8] = n),
      (t[9] = g),
      (t[10] = s),
      (t[11] = f),
      (t[12] = h),
      (t[13] = i),
      (t[14] = S))
    : (S = t[14]);
  let w;
  t[15] !== p || t[16] !== h
    ? ((w =
        p &&
        (0, Z.jsx)(C, {
          color: `secondary`,
          onClick: () => d(!h),
          children: h
            ? (0, Z.jsx)(E, {
                id: `environmentSetup.script.reviewChanges`,
                defaultMessage: `Review changes`,
                description: `Return from editing the proposed environment script to its diff against the last reviewed script`,
              })
            : (0, Z.jsx)(E, {
                id: `environmentSetup.script.edit`,
                defaultMessage: `Edit`,
                description: `Edit the proposed install script or start skill shown in the environment configuration diff`,
              }),
        })),
      (t[15] = p),
      (t[16] = h),
      (t[17] = w))
    : (w = t[17]);
  let T;
  t[18] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, Z.jsx)(E, {
        id: `restricted.environmentSetup.configuration.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Discard edits in a cloud environment configuration dialog`,
      })),
      (t[18] = T))
    : (T = t[18]);
  let D;
  t[19] === a
    ? (D = t[20])
    : ((D = (0, Z.jsx)(C, { color: `secondary`, onClick: a, children: T })),
      (t[19] = a),
      (t[20] = D));
  let O;
  t[21] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, Z.jsx)(C, {
        color: `primary`,
        type: `submit`,
        children: (0, Z.jsx)(E, {
          id: `restricted.environmentSetup.configuration.dialog.save`,
          defaultMessage: `Save`,
          description: `Apply dialog edits to the cloud environment configuration being edited`,
        }),
      })),
      (t[21] = O))
    : (O = t[21]);
  let k;
  t[22] !== w || t[23] !== D
    ? ((k = (0, Z.jsx)(b, {
        children: (0, Z.jsxs)(K, { children: [w, D, O] }),
      })),
      (t[22] = w),
      (t[23] = D),
      (t[24] = k))
    : (k = t[24]);
  let A;
  t[25] !== k || t[26] !== v || t[27] !== x || t[28] !== S
    ? ((A = (0, Z.jsxs)(W, {
        as: `form`,
        size: `viewport`,
        onKeyDownCapture: $i,
        onSubmit: v,
        children: [x, S, k],
      })),
      (t[25] = k),
      (t[26] = v),
      (t[27] = x),
      (t[28] = S),
      (t[29] = A))
    : (A = t[29]);
  let j;
  return (
    t[30] !== _ || t[31] !== A
      ? ((j = (0, Z.jsx)(ne, {
          open: !0,
          size: `xxwide`,
          onOpenChange: _,
          children: A,
        })),
        (t[30] = _),
        (t[31] = A),
        (t[32] = j))
      : (j = t[32]),
    j
  );
}
function $i(e) {
  e.key === `Enter` &&
    (e.metaKey || e.ctrlKey) &&
    (e.preventDefault(), e.stopPropagation(), e.currentTarget.requestSubmit());
}
function ea(e) {
  let t = (0, ta.c)(17),
    { baseline: n, filename: r, proposed: i } = e,
    [a, o] = (0, na.useState)(!1),
    s;
  t[0] !== n || t[1] !== r || t[2] !== i
    ? ((s = Et({ name: r, contents: n }, { name: r, contents: i })),
      (t[0] = n),
      (t[1] = r),
      (t[2] = i),
      (t[3] = s))
    : (s = t[3]);
  let c = s,
    l = !a,
    u = a ? `relative` : `absolute inset-x-0 top-0`,
    d;
  t[4] === u
    ? (d = t[5])
    : ((d = g(
        `overflow-clip [contain:content] [--codex-diffs-surface:var(--color-surface)] [--diffs-min-number-column-width:1ch]`,
        u,
      )),
      (t[4] = u),
      (t[5] = d));
  let f;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((f = (e) => {
        e.shadowRoot?.querySelector(`[data-line], [data-error-wrapper]`) &&
          o(!0);
      }),
      (t[6] = f))
    : (f = t[6]);
  let p;
  t[7] !== c || t[8] !== d
    ? ((p = (0, Z.jsx)(nn, {
        className: d,
        diffStyle: `unified`,
        expandUnchanged: !0,
        fileDiff: c,
        hunkSeparators: `simple`,
        overflow: `wrap`,
        onPostRender: f,
      })),
      (t[7] = c),
      (t[8] = d),
      (t[9] = p))
    : (p = t[9]);
  let m;
  t[10] !== c || t[11] !== a
    ? ((m =
        !a &&
        (0, Z.jsxs)(`div`, {
          className: `relative bg-surface px-3 pt-2 pb-3 text-sm`,
          role: `status`,
          children: [
            (0, Z.jsx)(`span`, {
              className: `sr-only`,
              children: (0, Z.jsx)(E, {
                id: `codex.review.diff.loading`,
                defaultMessage: `Loading diff`,
                description: `Placeholder text shown while a review file diff is loading`,
              }),
            }),
            (0, Z.jsx)(ct, {
              lines: Math.min(c.unifiedLineCount, 12),
              minWidth: 42,
              maxWidth: 96,
            }),
          ],
        })),
      (t[10] = c),
      (t[11] = a),
      (t[12] = m))
    : (m = t[12]);
  let h;
  return (
    t[13] !== l || t[14] !== p || t[15] !== m
      ? ((h = (0, Z.jsxs)(`div`, {
          className: `relative max-h-96 overflow-y-auto`,
          "aria-busy": l,
          children: [p, m],
        })),
        (t[13] = l),
        (t[14] = p),
        (t[15] = m),
        (t[16] = h))
      : (h = t[16]),
    h
  );
}
var ta, na, Z, ra;
function ia() {
  return (ia = e(() => {
    ((ta = We()),
      Ut(),
      G(),
      (na = Y()),
      O(),
      k(),
      Ge(),
      J(),
      Qe(),
      Rt(),
      tn(),
      wt(),
      f(),
      u(),
      Xi(),
      (Z = he()),
      (ra = l({
        scripts: {
          id: `restricted.environmentSetup.configuration.scripts.title`,
          defaultMessage: `Scripts`,
          description: `Heading for cloud environment install commands and startup instructions`,
        },
        setupScript: {
          id: `restricted.environmentSetup.configuration.installScript.title`,
          defaultMessage: `Install script`,
          description: `Heading for setup commands that install dependencies in a cloud environment`,
        },
        startSkill: {
          id: `restricted.environmentSetup.configuration.startSkill.title`,
          defaultMessage: `Start skill`,
          description: `Heading for the skill used to start a configured cloud environment`,
        },
        empty: {
          id: `restricted.environmentSetup.configuration.script.empty`,
          defaultMessage: `Not set`,
          description: `Preview for cloud environment installation or startup instructions that have not been configured`,
        },
      })));
  }))();
}
function aa(e) {
  let t = (0, oa.c)(74),
    {
      configured: n,
      initialValue: r,
      removeControl: i,
      onClose: a,
      onSave: o,
    } = e,
    s = z(),
    c = (0, sa.useId)(),
    l = (0, sa.useId)(),
    u = (0, sa.useId)(),
    d = (0, sa.useId)(),
    f = (0, sa.useId)(),
    [p, h] = (0, sa.useState)(r),
    [g, _] = (0, sa.useState)(!1),
    y;
  t[0] === p
    ? (y = t[1])
    : ((y =
        p.length > 0 &&
        (p.trim().length > 4096 ||
          !/^tskey-auth-[A-Za-z0-9-]+$/.test(p.trim()))),
      (t[0] = p),
      (t[1] = y));
  let x = y,
    S;
  t[2] === a ? (S = t[3]) : ((S = (e) => !e && a()), (t[2] = a), (t[3] = S));
  let w;
  t[4] !== p || t[5] !== x || t[6] !== o
    ? ((w = (e) => {
        (e.preventDefault(), e.stopPropagation(), x || o(p));
      }),
      (t[4] = p),
      (t[5] = x),
      (t[6] = o),
      (t[7] = w))
    : (w = t[7]);
  let T;
  t[8] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((T = (0, ca.jsx)(E, {
        id: `environmentSetup.vpn.keyHelp`,
        defaultMessage: `Use a reusable Tailscale auth key. Saving does not test the connection.`,
        description: `Guidance in the Tailscale key dialog: the key must be reusable, and saving does not validate a VPN connection`,
      })),
      (t[8] = T))
    : (T = t[8]);
  let D;
  t[9] === l
    ? (D = t[10])
    : ((D = (0, ca.jsx)(`p`, { id: l, className: `select-none`, children: T })),
      (t[9] = l),
      (t[10] = D));
  let O;
  t[11] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((O = (0, ca.jsx)(me, {
        children: (0, ca.jsx)(E, {
          id: `environmentSetup.vpn.dialogTitle`,
          defaultMessage: `Tailscale VPN`,
          description: `Title of the dialog for entering a Tailscale VPN authentication key`,
        }),
      })),
      (t[11] = O))
    : (O = t[11]);
  let k;
  t[12] === D
    ? (k = t[13])
    : ((k = (0, ca.jsx)(b, {
        children: (0, ca.jsx)(m, {
          subtitleSize: `sm`,
          subtitleTone: `secondary`,
          subtitle: D,
          title: O,
        }),
      })),
      (t[12] = D),
      (t[13] = k));
  let A;
  t[14] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((A = (0, ca.jsx)(E, {
        id: `restricted.environmentSetup.vpn.key`,
        defaultMessage: `Tailscale auth key`,
        description: `Label for the Tailscale authentication key used by this environment`,
      })),
      (t[14] = A))
    : (A = t[14]);
  let j;
  t[15] === c
    ? (j = t[16])
    : ((j = (0, ca.jsx)(`label`, {
        className: `select-none`,
        htmlFor: c,
        children: A,
      })),
      (t[15] = c),
      (t[16] = j));
  let M = g ? `text` : `password`,
    N;
  t[17] !== n ||
  t[18] !== d ||
  t[19] !== x ||
  t[20] !== l ||
  t[21] !== u ||
  t[22] !== f
    ? ((N =
        [l, n ? f : null, x ? d : null, u].filter(Boolean).join(` `) || void 0),
      (t[17] = n),
      (t[18] = d),
      (t[19] = x),
      (t[20] = l),
      (t[21] = u),
      (t[22] = f),
      (t[23] = N))
    : (N = t[23]);
  let P = n ? `••••••••` : void 0,
    F;
  t[24] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((F = (e) => {
        (h(e.currentTarget.value), e.currentTarget.value.length === 0 && _(!1));
      }),
      (t[24] = F))
    : (F = t[24]);
  let I;
  t[25] !== p ||
  t[26] !== x ||
  t[27] !== c ||
  t[28] !== M ||
  t[29] !== N ||
  t[30] !== P
    ? ((I = (0, ca.jsx)(Bt, {
        id: c,
        autoFocus: !0,
        type: M,
        autoComplete: `off`,
        spellCheck: !1,
        maxLength: 4096,
        "aria-describedby": N,
        "aria-invalid": x,
        placeholder: P,
        value: p,
        onChange: F,
      })),
      (t[25] = p),
      (t[26] = x),
      (t[27] = c),
      (t[28] = M),
      (t[29] = N),
      (t[30] = P),
      (t[31] = I))
    : (I = t[31]);
  let L;
  t[32] !== p.length || t[33] !== s || t[34] !== g
    ? ((L =
        p.length > 0
          ? (0, ca.jsx)(C, {
              "aria-label": g
                ? s.formatMessage({
                    id: `restricted.environmentSetup.vpn.hideTypedKey`,
                    defaultMessage: `Hide entered key`,
                    description: `Hides a newly entered VPN key after revealing it`,
                  })
                : s.formatMessage({
                    id: `restricted.environmentSetup.vpn.showTypedKey`,
                    defaultMessage: `Show entered key`,
                    description: `Reveals a newly entered VPN key, not the saved key`,
                  }),
              color: `ghost`,
              size: `icon`,
              type: `button`,
              onClick: () => _(!g),
              children: (0, ca.jsx)(qe, {}),
            })
          : null),
      (t[32] = p.length),
      (t[33] = s),
      (t[34] = g),
      (t[35] = L))
    : (L = t[35]);
  let R;
  t[36] !== I || t[37] !== L
    ? ((R = (0, ca.jsxs)(v, { children: [I, L] })),
      (t[36] = I),
      (t[37] = L),
      (t[38] = R))
    : (R = t[38]);
  let B;
  t[39] !== n || t[40] !== f
    ? ((B = n
        ? (0, ca.jsx)(`p`, {
            id: f,
            className: `text-sm text-secondary select-none`,
            children: (0, ca.jsx)(E, {
              id: `restricted.environmentSetup.vpn.savedKeyHint`,
              defaultMessage: `A key is saved; enter a new key to replace it, or leave this blank to keep the saved key`,
              description: `Guidance for an empty VPN key field with a saved key represented by a masked placeholder`,
            }),
          })
        : null),
      (t[39] = n),
      (t[40] = f),
      (t[41] = B))
    : (B = t[41]);
  let V;
  t[42] !== d || t[43] !== x
    ? ((V = x
        ? (0, ca.jsx)(`p`, {
            id: d,
            className: `text-sm text-secondary select-none`,
            role: `alert`,
            children: (0, ca.jsx)(E, {
              id: `restricted.environmentSetup.vpn.invalidKeyFormat`,
              defaultMessage: `Enter a Tailscale auth key starting with tskey-auth- and containing only letters, numbers, or hyphens`,
              description: `Shown before saving when a Tailscale auth key has an invalid prefix, character, or length`,
            }),
          })
        : null),
      (t[42] = d),
      (t[43] = x),
      (t[44] = V))
    : (V = t[44]);
  let H;
  t[45] !== R || t[46] !== B || t[47] !== V || t[48] !== j
    ? ((H = (0, ca.jsx)(b, {
        children: (0, ca.jsxs)(Ve, { children: [j, R, B, V] }),
      })),
      (t[45] = R),
      (t[46] = B),
      (t[47] = V),
      (t[48] = j),
      (t[49] = H))
    : (H = t[49]);
  let U;
  t[50] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((U = (0, ca.jsx)(E, {
        id: `environmentSetup.vpn.networkHelp`,
        defaultMessage: `For Package managers or Custom domains only, add private IPv4 addresses or hostnames that resolve to IPv4 under Additional allowed domains. Tailscale MagicDNS is not supported.`,
        description: `Explains the two internet access presets that require private destinations in Additional allowed domains, and that Tailscale MagicDNS private hostname resolution is unsupported`,
      })),
      (t[50] = U))
    : (U = t[50]);
  let G;
  t[51] === u
    ? (G = t[52])
    : ((G = (0, ca.jsx)(b, {
        children: (0, ca.jsx)(`p`, {
          id: u,
          className: `text-sm text-secondary select-none`,
          children: U,
        }),
      })),
      (t[51] = u),
      (t[52] = G));
  let q;
  t[53] === i
    ? (q = t[54])
    : ((q = i
        ? (0, ca.jsx)(`div`, { className: `me-auto`, children: i })
        : null),
      (t[53] = i),
      (t[54] = q));
  let ee;
  t[55] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ee = (0, ca.jsx)(E, {
        id: `restricted.environmentSetup.configuration.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Discard edits in a cloud environment configuration dialog`,
      })),
      (t[55] = ee))
    : (ee = t[55]);
  let J;
  t[56] === a
    ? (J = t[57])
    : ((J = (0, ca.jsx)(C, { color: `secondary`, onClick: a, children: ee })),
      (t[56] = a),
      (t[57] = J));
  let te;
  t[58] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((te = (0, ca.jsx)(E, {
        id: `restricted.environmentSetup.configuration.dialog.save`,
        defaultMessage: `Save`,
        description: `Apply dialog edits to the cloud environment configuration being edited`,
      })),
      (t[58] = te))
    : (te = t[58]);
  let re;
  t[59] === x
    ? (re = t[60])
    : ((re = (0, ca.jsx)(C, {
        color: `primary`,
        type: `submit`,
        disabled: x,
        children: te,
      })),
      (t[59] = x),
      (t[60] = re));
  let ie;
  t[61] !== q || t[62] !== J || t[63] !== re
    ? ((ie = (0, ca.jsx)(b, {
        children: (0, ca.jsxs)(K, { children: [q, J, re] }),
      })),
      (t[61] = q),
      (t[62] = J),
      (t[63] = re),
      (t[64] = ie))
    : (ie = t[64]);
  let ae;
  t[65] !== H || t[66] !== G || t[67] !== ie || t[68] !== w || t[69] !== k
    ? ((ae = (0, ca.jsxs)(W, {
        as: `form`,
        size: `viewport`,
        onSubmit: w,
        children: [k, H, G, ie],
      })),
      (t[65] = H),
      (t[66] = G),
      (t[67] = ie),
      (t[68] = w),
      (t[69] = k),
      (t[70] = ae))
    : (ae = t[70]);
  let oe;
  return (
    t[71] !== S || t[72] !== ae
      ? ((oe = (0, ca.jsx)(ne, { open: !0, onOpenChange: S, children: ae })),
        (t[71] = S),
        (t[72] = ae),
        (t[73] = oe))
      : (oe = t[73]),
    oe
  );
}
var oa, sa, ca;
function la() {
  return (la = e(() => {
    ((oa = We()), (sa = Y()), O(), k(), Ge(), J(), Qe(), Ct(), (ca = he()));
  }))();
}
function ua(e) {
  let t = (0, pa.c)(153),
    {
      configuration: n,
      isReadOnly: i,
      isVisible: a,
      onDraftSaved: o,
      onPendingChange: s,
      ref: c,
    } = e,
    l = a === void 0 || a,
    u = z(),
    d = (0, ma.useId)(),
    f = r?.environmentConfigs,
    p = ie(),
    [m, h] = (0, ma.useState)(``),
    [g, _] = (0, ma.useState)(!1),
    [v, y] = (0, ma.useState)(!1),
    b;
  t[0] === m
    ? (b = t[1])
    : ((b =
        m.trim().length <= 4096 && /^tskey-auth-[A-Za-z0-9-]+$/.test(m.trim())),
      (t[0] = m),
      (t[1] = b));
  let S = b,
    [w, T] = (0, ma.useState)(!1),
    [O, k] = (0, ma.useState)(!1),
    [A, j] = (0, ma.useState)(!1),
    [N, P] = (0, ma.useState)(null),
    F;
  t[2] !== n.accountId ||
  t[3] !== n.configId ||
  t[4] !== n.draftId ||
  t[5] !== n.userId
    ? ((F = gt(n.accountId, n.userId, n.configId, n.draftId)),
      (t[2] = n.accountId),
      (t[3] = n.configId),
      (t[4] = n.draftId),
      (t[5] = n.userId),
      (t[6] = F))
    : (F = t[6]);
  let I = F,
    L;
  t[7] !== n.accountId ||
  t[8] !== n.configId ||
  t[9] !== n.draftId ||
  t[10] !== n.userId
    ? ((L = [`environment-vpn`, n.accountId, n.userId, n.configId, n.draftId]),
      (t[7] = n.accountId),
      (t[8] = n.configId),
      (t[9] = n.draftId),
      (t[10] = n.userId),
      (t[11] = L))
    : (L = t[11]);
  let R = L,
    B;
  t[12] !== n.accountId ||
  t[13] !== n.configId ||
  t[14] !== n.draftId ||
  t[15] !== n.userId
    ? ((B = {
        accountId: n.accountId,
        userId: n.userId,
        configId: n.configId,
        draftId: n.draftId,
      }),
      (t[12] = n.accountId),
      (t[13] = n.configId),
      (t[14] = n.draftId),
      (t[15] = n.userId),
      (t[16] = B))
    : (B = t[16]);
  let V = B,
    H;
  t[17] === V
    ? (H = t[18])
    : ((H = async () => {
        if (f?.requestVpn == null) throw Error(`unavailable`);
        let e = await f.requestVpn({ ...V, method: `GET` });
        if (!e.ok) throw Error(e.error);
        return e.data;
      }),
      (t[17] = V),
      (t[18] = H));
  let U;
  t[19] !== R || t[20] !== H
    ? ((U = {
        queryKey: R,
        enabled: f?.requestVpn != null,
        staleTime: 0,
        refetchOnWindowFocus: !1,
        refetchOnMount: `always`,
        retry: !1,
        queryFn: H,
      }),
      (t[19] = R),
      (t[20] = H),
      (t[21] = U))
    : (U = t[21]);
  let { data: W, isPending: G, isError: K, isFetching: q, refetch: J } = ue(U),
    te;
  t[22] !== I ||
  t[23] !== n.accountId ||
  t[24] !== n.configId ||
  t[25] !== n.draftId ||
  t[26] !== n.userId ||
  t[27] !== o ||
  t[28] !== p
    ? ((te = async () => {
        if (f == null) return null;
        try {
          let e = await it(f, n.accountId, n.userId, n.configId, n.draftId);
          return (p.setQueryData(I, e), o?.(e), e);
        } catch {
          return null;
        }
      }),
      (t[22] = I),
      (t[23] = n.accountId),
      (t[24] = n.configId),
      (t[25] = n.draftId),
      (t[26] = n.userId),
      (t[27] = o),
      (t[28] = p),
      (t[29] = te))
    : (te = t[29]);
  let ne = te,
    re;
  t[30] !== m ||
  t[31] !== n.draftId ||
  t[32] !== W ||
  t[33] !== s ||
  t[34] !== p ||
  t[35] !== R ||
  t[36] !== V
    ? ((re = async (e) => {
        let t = f,
          r = t?.requestVpn;
        if (t == null || r == null || W == null) throw Error(`unavailable`);
        let i = m.trim();
        (h(``), _(!1), s?.(!1, !0));
        let a = await r({ ...V, method: `GET` });
        if (!a.ok) throw Error(`not-saved`);
        if ((p.setQueryData(R, a.data), e)) {
          if (
            W.connection?.id !== a.data.connection?.id ||
            W.connection?.etag !== a.data.connection?.etag
          )
            throw Error(`changed`);
          let e = await t.request({
            ...V,
            method: `PATCH`,
            body: {
              base_version_id: a.data.base_version_id,
              expected_revision: a.data.draft_revision ?? void 0,
              vpn_connection_id: ``,
            },
          });
          if (!e.ok) throw Error(e.error);
          return null;
        }
        {
          if (
            W.connection?.id !== a.data.connection?.id ||
            W.connection?.etag !== a.data.connection?.etag
          )
            throw Error(`changed`);
          let e = (e) =>
              r({
                ...V,
                method: `POST`,
                body: {
                  provider: `tailscale`,
                  auth_method: `auth_key`,
                  connection_id: n.draftId == null ? e.connection?.id : void 0,
                  expected_etag:
                    n.draftId == null ? e.connection?.etag : void 0,
                  auth_key: i,
                  base_version_id: e.base_version_id,
                  expected_draft_revision: e.draft_revision ?? void 0,
                },
              }),
            t = await e(a.data);
          if (t.ok) return (p.setQueryData(R, t.data), t.data);
          if (t.status === 409 && a.data.connection == null) {
            let t = await r({ ...V, method: `GET` });
            if (!t.ok) throw Error(`not-saved`);
            if ((p.setQueryData(R, t.data), t.data.connection == null)) {
              let n = await e(t.data);
              if (n.ok) return (p.setQueryData(R, n.data), n.data);
              throw Error(n.status === 400 ? `invalid` : n.error);
            }
          }
          throw Error(t.status === 400 ? `invalid` : t.error);
        }
      }),
      (t[30] = m),
      (t[31] = n.draftId),
      (t[32] = W),
      (t[33] = s),
      (t[34] = p),
      (t[35] = R),
      (t[36] = V),
      (t[37] = re))
    : (re = t[37]);
  let ae;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ae = () => {
        P(null);
      }),
      (t[38] = ae))
    : (ae = t[38]);
  let oe;
  t[39] === J
    ? (oe = t[40])
    : ((oe = async (e, t) => {
        if (e.message === `refresh-failed` || e.message === `mismatch`) return;
        let n = await J();
        if ((T(n.isError), n.isError)) return;
        let r = `uncertain`;
        (e.message === `changed`
          ? (r = `changed`)
          : t
            ? (r = n.data?.connection == null ? null : `remove-failed`)
            : e.message === `invalid`
              ? (r = `invalid`)
              : (e.message === `not-saved` || n.data?.connection == null) &&
                (r = `not-saved`),
          P(r));
      }),
      (t[39] = J),
      (t[40] = oe));
  let se;
  t[41] !== J || t[42] !== ne
    ? ((se = async (e, t) => {
        P(null);
        let [n, r] = await Promise.all([J(), ne()]);
        if ((T(n.isError), k(r == null), r == null || n.isError))
          throw Error(`refresh-failed`);
        if (
          t
            ? n.data?.connection != null
            : n.data?.connection?.etag !== e?.connection?.etag
        )
          throw (P(`mismatch`), Error(`mismatch`));
        return r;
      }),
      (t[41] = J),
      (t[42] = ne),
      (t[43] = se))
    : (se = t[43]);
  let ce;
  t[44] !== oe || t[45] !== se || t[46] !== re
    ? ((ce = {
        retry: !1,
        mutationFn: re,
        onMutate: ae,
        onError: oe,
        onSuccess: se,
      }),
      (t[44] = oe),
      (t[45] = se),
      (t[46] = re),
      (t[47] = ce))
    : (ce = t[47]);
  let { mutateAsync: Y, isPending: le } = M(ce),
    de;
  (t[48] !== I ||
  t[49] !== O ||
  t[50] !== W ||
  t[51] !== K ||
  t[52] !== G ||
  t[53] !== le ||
  t[54] !== Y ||
  t[55] !== w ||
  t[56] !== g ||
  t[57] !== p ||
  t[58] !== S
    ? ((de = () => ({
        save: async () => {
          if (le || G || K || w || O || W == null || (!g && !S))
            throw Error(`unavailable`);
          await Y(g);
          let e = p.getQueryData(I);
          if (e == null) throw Error(`refresh-failed`);
          return e;
        },
      })),
      (t[48] = I),
      (t[49] = O),
      (t[50] = W),
      (t[51] = K),
      (t[52] = G),
      (t[53] = le),
      (t[54] = Y),
      (t[55] = w),
      (t[56] = g),
      (t[57] = p),
      (t[58] = S),
      (t[59] = de))
    : (de = t[59]),
    (0, ma.useImperativeHandle)(c, de));
  let fe;
  t[60] === W?.capabilities
    ? (fe = t[61])
    : ((fe = W?.capabilities.some(da)),
      (t[60] = W?.capabilities),
      (t[61] = fe));
  let pe = fe;
  if ((v && (!l || !pe || i || le || K) && y(!1), f?.requestVpn == null))
    return null;
  let me;
  t[62] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((me = (0, Q.jsx)(E, {
        id: `restricted.environmentSetup.vpn.title`,
        defaultMessage: `VPN`,
        description: `Section for a cloud environment VPN connection`,
      })),
      (t[62] = me))
    : (me = t[62]);
  let he = me;
  if (!pe) {
    let e;
    t[63] !== q || t[64] !== G || t[65] !== J
      ? ((e = G
          ? null
          : (0, Q.jsx)(C, {
              color: `ghost`,
              size: `settingsAction`,
              disabled: q,
              onClick: () => void J(),
              children: (0, Q.jsx)(E, {
                id: `restricted.environmentSetup.vpn.refresh`,
                defaultMessage: `Refresh`,
                description: `Reloads saved VPN key metadata and environment settings after an automatic refresh fails`,
              }),
            })),
        (t[63] = q),
        (t[64] = G),
        (t[65] = J),
        (t[66] = e))
      : (e = t[66]);
    let n = K ? `alert` : `status`,
      r;
    t[67] === G
      ? (r = t[68])
      : ((r =
          G &&
          (0, Q.jsx)(E, {
            id: `restricted.environmentSetup.vpn.loading`,
            defaultMessage: `Loading saved key status…`,
            description: `Status while loading whether a VPN key is attached to the environment`,
          })),
        (t[67] = G),
        (t[68] = r));
    let i;
    t[69] !== K || t[70] !== G
      ? ((i =
          !G &&
          K &&
          (0, Q.jsx)(E, {
            id: `restricted.environmentSetup.vpn.loadFailed`,
            defaultMessage: `Couldn't refresh saved key status`,
            description: `The latest VPN key attachment metadata could not be loaded`,
          })),
        (t[69] = K),
        (t[70] = G),
        (t[71] = i))
      : (i = t[71]);
    let a;
    t[72] !== K || t[73] !== G
      ? ((a =
          !G &&
          !K &&
          (0, Q.jsx)(E, {
            id: `environmentSetup.vpn.unsupported`,
            defaultMessage: `VPN isn’t available for this environment`,
            description: `The environment service does not offer a supported VPN authentication method`,
          })),
        (t[72] = K),
        (t[73] = G),
        (t[74] = a))
      : (a = t[74]);
    let o;
    t[75] !== n || t[76] !== r || t[77] !== i || t[78] !== a
      ? ((o = (0, Q.jsxs)(`p`, {
          className: `text-sm text-secondary select-none`,
          role: n,
          children: [r, i, a],
        })),
        (t[75] = n),
        (t[76] = r),
        (t[77] = i),
        (t[78] = a),
        (t[79] = o))
      : (o = t[79]);
    let s;
    return (
      t[80] !== e || t[81] !== o
        ? ((s = (0, Q.jsx)(Ci, { title: he, actions: e, children: o })),
          (t[80] = e),
          (t[81] = o),
          (t[82] = s))
        : (s = t[82]),
      s
    );
  }
  let ge = i || le || G || K || w || O || !pe,
    _e = W?.connection?.configured === !0 && !g,
    ve = K || w || O || N != null || (m.length > 0 && !S),
    ye;
  t[83] !== W?.connection ||
  t[84] !== ge ||
  t[85] !== u ||
  t[86] !== i ||
  t[87] !== w ||
  t[88] !== s ||
  t[89] !== g
    ? ((ye =
        W?.connection != null && !g && !w && !i
          ? (0, Q.jsx)(ee, {
              cloneCustomTrigger: !0,
              tooltipContent: (0, Q.jsx)(E, {
                id: `restricted.environmentSetup.vpn.removeHelp`,
                defaultMessage: `Removes VPN from this draft. Published versions may still use the saved key.`,
                description: `Clarifies that removing the draft VPN attachment does not delete credentials needed by older published versions`,
              }),
              children: (0, Q.jsx)(C, {
                "aria-label": u.formatMessage({
                  id: `restricted.environmentSetup.vpn.remove`,
                  defaultMessage: `Remove VPN from draft`,
                  description: `Detaches the VPN from the draft without deleting its stored credentials`,
                }),
                color: `ghost`,
                size: `icon`,
                type: `button`,
                disabled: ge,
                onClick: () => {
                  (h(``), _(!0), y(!1), P(null), s?.(!0, !0));
                },
                children: (0, Q.jsx)(x, { asset: rt }),
              }),
            })
          : null),
      (t[83] = W?.connection),
      (t[84] = ge),
      (t[85] = u),
      (t[86] = i),
      (t[87] = w),
      (t[88] = s),
      (t[89] = g),
      (t[90] = ye))
    : (ye = t[90]);
  let be = ye,
    Se;
  t[91] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((Se = (0, Q.jsxs)(`span`, {
        className: `flex items-center gap-2.5`,
        children: [
          (0, Q.jsx)(fa, {}),
          (0, Q.jsx)(E, {
            id: `restricted.environmentSetup.vpn.provider`,
            defaultMessage: `Tailscale`,
            description: `Name of the Tailscale VPN provider`,
          }),
        ],
      })),
      (t[91] = Se))
    : (Se = t[91]);
  let Ce;
  t[92] === g
    ? (Ce = t[93])
    : ((Ce =
        g &&
        (0, Q.jsx)(E, {
          id: `environmentSetup.vpn.removalPending`,
          defaultMessage: `Removal pending`,
          description: `The VPN will be detached when the environment is saved`,
        })),
      (t[92] = g),
      (t[93] = Ce));
  let we;
  t[94] !== m.length || t[95] !== g
    ? ((we =
        !g &&
        m.length > 0 &&
        (0, Q.jsx)(E, {
          id: `environmentSetup.vpn.keyEntered`,
          defaultMessage: `Key entered`,
          description: `A Tailscale key has been entered but the environment has not been saved yet`,
        })),
      (t[94] = m.length),
      (t[95] = g),
      (t[96] = we))
    : (we = t[96]);
  let Te;
  t[97] !== m.length || t[98] !== _e || t[99] !== g
    ? ((Te =
        !g &&
        m.length === 0 &&
        (_e
          ? (0, Q.jsx)(E, {
              id: `environmentSetup.vpn.configured`,
              defaultMessage: `Configured`,
              description: `A Tailscale key is attached to the environment; this does not indicate a tested connection`,
            })
          : (0, Q.jsx)(E, {
              id: `environmentSetup.vpn.notSet`,
              defaultMessage: `Not set`,
              description: `No Tailscale key is attached to the environment`,
            }))),
      (t[97] = m.length),
      (t[98] = _e),
      (t[99] = g),
      (t[100] = Te))
    : (Te = t[100]);
  let Ee;
  t[101] !== Ce || t[102] !== we || t[103] !== Te
    ? ((Ee = (0, Q.jsxs)(`div`, {
        className: `flex min-w-0 items-center justify-between gap-3`,
        children: [
          Se,
          (0, Q.jsxs)(`span`, {
            className: `truncate text-secondary`,
            children: [Ce, we, Te],
          }),
        ],
      })),
      (t[101] = Ce),
      (t[102] = we),
      (t[103] = Te),
      (t[104] = Ee))
    : (Ee = t[104]);
  let De;
  t[105] !== ge || t[106] !== s || t[107] !== g
    ? ((De = g
        ? (0, Q.jsx)(C, {
            color: `ghost`,
            size: `compact`,
            type: `button`,
            disabled: ge,
            onClick: () => {
              (_(!1), s?.(!1, !0));
            },
            children: (0, Q.jsx)(E, {
              id: `restricted.environmentSetup.vpn.undoRemove`,
              defaultMessage: `Undo removal`,
              description: `Restores a VPN attachment staged for removal before the environment is saved`,
            }),
          })
        : null),
      (t[105] = ge),
      (t[106] = s),
      (t[107] = g),
      (t[108] = De))
    : (De = t[108]);
  let Oe;
  t[109] === u
    ? (Oe = t[110])
    : ((Oe = u.formatMessage({
        id: `environmentSetup.vpn.editKey`,
        defaultMessage: `Edit Tailscale auth key`,
        description: `Opens the dialog for entering or replacing the Tailscale VPN key`,
      })),
      (t[109] = u),
      (t[110] = Oe));
  let ke, Ae;
  t[111] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ke = () => y(!0)),
      (Ae = (0, Q.jsx)(xe, {})),
      (t[111] = ke),
      (t[112] = Ae))
    : ((ke = t[111]), (Ae = t[112]));
  let je;
  t[113] !== ge || t[114] !== Oe
    ? ((je = (0, Q.jsx)(C, {
        "aria-label": Oe,
        color: `ghost`,
        size: `icon`,
        type: `button`,
        disabled: ge,
        onClick: ke,
        children: Ae,
      })),
      (t[113] = ge),
      (t[114] = Oe),
      (t[115] = je))
    : (je = t[115]);
  let Me;
  t[116] !== De || t[117] !== je
    ? ((Me = (0, Q.jsxs)(Q.Fragment, { children: [De, je] })),
      (t[116] = De),
      (t[117] = je),
      (t[118] = Me))
    : (Me = t[118]);
  let Ne;
  t[119] !== Ee || t[120] !== Me
    ? ((Ne = (0, Q.jsx)(D, {
        className: `select-none`,
        controlSizing: `content`,
        inset: !1,
        variant: `featured`,
        size: `compact`,
        label: Ee,
        control: Me,
      })),
      (t[119] = Ee),
      (t[120] = Me),
      (t[121] = Ne))
    : (Ne = t[121]);
  let Pe;
  t[122] !== m ||
  t[123] !== _e ||
  t[124] !== ge ||
  t[125] !== v ||
  t[126] !== l ||
  t[127] !== s ||
  t[128] !== be
    ? ((Pe =
        v && !ge && l
          ? (0, Q.jsx)(aa, {
              configured: _e,
              initialValue: m,
              removeControl: be,
              onClose: () => y(!1),
              onSave: (e) => {
                (h(e), _(!1), P(null), s?.(e.length > 0, !0), y(!1));
              },
            })
          : null),
      (t[122] = m),
      (t[123] = _e),
      (t[124] = ge),
      (t[125] = v),
      (t[126] = l),
      (t[127] = s),
      (t[128] = be),
      (t[129] = Pe))
    : (Pe = t[129]);
  let Fe;
  t[130] !== m.length ||
  t[131] !== O ||
  t[132] !== d ||
  t[133] !== ve ||
  t[134] !== K ||
  t[135] !== w ||
  t[136] !== N ||
  t[137] !== S
    ? ((Fe = ve
        ? (0, Q.jsxs)(`p`, {
            id: d,
            className: `py-2 text-sm text-secondary select-none`,
            role: `alert`,
            children: [
              !K &&
                !w &&
                !O &&
                m.length > 0 &&
                !S &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.invalidKeyFormat`,
                  defaultMessage: `Enter a Tailscale auth key starting with tskey-auth- and containing only letters, numbers, or hyphens`,
                  description: `Shown before saving when a Tailscale auth key has an invalid prefix, character, or length`,
                }),
              K &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.loadFailed`,
                  defaultMessage: `Couldn't refresh saved key status`,
                  description: `The latest VPN key attachment metadata could not be loaded`,
                }),
              !K &&
                w &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.refreshFailed`,
                  defaultMessage: `Couldn't confirm the saved key status after the change`,
                  description: `The VPN change finished but the automatic read of saved key metadata failed`,
                }),
              !K &&
                !w &&
                O &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.configRefreshFailed`,
                  defaultMessage: `VPN change saved, but the environment settings couldn't refresh`,
                  description: `The VPN change succeeded but the separate environment configuration refresh failed`,
                }),
              !K &&
                !w &&
                !O &&
                N === `not-saved` &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.notSaved`,
                  defaultMessage: `Key wasn't saved. Paste it again and retry`,
                  description: `No VPN key is attached after an attempted key save`,
                }),
              !K &&
                !w &&
                !O &&
                N === `invalid` &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.invalidKey`,
                  defaultMessage: `Couldn't save key. Check that it's a Tailscale auth key and try again`,
                  description: `The VPN key save request was rejected as invalid`,
                }),
              !K &&
                !w &&
                !O &&
                N === `changed` &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.changed`,
                  defaultMessage: `Saved key settings changed. Review them before saving again`,
                  description: `The saved VPN connection changed between opening and submitting the key field`,
                }),
              !K &&
                !w &&
                !O &&
                N === `uncertain` &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.keyUncertain`,
                  defaultMessage: `A key is configured, but we couldn't confirm whether the new key was saved. Re-enter a known key if needed`,
                  description: `A failed replacement may have updated the key, but saved metadata cannot identify which key is stored`,
                }),
              !K &&
                !w &&
                !O &&
                N === `remove-failed` &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.removeFailed`,
                  defaultMessage: `VPN is still attached to this draft. Try removing it again`,
                  description: `The VPN removal failed and a fresh read still shows an attached connection`,
                }),
              !K &&
                !w &&
                !O &&
                N === `mismatch` &&
                (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.statusMismatch`,
                  defaultMessage: `The refreshed key status didn't match the saved change`,
                  description: `The VPN save or removal succeeded but a fresh metadata read showed a different attachment`,
                }),
            ],
          })
        : null),
      (t[130] = m.length),
      (t[131] = O),
      (t[132] = d),
      (t[133] = ve),
      (t[134] = K),
      (t[135] = w),
      (t[136] = N),
      (t[137] = S),
      (t[138] = Fe))
    : (Fe = t[138]);
  let Ie;
  t[139] !== O ||
  t[140] !== K ||
  t[141] !== q ||
  t[142] !== A ||
  t[143] !== le ||
  t[144] !== w ||
  t[145] !== J ||
  t[146] !== ne
    ? ((Ie =
        K || w || O
          ? (0, Q.jsx)(`div`, {
              className: `flex justify-end gap-2`,
              children: (0, Q.jsx)(C, {
                color: `secondary`,
                size: `compact`,
                type: `button`,
                disabled: le || q,
                loading: A,
                onClick: () => {
                  (h(``),
                    j(!0),
                    Promise.all([J(), O ? ne() : Promise.resolve(null)])
                      .then((e) => {
                        let [t, n] = e;
                        (T(t.isError), k(O && n == null));
                      })
                      .finally(() => j(!1)));
                },
                children: (0, Q.jsx)(E, {
                  id: `restricted.environmentSetup.vpn.refresh`,
                  defaultMessage: `Refresh`,
                  description: `Reloads saved VPN key metadata and environment settings after an automatic refresh fails`,
                }),
              }),
            })
          : null),
      (t[139] = O),
      (t[140] = K),
      (t[141] = q),
      (t[142] = A),
      (t[143] = le),
      (t[144] = w),
      (t[145] = J),
      (t[146] = ne),
      (t[147] = Ie))
    : (Ie = t[147]);
  let Le;
  return (
    t[148] !== Ne || t[149] !== Pe || t[150] !== Fe || t[151] !== Ie
      ? ((Le = (0, Q.jsxs)(Ci, { title: he, children: [Ne, Pe, Fe, Ie] })),
        (t[148] = Ne),
        (t[149] = Pe),
        (t[150] = Fe),
        (t[151] = Ie),
        (t[152] = Le))
      : (Le = t[152]),
    Le
  );
}
function da(e) {
  let { provider: t, auth_methods: n } = e;
  return t === `tailscale` && n.includes(`auth_key`);
}
function fa() {
  let e = (0, pa.c)(1),
    t;
  return (
    e[0] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((t = (0, Q.jsxs)(`svg`, {
          width: `16`,
          height: `16`,
          viewBox: `0 0 16 16`,
          fill: `currentColor`,
          "aria-hidden": `true`,
          children: [
            (0, Q.jsx)(`circle`, {
              cx: `2.5`,
              cy: `2.5`,
              r: `1.5`,
              opacity: `0.2`,
            }),
            (0, Q.jsx)(`circle`, {
              cx: `8`,
              cy: `2.5`,
              r: `1.5`,
              opacity: `0.2`,
            }),
            (0, Q.jsx)(`circle`, {
              cx: `13.5`,
              cy: `2.5`,
              r: `1.5`,
              opacity: `0.2`,
            }),
            (0, Q.jsx)(`circle`, { cx: `2.5`, cy: `8`, r: `1.5` }),
            (0, Q.jsx)(`circle`, { cx: `8`, cy: `8`, r: `1.5` }),
            (0, Q.jsx)(`circle`, {
              cx: `13.5`,
              cy: `8`,
              r: `1.5`,
              opacity: `0.2`,
            }),
            (0, Q.jsx)(`circle`, {
              cx: `2.5`,
              cy: `13.5`,
              r: `1.5`,
              opacity: `0.2`,
            }),
            (0, Q.jsx)(`circle`, { cx: `8`, cy: `13.5`, r: `1.5` }),
            (0, Q.jsx)(`circle`, {
              cx: `13.5`,
              cy: `13.5`,
              r: `1.5`,
              opacity: `0.2`,
            }),
          ],
        })),
        (e[0] = t))
      : (t = e[0]),
    t
  );
}
var pa, ma, Q;
function ha() {
  return (ha = e(() => {
    ((pa = We()),
      B(),
      te(),
      Ye(),
      ye(),
      (ma = Y()),
      O(),
      k(),
      L(),
      Qe(),
      N(),
      pe(),
      f(),
      at(),
      Di(),
      la(),
      (Q = he()));
  }))();
}
function ga(e) {
  let t = (0, Sa.c)(95),
    {
      configuration: n,
      draft: i,
      scriptBaseline: a,
      isReadOnly: o,
      onDraftChange: s,
      onDraftSaved: c,
      vpnRef: l,
      onVpnPendingChange: u,
      panelState: d,
      secrets: f,
      config: p,
      serverNetworkPolicy: m,
      setSecrets: h,
      issues: _,
      environmentVariables: v,
      setEnvironmentVariables: y,
      revealConnections: b,
      section: S,
    } = e,
    T;
  t[0] === _
    ? (T = t[1])
    : ((T = _ === void 0 ? [] : _), (t[0] = _), (t[1] = T));
  let O = T,
    k = b !== void 0 && b,
    A = $e(w),
    j = z(),
    M = (p?.draft ?? p)?.tcp_network_access,
    N;
  t[2] === M?.ip_ranges
    ? (N = t[3])
    : ((N = M?.ip_ranges ?? []), (t[2] = M?.ip_ranges), (t[3] = N));
  let P;
  t[4] === M?.domains
    ? (P = t[5])
    : ((P = M?.domains ?? []), (t[4] = M?.domains), (t[5] = P));
  let F;
  t[6] !== N || t[7] !== P
    ? ((F = [...N, ...P]), (t[6] = N), (t[7] = P), (t[8] = F))
    : (F = t[8]);
  let I = F,
    L = $e(vt),
    R = (0, Ca.useId)(),
    B = (0, Ca.useId)(),
    V;
  t[9] === k
    ? (V = t[10])
    : ((V = { revealConnections: k, open: k }), (t[9] = k), (t[10] = V));
  let [H, W] = (0, Ca.useState)(V);
  H.revealConnections !== k && W({ revealConnections: k, open: H.open || k });
  let G;
  t[11] === O ? (G = t[12]) : ((G = O.filter(xa)), (t[11] = O), (t[12] = G));
  let K = G,
    q = H.open || k || K.length > 0,
    [J, te] = (0, Ca.useState)(null),
    ne;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((ne = (0, $.jsx)(E, {
        id: `restricted.environmentSetup.configuration.network.preset.common`,
        defaultMessage: `Package managers`,
        description: `Package manager cloud environment network preset`,
      })),
      (t[13] = ne))
    : (ne = t[13]);
  let re = ne;
  if (i.networkPreset === `all`) {
    let e;
    (t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(E, {
          id: `restricted.environmentSetup.configuration.network.preset.all`,
          defaultMessage: `All (unrestricted)`,
          description: `Unrestricted cloud environment network preset`,
        })),
        (t[14] = e))
      : (e = t[14]),
      (re = e));
  } else if (i.networkPreset === `none`) {
    let e;
    (t[15] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, $.jsx)(E, {
          id: `restricted.environmentSetup.configuration.network.preset.none`,
          defaultMessage: `Custom domains only`,
          description: `Cloud environment network preset that allows only individually configured domains`,
        })),
        (t[15] = e))
      : (e = t[15]),
      (re = e));
  }
  o && J != null && te(null);
  let ie;
  t[16] !== n || t[17] !== i || t[18] !== O || t[19] !== d || t[20] !== S
    ? ((ie =
        S == null || S === `repositories`
          ? (0, $.jsx)(`div`, {
              "data-environment-section": `repositories`,
              children: (0, $.jsx)(Bi, {
                configuration: n,
                draft: i,
                panelState: d,
                issues: O,
                showHeading: S == null,
              }),
            })
          : null),
      (t[16] = n),
      (t[17] = i),
      (t[18] = O),
      (t[19] = d),
      (t[20] = S),
      (t[21] = ie))
    : (ie = t[21]);
  let ae;
  t[22] !== p?.tcp_network_access ||
  t[23] !== n?.reviewedDraft?.tcp_network_access ||
  t[24] !== S ||
  t[25] !== I ||
  t[26] !== M
    ? ((ae =
        S === `tcpAccess` ||
        (S == null &&
          (M != null ||
            p?.tcp_network_access != null ||
            n?.reviewedDraft?.tcp_network_access != null))
          ? (0, $.jsx)(`section`, {
              className: `flex flex-col`,
              "data-environment-section": `tcpAccess`,
              children: (0, $.jsx)(bt.Content, {
                children: (0, $.jsx)(U, {
                  children: (0, $.jsx)(D, {
                    label: (0, $.jsx)(E, { ...Rr.tcpAccess }),
                    description: (0, $.jsxs)($.Fragment, {
                      children: [
                        (0, $.jsx)(`p`, {
                          children:
                            I.length > 0
                              ? I.join(`, `)
                              : (0, $.jsx)(E, {
                                  id: `environmentSetup.configuration.tcpAccess.empty`,
                                  defaultMessage: `No TCP destinations allowed`,
                                  description: `Read-only summary when a cloud environment has no TCP destination grants`,
                                }),
                        }),
                        I.length > 0
                          ? (0, $.jsx)(E, {
                              id: `environmentSetup.configuration.tcpAccess.apiOnly`,
                              defaultMessage: `These grants allow all TCP ports on the listed destinations. TCP access is configured through the API. Clear these grants before disconnecting the VPN`,
                              description: `Explains that TCP destination grants allow all ports and must be edited through the API and cleared before removing the environment VPN connection`,
                            })
                          : null,
                      ],
                    }),
                    control: null,
                  }),
                }),
              }),
            })
          : null),
      (t[22] = p?.tcp_network_access),
      (t[23] = n?.reviewedDraft?.tcp_network_access),
      (t[24] = S),
      (t[25] = I),
      (t[26] = M),
      (t[27] = ae))
    : (ae = t[27]);
  let oe;
  t[28] !== i || t[29] !== o || t[30] !== s || t[31] !== a || t[32] !== S
    ? ((oe =
        S == null || S === `scripts`
          ? (0, $.jsx)(`div`, {
              "data-environment-section": `scripts`,
              children: (0, $.jsx)(Zi, {
                baseline: a,
                draft: i,
                isReadOnly: o,
                onDraftChange: s,
              }),
            })
          : null),
      (t[28] = i),
      (t[29] = o),
      (t[30] = s),
      (t[31] = a),
      (t[32] = S),
      (t[33] = oe))
    : (oe = t[33]);
  let ce;
  t[34] !== p ||
  t[35] !== n ||
  t[36] !== i.networkDomains ||
  t[37] !== i.networkEnabled ||
  t[38] !== i.networkHttpsMethods ||
  t[39] !== i.networkPreset ||
  t[40] !== j ||
  t[41] !== o ||
  t[42] !== O ||
  t[43] !== re ||
  t[44] !== s ||
  t[45] !== B ||
  t[46] !== f ||
  t[47] !== S ||
  t[48] !== m
    ? ((ce =
        S == null || S === `network` || S === `secrets`
          ? (0, $.jsx)(bt, {
              children: (0, $.jsxs)(`div`, {
                className: `flex flex-col gap-6`,
                children: [
                  S == null || S === `network`
                    ? (0, $.jsxs)(`section`, {
                        className: `flex flex-col`,
                        "data-environment-section": `network`,
                        children: [
                          (0, $.jsx)(bt.Header, {
                            className: `select-none`,
                            size: `base`,
                            spacing: `compact`,
                            title: (0, $.jsx)(E, {
                              id: `restricted.environmentSetup.configuration.network.title`,
                              defaultMessage: `Internet access`,
                              description: `Heading for internet access controls in a mocked cloud environment settings panel`,
                            }),
                          }),
                          (0, $.jsxs)(bt.Content, {
                            children: [
                              n == null
                                ? null
                                : (0, $.jsx)(yi, { configuration: n }),
                              (0, $.jsxs)(U, {
                                children: [
                                  (0, $.jsx)(D, {
                                    className: `select-none`,
                                    controlSizing: `content`,
                                    variant: `featured`,
                                    size: `compact`,
                                    control: (0, $.jsx)(je, {
                                      ariaLabel: j.formatMessage({
                                        id: `restricted.environmentSetup.configuration.network.toggle`,
                                        defaultMessage: `Allow Codex to access internet`,
                                        description: `Accessible label for enabling internet access in a mocked cloud environment settings panel`,
                                      }),
                                      checked: i.networkEnabled === !0,
                                      disabled: o,
                                      onChange: (e) => {
                                        s({
                                          networkEnabled: e,
                                          networkPreset:
                                            i.networkPreset ??
                                            `package_managers`,
                                        });
                                      },
                                    }),
                                    label: (0, $.jsx)(E, {
                                      id: `restricted.environmentSetup.configuration.network.label`,
                                      defaultMessage: `Allow Codex to access internet`,
                                      description: `Label for the internet access toggle in a mocked cloud environment settings panel`,
                                    }),
                                  }),
                                  i.networkEnabled === !0
                                    ? (0, $.jsx)(D, {
                                        className: `select-none`,
                                        controlSizing: `content`,
                                        variant: `featured`,
                                        size: `compact`,
                                        control: (0, $.jsxs)(Ie, {
                                          contentWidth: `menu`,
                                          triggerButton: (0, $.jsxs)(C, {
                                            "aria-label": j.formatMessage({
                                              id: `restricted.environmentSetup.configuration.network.preset.trigger`,
                                              defaultMessage: `Allow domains`,
                                              description: `Accessible label for selecting the cloud environment internet access preset`,
                                            }),
                                            color: `outline`,
                                            disabled: o,
                                            size: `settingsAction`,
                                            children: [re, (0, $.jsx)(He, {})],
                                          }),
                                          children: [
                                            (0, $.jsx)(se.Item, {
                                              disabled: o,
                                              onSelect: () =>
                                                s({ networkPreset: `all` }),
                                              children: (0, $.jsx)(E, {
                                                id: `restricted.environmentSetup.configuration.network.preset.all`,
                                                defaultMessage: `All (unrestricted)`,
                                                description: `Unrestricted cloud environment network preset`,
                                              }),
                                            }),
                                            (0, $.jsx)(se.Item, {
                                              disabled: o,
                                              onSelect: () =>
                                                s({
                                                  networkPreset: `package_managers`,
                                                }),
                                              children: (0, $.jsx)(E, {
                                                id: `restricted.environmentSetup.configuration.network.preset.common`,
                                                defaultMessage: `Package managers`,
                                                description: `Package manager cloud environment network preset`,
                                              }),
                                            }),
                                            (0, $.jsx)(se.Item, {
                                              disabled: o,
                                              onSelect: () =>
                                                s({ networkPreset: `none` }),
                                              children: (0, $.jsx)(E, {
                                                id: `restricted.environmentSetup.configuration.network.preset.none`,
                                                defaultMessage: `Custom domains only`,
                                                description: `Cloud environment network preset that allows only individually configured domains`,
                                              }),
                                            }),
                                          ],
                                        }),
                                        label: (0, $.jsxs)(`span`, {
                                          className: `flex items-center gap-1`,
                                          children: [
                                            (0, $.jsx)(E, {
                                              id: `restricted.environmentSetup.configuration.network.allowlist`,
                                              defaultMessage: `Allow domains`,
                                              description: `Label for choosing the allowed domain preset for cloud environment internet access`,
                                            }),
                                            (0, $.jsx)(ee, {
                                              cloneCustomTrigger: !0,
                                              tooltipContent: (0, $.jsx)(E, {
                                                id: `environmentSetup.configuration.network.presets.tooltip`,
                                                defaultMessage: `View domain presets`,
                                                description: `Tooltip for the link to documentation listing the domains allowed by each network preset`,
                                              }),
                                              children: (0, $.jsx)(C, {
                                                "aria-label": j.formatMessage({
                                                  id: `environmentSetup.configuration.network.presets.about`,
                                                  defaultMessage: `About allowed domain presets`,
                                                  description: `Accessible label for the information button that opens documentation about allowed domain presets`,
                                                }),
                                                color: `ghostSecondary`,
                                                size: `inline`,
                                                type: `button`,
                                                onClick: ba,
                                                children: (0, $.jsx)(x, {
                                                  asset: nt,
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      })
                                    : null,
                                  i.networkEnabled === !0 &&
                                  i.networkPreset !== `all`
                                    ? (0, $.jsx)(Pn, {
                                        disabled: o,
                                        domains: i.networkDomains ?? [],
                                        issues: O.filter(ya),
                                        onChange: (e) =>
                                          s({ networkDomains: e }),
                                      })
                                    : null,
                                  m == null
                                    ? (0, $.jsx)(D, {
                                        className: `select-none`,
                                        controlSizing: `content`,
                                        variant: `featured`,
                                        size: `compact`,
                                        control: (0, $.jsxs)(Ie, {
                                          contentWidth: `menu`,
                                          triggerButton: (0, $.jsxs)(C, {
                                            "aria-label": j.formatMessage({
                                              id: `restricted.environmentSetup.configuration.network.methods.trigger`,
                                              defaultMessage: `Allowed HTTPS methods`,
                                              description: `Accessible label for choosing simulated cloud environment HTTPS methods`,
                                            }),
                                            color: `outline`,
                                            disabled:
                                              o || i.networkEnabled !== !0,
                                            size: `settingsAction`,
                                            children: [
                                              i.networkHttpsMethods == null ||
                                              i.networkHttpsMethods === `all`
                                                ? (0, $.jsx)(E, {
                                                    id: `restricted.environmentSetup.configuration.network.methods.all`,
                                                    defaultMessage: `All`,
                                                    description: `Option allowing all HTTPS methods in a simulated cloud environment`,
                                                  })
                                                : i.networkHttpsMethods,
                                              (0, $.jsx)(He, {}),
                                            ],
                                          }),
                                          children: [
                                            (0, $.jsx)(se.Item, {
                                              disabled: o,
                                              onSelect: () =>
                                                s({
                                                  networkHttpsMethods: `all`,
                                                }),
                                              children: (0, $.jsx)(E, {
                                                id: `restricted.environmentSetup.configuration.network.methods.all`,
                                                defaultMessage: `All`,
                                                description: `Option allowing all HTTPS methods in a simulated cloud environment`,
                                              }),
                                            }),
                                            (0, $.jsx)(se.Item, {
                                              disabled: o,
                                              onSelect: () =>
                                                s({
                                                  networkHttpsMethods: `GET`,
                                                }),
                                              children: (0, $.jsx)(E, {
                                                id: `environmentSetup.network.methods.get`,
                                                defaultMessage: `GET`,
                                                description: `The HTTP GET method name; preserve the protocol name`,
                                              }),
                                            }),
                                            (0, $.jsx)(se.Item, {
                                              disabled: o,
                                              onSelect: () =>
                                                s({
                                                  networkHttpsMethods: `GET, POST`,
                                                }),
                                              children: (0, $.jsx)(E, {
                                                id: `environmentSetup.network.methods.getPost`,
                                                defaultMessage: `GET, POST`,
                                                description: `The HTTP GET and POST method names; preserve the protocol names`,
                                              }),
                                            }),
                                          ],
                                        }),
                                        label: (0, $.jsx)(E, {
                                          id: `restricted.environmentSetup.configuration.network.methods`,
                                          defaultMessage: `Allowed HTTPS methods`,
                                          description: `Label for allowed HTTPS methods in a mocked cloud environment settings panel`,
                                        }),
                                      })
                                    : null,
                                ],
                              }),
                            ],
                          }),
                        ],
                      })
                    : null,
                  S == null || S === `secrets`
                    ? (0, $.jsxs)(`section`, {
                        className: `flex flex-col`,
                        "data-environment-section": `secrets`,
                        children: [
                          (0, $.jsx)(bt.Header, {
                            className: `select-none`,
                            actions: (0, $.jsx)(C, {
                              "aria-describedby": S == null ? B : void 0,
                              "aria-label": j.formatMessage({
                                id: `environmentSetup.secrets.manageLabel`,
                                defaultMessage: `Manage secrets`,
                                description: `Accessible label for opening the editor to add, edit, import, or remove network secrets`,
                              }),
                              color: `secondary`,
                              disabled: o,
                              size: `settingsAction`,
                              onClick: () => te({ config: p, secrets: f }),
                              children: (0, $.jsx)(E, {
                                id: `environmentSetup.secrets.manage`,
                                defaultMessage: `Manage`,
                                description: `Button to open the editor for adding, editing, importing, and removing network secrets`,
                              }),
                            }),
                            size: `base`,
                            spacing: `compact`,
                            subtitlePlacement: `below-header`,
                            subtitle:
                              S == null
                                ? (0, $.jsx)(`span`, {
                                    id: B,
                                    children: (0, $.jsx)(E, {
                                      id: `environmentSetup.networkSecrets.domainAccess`,
                                      defaultMessage: `Saving a network secret also allows access to its domains`,
                                      description: `Explanation beside Add in environment network settings that saving a network secret grants Internet access to its destination domains`,
                                    }),
                                  })
                                : null,
                            title:
                              S == null
                                ? (0, $.jsxs)(`div`, {
                                    className: `flex items-center gap-1`,
                                    children: [
                                      (0, $.jsx)(E, {
                                        id: `environmentSetup.networkSecrets.title`,
                                        defaultMessage: `Network secrets`,
                                        description: `Heading for the network secrets subsection within environment network settings`,
                                      }),
                                      (0, $.jsx)(ee, {
                                        cloneCustomTrigger: !0,
                                        tooltipContent: (0, $.jsx)(E, {
                                          id: `restricted.environmentSetup.sidePanel.secrets.tooltip`,
                                          defaultMessage: `Secrets stay outside the environment. Code receives a placeholder that is replaced only for requests to allowed HTTPS domains.`,
                                          description: `Tooltip explaining how proxy secrets are protected and delivered`,
                                        }),
                                        children: (0, $.jsx)(C, {
                                          "aria-label": j.formatMessage({
                                            id: `restricted.environmentSetup.sidePanel.secrets.tooltip.label`,
                                            defaultMessage: `About network secrets`,
                                            description: `Accessible label for the network secrets information tooltip`,
                                          }),
                                          color: `ghostSecondary`,
                                          size: `inline`,
                                          type: `button`,
                                          children: (0, $.jsx)(x, {
                                            asset: nt,
                                          }),
                                        }),
                                      }),
                                    ],
                                  })
                                : null,
                          }),
                          (0, $.jsx)(bt.Content, {
                            children: (0, $.jsx)(U, {
                              children:
                                f.length === 0
                                  ? (0, $.jsx)(D, {
                                      className: `select-none`,
                                      controlSizing: `content`,
                                      variant: `featured`,
                                      size: `compact`,
                                      control: null,
                                      icon: (0, $.jsx)(ge, {
                                        className: `text-secondary`,
                                      }),
                                      label: (0, $.jsx)(E, {
                                        id: `restricted.environmentSetup.configuration.secret.empty`,
                                        defaultMessage: `No proxy secrets added`,
                                        description: `Description shown when a cloud environment has no proxy secret declarations`,
                                      }),
                                    })
                                  : f.map((e) => {
                                      let t = O.filter((t) => {
                                          let { field: n } = t;
                                          return n?.startsWith(
                                            `secret-${e.id}-`,
                                          );
                                        }),
                                        n =
                                          e.isMissing === !0 &&
                                          e.source !== `user_provided` &&
                                          e.serverId == null &&
                                          e.value.length === 0,
                                        r = (0, $.jsx)(`span`, {
                                          "aria-hidden": `true`,
                                          children: (0, $.jsx)(E, {
                                            id: `environmentSetup.secret.mask`,
                                            defaultMessage: `••••••••`,
                                            description: `Eight bullet characters masking a saved or staged secret; preserve these masking characters`,
                                          }),
                                        });
                                      return (
                                        n
                                          ? (r = (0, $.jsx)(E, {
                                              id: `restricted.environmentSetup.configuration.secret.missing`,
                                              defaultMessage: `Missing`,
                                              description: `Status for a cloud environment secret requirement with no saved or staged value`,
                                            }))
                                          : e.source === `user_provided`
                                            ? (r = (0, $.jsx)(E, {
                                                id: `restricted.environmentSetup.configuration.secret.source.userProvided`,
                                                defaultMessage: `User-provided`,
                                                description: `A cloud environment secret supplied by the executing user`,
                                              }))
                                            : e.value.length === 0 &&
                                              e.serverId == null &&
                                              !(
                                                o && e.source === `environment`
                                              ) &&
                                              (r = (0, $.jsx)(E, {
                                                id: `restricted.environmentSetup.configuration.secret.noValue`,
                                                defaultMessage: `No value`,
                                                description: `Status for an environment secret with no value stored in the current mock editor`,
                                              })),
                                        (0, $.jsx)(
                                          D,
                                          {
                                            className: `select-none`,
                                            controlSizing: `content`,
                                            variant: `featured`,
                                            size: `compact`,
                                            control: (e) =>
                                              (0, $.jsxs)($.Fragment, {
                                                children: [
                                                  (0, $.jsx)(`span`, {
                                                    className: g(
                                                      `text-base select-none`,
                                                      n
                                                        ? `text-danger`
                                                        : `text-secondary`,
                                                    ),
                                                    children: r,
                                                  }),
                                                  (0, $.jsx)(C, {
                                                    "aria-describedby":
                                                      e[`aria-describedby`],
                                                    "data-environment-invalid":
                                                      t.length > 0,
                                                    "aria-label":
                                                      j.formatMessage({
                                                        id: `restricted.environmentSetup.configuration.secret.edit`,
                                                        defaultMessage: `Edit secret`,
                                                        description: `Accessible label for editing a simulated cloud environment secret declaration`,
                                                      }),
                                                    color: `ghost`,
                                                    size: `icon`,
                                                    disabled: o,
                                                    onClick: () =>
                                                      te({
                                                        config: p,
                                                        secrets: f,
                                                      }),
                                                    children: (0, $.jsx)(
                                                      xe,
                                                      {},
                                                    ),
                                                  }),
                                                ],
                                              }),
                                            icon: (0, $.jsx)(ge, {}),
                                            label: (0, $.jsx)(`span`, {
                                              className: `block truncate`,
                                              children:
                                                e.injectionTarget?.name ??
                                                e.name,
                                            }),
                                            description:
                                              t.length === 0
                                                ? void 0
                                                : (0, $.jsx)(`div`, {
                                                    className: `flex flex-col gap-1`,
                                                    children: t.map(va),
                                                  }),
                                          },
                                          e.id,
                                        )
                                      );
                                    }),
                            }),
                          }),
                        ],
                      })
                    : null,
                ],
              }),
            })
          : null),
      (t[34] = p),
      (t[35] = n),
      (t[36] = i.networkDomains),
      (t[37] = i.networkEnabled),
      (t[38] = i.networkHttpsMethods),
      (t[39] = i.networkPreset),
      (t[40] = j),
      (t[41] = o),
      (t[42] = O),
      (t[43] = re),
      (t[44] = s),
      (t[45] = B),
      (t[46] = f),
      (t[47] = S),
      (t[48] = m),
      (t[49] = ce))
    : (ce = t[49]);
  let Y;
  t[50] !== p ||
  t[51] !== n ||
  t[52] !== v ||
  t[53] !== o ||
  t[54] !== O ||
  t[55] !== f ||
  t[56] !== S ||
  t[57] !== y
    ? ((Y =
        y == null || (S != null && S !== `variables`)
          ? null
          : (0, $.jsx)(ai, {
              configuration: n,
              config: p,
              variables: v ?? [],
              issues: O,
              unavailableNames: f.flatMap(_a),
              isReadOnly: o,
              onChange: y,
              showHeading: S == null,
            })),
      (t[50] = p),
      (t[51] = n),
      (t[52] = v),
      (t[53] = o),
      (t[54] = O),
      (t[55] = f),
      (t[56] = S),
      (t[57] = y),
      (t[58] = Y))
    : (Y = t[58]);
  let le;
  t[59] !== A ||
  t[60] !== p?.is_owner ||
  t[61] !== i.access ||
  t[62] !== o ||
  t[63] !== s ||
  t[64] !== S
    ? ((le =
        S == null || S === `privacy`
          ? (0, $.jsxs)(`section`, {
              className: `flex flex-col`,
              "data-environment-section": `privacy`,
              children: [
                (0, $.jsx)(bt.Header, {
                  className: `select-none`,
                  size: `base`,
                  spacing: `compact`,
                  title: (0, $.jsx)(E, {
                    id: `restricted.environmentSetup.configuration.privacy.title`,
                    defaultMessage: `Privacy`,
                    description: `Heading for privacy controls in a mocked cloud environment settings panel`,
                  }),
                }),
                (0, $.jsx)(bt.Content, {
                  children: (0, $.jsx)(U, {
                    children: (0, $.jsx)(D, {
                      className: `select-none`,
                      controlSizing: `content`,
                      variant: `featured`,
                      size: `compact`,
                      control: (0, $.jsxs)(Ie, {
                        contentWidth: `menu`,
                        triggerButton: (0, $.jsxs)(C, {
                          color: `outline`,
                          disabled: o,
                          size: `settingsAction`,
                          children: [
                            (0, $.jsx)(De, {}),
                            i.access === `organization`
                              ? (0, $.jsx)(an, {})
                              : (0, $.jsx)(E, {
                                  id: `restricted.environmentSetup.configuration.privacy.private`,
                                  defaultMessage: `Only me`,
                                  description: `Privacy option limiting a simulated cloud environment to its creator`,
                                }),
                            (0, $.jsx)(He, {}),
                          ],
                        }),
                        children: [
                          (0, $.jsx)(se.Item, {
                            disabled: o || p?.is_owner === !1,
                            onSelect: () => s({ access: `private` }),
                            children: (0, $.jsx)(E, {
                              id: `restricted.environmentSetup.configuration.privacy.private`,
                              defaultMessage: `Only me`,
                              description: `Privacy option limiting a simulated cloud environment to its creator`,
                            }),
                          }),
                          A &&
                            (0, $.jsx)(se.Item, {
                              disabled: o,
                              onSelect: () => s({ access: `organization` }),
                              children: (0, $.jsx)(an, {}),
                            }),
                        ],
                      }),
                      label: (0, $.jsx)(E, {
                        id: `restricted.environmentSetup.configuration.privacy.label`,
                        defaultMessage: `Who can use`,
                        description: `Label for choosing who can use a simulated cloud environment`,
                      }),
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[59] = A),
      (t[60] = p?.is_owner),
      (t[61] = i.access),
      (t[62] = o),
      (t[63] = s),
      (t[64] = S),
      (t[65] = le))
    : (le = t[65]);
  let ue;
  t[66] !== R ||
  t[67] !== n ||
  t[68] !== K ||
  t[69] !== i.outboundIdentityRequirements ||
  t[70] !== o ||
  t[71] !== s ||
  t[72] !== c ||
  t[73] !== u ||
  t[74] !== L ||
  t[75] !== k ||
  t[76] !== S ||
  t[77] !== q ||
  t[78] !== l
    ? ((ue =
        (S == null || S === `connections`) &&
        (L ||
          (S == null && n != null && r?.environmentConfigs?.requestVpn != null))
          ? (0, $.jsxs)(`div`, {
              className: `flex flex-col gap-2`,
              "data-environment-section": `connections`,
              children: [
                S == null
                  ? (0, $.jsxs)(C, {
                      className: `gap-2 self-start text-base`,
                      "aria-controls": R,
                      "aria-expanded": q,
                      color: `ghostMuted`,
                      size: `inline`,
                      onClick: () => W({ revealConnections: k, open: !q }),
                      children: [
                        (0, $.jsx)(E, {
                          id: `restricted.environmentSetup.oic.advanced`,
                          defaultMessage: `Advanced`,
                          description: `Disclosure for advanced environment configuration`,
                        }),
                        (0, $.jsx)(Se, { className: g(!q && `-rotate-90`) }),
                      ],
                    })
                  : null,
                (0, $.jsx)(`div`, {
                  id: R,
                  hidden: !q,
                  children: (0, $.jsx)(U, {
                    dividers: !1,
                    children: (0, $.jsxs)(`div`, {
                      className: `flex flex-col gap-2.5 px-4 py-3`,
                      children: [
                        L && q
                          ? (0, $.jsx)(
                              Pi,
                              {
                                configuration: n,
                                requirements: i.outboundIdentityRequirements,
                                issues: K,
                                isReadOnly: o,
                                showHeading: S == null,
                                onChange: (e) =>
                                  s({ outboundIdentityRequirements: e }),
                              },
                              n == null
                                ? `local-environment`
                                : `oic:${n.accountId}:${n.userId}:${n.configId}`,
                            )
                          : null,
                        S == null && n != null
                          ? (0, $.jsx)(
                              ua,
                              {
                                ref: l,
                                configuration: n,
                                isReadOnly: o,
                                isVisible: q,
                                onDraftSaved: c,
                                onPendingChange: u,
                              },
                              `vpn:${n.accountId}:${n.userId}:${n.configId}:${n.draftId ?? ``}`,
                            )
                          : null,
                      ],
                    }),
                  }),
                }),
              ],
            })
          : null),
      (t[66] = R),
      (t[67] = n),
      (t[68] = K),
      (t[69] = i.outboundIdentityRequirements),
      (t[70] = o),
      (t[71] = s),
      (t[72] = c),
      (t[73] = u),
      (t[74] = L),
      (t[75] = k),
      (t[76] = S),
      (t[77] = q),
      (t[78] = l),
      (t[79] = ue))
    : (ue = t[79]);
  let de;
  t[80] !== p || t[81] !== n || t[82] !== J || t[83] !== o || t[84] !== h
    ? ((de =
        J == null || o
          ? null
          : (0, $.jsx)(jr, {
              configuration: n,
              initialSecrets: J.secrets,
              hasConflict: Br(p, J.config),
              requireValues: !1,
              onClose: () => te(null),
              onLocalSave: h,
            })),
      (t[80] = p),
      (t[81] = n),
      (t[82] = J),
      (t[83] = o),
      (t[84] = h),
      (t[85] = de))
    : (de = t[85]);
  let fe;
  return (
    t[86] !== ie ||
    t[87] !== ae ||
    t[88] !== oe ||
    t[89] !== ce ||
    t[90] !== Y ||
    t[91] !== le ||
    t[92] !== ue ||
    t[93] !== de
      ? ((fe = (0, $.jsxs)($.Fragment, {
          children: [ie, ae, oe, ce, Y, le, ue, de],
        })),
        (t[86] = ie),
        (t[87] = ae),
        (t[88] = oe),
        (t[89] = ce),
        (t[90] = Y),
        (t[91] = le),
        (t[92] = ue),
        (t[93] = de),
        (t[94] = fe))
      : (fe = t[94]),
    fe
  );
}
function _a(e) {
  let t = e.injectionTarget;
  return t?.type === `environment_variable` ? [t.name] : [];
}
function va(e) {
  return (0, $.jsx)(gn, { issue: e }, e.field);
}
function ya(e) {
  let { field: t } = e;
  return t?.startsWith(`network-`);
}
function ba(e) {
  Kt({
    event: e,
    href: `https://learn.chatgpt.com/docs/developers/environments/cloud-environments#connect-to-services`,
    initiator: `external_link`,
  });
}
function xa(e) {
  let { field: t } = e;
  return t?.startsWith(`connection-`);
}
var Sa, Ca, $;
function wa() {
  return (wa = e(() => {
    ((Sa = We()),
      o(),
      G(),
      _e(),
      (Ca = Y()),
      O(),
      a(),
      k(),
      Re(),
      At(),
      L(),
      Qe(),
      ve(),
      N(),
      pe(),
      wt(),
      f(),
      u(),
      zn(),
      Lr(),
      zr(),
      di(),
      Si(),
      ft(),
      zi(),
      Ui(),
      rn(),
      En(),
      ia(),
      ha(),
      ($ = he()));
  }))();
}
export {
  Ur as a,
  zr as c,
  Pn as d,
  zn as f,
  En as h,
  ia as i,
  Cr as l,
  _n as m,
  wa as n,
  qr as o,
  gn as p,
  Zi as r,
  Rr as s,
  ga as t,
  Dr as u,
};
//# sourceMappingURL=configuration-fields-8b76fec93b14.js.map
