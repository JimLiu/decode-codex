import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $G as t,
  $Rt as n,
  $ct as r,
  AOt as i,
  Am as a,
  BH as o,
  BS as s,
  CU as c,
  Cat as l,
  DCt as u,
  Din as d,
  Dit as ee,
  EU as f,
  Eit as p,
  FU as m,
  GJt as h,
  GS as g,
  HH as te,
  HMt as _,
  Hcn as v,
  Hst as ne,
  JGt as y,
  KJt as b,
  KNt as x,
  KS as S,
  ME as C,
  MH as w,
  MKt as T,
  Nin as E,
  OCt as D,
  Oin as O,
  PE as k,
  QG as re,
  QT as A,
  Qct as ie,
  Rin as j,
  Rtn as M,
  SG as N,
  Sat as P,
  UMt as F,
  UPt as I,
  US as L,
  UTt as R,
  Ucn as z,
  Uq as B,
  Ust as ae,
  VS as V,
  WMt as H,
  WS as U,
  XT as oe,
  XTt as se,
  Y5t as ce,
  YH as W,
  YPt as G,
  YS as K,
  ZH as le,
  ZRt as q,
  ZS as ue,
  ZTt as de,
  _7t as fe,
  aqt as pe,
  cC as me,
  cH as he,
  cdn as ge,
  cfn as J,
  dTt as _e,
  eC as ve,
  eW as Y,
  eln as X,
  f7t as ye,
  gC as be,
  i7t as xe,
  jm as Se,
  kOt as Ce,
  lH as we,
  lS as Te,
  ldn as Ee,
  m7t as De,
  mC as Oe,
  mU as ke,
  nK as Ae,
  nUt as je,
  oC as Me,
  pC as Ne,
  pU as Pe,
  rqt as Fe,
  sH as Ie,
  sfn as Le,
  tC as Re,
  tK as ze,
  u5t as Be,
  uS as Ve,
  vYt as He,
  wU as Ue,
  xG as We,
  y7t as Ge,
  yTt as Ke,
  zq as qe,
  ztn as Je,
} from "./app-shared-122c56612a72.js";
import {
  $Ft as Ye,
  Arn as Xe,
  Azt as Ze,
  Byn as Qe,
  CZ as $e,
  DZ as et,
  EZ as tt,
  Fnn as nt,
  J3 as rt,
  Jln as it,
  Lnn as at,
  Mqt as ot,
  OLt as st,
  OZ as ct,
  Srn as lt,
  TZ as ut,
  V3 as dt,
  Vyn as ft,
  Yln as pt,
  cbn as mt,
  eyn as ht,
  fZ as gt,
  gMn as _t,
  hMn as vt,
  iO as yt,
  jqt as bt,
  jrn as xt,
  jzt as St,
  kLt as Ct,
  lbn as wt,
  mZ as Tt,
  pZ as Et,
  qln as Dt,
  rIt as Ot,
  rO as kt,
  tyn as At,
  ubn as jt,
  wZ as Mt,
  yrn as Nt,
} from "./app-initial-69cd8dbddec5.js";
import { Rp as Pt, zp as Ft } from "./app-primary-1a9a7a89414a.js";
import { n as It, t as Lt } from "./useForm-d80c6fb11719.js";
import {
  a as Rt,
  i as zt,
  n as Bt,
  r as Vt,
  s as Ht,
  t as Ut,
} from "./hosted-plugin-creation-actions-49881e8cf4b3.js";
import { n as Wt, r as Gt } from "./skills-page-grid-df9fa3ff862f.js";
import { n as Kt, t as qt } from "./card-tile-51d14c645725.js";
import { T as Jt, w as Yt } from "./plugin-origin-badge-d20a5758e732.js";
import {
  i as Xt,
  n as Zt,
  r as Qt,
  t as $t,
} from "./installed-card-actions-b75ce17c4c6f.js";
import { n as en, t as tn } from "./profile-lock-e43af253379a.js";
import { f as nn, p as rn } from "./team-plugins-3a7675395626.js";
import { n as an, t as on } from "./plugin-card-status-action-cdfdab3f4a8a.js";
import { n as sn, t as cn } from "./plugin-disabled-reason-5d537fdb666d.js";
import { n as ln, r as un } from "./plugin-detail-actions-e9217074b19f.js";
import { r as dn, t as fn } from "./messages-f72e9fa3ca82.js";
function pn(e) {
  let t = e.source.trim();
  if (t.length === 0) return null;
  let n = e.refName.trim(),
    r = e.sparsePaths
      .split(/[\n,]+/)
      .map((e) => e.trim())
      .filter((e) => e.length > 0);
  return {
    source: t,
    refName: n.length > 0 ? n : null,
    sparsePaths: r.length > 0 ? r : null,
  };
}
async function mn({
  forceReloadPlugins: e,
  onReloadError: t,
  params: n,
  sendAddMarketplace: r,
}) {
  let i = await r(n);
  try {
    await e();
  } catch (e) {
    return (
      t(e),
      { kind: `reload-failed`, marketplaceName: i.marketplaceName }
    );
  }
  return {
    alreadyAdded: i.alreadyAdded,
    kind: `added`,
    marketplaceName: i.marketplaceName,
  };
}
function hn(e) {
  let t = (0, bn.c)(12),
    { onAddMarketplace: n, onOpenChange: r, open: i } = e,
    a = j(),
    [o, s] = (0, xn.useState)(null),
    c;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = { source: ``, refName: ``, sparsePaths: `` }), (t[0] = c))
    : (c = t[0]);
  let l;
  t[1] === a
    ? (l = t[2])
    : ((l = {
        onSubmit: (e) => {
          let { value: t } = e;
          if (!(t.source.trim().length > 0))
            return {
              fields: {
                source: a.formatMessage({
                  id: `skills.appsPage.addMarketplace.sourceRequired`,
                  defaultMessage: `Enter a marketplace source`,
                  description: `Validation message shown when adding a marketplace without a source`,
                }),
              },
            };
        },
      }),
      (t[1] = a),
      (t[2] = l));
  let u = It({
      defaultValues: c,
      validators: l,
      onSubmit: async (e) => {
        let { value: t } = e,
          i = pn(t);
        if (i != null) {
          s(null);
          try {
            (await n(i), u.reset(), r(!1));
          } catch (e) {
            let t = e;
            s(
              t instanceof Error
                ? t.message
                : a.formatMessage({
                    id: `skills.appsPage.addMarketplace.failed`,
                    defaultMessage: `Failed to add marketplace`,
                    description: `Fallback error shown when adding a plugin marketplace fails`,
                  }),
            );
          }
        }
      },
    }),
    d;
  t[3] !== u || t[4] !== a || t[5] !== r || t[6] !== i || t[7] !== o
    ? ((d = (e) => {
        let { source: t, isSubmitting: n, submissionAttempts: c } = e,
          l = (e) => {
            n || (e || (u.reset(), s(null)), r(e));
          };
        return (0, Z.jsx)(ue, {
          open: i,
          contentProps: { "aria-describedby": void 0 },
          onOpenChange: l,
          shouldIgnoreClickOutside: n,
          showDialogClose: !n,
          size: `wide`,
          children: (0, Z.jsxs)(L, {
            as: `form`,
            onSubmit: (e) => {
              (e.preventDefault(), u.handleSubmit());
            },
            children: [
              (0, Z.jsx)(ve, {
                className: `sr-only`,
                children: (0, Z.jsx)(E, {
                  id: `skills.appsPage.addMarketplace.title`,
                  defaultMessage: `Add plugin marketplace`,
                  description: `Dialog title for adding a plugin marketplace`,
                }),
              }),
              (0, Z.jsx)(S, {
                children: (0, Z.jsx)(g, {
                  title: (0, Z.jsx)(E, {
                    id: `skills.appsPage.addMarketplace.header`,
                    defaultMessage: `Add plugin marketplace`,
                    description: `Header for adding a plugin marketplace`,
                  }),
                  subtitle: (0, Z.jsx)(E, {
                    id: `skills.appsPage.addMarketplace.subtitle`,
                    defaultMessage: `Add from a GitHub repo, Git URL, or local folder. <link>Learn more</link>`,
                    description: `Short description in the add marketplace dialog`,
                    values: { link: _n },
                  }),
                }),
              }),
              (0, Z.jsxs)(S, {
                className: `gap-3`,
                children: [
                  (0, Z.jsx)(u.Field, {
                    name: `source`,
                    children: (e) => {
                      let t =
                        c > 0 || e.state.meta.isBlurred
                          ? (e.state.meta.errors.find(gn) ?? null)
                          : null;
                      return (0, Z.jsxs)(`label`, {
                        className: Sn,
                        htmlFor: `plugin-marketplace-source`,
                        children: [
                          (0, Z.jsx)(E, {
                            id: `skills.appsPage.addMarketplace.sourceLabel`,
                            defaultMessage: `Source`,
                            description: `Label for the marketplace source field`,
                          }),
                          (0, Z.jsx)(Dt, {
                            id: `plugin-marketplace-source`,
                            "aria-describedby":
                              t == null
                                ? void 0
                                : `plugin-marketplace-source-error`,
                            "aria-invalid": t != null,
                            autoFocus: !0,
                            disabled: n,
                            onBlur: e.handleBlur,
                            onChange: (t) => {
                              e.handleChange(t.target.value);
                            },
                            placeholder: a.formatMessage({
                              id: `skills.appsPage.addMarketplace.sourcePlaceholder`,
                              defaultMessage: `openai/plugins or git@github.com:org/repo.git`,
                              description: `Placeholder for the marketplace source field`,
                            }),
                            type: `text`,
                            value: e.state.value,
                          }),
                          t == null
                            ? null
                            : (0, Z.jsx)(`span`, {
                                id: `plugin-marketplace-source-error`,
                                className: `text-danger`,
                                children: t,
                              }),
                        ],
                      });
                    },
                  }),
                  (0, Z.jsx)(u.Field, {
                    name: `refName`,
                    children: (e) =>
                      (0, Z.jsxs)(`label`, {
                        className: Sn,
                        htmlFor: `plugin-marketplace-ref`,
                        children: [
                          (0, Z.jsx)(E, {
                            id: `skills.appsPage.addMarketplace.refLabel`,
                            defaultMessage: `Git ref`,
                            description: `Label for the optional marketplace git ref field`,
                          }),
                          (0, Z.jsx)(Dt, {
                            id: `plugin-marketplace-ref`,
                            disabled: n,
                            onBlur: e.handleBlur,
                            onChange: (t) => {
                              e.handleChange(t.target.value);
                            },
                            placeholder: a.formatMessage({
                              id: `skills.appsPage.addMarketplace.refPlaceholder`,
                              defaultMessage: `main`,
                              description: `Placeholder for the optional marketplace git ref field`,
                            }),
                            type: `text`,
                            value: e.state.value,
                          }),
                        ],
                      }),
                  }),
                  (0, Z.jsx)(u.Field, {
                    name: `sparsePaths`,
                    children: (e) =>
                      (0, Z.jsxs)(`label`, {
                        className: Sn,
                        htmlFor: `plugin-marketplace-sparse-paths`,
                        children: [
                          (0, Z.jsx)(E, {
                            id: `skills.appsPage.addMarketplace.sparsePathsLabel`,
                            defaultMessage: `Sparse paths`,
                            description: `Label for the optional marketplace sparse paths field`,
                          }),
                          (0, Z.jsx)(it, {
                            id: `plugin-marketplace-sparse-paths`,
                            disabled: n,
                            onBlur: e.handleBlur,
                            onChange: (t) => {
                              e.handleChange(t.target.value);
                            },
                            placeholder: a.formatMessage({
                              id: `skills.appsPage.addMarketplace.sparsePathsPlaceholder`,
                              defaultMessage: `plugins/codex`,
                              description: `Placeholder for the optional marketplace sparse paths field`,
                            }),
                            value: e.state.value,
                          }),
                        ],
                      }),
                  }),
                  o == null
                    ? null
                    : (0, Z.jsx)(`div`, {
                        className: `text-sm text-danger`,
                        role: `alert`,
                        children: o,
                      }),
                ],
              }),
              (0, Z.jsx)(S, {
                children: (0, Z.jsxs)(U, {
                  children: [
                    (0, Z.jsx)(C, {
                      color: `outline`,
                      disabled: n,
                      onClick: () => {
                        l(!1);
                      },
                      children: (0, Z.jsx)(E, {
                        id: `skills.appsPage.addMarketplace.cancel`,
                        defaultMessage: `Cancel`,
                        description: `Cancel button in the add marketplace dialog`,
                      }),
                    }),
                    (0, Z.jsx)(C, {
                      disabled: t.trim().length === 0 || n,
                      loading: n,
                      type: `submit`,
                      children: (0, Z.jsx)(E, {
                        id: `skills.appsPage.addMarketplace.submit`,
                        defaultMessage: `Add marketplace`,
                        description: `Submit button in the add marketplace dialog`,
                      }),
                    }),
                  ],
                }),
              }),
            ],
          }),
        });
      }),
      (t[3] = u),
      (t[4] = a),
      (t[5] = r),
      (t[6] = i),
      (t[7] = o),
      (t[8] = d))
    : (d = t[8]);
  let ee;
  return (
    t[9] !== u.Subscribe || t[10] !== d
      ? ((ee = (0, Z.jsx)(u.Subscribe, { selector: yn, children: d })),
        (t[9] = u.Subscribe),
        (t[10] = d),
        (t[11] = ee))
      : (ee = t[11]),
    ee
  );
}
function gn(e) {
  return typeof e == `string`;
}
function _n(e) {
  return (0, Z.jsx)(`a`, {
    className: `cursor-interaction text-info underline-offset-2 hover:underline`,
    href: `https://developers.openai.com/codex/plugins/build`,
    onClick: vn,
    children: e,
  });
}
function vn(e) {
  At({
    event: e,
    href: `https://developers.openai.com/codex/plugins/build`,
    initiator: `open_in_browser_bridge`,
    openTarget: `external-browser`,
  });
}
function yn(e) {
  return {
    source: e.values.source,
    isSubmitting: e.isSubmitting,
    submissionAttempts: e.submissionAttempts,
  };
}
var bn, xn, Z, Sn;
function Cn() {
  return (Cn = e(() => {
    ((bn = Le()),
      Lt(),
      (xn = J()),
      O(),
      k(),
      Re(),
      K(),
      ht(),
      pt(),
      (Z = X()),
      (Sn = `flex flex-col gap-1.5 text-sm text-codex-description`));
  }))();
}
function wn(e) {
  let t = (0, En.c)(5),
    { forceReloadPlugins: n, hostId: r } = e,
    i = De(h),
    a = j(),
    o;
  return (
    t[0] !== n || t[1] !== r || t[2] !== a || t[3] !== i
      ? ((o = async (e) => {
          let t = await mn({
            forceReloadPlugins: n,
            onReloadError: Tn,
            params: e,
            sendAddMarketplace: (e) => Qe(i, r, e),
          });
          return t.kind === `reload-failed`
            ? (i.get(G).warning(
                a.formatMessage(
                  {
                    id: `skills.appsPage.addMarketplace.refreshFailed`,
                    defaultMessage: `{marketplaceName} marketplace is configured, but failed to refresh the plugin list`,
                    description: `Toast shown after a marketplace add request succeeds but refreshing the plugin list fails`,
                  },
                  { marketplaceName: t.marketplaceName },
                ),
              ),
              t.marketplaceName)
            : (i.get(G).success(
                t.alreadyAdded
                  ? a.formatMessage(
                      {
                        id: `skills.appsPage.addMarketplace.alreadyAdded`,
                        defaultMessage: `{marketplaceName} is already added`,
                        description: `Toast shown after adding a marketplace that was already configured`,
                      },
                      { marketplaceName: t.marketplaceName },
                    )
                  : a.formatMessage(
                      {
                        id: `skills.appsPage.addMarketplace.success`,
                        defaultMessage: `{marketplaceName} marketplace added`,
                        description: `Toast shown after successfully adding a plugin marketplace`,
                      },
                      { marketplaceName: t.marketplaceName },
                    ),
              ),
              t.marketplaceName);
        }),
        (t[0] = n),
        (t[1] = r),
        (t[2] = a),
        (t[3] = i),
        (t[4] = o))
      : (o = t[4]),
    o
  );
}
function Tn(e) {
  Ee.error(`Failed to refresh plugins after adding marketplace`, {
    safe: {},
    sensitive: { error: e },
  });
}
var En;
function Dn() {
  return (Dn = e(() => {
    ((En = Le()), ye(), O(), I(), b(), ge(), ft());
  }))();
}
function On({ creatorPath: e, includeStarterPrompt: t, kind: n }) {
  let r = kn[n],
    i = `[$${r.skillName}](${qe(e)})`;
  return t ? `${i} ${r.starterPrompt}` : `${i} `;
}
var kn, An, jn;
function Mn() {
  return (Mn = e(() => {
    (B(),
      u(),
      (kn = {
        plugin: {
          starterPrompt: `help me create a plugin`,
          skillName: `plugin-creator`,
        },
        skill: {
          starterPrompt: `help me create a skill`,
          skillName: `skill-creator`,
        },
      }),
      (An = `has-opened-skill-creator-prefill-v1`),
      (jn = D(An, !1)));
  }))();
}
function Nn(e) {
  let t = (0, In.c)(2),
    n;
  return (
    t[0] === e
      ? (n = t[1])
      : ((n = le(e.hostId)
          ? (0, Rn.jsx)(Ut, { ...e })
          : (0, Rn.jsx)(Pn, { ...e })),
        (t[0] = e),
        (t[1] = n)),
    n
  );
}
function Pn(e) {
  let r = (0, In.c)(72),
    {
      children: a,
      currentBrowseTab: o,
      hostId: s,
      mode: c,
      onAddMcpServer: l,
      source: u,
    } = e,
    d = De(h),
    ee = xe(),
    f;
  r[0] === s ? (f = r[1]) : ((f = { hostId: s }), (r[0] = s), (r[1] = f));
  let p = N(f),
    g = Ae(),
    _ = H(`3350594700`),
    v = t(s),
    ne = !_,
    b;
  r[2] === ne
    ? (b = r[3])
    : ((b = { enabled: ne, includeRemoteCatalog: !1 }),
      (r[2] = ne),
      (r[3] = b));
  let { availablePlugins: x, reload: S } = m(s, void 0, b),
    C;
  r[4] === v
    ? (C = r[5])
    : ((C = v == null ? null : w(v)), (r[4] = v), (r[5] = C));
  let T;
  r[6] !== s || r[7] !== C
    ? ((T = {
        hostId: s,
        marketplacePath: C,
        pluginName: Be,
        remoteMarketplaceName: null,
      }),
      (r[6] = s),
      (r[7] = C),
      (r[8] = T))
    : (T = r[8]);
  let E;
  r[9] !== v || r[10] !== s || r[11] !== p || r[12] !== _
    ? ((E = p && _ && v != null && !le(s)),
      (r[9] = v),
      (r[10] = s),
      (r[11] = p),
      (r[12] = _),
      (r[13] = E))
    : (E = r[13]);
  let D;
  r[14] === E ? (D = r[15]) : ((D = { enabled: E }), (r[14] = E), (r[15] = D));
  let { data: O, refetch: k } = fe(te, T, D),
    re = !p || O == null ? [] : [ke(O)],
    A = Ge(de),
    ie = Ge(se),
    j;
  r[16] !== s || r[17] !== ie || r[18] !== A
    ? ((j = Fn(s, A, ie)), (r[16] = s), (r[17] = ie), (r[18] = A), (r[19] = j))
    : (j = r[19]);
  let M = j,
    P = s === `local` || M != null,
    { value: I } = F(`1349514884`),
    { hiddenPluginIds: L } = ct(I),
    R = $e(_ ? re : x, L, g),
    z;
  r[20] !== k || r[21] !== S || r[22] !== _
    ? ((z = _
        ? async () => {
            await k();
          }
        : S),
      (r[20] = k),
      (r[21] = S),
      (r[22] = _),
      (r[23] = z))
    : (z = r[23]);
  let B;
  r[24] !== M || r[25] !== s || r[26] !== u || r[27] !== z || r[28] !== R
    ? ((B = {
        activeProject: M,
        availablePlugins: R,
        hostId: s,
        reloadPlugins: z,
        source: u,
      }),
      (r[24] = M),
      (r[25] = s),
      (r[26] = u),
      (r[27] = z),
      (r[28] = R),
      (r[29] = B))
    : (B = r[29]);
  let ae = Ft(B),
    V = Ot(),
    U = Ge(jn) ?? Fe(`has-opened-skill-creator-prefill-v1`, !1),
    [oe, ce] = (0, Ln.useState)(!1),
    W;
  r[30] !== s || r[31] !== d
    ? ((W = async () => {
        await Promise.all([
          void 0,
          i(d.queryClient, [...Pe, s]),
          i(d.queryClient, [..._e, s]),
        ]);
      }),
      (r[30] = s),
      (r[31] = d),
      (r[32] = W))
    : (W = r[32]);
  let G;
  r[33] !== s || r[34] !== W
    ? ((G = { forceReloadPlugins: W, hostId: s }),
      (r[33] = s),
      (r[34] = W),
      (r[35] = G))
    : (G = r[35]);
  let K = wn(G),
    q = v == null ? null : `${v}/skills/.system/skill-creator/SKILL.md`,
    ue;
  r[36] !== M ||
  r[37] !== P ||
  r[38] !== U ||
  r[39] !== p ||
  r[40] !== d ||
  r[41] !== q ||
  r[42] !== V
    ? ((ue = () => {
        p &&
          P &&
          q != null &&
          (n(d, y, {}),
          U || d.set(jn, !0),
          V({
            activeProject: M,
            prefillPrompt: On({
              creatorPath: q,
              includeStarterPrompt: !U,
              kind: `skill`,
            }),
            startInSidebar: !0,
          }));
      }),
      (r[36] = M),
      (r[37] = P),
      (r[38] = U),
      (r[39] = p),
      (r[40] = d),
      (r[41] = q),
      (r[42] = V),
      (r[43] = ue))
    : (ue = r[43]);
  let pe = ue,
    me;
  r[44] !== a || r[45] !== o || r[46] !== c
    ? ((me = (e) =>
        a == null
          ? (0, Rn.jsx)(Rt, { mode: c, currentBrowseTab: o, ...e })
          : a(e)),
      (r[44] = a),
      (r[45] = o),
      (r[46] = c),
      (r[47] = me))
    : (me = r[47]);
  let he = me,
    ge = p && P,
    J;
  r[48] === M
    ? (J = r[49])
    : ((J = () => ({ activeProject: M, startInSidebar: !0 })),
      (r[48] = M),
      (r[49] = J));
  let ve;
  r[50] !== P ||
  r[51] !== p ||
  r[52] !== l ||
  r[53] !== ae ||
  r[54] !== he ||
  r[55] !== q ||
  r[56] !== pe
    ? ((ve = (e) =>
        he({
          ...e,
          canCreateSkill: p && P && q != null,
          onAddMarketplace: p ? () => ce(!0) : void 0,
          onAddMcpServer: l,
          onCreateSkill: pe,
          recordSkillAction: p && P ? (ae ?? void 0) : void 0,
        })),
      (r[50] = P),
      (r[51] = p),
      (r[52] = l),
      (r[53] = ae),
      (r[54] = he),
      (r[55] = q),
      (r[56] = pe),
      (r[57] = ve))
    : (ve = r[57]);
  let Y;
  r[58] !== s || r[59] !== ge || r[60] !== J || r[61] !== ve
    ? ((Y = (0, Rn.jsx)(Vt, {
        canCreatePlugin: ge,
        getConversation: J,
        hostId: s,
        children: ve,
      })),
      (r[58] = s),
      (r[59] = ge),
      (r[60] = J),
      (r[61] = ve),
      (r[62] = Y))
    : (Y = r[62]);
  let X;
  r[63] !== K || r[64] !== s || r[65] !== oe || r[66] !== c || r[67] !== ee
    ? ((X = oe
        ? (0, Rn.jsx)(hn, {
            open: oe,
            onAddMarketplace: async (e) => {
              let t = await K(e);
              ee(
                { pathname: `/plugins`, search: `?directory=personal` },
                {
                  state: {
                    initialHostId: s,
                    initialMarketplaceName: t,
                    initialTab: `plugins`,
                    pluginDirectoryEntrypoint:
                      c === `manage`
                        ? je.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_SETTINGS
                        : je.CODEX_PLUGIN_DIRECTORY_ENTRYPOINT_SIDEBAR,
                  },
                },
              );
            },
            onOpenChange: ce,
          })
        : null),
      (r[63] = K),
      (r[64] = s),
      (r[65] = oe),
      (r[66] = c),
      (r[67] = ee),
      (r[68] = X))
    : (X = r[68]);
  let ye;
  return (
    r[69] !== Y || r[70] !== X
      ? ((ye = (0, Rn.jsxs)(Rn.Fragment, { children: [Y, X] })),
        (r[69] = Y),
        (r[70] = X),
        (r[71] = ye))
      : (ye = r[71]),
    ye
  );
}
function Fn(e, t, n) {
  if (e === `local`) return t?.type === `local` ? nt(t) : null;
  let r =
    n.find(
      (n) => n.hostId === e && t?.type === `remote` && n.id === t.projectId,
    ) ?? n.find((t) => t.hostId === e);
  return r == null ? null : { projectKind: `remote`, projectId: r.id };
}
var In, Ln, Rn;
function zn() {
  return (zn = e(() => {
    ((In = Le()),
      T(),
      ye(),
      He(),
      (Ln = J()),
      ce(),
      ze(),
      re(),
      We(),
      Ye(),
      Cn(),
      et(),
      Et(),
      o(),
      W(),
      Dn(),
      f(),
      Pt(),
      q(),
      at(),
      Ke(),
      Ce(),
      b(),
      R(),
      x(),
      Mn(),
      Ht(),
      _(),
      pe(),
      Bt(),
      zt(),
      (Rn = X()));
  }))();
}
function Bn(e) {
  let t = (0, qn.c)(68),
    {
      cardClassName: n,
      cardContentGap: r,
      emptyStateAction: i,
      errorMessage: a,
      homeDirectory: o,
      isLoading: s,
      installedStateAction: l,
      installButtonLabel: u,
      highlightedPluginKey: d,
      pluginInstallationStatus: ee,
      isSingleColumn: f,
      flushCards: p,
      getCopyLinkUrl: m,
      getPluginDetailTo: h,
      hostId: g,
      incentiveSurface: te,
      gridGap: _,
      reducedMotion: v,
      useCompactEmptyState: ne,
      plugins: y,
      emptyStateTitle: b,
      onInstallPlugin: x,
      onCopyShareLink: S,
      onOpenPluginDetails: C,
      onShareInstalledPlugin: w,
      onTryInChat: T,
      onUninstallInstalledPlugin: D,
      onToggleInstalledPluginEnabled: O,
      renderInstalledAction: k,
      pendingPluginId: re,
      uninstalling: A,
      unavailablePluginIds: ie,
    } = e,
    j = r === void 0 ? `compact` : r,
    M = l === void 0 ? `status` : l,
    N = ee === void 0 ? null : ee,
    P = f !== void 0 && f,
    F = p !== void 0 && p,
    I = te === void 0 ? `directory` : te,
    L = _ === void 0 ? `compact` : _,
    R = v !== void 0 && v,
    z = ne !== void 0 && ne,
    B = H(`1269116100`);
  if (s) {
    let e;
    return (
      t[0] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(`div`, {
            className: `flex h-full min-h-full flex-1 items-center justify-center px-6 py-8 text-center`,
            children: (0, Q.jsx)(kt, {
              children: (0, Q.jsx)(E, { ...$.pageLoading }),
            }),
          })),
          (t[0] = e))
        : (e = t[0]),
      e
    );
  }
  if (a) {
    let e;
    t[1] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(E, { ...$.loadErrorTitle })), (t[1] = e))
      : (e = t[1]);
    let n;
    t[2] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((n = (0, Q.jsx)(Qt, {
          "aria-hidden": !0,
          className: `h-20 w-auto text-tertiary`,
        })),
        (t[2] = n))
      : (n = t[2]);
    let r;
    return (
      t[3] === a
        ? (r = t[4])
        : ((r = (0, Q.jsx)(`div`, {
            className: `flex h-full min-h-full flex-1 items-center justify-center py-8`,
            children: (0, Q.jsx)(bt, {
              title: e,
              description: a,
              illustration: n,
            }),
          })),
          (t[3] = a),
          (t[4] = r)),
      r
    );
  }
  if (y.length === 0) {
    let e;
    return (
      t[5] !== i || t[6] !== b || t[7] !== z
        ? ((e = (0, Q.jsx)(`div`, {
            className: `flex min-h-0 flex-1 items-center justify-center py-8`,
            children: z
              ? (0, Q.jsx)(`div`, {
                  className: `text-sm text-secondary`,
                  children: b,
                })
              : (0, Q.jsx)(bt, { title: b, description: i }),
          })),
          (t[5] = i),
          (t[6] = b),
          (t[7] = z),
          (t[8] = e))
        : (e = t[8]),
      e
    );
  }
  let ae;
  if (
    t[9] !== n ||
    t[10] !== j ||
    t[11] !== F ||
    t[12] !== m ||
    t[13] !== h ||
    t[14] !== d ||
    t[15] !== o ||
    t[16] !== g ||
    t[17] !== I ||
    t[18] !== u ||
    t[19] !== M ||
    t[20] !== B ||
    t[21] !== S ||
    t[22] !== x ||
    t[23] !== C ||
    t[24] !== w ||
    t[25] !== O ||
    t[26] !== T ||
    t[27] !== D ||
    t[28] !== re ||
    t[29] !== N ||
    t[30] !== y ||
    t[31] !== R ||
    t[32] !== k ||
    t[33] !== ie ||
    t[34] !== A
  ) {
    let e;
    (t[36] !== n ||
    t[37] !== j ||
    t[38] !== F ||
    t[39] !== m ||
    t[40] !== h ||
    t[41] !== d ||
    t[42] !== o ||
    t[43] !== g ||
    t[44] !== I ||
    t[45] !== u ||
    t[46] !== M ||
    t[47] !== B ||
    t[48] !== S ||
    t[49] !== x ||
    t[50] !== C ||
    t[51] !== w ||
    t[52] !== O ||
    t[53] !== T ||
    t[54] !== D ||
    t[55] !== re ||
    t[56] !== N ||
    t[57] !== y.length ||
    t[58] !== R ||
    t[59] !== k ||
    t[60] !== ie ||
    t[61] !== A
      ? ((e = (e, t) =>
          (0, Q.jsxs)(
            Jn.Fragment,
            {
              children: [
                (0, Q.jsx)(Vn, {
                  incentiveSurface: I,
                  contentClassName: j === `compact` ? `!gap-px` : void 0,
                  installedStateAction: M,
                  installProgressPercent: he(N, g, e.plugin.id),
                  installPhase: Ie(N, g, e.plugin.id),
                  isInstallLocked: N != null,
                  isUpdatingEnabled: re === e.plugin.id,
                  isUninstalling:
                    g != null &&
                    A != null &&
                    lt(A, { hostId: g, pluginId: e.plugin.id }),
                  reducedMotion: R,
                  cardClassName: F ? `!rounded-none !border-0` : n,
                  copyLinkUrl:
                    e.plugin.shareContext?.shareUrl ?? m?.(e) ?? null,
                  onUninstallInstalledPlugin:
                    D == null || wt(e.plugin.id)
                      ? void 0
                      : (e) => {
                          D({
                            marketplaceName: e.marketplaceName,
                            plugin: e.plugin,
                            pluginDisplayName: Xe(e),
                            pluginId: e.plugin.id,
                            pluginName: e.plugin.name,
                            requestPluginId: Y(e),
                          });
                        },
                  onCopyShareLink: S,
                  detailTo:
                    C == null ? void 0 : (h?.(e) ?? dt(e, { hostId: g })),
                  onOpenPluginDetails: C,
                  onShareInstalledPlugin: w,
                  onToggleInstalledPluginEnabled: O,
                  renderInstalledAction: k,
                  plugin: e,
                  homeDirectory: o,
                  hostId: g,
                  isPluginSharingEnabled: B,
                  isUnavailableInCurrentContext: ie?.has(e.plugin.id),
                  isHighlighted: d === c(e),
                  installButtonLabel: u,
                  onInstallPlugin: x,
                  onTryInChat: T,
                }),
                F && t < y.length - 1
                  ? (0, Q.jsx)(`div`, { className: `mx-2.5 h-px bg-border` })
                  : null,
              ],
            },
            c(e),
          )),
        (t[36] = n),
        (t[37] = j),
        (t[38] = F),
        (t[39] = m),
        (t[40] = h),
        (t[41] = d),
        (t[42] = o),
        (t[43] = g),
        (t[44] = I),
        (t[45] = u),
        (t[46] = M),
        (t[47] = B),
        (t[48] = S),
        (t[49] = x),
        (t[50] = C),
        (t[51] = w),
        (t[52] = O),
        (t[53] = T),
        (t[54] = D),
        (t[55] = re),
        (t[56] = N),
        (t[57] = y.length),
        (t[58] = R),
        (t[59] = k),
        (t[60] = ie),
        (t[61] = A),
        (t[62] = e))
      : (e = t[62]),
      (ae = y.map(e)),
      (t[9] = n),
      (t[10] = j),
      (t[11] = F),
      (t[12] = m),
      (t[13] = h),
      (t[14] = d),
      (t[15] = o),
      (t[16] = g),
      (t[17] = I),
      (t[18] = u),
      (t[19] = M),
      (t[20] = B),
      (t[21] = S),
      (t[22] = x),
      (t[23] = C),
      (t[24] = w),
      (t[25] = O),
      (t[26] = T),
      (t[27] = D),
      (t[28] = re),
      (t[29] = N),
      (t[30] = y),
      (t[31] = R),
      (t[32] = k),
      (t[33] = ie),
      (t[34] = A),
      (t[35] = ae));
  } else ae = t[35];
  let V = ae,
    U;
  return (
    t[63] !== V || t[64] !== F || t[65] !== L || t[66] !== P
      ? ((U = F
          ? (0, Q.jsx)(`div`, {
              className: `flex flex-col overflow-hidden rounded-lg border border-default`,
              children: V,
            })
          : (0, Q.jsx)(Wt, { gap: L, isSingleColumn: P, children: V })),
        (t[63] = V),
        (t[64] = F),
        (t[65] = L),
        (t[66] = P),
        (t[67] = U))
      : (U = t[67]),
    U
  );
}
function Vn(e) {
  let t = (0, qn.c)(133),
    {
      detailTo: n,
      cardClassName: r,
      contentClassName: i,
      copyLinkUrl: o,
      homeDirectory: c,
      hostId: u,
      incentiveSurface: d,
      installedStateAction: f,
      installButtonLabel: p,
      installPhase: m,
      installProgressPercent: h,
      isInstallLocked: g,
      isUpdatingEnabled: te,
      isUninstalling: _,
      reducedMotion: y,
      onCopyShareLink: b,
      onOpenPluginDetails: x,
      onShareInstalledPlugin: S,
      onUninstallInstalledPlugin: w,
      onToggleInstalledPluginEnabled: T,
      renderInstalledAction: D,
      plugin: O,
      isPluginSharingEnabled: k,
      isUnavailableInCurrentContext: re,
      isHighlighted: A,
      onInstallPlugin: M,
      onTryInChat: N,
    } = e,
    P = re !== void 0 && re,
    F = j(),
    I;
  t[0] === O ? (I = t[1]) : ((I = Xe(O)), (t[0] = O), (t[1] = I));
  let L = I,
    R = h != null,
    z;
  t[2] !== f || t[3] !== R || t[4] !== T || t[5] !== O
    ? ((z = R
        ? `install`
        : Gn({
            installedStateAction: f,
            plugin: O,
            onToggleInstalledPluginEnabled: T,
          })),
      (t[2] = f),
      (t[3] = R),
      (t[4] = T),
      (t[5] = O),
      (t[6] = z))
    : (z = t[6]);
  let B = z,
    ae = O.plugin.source.type === `remote`,
    V;
  t[7] === O.plugin
    ? (V = t[8])
    : ((V = jt(O.plugin)), (t[7] = O.plugin), (t[8] = V));
  let H = V,
    U;
  t[9] === H
    ? (U = t[10])
    : ((U = H
        ? (0, Q.jsx)(E, { ...$.installedByAdminAction })
        : (0, Q.jsx)(E, { ...$.uninstallMenuItem })),
      (t[9] = H),
      (t[10] = U));
  let se = U,
    ce;
  t[11] !== c || t[12] !== O.marketplacePath || t[13] !== O.plugin.source
    ? ((ce = vt(c, O.marketplacePath, O.plugin.source)),
      (t[11] = c),
      (t[12] = O.marketplacePath),
      (t[13] = O.plugin.source),
      (t[14] = ce))
    : (ce = t[14]);
  let W = ce,
    G;
  t[15] !== S || t[16] !== O || t[17] !== W
    ? ((G =
        O.plugin.installed && W != null && S != null
          ? () => {
              S(O);
            }
          : void 0),
      (t[15] = S),
      (t[16] = O),
      (t[17] = W),
      (t[18] = G))
    : (G = t[18]);
  let K = G,
    le = K != null,
    q = o != null || (b != null && W != null),
    ue;
  t[19] !== q || t[20] !== o || t[21] !== b || t[22] !== O
    ? ((ue = q
        ? (0, Q.jsx)(me.Item, {
            leftIconAsset: l,
            onSelect: () => {
              if (b != null) {
                b(O);
                return;
              }
              o != null && s(o);
            },
            children: (0, Q.jsx)(E, {
              id: `plugins.card.copyShareLinkMenuItem`,
              defaultMessage: `Copy link`,
              description: `Menu item label for copying a plugin share link from the manage plugins list`,
            }),
          })
        : null),
      (t[19] = q),
      (t[20] = o),
      (t[21] = b),
      (t[22] = O),
      (t[23] = ue))
    : (ue = t[23]);
  let de = ue,
    fe = O.plugin.installed && !O.plugin.enabled,
    pe = p == null && !O.plugin.installed,
    he =
      (!O.plugin.installed && p != null) ||
      (O.plugin.installed && !ae && D != null),
    ge;
  t[24] !== u || t[25] !== O || t[26] !== he
    ? ((ge = he
        ? { hostId: u, ...Ue(O), pluginSummary: O.plugin }
        : { hostId: u, pluginSummary: O.plugin }),
      (t[24] = u),
      (t[25] = O),
      (t[26] = he),
      (t[27] = ge))
    : (ge = t[27]);
  let { blockedReason: J, isLoading: _e } = tt(ge),
    ve = ut(O.plugin),
    Y = ve ? O.plugin.disabledReason : null,
    X = (ve ? `disabled-by-admin` : J) === `disabled-by-admin`,
    ye = pe && X,
    be = g || X || _e,
    xe;
  t[28] === p
    ? (xe = t[29])
    : ((xe = p ?? (0, Q.jsx)(E, { ...$.installTooltip })),
      (t[28] = p),
      (t[29] = xe));
  let Se = xe;
  if (R) {
    let e;
    (t[30] === m
      ? (e = t[31])
      : ((e =
          m === `installing`
            ? (0, Q.jsx)(E, { ...$.installing })
            : (0, Q.jsx)(E, { ...$.installLoading })),
        (t[30] = m),
        (t[31] = e)),
      (Se = e));
  } else if (X) {
    let e;
    t[32] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(E, { ...$.disabledByAdmin })), (t[32] = e))
      : (e = t[32]);
    let n;
    (t[33] === Y
      ? (n = t[34])
      : ((n = (0, Q.jsx)(cn, { disabledReason: Y, children: e })),
        (t[33] = Y),
        (t[34] = n)),
      (Se = n));
  } else if (g) {
    let e;
    (t[35] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((e = (0, Q.jsx)(E, { ...$.installLoading })), (t[35] = e))
      : (e = t[35]),
      (Se = e));
  }
  let Ce;
  t[36] === O.plugin.shareContext?.creatorName
    ? (Ce = t[37])
    : ((Ce = O.plugin.shareContext?.creatorName?.trim() || null),
      (t[36] = O.plugin.shareContext?.creatorName),
      (t[37] = Ce));
  let we = Ce,
    Ee =
      O.marketplacePath == null &&
      (O.remoteMarketplaceName === `workspace-shared-with-me-private` ||
        O.remoteMarketplaceName === `workspace-shared-with-me-unlisted`),
    De = f !== `status` && S != null,
    ke = null;
  if (De) {
    if (W != null) {
      let e;
      (t[38] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((e = (0, Q.jsx)(E, {
            id: `plugins.card.creator.you`,
            defaultMessage: `You`,
            description: `Creator label for a personal local plugin in the manage plugins list`,
          })),
          (t[38] = e))
        : (e = t[38]),
        (ke = e));
    } else if (Ee) ke = we;
    else {
      let e;
      (t[39] === O.plugin.interface?.developerName
        ? (e = t[40])
        : ((e = O.plugin.interface?.developerName?.trim() ?? null),
          (t[39] = O.plugin.interface?.developerName),
          (t[40] = e)),
        (ke = e));
    }
  }
  let Ae;
  t[41] === ke
    ? (Ae = t[42])
    : ((Ae =
        ke == null
          ? null
          : (0, Q.jsx)(`div`, {
              className: `w-28 truncate pe-3 text-end text-sm text-secondary`,
              children: ke,
            })),
      (t[41] = ke),
      (t[42] = Ae));
  let je = Ae,
    Ne = De ? null : we,
    Pe = (N != null && !X) || le || q || w != null,
    Fe;
  t[43] !== p ||
  t[44] !== m ||
  t[45] !== h ||
  t[46] !== be ||
  t[47] !== R ||
  t[48] !== M ||
  t[49] !== O ||
  t[50] !== y
    ? ((Fe = R
        ? (0, Q.jsx)(nn, {
            phase: m === `installing` ? `installing` : `loading`,
            progressPercent: h,
            reducedMotion: y,
          })
        : (0, Q.jsx)(C, {
            color: `outline`,
            disabled: be,
            onClick: (e) => {
              (e.stopPropagation(), M(O));
            },
            size: `toolbar`,
            children:
              p ??
              (0, Q.jsx)(E, {
                id: `plugins.card.connect`,
                defaultMessage: `Install`,
                description: `Button label for installing a plugin`,
              }),
          })),
      (t[43] = p),
      (t[44] = m),
      (t[45] = h),
      (t[46] = be),
      (t[47] = R),
      (t[48] = M),
      (t[49] = O),
      (t[50] = y),
      (t[51] = Fe))
    : (Fe = t[51]);
  let Ie = Fe,
    Le = r ?? `border-none`,
    Re;
  t[52] === Le
    ? (Re = t[53])
    : ((Re = v(`group !cursor-interaction justify-center`, Le)),
      (t[52] = Le),
      (t[53] = Re));
  let ze = (fe || P || X) && `opacity-60`,
    Be;
  t[54] !== i || t[55] !== ze
    ? ((Be = v(i, ze)), (t[54] = i), (t[55] = ze), (t[56] = Be))
    : (Be = t[56]);
  let Ve = x ? `!cursor-interaction` : null,
    He;
  t[57] === Ve
    ? (He = t[58])
    : ((He = v(
        `flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-default bg-transparent`,
        Ve,
      )),
      (t[57] = Ve),
      (t[58] = He));
  let We;
  t[59] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((We = (0, Q.jsx)(Te, { className: `icon-md text-secondary` })),
      (t[59] = We))
    : (We = t[59]);
  let Ge;
  t[60] !== O.plugin.name || t[61] !== L
    ? ((Ge = (0, Q.jsx)(st, {
        alt: L,
        knownAppId: O.plugin.name,
        fallback: We,
      })),
      (t[60] = O.plugin.name),
      (t[61] = L),
      (t[62] = Ge))
    : (Ge = t[62]);
  let Ke;
  t[63] !== O.logoDarkPath ||
  t[64] !== O.logoPath ||
  t[65] !== L ||
  t[66] !== Ge
    ? ((Ke = (0, Q.jsx)(st, {
        alt: L,
        className: `h-full w-full object-contain`,
        logoDarkUrl: O.logoDarkPath,
        logoUrl: O.logoPath,
        fallback: Ge,
      })),
      (t[63] = O.logoDarkPath),
      (t[64] = O.logoPath),
      (t[65] = L),
      (t[66] = Ge),
      (t[67] = Ke))
    : (Ke = t[67]);
  let qe;
  t[68] !== He || t[69] !== Ke
    ? ((qe = (0, Q.jsx)(`span`, { className: He, children: Ke })),
      (t[68] = He),
      (t[69] = Ke),
      (t[70] = qe))
    : (qe = t[70]);
  let Ye;
  t[71] === L
    ? (Ye = t[72])
    : ((Ye = (0, Q.jsx)(`span`, { className: `truncate`, children: L })),
      (t[71] = L),
      (t[72] = Ye));
  let Ze;
  t[73] !== u ||
  t[74] !== d ||
  t[75] !== O.plugin.id ||
  t[76] !== O.plugin.remotePluginId ||
  t[77] !== O.plugin.shareContext?.remotePluginId ||
  t[78] !== L
    ? ((Ze =
        u == null
          ? null
          : (0, Q.jsx)(Yt, {
              hostId: u,
              pluginIds: [
                O.plugin.id,
                O.plugin.remotePluginId,
                O.plugin.shareContext?.remotePluginId,
              ],
              pluginName: L,
              surface: d,
            })),
      (t[73] = u),
      (t[74] = d),
      (t[75] = O.plugin.id),
      (t[76] = O.plugin.remotePluginId),
      (t[77] = O.plugin.shareContext?.remotePluginId),
      (t[78] = L),
      (t[79] = Ze))
    : (Ze = t[79]);
  let Qe;
  t[80] !== Ye || t[81] !== Ze
    ? ((Qe = (0, Q.jsxs)(`span`, {
        className: `inline-flex max-w-full flex-wrap items-center gap-2`,
        children: [Ye, Ze],
      })),
      (t[80] = Ye),
      (t[81] = Ze),
      (t[82] = Qe))
    : (Qe = t[82]);
  let $e;
  t[83] !== Ne || t[84] !== O.description
    ? (($e =
        O.description == null && Ne == null
          ? void 0
          : (0, Q.jsxs)(Q.Fragment, {
              children: [
                O.description == null
                  ? null
                  : (0, Q.jsx)(`div`, {
                      className: `line-clamp-1`,
                      children: O.description,
                    }),
                Ne == null
                  ? null
                  : (0, Q.jsx)(`div`, {
                      className: `text-xs text-codex-description`,
                      children: (0, Q.jsx)(E, {
                        ...$.sharedBy,
                        values: { name: Ne },
                      }),
                    }),
              ],
            })),
      (t[83] = Ne),
      (t[84] = O.description),
      (t[85] = $e))
    : ($e = t[85]);
  let et;
  t[86] !== k || t[87] !== P || t[88] !== O
    ? ((et = Kn(O, P, k)), (t[86] = k), (t[87] = P), (t[88] = O), (t[89] = et))
    : (et = t[89]);
  let nt = x == null ? void 0 : n,
    rt;
  t[90] !== x || t[91] !== O
    ? ((rt = x
        ? (e) => {
            x(O, e);
          }
        : void 0),
      (t[90] = x),
      (t[91] = O),
      (t[92] = rt))
    : (rt = t[92]);
  let it;
  t[93] !== B ||
  t[94] !== de ||
  t[95] !== je ||
  t[96] !== n ||
  t[97] !== Y ||
  t[98] !== K ||
  t[99] !== Se ||
  t[100] !== Ie ||
  t[101] !== F ||
  t[102] !== X ||
  t[103] !== fe ||
  t[104] !== be ||
  t[105] !== H ||
  t[106] !== le ||
  t[107] !== _ ||
  t[108] !== te ||
  t[109] !== x ||
  t[110] !== T ||
  t[111] !== N ||
  t[112] !== w ||
  t[113] !== O ||
  t[114] !== L ||
  t[115] !== y ||
  t[116] !== D ||
  t[117] !== W ||
  t[118] !== ye ||
  t[119] !== Pe ||
  t[120] !== se
    ? ((it = _
        ? (0, Q.jsx)(on, {
            isUninstallDisabled: H,
            isUninstalling: !0,
            uninstallMenuLabel: se,
          })
        : B === `toggle`
          ? (0, Q.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                je,
                Pe
                  ? (0, Q.jsx)(`div`, {
                      className: `invisible opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`,
                      role: `presentation`,
                      onClick: Wn,
                      onKeyDown: Un,
                      children: (0, Q.jsxs)(Me, {
                        align: `end`,
                        contentWidth: `sm`,
                        triggerButton: (0, Q.jsx)(a, {
                          label: F.formatMessage($.moreActions),
                        }),
                        children: [
                          N != null && !X
                            ? (0, Q.jsx)(me.Item, {
                                leftIconAsset: ne,
                                onSelect: () => {
                                  N(O);
                                },
                                children: (0, Q.jsx)(E, {
                                  id: `plugins.card.tryItNowMenuItem`,
                                  defaultMessage: `Try now`,
                                  description: `Menu item label for trying a plugin in task`,
                                }),
                              })
                            : null,
                          K == null
                            ? null
                            : (0, Q.jsx)(me.Item, {
                                leftIconAsset: ie,
                                onSelect: K,
                                children: (0, Q.jsx)(E, { ...$.shareMenuItem }),
                              }),
                          de,
                          le && W != null
                            ? (0, Q.jsx)(me.Item, {
                                leftIconAsset: ee,
                                onSelect: () => {
                                  St({ path: W, cwd: null });
                                },
                                children: (0, Q.jsx)(E, {
                                  id: `plugins.card.editMenuItem`,
                                  defaultMessage: `Edit`,
                                  description: `Menu item label for opening a personal plugin's files from the manage plugins list`,
                                }),
                              })
                            : null,
                          w
                            ? (0, Q.jsx)(me.Item, {
                                leftIconAsset: Je,
                                disabled: _ || H,
                                onSelect: () => {
                                  w(O);
                                },
                                tone: `danger`,
                                children: se,
                              })
                            : null,
                        ],
                      }),
                    })
                  : null,
                (0, Q.jsx)(oe, {
                  tooltipContent: X
                    ? (0, Q.jsx)(cn, {
                        disabledReason: Y,
                        children: (0, Q.jsx)(E, { ...$.disabledByAdmin }),
                      })
                    : O.plugin.enabled
                      ? (0, Q.jsx)(E, { ...$.disableToggleTooltip })
                      : (0, Q.jsx)(E, { ...$.enableToggleTooltip }),
                  children: (0, Q.jsx)(Oe, {
                    checked: O.plugin.enabled,
                    disabled: X || te || _,
                    ariaLabel: X
                      ? fn({
                          disabledReason: Y,
                          fallback: F.formatMessage($.disabledByAdmin),
                          intl: F,
                        })
                      : F.formatMessage($.toggleAria),
                    onClick: Hn,
                    onChange: (e) => {
                      T?.({
                        plugin: O.plugin,
                        pluginId: O.plugin.id,
                        pluginDisplayName: L,
                        enabled: e,
                      });
                    },
                  }),
                }),
              ],
            })
          : B === `menu`
            ? (0, Q.jsxs)(`div`, {
                className: `flex items-center gap-2`,
                children: [
                  je,
                  (0, Q.jsx)($t, {
                    disableMenuLabel: (0, Q.jsx)(E, {
                      id: `plugins.card.disableMenuItem`,
                      defaultMessage: `Disable`,
                      description: `Menu item label for disabling a plugin from a plugin card`,
                    }),
                    enableButtonLabel: (0, Q.jsx)(E, { ...$.enableButton }),
                    enabledStatusAriaLabel: F.formatMessage($.enabledStatus),
                    isEnabled: O.plugin.enabled && !X,
                    isUninstallDisabled: H,
                    isUninstalling: _,
                    isUpdating: te,
                    menuLabel: F.formatMessage({
                      id: `plugins.card.actionsMenu`,
                      defaultMessage: `Plugin actions`,
                      description: `Aria label for the plugin card actions menu trigger`,
                    }),
                    menuItems: de,
                    onDisable:
                      !X && T
                        ? () => {
                            T({
                              plugin: O.plugin,
                              pluginId: O.plugin.id,
                              pluginDisplayName: L,
                              enabled: !1,
                            });
                          }
                        : void 0,
                    onEnable:
                      fe && !X && T
                        ? () => {
                            T({
                              plugin: O.plugin,
                              pluginId: O.plugin.id,
                              pluginDisplayName: L,
                              enabled: !0,
                            });
                          }
                        : void 0,
                    onUninstall: w
                      ? () => {
                          w(O);
                        }
                      : void 0,
                    uninstallMenuLabel: se,
                  }),
                ],
              })
            : B === `status`
              ? (D?.(O, be) ??
                (0, Q.jsxs)(`div`, {
                  className: `flex items-center gap-2`,
                  children: [
                    je,
                    (0, Q.jsx)(on, {
                      isUninstallDisabled: H,
                      isUninstalling: _,
                      manageTo: n,
                      onManage: x == null ? void 0 : () => x(O),
                      onShare: K,
                      onUninstall:
                        w == null
                          ? void 0
                          : () => {
                              w(O);
                            },
                      onTryInChat:
                        N == null || X || !O.plugin.enabled
                          ? void 0
                          : () => {
                              N(O);
                            },
                      uninstallMenuLabel: se,
                    }),
                  ],
                }))
              : ye
                ? (0, Q.jsx)(oe, {
                    tooltipContent: (0, Q.jsx)(cn, {
                      disabledReason: Y,
                      children: (0, Q.jsx)(E, { ...$.disabledInstallTooltip }),
                    }),
                    children: (0, Q.jsx)(`span`, {
                      role: `img`,
                      "aria-label": fn({
                        disabledReason: Y,
                        fallback: F.formatMessage($.disabledInstallTooltip),
                        intl: F,
                      }),
                      className: `flex h-7 w-7 shrink-0 items-center justify-center text-tertiary`,
                      children: (0, Q.jsx)(tn, { className: `icon-sm` }),
                    }),
                  })
                : (0, Q.jsx)(ln, {
                    measurement: Ie,
                    reducedMotion: y,
                    children: (0, Q.jsx)(oe, {
                      tooltipContent: Se,
                      children: (0, Q.jsx)(`div`, {
                        className: be
                          ? `cursor-not-allowed`
                          : `cursor-interaction`,
                        children: Ie,
                      }),
                    }),
                  })),
      (t[93] = B),
      (t[94] = de),
      (t[95] = je),
      (t[96] = n),
      (t[97] = Y),
      (t[98] = K),
      (t[99] = Se),
      (t[100] = Ie),
      (t[101] = F),
      (t[102] = X),
      (t[103] = fe),
      (t[104] = be),
      (t[105] = H),
      (t[106] = le),
      (t[107] = _),
      (t[108] = te),
      (t[109] = x),
      (t[110] = T),
      (t[111] = N),
      (t[112] = w),
      (t[113] = O),
      (t[114] = L),
      (t[115] = y),
      (t[116] = D),
      (t[117] = W),
      (t[118] = ye),
      (t[119] = Pe),
      (t[120] = se),
      (t[121] = it))
    : (it = t[121]);
  let at;
  return (
    t[122] !== A ||
    t[123] !== Re ||
    t[124] !== Be ||
    t[125] !== qe ||
    t[126] !== Qe ||
    t[127] !== $e ||
    t[128] !== et ||
    t[129] !== nt ||
    t[130] !== rt ||
    t[131] !== it
      ? ((at = (0, Q.jsx)(qt, {
          className: Re,
          contentClassName: Be,
          actionsPlacement: `center`,
          iconContainer: !1,
          icon: qe,
          title: Qe,
          description: $e,
          descriptionClassName: `flex flex-col gap-0.5 !text-codex-description`,
          badges: et,
          to: nt,
          onClick: rt,
          isHighlighted: A,
          actions: it,
        })),
        (t[122] = A),
        (t[123] = Re),
        (t[124] = Be),
        (t[125] = qe),
        (t[126] = Qe),
        (t[127] = $e),
        (t[128] = et),
        (t[129] = nt),
        (t[130] = rt),
        (t[131] = it),
        (t[132] = at))
      : (at = t[132]),
    at
  );
}
function Hn(e) {
  e.stopPropagation();
}
function Un(e) {
  e.stopPropagation();
}
function Wn(e) {
  e.stopPropagation();
}
function Gn({
  installedStateAction: e,
  plugin: t,
  onToggleInstalledPluginEnabled: n,
}) {
  return t.plugin.installed && e === `toggle` && n
    ? `toggle`
    : t.plugin.installed && e === `menu` && n
      ? `menu`
      : t.plugin.installed
        ? `status`
        : `install`;
}
function Kn(e, t, n) {
  let r = [];
  return (
    t &&
      r.push(
        (0, Q.jsx)(
          `span`,
          {
            className: `text-codex-description`,
            children: (0, Q.jsx)(E, { ...$.unavailableInCurrentContext }),
          },
          `${e.plugin.id}-unavailable`,
        ),
      ),
    !n &&
      e.marketplaceName.length > 0 &&
      !Tt(e) &&
      r.push(
        (0, Q.jsx)(
          `span`,
          {
            className: `text-codex-description`,
            children: gt(e.marketplaceName),
          },
          `${e.plugin.id}-marketplace`,
        ),
      ),
    r
  );
}
var qn, Jn, Q, $;
function Yn() {
  return (Yn = e(() => {
    ((qn = Le()),
      r(),
      ae(),
      P(),
      p(),
      M(),
      z(),
      xt(),
      (Jn = J()),
      O(),
      Ct(),
      k(),
      Ne(),
      ot(),
      Se(),
      be(),
      A(),
      Ze(),
      Ve(),
      Xt(),
      en(),
      Kt(),
      Zt(),
      rn(),
      an(),
      yt(),
      Gt(),
      _(),
      V(),
      Mt(),
      Jt(),
      we(),
      Nt(),
      un(),
      _t(),
      rt(),
      sn(),
      dn(),
      mt(),
      Et(),
      f(),
      (Q = X()),
      ($ = d({
        pageLoading: {
          id: `plugins.page.loading`,
          defaultMessage: `Loading plugins…`,
          description: `Loading title on the plugins page`,
        },
        loadErrorTitle: {
          id: `plugins.page.loadError.title`,
          defaultMessage: `Failed to load plugins`,
          description: `Title shown when plugins could not be loaded`,
        },
        enableToggleTooltip: {
          id: `plugins.card.enableToggleTooltip`,
          defaultMessage: `Enable plugin`,
          description: `Tooltip label for enabling a plugin`,
        },
        disableToggleTooltip: {
          id: `plugins.card.disableToggleTooltip`,
          defaultMessage: `Disable plugin`,
          description: `Tooltip label for disabling a plugin`,
        },
        toggleAria: {
          id: `plugins.card.toggleAria`,
          defaultMessage: `Toggle plugin enabled state`,
          description: `Accessible label for the plugin enablement toggle`,
        },
        enabledStatus: {
          id: `plugins.card.enabledStatus`,
          defaultMessage: `Plugin enabled`,
          description: `Status label for an installed plugin that is enabled`,
        },
        enableButton: {
          id: `plugins.card.enableButton`,
          defaultMessage: `Enable`,
          description: `Button label for enabling a disabled plugin from a plugin card`,
        },
        disabledStatus: {
          id: `plugins.card.disabledStatus`,
          defaultMessage: `Plugin disabled`,
          description: `Status label for an installed plugin that is disabled`,
        },
        installTooltip: {
          id: `plugins.card.installTooltip`,
          defaultMessage: `Install plugin`,
          description: `Tooltip label for installing a plugin`,
        },
        installLoading: {
          id: `plugins.card.loading`,
          defaultMessage: `Loading`,
          description: `Plugin card action while plugin setup is loading`,
        },
        installing: {
          id: `plugins.card.installing`,
          defaultMessage: `Installing`,
          description: `Plugin card action while installation is in progress`,
        },
        unavailableInCurrentContext: {
          id: `plugins.card.unavailableInCurrentContext`,
          defaultMessage: `Unavailable in this context`,
          description: `Status label for an installed plugin that cannot be used in the current context`,
        },
        disabledByAdmin: {
          id: `plugins.card.disabledByAdmin`,
          defaultMessage: `Disabled by admin`,
          description: `Plugin card label when a plugin is disabled by an admin`,
        },
        disabledInstallTooltip: {
          id: `plugins.card.disabledInstallTooltip`,
          defaultMessage: `Access is turned off by your admin`,
          description: `Tooltip shown for the admin-disabled plugin install treatment in the plugins grid.`,
        },
        shareMenuItem: {
          id: `plugins.card.shareMenuItem`,
          defaultMessage: `Share`,
          description: `Menu item label for sharing a locally editable plugin`,
        },
        moreActions: {
          id: `plugins.card.moreActions`,
          defaultMessage: `More actions`,
          description: `Aria label for the more actions menu in an installed plugin card`,
        },
        uninstallMenuItem: {
          id: `plugins.card.uninstallMenuItem`,
          defaultMessage: `Uninstall`,
          description: `Menu item label for uninstalling a plugin from a plugin card`,
        },
        installedByAdminAction: {
          id: `plugins.installedByDefault.actionLabel`,
          defaultMessage: `Installed by admin`,
          description: `Disabled action label shown for a plugin installed by an admin`,
        },
        sharedBy: {
          id: `plugins.card.sharedBy`,
          defaultMessage: `Shared by {name}`,
          description: `Footer label for the person who shared a plugin`,
        },
      })));
  }))();
}
export {
  An as a,
  Mn as c,
  zn as i,
  Yn as n,
  On as o,
  Nn as r,
  jn as s,
  Bn as t,
};
//# sourceMappingURL=plugins-cards-grid-bc298ca7268d.js.map
