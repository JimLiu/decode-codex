import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $Mt as t,
  $S as n,
  $k as r,
  Am as i,
  Ay as a,
  B5t as o,
  Dit as s,
  E_t as c,
  Eit as l,
  Ey as u,
  Fct as d,
  Fy as f,
  GJt as p,
  GS as m,
  HMt as h,
  JJt as g,
  KJt as _,
  LE as v,
  ME as y,
  Nin as b,
  Ny as x,
  Oin as S,
  PE as C,
  Pct as w,
  QMt as T,
  Qcn as E,
  RE as D,
  Rin as O,
  Rrt as k,
  Rtn as A,
  Sin as j,
  T_t as M,
  Ty as N,
  UPt as P,
  US as F,
  WMt as I,
  WS as L,
  Y5t as R,
  YPt as ee,
  YS as z,
  ZS as B,
  _7t as te,
  cC as ne,
  cfn as re,
  eA as ie,
  eC as ae,
  eln as V,
  f7t as oe,
  i7t as se,
  ikt as ce,
  jm as le,
  jy as H,
  lkt as ue,
  m7t as de,
  mkt as fe,
  n7t as pe,
  o5 as me,
  oC as he,
  pC as ge,
  qJt as _e,
  sfn as U,
  tC as ve,
  vtt as ye,
  y7t as W,
  zrt as be,
  ztn as xe,
} from "./app-shared-122c56612a72.js";
import {
  $d as Se,
  CJ as Ce,
  Cg as we,
  DNn as Te,
  EGt as Ee,
  GD as De,
  Hpt as Oe,
  J_n as ke,
  MNn as Ae,
  ONn as je,
  PNn as Me,
  SNn as Ne,
  Szt as Pe,
  TGt as Fe,
  Uln as Ie,
  Uz as Le,
  Vln as Re,
  Vpt as ze,
  WD as Be,
  Wz as Ve,
  XS as G,
  X_n as He,
  ZS as Ue,
  a2t as We,
  aO as K,
  bNn as Ge,
  bzt as Ke,
  d9 as qe,
  ef as Je,
  f9 as Ye,
  iO as Xe,
  jNn as Ze,
  kNn as Qe,
  nZt as $e,
  o2t as et,
  rO as tt,
  sO as nt,
  tZt as rt,
  wJ as it,
  wg as at,
} from "./app-initial-69cd8dbddec5.js";
import {
  n as ot,
  r as st,
  t as ct,
} from "./pending-onboarding-actions-ed80884d5a95.js";
import { n as lt, t as ut } from "./toolbar-breadcrumb-fa1d5e0274d8.js";
import { n as dt, t as ft } from "./cloud-settings-toolbar-b30e7b31d1b6.js";
import { n as pt, t as mt } from "./cloud-environment-editor-89dc8b212a88.js";
import { r as ht, t as gt } from "./cloud-preferences-settings-f8fd5bb31a12.js";
function _t(e) {
  let t = (0, xt.c)(42),
    { environment: n } = e,
    r;
  t[0] === n.setup
    ? (r = t[1])
    : ((r = (
        Array.isArray(n.setup)
          ? n.setup.join(`
`)
          : n.setup
      )?.trim()),
      (t[0] = n.setup),
      (t[1] = r));
  let i = !!r,
    a;
  t[2] === n.maintenance_setup
    ? (a = t[3])
    : ((a = (
        Array.isArray(n.maintenance_setup)
          ? n.maintenance_setup.join(`
`)
          : n.maintenance_setup
      )?.trim()),
      (t[2] = n.maintenance_setup),
      (t[3] = a));
  let o = !!a,
    s;
  t[4] === n.env_vars
    ? (s = t[5])
    : ((s = Object.keys(n.env_vars)), (t[4] = n.env_vars), (t[5] = s));
  let c = s,
    l;
  if (t[6] !== n || t[7] !== c || t[8] !== o || t[9] !== i) {
    let e = bt(n),
      r;
    t[11] === n.repo_map
      ? (r = t[12])
      : ((r = (e) => n.repo_map?.[e]?.repository_full_name ?? e),
        (t[11] = n.repo_map),
        (t[12] = r));
    let a = n.repos.map(r),
      s = i || o || c.length > 0 || e.length > 0,
      u;
    t[13] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((u = (0, q.jsx)(b, {
          id: `settings.cloudEnvironments.details.configured`,
          defaultMessage: `Configured`,
          description: `Label for a configured cloud environment setting`,
        })),
        (t[13] = u))
      : (u = t[13]);
    let d = u,
      f;
    t[14] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((f = (0, q.jsx)(b, {
          id: `settings.cloudEnvironments.details.repository`,
          defaultMessage: `Repository`,
          description: `Label for the repository in cloud environment details`,
        })),
        (t[14] = f))
      : (f = t[14]);
    let p =
        a.length > 0
          ? a.join(`, `)
          : (0, q.jsx)(b, {
              id: `settings.cloudEnvironments.list.noRepository`,
              defaultMessage: `No repository configured`,
              description: `Description for a cloud environment without a repository`,
            }),
      m;
    t[15] === p
      ? (m = t[16])
      : ((m = (0, q.jsx)(H, { label: f, valueAlignment: `end`, children: p })),
        (t[15] = p),
        (t[16] = m));
    let h;
    t[17] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((h = (0, q.jsx)(b, {
          id: `settings.cloudEnvironments.details.machine`,
          defaultMessage: `Machine`,
          description: `Label for the machine in cloud environment details`,
        })),
        (t[17] = h))
      : (h = t[17]);
    let g;
    t[18] === n.machine.label
      ? (g = t[19])
      : ((g = (0, q.jsx)(H, {
          label: h,
          valueAlignment: `end`,
          children: n.machine.label,
        })),
        (t[18] = n.machine.label),
        (t[19] = g));
    let _;
    t[20] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((_ = (0, q.jsx)(b, {
          id: `settings.cloudEnvironments.details.creator`,
          defaultMessage: `Created by`,
          description: `Label for the creator in cloud environment details`,
        })),
        (t[20] = _))
      : (_ = t[20]);
    let v = n.creator.name || n.creator.email,
      y;
    t[21] === v
      ? (y = t[22])
      : ((y = (0, q.jsx)(H, { label: _, valueAlignment: `end`, children: v })),
        (t[21] = v),
        (t[22] = y));
    let x;
    t[23] === n.created_at
      ? (x = t[24])
      : ((x =
          n.created_at == null
            ? null
            : (0, q.jsx)(H, {
                label: (0, q.jsx)(b, {
                  id: `settings.cloudEnvironments.details.created`,
                  defaultMessage: `Created`,
                  description: `Label for the creation date in cloud environment details`,
                }),
                valueAlignment: `end`,
                children: (0, q.jsx)(j, {
                  day: `numeric`,
                  month: `short`,
                  value: n.created_at * 1e3,
                  year: `numeric`,
                }),
              })),
        (t[23] = n.created_at),
        (t[24] = x));
    let S;
    t[25] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((S = (0, q.jsx)(b, {
          id: `settings.cloudEnvironments.details.network`,
          defaultMessage: `Network access`,
          description: `Label for network access in cloud environment details`,
        })),
        (t[25] = S))
      : (S = t[25]);
    let C = n.agent_network_access?.mode,
      w;
    t[26] === C ? (w = t[27]) : ((w = vt(C)), (t[26] = C), (t[27] = w));
    let T;
    t[28] === w
      ? (T = t[29])
      : ((T = (0, q.jsx)(H, { label: S, valueAlignment: `end`, children: w })),
        (t[28] = w),
        (t[29] = T));
    let E;
    t[30] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((E = (0, q.jsx)(b, {
          id: `settings.cloudEnvironments.details.sharing`,
          defaultMessage: `Sharing`,
          description: `Label for cloud environment sharing`,
        })),
        (t[30] = E))
      : (E = t[30]);
    let D;
    t[31] === n.share_settings
      ? (D = t[32])
      : ((D = yt(n.share_settings)), (t[31] = n.share_settings), (t[32] = D));
    let O;
    t[33] === D
      ? (O = t[34])
      : ((O = (0, q.jsx)(H, { label: E, valueAlignment: `end`, children: D })),
        (t[33] = D),
        (t[34] = O));
    let k;
    (t[35] !== g ||
    t[36] !== y ||
    t[37] !== x ||
    t[38] !== T ||
    t[39] !== O ||
    t[40] !== m
      ? ((k = (0, q.jsx)(G, {
          children: (0, q.jsx)(G.Content, {
            children: (0, q.jsxs)(N, { children: [m, g, y, x, T, O] }),
          }),
        })),
        (t[35] = g),
        (t[36] = y),
        (t[37] = x),
        (t[38] = T),
        (t[39] = O),
        (t[40] = m),
        (t[41] = k))
      : (k = t[41]),
      (l = (0, q.jsxs)(q.Fragment, {
        children: [
          k,
          s
            ? (0, q.jsxs)(G, {
                children: [
                  (0, q.jsx)(G.Header, {
                    title: (0, q.jsx)(b, {
                      id: `settings.cloudEnvironments.details.configuration`,
                      defaultMessage: `Configuration`,
                      description: `Heading for cloud environment configuration details`,
                    }),
                  }),
                  (0, q.jsx)(G.Content, {
                    children: (0, q.jsxs)(N, {
                      children: [
                        i
                          ? (0, q.jsx)(H, {
                              label: (0, q.jsx)(b, {
                                id: `settings.cloudEnvironments.details.setup`,
                                defaultMessage: `Setup script`,
                                description: `Label for the setup script in cloud environment details`,
                              }),
                              valueAlignment: `end`,
                              children: d,
                            })
                          : null,
                        o
                          ? (0, q.jsx)(H, {
                              label: (0, q.jsx)(b, {
                                id: `settings.cloudEnvironments.details.maintenance`,
                                defaultMessage: `Maintenance script`,
                                description: `Label for the maintenance script in cloud environment details`,
                              }),
                              valueAlignment: `end`,
                              children: d,
                            })
                          : null,
                        c.length > 0
                          ? (0, q.jsx)(H, {
                              label: (0, q.jsx)(b, {
                                id: `settings.cloudEnvironments.details.environmentVariables`,
                                defaultMessage: `Environment variables`,
                                description: `Label for environment variables in cloud environment details`,
                              }),
                              valueAlignment: `end`,
                              children: c.join(`, `),
                            })
                          : null,
                        e.length > 0
                          ? (0, q.jsx)(H, {
                              label: (0, q.jsx)(b, {
                                id: `settings.cloudEnvironments.details.secrets`,
                                defaultMessage: `Secrets`,
                                description: `Label for secrets in cloud environment details`,
                              }),
                              valueAlignment: `end`,
                              children: e.join(`, `),
                            })
                          : null,
                      ],
                    }),
                  }),
                ],
              })
            : null,
        ],
      })),
      (t[6] = n),
      (t[7] = c),
      (t[8] = o),
      (t[9] = i),
      (t[10] = l));
  } else l = t[10];
  return l;
}
function vt(e) {
  switch (e) {
    case `custom`:
      return (0, q.jsx)(b, {
        id: `settings.cloudEnvironments.network.custom`,
        defaultMessage: `Custom`,
        description: `Label for custom cloud environment network access`,
      });
    case `on`:
      return (0, q.jsx)(b, {
        id: `settings.cloudEnvironments.network.on`,
        defaultMessage: `On`,
        description: `Label for enabled cloud environment network access`,
      });
    case `off`:
    case void 0:
      return (0, q.jsx)(b, {
        id: `settings.cloudEnvironments.network.off`,
        defaultMessage: `Off`,
        description: `Label for disabled cloud environment network access`,
      });
  }
}
function yt(e) {
  switch (e) {
    case `private`:
      return (0, q.jsx)(b, {
        id: `settings.cloudEnvironments.sharing.private`,
        defaultMessage: `Private`,
        description: `Label for a private cloud environment`,
      });
    case `public`:
      return (0, q.jsx)(b, {
        id: `settings.cloudEnvironments.sharing.public`,
        defaultMessage: `Public`,
        description: `Label for a public cloud environment`,
      });
    case `workspace`:
      return (0, q.jsx)(b, {
        id: `settings.cloudEnvironments.sharing.workspace`,
        defaultMessage: `Workspace`,
        description: `Label for a workspace cloud environment`,
      });
  }
}
function bt(e) {
  let t = Object.keys(e.secrets ?? {});
  return t.length > 0
    ? t
    : (e.secrets_with_domains ?? []).flatMap(({ name: e }) =>
        e == null ? [] : [e],
      );
}
var xt, q;
function St() {
  return (St = e(() => {
    ((xt = U()), S(), Ue(), f(), u(), (q = V()));
  }))();
}
function Ct(e) {
  let t = (0, Tt.c)(27),
    {
      environmentName: r,
      isPending: i,
      open: a,
      onConfirm: o,
      onOpenChange: s,
    } = e,
    c;
  t[0] === o
    ? (c = t[1])
    : ((c = (e) => {
        (e.preventDefault(), o());
      }),
      (t[0] = o),
      (t[1] = c));
  let l;
  t[2] === r
    ? (l = t[3])
    : ((l = (0, J.jsx)(ae, {
        children: (0, J.jsx)(b, {
          id: `settings.cloudEnvironments.delete.title`,
          defaultMessage: `Delete {environmentName}?`,
          description: `Title for the cloud environment deletion confirmation`,
          values: { environmentName: r },
        }),
      })),
      (t[2] = r),
      (t[3] = l));
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, J.jsx)(n, {
        className: `contents`,
        children: (0, J.jsx)(b, {
          id: `settings.cloudEnvironments.delete.description`,
          defaultMessage: `Existing chats will remain, but you will not be able to create follow-ups with this environment`,
          description: `Description for the cloud environment deletion confirmation`,
        }),
      })),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === l
    ? (d = t[6])
    : ((d = (0, J.jsx)(m, { title: l, subtitle: u })), (t[5] = l), (t[6] = d));
  let f;
  t[7] === s ? (f = t[8]) : ((f = () => s(!1)), (t[7] = s), (t[8] = f));
  let p;
  t[9] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, J.jsx)(b, {
        id: `settings.cloudEnvironments.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label for cancelling a cloud environment action`,
      })),
      (t[9] = p))
    : (p = t[9]);
  let h;
  t[10] !== i || t[11] !== f
    ? ((h = (0, J.jsx)(y, {
        color: `secondary`,
        disabled: i,
        onClick: f,
        type: `button`,
        children: p,
      })),
      (t[10] = i),
      (t[11] = f),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((g = (0, J.jsx)(b, {
        id: `settings.cloudEnvironments.delete.confirm`,
        defaultMessage: `Delete environment`,
        description: `Button label for confirming cloud environment deletion`,
      })),
      (t[13] = g))
    : (g = t[13]);
  let _;
  t[14] === i
    ? (_ = t[15])
    : ((_ = (0, J.jsx)(y, {
        color: `danger`,
        loading: i,
        type: `submit`,
        children: g,
      })),
      (t[14] = i),
      (t[15] = _));
  let v;
  t[16] !== h || t[17] !== _
    ? ((v = (0, J.jsxs)(L, { children: [h, _] })),
      (t[16] = h),
      (t[17] = _),
      (t[18] = v))
    : (v = t[18]);
  let x;
  t[19] !== c || t[20] !== v || t[21] !== d
    ? ((x = (0, J.jsxs)(F, { as: `form`, onSubmit: c, children: [d, v] })),
      (t[19] = c),
      (t[20] = v),
      (t[21] = d),
      (t[22] = x))
    : (x = t[22]);
  let S;
  return (
    t[23] !== s || t[24] !== a || t[25] !== x
      ? ((S = (0, J.jsx)(B, { open: a, onOpenChange: s, children: x })),
        (t[23] = s),
        (t[24] = a),
        (t[25] = x),
        (t[26] = S))
      : (S = t[26]),
    S
  );
}
function wt(e) {
  let t = (0, Tt.c)(23),
    { isPending: r, open: i, onConfirm: a, onOpenChange: o } = e,
    s;
  t[0] === a
    ? (s = t[1])
    : ((s = (e) => {
        (e.preventDefault(), a());
      }),
      (t[0] = a),
      (t[1] = s));
  let c;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((c = (0, J.jsx)(ae, {
        children: (0, J.jsx)(b, {
          id: `settings.cloudEnvironments.resetCache.title`,
          defaultMessage: `Reset cached containers?`,
          description: `Title for the cloud environment cache reset confirmation`,
        }),
      })),
      (t[2] = c))
    : (c = t[2]);
  let l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = (0, J.jsx)(m, {
        title: c,
        subtitle: (0, J.jsx)(n, {
          className: `contents`,
          children: (0, J.jsx)(b, {
            id: `settings.cloudEnvironments.resetCache.description`,
            defaultMessage: `This invalidates all cached containers for this environment and all users`,
            description: `Description for the cloud environment cache reset confirmation`,
          }),
        }),
      })),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] === o ? (u = t[5]) : ((u = () => o(!1)), (t[4] = o), (t[5] = u));
  let d;
  t[6] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((d = (0, J.jsx)(b, {
        id: `settings.cloudEnvironments.dialog.cancel`,
        defaultMessage: `Cancel`,
        description: `Button label for cancelling a cloud environment action`,
      })),
      (t[6] = d))
    : (d = t[6]);
  let f;
  t[7] !== r || t[8] !== u
    ? ((f = (0, J.jsx)(y, {
        color: `secondary`,
        disabled: r,
        onClick: u,
        type: `button`,
        children: d,
      })),
      (t[7] = r),
      (t[8] = u),
      (t[9] = f))
    : (f = t[9]);
  let p;
  t[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((p = (0, J.jsx)(b, {
        id: `settings.cloudEnvironments.resetCache.confirm`,
        defaultMessage: `Reset cache`,
        description: `Button label for confirming a cloud environment cache reset`,
      })),
      (t[10] = p))
    : (p = t[10]);
  let h;
  t[11] === r
    ? (h = t[12])
    : ((h = (0, J.jsx)(y, {
        color: `primary`,
        loading: r,
        type: `submit`,
        children: p,
      })),
      (t[11] = r),
      (t[12] = h));
  let g;
  t[13] !== f || t[14] !== h
    ? ((g = (0, J.jsxs)(L, { children: [f, h] })),
      (t[13] = f),
      (t[14] = h),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] !== s || t[17] !== g
    ? ((_ = (0, J.jsxs)(F, { as: `form`, onSubmit: s, children: [l, g] })),
      (t[16] = s),
      (t[17] = g),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== o || t[20] !== i || t[21] !== _
      ? ((v = (0, J.jsx)(B, { open: i, onOpenChange: o, children: _ })),
        (t[19] = o),
        (t[20] = i),
        (t[21] = _),
        (t[22] = v))
      : (v = t[22]),
    v
  );
}
var Tt, J;
function Et() {
  return (Et = e(() => {
    ((Tt = U()), S(), C(), ve(), z(), (J = V()));
  }))();
}
function Dt(e) {
  let n = (0, Ot.c)(14),
    { environment: i } = e,
    a = de(p),
    o = O(),
    s = se(),
    c = Oe(),
    { modelSettings: l } = Pe(),
    u = W(ce),
    d = W(ue);
  if (!te(t, `375130565`) || r?.environmentConfigs == null || !Ze(i))
    return null;
  let f = l.isLoading || u == null || d == null,
    m;
  n[0] !== i.id ||
  n[1] !== i.label ||
  n[2] !== i.repo_map ||
  n[3] !== i.repos ||
  n[4] !== o ||
  n[5] !== l ||
  n[6] !== s ||
  n[7] !== c ||
  n[8] !== a
    ? ((m = () => {
        let e = ot(a, o, {
          name: i.label,
          legacyEnvironmentId: i.id,
          repositoryNamesById: Object.fromEntries(
            i.repos.map((e) => [e, i.repo_map?.[e]?.repository_full_name ?? e]),
          ),
          modelSettings: l,
        });
        ((0, kt.flushSync)(() => {
          c(e, M());
        }),
          st(a, o, s, e));
      }),
      (n[0] = i.id),
      (n[1] = i.label),
      (n[2] = i.repo_map),
      (n[3] = i.repos),
      (n[4] = o),
      (n[5] = l),
      (n[6] = s),
      (n[7] = c),
      (n[8] = a),
      (n[9] = m))
    : (m = n[9]);
  let h;
  n[10] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((h = (0, At.jsx)(b, {
        id: `settings.cloudEnvironments.migrate`,
        defaultMessage: `Migrate`,
        description: `Button next to a legacy cloud environment that copies its configuration to a new cloud environment draft and starts onboarding`,
      })),
      (n[10] = h))
    : (h = n[10]);
  let g;
  return (
    n[11] !== f || n[12] !== m
      ? ((g = (0, At.jsx)(y, {
          color: `secondary`,
          disabled: f,
          size: `compact`,
          onClick: m,
          children: h,
        })),
        (n[11] = f),
        (n[12] = m),
        (n[13] = g))
      : (g = n[13]),
    g
  );
}
var Ot, kt, At;
function jt() {
  return (jt = e(() => {
    ((Ot = U()),
      oe(),
      (kt = E()),
      S(),
      R(),
      fe(),
      C(),
      c(),
      ct(),
      Ke(),
      ie(),
      _(),
      T(),
      ze(),
      Me(),
      (At = V()));
  }))();
}
function Mt(e) {
  let t = (0, Pt.c)(15),
    { selectedTab: n, search: r, children: i } = e,
    a = O(),
    o = se(),
    s;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((s = (0, Y.jsx)(Nt, {})), (t[0] = s))
    : (s = t[0]);
  let c;
  t[1] === a
    ? (c = t[2])
    : ((c = a.formatMessage({
        id: `settings.legacyCodexCloud.tabs`,
        defaultMessage: `Legacy Codex Cloud settings`,
        description: `Accessible label for the Legacy Codex Cloud settings tabs`,
      })),
      (t[1] = a),
      (t[2] = c));
  let l;
  t[3] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((l = {
        key: `environments`,
        name: (0, Y.jsx)(b, {
          id: `settings.legacyCodexCloud.environments`,
          defaultMessage: `Environments`,
          description: `Tab showing legacy Codex Cloud environments`,
        }),
      }),
      (t[3] = l))
    : (l = t[3]);
  let u;
  t[4] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = [
        l,
        {
          key: `preferences`,
          name: (0, Y.jsx)(b, {
            id: `settings.legacyCodexCloud.preferences`,
            defaultMessage: `Preferences`,
            description: `Tab showing legacy Codex Cloud preferences`,
          }),
        },
      ]),
      (t[4] = u))
    : (u = t[4]);
  let d;
  t[5] === o
    ? (d = t[6])
    : ((d = (e) =>
        void o(
          e === `environments`
            ? `/settings/cloud-environments`
            : `/settings/cloud-environments?tab=preferences`,
        )),
      (t[5] = o),
      (t[6] = d));
  let f;
  t[7] !== n || t[8] !== c || t[9] !== d
    ? ((f = (0, Y.jsx)(Le, {
        ariaLabel: c,
        selectedKey: n,
        tabs: u,
        variant: `toolbar`,
        onSelect: d,
      })),
      (t[7] = n),
      (t[8] = c),
      (t[9] = d),
      (t[10] = f))
    : (f = t[10]);
  let p;
  return (
    t[11] !== i || t[12] !== r || t[13] !== f
      ? ((p = (0, Y.jsxs)(`div`, {
          className: `flex flex-col gap-4`,
          children: [
            s,
            (0, Y.jsx)(ft, { search: r, navigation: f, children: i }),
          ],
        })),
        (t[11] = i),
        (t[12] = r),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
function Nt() {
  let e = (0, Pt.c)(5),
    t,
    n;
  e[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((t = (0, Y.jsx)(me, {})),
      (n = (0, Y.jsx)(b, {
        id: `settings.legacyCodexCloud.noticeTitle`,
        defaultMessage: `A new Codex Cloud experience is here`,
        description: `Heading for the new Codex Cloud notice in legacy environment settings`,
      })),
      (e[0] = t),
      (e[1] = n))
    : ((t = e[0]), (n = e[1]));
  let r, i;
  e[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((r = (0, Y.jsx)(`p`, {
        children: (0, Y.jsx)(b, {
          id: `settings.legacyCodexCloud.migrationNotice`,
          defaultMessage: `Legacy Cloud environments can be migrated to the new Cloud environments using the migration button.`,
          description: `Explains that users can migrate legacy Cloud environments using the migration button`,
        }),
      })),
      (i = (0, Y.jsx)(`p`, {
        children: (0, Y.jsx)(b, {
          id: `settings.legacyCodexCloud.legacyAvailability`,
          defaultMessage: `You can continue to create and manage legacy environments for Code Review and integrations such as Linear and GitHub. Your workspace's existing cloud access settings apply to both legacy and new Cloud Environments.`,
          description: `Explains continued legacy cloud environment support and shared workspace access settings`,
        }),
      })),
      (e[2] = r),
      (e[3] = i))
    : ((r = e[2]), (i = e[3]));
  let a;
  return (
    e[4] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Y.jsx)(rt, {
          variant: `settings`,
          layout: `verticalIcon`,
          type: `caution`,
          icon: t,
          title: n,
          content: (0, Y.jsxs)(`div`, {
            className: `flex flex-col gap-2`,
            children: [
              r,
              i,
              (0, Y.jsx)(`div`, {
                children: (0, Y.jsx)(Re, {
                  className: `cursor-interaction text-info hover:underline`,
                  href: `https://learn.chatgpt.com/docs/environments/cloud-environment`,
                  initiator: `external_link`,
                  children: (0, Y.jsx)(b, {
                    id: `settings.legacyCodexCloud.learnAboutCloud`,
                    defaultMessage: `Learn about the new Cloud Environment experience`,
                    description: `Link to the new Cloud Environment documentation from legacy cloud settings`,
                  }),
                }),
              }),
            ],
          }),
        })),
        (e[4] = a))
      : (a = e[4]),
    a
  );
}
var Pt, Y;
function Ft() {
  return (Ft = e(() => {
    ((Pt = U()), S(), R(), $e(), Ie(), ye(), Ve(), dt(), (Y = V()));
  }))();
}
function It(e) {
  let t = (0, zt.c)(50),
    {
      onCreateEnvironment: n,
      onEditEnvironment: r,
      onSelectEnvironment: i,
    } = e,
    a = O(),
    o = I(`375130565`),
    [s, c] = (0, Bt.useState)(``),
    l;
  t[0] === s ? (l = t[1]) : ((l = s.trim()), (t[0] = s), (t[1] = l));
  let u = et(l, 200),
    d;
  t[2] === u ? (d = t[3]) : ((d = Ne(u)), (t[2] = u), (t[3] = d));
  let {
      data: f,
      fetchNextPage: p,
      hasNextPage: m,
      isFetchNextPageError: h,
      isFetchingNextPage: _,
      isPending: S,
      refetch: C,
    } = g(d),
    w,
    T,
    E,
    D,
    k;
  if (
    t[4] !== u ||
    t[5] !== f ||
    t[6] !== m ||
    t[7] !== a ||
    t[8] !== S ||
    t[9] !== n ||
    t[10] !== r ||
    t[11] !== i ||
    t[12] !== C ||
    t[13] !== s ||
    t[14] !== o
  ) {
    let e = f?.pages.flatMap(Lt) ?? [],
      l = e.sort(Ae),
      d =
        e.length > 0 || s !== ``
          ? {
              id: `cloud-environments-search`,
              label: a.formatMessage({
                id: `settings.cloudEnvironments.search.label`,
                defaultMessage: `Search cloud environments`,
                description: `Accessible label for cloud environment search`,
              }),
              maxLength: 128,
              onSearchQueryChange: c,
              placeholder: o
                ? a.formatMessage({
                    id: `settings.cloudEnvironments.search.toolbarPlaceholder`,
                    defaultMessage: `Search`,
                    description: `Placeholder for searching legacy cloud environments from the settings toolbar`,
                  })
                : a.formatMessage({
                    id: `settings.cloudEnvironments.search.placeholder`,
                    defaultMessage: `Search environments`,
                    description: `Placeholder for cloud environment search`,
                  }),
              searchQuery: s,
            }
          : null,
      p = o ? `toolbar` : void 0,
      h;
    t[20] === o
      ? (h = t[21])
      : ((h = o ? (0, X.jsx)(v, { "aria-hidden": !1, asset: be }) : null),
        (t[20] = o),
        (t[21] = h));
    let g;
    t[22] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((g = (0, X.jsx)(b, {
          id: `settings.cloudEnvironments.create.action`,
          defaultMessage: `Create environment`,
          description: `Button label for creating a cloud environment`,
        })),
        (t[22] = g))
      : (g = t[22]);
    let _;
    t[23] !== n || t[24] !== p || t[25] !== h
      ? ((_ = (0, X.jsxs)(y, {
          color: `primary`,
          onClick: n,
          size: p,
          children: [h, g],
        })),
        (t[23] = n),
        (t[24] = p),
        (t[25] = h),
        (t[26] = _))
      : (_ = t[26]);
    let x = _;
    ((w = K),
      (T = o ? void 0 : x),
      t[27] !== x || t[28] !== d || t[29] !== o
        ? ((E = o
            ? (0, X.jsx)(Mt, {
                selectedTab: `environments`,
                search: d,
                children: x,
              })
            : d && (0, X.jsx)(qe, { ...d })),
          (t[27] = x),
          (t[28] = d),
          (t[29] = o),
          (t[30] = E))
        : (E = t[30]),
      t[31] === Symbol.for(`react.memo_cache_sentinel`)
        ? ((D = (0, X.jsx)(Be, { slug: `cloud-environments` })), (t[31] = D))
        : (D = t[31]),
      (k = S
        ? (0, X.jsx)(tt, {
            children:
              s === ``
                ? (0, X.jsx)(b, {
                    id: `settings.cloudEnvironments.list.loading`,
                    defaultMessage: `Loading cloud environments…`,
                    description: `Loading state for the cloud environments list`,
                  })
                : (0, X.jsx)(b, {
                    id: `settings.cloudEnvironments.list.searching`,
                    defaultMessage: `Searching cloud environments…`,
                    description: `Loading state while searching cloud environments`,
                  }),
          })
        : f == null
          ? (0, X.jsx)(N, {
              children: (0, X.jsxs)(`div`, {
                className: `flex items-center justify-between gap-3 p-3`,
                children: [
                  (0, X.jsx)(b, {
                    id: `settings.cloudEnvironments.list.error`,
                    defaultMessage: `Unable to load cloud environments`,
                    description: `Error state for the cloud environments list`,
                  }),
                  (0, X.jsx)(y, {
                    color: `secondary`,
                    onClick: () => void C(),
                    size: `toolbar`,
                    children: (0, X.jsx)(b, {
                      id: `settings.cloudEnvironments.retry`,
                      defaultMessage: `Retry`,
                      description: `Button label to retry loading cloud environments`,
                    }),
                  }),
                ],
              }),
            })
          : l.length > 0 || !m
            ? (0, X.jsx)(N, {
                children:
                  l.length === 0
                    ? (0, X.jsx)(Se, {
                        layout: `settings-row`,
                        children:
                          u === ``
                            ? (0, X.jsx)(b, {
                                id: `settings.cloudEnvironments.list.empty`,
                                defaultMessage: `No cloud environments yet`,
                                description: `Empty state for the cloud environments list`,
                              })
                            : (0, X.jsx)(b, {
                                id: `settings.cloudEnvironments.list.noResults`,
                                defaultMessage: `No matching cloud environments`,
                                description: `Search empty state for the cloud environments list`,
                              }),
                      })
                    : l.map((e) =>
                        (0, X.jsx)(
                          Rt,
                          {
                            environment: e,
                            onEdit: () => r(e.id),
                            onSelect: () => i(e.id),
                          },
                          e.id,
                        ),
                      ),
              })
            : null),
      (t[4] = u),
      (t[5] = f),
      (t[6] = m),
      (t[7] = a),
      (t[8] = S),
      (t[9] = n),
      (t[10] = r),
      (t[11] = i),
      (t[12] = C),
      (t[13] = s),
      (t[14] = o),
      (t[15] = w),
      (t[16] = T),
      (t[17] = E),
      (t[18] = D),
      (t[19] = k));
  } else ((w = t[15]), (T = t[16]), (E = t[17]), (D = t[18]), (k = t[19]));
  let A;
  t[32] !== f || t[33] !== p || t[34] !== m || t[35] !== h || t[36] !== _
    ? ((A =
        f == null
          ? null
          : (0, X.jsx)(Ce, {
              hasNextPage: m && !h,
              isFetchingNextPage: _,
              onLoadNextPage: () => void p(),
            })),
      (t[32] = f),
      (t[33] = p),
      (t[34] = m),
      (t[35] = h),
      (t[36] = _),
      (t[37] = A))
    : (A = t[37]);
  let j;
  t[38] !== f || t[39] !== p || t[40] !== h
    ? ((j =
        f != null && h
          ? (0, X.jsx)(N, {
              children: (0, X.jsx)(x, {
                control: (0, X.jsx)(y, {
                  color: `secondary`,
                  onClick: () => void p(),
                  size: `toolbar`,
                  children: (0, X.jsx)(b, {
                    id: `settings.cloudEnvironments.pagination.retryButton`,
                    defaultMessage: `Retry`,
                    description: `Button label to retry cloud environment pagination`,
                  }),
                }),
                label: (0, X.jsx)(b, {
                  id: `settings.cloudEnvironments.pagination.error`,
                  defaultMessage: `Unable to load more cloud environments`,
                  description: `Error shown when loading another page of cloud environments fails`,
                }),
              }),
            })
          : null),
      (t[38] = f),
      (t[39] = p),
      (t[40] = h),
      (t[41] = j))
    : (j = t[41]);
  let M;
  return (
    t[42] !== w ||
    t[43] !== T ||
    t[44] !== E ||
    t[45] !== D ||
    t[46] !== k ||
    t[47] !== A ||
    t[48] !== j
      ? ((M = (0, X.jsxs)(w, {
          action: T,
          stickyControls: E,
          title: D,
          children: [k, A, j],
        })),
        (t[42] = w),
        (t[43] = T),
        (t[44] = E),
        (t[45] = D),
        (t[46] = k),
        (t[47] = A),
        (t[48] = j),
        (t[49] = M))
      : (M = t[49]),
    M
  );
}
function Lt(e) {
  return e.items;
}
function Rt(e) {
  let t = (0, zt.c)(25),
    { environment: n, onEdit: r, onSelect: o } = e,
    c = O(),
    l = n.permissions?.can_write === !0,
    u = W(ke),
    d;
  t[0] === n
    ? (d = t[1])
    : ((d = (0, X.jsx)(Dt, { environment: n })), (t[0] = n), (t[1] = d));
  let f = d,
    p;
  t[2] !== l || t[3] !== u || t[4] !== f
    ? ((p =
        l && (u ? f : (0, X.jsx)(we, { name: `codex.browser`, children: f }))),
      (t[2] = l),
      (t[3] = u),
      (t[4] = f),
      (t[5] = p))
    : (p = t[5]);
  let m;
  t[6] !== l || t[7] !== c || t[8] !== r
    ? ((m = l
        ? (0, X.jsx)(`div`, {
            className: `invisible opacity-0 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100`,
            children: (0, X.jsx)(he, {
              align: `end`,
              contentWidth: `menu`,
              triggerButton: (0, X.jsx)(i, {
                label: c.formatMessage({
                  id: `settings.cloudEnvironments.list.actions`,
                  defaultMessage: `Environment actions`,
                  description: `Accessible label for cloud environment row actions`,
                }),
                size: `xs`,
              }),
              children: (0, X.jsx)(ne.Item, {
                leftIconAsset: s,
                onSelect: r,
                children: (0, X.jsx)(b, {
                  id: `settings.cloudEnvironments.list.edit`,
                  defaultMessage: `Edit environment`,
                  description: `Menu item for editing a cloud environment`,
                }),
              }),
            }),
          })
        : null),
      (t[6] = l),
      (t[7] = c),
      (t[8] = r),
      (t[9] = m))
    : (m = t[9]);
  let h;
  t[10] !== p || t[11] !== m
    ? ((h = (0, X.jsxs)(X.Fragment, { children: [p, m] })),
      (t[10] = p),
      (t[11] = m),
      (t[12] = h))
    : (h = t[12]);
  let g;
  t[13] !== n.label || t[14] !== c
    ? ((g = c.formatMessage(
        {
          id: `settings.cloudEnvironments.list.open`,
          defaultMessage: `Open {environmentName}`,
          description: `Accessible label for opening a cloud environment`,
        },
        { environmentName: n.label },
      )),
      (t[13] = n.label),
      (t[14] = c),
      (t[15] = g))
    : (g = t[15]);
  let _;
  t[16] !== n.repo_map || t[17] !== n.repos
    ? ((_ =
        n.repos.length > 0
          ? n.repos
              .map((e) => n.repo_map?.[e]?.repository_full_name ?? e)
              .join(`, `)
          : (0, X.jsx)(b, {
              id: `settings.cloudEnvironments.list.noRepository`,
              defaultMessage: `No repository configured`,
              description: `Description for a cloud environment without a repository`,
            })),
      (t[16] = n.repo_map),
      (t[17] = n.repos),
      (t[18] = _))
    : (_ = t[18]);
  let v;
  return (
    t[19] !== n.label ||
    t[20] !== o ||
    t[21] !== h ||
    t[22] !== g ||
    t[23] !== _
      ? ((v = (0, X.jsx)(a, {
          actions: h,
          ariaLabel: g,
          description: _,
          label: n.label,
          onClick: o,
        })),
        (t[19] = n.label),
        (t[20] = o),
        (t[21] = h),
        (t[22] = g),
        (t[23] = _),
        (t[24] = v))
      : (v = t[24]),
    v
  );
}
var zt, Bt, X;
function Vt() {
  return (Vt = e(() => {
    ((zt = U()),
      l(),
      k(),
      _e(),
      oe(),
      (Bt = re()),
      S(),
      at(),
      He(),
      C(),
      ge(),
      D(),
      it(),
      Je(),
      le(),
      Ye(),
      nt(),
      Xe(),
      f(),
      De(),
      u(),
      h(),
      We(),
      jt(),
      je(),
      Me(),
      Ft(),
      (X = V()));
  }))();
}
function Ht() {
  let e = (0, Kt.c)(35),
    t = pe(),
    n = se(),
    r = I(`375130565`),
    i;
  e[0] === n
    ? (i = e[1])
    : ((i = (e) => {
        n(e);
      }),
      (e[0] = n),
      (e[1] = i));
  let a = i,
    s;
  e[2] === t.pathname
    ? (s = e[3])
    : ((s = t.pathname.slice(28).split(`/`).filter(Ut)),
      (e[2] = t.pathname),
      (e[3] = s));
  let c = s,
    l = c.length === 1 && c[0] === `new`,
    u = c.length > 0 && c[0] !== `new` ? c[0] : null,
    d = u != null && c.length === 2 && c[1] === `edit`,
    f = u != null && c.length === 1;
  if (c.length === 0) {
    if (r && new URLSearchParams(t.search).get(`tab`) === `preferences`) {
      let t;
      return (
        e[4] === Symbol.for(`react.memo_cache_sentinel`)
          ? ((t = (0, Q.jsx)(K, {
              stickyControls: (0, Q.jsx)(Mt, { selectedTab: `preferences` }),
              title: (0, Q.jsx)(Be, { slug: `cloud-environments` }),
              children: (0, Q.jsx)(gt, {}),
            })),
            (e[4] = t))
          : (t = e[4]),
        t
      );
    }
    let n;
    return (
      e[5] === a
        ? (n = e[6])
        : ((n = (0, Q.jsx)(It, {
            onCreateEnvironment: () => a(`${$}/new`),
            onEditEnvironment: (e) => a(`${$}/${e}/edit`),
            onSelectEnvironment: (e) => a(`${$}/${e}`),
          })),
          (e[5] = a),
          (e[6] = n)),
      n
    );
  }
  if (l) {
    let t;
    e[7] === a
      ? (t = e[8])
      : ((t = (0, Q.jsx)(Z, { current: Jt, onRootClick: () => a($) })),
        (e[7] = a),
        (e[8] = t));
    let n;
    e[9] === a
      ? (n = e[10])
      : ((n = (0, Q.jsx)(mt, {
          environment: null,
          onCancel: () => a($),
          onSaved: (e) => a(`${$}/${e}`),
        })),
        (e[9] = a),
        (e[10] = n));
    let r;
    return (
      e[11] !== t || e[12] !== n
        ? ((r = (0, Q.jsx)(K, { backSlot: t, title: Jt, children: n })),
          (e[11] = t),
          (e[12] = n),
          (e[13] = r))
        : (r = e[13]),
      r
    );
  }
  if (u != null && d) {
    let t;
    e[14] !== u || e[15] !== a
      ? ((t = () => a(`${$}/${u}`)), (e[14] = u), (e[15] = a), (e[16] = t))
      : (t = e[16]);
    let n;
    e[17] === a ? (n = e[18]) : ((n = () => a($)), (e[17] = a), (e[18] = n));
    let r;
    return (
      e[19] !== u || e[20] !== t || e[21] !== n
        ? ((r = (0, Q.jsx)(Gt, {
            environmentId: u,
            onBack: t,
            onRootClick: n,
          })),
          (e[19] = u),
          (e[20] = t),
          (e[21] = n),
          (e[22] = r))
        : (r = e[22]),
      r
    );
  }
  if (u != null && f) {
    let t, n;
    e[23] === a
      ? ((t = e[24]), (n = e[25]))
      : ((t = () => a($)),
        (n = () => a($)),
        (e[23] = a),
        (e[24] = t),
        (e[25] = n));
    let r;
    e[26] !== u || e[27] !== a
      ? ((r = () => a(`${$}/${u}/edit`)), (e[26] = u), (e[27] = a), (e[28] = r))
      : (r = e[28]);
    let i;
    return (
      e[29] !== u || e[30] !== t || e[31] !== n || e[32] !== r
        ? ((i = (0, Q.jsx)(Wt, {
            environmentId: u,
            onBack: t,
            onDeleted: n,
            onEdit: r,
          })),
          (e[29] = u),
          (e[30] = t),
          (e[31] = n),
          (e[32] = r),
          (e[33] = i))
        : (i = e[33]),
      i
    );
  }
  let p;
  return (
    e[34] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((p = (0, Q.jsx)(o, { to: $, replace: !0 })), (e[34] = p))
      : (p = e[34]),
    p
  );
}
function Ut(e) {
  return e !== ``;
}
function Wt(e) {
  let t = (0, Kt.c)(51),
    { environmentId: n, onBack: r, onDeleted: a, onEdit: o } = e,
    c = de(p),
    l = O(),
    u = te(Ge, n),
    d = W(Te),
    f = W(Qe),
    [m, h] = (0, qt.useState)(null);
  if (u.isPending || u.isError) {
    let e;
    t[0] === r
      ? (e = t[1])
      : ((e = (0, Q.jsx)(Z, { current: Yt, onRootClick: r })),
        (t[0] = r),
        (t[1] = e));
    let n;
    t[2] === u
      ? (n = t[3])
      : ((n = u.isPending
          ? (0, Q.jsx)(tt, {
              children: (0, Q.jsx)(b, {
                id: `settings.cloudEnvironments.details.loading`,
                defaultMessage: `Loading environment…`,
                description: `Loading state for cloud environment details`,
              }),
            })
          : (0, Q.jsx)(N, {
              children: (0, Q.jsxs)(`div`, {
                className: `flex items-center justify-between gap-3 p-3 text-sm text-secondary`,
                children: [
                  (0, Q.jsx)(b, {
                    id: `settings.cloudEnvironments.details.error`,
                    defaultMessage: `Unable to load this cloud environment`,
                    description: `Error state for cloud environment details`,
                  }),
                  (0, Q.jsx)(y, {
                    color: `secondary`,
                    onClick: () => void u.refetch(),
                    size: `toolbar`,
                    children: (0, Q.jsx)(b, {
                      id: `settings.cloudEnvironments.retry`,
                      defaultMessage: `Retry`,
                      description: `Button label to retry loading cloud environments`,
                    }),
                  }),
                ],
              }),
            })),
        (t[2] = u),
        (t[3] = n));
    let i;
    return (
      t[4] !== e || t[5] !== n
        ? ((i = (0, Q.jsx)(K, { backSlot: e, title: Yt, children: n })),
          (t[4] = e),
          (t[5] = n),
          (t[6] = i))
        : (i = t[6]),
      i
    );
  }
  let g = u.data,
    _ = g.permissions?.can_write === !0,
    x = g.permissions?.can_delete === !0,
    S = _ && (g.cache_settings?.post_setup_cache_enabled ?? !0),
    C;
  t[7] === l
    ? (C = t[8])
    : ((C = l.formatMessage({
        id: `settings.cloudEnvironments.details.edit`,
        defaultMessage: `Edit environment`,
        description: `Tooltip for editing a cloud environment`,
      })),
      (t[7] = l),
      (t[8] = C));
  let T = C,
    E;
  t[9] !== x ||
  t[10] !== _ ||
  t[11] !== S ||
  t[12] !== T ||
  t[13] !== l ||
  t[14] !== o
    ? ((E =
        _ || x
          ? (0, Q.jsxs)(`div`, {
              className: `flex items-center gap-2`,
              children: [
                _
                  ? (0, Q.jsxs)(y, {
                      "aria-label": T,
                      color: `secondary`,
                      onClick: o,
                      size: `toolbar`,
                      children: [
                        (0, Q.jsx)(v, { "aria-hidden": !1, asset: s }),
                        (0, Q.jsx)(b, {
                          id: `settings.cloudEnvironments.details.editAction`,
                          defaultMessage: `Edit`,
                          description: `Button label for editing a cloud environment`,
                        }),
                      ],
                    })
                  : null,
                x || S
                  ? (0, Q.jsxs)(he, {
                      align: `end`,
                      contentWidth: `menu`,
                      triggerButton: (0, Q.jsx)(i, {
                        label: l.formatMessage({
                          id: `settings.cloudEnvironments.details.actions`,
                          defaultMessage: `Environment actions`,
                          description: `Accessible label for cloud environment actions`,
                        }),
                      }),
                      children: [
                        S
                          ? (0, Q.jsx)(ne.Item, {
                              leftIconAsset: w,
                              onSelect: () => h(`reset-cache`),
                              children: (0, Q.jsx)(b, {
                                id: `settings.cloudEnvironments.details.resetCache`,
                                defaultMessage: `Reset cache`,
                                description: `Menu item for resetting a cloud environment cache`,
                              }),
                            })
                          : null,
                        x
                          ? (0, Q.jsx)(ne.Item, {
                              leftIconAsset: xe,
                              onSelect: () => h(`delete`),
                              children: (0, Q.jsx)(b, {
                                id: `settings.cloudEnvironments.details.delete`,
                                defaultMessage: `Delete environment`,
                                description: `Menu item for deleting a cloud environment`,
                              }),
                            })
                          : null,
                      ],
                    })
                  : null,
              ],
            })
          : null),
      (t[9] = x),
      (t[10] = _),
      (t[11] = S),
      (t[12] = T),
      (t[13] = l),
      (t[14] = o),
      (t[15] = E))
    : (E = t[15]);
  let D;
  t[16] !== g.label || t[17] !== r
    ? ((D = (0, Q.jsx)(Z, { current: g.label, onRootClick: r })),
      (t[16] = g.label),
      (t[17] = r),
      (t[18] = D))
    : (D = t[18]);
  let k = g.description || void 0,
    A;
  t[19] === g
    ? (A = t[20])
    : ((A = (0, Q.jsx)(_t, { environment: g })), (t[19] = g), (t[20] = A));
  let j = m === `delete`,
    M;
  t[21] !== d || t[22] !== g.id || t[23] !== l || t[24] !== a || t[25] !== c
    ? ((M = () => {
        d.mutate(g.id, {
          onSuccess: () => {
            (c.get(ee).success(
              l.formatMessage({
                id: `settings.cloudEnvironments.delete.success`,
                defaultMessage: `Deleted cloud environment`,
                description: `Toast shown after deleting a cloud environment`,
              }),
            ),
              a());
          },
          onError: () => {
            c.get(ee).danger(
              l.formatMessage({
                id: `settings.cloudEnvironments.delete.error`,
                defaultMessage: `Unable to delete cloud environment`,
                description: `Toast shown when cloud environment deletion fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `settings.cloudEnvironments.delete.error`,
                },
              },
            );
          },
        });
      }),
      (t[21] = d),
      (t[22] = g.id),
      (t[23] = l),
      (t[24] = a),
      (t[25] = c),
      (t[26] = M))
    : (M = t[26]);
  let P;
  t[27] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((P = (e) => h(e ? `delete` : null)), (t[27] = P))
    : (P = t[27]);
  let F;
  t[28] !== d.isPending || t[29] !== g.label || t[30] !== j || t[31] !== M
    ? ((F = (0, Q.jsx)(Ct, {
        environmentName: g.label,
        isPending: d.isPending,
        open: j,
        onConfirm: M,
        onOpenChange: P,
      })),
      (t[28] = d.isPending),
      (t[29] = g.label),
      (t[30] = j),
      (t[31] = M),
      (t[32] = F))
    : (F = t[32]);
  let I = m === `reset-cache`,
    L;
  t[33] !== g.id || t[34] !== l || t[35] !== f || t[36] !== c
    ? ((L = () => {
        f.mutate(g.id, {
          onSuccess: () => {
            (h(null),
              c.get(ee).success(
                l.formatMessage({
                  id: `settings.cloudEnvironments.resetCache.success`,
                  defaultMessage: `Reset cloud environment cache`,
                  description: `Toast shown after resetting a cloud environment cache`,
                }),
              ));
          },
          onError: () => {
            c.get(ee).danger(
              l.formatMessage({
                id: `settings.cloudEnvironments.resetCache.error`,
                defaultMessage: `Unable to reset cloud environment cache`,
                description: `Toast shown when resetting a cloud environment cache fails`,
              }),
              {
                errorAnalytics: {
                  toastId: `settings.cloudEnvironments.resetCache.error`,
                },
              },
            );
          },
        });
      }),
      (t[33] = g.id),
      (t[34] = l),
      (t[35] = f),
      (t[36] = c),
      (t[37] = L))
    : (L = t[37]);
  let R;
  t[38] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((R = (e) => h(e ? `reset-cache` : null)), (t[38] = R))
    : (R = t[38]);
  let z;
  t[39] !== f.isPending || t[40] !== I || t[41] !== L
    ? ((z = (0, Q.jsx)(wt, {
        isPending: f.isPending,
        open: I,
        onConfirm: L,
        onOpenChange: R,
      })),
      (t[39] = f.isPending),
      (t[40] = I),
      (t[41] = L),
      (t[42] = z))
    : (z = t[42]);
  let B;
  return (
    t[43] !== g.label ||
    t[44] !== z ||
    t[45] !== E ||
    t[46] !== D ||
    t[47] !== k ||
    t[48] !== A ||
    t[49] !== F
      ? ((B = (0, Q.jsxs)(K, {
          action: E,
          backSlot: D,
          subtitle: k,
          title: g.label,
          children: [A, F, z],
        })),
        (t[43] = g.label),
        (t[44] = z),
        (t[45] = E),
        (t[46] = D),
        (t[47] = k),
        (t[48] = A),
        (t[49] = F),
        (t[50] = B))
      : (B = t[50]),
    B
  );
}
function Gt(e) {
  let t = (0, Kt.c)(24),
    { environmentId: n, onBack: r, onRootClick: i } = e,
    a = te(Ge, n);
  if (a.isError) {
    let e = `${$}/${n}`,
      r;
    return (
      t[0] === e
        ? (r = t[1])
        : ((r = (0, Q.jsx)(o, { to: e, replace: !0 })), (t[0] = e), (t[1] = r)),
      r
    );
  }
  if (a.isPending) {
    let e;
    t[2] === r
      ? (e = t[3])
      : ((e = { label: Yt, onClick: r }), (t[2] = r), (t[3] = e));
    let n;
    t[4] !== i || t[5] !== e
      ? ((n = (0, Q.jsx)(Z, { current: Xt, environment: e, onRootClick: i })),
        (t[4] = i),
        (t[5] = e),
        (t[6] = n))
      : (n = t[6]);
    let a;
    t[7] === Symbol.for(`react.memo_cache_sentinel`)
      ? ((a = (0, Q.jsx)(tt, {
          children: (0, Q.jsx)(b, {
            id: `settings.cloudEnvironments.edit.loading`,
            defaultMessage: `Loading environment…`,
            description: `Loading state for the cloud environment editor`,
          }),
        })),
        (t[7] = a))
      : (a = t[7]);
    let o;
    return (
      t[8] === n
        ? (o = t[9])
        : ((o = (0, Q.jsx)(K, { backSlot: n, title: Xt, children: a })),
          (t[8] = n),
          (t[9] = o)),
      o
    );
  }
  if (a.data.permissions?.can_write !== !0) {
    let e = `${$}/${n}`,
      r;
    return (
      t[10] === e
        ? (r = t[11])
        : ((r = (0, Q.jsx)(o, { to: e, replace: !0 })),
          (t[10] = e),
          (t[11] = r)),
      r
    );
  }
  let s;
  t[12] !== a.data.label || t[13] !== r
    ? ((s = { label: a.data.label, onClick: r }),
      (t[12] = a.data.label),
      (t[13] = r),
      (t[14] = s))
    : (s = t[14]);
  let c;
  t[15] !== i || t[16] !== s
    ? ((c = (0, Q.jsx)(Z, { current: Xt, environment: s, onRootClick: i })),
      (t[15] = i),
      (t[16] = s),
      (t[17] = c))
    : (c = t[17]);
  let l;
  t[18] !== a.data || t[19] !== r
    ? ((l = (0, Q.jsx)(
        mt,
        { environment: a.data, onCancel: r, onSaved: r },
        a.data.id,
      )),
      (t[18] = a.data),
      (t[19] = r),
      (t[20] = l))
    : (l = t[20]);
  let u;
  return (
    t[21] !== c || t[22] !== l
      ? ((u = (0, Q.jsx)(K, { backSlot: c, title: Xt, children: l })),
        (t[21] = c),
        (t[22] = l),
        (t[23] = u))
      : (u = t[23]),
    u
  );
}
function Z(e) {
  let t = (0, Kt.c)(13),
    { current: n, environment: r, onRootClick: i } = e,
    a = (0, qt.useContext)(Fe),
    o;
  t[0] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((o = (0, Q.jsx)(Be, { slug: `cloud-environments` })), (t[0] = o))
    : (o = t[0]);
  let s;
  t[1] !== i || t[2] !== a
    ? ((s = { id: `cloud-environments`, label: o, onClick: () => a(i) }),
      (t[1] = i),
      (t[2] = a),
      (t[3] = s))
    : (s = t[3]);
  let c;
  t[4] !== r || t[5] !== a
    ? ((c =
        r == null
          ? []
          : [
              {
                id: `environment`,
                label: r.label,
                onClick: () => a(r.onClick),
              },
            ]),
      (t[4] = r),
      (t[5] = a),
      (t[6] = c))
    : (c = t[6]);
  let l;
  t[7] !== s || t[8] !== c
    ? ((l = [s, ...c]), (t[7] = s), (t[8] = c), (t[9] = l))
    : (l = t[9]);
  let u;
  return (
    t[10] !== n || t[11] !== l
      ? ((u = (0, Q.jsx)(ut, { ancestors: l, current: n })),
        (t[10] = n),
        (t[11] = l),
        (t[12] = u))
      : (u = t[12]),
    u
  );
}
var Kt, qt, Q, $, Jt, Yt, Xt;
function Zt() {
  return (Zt = e(() => {
    ((Kt = U()),
      d(),
      l(),
      A(),
      oe(),
      (qt = re()),
      S(),
      R(),
      Ee(),
      C(),
      ge(),
      D(),
      le(),
      P(),
      lt(),
      _(),
      nt(),
      Xe(),
      De(),
      u(),
      h(),
      ht(),
      St(),
      Et(),
      pt(),
      Vt(),
      je(),
      Ft(),
      (Q = V()),
      ($ = `/settings/cloud-environments`),
      (Jt = (0, Q.jsx)(b, {
        id: `settings.cloudEnvironments.create.title`,
        defaultMessage: `Create cloud environment`,
        description: `Title for creating a cloud environment`,
      })),
      (Yt = (0, Q.jsx)(b, {
        id: `settings.cloudEnvironments.details.title`,
        defaultMessage: `Cloud environment`,
        description: `Title for cloud environment details`,
      })),
      (Xt = (0, Q.jsx)(b, {
        id: `settings.cloudEnvironments.edit.title`,
        defaultMessage: `Edit cloud environment`,
        description: `Title for editing a cloud environment`,
      })));
  }))();
}
Zt();
export { Ht as CloudEnvironmentsSettingsPage };
//# sourceMappingURL=cloud-environments-settings-page-b022a2ff7fcb.js.map
